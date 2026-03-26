"use client";

import Image from "next/image";

const services = [
  {
    id: "bici",
    icon: "🚵",
    title: "Viaggi in Bicicletta",
    subtitle: "Tour trasformativi multi-giorno",
    description:
      "Non semplice turismo in sella: ogni viaggio è progettato come un percorso di crescita. Le salite diventano metafore, le discese rilascio, i paesaggi specchi dell'anima. Pedali, ma vai dentro.",
    features: [
      "Tour da 5 a 21 giorni",
      "Gruppi piccoli (max 8 persone)",
      "Italia, Alpi, Appennini, coste",
      "Supporto logistico completo",
      "Momenti di riflessione quotidiani",
      "Adatto a cicloturisti e principianti",
    ],
    image: "https://images.unsplash.com/photo-1571333250630-f0230c320b6d?w=800&q=80",
    imageAlt: "Ciclista su strada di montagna al tramonto",
    cta: "Scopri i tour",
    accent: "#2d5016",
    badge: "Il più richiesto",
  },
  {
    id: "cerchi",
    icon: "⭕",
    title: "Cerchi di Uomini",
    subtitle: "Maturità maschile e connessione autentica",
    description:
      "Uno spazio sacro dove gli uomini si ritrovano per parlare con onestà, ascoltare senza giudicare, e riscoprire cosa significa essere maturi nel profondo. Non terapia — fratellanza.",
    features: [
      "Incontri mensili o intensivi",
      "Formato residenziale o online",
      "Esplorazione dell'archetipo maschile",
      "Tecniche di espressione e ascolto",
      "Legami duraturi tra partecipanti",
      "Basato su tradizione e contemporaneità",
    ],
    image: "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?w=800&q=80",
    imageAlt: "Gruppo di uomini seduti in cerchio nella natura",
    cta: "Unisciti al cerchio",
    accent: "#1a2e0d",
    badge: null,
  },
  {
    id: "crescita",
    icon: "🌱",
    title: "Percorsi di Crescita",
    subtitle: "Accompagnamento individuale",
    description:
      "Un percorso uno-a-uno per chi sente il bisogno di chiarezza, direzione, o semplicemente di essere ascoltato profondamente. Lavoriamo insieme su chi sei, cosa vuoi, e cosa ti blocca.",
    features: [
      "Sessioni individuali (online o presenza)",
      "Percorsi da 3 a 12 mesi",
      "Metodologia integrativa",
      "Strumenti pratici e di riflessione",
      "Flessibilità negli orari",
      "Prima sessione esplorativa gratuita",
    ],
    image: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&q=80",
    imageAlt: "Persona in meditazione su una vetta montana",
    cta: "Inizia il percorso",
    accent: "#a06808",
    badge: "Prima sessione gratuita",
  },
];

export default function Servizi() {
  return (
    <section id="servizi" className="py-24 md:py-32 bg-[#1a2e0d]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-[#c8860a] text-xs tracking-[0.3em] uppercase font-medium mb-3"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Cosa offro
          </p>
          <div className="section-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl font-serif font-semibold text-[#f5f0e8] leading-tight mb-5"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Tre porte verso
            <br />
            <em className="text-[#e09b10] italic">la stessa destinazione</em>
          </h2>
          <p
            className="text-[#f5f0e8]/65 max-w-xl mx-auto text-lg leading-relaxed"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Percorsi diversi, una sola bussola: la tua autenticità.
            Scegli il modo che risuona di più con il tuo momento.
          </p>
        </div>

        {/* Cards */}
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((service) => (
            <article
              key={service.id}
              className="service-card bg-[#f5f0e8] rounded-2xl overflow-hidden flex flex-col"
            >
              {/* Image */}
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={service.image}
                  alt={service.imageAlt}
                  fill
                  className="object-cover transition-transform duration-500 hover:scale-105"
                  sizes="(max-width: 768px) 100vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1a2e0d]/60 to-transparent" />
                {service.badge && (
                  <div className="absolute top-4 right-4 bg-[#c8860a] text-white text-[10px] tracking-wide uppercase font-semibold px-3 py-1 rounded-full shadow-lg">
                    {service.badge}
                  </div>
                )}
                <div className="absolute bottom-4 left-4">
                  <span className="text-3xl">{service.icon}</span>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1">
                <div className="mb-4">
                  <p
                    className="text-[#c8860a] text-[10px] tracking-[0.2em] uppercase font-medium mb-1"
                    style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    {service.subtitle}
                  </p>
                  <h3
                    className="text-2xl font-serif font-semibold text-[#1a2e0d] leading-snug"
                    style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
                  >
                    {service.title}
                  </h3>
                </div>

                <p
                  className="text-[#4a4235] text-sm leading-relaxed mb-5"
                  style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                >
                  {service.description}
                </p>

                {/* Features */}
                <ul className="space-y-2 mb-6 flex-1">
                  {service.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2 text-sm text-[#4a4235]"
                      style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                    >
                      <span className="text-[#2d5016] mt-0.5 flex-shrink-0">✓</span>
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                {/* CTA */}
                <a
                  href="#contatti"
                  className="block text-center py-3 px-6 rounded-xl font-medium text-sm transition-all duration-300 hover:-translate-y-0.5"
                  style={{
                    backgroundColor: service.accent,
                    color: "#f5f0e8",
                    fontFamily: "var(--font-inter), system-ui, sans-serif",
                    boxShadow: `0 4px 15px ${service.accent}30`,
                  }}
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById("contatti")?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {service.cta} →
                </a>
              </div>
            </article>
          ))}
        </div>

        {/* Bottom note */}
        <p
          className="text-center text-[#f5f0e8]/45 text-sm mt-12"
          style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
        >
          Tutti i percorsi possono essere personalizzati. Contattami per parlarne.
        </p>
      </div>
    </section>
  );
}
