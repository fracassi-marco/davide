const testimonials = [
  {
    id: 1,
    name: "Marco R.",
    location: "Milano",
    service: "Viaggio in Bicicletta — Tour Appennini 2024",
    avatar: "https://i.pravatar.cc/100?img=12",
    rating: 5,
    quote:
      "Sono partito pensando di fare una bella vacanza in bici. Sono tornato con un'altra visione della mia vita. Davide non è una guida turistica — è qualcuno che ti aiuta a incontrare te stesso mentre pedali. Non mi aspettavo che una salita potesse farmi piangere e ridere allo stesso tempo.",
    highlight: "cambiamento inaspettato",
  },
  {
    id: 2,
    name: "Alessandro T.",
    location: "Roma",
    service: "Cerchio di Uomini — Programma Autunnale",
    avatar: "https://i.pravatar.cc/100?img=33",
    rating: 5,
    quote:
      "Ho trent'anni e non avevo mai avuto uno spazio dove poter parlare come uomo tra uomini, senza maschere, senza competizione. Il cerchio di Davide mi ha restituito qualcosa che non sapevo di aver perso: la capacità di essere vulnerabile senza vergogna. È stata una delle esperienze più intense della mia vita.",
    highlight: "vulnerabilità e forza",
  },
  {
    id: 3,
    name: "Luca M.",
    location: "Bologna",
    service: "Percorso di Crescita Individuale — 6 mesi",
    avatar: "https://i.pravatar.cc/100?img=54",
    rating: 5,
    quote:
      "Dopo un periodo difficile, non sapevo più chi fossi. Ho iniziato il percorso con Davide con molte resistenze. Sei mesi dopo ho lasciato un lavoro che mi stava uccidendo, ho ricominciato a scrivere, e soprattutto ho ricominciato ad ascoltarmi. Davide non mi ha detto cosa fare — mi ha aiutato a sentire cosa sapevo già.",
    highlight: "ritrovare se stessi",
  },
];

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: count }).map((_, i) => (
        <svg
          key={i}
          className="w-4 h-4 text-[#c8860a] fill-current"
          viewBox="0 0 24 24"
        >
          <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
        </svg>
      ))}
    </div>
  );
}

export default function Testimonianze() {
  return (
    <section id="testimonianze" className="py-24 md:py-32 bg-[#f5f0e8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <p
            className="text-[#c8860a] text-xs tracking-[0.3em] uppercase font-medium mb-3"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Chi ha già camminato con me
          </p>
          <div className="section-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl font-serif font-semibold text-[#1a2e0d] leading-tight"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            Voci dal cammino
          </h2>
        </div>

        {/* Testimonials grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((t) => (
            <article
              key={t.id}
              className="bg-white rounded-2xl p-7 shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col relative overflow-hidden"
            >
              {/* Quote mark */}
              <div
                className="absolute top-5 right-6 text-7xl leading-none text-[#2d5016]/8 font-serif pointer-events-none select-none"
                aria-hidden="true"
                style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
              >
                &ldquo;
              </div>

              {/* Stars */}
              <div className="mb-4">
                <StarRating count={t.rating} />
              </div>

              {/* Highlight badge */}
              <span
                className="inline-block self-start mb-4 text-[10px] tracking-[0.15em] uppercase font-medium px-3 py-1 rounded-full bg-[#2d5016]/10 text-[#2d5016]"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                {t.highlight}
              </span>

              {/* Quote */}
              <blockquote
                className="text-[#4a4235] leading-relaxed text-sm flex-1 mb-6 italic relative z-10"
                style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
              >
                &ldquo;{t.quote}&rdquo;
              </blockquote>

              {/* Divider */}
              <div className="h-px bg-[#ede5d5] mb-5" />

              {/* Author */}
              <div className="flex items-center gap-3">
                <div className="w-11 h-11 rounded-full overflow-hidden bg-[#2d5016]/20 flex-shrink-0 ring-2 ring-[#2d5016]/10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={t.avatar}
                    alt={`Foto di ${t.name}`}
                    className="w-full h-full object-cover"
                    width={44}
                    height={44}
                  />
                </div>
                <div>
                  <p
                    className="font-semibold text-[#1a2e0d] text-sm"
                    style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
                  >
                    {t.name}
                  </p>
                  <p
                    className="text-[#7a7060] text-xs"
                    style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    {t.location}
                  </p>
                </div>
                <div className="ml-auto">
                  <p
                    className="text-[10px] text-[#c8860a] text-right leading-snug max-w-[100px]"
                    style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    {t.service}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Trust indicators */}
        <div className="mt-14 grid grid-cols-2 md:grid-cols-4 gap-6">
          {[
            { number: "150+", label: "Persone accompagnate" },
            { number: "12.000+", label: "km pedalati insieme" },
            { number: "40+", label: "Cerchi facilitati" },
            { number: "98%", label: "Ci tornano o ci mandano amici" },
          ].map((stat) => (
            <div key={stat.label} className="text-center">
              <p
                className="text-3xl md:text-4xl font-serif font-semibold text-[#2d5016] mb-1"
                style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
              >
                {stat.number}
              </p>
              <p
                className="text-[#7a7060] text-sm"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
