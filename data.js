// Shared data for the portfolio site.
window.PORTFOLIO_DATA = {
  name: "Muhammad Awais",
  title: "Dr. / Postdoctoral Researcher",
  tagline: "Hyperspectral Imaging and AI to Advance Materials Research.",
  location: "Espoo, Finland",
  email: "mawaismat@gmail.com",
  orcid: "0000-0002-2265-6612",
  phone: "+358 41 369 8110",
  affiliation: "Aalto University — Department of Bioproducts and Biosystems",

  metrics: [
    { value: "20", label: "Peer-reviewed articles" },
    { value: "10", label: "H-index (Scopus, 2026)" },
    { value: "250+", label: "Citations" },
    { value: "104k€", label: "Personal research funding" },
  ],

  about: [
    "I am a postdoctoral researcher working at the intersection of hyperspectral imaging, chemometrics, and machine learning. My work translates raw spectra into quantitative, spatially resolved knowledge about materials (bio-based)—from nanoscale to micron to façade panels imaged from a drone.",
    "I completed my doctorate with distinction (top 20%) at Aalto University in 2023, developing near-infrared hyperspectral methods to image and quantify chemical wood modification. I have since extended those methods from the lab bench to outdoor and airborne scales, and from classical chemometrics into deep learning.",
    "I am a postdoctoral researcher working at the intersection of hyperspectral imaging, chemometrics, and machine learning. My work translates raw spectra into quantitative, spatially resolved knowledge about materials (bio-based)—from nanoscale to micron to façade panels imaged from a drone."
  ],

  research_areas: [
    {
      id: "lab",
      no: "01",
      title: "Lab-scale hyperspectral imaging",
      summary: "Push-broom SWIR and VIS/NIR imaging of wood, cellulose and bio-composites. Chemical mapping at mm–µm scale for modification, moisture, and degradation studies.",
      tags: ["SWIR 900–2500 nm", "VIS/NIR", "Confocal Raman", "FTIR imaging"]
    },
    {
      id: "outdoor",
      no: "02",
      title: "Outdoor & field imaging",
      summary: "Radiometric and illumination-robust pipelines for imaging treated wood façades, fire-retardant coatings, and weathering under realistic conditions.",
      tags: ["Radiometric correction", "Fire classification", "Weathering"]
    },
    {
      id: "drone",
      no: "03",
      title: "Drone / airborne hyperspectral",
      summary: "UAV-borne hyperspectral surveys for bio-based material performance at building scale — linking bench spectra to full façades and landscapes.",
      tags: ["UAV payloads", "Geometric correction", "Spectral-spatial fusion"]
    },
    {
      id: "ml",
      no: "04",
      title: "Chemometrics & machine learning",
      summary: "Classical multivariate methods (PCA, PLS, PLS-DA) and modern deep learning (CNNs, spectral-spatial networks) for classification, regression, and unmixing of spectral data.",
      tags: ["PLS-DA", "CNNs", "Transfer learning", "MATLAB · Python"]
    }
  ],

  projects: [
    {
      title: "Fire classification of treated wood from hyperspectral data",
      venue: "ACS Sensors · submitted 2026",
      body: "Developed a spectral-machine-learning pipeline that predicts the fire-performance class of fire-retardant-treated wood directly from NIR hyperspectral images — replacing destructive cone-calorimeter tests for screening.",
      stack: ["SWIR HSI", "PLS-DA", "CNN"],
      accent: 0
    },
    {
      title: "Quantitative moisture mapping of acetylated wood",
      venue: "Journal of Materials Science · 2022",
      body: "A PLS regression model on NIR hyperspectral data that predicts moisture-content distribution across acetylated wood surfaces with sub-millimeter spatial resolution.",
      stack: ["NIR HSI", "PLS regression"],
      accent: 1
    },
    {
      title: "Resin distribution in impregnated wood across spatial scales",
      venue: "Materials & Design · 2023",
      body: "Multimodal chemical imaging (NIR, FTIR, UMSP) revealing how melamine-formaldehyde resin actually distributes inside wood, from macro coupons down to the cell-wall level.",
      stack: ["Multimodal imaging", "Clustering"],
      accent: 2
    },
    {
      title: "Brown-rot decay tracked by NIR imaging",
      venue: "Frontiers in Plant Science · 2022",
      body: "Visualizing progressive fungal decay of wood non-destructively with near-infrared imaging and multivariate analysis — a method now used across decay-study partners.",
      stack: ["NIR HSI", "MCR-ALS"],
      accent: 3
    }
  ],

  // Full publications (from your provided list), ordered newest → oldest.
  publications: [
    { year: 2026, type: "journal", featured: true, authors: "Awais, M., Altgen, M., Vartdal-Gjerde, I., Liland, K. H., Ross, L., & Burud, I.", title: "Hyperspectral Sensing Predicts the Fire Classification of Treated Wood", venue: "ACS Sensors (submitted 25.01.2026)" },
    { year: 2026, type: "journal", authors: "Guillen, E. C., Babaeipour, S., Nousiainen, P., Forssell, S., Forsman, N., Schlapp-Hackl, I., Awais, M., Österberg, M., & Dessbesell, L.", title: "Bio-based dispersion coating designed for enhanced functionality, recyclability and economic feasibility", venue: "Bioresource Technology 444, 133924", doi: "10.1016/j.biortech.2026.133924" },
    { year: 2025, type: "journal", featured: true, authors: "Zhang, S., Koskela, S., Meinhard, H., Penttilä, P., Awais, M., Linder, M., Wang, S., & Rautkari, L.", title: "Multiscale interface engineering enables strong and water-resistant wood bonding", venue: "Nature Communications 16, 7902", doi: "10.1038/s41467-025-63239-y" },
    { year: 2025, type: "journal", authors: "Belt, T., Awais, M., Nousiainen, P., Rautkari, L., & Mäkelä, M.", title: "Cell Wall Polymer Degradation during Rhodonia placenta Brown Rot Decay of Thermally Modified and Unmodified Wood", venue: "ACS Sustainable Chemistry & Engineering 13, 17050–17060" },
    { year: 2025, type: "journal", authors: "Belt, T., & Awais, M.", title: "Progressive degradation of acetylated wood by the brown rot fungi Coniophora puteana and Rhodonia placenta", venue: "Wood Science and Technology 59 (13)" },
    { year: 2025, type: "conference", authors: "Awais, M., Altgen, M., Gjerde, I., Karlsen, A., Liland, K., Ross, L., & Burud, I.", title: "Hyperspectral Imaging for Fire Performance Classification of Wood Façades", venue: "22nd International Conference on Near Infrared Spectroscopy (NIR 2025), Rome, Italy" },
    { year: 2024, type: "journal", authors: "Cucharero, J., Awais, M., Valkonen, M., Kammiovirta, K., Rautkari, L., Lokki, T., & Hänninen, T.", title: "Influence of moisture on the sound absorption properties of wood-based pulp fibre foams", venue: "Materials Today Sustainability 27, 100854" },
    { year: 2024, type: "journal", authors: "Sultan, T., Altgen, D., Awais, M., Rautkari, L., & Altgen, M.", title: "Impact of a conditioning step during the treatment of wood with melamine-formaldehyde resin on dimensional stabilization", venue: "Holzforschung 78 (1), 37–46" },
    { year: 2024, type: "journal", authors: "Belt, T., Altgen, M., Awais, M., Nopens, M., & Rautkari, L.", title: "Degradation by brown rot fungi increases the hygroscopicity of heat-treated wood", venue: "International Biodeterioration and Biodegradation 186, 105690" },
    { year: 2024, type: "conference", authors: "Awais, M., Altgen, M., Ross, L., Thiis, T. K., Petersen, A. J., & Burud, I.", title: "Hyperspectral mapping of fire-retardant effectiveness in wood", venue: "20th Meeting of the Northern European Network for Wood Science and Engineering, Edinburgh" },
    { year: 2024, type: "conference", authors: "Valkonen, M., Awais, M., & Rautkari, L.", title: "Challenges in measuring the water vapour adsorption of wood using long-wavelength infrared thermal imaging", venue: "20th Meeting of the Northern European Network for Wood Science and Engineering, Edinburgh" },
    { year: 2023, type: "journal", featured: true, authors: "Altgen, M., Awais, M., Altgen, D., Klüppel, A., Koch, G., Mäkelä, M., Olbrich, A., & Rautkari, L.", title: "Chemical imaging to reveal the resin distribution in impregnation-treated wood at different spatial scales", venue: "Materials & Design 225, 111481" },
    { year: 2023, type: "thesis", featured: true, authors: "Awais, M.", title: "Hyperspectral imaging and chemometrics to investigate the chemical wood modification", venue: "Doctoral dissertation, Aalto University — 88 p." },
    { year: 2022, type: "journal", featured: true, authors: "Awais, M., Altgen, M., Mäkelä, M., Belt, T., & Rautkari, L.", title: "Quantitative prediction of moisture content distribution in acetylated wood using near-infrared hyperspectral imaging", venue: "Journal of Materials Science 57 (5), 3416–3429" },
    { year: 2022, type: "journal", authors: "Awais, M., Altgen, M., Belt, T., Teräväinen, V., Mäkelä, M., Altgen, D., Nopens, M., & Rautkari, L.", title: "Wood−Water Relations Affected by Anhydride and Formaldehyde Modification of Wood", venue: "ACS Omega 7 (46), 42199–42207" },
    { year: 2022, type: "journal", authors: "Belt, T., Awais, M., & Mäkelä, M.", title: "Chemical Characterization and Visualization of Progressive Brown Rot Decay of Wood by Near Infrared Imaging and Multivariate Analysis", venue: "Frontiers in Plant Science 13, 940745" },
    { year: 2022, type: "conference", authors: "Awais, M., Altgen, M., Mäkelä, M., Belt, T., & Rautkari, L.", title: "Hyperspectral Imaging Predicts the Moisture Content Distribution in Acetylated Wood", venue: "European Conference on Wood Modification, Nancy, France" },
    { year: 2022, type: "conference", authors: "Valkonen, M., Awais, M., Mäkelä, M., Orelma, H., & Rautkari, L.", title: "Non-destructive nanocellulose coating thickness and grammage determination with near-infrared hyperspectral imaging", venue: "18th Northern European Network for Wood Science and Engineering, Göttingen" },
    { year: 2022, type: "conference", authors: "Kurkowiak, K., Altgen, M., Awais, M., Rautkari, L., & Militz, H.", title: "Quality control of esterified wood using hyperspectral imaging", venue: "18th Northern European Network for Wood Science and Engineering, Göttingen" },
    { year: 2022, type: "conference", authors: "Cucharero Moya, J., Ceccherini, S., Awais, M., Kammiovirta, K., Maloney, T., Rautkari, L., Lokki, T., & Hänninen, T.", title: "Studies on the sound absorption properties of wood-based pulp fibre foams", venue: "24th International Congress on Acoustics, Korea" },
    { year: 2021, type: "journal", authors: "Spiliopoulos, P., Spirk, S., Pääkkönen, T., Viljanen, M., Svedström, K., Pitkänen, L., Awais, M., & Kontturi, E.", title: "Visualizing Degradation of Cellulose Nanofibers by Acid Hydrolysis", venue: "Biomacromolecules 22 (4), 1399–1405" },
    { year: 2020, type: "journal", featured: true, authors: "Awais, M., Altgen, M., Mäkelä, M., Altgen, D., & Rautkari, L.", title: "Hyperspectral Near-Infrared Image Assessment of Surface-Acetylated Solid Wood", venue: "ACS Applied Biomaterials 3 (8), 5223–5232" },
    { year: 2020, type: "journal", authors: "Altgen, M., Awais, M., Altgen, D., Klüppel, A., Mäkelä, M., & Rautkari, L.", title: "Distribution and curing reactions of melamine formaldehyde resin in cells of impregnation-modified wood", venue: "Scientific Reports 10, 3366" },
    { year: 2020, type: "journal", authors: "Penttilä, P. A., Altgen, M., Awais, M., Österberg, M., Rautkari, L., & Schweins, R.", title: "Bundling of cellulose microfibrils in native and polyethylene glycol-containing wood cell walls revealed by small-angle neutron scattering", venue: "Scientific Reports 10, 20844" },
    { year: 2020, type: "journal", authors: "Altgen, M., Awais, M., Altgen, D., Kyyrö, S., Seppäläinen, H., & Rautkari, L.", title: "Micro-tensile behavior of Scots pine sapwood after heat treatments in superheated steam or pressurized hot water", venue: "Journal of Materials Science 55 (26), 12621–12635" },
    { year: 2020, type: "conference", authors: "Penttilä, P., Altgen, M., Awais, M., Zitting, A., Österberg, M., Schweins, R., & Rautkari, L.", title: "Observing microfibril bundles in wood by small-angle neutron scattering", venue: "Northern European Network for Wood Science and Engineering (Virtual)" },
    { year: 2018, type: "journal", authors: "Awais, M., Tanninen, P., Leppänen, T., Matthews, S., Sorvari, J., Varis, J., & Backfolk, K.", title: "A computational and experimental analysis of crease behavior in press forming process", venue: "Procedia Manufacturing 17, 835–842" },
    { year: 2018, type: "journal", authors: "Zaheer, M., Awais, M., Rautkari, L., & Sorvari, J.", title: "Finite element analysis of paperboard package under compressional load", venue: "Procedia Manufacturing 17, 1162–1170" },
    { year: 2017, type: "journal", featured: true, authors: "Awais, M., Sorvari, J., Tanninen, P., & Leppänen, T.", title: "Finite element analysis of the press forming process", venue: "International Journal of Mechanical Sciences 131–132, 767–775" },
    { year: 2016, type: "thesis", authors: "Awais, M.", title: "Enhancing the 3-dimensional forming of paperboard with modelling and simulation", venue: "Master's thesis, LUT University — 78 p." }
  ],

  experience: [
    { period: "2025 — now",   role: "Postdoctoral Researcher",         where: "Aalto University, Bioproducts and Biosystems", loc: "Espoo, Finland" },
    { period: "2024 — 2025",  role: "Postdoctoral Researcher",         where: "Norwegian University of Life Sciences (NMBU), Physics",      loc: "Ås, Norway" },
    { period: "2024",         role: "Research Scientist (Guest)",      where: "NIBIO — Forest and Forest Resources",         loc: "Ås, Norway" },
    { period: "2023 — 2024",  role: "Postdoctoral Researcher",         where: "Aalto University, Bioproducts and Biosystems", loc: "Espoo, Finland" },
    { period: "2018 — 2023",  role: "Doctoral Candidate",              where: "Aalto University, Bioproducts and Biosystems", loc: "Espoo, Finland" },
    { period: "2016 — 2017",  role: "Research Assistant",              where: "LUT University, Mechanical Engineering",       loc: "Lappeenranta, Finland" },
    { period: "2015 — 2016",  role: "Research Assistant",              where: "Stora Enso Research Center",                   loc: "Imatra, Finland" },
    { period: "2013",         role: "Junior Researcher",               where: "Institute of Materials Science of Barcelona",  loc: "Barcelona, Spain" }
  ],

  education: [
    { year: "2023", degree: "D.Sc. (Technology), Chemical Engineering", where: "Aalto University, Finland — Distinction (Top 20%)" },
    { year: "2016", degree: "M.Sc. (Technology), Mechanical Engineering", where: "LUT University, Finland" },
    { year: "2014", degree: "B.Sc. (Technology), Materials Science & Engineering", where: "GIK Institute, Pakistan" }
  ],

  teaching: [
    { role: "Responsible teacher", course: "CHEM-E2170 — Advanced Wood Science D", level: "MSc / DSc", since: "2023" },
    { role: "Co-teacher",           course: "CHEM-E2127 — Applied Mechanics of Wood Materials", level: "MSc",       since: "2025" },
    { role: "Co-teacher",           course: "CHEM-C2470 — Forests, Wood and Carbon", level: "BSc",                   since: "2025" },
    { role: "Co-teacher",           course: "CHEM-E2235 — Wood Products and Processes", level: "MSc",                since: "2025" },
    { role: "Co-teacher",           course: "CHEM-E2225 — Wood Material Science", level: "MSc",                      since: "2023" }
  ],

  supervision: [
    { what: "Doctoral advisor", count: "1 ongoing (2023 — present)" },
    { what: "MSc theses", count: "6 supervised (2015 — 2025)" },
    { what: "Summer trainees", count: "1 (2025)" }
  ],

  awards: [
    { year: "2024", title: "Award of Excellence — Best Doctoral Thesis", where: "School of Chemical Engineering, Aalto University", amount: "3,000 €" },
    { year: "2024", title: "Tutkijat maailmalle — post-doc research abroad", where: "Research proposal & cost plan (PI)",              amount: "20,000 €" },
    { year: "2023", title: "Säätiöiden post-doc -pooli — NMBU mobility",    where: "Research proposal (PI)",                             amount: "60,000 €" },
    { year: "2019–23", title: "Doctoral support grants (7 foundations)",     where: "Tekniikan Edistämissäätiö, Walter Ahlström, Eero Kivimaa a.o.", amount: "21,000 €" }
  ],

  skills: {
    analytical: ["FTIR", "UV/VIS/NIR", "Raman & confocal Raman", "SWIR hyperspectral", "Drone HSI", "SEM", "PiFM (Nano-IR AFM)", "XRF", "ICP-OES", "TGA / DSC", "DVS", "GC-MS", "Cone calorimetry"],
    data:       ["Chemometrics (PCA, PLS, PLS-DA)", "Clustering", "Machine learning", "Deep learning (CNNs)", "Image processing", "Multivariate statistics"],
    coding:     ["MATLAB", "Python", "NumPy · SciPy · pandas", "scikit-learn", "PyTorch (applied)", "Data visualization"],
    languages:  ["English (C2)", "Urdu (native)", "Swedish (A2)", "Finnish (basic)"]
  }
};
