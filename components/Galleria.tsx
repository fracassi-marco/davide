import Image from "next/image";

const galleryImages = [
  {
    src: "https://images.unsplash.com/photo-1476900966873-ab290e38e3f7?w=800&q=80",
    alt: "Biciclette al tramonto su una strada di campagna toscana",
    span: "col-span-2 row-span-2",
    size: "large",
  },
  {
    src: "https://images.unsplash.com/photo-1533240332313-0db49b459ad6?w=600&q=80",
    alt: "Gruppo in cerchio al tramonto in montagna",
    span: "",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=600&q=80",
    alt: "Veduta panoramica delle Alpi durante un'escursione",
    span: "",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&q=80",
    alt: "Ciclista su sentiero di ghiaia tra campi verdi",
    span: "",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1518155317743-a8ff43ea6a5f?w=600&q=80",
    alt: "Riflessione in natura, uomo seduto vicino a un lago",
    span: "",
    size: "small",
  },
  {
    src: "https://images.unsplash.com/photo-1601024445121-e294e4ee0b0d?w=800&q=80",
    alt: "Bivacco in tenda durante un tour ciclistico nelle Dolomiti",
    span: "col-span-2",
    size: "wide",
  },
];

export default function Galleria() {
  return (
    <section id="galleria" className="py-24 md:py-32 bg-[#ede5d5]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        {/* Header */}
        <div className="text-center mb-14">
          <p
            className="text-[#c8860a] text-xs tracking-[0.3em] uppercase font-medium mb-3"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Momenti dal percorso
          </p>
          <div className="section-divider mb-6" />
          <h2
            className="text-4xl md:text-5xl font-serif font-semibold text-[#1a2e0d] leading-tight mb-5"
            style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
          >
            La vita in cammino
          </h2>
          <p
            className="text-[#7a7060] max-w-lg mx-auto text-lg"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            Immagini di strada, natura, e connessione umana. Ogni foto racconta
            un pezzo di storia.
          </p>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 mb-10">
          {galleryImages.map((img, i) => (
            <div
              key={i}
              className={`gallery-item rounded-xl overflow-hidden bg-[#2d5016]/10 ${
                img.size === "large"
                  ? "col-span-2 row-span-2 aspect-square"
                  : img.size === "wide"
                  ? "col-span-2 aspect-video"
                  : "aspect-square"
              }`}
            >
              <div className="relative w-full h-full min-h-[160px]">
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 25vw"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Video Placeholder */}
        <div className="relative rounded-2xl overflow-hidden bg-[#1a2e0d] aspect-video max-w-3xl mx-auto shadow-2xl">
          {/* Background */}
          <div className="absolute inset-0">
            <Image
              src="https://images.unsplash.com/photo-1682686581854-5e71f58e7491?w=1200&q=80"
              alt="Anteprima video - viaggio in bicicletta"
              fill
              className="object-cover opacity-60"
              sizes="(max-width: 768px) 100vw, 800px"
            />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-[#1a2e0d]/70 via-transparent to-transparent" />

          {/* Play button */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4">
            <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-[#c8860a]/90 backdrop-blur-sm flex items-center justify-center shadow-xl hover:bg-[#e09b10] transition-colors duration-300 cursor-pointer group">
              <svg
                className="w-6 h-6 md:w-8 md:h-8 text-white ml-1 group-hover:scale-110 transition-transform duration-300"
                fill="currentColor"
                viewBox="0 0 24 24"
              >
                <path d="M8 5v14l11-7z" />
              </svg>
            </div>
            <div className="text-center px-4">
              <p
                className="text-[#f5f0e8] font-serif text-lg md:text-xl font-semibold mb-1"
                style={{ fontFamily: "var(--font-lora), Georgia, serif" }}
              >
                Il Viaggio — Un Film Breve
              </p>
              <p
                className="text-[#f5f0e8]/60 text-sm"
                style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
              >
                3 min · storie di strada e trasformazione
              </p>
            </div>
          </div>

          {/* Duration badge */}
          <div
            className="absolute bottom-4 right-4 bg-[#1a2e0d]/80 text-[#f5f0e8] text-xs px-3 py-1 rounded-lg"
            style={{ fontFamily: "var(--font-inter), system-ui, sans-serif" }}
          >
            3:24
          </div>
        </div>
      </div>
    </section>
  );
}
