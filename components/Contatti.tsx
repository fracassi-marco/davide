"use client";

const socialLinks = [
  {
    name: "Instagram",
    handle: "@davidebresciani",
    url: "https://instagram.com/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
      </svg>
    ),
  },
  {
    name: "Facebook",
    handle: "Davide Bresciani",
    url: "https://facebook.com/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    handle: "Davide Bresciani",
    url: "https://youtube.com/",
    icon: (
      <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
        <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
      </svg>
    ),
  },
];

const PHONE_NUMBER = "+39 333 000 0000"; // placeholder
const WHATSAPP_NUMBER = "39333000000"; // placeholder, no spaces/+

const contactActions = [
  {
    label: "Scrivimi su WhatsApp",
    sublabel: "Rispondo di solito entro poche ore",
    href: `https://wa.me/${WHATSAPP_NUMBER}?text=Ciao%20Davide%2C%20ti%20scrivo%20dal%20tuo%20sito...`,
    bg: "bg-[#25D366] hover:bg-[#1ebe5c]",
    iconBg: "bg-white/20",
    icon: (
      <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
      </svg>
    ),
    textColor: "text-white",
  },
  {
    label: "Chiamami",
    sublabel: PHONE_NUMBER,
    href: `tel:${PHONE_NUMBER.replace(/\s/g, "")}`,
    bg: "bg-[#f5f0e8] hover:bg-white",
    iconBg: "bg-[#2d5016]/10",
    icon: (
      <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
      </svg>
    ),
    textColor: "text-[#1a2e0d]",
    sublabelColor: "text-[#4a4235]",
  },
];

export default function Contatti() {
  return (
    <section id="contatti" className="py-24 md:py-32 bg-[#1a2e0d]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="grid md:grid-cols-2 gap-12 lg:gap-20 items-start">
          {/* Left: info */}
          <div>
            <p
              className="text-[#c8860a] text-xs tracking-[0.3em] uppercase font-medium mb-3"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Parliamoci
            </p>
            <div className="w-16 h-0.5 bg-[#c8860a] mb-6" />
            <h2
              className="text-4xl md:text-5xl font-serif font-semibold text-[#f5f0e8] leading-tight mb-6"
              style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
            >
              Il viaggio
              <br />
              <em className="text-[#e09b10] italic">inizia qui</em>
            </h2>
            <p
              className="text-[#f5f0e8]/65 text-lg leading-relaxed mb-10"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Non è necessario avere le idee chiare. Puoi contattarmi anche solo
              per curiosità, per un dubbio, o per sentire se c&apos;è qualcosa che
              risuona. Rispondo personalmente a ogni messaggio.
            </p>

            {/* Location */}
            <div className="flex items-center gap-4 text-[#f5f0e8]/70 mb-10">
              <div className="w-10 h-10 rounded-full bg-[#2d5016] flex items-center justify-center flex-shrink-0">
                <svg className="w-4 h-4 text-[#c8860a]" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
              </div>
              <span style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}>
                Nord Italia · disponibile online
              </span>
            </div>

            {/* Social */}
            <div>
              <p
                className="text-[#f5f0e8]/45 text-xs tracking-[0.2em] uppercase mb-4"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                Seguimi
              </p>
              <div className="flex gap-3">
                {socialLinks.map((s) => (
                  <a
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    title={s.name}
                    className="w-10 h-10 rounded-full bg-[#2d5016] hover:bg-[#3d6b1f] text-[#f5f0e8]/70 hover:text-[#f5f0e8] flex items-center justify-center transition-all duration-200 hover:scale-110"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Right: contact actions */}
          <div className="flex flex-col gap-5">
            {contactActions.map((action) => (
              <a
                key={action.label}
                href={action.href}
                target={action.label.includes("WhatsApp") ? "_blank" : undefined}
                rel={action.label.includes("WhatsApp") ? "noopener noreferrer" : undefined}
                className={`flex items-center gap-5 ${action.bg} ${action.textColor} rounded-2xl px-7 py-6 shadow-xl transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl group`}
              >
                <div className={`w-14 h-14 rounded-full ${action.iconBg} flex items-center justify-center flex-shrink-0 transition-transform duration-300 group-hover:scale-110`}>
                  {action.icon}
                </div>
                <div>
                  <p
                    className="text-lg font-semibold leading-tight"
                    style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
                  >
                    {action.label}
                  </p>
                  <p
                    className={`text-sm mt-0.5 ${action.sublabelColor ?? "opacity-80"}`}
                    style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
                  >
                    {action.sublabel}
                  </p>
                </div>
                <svg
                  className="w-5 h-5 ml-auto opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition-all duration-300"
                  fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </a>
            ))}

            <p
              className="text-center text-[#f5f0e8]/35 text-xs mt-2"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Preferisci scrivere una email?{" "}
              <a
                href="mailto:davide@davidebresciani.it"
                className="text-[#c8860a] hover:text-[#e09b10] underline underline-offset-2 transition-colors duration-200"
              >
                davide@davidebresciani.it
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
