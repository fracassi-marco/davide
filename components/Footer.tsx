"use client";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0f1a07] py-12 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-10 pb-10 border-b border-[#2d5016]/30">
          {/* Brand */}
          <div>
            <p
              className="font-serif text-xl font-semibold text-[#f5f0e8] mb-1"
              style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
            >
              Davide Bresciani
            </p>
            <p
              className="text-[10px] tracking-[0.2em] text-[#c8860a] uppercase mb-4"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Guida · Facilitatore
            </p>
            <p
              className="text-[#f5f0e8]/45 text-sm leading-relaxed max-w-xs"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Accompagno uomini e donne in viaggi trasformativi attraverso la
              natura, il movimento e l&apos;ascolto interiore.
            </p>
          </div>

          {/* Quick links */}
          <div>
            <p
              className="text-[#f5f0e8]/30 text-[10px] tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Naviga
            </p>
            <nav className="space-y-2">
              {[
                ["Chi Sono", "#chi-sono"],
                ["Servizi", "#servizi"],
                ["Galleria", "#galleria"],
                ["Testimonianze", "#testimonianze"],
                ["Contatti", "#contatti"],
              ].map(([label, href]) => (
                <a
                  key={href}
                  href={href}
                  className="block text-[#f5f0e8]/55 hover:text-[#f5f0e8] text-sm transition-colors duration-200"
                  style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  onClick={(e) => {
                    e.preventDefault();
                    document
                      .getElementById(href.replace("#", ""))
                      ?.scrollIntoView({ behavior: "smooth" });
                  }}
                >
                  {label}
                </a>
              ))}
            </nav>
          </div>

          {/* Philosophy quote */}
          <div>
            <p
              className="text-[#f5f0e8]/30 text-[10px] tracking-[0.2em] uppercase mb-4"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Una parola per la strada
            </p>
            <blockquote
              className="text-[#f5f0e8]/60 text-sm italic leading-relaxed border-l-2 border-[#c8860a]/50 pl-4"
              style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
            >
              &ldquo;Non si parte per trovare qualcosa. Si parte per diventare
              qualcuno.&rdquo;
            </blockquote>
            <p
              className="text-[#c8860a]/70 text-xs mt-3 pl-4"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              — Davide Bresciani
            </p>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
          <p
            className="text-[#f5f0e8]/30 text-xs"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            © {currentYear} Davide Bresciani. Tutti i diritti riservati.
          </p>
          <div className="flex gap-4">
            {["Privacy Policy", "Cookie Policy"].map((item) => (
              <a
                key={item}
                href="#"
                className="text-[#f5f0e8]/30 hover:text-[#f5f0e8]/60 text-xs transition-colors duration-200"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
