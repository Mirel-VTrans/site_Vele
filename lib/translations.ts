/**
 * translations.ts
 *
 * All UI strings for the two supported languages: English ("en") and German ("de").
 *
 * List-type values (bullets, features, subtitle words) use "|" as the item
 * separator instead of "," to avoid conflicts with German decimal notation
 * (e.g. "3,5t" or "99,8%") which would otherwise be split incorrectly.
 *
 * Consumers: split on "|"
 *   - FeatureRow  → about.feature*.bullets
 *   - ServiceCard → services.*.features
 *   - Hero        → hero.subtitle.words
 */
export const translations = {
  en: {
    // Meta
    "meta.title": "Transporte Vele — Professional Road Transport",
    "meta.description":
      "Professional courier and freight transport across Germany. Local and national road logistics with a fleet ranging from 3.5t to 40t. 13+ years of experience.",

    // Navbar
    "nav.about": "About",
    "nav.services": "Services",
    "nav.partners": "Partners",
    "nav.contact": "Contact",

    // Hero
    "hero.badge": "Professional Road Transport — Since 2012",
    "hero.headline1": "WE MOVE",
    "hero.headline2.stroke": "WHAT",
    "hero.headline2.gradient": "MATTERS",
    "hero.subtitle.words": "Professional|Reliable|On-Time|Every Time",
    "hero.description":
      "From courier services to heavy freight, Transporte Vele delivers across Baden-Württemberg and all of Germany with precision and care. 13 years of experience. 60+ dedicated professionals.",
    "hero.cta.primary": "Contact Us",
    "hero.cta.secondary": "Our Services",
    "hero.stat1.value": "13+",
    "hero.stat1.label": "Years",
    "hero.stat2.value": "60+",
    "hero.stat2.label": "Employees",
    "hero.stat3.value": "99.8%",
    "hero.stat3.label": "On-Time",
    "hero.scroll": "Scroll",

    // About
    "about.overline": "About Us",
    "about.headline": "13 YEARS OF",
    "about.headline.accent": "EXCELLENCE",
    "about.description":
      "Since 2012, Transporte Vele has grown from a small courier service into a leading road transport company. With over 60 dedicated professionals and a modern fleet, we provide reliable logistics solutions across Baden-Württemberg and all of Germany.",

    "about.feature1.tag": "01 — Experience",
    "about.feature1.title": "13+ Years in Transport",
    "about.feature1.desc":
      "Over a decade of road transport experience. We have built deep expertise in courier and freight services, serving businesses of all sizes with consistent, professional delivery.",
    "about.feature1.bullets":
      "Founded in 2012 in Baden-Württemberg|Grown from 5 to 60+ employees|Thousands of successful deliveries every year|Trusted by DHL / FedEx / NOERPEL and more",

    "about.feature2.tag": "02 — Team",
    "about.feature2.title": "60+ Professionals",
    "about.feature2.desc":
      "Our team of experienced drivers, dispatchers, and logistics coordinators ensures that every shipment is handled with care. Professional training, safety compliance, and a customer-first mindset define our workforce.",
    "about.feature2.bullets":
      "Certified professional drivers|Dedicated dispatch and logistics team|24/7 operations support|Multilingual team (DE / EN / RO)",

    "about.feature3.tag": "03 — Fleet",
    "about.feature3.title": "All Vehicle Categories",
    "about.feature3.desc":
      "From small 3.5-ton vans for express courier deliveries to heavy 40-ton trucks for full loads — our fleet covers every transport need. All vehicles are GPS-tracked and regularly maintained.",
    "about.feature3.bullets":
      "3.5t vans for courier & express|7.5t trucks for medium loads|12t trucks for regional freight|40t trucks for full truckloads",

    "about.feature4.tag": "04 — Values",
    "about.feature4.title": "Professionalism First",
    "about.feature4.desc":
      "Reliability, punctuality, and safety are not just promises — they are the foundation of everything we do. Our 99.8% on-time delivery rate speaks for itself.",
    "about.feature4.bullets":
      "99.8% on-time delivery rate|Full cargo insurance coverage|Real-time GPS tracking on all vehicles|ISO-compliant safety processes",

    // Services
    "services.overline": "What We Offer",
    "services.headline": "OUR",
    "services.headline.stroke": "SERVICES",
    "services.description":
      "Professional road transport solutions — from express courier to heavy freight, locally and nationwide.",

    "services.local.tag": "Regional Transport",
    "services.local.title": "Local Transport",
    "services.local.desc":
      "Comprehensive transport services throughout Baden-Württemberg. Same-day and next-day delivery with flexible scheduling and all vehicle classes available for local routes.",
    "services.local.features": "Same-Day Delivery|Flexible Scheduling|All Vehicle Classes|Door-to-Door",

    "services.national.tag": "Nationwide Coverage",
    "services.national.title": "National Transport",
    "services.national.desc":
      "Full coverage across all 16 German federal states. Efficient routing, reliable timelines, and scalable capacity for businesses of all sizes.",
    "services.national.features": "All 16 Federal States|Optimized Routing|Scalable Capacity|Reliable Timelines",

    "services.fleet.tag": "Vehicle Fleet",
    "services.fleet.title": "Fleet Services",
    "services.fleet.desc":
      "Our modern fleet ranges from 3.5-ton vans for courier deliveries to 40-ton trucks for heavy freight. Every vehicle is GPS-tracked and regularly maintained.",
    "services.fleet.features": "3.5t Vans|7.5t Trucks|12t Trucks|40t Trucks",

    "services.express.tag": "Time-Critical",
    "services.express.title": "Express Delivery",
    "services.express.desc":
      "When time is critical, our express service delivers. Same-day pickup and delivery with priority handling and real-time tracking throughout the journey.",
    "services.express.features": "Same-Day Pickup|Priority Handling|Real-Time Tracking|Guaranteed Timelines",

    "services.temperature.tag": "Temperature-Controlled",
    "services.temperature.title": "Temperature Transport",
    "services.temperature.desc":
      "Specialized temperature-controlled transport for sensitive goods. Consistent cold chain management from pickup to delivery with continuous monitoring.",
    "services.temperature.features": "Cold Chain Certified|Continuous Monitoring|Pharma & Food Grade|Multi-Temperature Zones",

    "services.safety.tag": "Cargo Protection",
    "services.safety.title": "Transport Safety",
    "services.safety.desc":
      "Every shipment is fully insured and secured. GPS tracking on all vehicles, professional load securing, and documented chain of custody from origin to destination.",
    "services.safety.features": "Full Cargo Insurance|GPS Tracking|Professional Securing|Chain of Custody",

    // Stats
    "stats.overline": "By The Numbers",
    "stats.headline": "SCALE THAT",
    "stats.headline.gradient": "DELIVERS",
    "stats.stat1.value": "13",
    "stats.stat1.suffix": "+",
    "stats.stat1.label": "Years of Experience",
    "stats.stat1.desc": "Trusted transport partner since 2012",
    "stats.stat2.value": "60",
    "stats.stat2.suffix": "+",
    "stats.stat2.label": "Employees",
    "stats.stat2.desc": "Professional drivers and logistics staff",
    "stats.stat3.value": "8",
    "stats.stat3.suffix": "",
    "stats.stat3.label": "Partner Companies",
    "stats.stat3.desc": "Strong logistics network across Germany",
    "stats.stat4.value": "10",
    "stats.stat4.suffix": "K+",
    "stats.stat4.label": "Deliveries Per Year",
    "stats.stat4.desc": "Reliable, on-time transport services",

    // Partners
    "partners.overline": "Our Network",
    "partners.headline": "TRUSTED",
    "partners.headline.stroke": "PARTNERS",
    "partners.description":
      "We work hand-in-hand with leading logistics companies to ensure seamless delivery across Germany and beyond.",

    // Contact
    "contact.overline": "Get In Touch",
    "contact.headline": "CONTACT",
    "contact.headline.gradient": "US",
    "contact.description":
      "Ready to move your cargo? Reach out and let us find the best transport solution for you.",
    "contact.warehouse": "Warehouse",
    "contact.warehouse.address": "Saarstrasse 7, 78554 Aldingen",
    "contact.office": "Office",
    "contact.office.address": "Bismarckstraße 64, 78647 Trossingen",
    "contact.email.label": "Email",
    "contact.phone.label": "Phone",
    "contact.form.name": "Your Name",
    "contact.form.email": "Your Email",
    "contact.form.message": "Your Message",
    "contact.form.send": "Send Message",

    // Footer
    "footer.description":
      "Professional courier and freight transport across Germany. From express deliveries to full truckloads — we move what matters.",
    "footer.services.title": "Services",
    "footer.services.local": "Local Transport",
    "footer.services.national": "National Transport",
    "footer.services.express": "Express Delivery",
    "footer.services.temperature": "Temperature Transport",
    "footer.services.fleet": "Fleet Services",
    "footer.company.title": "Company",
    "footer.company.about": "About Us",
    "footer.company.partners": "Partners",
    "footer.company.careers": "Careers",
    "footer.company.imprint": "Imprint",
    "footer.contact.title": "Contact",
    "footer.copyright": "© 2025 Transporte Vele. All rights reserved.",
    "footer.privacy": "Privacy Policy",
    "footer.terms": "Terms of Service",
    "footer.imprint": "Imprint",
  },
  de: {
    // Meta
    "meta.title": "Transporte Vele — Professioneller Straßentransport",
    "meta.description":
      "Professioneller Kurier- und Frachttransport in ganz Deutschland. Lokale und nationale Straßenlogistik mit einer Flotte von 3,5t bis 40t. 13+ Jahre Erfahrung.",

    // Navbar
    "nav.about": "Über uns",
    "nav.services": "Leistungen",
    "nav.partners": "Partner",
    "nav.contact": "Kontakt",

    // Hero
    "hero.badge": "Professioneller Straßentransport — Seit 2012",
    "hero.headline1": "WIR BEWEGEN",
    "hero.headline2.stroke": "WAS",
    "hero.headline2.gradient": "ZÄHLT",
    "hero.subtitle.words": "Professionell|Zuverlässig|Pünktlich|Immer",
    "hero.description":
      "Vom Kurierdienst bis zum Schwertransport — Transporte Vele liefert in ganz Baden-Württemberg und Deutschland mit Präzision und Sorgfalt. 13 Jahre Erfahrung. 60+ engagierte Mitarbeiter.",
    "hero.cta.primary": "Kontaktieren Sie uns",
    "hero.cta.secondary": "Unsere Leistungen",
    "hero.stat1.value": "13+",
    "hero.stat1.label": "Jahre",
    "hero.stat2.value": "60+",
    "hero.stat2.label": "Mitarbeiter",
    "hero.stat3.value": "99,8%",
    "hero.stat3.label": "Pünktlich",
    "hero.scroll": "Scrollen",

    // About
    "about.overline": "Über uns",
    "about.headline": "13 JAHRE",
    "about.headline.accent": "EXZELLENZ",
    "about.description":
      "Seit 2012 hat sich Transporte Vele von einem kleinen Kurierdienst zu einem führenden Transportunternehmen entwickelt. Mit über 60 engagierten Mitarbeitern und einer modernen Flotte bieten wir zuverlässige Logistiklösungen in Baden-Württemberg und ganz Deutschland.",

    "about.feature1.tag": "01 — Erfahrung",
    "about.feature1.title": "13+ Jahre Transport",
    "about.feature1.desc":
      "Über ein Jahrzehnt Erfahrung im Straßentransport. Wir haben tiefgreifende Expertise im Kurier- und Frachtservice aufgebaut und bedienen Unternehmen jeder Größe mit konstanter, professioneller Lieferung.",
    "about.feature1.bullets":
      "Gegründet 2012 in Baden-Württemberg|Von 5 auf 60+ Mitarbeiter gewachsen|Tausende erfolgreiche Lieferungen pro Jahr|Vertrauenspartner von DHL / FedEx / NOERPEL",

    "about.feature2.tag": "02 — Team",
    "about.feature2.title": "60+ Profis",
    "about.feature2.desc":
      "Unser Team aus erfahrenen Fahrern, Disponenten und Logistikkoordinatoren stellt sicher, dass jede Sendung mit Sorgfalt behandelt wird. Professionelle Schulung, Sicherheitskonformität und Kundenorientierung definieren unsere Belegschaft.",
    "about.feature2.bullets":
      "Zertifizierte Berufskraftfahrer|Engagiertes Dispositions- und Logistikteam|24/7 Betriebsunterstützung|Mehrsprachiges Team (DE / EN / RO)",

    "about.feature3.tag": "03 — Flotte",
    "about.feature3.title": "Alle Fahrzeugklassen",
    "about.feature3.desc":
      "Von kleinen 3,5-Tonnen-Transportern für Express-Kurierlieferungen bis zu schweren 40-Tonnen-LKWs für Komplettladungen — unsere Flotte deckt jeden Transportbedarf ab. Alle Fahrzeuge sind GPS-überwacht und regelmäßig gewartet.",
    "about.feature3.bullets":
      "3,5t Transporter für Kurier & Express|7,5t LKW für mittlere Ladungen|12t LKW für regionale Fracht|40t LKW für Komplettladungen",

    "about.feature4.tag": "04 — Werte",
    "about.feature4.title": "Professionalität zuerst",
    "about.feature4.desc":
      "Zuverlässigkeit, Pünktlichkeit und Sicherheit sind nicht nur Versprechen — sie sind die Grundlage von allem, was wir tun. Unsere 99,8% Pünktlichkeitsrate spricht für sich.",
    "about.feature4.bullets":
      "99,8% Pünktlichkeitsrate|Voller Transportversicherungsschutz|Echtzeit-GPS-Tracking auf allen Fahrzeugen|ISO-konforme Sicherheitsprozesse",

    // Services
    "services.overline": "Unsere Leistungen",
    "services.headline": "UNSERE",
    "services.headline.stroke": "LEISTUNGEN",
    "services.description":
      "Professionelle Straßentransportlösungen — vom Expressversand bis zum Schwertransport, lokal und bundesweit.",

    "services.local.tag": "Regionaler Transport",
    "services.local.title": "Lokaler Transport",
    "services.local.desc":
      "Umfassende Transportdienstleistungen in Baden-Württemberg. Sameday- und Nextday-Lieferung mit flexibler Planung und allen Fahrzeugklassen für lokale Routen.",
    "services.local.features": "Sameday-Lieferung|Flexible Planung|Alle Fahrzeugklassen|Tür-zu-Tür",

    "services.national.tag": "Bundesweite Abdeckung",
    "services.national.title": "Nationaler Transport",
    "services.national.desc":
      "Vollständige Abdeckung in allen 16 Bundesländern. Effiziente Routenplanung, zuverlässige Zeitpläne und skalierbare Kapazitäten für Unternehmen jeder Größe.",
    "services.national.features": "Alle 16 Bundesländer|Optimierte Routenplanung|Skalierbare Kapazität|Zuverlässige Zeitpläne",

    "services.fleet.tag": "Fahrzeugflotte",
    "services.fleet.title": "Fuhrpark",
    "services.fleet.desc":
      "Unsere moderne Flotte reicht von 3,5-Tonnen-Transportern für Kurierlieferungen bis zu 40-Tonnen-LKWs für Schwertransporte. Jedes Fahrzeug ist GPS-überwacht und regelmäßig gewartet.",
    "services.fleet.features": "3,5t Transporter|7,5t LKW|12t LKW|40t LKW",

    "services.express.tag": "Zeitkritisch",
    "services.express.title": "Expresslieferung",
    "services.express.desc":
      "Wenn Zeit entscheidend ist, liefert unser Expressdienst. Sameday-Abholung und -Lieferung mit Prioritätsbehandlung und Echtzeit-Tracking während der gesamten Fahrt.",
    "services.express.features": "Sameday-Abholung|Prioritätsbehandlung|Echtzeit-Tracking|Garantierte Zeitpläne",

    "services.temperature.tag": "Temperaturgeführt",
    "services.temperature.title": "Temperaturtransport",
    "services.temperature.desc":
      "Spezialisierter temperaturgeführter Transport für empfindliche Güter. Durchgehende Kühlkettenführung von der Abholung bis zur Lieferung mit kontinuierlicher Überwachung.",
    "services.temperature.features": "Kühlketten-zertifiziert|Kontinuierliche Überwachung|Pharma & Lebensmittel|Multi-Temperaturzonen",

    "services.safety.tag": "Ladungssicherung",
    "services.safety.title": "Transportsicherheit",
    "services.safety.desc":
      "Jede Sendung ist vollversichert und gesichert. GPS-Tracking auf allen Fahrzeugen, professionelle Ladungssicherung und dokumentierte Transportkette vom Ursprung bis zum Ziel.",
    "services.safety.features": "Vollversicherung|GPS-Tracking|Professionelle Sicherung|Transportkette",

    // Stats
    "stats.overline": "In Zahlen",
    "stats.headline": "LEISTUNG DIE",
    "stats.headline.gradient": "ÜBERZEUGT",
    "stats.stat1.value": "13",
    "stats.stat1.suffix": "+",
    "stats.stat1.label": "Jahre Erfahrung",
    "stats.stat1.desc": "Vertrauenswürdiger Transportpartner seit 2012",
    "stats.stat2.value": "60",
    "stats.stat2.suffix": "+",
    "stats.stat2.label": "Mitarbeiter",
    "stats.stat2.desc": "Professionelle Fahrer und Logistikpersonal",
    "stats.stat3.value": "8",
    "stats.stat3.suffix": "",
    "stats.stat3.label": "Partnerunternehmen",
    "stats.stat3.desc": "Starkes Logistiknetzwerk in Deutschland",
    "stats.stat4.value": "10",
    "stats.stat4.suffix": "K+",
    "stats.stat4.label": "Lieferungen pro Jahr",
    "stats.stat4.desc": "Zuverlässiger, pünktlicher Transportservice",

    // Partners
    "partners.overline": "Unser Netzwerk",
    "partners.headline": "VERTRAUENS",
    "partners.headline.stroke": "PARTNER",
    "partners.description":
      "Wir arbeiten Hand in Hand mit führenden Logistikunternehmen, um eine nahtlose Lieferung in ganz Deutschland und darüber hinaus zu gewährleisten.",

    // Contact
    "contact.overline": "Kontakt",
    "contact.headline": "KONTAKTIEREN",
    "contact.headline.gradient": "SIE UNS",
    "contact.description":
      "Bereit, Ihre Fracht zu bewegen? Kontaktieren Sie uns und wir finden die beste Transportlösung für Sie.",
    "contact.warehouse": "Lager",
    "contact.warehouse.address": "Saarstrasse 7, 78554 Aldingen",
    "contact.office": "Büro",
    "contact.office.address": "Bismarckstraße 64, 78647 Trossingen",
    "contact.email.label": "E-Mail",
    "contact.phone.label": "Telefon",
    "contact.form.name": "Ihr Name",
    "contact.form.email": "Ihre E-Mail",
    "contact.form.message": "Ihre Nachricht",
    "contact.form.send": "Nachricht senden",

    // Footer
    "footer.description":
      "Professioneller Kurier- und Frachttransport in ganz Deutschland. Vom Expressversand bis zur Komplettladung — wir bewegen, was zählt.",
    "footer.services.title": "Leistungen",
    "footer.services.local": "Lokaler Transport",
    "footer.services.national": "Nationaler Transport",
    "footer.services.express": "Expresslieferung",
    "footer.services.temperature": "Temperaturtransport",
    "footer.services.fleet": "Fuhrpark",
    "footer.company.title": "Unternehmen",
    "footer.company.about": "Über uns",
    "footer.company.partners": "Partner",
    "footer.company.careers": "Karriere",
    "footer.company.imprint": "Impressum",
    "footer.contact.title": "Kontakt",
    "footer.copyright": "© 2025 Transporte Vele. Alle Rechte vorbehalten.",
    "footer.privacy": "Datenschutz",
    "footer.terms": "AGB",
    "footer.imprint": "Impressum",
  },
} as const;

export type TranslationKey = keyof (typeof translations)["en"];
