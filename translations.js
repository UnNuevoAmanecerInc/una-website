// Un Nuevo Amanecer — Bilingual Translation System
// Covers: navigation, homepage, about, mission, resilience hub,
//         community plans, community research, social support, get-involved pages

const TRANSLATIONS = {

  // ── NAVIGATION (shared across all pages) ──────────────
  "nav.home":          { en: "Home",          es: "Inicio" },
  "nav.about":         { en: "About Us",      es: "Quiénes Somos" },
  "nav.about.about":   { en: "About Us",      es: "Quiénes Somos" },
  "nav.about.mission": { en: "Mission",       es: "Misión" },
  "nav.about.where":   { en: "Where We Work", es: "Dónde Trabajamos" },
  "nav.about.lead":    { en: "Leadership",    es: "Liderazgo" },
  "nav.about.board":   { en: "Board of Directors", es: "Junta de Directores" },
  "nav.about.status":  { en: "Non-profit Status",  es: "Estatus Sin Fines de Lucro" },
  "nav.work":              { en: "Our Work",            es: "Nuestro Trabajo" },
  "nav.work.hub":          { en: "Resilience Hub",      es: "Centro de Resiliencia" },
  "nav.work.social":       { en: "Social Support",      es: "Apoyo Social" },
  "nav.work.activities":   { en: "Community Activities",es: "Actividades Comunitarias" },
  "nav.work.plans":        { en: "Community Plans",     es: "Planes Comunitarios" },
  "nav.work.research":     { en: "Community Research",  es: "Investigación Comunitaria" },
  "nav.involved":          { en: "Get Involved",        es: "Participa" },
  "nav.involved.donate":   { en: "Donate",              es: "Dona" },
  "nav.involved.volunteer":{ en: "Volunteer",           es: "Voluntariado" },
  "nav.involved.partner":  { en: "Partner with Us",     es: "Alianzas" },
  "nav.donate.btn":        { en: "Donate",              es: "Dona" },
  "nav.logo.sub":          { en: "Playa de Ponce · Est. 2018", es: "Playa de Ponce · Est. 2018" },

  // ── HOMEPAGE ──────────────────────────────────────────
  "home.hero.tag":   { en: "Playa de Ponce, Puerto Rico · Since 2018",
                        es: "Playa de Ponce, Puerto Rico · Desde 2018" },
  "home.hero.h1":    { en: "A New Dawn for Our Community",
                        es: "Un Nuevo Amanecer para Nuestra Comunidad" },
  "home.hero.p":     { en: "Un Nuevo Amanecer is a community-led nonprofit building climate resilience, social support, and a stronger future for the residents of Playa de Ponce.",
                        es: "Un Nuevo Amanecer es una organización sin fines de lucro dirigida por la comunidad que construye resiliencia climática, apoyo social y un futuro más fuerte para los residentes de Playa de Ponce." },
  "home.hero.btn1":  { en: "Explore Our Work",  es: "Conoce Nuestro Trabajo" },
  "home.hero.btn2":  { en: "Get Involved",      es: "Participa" },

  "home.stats.s1.num":   { en: "11,000+", es: "11,000+" },
  "home.stats.s1.label": { en: "Residents Served",        es: "Residentes Atendidos" },
  "home.stats.s2.num":   { en: "400+",    es: "400+" },
  "home.stats.s2.label": { en: "Community Participants",  es: "Participantes Comunitarios" },
  "home.stats.s3.num":   { en: "7+",      es: "7+" },
  "home.stats.s3.label": { en: "Partner Organizations",   es: "Organizaciones Aliadas" },
  "home.stats.s4.num":   { en: "2018",    es: "2018" },
  "home.stats.s4.label": { en: "Founded", es: "Fundada" },

  "home.hub.tag":  { en: "Resilience Hub",   es: "Centro de Resiliencia" },
  "home.hub.h2":   { en: "A Community Lifeline, Ready Every Day",
                      es: "Un Salvavidas Comunitario, Listo Cada Día" },
  "home.hub.p":    { en: "Our repurposed community center — leased for $1/month — has been retrofitted with solar panels, battery backup, water cisterns, and emergency radio to ensure Playa de Ponce is never left in the dark.",
                      es: "Nuestro centro comunitario — arrendado por $1/mes — ha sido equipado con paneles solares, baterías de respaldo, cisternas de agua y radio de emergencia para que Playa de Ponce nunca quede sin apoyo." },
  "home.hub.li1":  { en: "☀️ 35kW solar system + battery storage",      es: "☀️ Sistema solar de 35kW + almacenamiento de baterías" },
  "home.hub.li2":  { en: "💧 Water cistern for emergency supply",        es: "💧 Cisterna de agua para emergencias" },
  "home.hub.li3":  { en: "📡 KP4 shortband radio — emergency backbone",  es: "📡 Radio KP4 — columna vertebral de emergencias" },
  "home.hub.li4":  { en: "🍲 Community kitchen serving vulnerable neighbors", es: "🍲 Cocina comunitaria para vecinos vulnerables" },
  "home.hub.li5":  { en: "🤝 Home to 7+ partner organizations",         es: "🤝 Hogar de más de 7 organizaciones aliadas" },
  "home.hub.btn":  { en: "Learn More",       es: "Conoce Más" },

  "home.kitchen.tag":  { en: "Community Kitchen", es: "Cocina Comunitaria" },
  "home.kitchen.h2":   { en: "Feeding Our Neighbors, Building Our Strength",
                          es: "Alimentando a Nuestros Vecinos, Fortaleciendo Nuestra Comunidad" },
  "home.kitchen.p":    { en: "Our community kitchen operates year-round, delivering prepared meals and critical food support to vulnerable residents — especially after hurricanes and earthquakes left our community without power or water.",
                          es: "Nuestra cocina comunitaria opera todo el año, entregando comidas preparadas y apoyo alimentario a residentes vulnerables — especialmente después de que huracanes y terremotos dejaron a nuestra comunidad sin luz ni agua." },
  "home.kitchen.btn":  { en: "See Our Work", es: "Ver Nuestro Trabajo" },

  "home.work.tag":  { en: "What We Do",                  es: "Lo Que Hacemos" },
  "home.work.h2":   { en: "Five Pillars of Community Action", es: "Cinco Pilares de Acción Comunitaria" },

  "home.card1.h3": { en: "Community Plans",   es: "Planes Comunitarios" },
  "home.card1.p":  { en: "From energy resilience to coastal adaptation, we translate what residents say into real plans, funded projects, and infrastructure change.",
                      es: "Desde resiliencia energética hasta adaptación costera, traducimos lo que dicen los residentes en planes reales, proyectos financiados y cambios de infraestructura." },
  "home.card1.a":  { en: "Learn more", es: "Conoce más" },

  "home.card2.h3": { en: "Community Research",  es: "Investigación Comunitaria" },
  "home.card2.p":  { en: "Residents become co-researchers — documenting flooding, surveying neighborhoods, and generating data that drives advocacy and policy.",
                      es: "Los residentes se convierten en co-investigadores — documentando inundaciones, encuestando vecindarios y generando datos que impulsan la incidencia y las políticas." },
  "home.card2.a":  { en: "Learn more", es: "Conoce más" },

  "home.card3.h3": { en: "Climate Resilience", es: "Resiliencia Climática" },
  "home.card3.p":  { en: "Chronic flooding, coastal erosion, and storm surge threaten 11,000+ residents. We're building nature-based and structural solutions.",
                      es: "Las inundaciones crónicas, la erosión costera y las marejadas amenazan a más de 11,000 residentes. Construimos soluciones basadas en la naturaleza y estructurales." },
  "home.card3.a":  { en: "Learn more", es: "Conoce más" },

  "home.vida.tag":  { en: "VIDA Costera",  es: "VIDA Costera" },
  "home.vida.h2":   { en: "400+ Neighbors Taking Action Together",
                       es: "Más de 400 Vecinos Tomando Acción Juntos" },
  "home.vida.p":    { en: "Our community-led coastal resilience project mobilized over 400 participants in charrettes, field surveys, and design sessions to shape the future of Playa de Ponce.",
                       es: "Nuestro proyecto de resiliencia costera movilizó a más de 400 participantes en charettes, encuestas de campo y sesiones de diseño para dar forma al futuro de Playa de Ponce." },
  "home.vida.btn":  { en: "Read About VIDA Costera", es: "Lee Sobre VIDA Costera" },

  "home.quote.text": { en: '"Primero playeros, después ponceños."',
                        es: '"Primero playeros, después ponceños."' },
  "home.quote.cite": { en: "We're from La Playa communities first — and then from Ponce.",
                        es: "Somos de las comunidades de La Playa primero — y luego de Ponce." },

  "home.involve.tag":  { en: "Join Us",          es: "Únete" },
  "home.involve.h2":   { en: "Be Part of Building a Resilient Future",
                          es: "Sé Parte de la Construcción de un Futuro Resiliente" },
  "home.involve.p":    { en: "There are many ways to support our community's work — from financial contributions to hands-on volunteering.",
                          es: "Hay muchas formas de apoyar el trabajo de nuestra comunidad — desde contribuciones económicas hasta voluntariado." },
  "home.involve.c1.h3": { en: "Donate",   es: "Dona" },
  "home.involve.c1.p":  { en: "Your tax-deductible gift helps maintain our resilience hub, run community programs, and respond to emergencies. EIN: 38-4103847",
                           es: "Tu donación deducible de impuestos ayuda a mantener nuestro centro de resiliencia, ejecutar programas comunitarios y responder a emergencias. EIN: 38-4103847" },
  "home.involve.c1.btn":{ en: "Make a Donation", es: "Haz una Donación" },
  "home.involve.c2.h3": { en: "Volunteer",  es: "Voluntariado" },
  "home.involve.c2.p":  { en: "From the community kitchen to research brigades, your time and skills make a real difference in Playa de Ponce.",
                           es: "Desde la cocina comunitaria hasta brigadas de investigación, tu tiempo y habilidades marcan una diferencia real en Playa de Ponce." },
  "home.involve.c2.btn":{ en: "Join Our Team",   es: "Únete a Nuestro Equipo" },
  "home.involve.c3.h3": { en: "Partner with Us", es: "Alianzas" },
  "home.involve.c3.p":  { en: "We collaborate with researchers, funders, and institutions committed to community-driven resilience and justice.",
                           es: "Colaboramos con investigadores, financiadores e instituciones comprometidas con la resiliencia y la justicia impulsada por la comunidad." },
  "home.involve.c3.btn":{ en: "Explore Partnerships", es: "Explora Alianzas" },

  // ── FOOTER ───────────────────────────────────────────
  "footer.desc":    { en: "A community-led climate resilience and social development nonprofit rooted in Playa de Ponce, Puerto Rico.",
                       es: "Una organización sin fines de lucro de resiliencia climática y desarrollo social, arraigada en Playa de Ponce, Puerto Rico." },
  "footer.ein":     { en: "EIN: 38-4103847 · 501(c)(3) Nonprofit", es: "EIN: 38-4103847 · Organización 501(c)(3)" },
  "footer.col1":    { en: "About Us",      es: "Quiénes Somos" },
  "footer.col2":    { en: "Our Work",      es: "Nuestro Trabajo" },
  "footer.col3":    { en: "Get Involved",  es: "Participa" },
  "footer.copy":    { en: "© 2026 Un Nuevo Amanecer, Inc. All rights reserved.",
                       es: "© 2026 Un Nuevo Amanecer, Inc. Todos los derechos reservados." },
  "footer.city":    { en: "Playa de Ponce, Puerto Rico", es: "Playa de Ponce, Puerto Rico" },

  // ── ABOUT PAGE ───────────────────────────────────────
  "about.tag":  { en: "About Us", es: "Quiénes Somos" },
  "about.h1":   { en: "Community-Led. Community-Governed. Community-Strong.",
                   es: "Liderada por la Comunidad. Gobernada por la Comunidad. Fuerte como Comunidad." },
  "about.hero.p": { en: "Founded by residents, led by residents, for residents — Un Nuevo Amanecer is a grassroots response to the challenges facing Playa de Ponce.",
                     es: "Fundada por residentes, dirigida por residentes, para residentes — Un Nuevo Amanecer es una respuesta de base a los retos que enfrenta Playa de Ponce." },
  "about.s1.h2":  { en: "Our Story", es: "Nuestra Historia" },
  "about.s1.p1":  { en: '<strong>Un Nuevo Amanecer, Inc.</strong> ("A New Dawn") is a <strong>501(c)(3) nonprofit community-based organization</strong> founded in <strong>2018</strong> in the <strong>Playa de Ponce barrio of Ponce, Puerto Rico</strong>. We are a grassroots organization created by local residents in response to severe environmental and social vulnerabilities intensified by major disasters such as <strong>Hurricanes Irma and María (2017)</strong> and later earthquakes in 2020.',
                     es: '<strong>Un Nuevo Amanecer, Inc.</strong> es una <strong>organización comunitaria sin fines de lucro 501(c)(3)</strong> fundada en <strong>2018</strong> en el <strong>barrio Playa de Ponce, Puerto Rico</strong>. Es una organización de base creada por residentes locales en respuesta a las severas vulnerabilidades ambientales y sociales intensificadas por desastres como los <strong>Huracanes Irma y María (2017)</strong> y los terremotos de 2020.' },

  // ── MISSION PAGE ─────────────────────────────────────
  "mission.tag":  { en: "Mission & Vision", es: "Misión y Visión" },
  "mission.h1":   { en: "Building Quality of Life and Climate Resilience",
                     es: "Construyendo Calidad de Vida y Resiliencia Climática" },
  "mission.h2.mission": { en: "Our Mission", es: "Nuestra Misión" },
  "mission.p.mission":  { en: "To uplift the spirit and drive for self-improvement among the residents of Playa de Ponce by providing educational, social, and health assistance, with the goal of improving their quality of life and supporting their integration into our society.",
                           es: "Elevar el espíritu y el impulso de superación de los residentes de Playa de Ponce mediante la prestación de asistencia educativa, social y de salud, con el objetivo de mejorar su calidad de vida y apoyar su integración en nuestra sociedad." },
  "mission.h2.vision":  { en: "Our Vision", es: "Nuestra Visión" },
  "mission.p.vision":   { en: "To become a source of help, support, and inspiration for the residents of Playa de Ponce by providing food, services, and care that enable them to achieve a better quality of life.",
                           es: "Convertirnos en una fuente de ayuda, apoyo e inspiración para los residentes de Playa de Ponce, proporcionando alimentos, servicios y atención que les permitan alcanzar una mejor calidad de vida." },

  // ── RESILIENCE HUB ───────────────────────────────────
  "hub.tag":   { en: "Our Work",     es: "Nuestro Trabajo" },
  "hub.h1":    { en: "The Resilience Hub", es: "El Centro de Resiliencia" },
  "hub.hero.p":{ en: "A repurposed community center transformed into Playa de Ponce's frontline of emergency response and daily community life.",
                  es: "Un antiguo cuartel policial transformado en la primera línea de respuesta a emergencias y vida comunitaria de Playa de Ponce." },
  "hub.s1.tag":{ en: "Since 2019",   es: "Desde 2019" },
  "hub.s1.h2": { en: "From Police Precinct to Community Lifeline",
                  es: "De Cuartel Policial a Salvavidas Comunitario" },
  "hub.future.tag": { en: "Future Vision", es: "Visión Futura" },
  "hub.future.h2":  { en: "Conceptual Designs for a New Community Resilience Center",
                       es: "Diseños Conceptuales para un Nuevo Centro de Resiliencia Comunitaria" },
  "hub.cta.tag":    { en: "Support Our Hub", es: "Apoya Nuestro Centro" },
  "hub.cta.h2":     { en: "Help Us Keep the Lights On — and Build What Comes Next",
                       es: "Ayúdanos a Mantener las Luces Encendidas — y a Construir lo que Viene" },

  // ── COMMUNITY PLANS ──────────────────────────────────
  "plans.tag":  { en: "Community Planning", es: "Planificación Comunitaria" },
  "plans.h1":   { en: "Community-Driven Plans for a Resilient Future",
                   es: "Planes Impulsados por la Comunidad para un Futuro Resiliente" },
  "plans.hero.p":{ en: "From energy resilience to coastal adaptation, our planning work centers community voices and priorities.",
                    es: "Desde la resiliencia energética hasta la adaptación costera, nuestro trabajo de planificación centra las voces y prioridades comunitarias." },

  // ── COMMUNITY RESEARCH ───────────────────────────────
  "research.tag":  { en: "Community Research", es: "Investigación Comunitaria" },
  "research.h1":   { en: "Residents as Co-Researchers",
                      es: "Residentes como Co-Investigadores" },
  "research.hero.p":{ en: "We engage playeros as partners in research, centering their lived experience to document challenges and drive solutions.",
                       es: "Involucramos a los playeros como socios en la investigación, centrando su experiencia vivida para documentar retos e impulsar soluciones." },

  // ── SOCIAL SUPPORT ────────────────────────────────────
  "social.tag":  { en: "Social Support", es: "Apoyo Social" },
  "social.h1":   { en: "A Network of Support and Mutual Aid",
                    es: "Una Red de Apoyo y Ayuda Mutua" },
  "social.hero.p":{ en: "Our resilience hub brings together organizations providing veteran services, health advocacy, recovery support, and cultural programs.",
                     es: "Nuestro centro de resiliencia reúne a organizaciones que brindan servicios a veteranos, defensa de la salud, apoyo de recuperación y programas culturales." },

  // ── GET INVOLVED ──────────────────────────────────────
  "involved.tag":    { en: "Get Involved",    es: "Participa" },
  "involved.h1":     { en: "Be Part of Building a Resilient Future",
                        es: "Sé Parte de la Construcción de un Futuro Resiliente" },
  "involved.hero.p": { en: "There are many ways to support our work and become part of the Un Nuevo Amanecer community.",
                        es: "Hay muchas formas de apoyar nuestro trabajo y ser parte de la comunidad de Un Nuevo Amanecer." },
  "donate.tag":  { en: "Donate",   es: "Dona" },
  "donate.h1":   { en: "Support Our Mission", es: "Apoya Nuestra Misión" },
  "volunteer.tag": { en: "Volunteer",       es: "Voluntariado" },
  "volunteer.h1":  { en: "Share Your Time and Skills", es: "Comparte Tu Tiempo y Talentos" },
  "partner.tag":   { en: "Partner with Us", es: "Alianzas" },
  "partner.h1":    { en: "Collaborate for Community Resilience",
                      es: "Colabora por la Resiliencia Comunitaria" },

  // ── WHERE WE WORK ─────────────────────────────────────
  "where.tag":  { en: "Where We Work",   es: "Dónde Trabajamos" },
  "where.h1":   { en: "Playa de Ponce: Our Coastal Community",
                   es: "Playa de Ponce: Nuestra Comunidad Costera" },

  // ── LEADERSHIP ───────────────────────────────────────
  "lead.tag":  { en: "Leadership",   es: "Liderazgo" },
  "lead.h1":   { en: "Community Leaders Driving Change",
                  es: "Líderes Comunitarios Impulsando el Cambio" },
  "lead.h2.exec":  { en: "Executive Committee",   es: "Comité Ejecutivo" },
  "lead.h2.dir":   { en: "Directors",             es: "Directores" },

  // ── BOARD ─────────────────────────────────────────────
  "board.tag": { en: "Board of Directors", es: "Junta de Directores" },
  "board.h1":  { en: "Governance and Community Leadership",
                  es: "Gobernanza y Liderazgo Comunitario" },

  // ── NONPROFIT STATUS ──────────────────────────────────
  "status.tag": { en: "Non-profit Status",   es: "Estatus Sin Fines de Lucro" },
  "status.h1":  { en: "Official Documentation", es: "Documentación Oficial" },

  // ── COMMUNITY ACTIVITIES ─────────────────────────────
  "activities.tag":  { en: "Community Activities", es: "Actividades Comunitarias" },
  "activities.h1":   { en: "Celebrating Community Through Connection",
                        es: "Celebrando la Comunidad a través de la Conexión" },
};

