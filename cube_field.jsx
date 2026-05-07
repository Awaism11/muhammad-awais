/* global React */
// 5x5x5 cube drops from above and SCATTERS across the ground plane (not
// a spherical bomb explosion). Uses portfolio theme colors (Prism gradient).
// Shell-only (98 of 125 cubes) for performance.

// Resolve a CSS variable to a real hex so SVG fills can use it.
function cssVar(name, fallback) {
  const v = getComputedStyle(document.documentElement).getPropertyValue(name).trim();
  return v || fallback;
}

function shade(hex, pct) {
  const n = hex.replace("#", "");
  if (n.length < 6) return hex;
  const r = parseInt(n.slice(0,2),16), g = parseInt(n.slice(2,4),16), b = parseInt(n.slice(4,6),16);
  const f = (v) => Math.max(0, Math.min(255, Math.round(v + (pct/100) * 255)));
  return `#${f(r).toString(16).padStart(2,"0")}${f(g).toString(16).padStart(2,"0")}${f(b).toString(16).padStart(2,"0")}`;
}

function IsoCube({ size = 28, color = "#6aa7ff" }) {
  const s = size;
  const top = `M 0,${-s*0.5} L ${s*0.87},0 L 0,${s*0.5} L ${-s*0.87},0 Z`;
  const left = `M ${-s*0.87},0 L 0,${s*0.5} L 0,${s*1.5} L ${-s*0.87},${s} Z`;
  const right = `M ${s*0.87},0 L 0,${s*0.5} L 0,${s*1.5} L ${s*0.87},${s} Z`;
  return (
    <g>
      <path d={left}  fill={shade(color, -22)} />
      <path d={right} fill={shade(color, -40)} />
      <path d={top}   fill={color} stroke={shade(color, 12)} strokeWidth="0.5" />
    </g>
  );
}

// Isometric projection
function iso(gx, gy, gz, unit) {
  return {
    x: (gx - gz) * unit * 0.866,
    y: (gx + gz) * unit * 0.5 - gy * unit,
  };
}

function AssembleShatterCube() {
  const [themeColors, setThemeColors] = React.useState(null);
  React.useEffect(() => {
    const read = () => setThemeColors({
      c1: cssVar("--grad-1", "#3a7bd5"),
      c2: cssVar("--grad-2", "#9c4ad0"),
      c3: cssVar("--grad-3", "#ff4d6d"),
      c4: cssVar("--grad-4", "#ffb24a"),
      ink: cssVar("--ink", "#eceef4"),
    });
    read();
    // Re-read on variant change (MutationObserver on html[data-variant])
    const obs = new MutationObserver(read);
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["data-variant"] });
    return () => obs.disconnect();
  }, []);

  const N = 5;
  const unit = 22;

  // Build shell-only cube list
  const cubes = [];
  for (let gx = 0; gx < N; gx++) {
    for (let gy = 0; gy < N; gy++) {
      for (let gz = 0; gz < N; gz++) {
        const onShell = gx === 0 || gx === N-1 || gy === 0 || gy === N-1 || gz === 0 || gz === N-1;
        if (!onShell) continue;
        cubes.push({ gx, gy, gz });
      }
    }
  }
  // Back-to-front draw order
  cubes.sort((a, b) => {
    const da = a.gx + a.gz, db = b.gx + b.gz;
    if (da !== db) return da - db;
    return a.gy - b.gy;
  });

  // Pick scatter target for each cube — a landing spot on the ground plane
  // spread in a disk around center, radius scaled by cube's original pos.
  const pickColor = (seed, tc) => {
    if (!tc) return "#6aa7ff";
    const arr = [tc.c1, tc.c2, tc.c3, tc.c4];
    return arr[seed % arr.length];
  };

  return (
    <div className="cube-stage">
      <svg viewBox="-260 -280 520 560" xmlns="http://www.w3.org/2000/svg" className="cube-svg">
        <defs>
          <radialGradient id="groundShadow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#000" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#000" stopOpacity="0" />
          </radialGradient>
          <radialGradient id="impactFlash" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={themeColors?.c1 || "#b191ff"} stopOpacity="0.55" />
            <stop offset="50%" stopColor={themeColors?.c2 || "#9c4ad0"} stopOpacity="0.2" />
            <stop offset="100%" stopColor={themeColors?.c2 || "#9c4ad0"} stopOpacity="0" />
          </radialGradient>
          {/* Subtle ground plane grid */}
          <pattern id="gridPat" width="38" height="22" patternUnits="userSpaceOnUse"
                   patternTransform="skewX(-30)">
            <path d="M 0 0 L 38 0 M 0 0 L 0 22" stroke={themeColors?.c2 || "#9c4ad0"} strokeOpacity="0.08" strokeWidth="1" fill="none" />
          </pattern>
        </defs>

        {/* Faint ground plane */}
        <ellipse cx="0" cy="190" rx="280" ry="80" fill="url(#gridPat)" opacity="0.6" />

        {/* Ground shadow — pulses on impact */}
        <ellipse className="ground-shadow" cx="0" cy="180" rx="200" ry="34" fill="url(#groundShadow)" />

        {/* Impact flash */}
        <ellipse className="impact-flash" cx="0" cy="170" rx="260" ry="70" fill="url(#impactFlash)" />

        {/* The cubes */}
        <g className="shatter-group">
          {cubes.map((c, i) => {
            const cx = c.gx - (N - 1) / 2;
            const cy = c.gy - (N - 1) / 2;
            const cz = c.gz - (N - 1) / 2;
            const { x: assemX, y: assemY } = iso(cx, cy, cz, unit);

            // Scatter target in 3D grid-space:
            // - Spread outward in the XZ plane (ground), scaled by 2D radial pos
            // - Set final gy = 0 (on floor), slight vertical tumble bias
            const rxz = Math.sqrt(cx*cx + cz*cz) || 0.5;
            const seed = (c.gx * 37 + c.gy * 53 + c.gz * 91) % 100;
            const jitter = (seed - 50) / 50; // -1..1
            // angular jitter so it doesn't look perfectly radial
            const ang = Math.atan2(cz, cx) + jitter * 0.35;
            const spread = 5 + rxz * 1.4 + (seed % 9) * 0.25;  // grid units
            const tgx = Math.cos(ang) * spread;
            const tgz = Math.sin(ang) * spread;
            const tgy = 0; // sitting on floor (slight stack for higher originals)
            const { x: groundX, y: groundY } = iso(tgx, tgy, tgz, unit);

            // A mid-air way-point (short hop) so cubes arc rather than slide
            const midGy = 0.8 + (seed % 5) * 0.15;
            const { x: midX, y: midY } = iso(tgx * 0.55, midGy, tgz * 0.55, unit);

            const rot = ((seed * 7) % 360) - 180;
            const color = pickColor(seed, themeColors);

            // Stagger by vertical height (top cubes shatter later / further)
            const delay = (c.gy / (N - 1)) * 0.12;

            return (
              <g
                key={i}
                className="shard"
                style={{
                  "--ax": `${assemX}px`,
                  "--ay": `${assemY}px`,
                  "--mx": `${midX}px`,
                  "--my": `${midY}px`,
                  "--gx": `${groundX}px`,
                  "--gy": `${groundY}px`,
                  "--rot": `${rot}deg`,
                  animationDelay: `${delay}s`,
                }}
              >
                <IsoCube size={unit} color={color} />
              </g>
            );
          })}
        </g>
      </svg>
    </div>
  );
}

function CubeField() { return <AssembleShatterCube />; }

window.CubeField = CubeField;
