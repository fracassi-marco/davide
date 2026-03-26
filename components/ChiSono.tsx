import Image from "next/image";

export default function ChiSono() {
  return (
    <section id="chi-sono" className="py-24 md:py-32 bg-[#f5f0e8]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-center">
          {/* Image column */}
          <div className="relative">
            <div className="relative aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl">
              <Image
                src="https://images.unsplash.com/photo-1544191696-102dbdaeeaa0?w=800&q=80"
                alt="Davide Bresciani in bicicletta nella natura"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
              />
              {/* Decorative frame */}
              <div className="absolute inset-0 ring-1 ring-inset ring-[#2d5016]/10 rounded-2xl" />
            </div>
            {/* Decorative element */}
            <div
              className="absolute -bottom-6 -right-6 w-48 h-48 rounded-2xl border-2 border-[#c8860a]/30 -z-10"
              aria-hidden="true"
            />
            <div
              className="absolute -top-6 -left-6 w-32 h-32 rounded-xl bg-[#2d5016]/5 -z-10"
              aria-hidden="true"
            />
            {/* Floating badge */}
            <div className="absolute -bottom-3 left-8 bg-[#1a2e0d] text-[#f5f0e8] px-5 py-3 rounded-xl shadow-xl">
              <p
                className="text-[10px] tracking-[0.2em] uppercase text-[#c8860a] mb-0.5"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                Dal 2015
              </p>
              <p
                className="font-serif text-sm font-semibold"
                style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
              >
                In cammino con le persone
              </p>
            </div>
          </div>

          {/* Text column */}
          <div>
            <div className="mb-8">
              <p
                className="text-[#c8860a] text-xs tracking-[0.3em] uppercase font-medium mb-3"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                Chi sono
              </p>
              <div className="section-divider !mx-0 mb-6" />
              <h2
                className="text-4xl md:text-5xl font-serif font-semibold text-[#1a2e0d] leading-tight mb-6"
                style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
              >
                La strada come
                <br />
                <em className="text-[#2d5016] italic">strumento di vita</em>
              </h2>
            </div>

            <div
              className="space-y-5 text-[#4a4235] leading-relaxed"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              <p className="text-lg">
                Mi chiamo Davide. Sono una guida, un facilitatore e — prima di
                tutto — un uomo in cammino. Ho scoperto che pedalare per
                settimane lungo strade sconosciute insegna qualcosa che i libri
                non possono dare: la capacità di stare con sé stessi.
              </p>
              <p>
                Nel 2015 ho lasciato un lavoro sicuro per partire con la mia
                bicicletta. Da allora ho attraversato l&apos;Europa da nord a sud,
                accompagnato centinaia di persone in percorsi trasformativi, e
                ho imparato che il vero viaggio non è mai geografico.
              </p>
              <p>
                Lavoro con la bicicletta come strumento di consapevolezza, con i
                cerchi di uomini come spazio di crescita collettiva, e con il
                coaching individuale come specchio interiore. Il filo che lega
                tutto è la convinzione profonda che{" "}
                <strong className="text-[#1a2e0d] font-semibold">
                  ogni essere umano porta dentro di sé la bussola per orientarsi.
                </strong>
              </p>
              <p>
                Il mio ruolo non è guidarti — è camminare al tuo fianco finché
                impari a farlo da solo.
              </p>
            </div>

            {/* Values */}
            <div className="mt-8 grid grid-cols-3 gap-4">
              {[
                { icon: "🌿", label: "Natura", desc: "Ogni territorio è un maestro" },
                { icon: "🔥", label: "Autenticità", desc: "Nessuna maschera, solo verità" },
                { icon: "🧭", label: "Presenza", desc: "Qui e ora, sempre" },
              ].map((val) => (
                <div
                  key={val.label}
                  className="text-center p-4 rounded-xl bg-[#1a2e0d]/5 hover:bg-[#1a2e0d]/10 transition-colors duration-300"
                >
                  <span className="text-2xl mb-2 block">{val.icon}</span>
                  <p
                    className="font-semibold text-[#1a2e0d] text-sm mb-1"
                    style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
                  >
                    {val.label}
                  </p>
                  <p
                    className="text-[#7a7060] text-xs leading-snug"
                    style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    {val.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
