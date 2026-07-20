/* ============================================================================
   MORONES LAB — ARCHIVO DE CONTENIDO
   ----------------------------------------------------------------------------
   👉 ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR.
      Aquí van integrantes, publicaciones, líneas, noticias, reclutamiento, etc.
      El diseño se genera solo a partir de estos datos.

   Reglas rápidas:
   • Los textos en dos idiomas usan la forma  { en: "...", es: "..." }
   • Nombres, títulos de artículos, revistas y DOIs NO se traducen.
   • Para agregar algo, copia un bloque, pégalo y cambia el contenido.
   • Cada elemento de una lista termina en coma, menos el último.
   ========================================================================== */

const SITE = {

  /* Idioma inicial: "en" o "es" */
  defaultLang: "en",

  /* --- Marca -------------------------------------------------------------- */
  brand: {
    name: "Morones Lab",
    version: "1.2",
    tagline: {
      en: "Smart Therapeutics & Biofactories",
      es: "Terapias Inteligentes y Biofábricas",
    },
  },

  /* --- Investigador principal (PI) ---------------------------------------- */
  pi: {
    name: "José Rubén Morones-Ramírez",
    role: {
      en: "Principal Investigator · Professor, UANL",
      es: "Investigador Principal · Profesor, UANL",
    },
    photo: "", // pon un headshot que te guste en assets/img/ y su nombre aquí (o deja "" para iniciales)
    bio: {
      en: "We engineer biology at the interface of synthetic biology, nanotechnology and metabolic engineering, turning living cells and nanomaterials into smart therapies and programmable biofactories. Trained in the Collins Lab at MIT.",
      es: "Diseñamos biología en la frontera entre biología sintética, nanotecnología e ingeniería metabólica, convirtiendo células vivas y nanomateriales en terapias inteligentes y biofábricas programables. Formado en el Collins Lab del MIT.",
    },
    // Pon aquí tu CV en PDF (colócalo en assets/cv.pdf) para el botón "Descargar CV".
    cv: "assets/cv.pdf",
    links: {
      email: "jose.moronesrmr@uanl.edu.mx",
      scholar: "https://scholar.google.com.mx/citations?user=N7WfSc0AAAAJ",
      orcid: "",     // URL de ORCID
      linkedin: "",
    },
  },

  /* --- Hero (encabezado principal) ---------------------------------------- */
  hero: {
    eyebrow: "Synthetic Biology · Nanotechnology · UANL",
    headline: {
      en: "Engineering living systems into smart medicine and biofactories.",
      es: "Ingeniería de sistemas vivos para una medicina inteligente y biofábricas.",
    },
    sub: {
      en: "A research group at Universidad Autónoma de Nuevo León building the next generation of therapeutics and microbial biofactories through synthetic biology and nanotechnology.",
      es: "Un grupo de investigación en la Universidad Autónoma de Nuevo León que construye la próxima generación de terapias y biofábricas microbianas mediante biología sintética y nanotecnología.",
    },
    // Foto de fondo del hero (opcional). Pon el archivo en assets/img/ y su
    // nombre aquí; se le aplica un tratamiento duotono azul automáticamente.
    // (Vacío = se muestra la animación de partículas.)
    image: "",
    // Estado de reclutamiento que aparece como "píldora" en el hero.
    recruiting: { en: "Recruiting students & postdocs", es: "Reclutando estudiantes y posdoctorantes" },
  },

  /* --- Sobre el laboratorio ----------------------------------------------- */
  about: {
    body: {
      en: "Morones Lab combines synthetic biology, nanomaterials and metabolic engineering to design cells and materials that sense, compute and respond. Our work spans antimicrobial nanotechnology, engineered living materials, and microbial and algal biofactories that produce high value compounds sustainably.",
      es: "Morones Lab combina biología sintética, nanomateriales e ingeniería metabólica para diseñar células y materiales que detectan, computan y responden. Nuestro trabajo abarca nanotecnología antimicrobiana, materiales vivos de ingeniería y biofábricas microbianas y de microalgas que producen compuestos de alto valor de forma sostenible.",
    },
  },

  /* --- Números del laboratorio (banda de credibilidad) -------------------
     ⚠️ Ajusta con tus cifras reales.                                          */
  stats: [
    { value: "17.4", suffix: "k+", label: { en: "Citations", es: "Citas" } },
    { value: "34", suffix: "", label: { en: "h-index", es: "índice h" } },
    { value: "90", suffix: "+", label: { en: "Publications", es: "Publicaciones" } },
    { value: "60", suffix: "+", label: { en: "Trainees mentored", es: "Estudiantes formados" } },
  ],

  /* --- Líneas de investigación (bento) ------------------------------------ */
  research: [
    {
      title: { en: "Smart Therapeutics & Nanomedicine", es: "Terapias Inteligentes y Nanomedicina" },
      summary: {
        en: "Stimuli-responsive nanoparticles and engineered systems that deliver, potentiate and remotely control therapeutic action.",
        es: "Nanopartículas sensibles a estímulos y sistemas de ingeniería que liberan, potencian y controlan de forma remota la acción terapéutica.",
      },
      tags: ["nanomedicine", "drug potentiation", "gene silencing"],
      image: "science-fluorescence.jpg", // fluorescencia de células (de tu paper 2013 en Sci. Transl. Med.)
      featured: true,
    },
    {
      title: { en: "Microbial & Algal Biofactories", es: "Biofábricas Microbianas y de Microalgas" },
      summary: {
        en: "Metabolic engineering, co-cultivation and biocatalysis to manufacture fuels, chemicals and bioproducts sustainably.",
        es: "Ingeniería metabólica, co-cultivo y biocatálisis para fabricar combustibles, químicos y bioproductos de forma sostenible.",
      },
      tags: ["microalgae", "metabolic engineering", "biocatalysis"],
    },
    {
      title: { en: "Antimicrobial Nanosystems", es: "Nanosistemas Antimicrobianos" },
      summary: {
        en: "Green-synthesized metal nanoparticles and combination formulations that overcome multidrug resistance.",
        es: "Nanopartículas metálicas de síntesis verde y formulaciones combinadas que vencen la multirresistencia.",
      },
      tags: ["silver nanoparticles", "antibiotic resistance"],
      image: "science-tem.png", // TEM de tus nanopartículas de plata
    },
    {
      title: { en: "Synthetic Biology & Living Materials", es: "Biología Sintética y Materiales Vivos" },
      summary: {
        en: "Genetic circuits and synthetic-living (vita) materials that turn cells into responsive, functional matter.",
        es: "Circuitos genéticos y materiales sintético-vivos (vita) que convierten células en materia funcional y sensible.",
      },
      tags: ["living materials", "genetic circuits"],
    },
  ],

  /* --- Publicaciones -----------------------------------------------------
     Se agrupan y ordenan por año automáticamente. "featured: true" marca los
     artículos insignia (uno de ellos se destaca arriba en grande).
     Campos: year, authors, title, venue, doi, url, abstract, description{en,es},
     tags[], featured, pdf (enlace opcional al PDF).                           */
  publications: [
    /* --- Artículos insignia (clásicos más citados) --- */
    {
      year: 2013,
      authors: "Morones-Ramírez, J. R., Winkler, J. A., Spina, C. S., Collins, J. J.",
      title: "Silver enhances antibiotic activity against Gram-negative bacteria",
      venue: "Science Translational Medicine, 5(190), 190ra81",
      doi: "10.1126/scitranslmed.3006276", citations: 959,
      tags: ["silver", "antibiotic potentiation", "antimicrobial resistance"],
      featured: true,
      // Cobertura de prensa (aparece como "En las noticias" en la publicación).
      press: [
        { name: "BBC News" }, { name: "Nature" }, { name: "The Economist" }, { name: "Scientific American" },
        { name: "The Wall Street Journal" }, { name: "LA Times" }, { name: "Fox News" }, { name: "National Geographic" }, { name: "Discover" },
      ],
      description: {
        en: "A landmark paper (from the Collins Lab at MIT) showing that silver ions potentiate a broad range of antibiotics against Gram-negative bacteria and can turn an antibiotic-resistant infection treatable.",
        es: "Un artículo emblemático (del Collins Lab en el MIT) que demostró que los iones de plata potencian una amplia gama de antibióticos contra bacterias Gram-negativas y pueden volver tratable una infección resistente.",
      },
    },
    {
      year: 2005,
      authors: "Morones, J. R., Elechiguerra, J. L., Camacho, A., Holt, K., Kouri, J. B., Ramírez, J. T., Yacamán, M. J.",
      title: "The bactericidal effect of silver nanoparticles",
      venue: "Nanotechnology, 16(10), 2346–2353",
      doi: "10.1088/0957-4484/16/10/059", citations: 9087,
      image: "assets/img/science-tem.png",
      tags: ["silver nanoparticles", "antibacterial"],
      featured: true,
      description: {
        en: "One of the most cited studies on nanoscale silver, establishing how silver nanoparticles in the 1–10 nm range attack Gram-negative bacteria.",
        es: "Uno de los estudios más citados sobre plata a nanoescala, que estableció cómo las nanopartículas de plata de 1–10 nm atacan a las bacterias Gram-negativas.",
      },
    },

    /* --- Producción reciente (2023) --- */
    {
      year: 2023,
      authors: "Tabatabaeifar, F., Isaei, E., Kalantar-Neyestanaki, D., Morones-Ramírez, J. R.",
      title: "Antimicrobial and Antibiofilm Effects of Combinatorial Treatment Formulations of Anti-Inflammatory Drugs–Common Antibiotics against Pathogenic Bacteria",
      venue: "Pharmaceutics, 15(1), 4",
      doi: "10.3390/pharmaceutics15010004",
      tags: ["antimicrobial", "antibiofilm", "antibiotic resistance"],
      description: {
        en: "Combinations of anti-inflammatory drugs (ibuprofen, aspirin, dexamethasone) with common antibiotics were tested against multidrug-resistant clinical S. aureus and P. aeruginosa. Ibuprofen and aspirin lowered the antibiotic doses needed and suppressed biofilm genes, while dexamethasone did the opposite.",
        es: "Se probaron combinaciones de antiinflamatorios (ibuprofeno, aspirina, dexametasona) con antibióticos comunes contra aislados clínicos multirresistentes de S. aureus y P. aeruginosa. El ibuprofeno y la aspirina redujeron las dosis de antibiótico necesarias y disminuyeron genes de biofilm, mientras que la dexametasona tuvo el efecto contrario.",
      },
    },
    {
      year: 2023,
      authors: "Alishah Aratboni, H., Rafiei, N., Mehdizadeh Allaf, M., Abedini, S., Rasheed, R. N., Seif, A., Barati, B., Wang, S., Morones-Ramírez, J. R.",
      title: "Nanotechnology: An outstanding tool for increasing and better exploitation of microalgae valuable compounds",
      venue: "Algal Research, 71, 103019",
      doi: "10.1016/j.algal.2023.103019",
      tags: ["nanotechnology", "microalgae", "bioenergy"],
      description: {
        en: "A review of how engineered nanoparticles can improve microalgae cultivation—boosting CO₂ uptake, light use and growth—to increase yields of lipids, pigments, proteins and bioactive compounds for energy, food and pharma.",
        es: "Una revisión de cómo las nanopartículas diseñadas pueden mejorar el cultivo de microalgas —potenciando la captación de CO₂, el uso de la luz y el crecimiento— para aumentar el rendimiento de lípidos, pigmentos, proteínas y compuestos bioactivos con aplicaciones en energía, alimentos y farmacéutica.",
      },
    },
    {
      year: 2023,
      authors: "Castañeda-Aude, J. E., Morones-Ramírez, J. R., De Haro-Del Río, D. A., León-Buitimea, A., Barriga-Castro, E. D., Escárcega-González, C. E.",
      title: "Ultra-Small Silver Nanoparticles: A Sustainable Green Synthesis Approach for Antibacterial Activity",
      venue: "Antibiotics, 12(3), 574",
      doi: "10.3390/antibiotics12030574",
      tags: ["silver nanoparticles", "green synthesis", "antibacterial"],
      description: {
        en: "Citrus peel residues (orange, lemon, grapefruit) were used as green reducing agents to make ultra-small silver nanoparticles (~2.4 nm) with potent activity against a multidrug-resistant clinical strain of S. aureus.",
        es: "Se usaron residuos de cáscara de cítricos (naranja, limón, toronja) como agentes reductores verdes para producir nanopartículas de plata ultrapequeñas (~2.4 nm) con potente actividad contra una cepa clínica multirresistente de S. aureus.",
      },
    },
    {
      year: 2023,
      authors: "Caamal-Herrera, I. O., Erreguin-Isaguirre, M. B., León-Buitimea, A., Morones-Ramírez, J. R.",
      title: "Synthesis and Design of a Synthetic-Living Material Composed of Chitosan, Calendula officinalis Hydroalcoholic Extract, and Yeast with Applications as a Biocatalyst",
      venue: "ACS Omega, 8, 12716–12729",
      doi: "10.1021/acsomega.2c07847",
      tags: ["living materials", "chitosan", "biocatalysis"],
      description: {
        en: "Chitosan sponges functionalized with Calendula officinalis extract were built as a synthetic-living (\"vita\") material: highly porous, thermally stable, and able to host viable yeast that retained biocatalytic activity for up to seven days.",
        es: "Se construyeron esponjas de quitosano funcionalizadas con extracto de Calendula officinalis como material sintético-vivo (\"vita\"): muy porosas, térmicamente estables y capaces de alojar levadura viable que conservó actividad biocatalítica hasta por siete días.",
      },
    },
    {
      year: 2023,
      authors: "Naseema Rasheed, R., Pourbakhtiar, A., Mehdizadeh Allaf, M., Baharlooeian, M., Rafiei, N., Alishah Aratboni, H., Morones-Ramírez, J. R., Winck, F. V.",
      title: "Microalgal co-cultivation — recent methods, trends in omic-studies, applications, and future challenges",
      venue: "Frontiers in Bioengineering and Biotechnology, 11, 1193424",
      doi: "10.3389/fbioe.2023.1193424",
      tags: ["microalgae", "co-cultivation", "microbial consortia"],
      description: {
        en: "A review of microalgae co-cultivation—microalgae paired with bacteria, fungi or other microalgae—for sustainable bioproduction, wastewater treatment and greenhouse-gas reduction, including what omic studies reveal about community interactions.",
        es: "Una revisión del co-cultivo de microalgas —microalgas junto a bacterias, hongos u otras microalgas— para bioproducción sostenible, tratamiento de aguas residuales y reducción de gases de efecto invernadero, incluyendo lo que los estudios ómicos revelan sobre las interacciones de estas comunidades.",
      },
    },
    {
      year: 2023,
      authors: "Ripoll, M., Lerma-Escalera, J. A., Morones-Ramírez, J. R., Rios-Solis, L., Betancor, L.",
      title: "New perspectives into Gluconobacter-catalysed biotransformations",
      venue: "Biotechnology Advances, 65, 108127",
      doi: "10.1016/j.biotechadv.2023.108127",
      tags: ["industrial biotechnology", "biocatalysis", "metabolic engineering"],
      description: {
        en: "A review of recent advances using the bacterium Gluconobacter as an industrial biocatalyst for selective oxidation reactions, and how genetic/metabolic engineering, cell immobilization and bioreactor design improve its performance.",
        es: "Una revisión de los avances recientes en el uso de la bacteria Gluconobacter como biocatalizador industrial para reacciones de oxidación selectiva, y cómo la ingeniería genética y metabólica, la inmovilización celular y el diseño de biorreactores mejoran su desempeño.",
      },
    },
    {
      year: 2023,
      authors: "Alishah Aratboni, H., Rafiei, N., Uscanga-Palomeque, A. C., Luna Cruz, I. E., Parra-Saldivar, R., Morones-Ramírez, J. R.",
      title: "Design of a nanobiosystem with remote photothermal gene silencing in Chlamydomonas reinhardtii to increase lipid accumulation and production",
      venue: "Microbial Cell Factories, 22, 61",
      doi: "10.1186/s12934-023-02063-9",
      tags: ["gold nanoparticles", "gene silencing", "biofuels"],
      description: {
        en: "Gold nanoparticles decorated with sense/antisense oligonucleotides (FANSAO) act as an LED-driven optical switch that photothermally silences a gene in microalgae, raising lipid accumulation by silencing the CACT gene 90.7%—a controllable route to biofuels.",
        es: "Nanopartículas de oro decoradas con oligonucleótidos sentido/antisentido (FANSAO) funcionan como un interruptor óptico activado por LED que silencia genes en microalgas mediante calentamiento fototérmico, aumentando la acumulación de lípidos al silenciar el gen CACT en 90.7%: una ruta controlable hacia biocombustibles.",
      },
    },
    {
      year: 2023,
      authors: "Garza-Cervantes, J. A., Mendiola-Garza, G., León-Buitimea, A., Morones-Ramírez, J. R.",
      title: "Synergistic antibacterial effects of exopolysaccharides/nickel-nanoparticles composites against multidrug-resistant bacteria",
      venue: "Scientific Reports, 13, 21519",
      doi: "10.1038/s41598-023-48821-y",
      tags: ["antimicrobial", "nanoparticles", "antibiotic resistance"],
      description: {
        en: "Nickel-oxide nanoparticles capped with microbial exopolysaccharides act as a sensitizer that synergistically boosts common antibiotics (up to eightfold) against multidrug-resistant S. aureus and P. aeruginosa.",
        es: "Nanopartículas de óxido de níquel recubiertas con exopolisacáridos microbianos actúan como sensibilizador que potencia de forma sinérgica antibióticos comunes (hasta ocho veces) contra S. aureus y P. aeruginosa multirresistentes.",
      },
    },
    {
      year: 2023,
      authors: "Albalate-Ramírez, A., Alcalá-Rodríguez, M. M., Miramontes-Martínez, L. R., Estrada-Baltazar, A., Galván-Arzola, U., López-Hernández, B. N., Morones-Ramírez, J. R., Rivas-García, P.",
      title: "The importance of substrate formulation on the hydrolysis process in anaerobic digestion: a numerical and experimental study",
      venue: "Revista Mexicana de Ingeniería Química, 22(2), Bio239",
      doi: "10.24275/rmiq/Bio239",
      tags: ["anaerobic digestion", "methane", "modeling"],
      description: {
        en: "Experiments plus a D-Optimal design show that balancing carbohydrates, proteins and lipids drives synergistic hydrolysis and higher methane yields; a proposed co-digestion index cuts ADM1 model prediction error by up to 55.7%.",
        es: "Experimentos y un diseño D-Optimal muestran que equilibrar carbohidratos, proteínas y lípidos genera una hidrólisis sinérgica y mayores rendimientos de metano; el índice de co-digestión propuesto reduce el error de predicción del modelo ADM1 hasta en 55.7%.",
      },
    },

    /* --- Investigación previa (2005–2014) --- */
    {
      year: 2014,
      authors: "Morones-Ramírez, J. R.",
      title: "Coupling Metallic Nanostructures to Thermally Responsive Polymers Allows the Development of Intelligent Responsive Membranes",
      venue: "International Journal of Polymer Science, 2014, 1–7",
      doi: "10.1155/2014/967615",
      tags: ["responsive polymers", "membranes", "intelligent materials"],
      description: {
        en: "Coupling metallic nanostructures to thermally responsive polymers to build intelligent, stimuli-responsive membranes.",
        es: "Acoplamiento de nanoestructuras metálicas a polímeros termosensibles para construir membranas inteligentes y sensibles a estímulos.",
      },
    },
    {
      year: 2014,
      authors: "Morones-Ramírez, J. R.",
      title: "Development of Intelligent Nanomaterials as a Strategy to Solve Environmental Problems (Chapter 22)",
      venue: "Nanomaterials for Environmental Protection, Wiley, 1st Ed.",
      doi: "10.1002/9781118845530.ch22",
      tags: ["nanomaterials", "environment", "book chapter"],
      description: {
        en: "Book chapter on designing intelligent nanomaterials as a strategy to address environmental problems.",
        es: "Capítulo de libro sobre el diseño de nanomateriales inteligentes como estrategia para resolver problemas ambientales.",
      },
    },
    {
      year: 2013,
      authors: "Kalghatgi, S., Spina, C. S., Costello, J. C., Liesa, M., Morones-Ramírez, J. R., Slomovic, S., Molina, A., Shirihai, O. S., Collins, J. J.",
      title: "Bactericidal Antibiotics Induce Mitochondrial Dysfunction and Oxidative Damage in Mammalian Cells",
      venue: "Science Translational Medicine, 5(192), 192ra85",
      doi: "10.1126/scitranslmed.3006055", citations: 745, featured: true,
      image: "assets/img/science-fluorescence.jpg",
      tags: ["antibiotics", "oxidative stress", "mammalian cells"],
      description: {
        en: "A Collins-lab study showing that clinically relevant doses of bactericidal antibiotics induce oxidative damage in mammalian cells through a shared mechanism, with implications for antibiotic safety.",
        es: "Un estudio del Collins Lab que muestra que dosis clínicamente relevantes de antibióticos bactericidas inducen daño oxidativo en células de mamífero por un mecanismo compartido, con implicaciones para la seguridad de los antibióticos.",
      },
    },
    {
      year: 2013,
      authors: "Morones-Ramírez, J. R.",
      title: "Bioinspired Synthesis of Optically and Thermally Responsive Nanoporous Membranes",
      venue: "NPG Asia Materials, 5, e52",
      doi: "10.1038/am.2013.23",
      tags: ["responsive membranes", "nanoporous", "intelligent materials"],
      description: {
        en: "Bioinspired nanoporous membranes that respond to light and temperature, highlighted as the journal's Focus.",
        es: "Membranas nanoporosas bioinspiradas que responden a luz y temperatura, destacadas como el Focus de la revista.",
      },
    },
    {
      year: 2010,
      authors: "Morones-Ramírez, J. R., Frey, W.",
      title: "Room Temperature Synthesis of an Optically and Thermally Responsive Hybrid PNIPAM–Gold Nanoparticle",
      venue: "Journal of Nanoparticle Research, 12, 1401–1414",
      doi: "10.1007/s11051-009-9686-y",
      tags: ["gold nanoparticles", "PNIPAM", "responsive materials"],
      description: {
        en: "Room-temperature synthesis of a hybrid PNIPAM–gold nanoparticle that responds to both light and temperature.",
        es: "Síntesis a temperatura ambiente de una nanopartícula híbrida PNIPAM–oro que responde a la luz y a la temperatura.",
      },
    },
    {
      year: 2010,
      authors: "Morones-Ramírez, J. R.",
      title: "Environmentally Responsive Polymeric \"Intelligent\" Materials: The Ideal Components of Non-Mechanical Valves that Control Flow in Microfluidic Systems",
      venue: "Brazilian Journal of Chemical Engineering, 27, 1–14",
      doi: "10.1590/S0104-66322010000100001",
      tags: ["responsive polymers", "microfluidics", "intelligent materials"],
      description: {
        en: "Reviews environmentally responsive polymers as non-mechanical valves to control flow in microfluidic systems.",
        es: "Revisa los polímeros sensibles al ambiente como válvulas no mecánicas para controlar el flujo en sistemas microfluídicos.",
      },
    },
    {
      year: 2007,
      authors: "Morones-Ramírez, J. R., Frey, W.",
      title: "Environmentally Sensitive Silver Nanoparticles of Controlled Size Synthesized with PNIPAM as a Nucleating and Capping Agent",
      venue: "Langmuir, 23, 8180–8186",
      doi: "10.1021/la7008336", citations: 91, featured: true,
      tags: ["silver nanoparticles", "PNIPAM", "green synthesis"],
      description: {
        en: "Controlled-size silver nanoparticles synthesized using PNIPAM as both nucleating and capping agent.",
        es: "Nanopartículas de plata de tamaño controlado sintetizadas usando PNIPAM como agente nucleante y estabilizante.",
      },
    },
    {
      year: 2005,
      authors: "Elechiguerra, J. L., Burt, J. L., Morones-Ramírez, J. R., Camacho, A., Gao, X., Lara, H., José-Yacamán, M.",
      title: "Interaction of Silver Nanoparticles with HIV-1",
      venue: "Journal of Nanobiotechnology, 3, 6",
      doi: "10.1186/1477-3155-3-6", citations: 2513, featured: true,
      tags: ["silver nanoparticles", "HIV", "antiviral"],
      description: {
        en: "A highly cited study (top-3 most cited in the journal's history) showing how silver nanoparticles interact with HIV-1.",
        es: "Un estudio muy citado (top-3 más citados en la historia de la revista) que muestra cómo las nanopartículas de plata interactúan con el VIH-1.",
      },
    },


    /* --- Producción 2016–2026 (CV + Google Scholar) --- */
    { year: 2026, authors: "Morones-Ramírez, J. R., et al.", title: "Global Challenges and Advances in Energy, Food, and Water Sustainability to Strengthen Climate Resilience", venue: "ACS Agricultural Science & Technology", doi: "10.1021/acsagscitech.6c00516", tags: ["sustainability", "editorial"] },
    { year: 2026, authors: "Lerma-Escalera, A. I., Lerma-Escalera, J. A., Morones-Ramírez, J. R.", title: "Biphasic Metabolic Control of Shikimic Acid Production in E. coli via an Antisense RNA", venue: "ACS Omega", doi: "10.1021/acsomega.5c10440", tags: ["metabolic engineering", "synthetic biology"] },
    { year: 2026, authors: "Morones-Ramírez, J. R., et al.", title: "From Latin American Agro-Industrial Waste and CO2 to High-Value Bioproducts: Fermentation-Based Production Platforms for a Regional Bioeconomy", venue: "Fermentation", doi: "10.3390/fermentation12060268", tags: ["bioeconomy", "fermentation"] },
    { year: 2026, authors: "Morones-Ramírez, J. R., et al.", title: "Role of Biotechnology, Synthetic Biology, and Nanotechnology in Innovative Water Quality", venue: "ACS ES&T Water", doi: "10.1021/acsestwater.6c00613", tags: ["water", "review"] },
    { year: 2026, authors: "Vega-Vásconez, A., Castillo-Patiño, D. L., Garza-Cervantes, J. A., Santacruz, A., Morones-Ramírez, J. R.", title: "Probiotic and Postbiotic Interactions of Lactobacillus Strains with Candida albicans: Antifungal Effects Through Microbial Competition", venue: "Antibiotics, 15(3), 279", doi: "10.3390/antibiotics15030279", tags: ["probiotics", "antifungal"] },
    { year: 2026, authors: "Morones-Ramírez, J. R.", title: "Harnessing Optical Energy for Thermal Applications: Innovations and Integrations in Nanoparticle-Mediated Energy Conversion", venue: "Processes", doi: "10.3390/pr14020236", tags: ["nanoparticles", "optothermal", "review"] },
    { year: 2025, authors: "Morones-Ramírez, J. R.", title: "Biocircuitry and Living Programmable Materials: The Next Frontier in Synthetic Living Systems", venue: "ACS Materials Letters, 7, 2910–2935", doi: "10.1021/acsmaterialslett.5c00238", tags: ["living materials", "synthetic biology", "review"] },
    { year: 2025, authors: "Morales-Durán, N., León-Buitimea, A., Álvarez Martínez, R., Morones-Ramírez, J. R.", title: "Deciphering Common Genetic Pathways to Antibiotic Resistance in Escherichia coli Using a MEGA-Plate Evolution System", venue: "Antibiotics, 14(8), 841", doi: "10.3390/antibiotics14080841", tags: ["antibiotic resistance", "evolution"] },
    { year: 2025, authors: "Morales-Durán, N., Fuentes, S., García-Gallego, J., Treviño-Reséndez, J., García-Espinoza, J. D., Morones-Ramírez, R., Chávez, C.", title: "Numerical Modeling of Gentamicin Transport in Agricultural Soils: Implications for Environmental Pollution", venue: "Antibiotics, 14(8), 786", doi: "10.3390/antibiotics14080786", tags: ["antibiotics", "environment", "modeling"] },
    { year: 2025, authors: "Nahum, Y., Muhvich, J., Morones-Ramírez, J. R., Casillas-Vega, N. G., Zaman, M. H.", title: "Biofilms as potential reservoirs of antimicrobial resistance in vulnerable settings", venue: "Frontiers in Public Health, 13, 1568463", doi: "10.3389/fpubh.2025.1568463", tags: ["biofilms", "antimicrobial resistance"] },
    { year: 2025, authors: "Rodríguez-Recio, F. R., Garza-Cervantes, J. A., Balderas-Cisneros, F. D. J., Morones-Ramírez, J. R.", title: "Genomic Insights into and Lytic Potential of Native Bacteriophages M8-2 and M8-3 Against Multidrug-Resistant Pseudomonas aeruginosa", venue: "Antibiotics, 14(2), 110", doi: "10.3390/antibiotics14020110", tags: ["bacteriophages", "antimicrobial resistance"] },
    { year: 2025, authors: "Morones-Ramírez, J. R.", title: "Biotechnological and Nanotechnological Advancements in Water Sustainability", venue: "ACS ES&T Water, 5(3), 1064–1066", doi: "10.1021/acsestwater.5c00120", tags: ["water", "editorial"] },
    { year: 2025, authors: "Garza-Cárdenas, C. R., León-Buitimea, A., Siller-Ceniceros, A. A., Morones-Ramírez, J. R.", title: "Antisense Oligonucleotide-Capped Gold Nanoparticles as a Potential Strategy for Tackling Antimicrobial Resistance", venue: "Microbiology Research, 16(3), 70", doi: "10.3390/microbiolres16030070", tags: ["gold nanoparticles", "antimicrobial resistance", "review"] },
    { year: 2025, authors: "Castañeda-Aude, J. E., Díaz Barriga-Castro, E., Díaz-Muñoz, L. L., Garza-Cervantes, J. A., Rodríguez-Mirasol, J., Morones-Ramírez, J. R., Escárcega-González, C. E.", title: "Steam Distillation of Citrus Waste Extract for Antimicrobial Metal Nanoparticle Synthesis", venue: "Technologies, 13(7), 303", doi: "10.3390/technologies13070303", tags: ["green synthesis", "nanoparticles"] },
    { year: 2025, authors: "Almonte-Flores, D. C., Siller-Ceniceros, A. A., León-Buitimea, A., Morones-Ramírez, J. R.", title: "Biosynthesis of silver nanoparticles using fruit and leaf extracts of Capsicum chinense: Physicochemical evaluation and antimicrobial potential", venue: "MRS Advances", doi: "10.1557/s43580-025-01281-0", tags: ["silver nanoparticles", "green synthesis"] },
    { year: 2024, authors: "Rafiei, N., Alishah Aratboni, H., Alemzadeh, A., Saavedra-Alonso, S., Razi, H., Morones-Ramírez, J. R.", title: "Nano-Regulation of Gene Expression in Chlamydomonas reinhardtii: Harnessing AuNPs for Remotely Switchable Lipid Biosynthesis via Antisense Oligonucleotides", venue: "ACS Synthetic Biology, 13(6), 1694–1704", doi: "10.1021/acssynbio.3c00650", tags: ["gold nanoparticles", "gene regulation", "microalgae"] },
    { year: 2024, authors: "Siller-Ceniceros, A. A., Almonte-Flores, D. C., Sánchez-Castro, M. E., Martínez-Guerra, E., Rodríguez-Varela, J., García Gómez, N. A., Morones-Ramírez, J. R.", title: "Ag-NP-Decorated Carbon Nanostructures: Synthesis, Characterization, and Antimicrobial Properties", venue: "ACS Omega, 9(10), 11562–11573", doi: "10.1021/acsomega.3c08634", tags: ["silver nanoparticles", "antimicrobial"] },
    { year: 2024, authors: "Morales-Durán, N., León-Buitimea, A., Morones-Ramírez, J. R.", title: "Unraveling resistance mechanisms in combination therapy: A comprehensive review of recent advances and future directions", venue: "Heliyon", doi: "10.1016/j.heliyon.2024.e27984", tags: ["antibiotic resistance", "review"] },
    { year: 2024, authors: "Rosas-Mejía, H. G., León-Buitimea, A., Castillo-Patiño, D. L., Rivas-García, P., Fernandez Delgadillo, S. S., Salinas-Salazar, C., Morones-Ramírez, J. R.", title: "Transforming CO2 into Nutrients: Sustainable Production of Carotenoids Using Rhodotorula mucilaginosa UANL-001L Cultivated on Synechocystis sp. PCC 6803 Biomass", venue: "Industrial & Engineering Chemistry Research, 63(40), 17006–17013", doi: "10.1021/acs.iecr.4c01217", tags: ["CO2 valorization", "biofactories"] },
    { year: 2024, authors: "Castillo-Patiño, D. L., Rosas-Mejía, H. G., Albalate-Ramírez, A., Rivas-García, P., Carrillo-Castillo, A., Morones-Ramírez, J. R.", title: "Transforming Agro-Industrial Waste into Bioplastic Coating Films", venue: "ACS Omega, 9(42), 42970–42989", doi: "10.1021/acsomega.4c05924", tags: ["bioplastics", "waste valorization"] },
    { year: 2024, authors: "Siller-Ceniceros, A. A., Martínez-Loyola, J. C., León-Buitimea, A., Almonte-Flores, D. C., Sánchez-Castro, M. E., Morones-Ramírez, J. R.", title: "Coordination and Bioorganometallic Chemistry: Exploring the Potential Applications of Metal Coordination and Organometallic Complexes in Medical and Microbiological Advancements", venue: "IEEE Transactions on NanoBioscience", doi: "10.1109/tnb.2024.3351480", tags: ["metal complexes", "review"] },
    { year: 2023, authors: "Morones-Ramírez, J. R.", title: "Breaking New Ground: The Dawn of Nanopharmaceutics as Antimicrobials", venue: "Medicinal Chemistry", doi: "10.2174/0115734064267561230925060019", tags: ["nanopharmaceutics", "antimicrobial", "review"] },
    { year: 2022, authors: "León-Buitimea, A., Balderas-Cisneros, F. D. J., Garza-Cárdenas, C. R., Garza-Cervantes, J. A., Morones-Ramírez, J. R.", title: "Synthetic Biology Tools for Engineering Microbial Cells to Fight Superbugs", venue: "Frontiers in Bioengineering and Biotechnology, 10, 869206", doi: "10.3389/fbioe.2022.869206", tags: ["synthetic biology", "antimicrobial", "review"] },
    { year: 2022, authors: "León-Buitimea, A., Garza-Cárdenas, C. R., Román-García, M. F., Ramírez-Díaz, C. A., Ulloa-Ramírez, M., Morones-Ramírez, J. R.", title: "Nanomaterials-Based Combinatorial Therapy as a Strategy to Combat Antibiotic Resistance", venue: "Antibiotics, 11(6), 794", doi: "10.3390/antibiotics11060794", tags: ["nanomaterials", "antibiotic resistance", "review"] },
    { year: 2022, authors: "Torres-Álvarez, D., León-Buitimea, A., Albalate-Ramírez, A., Rivas-García, P., Hernández-Núñez, E., Morones-Ramírez, J. R.", title: "Conversion of banana peel into diverse valuable metabolites using an autochthonous Rhodotorula mucilaginosa strain", venue: "Microbial Cell Factories, 21(1)", doi: "10.1186/s12934-022-01834-0", tags: ["biofactories", "waste valorization"] },
    { year: 2021, authors: "Padilla-Cruz, A. L., Garza-Cervantes, J. A., Vasto-Anzaldo, X. G., García-Rivas, G., León-Buitimea, A., Morones-Ramírez, J. R.", title: "Synthesis and design of Ag–Fe bimetallic nanoparticles as antimicrobial synergistic combination therapies against clinically relevant pathogens", venue: "Scientific Reports, 11(1)", doi: "10.1038/s41598-021-84768-8", citations: 190, featured: true, tags: ["silver nanoparticles", "antimicrobial"] },
    { year: 2021, authors: "Benítez-Chao, D. F., León-Buitimea, A., Lerma-Escalera, J. A., Morones-Ramírez, J. R.", title: "Bacteriocins: an overview of antimicrobial, toxicity, and biosafety assessment by in vivo models", venue: "Frontiers in Microbiology, 12, 677", doi: "10.3389/fmicb.2021.630695", tags: ["bacteriocins", "review"] },
    { year: 2020, authors: "León-Buitimea, A., Garza-Cárdenas, C. R., Garza-Cervantes, J. A., Lerma-Escalera, J. A., Morones-Ramírez, J. R.", title: "The Demand for New Antibiotics: Antimicrobial Peptides, Nanoparticles, and Combinatorial Therapies as Future Strategies in Antibacterial Agent Design", venue: "Frontiers in Microbiology, 11, 1669", doi: "10.3389/fmicb.2020.01669", tags: ["antibiotic resistance", "review"] },
    { year: 2019, authors: "Alishah Aratboni, H., Rafiei, N., Morones-Ramírez, J. R.", title: "Biomass and lipid induction strategies in microalgae for biofuel production and other applications", venue: "Microbial Cell Factories, 18(1), 178", doi: "10.1186/s12934-019-1228-4", tags: ["microalgae", "biofuels", "review"] },
    { year: 2019, authors: "Granados-García, R., Lerma-Escalera, J. A., Morones-Ramírez, J. R.", title: "Metabolic Engineering and Synthetic Biology: synergies, future and challenges", venue: "Frontiers in Bioengineering and Biotechnology, 7, 36", doi: "10.3389/fbioe.2019.00036", tags: ["synthetic biology", "metabolic engineering", "review"] },
    { year: 2022, authors: "Morones-Ramírez, J. R.", title: "Guest Editorial: CINBI 2020 Special Issue", venue: "IEEE Transactions on NanoBioscience, 21(1), 86–88", doi: "10.1109/tnb.2021.3127210", tags: ["editorial", "nanobioengineering"] },
    { year: 2021, authors: "León-Buitimea, A., Morones-Ramírez, J. R., Yang, J. H., Peña-Miller, R.", title: "Editorial: Facing the Upcoming of Multidrug-Resistant and Extensively Drug-Resistant Bacteria — Novel Antimicrobial Therapies (NATs)", venue: "Frontiers in Bioengineering and Biotechnology, 9, 636278", doi: "10.3389/fbioe.2021.636278", tags: ["editorial", "antimicrobial resistance"] },
    { year: 2021, authors: "Morones-Ramírez, J. R.", title: "Reflections on the 2nd International Congress on NanoBioEngineering 2020", venue: "Frontiers in Bioengineering and Biotechnology, 9, 648634", doi: "10.3389/fbioe.2021.648634", tags: ["editorial", "nanobioengineering"] },
    { year: 2019, authors: "Morones-Ramírez, J. R.", title: "Guest Editorial: Special Section on Advances in NanoBioEngineering (ICNBE 2018)", venue: "IEEE Transactions on NanoBioscience, 18(4), 519–521", doi: "10.1109/tnb.2019.2944313", tags: ["editorial", "nanobioengineering"] },
    { year: 2018, authors: "Escárcega-González, C. E., Morones-Ramírez, J. R., et al.", title: "In vivo antimicrobial activity of silver nanoparticles produced via a green chemistry synthesis using Acacia rigidula as a reducing and capping agent", venue: "International Journal of Nanomedicine, 13, 2349", doi: "10.2147/ijn.s160605", citations: 229, featured: true, tags: ["silver nanoparticles", "green synthesis"] },
    { year: 2017, authors: "Garza-Cervantes, J. A., Escárcega-González, C. E., Morones-Ramírez, J. R., et al.", title: "Synergistic Antimicrobial Effects of Silver/Transition-metal Combinatorial Treatments", venue: "Scientific Reports, 7, 903", doi: "10.1038/s41598-017-01017-7", citations: 132, featured: true, tags: ["silver", "antimicrobial"] },
    { year: 2016, authors: "Garza-González, M. T., Barboza-Pérez, D., Morones-Ramírez, J. R., et al.", title: "Metal-Induced Production of a Novel Bioadsorbent Exopolysaccharide in a Native Rhodotorula mucilaginosa from the Mexican Northeastern Region", venue: "PLoS One, 11(2), e0148430", doi: "10.1371/journal.pone.0148430", tags: ["exopolysaccharide", "bioadsorbent"] },

    /* --- Back-catalog / colaboraciones (CV Dic 2025) --- */
    { year: 2024, authors: "Balderas-Cisneros, F. D. J., León-Buitimea, A., Zárate, X., Morones-Ramírez, J. R.", title: "Expression and purification of an NP-Hoc fusion protein: Utilizing influenza A nucleoprotein and phage T4 Hoc protein", venue: "Protein Expression and Purification, 221, 106506", doi: "10.1016/j.pep.2024.106506", tags: ["protein expression", "vaccine"] },
    { year: 2024, authors: "Torres-Álvarez, D., Bosques-Palomo, B., Morones-Ramírez, J. R., Aguirre-Soto, A., et al.", title: "Introduction of the lowest printable (channel) characteristic length (LPCL) as a geometrical metric for the SLA 3D printing of embedded negative micro-structures", venue: "Progress in Additive Manufacturing", doi: "10.1007/s40964-024-00788-6", tags: ["3D printing", "microfabrication"] },
    { year: 2022, authors: "Otun, S., Escrich, A., Lerma-Escalera, J. A., Morones-Ramírez, J. R., Rios-Solis, L., et al.", title: "The future of cassava in the era of biotechnology in Southern Africa", venue: "Critical Reviews in Biotechnology", doi: "10.1080/07388551.2022.2048791", tags: ["biotechnology", "review"] },
    { year: 2022, authors: "Ureña-Castillo, B., Morones-Ramírez, J. R., Escárcega-González, C. E., et al.", title: "Organic waste as reducing and capping agents for synthesis of silver nanoparticles with various applications", venue: "ChemistrySelect, 7(26), e202201023", doi: "10.1002/slct.202201023", tags: ["silver nanoparticles", "green synthesis"] },
    { year: 2022, authors: "Kalantar-Neyestanaki, D., Morones-Ramírez, J. R., Isaei, E., et al.", title: "High prevalence of multidrug-resistant and different SCCmec types among coagulase-negative staphylococci from clinical samples and healthcare workers in Kerman, Iran", venue: "Gene Reports, 26, 101428", doi: "10.1016/j.genrep.2021.101428", tags: ["antibiotic resistance", "staphylococci"] },
    { year: 2021, authors: "Aratboni, H. A., Rafiei, N., Lerma-Escalera, A. I., Balderas-Cisneros, F. D. J., Morones-Ramírez, J. R., et al.", title: "LED control of gene expression in a nanobiosystem composed of metallic nanoparticles and a genetically modified E. coli strain", venue: "Journal of Nanobiotechnology, 19(1)", doi: "10.1186/s12951-021-00937-x", tags: ["gene regulation", "nanoparticles"] },
    { year: 2021, authors: "León-Buitimea, A., Garza-Cervantes, J. A., Gallegos-Alvarado, D. Y., Osorio-Concepción, M., Morones-Ramírez, J. R.", title: "Nanomaterial-Based Antifungal Therapies to Combat Fungal Diseases: Aspergillosis, Coccidioidomycosis, Mucormycosis, and Candidiasis", venue: "Pathogens, 10(10), 1303", doi: "10.3390/pathogens10101303", tags: ["antifungal", "nanomaterials", "review"] },
    { year: 2021, authors: "Chávez-Reyes, J., Escárcega-González, C. E., Morones-Ramírez, J. R., Marichal-Cancino, B. A., et al.", title: "Susceptibility for some infectious diseases in patients with diabetes: the key role of glycemia", venue: "Frontiers in Public Health, 9, 559595", doi: "10.3389/fpubh.2021.559595", tags: ["diabetes", "infection", "review"] },
    { year: 2021, authors: "Benítez-Chao, D. F., Balderas-Cisneros, F. D. J., León-Buitimea, A., Morones-Ramírez, J. R.", title: "Design and in silico analysis of a whole-cell biosensor able to kill methicillin-resistant Staphylococcus aureus", venue: "Biotechnology and Applied Biochemistry", doi: "10.1002/bab.2210", tags: ["biosensor", "synthetic biology"] },
    { year: 2021, authors: "Aslani, S., Kiaei, S., Morones-Ramírez, J. R., Aratboni, H. A., Kalantar-Neyestanaki, D., et al.", title: "Determination of incompatibility group plasmids and copy number of the blaNDM-1 gene in carbapenem-resistant Klebsiella pneumoniae strains from Kerman, Iran", venue: "Journal of Medical Microbiology, 70(5), 001361", doi: "10.1099/jmm.0.001361", tags: ["antibiotic resistance", "klebsiella"] },
    { year: 2021, authors: "Ghaioumy, R., Tabatabaeifar, F., Morones-Ramírez, J. R., Kalantar-Neyestanaki, D., et al.", title: "Biofilm formation and molecular analysis of the intercellular adhesion gene cluster (icaABCD) among Staphylococcus aureus strains from children with adenoiditis", venue: "Iranian Journal of Microbiology, 13(4), 458", doi: "10.18502/ijm.v13i4.6969", tags: ["biofilm", "staphylococci"] },
    { year: 2020, authors: "Garza-Cervantes, J. A., Mendiola-Garza, G., Dugmore, T. I. J., Matharu, A. S., Morones-Ramírez, J. R., et al.", title: "Antimicrobial activity of a silver-microfibrillated cellulose biocomposite against susceptible and resistant bacteria", venue: "Scientific Reports, 10(1)", doi: "10.1038/s41598-020-64127-9", tags: ["silver", "antimicrobial"] },
    { year: 2020, authors: "Garza-Cervantes, J. A., Meza-Bustillos, J. F., Ortega-Rivera, O. A., Salinas, E., Morones-Ramírez, J. R., et al.", title: "Re-sensitizing ampicillin and kanamycin-resistant E. coli and S. aureus using synergistic metal micronutrients-antibiotic combinations", venue: "Frontiers in Bioengineering and Biotechnology, 8, 612", doi: "10.3389/fbioe.2020.00612", tags: ["antibiotic resistance", "metals"] },
    { year: 2020, authors: "Nowrouzi, B., Jonguitud-Borrego, N., Lerma-Escalera, A. I., Morones-Ramírez, J. R., Keasling, J. D., Rios-Solis, L., et al.", title: "Enhanced production of taxadiene in Saccharomyces cerevisiae", venue: "Microbial Cell Factories, 19(1)", doi: "10.1186/s12934-020-01458-2", citations: 130, featured: true, tags: ["metabolic engineering", "taxadiene"] },
    { year: 2020, authors: "Rafiei, N., Alishah Aratboni, H., Khosravi Khorashad, L., Shaji, S., Morones-Ramírez, J. R., et al.", title: "Development of a Theoretical Model That Predicts Optothermal Energy Conversion of Gold Metallic Nanoparticles", venue: "ACS Omega", doi: "10.1021/acsomega.9b02567", tags: ["gold nanoparticles", "modeling"] },
    { year: 2020, authors: "Augusto, V. R., León-Buitimea, A., Zárate, X., Morones-Ramírez, J. R.", title: "Antibacterial and antibiofilm activity of biosynthesized silver nanoparticles coated with exopolysaccharides obtained from Rhodotorula mucilaginosa", venue: "IEEE Transactions on NanoBioscience", doi: "10.1109/tnb.2020.2985101", tags: ["silver nanoparticles", "antibiofilm"] },
    { year: 2020, authors: "Medina-Ramírez, C. F., Montesinos-Castellanos, A., Morones-Ramírez, J. R., López-Guajardo, E. A., Gómez-Loredo, A., et al.", title: "Application of Extractive Fermentation on the Recovery of Exopolysaccharide from Rhodotorula mucilaginosa UANL-001L", venue: "Fermentation, 6(4), 108", doi: "10.3390/fermentation6040108", tags: ["exopolysaccharide", "fermentation"] },
    { year: 2020, authors: "Canino-Gómez, J., Escamilla-Alvarado, C., Morones-Ramírez, J. R., Alcalá-Rodríguez, M., et al.", title: "Omega fatty acids production in an isolated native Chlorella sp. from northeast Mexico with improved growth using urine as nutritive medium", venue: "Revista Mexicana de Ingeniería Química, 19, 161–176", doi: "10.24275/rmiq/bio1606", tags: ["microalgae", "fatty acids"] },
    { year: 2020, authors: "Perez-Perez, D. A., Arredondo-Espinoza, E. U., Morones-Ramírez, J. R., Zárate, X., et al.", title: "Engineered small metal-binding protein tag improves the production of recombinant human growth hormone in the periplasm of Escherichia coli", venue: "FEBS Open Bio, 10(4), 546–551", doi: "10.1002/2211-5463.12808", tags: ["protein expression"] },
    { year: 2020, authors: "Hashemizadeh, Z., Tabatabaeifar, F., Morones-Ramírez, J. R., Kalantar-Neyestanaki, D., et al.", title: "Evaluation of chromosomally and acquired mechanisms of resistance to carbapenem antibiotics among clinical isolates of Pseudomonas aeruginosa in Kerman, Iran", venue: "Gene Reports, 21, 100918", doi: "10.1016/j.genrep.2020.100918", tags: ["antibiotic resistance", "pseudomonas"] },
    { year: 2020, authors: "Ziasistani, M., Morones-Ramírez, J. R., Kalantar-Neyestanaki, D., et al.", title: "Determination of antibiotic resistance genes, immune evasion cluster and agr types among Staphylococcus aureus strains from children with adenoiditis", venue: "Gene Reports", doi: "10.1016/j.genrep.2020.100875", tags: ["antibiotic resistance", "staphylococci"] },
    { year: 2019, authors: "Garza-Cervantes, J. A., Escárcega-González, C. E., Díaz Barriga-Castro, E., Morones-Ramírez, J. R., et al.", title: "Antimicrobial and antibiofilm activity of biopolymer–Ni, Zn nanoparticle biocomposites synthesized using R. mucilaginosa UANL-001L exopolysaccharide as a capping agent", venue: "International Journal of Nanomedicine, 14, 2557", doi: "10.2147/ijn.s196470", tags: ["nanoparticles", "antibiofilm"] },
    { year: 2019, authors: "Montelongo-Peralta, L. Z., León-Buitimea, A., Palma-Nicolás, J. P., Morones-Ramírez, J. R., et al.", title: "Antibacterial activity of combinatorial treatments composed of transition-metal/antibiotics against Mycobacterium tuberculosis", venue: "Scientific Reports, 9(1), 5471", doi: "10.1038/s41598-019-42049-5", tags: ["antimicrobial", "tuberculosis"] },
    { year: 2019, authors: "Santos, B. D., Morones-Ramírez, J. R., Zárate, X.", title: "Optimizing periplasmic expression in Escherichia coli for the production of recombinant proteins tagged with the small metal-binding protein SmbP", venue: "Molecular Biotechnology, 61(6)", doi: "10.1007/s12033-019-00176-4", tags: ["protein expression"] },
    { year: 2019, authors: "Baltazar-Encarnación, E., Escárcega-González, C. E., Morones-Ramírez, J. R.", title: "Silver nanoparticles synthesized through green methods using E. coli Top 10 (Ec-Ts) growth culture medium exhibit antimicrobial properties against nongrowing bacterial strains", venue: "Journal of Nanomaterials, 4637325", doi: "10.1155/2019/4637325", tags: ["silver nanoparticles", "green synthesis"] },
    { year: 2018, authors: "Cabral, D. J., Penumutchu, S., Norris, C., Morones-Ramírez, J. R., Belenky, P.", title: "Microbial competition between Escherichia coli and Candida albicans reveals a soluble fungicidal factor", venue: "Microbial Cell, 5(5), 249", doi: "10.15698/mic2018.05.631", tags: ["microbial competition", "antifungal"] },
    { year: 2018, authors: "Vázquez-Rodríguez, A., Vasto-Anzaldo, X. G., Morones-Ramírez, J. R.", title: "Microbial competition of Rhodotorula mucilaginosa UANL-001L and E. coli increases biosynthesis of non-toxic exopolysaccharide with applications as a wide-spectrum antimicrobial", venue: "Scientific Reports, 8, 798", doi: "10.1038/s41598-017-17908-8", tags: ["exopolysaccharide", "antimicrobial"] },
    { year: 2018, authors: "Escárcega-González, C. E., Morones-Ramírez, J. R.", title: "Bacterial exopolysaccharides as reducing and/or stabilizing agents during synthesis of metal nanoparticles with biomedical applications", venue: "International Journal of Polymer Science, 7045852", doi: "10.1155/2018/7045852", tags: ["exopolysaccharide", "nanoparticles", "review"] },
    { year: 2017, authors: "Vargas-Cortez, T., Morones-Ramírez, J. R., Balderas-Rentería, I., Zárate, X.", title: "Production of recombinant proteins in Escherichia coli tagged with the fusion protein CusF3H+", venue: "Protein Expression and Purification", doi: "10.1016/j.pep.2017.01.006", tags: ["protein expression"] },
    { year: 2016, authors: "Vargas-Cortez, T., Morones-Ramírez, J. R., Balderas-Rentería, I., Zárate, X.", title: "Expression and purification of recombinant proteins in Escherichia coli tagged with a small metal-binding protein from Nitrosomonas europaea", venue: "Protein Expression and Purification, 118, 49–54", doi: "10.1016/j.pep.2015.10.009", tags: ["protein expression"] },
    { year: 2016, authors: "Cantu-Bustos, J. E., Vargas-Cortez, T., Morones-Ramírez, J. R., McEvoy, M. M., Zárate, X., et al.", title: "Expression and purification of recombinant proteins in Escherichia coli tagged with the metal-binding protein CusF", venue: "Protein Expression and Purification, 121, 61–65", doi: "10.1016/j.pep.2016.01.007", tags: ["protein expression"] },
    { year: 2016, authors: "Cantu-Bustos, J. E., Cano del Villar, K. D., Morones-Ramírez, J. R., Zárate, X., et al.", title: "Recombinant protein production data after expression in the bacterium Escherichia coli", venue: "Data in Brief, 7, 502–508", doi: "10.1016/j.dib.2016.02.074", tags: ["protein expression", "dataset"] },
    // 👉 Copia un bloque para agregar más publicaciones.
  ],

  /* --- Divulgación (artículos de difusión / outreach) --------------------
     Sección propia, separada de las publicaciones indexadas. Ordena por año.  */
  /* --- Columna semanal en Identidad NL. Edita "entries" para agregar entregas. --- */
  column: {
    name: "La Ingeniería de lo Cotidiano",
    outlet: "Identidad NL",
    cadence: { en: "Weekly column", es: "Columna semanal" },
    url: "https://identidadnl.com/opinion/la-ingenieria-de-lo-cotidiano/",
    description: {
      en: "A weekly column in Identidad NL where I unpack the engineering and science hidden in everyday life — from Bt corn to Swiss watches, synthetic blood and rescue robots.",
      es: "Columna semanal en Identidad NL donde desarmo la ingeniería y la ciencia escondidas en lo cotidiano — del maíz Bt a los relojes suizos, la sangre sintética y los robots de rescate.",
    },
    entries: [
      { title: "Cuervos, colillas y la ingeniería de los incentivos", date: "2026-07-10", url: "https://identidadnl.com/cuervos-colillas-y-la-ingenieria-de-los-incentivos/" },
      { title: "Robots de rescate: cuando la naturaleza inspira máquinas para salvar vidas", date: "2026-07-03", url: "https://identidadnl.com/robots-de-rescate-cuando-la-naturaleza-inspira-maquinas-para-salvar-vidas/" },
      { title: "Sangre sintética: el desafío de copiar el río que nos mantiene vivos", date: "2026-06-26", url: "https://identidadnl.com/sangre-sintetica-el-desafio-de-copiar-el-rio-que-nos-mantiene-vivos/" },
      { title: "Del cacao mexicano al chocolate suizo: cuando la tradición se vuelve ingeniería", date: "2026-06-20", url: "https://identidadnl.com/del-cacao-mexicano-al-chocolate-suizo-cuando-la-tradicion-se-vuelve-ingenieria/" },
      { title: "El fuera de lugar: cuando la ingeniería mide lo invisible", date: "2026-06-12", url: "https://identidadnl.com/el-fuera-de-lugar-cuando-la-ingenieria-mide-lo-invisible/" },
      { title: "Relojes suizos: cuando la precisión se convirtió en arte", date: "2026-06-05", url: "https://identidadnl.com/relojes-suizos-cuando-la-precision-se-convirtio-en-arte/" },
      { title: "Árboles sintéticos: cuando la ciudad intenta imitar a la naturaleza", date: "2026-05-29", url: "https://identidadnl.com/arboles-sinteticos-cuando-la-ciudad-intenta-imitar-a-la-naturaleza/" },
      { title: "Maíz Bt: cuando una planta aprendió a defenderse", date: "2026-05-23", url: "https://identidadnl.com/maiz-bt-cuando-una-planta-aprendio-a-defenderse/" },
    ],
  },

  outreach: [
    { year: 2025, authors: "Morones-Ramírez, J. R., et al.", title: "Avances y Retos de la Nanobiotecnología Contra la Resistencia Antimicrobiana", venue: "Química Hoy, 14(04), 9–16", url: "" },
    { year: 2014, authors: "Morones-Ramírez, J. R., Gallegos López, S.", title: "Plata, Metal con Brillante Futuro en la Medicina", venue: "Ciencia y Desarrollo, 3, 16–23", url: "" },
    { year: 2010, authors: "Morones-Ramírez, J. R.", title: "Historia de la Plata: Su Impacto en las Antiguas Civilizaciones y la Sociedad Moderna", venue: "Revista Digital Universitaria UNAM, 11, 7", url: "" },
    { year: 2010, authors: "Morones-Ramírez, J. R.", title: "Nueva Tendencia en la Biotecnología", venue: "Ciencia UANL, 13, 299–306", url: "" },
    { year: 2010, authors: "Morones-Ramírez, J. R.", title: "Plata. Metal Precioso con Amplio Espectro de Aplicaciones", venue: "Ciencia y Desarrollo, 36, 56–62", url: "" },
    { year: 2009, authors: "Morones-Ramírez, J. R.", title: "El Uso de la Plata en los Antibióticos del Futuro", venue: "Revista Digital Universitaria UNAM, 10, 69", url: "" },
    { year: 2009, authors: "Morones-Ramírez, J. R.", title: "La Biotecnología: Una Oportunidad Para México", venue: "Ciencia y Desarrollo, 35, 8–17", url: "" },
    { year: 2024, authors: "Gallegos-Alvarado, D. Y., Balderas-Cisneros, F. J., Garza-Cárdenas, C., Morones-Ramírez, J. R., León-Buitimea, A.", title: "Métodos para evitar la evaporación de agua en reservas abiertas", venue: "Revista Digital Universitaria UNAM, 25(1)", doi: "10.22201/cuaieed.16076079e.2024.25.1.3" },
    { year: 2021, authors: "Escárcega-González, C. E., Caballero-Oyervides, E. C. O., Castañeda-Aude, J. E., Ureña-Castillo, B., Morones-Ramírez, J. R., Barriga-Castro, E. D.", title: "Aprovechamiento de residuos orgánicos para la síntesis de nanopartículas metálicas funcionales", venue: "Química Hoy, 10(4), 6–11", doi: "10.29105/qh10.4-266" },
    { year: 2020, authors: "Rosas-Mejía, H. G., Morones-Ramírez, J. R.", title: "Desarrollo de un proceso biotecnológico basado en co-cultivo utilizando Synechocystis sp. recombinante y Corynebacterium glutamicum para la producción de ácido glutámico a partir de CO₂", venue: "Revista de Ciencias Farmacéuticas y Biomedicina, 45 (Memorias)", url: "https://rcfb.uanl.mx/index.php/rcfb/article/view/251" },
    { year: 2018, authors: "Balderas-Cisneros, F. J., Morones-Ramírez, J. R.", title: "Modificación genética del bacteriófago ΦX174 para generar una replicación controlada en Escherichia coli para su uso como agente antimicrobiano", venue: "Revista de Ciencias Farmacéuticas y Biomedicina, 25", url: "https://rcfb.uanl.mx/index.php/rcfb/article/view/95" },
    { year: 2015, authors: "Morones-Ramírez, J. R., Alvarado-Martínez, V., Flores-Rocha, O. L., Menchaca-López, D. N., Villarreal-Chiu, J. F., Cantú-Cárdenas, M. E.", title: "Colorantes y pigmentos microbianos en la belleza cosmética", venue: "Revista Digital Universitaria UNAM, 16(4)", url: "https://www.revista.unam.mx/vol.16/num4/art32/" },
    { year: 2014, authors: "Morones-Ramírez, J. R., Smeltzer, M.", title: "Challenges in Drug Delivery", venue: "Technological Challenges in Antibiotic Discovery and Development, Cap. 4 — National Academies Press, 19–22", doi: "10.17226/18616" },
  ],

  /* --- Patentes (del CV Dic 2025). "status" bilingüe: otorgada / en registro. --- */
  patents: [
    { year: 2025, title: "Uso de Rhodotorula mucilaginosa para la obtención de exopolisacáridos útiles en la fabricación de biopelículas", number: "MX/a/2025/011825", status: { en: "Filed", es: "En registro" }, url: "" },
    { year: 2025, title: "Sistema de expresión y purificación de una proteína de fusión basada en la nucleoproteína del virus de influenza A H1N1 y la proteína del bacteriófago T4", number: "MX/a/2025/005789", status: { en: "Filed", es: "En registro" }, url: "" },
    { year: 2025, title: "Proceso basado en el uso de un poliol para obtener estructuras de carbono funcionalizadas con nanopartículas de plata con actividad antibacteriana", number: "MX/E/2024/089430", status: { en: "Filed", es: "En registro" }, url: "" },
    { year: 2024, title: "Formulación a base de antibióticos y un biocompuesto y su uso como agente antibacteriano", number: "MX/a/2024/014925", status: { en: "Filed", es: "En registro" }, url: "" },
    { year: 2024, title: "Matrices de quitosano funcionalizadas con extracto hidroalcohólico de Calendula officinalis y su uso para andamiaje celular", number: "MX/E/2024/020730", status: { en: "Filed", es: "En registro" }, url: "" },
    { year: 2023, title: "Formulación farmacéutica con efecto sinérgico antibacteriano a base de ácido acetilsalicílico en combinación con antibióticos", number: "MX/E/2023/086487", status: { en: "Filed", es: "En registro" }, url: "" },
    { year: 2023, title: "Formulación a base de micronutrientes metálicos y antibióticos y su uso como agente antimicrobiano", number: "MX/a/2021/007584", status: { en: "Granted", es: "Otorgada" }, url: "", doc: "assets/docs/patente-micronutrientes.pdf" },
    { year: 2022, title: "Rhodotorula mucilaginosa y su método de propagación para producir un exopolisacárido usado en la eliminación de colorantes industriales", number: "MX391232B", status: { en: "Granted", es: "Otorgada" }, url: "https://patents.google.com/patent/MX391232B/en", doc: "assets/docs/patente-rhodotorula.pdf" },
    { year: 2022, title: "Formulación no tóxica de metales de transición con efecto sinérgico antimicrobiano", number: "MX/a/2019/004210", status: { en: "Granted", es: "Otorgada" }, url: "", doc: "assets/docs/patente-metales-no-toxica.pdf" },
    { year: 2022, title: "Nanobiosistema de control óptico-térmico y su uso como agente regulador de la expresión génica", number: "MX/E/2022/042029", status: { en: "Filed", es: "En registro" }, url: "", doc: "assets/docs/patente-nanobiosistema.pdf" },
    { year: 2021, title: "Proceso de obtención de un nanobiocompuesto de celulosa microfibrilada con plata y su uso como agente antimicrobiano", number: "MX/a/2021/003395", status: { en: "Filed", es: "En registro" }, url: "", doc: "assets/docs/patente-celulosa-plata.pdf" },
    { year: 2012, title: "Silver salts as adjuvants that broaden the spectrum and potentiate current antibiotics", number: "US 9,913,862 B2", status: { en: "Granted (US)", es: "Otorgada (EE. UU.)" }, url: "https://patents.google.com/patent/US9913862B2/en", inventors: "Collins, J. J., Morones, J. R., Winkler, J., Spina, C." },
    { year: 2007, title: "Glycerin-based synthesis of silver nanoparticles and nanowires", number: "US 2006/0115536 A1", status: { en: "Filed (US)", es: "Registro (EE. UU.)" }, url: "https://patents.google.com/patent/US20060115536A1/en", inventors: "José-Yacamán, M., Elechiguerra, J. L., Morones, J. R., Burt, J. L., Larios, L." },
  ],

  /* --- Premios y reconocimientos (del CV) --- */
  awards: [
    { year: 2025, title: "Premio de Investigación UANL — Ciencias de la Tierra y Agropecuaria", detail: "Universidad Autónoma de Nuevo León" },
    { year: 2025, title: "Premio a la Invención UANL", detail: "Universidad Autónoma de Nuevo León" },
    { year: 2023, title: "Premio CANIFARMA 2023", detail: "Cámara Nacional de la Industria Farmacéutica" },
    { year: 2023, title: "Miembro Regular, Academia de Ingeniería de México", detail: "Área de Ingeniería Química" },
    { year: 2023, title: "Miembro Regular, Sigma Xi", detail: "The Scientific Research Honor Society", docs: [{ url: "assets/docs/sigma-xi-2023.pdf" }] },
    { year: 2023, title: "Premio de Investigación UANL — Ingeniería y Tecnología", detail: "Universidad Autónoma de Nuevo León" },
    { year: 2023, title: "Investigador más citado de la UANL", detail: "AD Scientific Index" },
    { year: 2021, title: "Premio Nacional “Ing. Luis Ernesto Miramontes Cárdenas”", detail: "Instituto Mexicano de Ingenieros Químicos (IMIQ)", url: "https://vidauniversitaria.uanl.mx/comunidad-uanl/recibe-premio-imiq-el-doctor-jose-ruben-morones/" },
    { year: 2021, title: "Premio de Investigación UANL — Ciencias Exactas", detail: "Universidad Autónoma de Nuevo León" },
    { year: 2020, title: "Premio de Investigación para Científicos Jóvenes — Ingeniería y Tecnología", detail: "Academia Mexicana de Ciencias (AMC)", docs: [{ url: "assets/docs/premio-amc-2020.pdf" }] },
    { year: 2020, title: "Miembro del IMIQ", detail: "Instituto Mexicano de Ingenieros Químicos", docs: [{ url: "assets/docs/imiq-miembro.pdf" }] },
    { year: 2018, title: "1er Lugar · Premio Nacional de Biotecnología 2018", detail: "PROBIOTEK / IB-FCB-UANL" },
    { year: 2017, title: "Profesor Invitado · Cátedra Itinerante México–Reino Unido", detail: "" },
    { year: 2015, title: "1er Lugar · Premio Nacional de Biotecnología 2015", detail: "PROBIOTEK / IB-FCB-UANL" },
    { year: 2015, title: "Premio Nacional “César O. Baptista” 2014", detail: "Instituto Mexicano de Ingenieros Químicos (IMIQ)" },
    { year: 2014, title: "Premio Nacional de Periodismo y Divulgación Científica", detail: "CONACYT" },
    { year: 2014, title: "Innovador del Año en México", detail: "MIT Technology Review", url: "https://www.innovatorsunder35.com/the-list/jose-ruben-morones-ramirez/" },
    { year: 2013, title: "Distinción · Top-10 artículos más citados en la historia de Nanotechnology", detail: "Institute of Physics (IOP)", docs: [{ url: "assets/docs/nanotechnology-most-cited.pdf" }] },
    { year: 2020, title: "Perfil Deseable PRODEP", detail: "Secretaría de Educación Pública (SEP)", docs: [{ url: "assets/docs/perfil-prodep.pdf" }] },
    { year: 2016, title: "Cuerpo Académico Consolidado (CA-288)", detail: "SEP / UANL", docs: [{ url: "assets/docs/cuerpo-academico-consolidado.pdf" }] },
  ],

  /* --- Financiamiento / proyectos competitivos (del CV). "badge" = monto. --- */
  funding: [
    { year: 2023, title: "Agentes terapéuticos antimicrobianos sintético-vivos con probióticos programados", detail: "CONACYT Ciencia de Frontera (CF-2023-I-1327) · 2023–2025", badge: "$785k" },
    { year: 2021, title: "Mantenimiento y actualización de infraestructura para Ciencia de Frontera", detail: "CONACYT · 2021", badge: "$1.85M" },
    { year: 2020, title: "2º Congreso Internacional de NanoBioIngeniería (CINBI)", detail: "CONACYT Apoyo a Congresos · 2020", badge: "$250k" },
    { year: 2017, title: "Fortalecimiento del Laboratorio de Biología Sintética y de Sistemas (CIByN)", detail: "CONACYT Infraestructura · 2017–2018", badge: "$3.5M" },
    { year: 2016, title: "Agentes terapéuticos sintético-vivos y dinámicos contra bacterias multirresistentes", detail: "CONACYT Fronteras de la Ciencia · 2016", badge: "$3.5M" },
    { year: 2014, title: "Agentes terapéuticos inteligentes en la interfaz nanotecnología–biología sintética", detail: "CONACYT Ciencia Básica · 2014–2016", badge: "$1.5M" },
    { year: 2013, title: "Nanobiomateriales híbridos polímero-metálicos antimicrobianos por competencia microbiana", detail: "PROMEP · 2013–2014", badge: "$350k" },
    { year: 2022, title: "Árbol Sintético Neolonés basado en microorganismos (innovación)", detail: "Incubadoras I2T2", badge: "$250k" },
    { year: 2022, title: "Nanopartículas de oro con oligonucleótidos antisentido para potenciar aminoglucósidos", detail: "Emprendimiento I2T2", badge: "$250k" },
  ],

  /* --- Roles editoriales y de servicio (del CV) --- */
  editorial: [
    { year: 2020, title: "Editor Asociado · ACS ES&T Water", detail: "American Chemical Society", url: "https://pubs.acs.org/page/aewcaa/editors.html" },
    { year: 2019, title: "Editor Asociado · Frontiers in Bioengineering and Biotechnology", detail: "Frontiers" },
    { year: 2019, title: "Reviewer Editor · Frontiers in Microbiology", detail: "Frontiers" },
    { year: 2017, title: "Editor Asociado · IEEE Transactions on NanoBioscience", detail: "IEEE" },
    { year: 2021, title: "Editor huésped · Research Topic “Novel Antimicrobial Therapies”", detail: "Frontiers (con Rutgers y UNAM)", url: "https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/10.3389/fbioe.2021.636278/full" },
  ],

  /* --- Estancias de investigación internacionales (del CV) --- */
  stays: [
    { year: 2023, title: "University College London (UCL)", detail: "Reino Unido" },
    { year: 2022, title: "University of California San Diego (UCSD)", detail: "Estados Unidos" },
    { year: 2019, title: "Columbia University", detail: "Nueva York, Estados Unidos" },
    { year: 2018, title: "University of Twente", detail: "Países Bajos" },
    { year: 2018, title: "University of Manchester & University of Edinburgh", detail: "Reino Unido" },
    { year: 2017, title: "Imperial College London — Synthetic Biology Institute", detail: "Reino Unido" },
    { year: 2016, title: "University of Tokyo — Biotechnology Institute", detail: "Japón" },
    { year: 2016, title: "Université de Toulon", detail: "Francia" },
    { year: 2013, title: "National Academy of Sciences — Chemistry Roundtable", detail: "Washington D.C., Estados Unidos" },
  ],

  /* --- Noticias ----------------------------------------------------------- */
  news: [
    {
      date: "2023-11-01",
      title: { en: "Nine new papers published in 2023", es: "Nueve artículos nuevos publicados en 2023" },
      body: {
        en: "Our group published across antimicrobial nanotechnology, microalgal biofactories and living materials. See the Publications section.",
        es: "Nuestro grupo publicó en nanotecnología antimicrobiana, biofábricas de microalgas y materiales vivos. Revisa la sección de Publicaciones.",
      },
    },

    /* --- Hitos recientes (2016–2025), investigados en la web; cada uno enlaza
       a su fuente verificada. --- */
    {
      date: "2025-09-25",
      title: { en: "UANL feature: new patents against resistant bacteria", es: "Reportaje UANL: nuevas patentes contra bacterias resistentes" },
      body: {
        en: "UANL's Vida Universitaria featured the team's patents to fight antibiotic-resistant bacteria, including a green process using orange-peel waste and silver nanoparticles.",
        es: "Vida Universitaria de la UANL destacó las patentes del equipo para combatir bacterias resistentes, incluido un proceso verde con cáscara de naranja y nanopartículas de plata.",
      },
      url: "https://vidauniversitaria.uanl.mx/expertos/generan-en-la-uanl-nuevas-armas-contra-infecciones-resistentes/",
      paperDoi: "10.3390/antibiotics12030574",
      image: "https://vidauniversitaria.uanl.mx/wp-content/uploads/2025/09/entrevista-al-dr-ruben-morones-uanl-4.jpg",
    },
    {
      date: "2025-07-09",
      title: { en: "ACS Science Talks lecture on synthetic-living materials", es: "Conferencia ACS Science Talks sobre materiales sintético-vivos" },
      body: {
        en: "He delivered a recorded ACS Science Talk on nanobiotechnology and the next generation of synthetic-living materials.",
        es: "Impartió una conferencia grabada de ACS Science Talks sobre nanobiotecnología y la próxima generación de materiales sintético-vivos.",
      },
      url: "https://www.acs.org/international/india/events/india-science-talk-recordings/jose-ruben-morones-ramirez.html",
    },
    {
      date: "2025-03-21",
      title: { en: "Mexican patent granted (Rhodotorula exopolysaccharide)", es: "Patente mexicana otorgada (exopolisacárido de Rhodotorula)" },
      body: {
        en: "Mexican patent MX391232B, with UANL as assignee, covers a Rhodotorula mucilaginosa exopolysaccharide used to remove industrial dyes.",
        es: "La patente mexicana MX391232B, con la UANL como titular, cubre un exopolisacárido de Rhodotorula mucilaginosa para remover colorantes industriales.",
      },
      url: "https://patents.google.com/patent/MX391232B/en",
    },
    {
      date: "2024-11-05",
      title: { en: "Keynote at Mexico's first national nanoscience symposium", es: "Conferencia magistral en el primer simposio nacional de nanociencias" },
      body: {
        en: "He gave the keynote on nanotechnology's role in Mexico's health and production systems at UASLP's First National Symposium on Nanosciences.",
        es: "Dictó la conferencia magistral sobre el papel de la nanotecnología en el sector salud y de producción en el Primer Simposio Nacional de Nanociencias de la UASLP.",
      },
      url: "https://wp.uaslp.mx/noticias/investigacion/mexico-sin-estrategia-nacional-para-el-desarrollo-de-nanotecnologia-doctor-jose-ruben-morones-ramirez/",
    },
    {
      date: "2024-04",
      title: { en: "Inducted into the Mexican Academy of Engineering", es: "Ingreso a la Academia de Ingeniería de México" },
      body: {
        en: "He was admitted as a full member (académico titular) in the Chemical Engineering Commission of Mexico's Academy of Engineering.",
        es: "Ingresó como académico titular en la Comisión de Ingeniería Química de la Academia de Ingeniería de México.",
      },
      url: "https://vidauniversitaria.uanl.mx/comunidad-uanl/ingresa-investigador-de-uanl-a-la-academia-de-ingenieria-de-mexico/",
      image: "https://vidauniversitaria.uanl.mx/wp-content/uploads/2024/04/ceremonia-protocolaria-ingreso-academia-ingenieria-mexico-inv-ruben-morones-uanl-1.jpg",
    },
    {
      date: "2025-01",
      title: { en: "Promoted to SNII Level III (highest tier)", es: "Ascenso al Nivel III del SNII (máximo nivel)" },
      body: {
        en: "He reached Level III, the highest tier of Mexico's National System of Researchers (SNII/CONAHCYT).",
        es: "Alcanzó el Nivel III, el máximo nivel del Sistema Nacional de Investigadoras e Investigadores (SNII/CONAHCYT).",
      },
      url: "https://vidauniversitaria.uanl.mx/comunidad-uanl/cumple-jose-morones-metas-en-investigacion-cientifica/",
      image: "https://vidauniversitaria.uanl.mx/wp-content/uploads/2025/01/dr-ruben-morones-ciencias-quimicas-1.jpg",
    },
    {
      date: "2024",
      title: { en: "Among Stanford/Elsevier top 2% scientists", es: "Entre el top 2% de científicos (Stanford/Elsevier)" },
      body: {
        en: "UANL reports he appeared among Stanford/Elsevier's world top 2% most-cited scientists.",
        es: "La UANL reporta que figuró entre el 2% de científicos más citados del mundo (lista Stanford/Elsevier).",
      },
      url: "https://vidauniversitaria.uanl.mx/comunidad-uanl/cumple-jose-morones-metas-en-investigacion-cientifica/",
      image: "https://vidauniversitaria.uanl.mx/wp-content/uploads/2025/01/dr-ruben-morones-ciencias-quimicas-1.jpg",
    },
    {
      date: "2021-12-01",
      title: { en: "IMIQ \"Ing. Luis Ernesto Miramontes\" Award", es: "Premio IMIQ \"Ing. Luis Ernesto Miramontes\"" },
      body: {
        en: "The Mexican Institute of Chemical Engineers gave him its \"Ing. Luis Ernesto Miramontes Cárdenas\" award as its youngest recipient.",
        es: "El Instituto Mexicano de Ingenieros Químicos le otorgó el Premio \"Ing. Luis Ernesto Miramontes Cárdenas\", siendo su galardonado más joven.",
      },
      url: "https://vidauniversitaria.uanl.mx/comunidad-uanl/recibe-premio-imiq-el-doctor-jose-ruben-morones/",
      image: "https://vidauniversitaria.uanl.mx/wp-content/uploads/2021/12/jose-ruben-morones-imiq-uanl-2021.jpg",
    },
    {
      date: "2021",
      title: { en: "UANL Research Prize 2021 (Natural Sciences)", es: "Premio de Investigación UANL 2021 (Ciencias Naturales)" },
      body: {
        en: "His work on strengthening antibiotics won the 2021 UANL Research Prize in Natural Sciences.",
        es: "Su trabajo sobre el reforzamiento de antibióticos obtuvo el Premio de Investigación UANL 2021 en Ciencias Naturales.",
      },
      url: "https://vidauniversitaria.uanl.mx/comunidad-uanl/premia-uanl-estudio-sobre-reforzamiento-de-antibioticos/",
    },
    {
      date: "2020",
      title: { en: "AMC Research Prize for Young Scientists 2020", es: "Premio de Investigación para Científicos Jóvenes 2020 (AMC)" },
      body: {
        en: "The Mexican Academy of Sciences awarded him its 2020 Research Prize for Young Scientists in Engineering and Technology.",
        es: "La Academia Mexicana de Ciencias le otorgó el Premio de Investigación para Científicos Jóvenes 2020 en Ingeniería y Tecnología.",
      },
      url: "https://amc.edu.mx/amc/index.php?option=com_content&view=article&id=655&catid=39&Itemid=80",
    },
    {
      date: "2020",
      title: { en: "Associate Editor, ACS ES&T Water", es: "Editor Asociado, ACS ES&T Water" },
      body: {
        en: "He serves as Associate Editor of ACS ES&T Water, the American Chemical Society water-science journal.",
        es: "Se desempeña como Editor Asociado de ACS ES&T Water, la revista de ciencias del agua de la American Chemical Society.",
      },
      url: "https://pubs.acs.org/page/aewcaa/editors.html",
    },
    {
      date: "2018-03-13",
      title: { en: "US patent for silver-enhanced antibiotic therapy", es: "Patente de EE. UU. por terapia antibiótica potenciada con plata" },
      body: {
        en: "US patent US9913862B2, \"Methods of treating gram-negative microbial infections,\" lists him among the inventors (assigned to Boston University and HHMI).",
        es: "La patente estadounidense US9913862B2, \"Methods of treating gram-negative microbial infections\", lo incluye entre los inventores (asignada a Boston University y el HHMI).",
      },
      url: "https://patents.google.com/patent/US9913862B2/en",
    },
    {
      date: "2016-01",
      title: { en: "Leads UANL's CIByN research center", es: "Encabeza el CIByN de la UANL" },
      body: {
        en: "He has led UANL's Center for Research in Biotechnology and Nanotechnology (CIByN) since 2016.",
        es: "Encabeza el Centro de Investigación en Biotecnología y Nanotecnología (CIByN) de la UANL desde 2016.",
      },
      url: "https://www.uanl.mx/investigadores/jose-ruben-morones-ramirez/",
    },

    /* --- Del CV (Dic 2025): premios y distinciones. --- */
    { date: "2023-10", title: { en: "CANIFARMA 2023 Award", es: "Premio CANIFARMA 2023" }, body: { en: "The National Chamber of the Pharmaceutical Industry (CANIFARMA) granted him its 2023 award.", es: "La Cámara Nacional de la Industria Farmacéutica (CANIFARMA) le otorgó su premio 2023." } },
    { date: "2023-12", title: { en: "Elected member of Sigma Xi", es: "Miembro de Sigma Xi" }, body: { en: "He joined Sigma Xi, the Scientific Research Honor Society, as a regular member.", es: "Ingresó como miembro regular a Sigma Xi, la Sociedad de Honor de Investigación Científica." } },
    { date: "2023-06", title: { en: "Most-cited UANL researcher (AD Scientific Index)", es: "Investigador más citado de la UANL (AD Scientific Index)" }, body: { en: "He was ranked UANL's most-cited researcher in the AD Scientific Index.", es: "Fue reconocido como el investigador más citado de la UANL según el ranking AD Scientific Index." } },
    { date: "2020-11-17", title: { en: "Co-founds a CO2-to-sugars venture (CREALTII)", es: "Cofunda una empresa de CO₂ a azúcares (CREALTII)" }, body: { en: "Through UANL's I2T2/CREALTII innovation program, he and his graduate students registered a company to commercialize engineered bacteria that convert atmospheric CO2 into sugars for bioenergy.", es: "A través del programa de innovación I2T2/CREALTII de la UANL, él y sus estudiantes de posgrado registraron una empresa para comercializar bacterias modificadas que convierten CO₂ atmosférico en azúcares para bioenergía." }, url: "https://vidauniversitaria.uanl.mx/somos-uni/jose-ruben-morones-es-ejemplo-de-vocacion-cientifica/" },
    { date: "2023-04-26", title: { en: "UANL feature: a light-controlled nano-bio system", es: "Reportaje UANL: un nanobiosistema controlado por luz" }, body: { en: "Vida Universitaria featured two of his UANL studies developing a light-controlled synthetic-living nanobiosystem for smarter drugs and biofuels (in ACS Omega and Microbial Cell Factories).", es: "Vida Universitaria destacó dos estudios de la UANL que desarrollaron un nanobiosistema sintético-vivo controlado por luz para fármacos más inteligentes y biocombustibles (en ACS Omega y Microbial Cell Factories)." }, url: "https://vidauniversitaria.uanl.mx/expertos/permitiran-estudios-de-uanl-implementar-innovaciones-en-biologia/", paperDoi: "10.1021/acsomega.2c07847", image: "https://vidauniversitaria.uanl.mx/wp-content/uploads/2023/04/entrevista-ruen-morones-fcq-uanl.jpg" },
    { date: "2021-03-01", title: { en: "UANL feature: linking diabetes to infection risk", es: "Reportaje UANL: diabetes y riesgo de infecciones" }, body: { en: "Vida Universitaria highlighted a review he led on how diabetes raises susceptibility to infectious diseases (including COVID-19), published in Frontiers in Public Health.", es: "Vida Universitaria destacó una revisión que encabezó sobre cómo la diabetes aumenta la susceptibilidad a enfermedades infecciosas (incluida la COVID-19), publicada en Frontiers in Public Health." }, url: "https://vidauniversitaria.uanl.mx/comunidad-uanl/comparten-conocimiento-en-articulo-de-revision/" },
    { date: "2024-11-29", title: { en: "President of the CINBI 2024 international congress", es: "Presidente del congreso internacional CINBI 2024" }, body: { en: "As President of the Organizing Committee of the 4th International Congress on NanoBioEngineering (CINBI 2024) at UANL, he chaired the science-industry forum and gave the closing remarks.", es: "Como Presidente del Comité Organizador del 4º Congreso Internacional de NanoBioIngeniería (CINBI 2024) en la UANL, moderó el foro ciencia-industria e impartió el mensaje de clausura." }, url: "http://eventos.uanl.mx/cinbi/conferencias.php" },
    { date: "2021-02-23", title: { en: "Co-edits a Frontiers Research Topic on new antimicrobials", es: "Coedita un Research Topic de Frontiers sobre nuevos antimicrobianos" }, body: { en: "He co-edited the Frontiers Research Topic 'Novel Antimicrobial Therapies (NATs)' with colleagues at Rutgers (USA) and UNAM (Mexico).", es: "Coeditó el Research Topic de Frontiers 'Novel Antimicrobial Therapies (NATs)' con colegas de Rutgers (EE. UU.) y la UNAM (México)." }, url: "https://www.frontiersin.org/journals/bioengineering-and-biotechnology/articles/10.3389/fbioe.2021.636278/full" },
    { date: "2014", title: { en: "MIT Technology Review 'Innovators Under 35' — founder of Biopristine, Chrysalis & EnBiotix", es: "'Innovadores menores de 35' del MIT Technology Review — fundador de Biopristine, Chrysalis y EnBiotix" }, body: { en: "His MIT Technology Review 'Innovators Under 35' (Latin America) profile identifies him as founder of the startups Biopristine, Chrysalis and EnBiotix.", es: "Su perfil de 'Innovadores menores de 35' (Latinoamérica) del MIT Technology Review lo identifica como fundador de las startups Biopristine, Chrysalis y EnBiotix." }, url: "https://www.innovatorsunder35.com/the-list/jose-ruben-morones-ramirez/" },
    { date: "2026-01-14", title: { en: "'Sustentabilidad 360' video interview", es: "Entrevista en video 'Sustentabilidad 360'" }, body: { en: "Featured guest of UANL Sustentable's 'Sustentabilidad 360' video series, on applying nanotechnology in biotechnology.", es: "Invitado de la serie de video 'Sustentabilidad 360' de UANL Sustentable, sobre la aplicación de la nanotecnología en la biotecnología." }, url: "https://www.youtube.com/watch?v=S9IkooyyOE0", image: "https://img.youtube.com/vi/S9IkooyyOE0/hqdefault.jpg" },
    { date: "2025-03-19", title: { en: "'Scientists on Stage' interview (SOCIBI)", es: "Entrevista en 'Científicos y Científicas en Escena' (SOCIBI)" }, body: { en: "Featured guest of SOCIBI's YouTube series 'Científicos y Científicas en Escena', a conversation on his career and research.", es: "Invitado de la serie de YouTube 'Científicos y Científicas en Escena' de SOCIBI, una conversación sobre su carrera e investigación." }, url: "https://www.youtube.com/watch?v=loP1IQG0C3w", image: "https://img.youtube.com/vi/loP1IQG0C3w/hqdefault.jpg" },
    { date: "2024-10-29", title: { en: "Guest lecture at UDEM (posted by iGEM UDEM)", es: "Conferencia invitada en la UDEM (publicada por iGEM UDEM)" }, body: { en: "He delivered 'Aplicaciones de la Nanotecnología en la Biotecnología' at Universidad de Monterrey.", es: "Impartió 'Aplicaciones de la Nanotecnología en la Biotecnología' en la Universidad de Monterrey." }, url: "https://www.youtube.com/watch?v=stf_SozoRNQ", image: "https://img.youtube.com/vi/stf_SozoRNQ/hqdefault.jpg" },

    /* --- Del CV (Dic 2025): premios y distinciones. --- */
    { date: "2021-01", title: { en: "Promoted to SNI Level II", es: "Ascenso a SNI Nivel II" }, body: { en: "He advanced to Level II of Mexico's National System of Researchers (SNI).", es: "Avanzó al Nivel II del Sistema Nacional de Investigadores (SNI)." } },
    { date: "2019-06", title: { en: "Associate Editor, Frontiers in Bioengineering and Biotechnology", es: "Editor Asociado, Frontiers in Bioengineering and Biotechnology" }, body: { en: "He became an Associate Editor of the JCR journal Frontiers in Bioengineering and Biotechnology.", es: "Se integró como Editor Asociado de la revista JCR Frontiers in Bioengineering and Biotechnology." } },
    { date: "2018-12", title: { en: "1st place, National Biotechnology Award 2018", es: "1er lugar, Premio Nacional de Biotecnología 2018" }, body: { en: "His team won first place in the 2018 National Biotechnology Award (PROBIOTEK / IBt FCB-UANL).", es: "Su equipo obtuvo el 1er lugar en el Premio Nacional de Biotecnología 2018 (PROBIOTEK / IBt FCB-UANL)." } },
    { date: "2017-10", title: { en: "Associate Editor, IEEE Transactions on NanoBioScience", es: "Editor Asociado, IEEE Transactions on NanoBioScience" }, body: { en: "He was appointed Associate Editor of the JCR journal IEEE Transactions on NanoBioScience.", es: "Fue nombrado Editor Asociado de la revista JCR IEEE Transactions on NanoBioScience." } },
    { date: "2015-12", title: { en: "1st place, National Biotechnology Award 2015", es: "1er lugar, Premio Nacional de Biotecnología 2015" }, body: { en: "First place in the 2015 National Biotechnology Award for a rewritable genetic-memory device for large-scale bioreactors.", es: "1er lugar en el Premio Nacional de Biotecnología 2015 por un dispositivo de memoria genética re-escribible para biorreactores a gran escala." } },
    { date: "2015-10", title: { en: "Named among Vanity Fair Mexico's '30 Prodigies under 40'", es: "Entre los '30 Prodigios Mexicanos bajo 40' de Vanity Fair" }, body: { en: "Vanity Fair Mexico included him in its list of 30 Mexican prodigies under 40.", es: "Vanity Fair México lo incluyó en su lista de 30 prodigios mexicanos bajo 40 años." } },

    /* --- Hitos históricos (del sitio anterior, 2013–2015). Curados de ~50
       menciones de prensa a los reconocimientos y logros principales. --- */
    {
      date: "2015-01-24",
      title: { en: "IMIQ recognition", es: "Reconocimiento del IMIQ" },
      body: {
        en: "The Mexican Institute of Chemical Engineers (IMIQ) honors Prof. Morones with the 2014 “Ing. César O. Baptista Montes” recognition.",
        es: "El Instituto Mexicano de Ingenieros Químicos (IMIQ) reconoce al Prof. Morones con el galardón “Ing. César O. Baptista Montes” 2014.",
      },
    },
    {
      date: "2014-11-06",
      title: { en: "National Award for Scientific Journalism", es: "Premio Nacional de Periodismo Científico" },
      body: {
        en: "Prof. Morones receives the National Award for Scientific Journalism from CONACYT for his piece on silver and the future of medicine.",
        es: "El Prof. Morones recibe el Premio Nacional de Periodismo Científico del CONACYT por su artículo sobre la plata y el futuro de la medicina.",
      },
    },
    {
      date: "2014-08-20",
      title: { en: "CONACYT Basic Science grant", es: "Beca de Ciencia Básica del CONACYT" },
      body: {
        en: "The group is awarded a CONACYT Basic Science grant to develop novel therapeutics.",
        es: "El grupo obtiene una beca de Ciencia Básica del CONACYT para desarrollar nuevas terapias.",
      },
    },
    {
      date: "2014-07-20",
      title: { en: "Invited speaker at Mayo Clinic", es: "Ponente invitado en Mayo Clinic" },
      body: {
        en: "Invited to speak at Mayo Clinic on developing novel therapeutics using synthetic biology.",
        es: "Invitado a hablar en Mayo Clinic sobre el desarrollo de nuevas terapias mediante biología sintética.",
      },
    },
    {
      date: "2014-06-17",
      title: { en: "Mexico Innovator of the Year 2014", es: "Innovador del Año en México 2014" },
      body: {
        en: "Recognized as Mexico Innovator of the Year 2014 (TR35) by the MIT Technology Review.",
        es: "Reconocido como Innovador del Año en México 2014 (TR35) por el MIT Technology Review.",
      },
    },
    {
      date: "2014-01-15",
      title: { en: "SNI Level 1", es: "SNI Nivel 1" },
      body: {
        en: "Recognized as a Level 1 member of Mexico's National System of Researchers (SNI).",
        es: "Reconocido como miembro Nivel 1 del Sistema Nacional de Investigadores (SNI).",
      },
      docs: [{ url: "assets/docs/sni-nivel-1.pdf" }],
    },
    {
      date: "2013-12-16",
      title: { en: "The Wall Street Journal: “Antibiotics of the Future”", es: "The Wall Street Journal: “Antibiotics of the Future”" },
      body: {
        en: "The Wall Street Journal highlights the group's work in its article “Antibiotics of the Future”.",
        es: "The Wall Street Journal destaca el trabajo del grupo en su artículo “Antibiotics of the Future”.",
      },
    },
    {
      date: "2013-09-25",
      title: { en: "Silver technology licensed to EnBiotix", es: "Tecnología de plata licenciada a EnBiotix" },
      body: {
        en: "The technology to potentiate antibiotics using silver is incorporated at EnBiotix; Prof. Morones joins its scientific board.",
        es: "La tecnología para potenciar antibióticos con plata se incorpora en EnBiotix; el Prof. Morones se une a su consejo científico.",
      },
    },
    {
      date: "2013-06-19",
      title: { en: "Silver + antibiotics paper in Science Translational Medicine", es: "Artículo de plata + antibióticos en Science Translational Medicine" },
      body: {
        en: "“Silver enhances antibiotic activity against Gram-negative bacteria” is published in Science Translational Medicine, featured by BBC, Nature, The Economist and more.",
        es: "Se publica “Silver enhances antibiotic activity against Gram-negative bacteria” en Science Translational Medicine, destacado por BBC, Nature, The Economist y más.",
      },
      paperDoi: "10.1126/scitranslmed.3006276",
    },
    {
      date: "2015-02-17",
      title: { en: "Invited lecture on synthetic biology in modern medicine", es: "Conferencia invitada sobre biología sintética en la medicina moderna" },
      body: {
        en: "Invited to lecture on the role of synthetic biology and systems biology in the future of modern medicine.",
        es: "Invitado a impartir una conferencia sobre el papel de la biología sintética y de sistemas en el futuro de la medicina moderna.",
      },
    },
    {
      date: "2014-11-01",
      title: { en: "BioMod 2014 — Bronze Medal", es: "BioMod 2014 — Medalla de Bronce" },
      body: {
        en: "Team NanoUANL wins Bronze at BioMod 2014 with a system to treat uric acid and generate bioenergy.",
        es: "El equipo NanoUANL gana Bronce en BioMod 2014 con un sistema para tratar ácido úrico y generar bioenergía.",
      },
      docs: [{ url: "assets/docs/biomod-2014.pdf" }],
    },
    {
      date: "2014-06-15",
      title: { en: "Top 10 TR35 Mexican Innovators", es: "Top 10 Innovadores TR35 de México" },
      body: {
        en: "Recognized as one of the 10 TR35 Mexican Innovators of 2014.",
        es: "Reconocido como uno de los 10 Innovadores TR35 de México en 2014.",
      },
    },
    {
      date: "2014-05-08",
      title: { en: "“30 promises in their 30s”", es: "“30 promesas en sus 30”" },
      body: {
        en: "Included among the “30 promises in their 30s” with the capacity to change the Mexican economy.",
        es: "Incluido entre las “30 promesas en sus 30” con la capacidad de cambiar la economía mexicana.",
      },
      docs: [{ label: "Expansión", url: "assets/docs/expansion-30-en-los-30.pdf" }],
    },
    {
      date: "2014-03-16",
      title: { en: "Gordon Research Conference talk", es: "Ponencia en Gordon Research Conference" },
      body: {
        en: "Invited to speak at the Gordon Research Conference on New Antibacterial Discovery and Development.",
        es: "Invitado a hablar en la Gordon Research Conference sobre descubrimiento y desarrollo de nuevos antibacterianos.",
      },
    },
    {
      date: "2014-01-08",
      title: { en: "Albert I. Lerma Escalera joins the lab", es: "Albert I. Lerma Escalera se une al laboratorio" },
      body: {
        en: "Albert I. Lerma Escalera joins the group as an MSc student in the Applied Microbiology program.",
        es: "Albert I. Lerma Escalera se integra al grupo como estudiante de maestría en el programa de Microbiología Aplicada.",
      },
    },
    {
      date: "2013-11-03",
      title: { en: "BioMod 2013 — Silver Medal", es: "BioMod 2013 — Medalla de Plata" },
      body: {
        en: "Team NanoUANL earns the Silver Medal at the BioMod 2013 competition.",
        es: "El equipo NanoUANL obtiene la Medalla de Plata en la competencia BioMod 2013.",
      },
      docs: [{ url: "assets/docs/biomod-2013.pdf" }],
    },
    {
      date: "2013-10-14",
      title: { en: "SEP research grant", es: "Beca de investigación de la SEP" },
      body: {
        en: "Awarded a grant from Mexico's Secretariat of Public Education (SEP) to fund the group's research.",
        es: "Obtiene un apoyo de la Secretaría de Educación Pública (SEP) para financiar la investigación del grupo.",
      },
    },
    {
      date: "2013-09-22",
      title: { en: "National Academy of Sciences antibiotics workshop", es: "Taller de antibióticos de la National Academy of Sciences" },
      body: {
        en: "Invited to the CSR Antibiotics Workshop of the National Academy of Sciences in Washington.",
        es: "Invitado al taller de antibióticos CSR de la National Academy of Sciences en Washington.",
      },
    },
    {
      date: "2013-09-15",
      title: { en: "Esther Baltazar Encarnación joins the lab", es: "Esther Baltazar Encarnación se une al laboratorio" },
      body: {
        en: "Esther Baltazar Encarnación joins the group as an MSc student in the Applied Microbiology program.",
        es: "Esther Baltazar Encarnación se integra al grupo como estudiante de maestría en el programa de Microbiología Aplicada.",
      },
    },
    {
      date: "2013-07-01",
      title: { en: "National & international press coverage", es: "Cobertura en prensa nacional e internacional" },
      body: {
        en: "The silver-and-antibiotics work drew coverage across Mexican and international outlets.",
        es: "El trabajo de plata y antibióticos tuvo cobertura en medios nacionales e internacionales.",
      },
      docs: [
        { label: "20 minutos", url: "assets/docs/prensa-20-minutos.pdf" },
        { label: "Notimex", url: "assets/docs/prensa-notimex.pdf" },
        { label: "Vox Populi", url: "assets/docs/prensa-vox-populi.pdf" },
        { label: "Yahoo", url: "assets/docs/prensa-yahoo-noticias.pdf" },
      ],
    },
    // 👉 Copia un bloque para agregar noticias (fecha en formato AAAA-MM-DD).
  ],

  /* --- Integrantes -------------------------------------------------------
     "group": pi | postdoc | phd | msc | undergrad | alumni
     "photo": archivo en assets/img/ (o "" para iniciales).                    */
  team: [
    /* --- Equipo actual (del CV, integrantes "en proceso"). Ajusta/quita a
       quien ya haya egresado y agrega fotos en el campo "photo". --- */
    { name: "Javier Alberto Garza Cervantes", role: { en: "Postdoctoral Researcher", es: "Investigador Posdoctoral" }, group: "postdoc", photo: "", focus: { en: "Antimicrobial nanomaterials", es: "Nanomateriales antimicrobianos" }, links: {} },
    { name: "Diana Lucinda Castillo Patiño", role: { en: "Postdoctoral Researcher", es: "Investigadora Posdoctoral" }, group: "postdoc", photo: "", focus: { en: "Microbial exopolysaccharides & waste valorization", es: "Exopolisacáridos microbianos y valorización de residuos" }, links: {} },
    { name: "Francisco de Jesús Balderas Cisneros", role: { en: "PhD Student", es: "Estudiante de Doctorado" }, group: "phd", photo: "", focus: { en: "Phage-based influenza A vaccine", es: "Vacuna contra influenza A basada en fagos" }, links: {} },
    { name: "Jesús Humberto Ornelas Montano", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Bacterial biomineralization of antimicrobial nanoparticles", es: "Biomineralización bacteriana de nanopartículas antimicrobianas" }, links: {} },
    { name: "Julissa Janeth García Cepeda", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Gold-nanoparticle antisense vs. resistance", es: "Nanopartículas de oro y antisentido vs. resistencia" }, links: {} },
    { name: "Silvia Paola Ramírez Jiménez", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Evolution of ciprofloxacin resistance", es: "Evolución de la resistencia a ciprofloxacino" }, links: {} },
    { name: "Miguel Ángel Torres Villarreal", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Phage–antibiotic combination therapy", es: "Terapia combinada fago–antibiótico" }, links: {} },
    { name: "José Miguel Campos Ornelas", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Phage–kanamycin therapy vs. resistant bacteria", es: "Terapia fago–kanamicina vs. bacterias resistentes" }, links: {} },
    { name: "Carolina Covarrubias Gurrola", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Electrospun probiotic nanofibers", es: "Nanofibras probióticas por electrohilado" }, links: {} },
    { name: "Julieta Monserrat Meléndez Calvo", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Bacterial-cellulose biomaterials", es: "Biomateriales de celulosa bacteriana" }, links: {} },
    { name: "Itzel Atziri Díaz Rodríguez", role: { en: "MSc Student", es: "Estudiante de Maestría" }, group: "msc", photo: "", focus: { en: "Probiotic co-culture vs. resistant pathogens", es: "Co-cultivo probiótico vs. patógenos resistentes" }, links: {} },
    /* --- Egresados destacados (del CV). Marca aquí a quien se gradúe. --- */
    { name: "Ángel León-Buitimea", role: { en: "Postdoc · alumnus", es: "Posdoctorado · egresado" }, group: "alumni", photo: "", focus: { en: "Antimicrobial therapies & nanomaterials", es: "Terapias antimicrobianas y nanomateriales" }, links: {} },
    { name: "Carlos E. Escárcega-González", role: { en: "Postdoc · alumnus", es: "Posdoctorado · egresado" }, group: "alumni", photo: "", focus: { en: "Green-synthesized antimicrobial nanoparticles", es: "Nanopartículas antimicrobianas de síntesis verde" }, links: {} },
    { name: "Hossein Alishah Aratboni", role: { en: "PhD · alumnus", es: "Doctorado · egresado" }, group: "alumni", photo: "", focus: { en: "Optical gene control in microalgae", es: "Control óptico de genes en microalgas" }, links: {} },
    { name: "Nahid Rafiei", role: { en: "PhD · alumna", es: "Doctorado · egresada" }, group: "alumni", photo: "", focus: { en: "Microalgae nanobiosystems", es: "Nanobiosistemas de microalgas" }, links: {} },
    { name: "Albert Isaac Lerma-Escalera", role: { en: "PhD · alumnus", es: "Doctorado · egresado" }, group: "alumni", photo: "", focus: { en: "Metabolic engineering (shikimic acid)", es: "Ingeniería metabólica (ácido shikímico)" }, links: {} },
    { name: "Diego F. Benítez-Chao", role: { en: "PhD · alumnus", es: "Doctorado · egresado" }, group: "alumni", photo: "", focus: { en: "Genetic circuits & biosensors", es: "Circuitos genéticos y biosensores" }, links: {} },
    { name: "Humberto G. Rosas-Mejía", role: { en: "PhD · alumnus", es: "Doctorado · egresado" }, group: "alumni", photo: "", focus: { en: "CO₂ biorefineries", es: "Biorrefinerías de CO₂" }, links: {} },
    { name: "Nami del Rosario Morales-Durán", role: { en: "PhD · alumna", es: "Doctorado · egresada" }, group: "alumni", photo: "", focus: { en: "Antibiotic-resistance evolution", es: "Evolución de la resistencia a antibióticos" }, links: {} },
    { name: "Fatemehalsadat Tabatabaeifar", role: { en: "PhD · alumna", es: "Doctorado · egresada" }, group: "alumni", photo: "", focus: { en: "Antibiofilm drug combinations", es: "Combinaciones antibiofilm de fármacos" }, links: {} },
    { name: "Ana Lucía Padilla-Cruz", role: { en: "MSc · alumna", es: "Maestría · egresada" }, group: "alumni", photo: "", focus: { en: "Ag–Fe bimetallic nanoparticles", es: "Nanopartículas bimetálicas Ag–Fe" }, links: {} },
    { name: "Jesús A. Vázquez-Rodríguez", role: { en: "MSc · alumnus", es: "Maestría · egresado" }, group: "alumni", photo: "", focus: { en: "Antimicrobial exopolysaccharides", es: "Exopolisacáridos antimicrobianos" }, links: {} },
    { name: "Esther Baltazar Encarnación", role: { en: "MSc · alumna", es: "Maestría · egresada" }, group: "alumni", photo: "", focus: { en: "Light/temperature gene control", es: "Control génico por luz/temperatura" }, links: {} },
    { name: "Daniel Barboza Pérez", role: { en: "MSc · alumnus", es: "Maestría · egresado" }, group: "alumni", photo: "", focus: { en: "Polymer–metal antimicrobial materials", es: "Materiales antimicrobianos polímero–metal" }, links: {} },
    { name: "Dagoberto Torres Álvarez", role: { en: "MSc · alumnus", es: "Maestría · egresado" }, group: "alumni", photo: "", focus: { en: "Waste-to-metabolites & microfluidics", es: "Residuos a metabolitos y microfluídica" }, links: {} },
    // 👉 Copia cualquier bloque para agregar más personas.
  ],

  /* --- Reclutamiento (Join) ----------------------------------------------- */
  join: {
    status: { en: "Actively recruiting", es: "Reclutando activamente" },
    statusDate: "2026-07",
    intro: {
      en: "We look for curious, driven people in synthetic biology, nanotechnology and metabolic engineering.",
      es: "Buscamos personas curiosas y con iniciativa en biología sintética, nanotecnología e ingeniería metabólica.",
    },
    pathways: [
      {
        audience: { en: "Undergraduates", es: "Licenciatura" },
        text: {
          en: "UANL students interested in a thesis or social service: email your CV and a short note on your interests.",
          es: "Estudiantes de la UANL interesados en tesis o servicio social: envía tu CV y una nota breve sobre tus intereses.",
        },
      },
      {
        audience: { en: "PhD & MSc applicants", es: "Doctorado y Maestría" },
        text: {
          en: "Apply through UANL's graduate programs in Chemical Sciences / Biotechnology. Reach out first with your CV and research interests.",
          es: "Aplica a los posgrados de la UANL en Ciencias Químicas / Biotecnología. Escríbenos primero con tu CV y tus intereses de investigación.",
        },
      },
      {
        audience: { en: "Postdocs", es: "Posdoctorantes" },
        text: {
          en: "Send a research summary, your CV with a publication list, and two references.",
          es: "Envía un resumen de investigación, tu CV con lista de publicaciones y dos referencias.",
        },
      },
    ],
  },

  /* --- Afiliaciones / "Part of" ------------------------------------------- */
  affiliations: [
    { name: "Universidad Autónoma de Nuevo León", url: "" },
    { name: "Facultad de Ciencias Químicas, UANL", url: "" },
    { name: "CIByN — Biotecnología y Nanotecnología", url: "" },
    { name: "CONAHCYT", url: "" },
    // Colaboradores (del sitio anterior). Edita o quita según sea vigente.
    { name: "Jim Collins · Collins Lab, MIT", url: "" },
    { name: "Timothy Lu · MIT", url: "" },
    { name: "Ahmad Khalil · Boston University", url: "" },
    { name: "Nicholas A. Peppas · UT Austin", url: "" },
    { name: "Hu Li · Mayo Clinic", url: "" },
    { name: "Boris I. Kharissov · UANL, FCQ", url: "" },
    { name: "Domingo I. García Gutiérrez · UANL, FIME", url: "" },
  ],

  /* --- Contacto ----------------------------------------------------------- */
  contact: {
    institution: { en: "Universidad Autónoma de Nuevo León (UANL)", es: "Universidad Autónoma de Nuevo León (UANL)" },
    address: {
      en: "Facultad de Ciencias Químicas, Chemical Engineering Dept., Av. Pedro de Alba S/N, Ciudad Universitaria, San Nicolás de los Garza, Nuevo León, Mexico",
      es: "Facultad de Ciencias Químicas, Depto. de Ingeniería Química, Av. Pedro de Alba S/N, Ciudad Universitaria, San Nicolás de los Garza, Nuevo León, México",
    },
    email: "jose.moronesrmr@uanl.edu.mx",
    phone: "+52 81 8329 4000 ext. 6295",
    mapUrl: "",      // opcional: enlace de Google Maps
    lastUpdated: "2026-07",
  },

  /* --- Redes y perfiles (footer). Deja "" lo que no uses. ----------------- */
  social: { scholar: "https://scholar.google.com.mx/citations?user=N7WfSc0AAAAJ", orcid: "", linkedin: "", twitter: "", github: "" },
};