// ── LEADERSHIP ROLES (bilingual by nature) ────────────
TRANSLATIONS["lead.exec.r1.name"]  = { en: "Ramón Figueroa Feliciano", es: "Ramón Figueroa Feliciano" };
TRANSLATIONS["lead.exec.r1.role"]  = { en: "President / Co-founder", es: "Presidente / Cofundador" };
TRANSLATIONS["lead.exec.r2.role"]  = { en: "Vice President / Co-founder & Environmental Affairs", es: "Vicepresidente / Cofundador y Asuntos Ambientales" };
TRANSLATIONS["lead.exec.r3.role"]  = { en: "Treasurer / Co-founder", es: "Tesorero / Cofundador" };
TRANSLATIONS["lead.exec.r4.role"]  = { en: "Secretary", es: "Secretaria" };
TRANSLATIONS["lead.exec.r5.role"]  = { en: "Advisor", es: "Asesora" };
TRANSLATIONS["lead.exec.r6.role"]  = { en: "Advisor", es: "Asesor" };
TRANSLATIONS["lead.dir.r1.role"]   = { en: "Health Committee President", es: "Presidenta Comité Salud" };
TRANSLATIONS["lead.dir.r2.role"]   = { en: "Education Committee President", es: "Presidenta Comité Educación" };
TRANSLATIONS["lead.dir.r3.role"]   = { en: "Property Manager", es: "Encargado de la Propiedad" };
TRANSLATIONS["lead.dir.r4.role"]   = { en: "Member", es: "Miembro" };
TRANSLATIONS["lead.dir.r5.role"]   = { en: "Vocal", es: "Vocal" };
TRANSLATIONS["lead.dir.r6.role"]   = { en: "Vocal", es: "Vocal" };
