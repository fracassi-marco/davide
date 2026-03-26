"use client";

export default function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1501854140801-50d01698950b?w=1920&q=80')",
        }}
        role="img"
        aria-label="Paesaggio naturale con montagne e foresta"
      />

      {/* Gradient overlay */}
      <div className="hero-gradient absolute inset-0" />

      {/* Subtle texture overlay */}
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            "url(\"data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.4'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E\")",
        }}
      />

      {/* Content */}
      <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 text-center">
        {/* Eyebrow */}
        <div className="animate-fade-in mb-6 inline-flex items-center gap-3">
          <div className="h-px w-10 bg-[#c8860a]" />
          <span
            className="text-[#c8860a] text-xs tracking-[0.3em] uppercase font-medium"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Guida · Facilitatore · Esploratore
          </span>
          <div className="h-px w-10 bg-[#c8860a]" />
        </div>

        {/* Main headline */}
        <h1
          className="animate-fade-in-up text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-serif font-semibold text-[#f5f0e8] leading-tight mb-6"
          style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
        >
          Ogni viaggio{" "}
          <em className="text-[#e09b10] not-italic">inizia</em>
          <br />
          da dentro
        </h1>

        {/* Subheadline */}
        <p
          className="animate-fade-in-up animation-delay-200 text-lg sm:text-xl md:text-2xl text-[#f5f0e8]/80 max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
        >
          Accompagno uomini e donne in viaggi trasformativi in bicicletta,
          cerchi di uomini e percorsi di crescita personale. La strada è il maestro.
        </p>

        {/* CTA Buttons */}
        <div className="animate-fade-in-up animation-delay-400 flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button
            onClick={() => scrollTo("servizi")}
            className="px-8 py-4 bg-[#c8860a] hover:bg-[#e09b10] text-white font-semibold rounded-full text-base transition-all duration-300 hover:shadow-xl hover:shadow-[#c8860a]/40 hover:-translate-y-0.5 cursor-pointer min-w-[200px]"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Scopri i Servizi
          </button>
          <button
            onClick={() => scrollTo("chi-sono")}
            className="px-8 py-4 border-2 border-[#f5f0e8]/50 hover:border-[#f5f0e8] text-[#f5f0e8] font-medium rounded-full text-base transition-all duration-300 hover:bg-[#f5f0e8]/10 cursor-pointer min-w-[200px]"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Chi sono
          </button>
        </div>

        {/* Scroll indicator */}
        <div className="animate-fade-in animation-delay-600 absolute bottom-10 left-1/2 -translate-x-1/2">
          <button
            onClick={() => scrollTo("chi-sono")}
            className="flex flex-col items-center gap-2 text-[#f5f0e8]/50 hover:text-[#f5f0e8]/80 transition-colors duration-300 cursor-pointer"
            aria-label="Scorri verso il basso"
          >
            <span
              className="text-[10px] tracking-[0.2em] uppercase"
              style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
            >
              Scorri
            </span>
            <div className="w-5 h-8 rounded-full border border-[#f5f0e8]/30 flex items-start justify-center pt-1.5">
              <div className="w-0.5 h-2.5 bg-[#f5f0e8]/60 rounded-full animate-bounce" />
            </div>
          </button>
        </div>
      </div>
    </section>
  );
}
