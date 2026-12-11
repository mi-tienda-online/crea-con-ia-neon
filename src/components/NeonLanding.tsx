
import type { ReactNode } from "react";
import heroCurso from "@/assets/hero-curso.webp";
import { AFFILIATE_URL, PRICE_CURRENCY, PRICE_LABEL } from "@/lib/offer";
import tallerDtf from "@/assets/Taller DTF con Banana Punk.png";
import escorpion from "@/assets/Serigrafía DUOSS_ Escorpión Metálico.png";
import disenosMusicales from "@/assets/Taller de sublimación neón con diseños musicales.png";
import octopus from "@/assets/Estudio de impresión octopus DUOSS.png";
import bloodyShark from "@/assets/Taller DTF con diseño Bloody Shark y DUOSS.png";
import highjump from "@/assets/Taller de sublimación y camisetas HIGHJUMP.png";

function CtaButton({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <a
      href={AFFILIATE_URL}
      target="_blank"
      rel="noopener noreferrer sponsored"
      data-cta="compra"
      className={`neon-btn inline-flex items-center justify-center rounded-full font-display font-bold uppercase tracking-[0.12em] text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cyan ${className}`}
    >
      {children}
    </a>
  );
}

function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="inline-flex items-center gap-2 font-display text-[11px] font-bold uppercase tracking-[0.3em] text-cyan">
      <span
        aria-hidden
        className="h-px w-8 bg-cyan shadow-[0_0_8px_var(--cyan)]"
      />
      {children}
    </p>
  );
}

function Logo() {
  return (
    <span className="font-display text-base font-black tracking-[0.08em] sm:text-lg">
      CREA <span className="text-cyan">CON</span>{" "}
      <span className="text-magenta neon-text">IA</span>
    </span>
  );
}

function Divider() {
  return <div aria-hidden className="neon-divider mx-auto max-w-6xl" />;
}
const cards = [
  {
  img: highjump,
  title: "HIGHJUMP: energía urbana",
  text: "Diseños deportivos y urbanos para personalizar prendas.",
  alt: "Camiseta negra con diseño de personaje practicando skateboard",
},
  {
  img: bloodyShark,
  title: "Bloody Shark: creatividad sin límites",
  text: "Diseños impactantes para personalizar prendas mediante DTF y sublimación.",
  alt: "Playera negra con diseño Bloody Shark y DUOSS en un taller de impresión",
},
  {
    img: tallerDtf,
    title: "Diseños para DTF",
    text: "Descubre propuestas visuales para crear productos personalizados.",
    alt: "Diseño de taller DTF con Banana Punk",
  },
  {
    img: escorpion,
    title: "Serigrafía con carácter",
    text: "Explora un diseño metálico de escorpión para impresión.",
    alt: "Diseño de serigrafía DUOSS con escorpión metálico",
  },
  {
    img: disenosMusicales,
    title: "Creatividad musical",
    text: "Inspírate con diseños de temática musical para sublimación.",
    alt: "Diseños musicales para sublimación con estilo neón",
  },
  {
    img: octopus,
    title: "Estudio de impresión",
    text: "Conoce una propuesta gráfica de impresión con temática de pulpo.",
    alt: "Estudio de impresión Octopus DUOSS",
  },
];
const perfiles = [
  {
    t: "Sublimación",
    d: "Personas interesadas en la creación de imágenes relacionadas con la sublimación.",
  },
  {
    t: "DTF",
    d: "Personas interesadas en imágenes para el ámbito de la impresión DTF.",
  },
  {
    t: "Serigrafía",
    d: "Personas interesadas en la creación de imágenes para serigrafía.",
  },
  {
    t: "Diseño gráfico",
    d: "Personas interesadas en la creación de imágenes con inteligencia artificial.",
  },
];

export function NeonLanding() {
  return (
    <div className="scanlines relative min-h-screen overflow-x-clip bg-background font-sans text-foreground antialiased">

      {/* ENCABEZADO */}
      <header className="sticky top-0 z-30 border-b border-violet/25 bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-3">

          <a href="#inicio" aria-label="CREA CON IA, inicio">
            <Logo />
          </a>

          <nav
            className="hidden gap-8 font-display text-[11px] font-semibold uppercase tracking-[0.2em] text-muted-foreground md:flex"
            aria-label="Principal"
          >
            <a href="#presentacion" className="transition-colors hover:text-cyan">
              El curso
            </a>

            <a href="#para-quien" className="transition-colors hover:text-cyan">
              Para quién es
            </a>

            <a href="#actualizacion" className="transition-colors hover:text-cyan">
              Por qué actualizarte
            </a>

            <a href="#oferta" className="transition-colors hover:text-cyan">
              Precio
            </a>
          </nav>

          <CtaButton className="px-4 py-2 text-[11px]">
            Accede al curso
          </CtaButton>

        </div>
      </header>

      <main className="relative">

        {/* HERO */}
        <section id="inicio" className="relative">

          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[820px] -translate-x-1/2 rounded-full bg-violet/30 blur-[120px]"
          />

          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 pb-20 pt-16 md:grid-cols-[1.1fr_1fr] md:pt-24">

            <div className="reveal">

              <Eyebrow>
                Sublimación · DTF · Serigrafía
              </Eyebrow>

              <h1 className="mt-6 font-display text-4xl font-black uppercase leading-[1.02] sm:text-5xl lg:text-[4.2rem]">
                Tu creatividad lista para{" "}
                <span className="text-gradient-neon">
                  tomar forma
                </span>
              </h1>

              <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
                Convierte tus ideas en imágenes con personalidad.
                Explora cómo aplicar inteligencia artificial al
                diseño gráfico y descubre posibilidades creativas
                para sublimación, DTF y serigrafía.
              </p>

              <CtaButton className="mt-10 px-9 py-4 text-sm">
                Accede al curso
              </CtaButton>

            </div>

            <div className="reveal relative [animation-delay:150ms]">

              <div
                aria-hidden
                className="absolute -inset-4 rounded-3xl bg-linear-to-br from-magenta/40 via-violet/30 to-cyan/30 blur-2xl"
              />

              <div className="neon-frame relative overflow-hidden rounded-2xl">

                <img
                  src={heroCurso}
                  alt="Portada oficial del curso Creación de imágenes para Sublimación, DTF y Serigrafía con Inteligencia Artificial"
                  width={300}
                  height={300}
                  fetchPriority="high"
                  className="aspect-square w-full bg-[#080411] object-contain p-2"
                />

                <div
                  aria-hidden
                  className="absolute inset-0 bg-linear-to-t from-background/60 to-transparent"
                />

                <span className="absolute bottom-4 left-4 rounded-full border border-cyan/50 bg-background/70 px-3 py-1 font-display text-[10px] font-bold uppercase tracking-[0.25em] text-cyan backdrop-blur">
                  IA + Diseño gráfico
                </span>

              </div>
            </div>

          </div>
        </section>

        <Divider />

        {/* PRESENTACIÓN */}
        <section id="presentacion" className="relative">

          <div className="mx-auto grid max-w-6xl gap-10 px-5 py-24 md:grid-cols-[1fr_1.2fr]">

            <div className="reveal">

              <Eyebrow>
                Presentación
              </Eyebrow>

              <h2 className="mt-5 font-display text-3xl font-black uppercase leading-tight sm:text-4xl">
                De la idea al diseño.{" "}
                <span className="text-magenta neon-text">
                  Lleva tu creatividad a la impresión.
                </span>
              </h2>

            </div>

            <div className="reveal neon-card space-y-4 rounded-2xl p-7 text-base leading-relaxed text-muted-foreground [animation-delay:120ms]">

              <p>
                En este curso aprenderás a generar imágenes con
                Inteligencia Artificial y descubrirás nuevas
                posibilidades para desarrollar tus propias ideas
                de diseño.
              </p>

              <p>
                La IA está transformando la manera de crear.
                Mantenerte actualizado y conocer estas nuevas
                herramientas puede ayudarte a estar a la vanguardia
                y ofrecer nuevas propuestas en tu negocio de
                sublimación, DTF o serigrafía.
              </p>

              <p>
                <strong className="text-foreground">
                  No te quedes atrás.
                </strong>{" "}
                Aprovecha esta nueva era, amplía tu creatividad
                y descubre cómo incorporar la Inteligencia
                Artificial a tu mundo de la impresión.
              </p>

              <p>
                ¡Es momento de actualizarte y explorar nuevas posibilidades!
              </p>

            </div>
          </div>
        </section>

        <Divider />

        {/* GALERÍA */}
        <section className="mx-auto max-w-6xl px-5 py-24">

          <Eyebrow>
            Posibilidades creativas
          </Eyebrow>

          <h2 className="mt-5 max-w-xl font-display text-3xl font-black uppercase sm:text-4xl">
            Imagina lo que puedes crear{" "}
            <span className="text-gradient-neon">
              con tus ideas
            </span>
          </h2>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">

            {cards.map((c, i) => (
              <article
                key={c.title}
                className="reveal neon-card group overflow-hidden rounded-2xl"
                style={{ animationDelay: `${i * 100}ms` }}
              >

                <div className="overflow-hidden">

                  <img
                    src={c.img}
                    alt={c.alt}
                    loading="lazy"
                    width={2048}
                    height={1400}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                </div>

                <div className="border-t border-violet/30 p-6">

                  <h3 className="font-display text-base font-bold uppercase tracking-wide">
                    {c.title}
                  </h3>

                  <p className="mt-2 text-sm text-muted-foreground">
                    {c.text}
                  </p>

                </div>
              </article>
            ))}

          </div>

          <p className="mt-4 text-xs text-muted-foreground">
            Ejemplos visuales para inspirar tus propios proyectos creativos.
          </p>

        </section>

        <Divider />

        {/* PARA QUIÉN ES */}
        <section id="para-quien" className="relative">

          <div
            aria-hidden
            className="pointer-events-none absolute right-0 top-1/3 h-80 w-80 rounded-full bg-magenta/15 blur-[100px]"
          />

          <div className="relative mx-auto max-w-6xl px-5 py-24">

            <Eyebrow>
              Para quién es
            </Eyebrow>

            <h2 className="mt-5 max-w-2xl font-display text-3xl font-black uppercase sm:text-4xl">
              Para quienes quieren dar más fuerza a sus ideas creativas
            </h2>

            <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {perfiles.map((p, i) => (
                <div
                  key={p.t}
                  className="reveal neon-card rounded-2xl p-6"
                  style={{ animationDelay: `${i * 80}ms` }}
                >

                  <span
                    aria-hidden
                    className="block h-1 w-10 rounded-full bg-cyan shadow-[0_0_10px_var(--cyan)]"
                  />

                  <h3 className="mt-5 font-display text-lg font-bold uppercase text-magenta">
                    {p.t}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                    {p.d}
                  </p>

                </div>
              ))}

            </div>
          </div>
        </section>

        <Divider />

        {/* ACTUALIZACIÓN Y OPORTUNIDAD CREATIVA */}
        <section
          id="actualizacion"
          className="relative mx-auto max-w-6xl px-5 py-24"
        >

          <div
            aria-hidden
            className="pointer-events-none absolute left-1/4 top-1/3 h-72 w-72 rounded-full bg-violet/15 blur-[100px]"
          />

          <div className="relative grid gap-10 md:grid-cols-[0.9fr_1.1fr] md:items-start">

            <div className="reveal">

              <Eyebrow>
                Actualízate con inteligencia artificial
              </Eyebrow>

              <h2 className="mt-5 font-display text-3xl font-black uppercase leading-tight sm:text-4xl">
                No te quedes fuera de{" "}
                <span className="text-gradient-neon">
                  la nueva era creativa
                </span>
              </h2>

            </div>

            <div className="reveal neon-card space-y-5 rounded-2xl p-7 text-base leading-relaxed text-muted-foreground [animation-delay:120ms]">

              <p>
                En los negocios de sublimación, DTF y serigrafía,
                mantenerse al día con las nuevas herramientas
                creativas puede marcar una diferencia.
                La Inteligencia Artificial abre nuevas posibilidades
                para explorar ideas, desarrollar conceptos propios
                y presentar propuestas visuales.
              </p>

              <p className="font-display font-bold uppercase tracking-wide text-cyan">
                Actualiza tu creatividad. Explora lo que la IA
                puede aportar a tus diseños.
              </p>

            </div>

          </div>
        </section>

        {/* OFERTA */}
        <section id="oferta" className="px-5 pb-24 pt-4">

          <div className="neon-frame relative mx-auto max-w-4xl overflow-hidden rounded-3xl bg-background px-6 py-16 text-center">

            <div
              aria-hidden
              className="absolute -top-32 left-1/2 h-72 w-[30rem] -translate-x-1/2 rounded-full bg-magenta/25 blur-[90px]"
            />

            <div className="relative">

              <Eyebrow>
                Oferta especial
              </Eyebrow>

              <h2 className="mt-5 font-display text-3xl font-black uppercase sm:text-5xl">
                Tus ideas merecen convertirse en diseños extraordinarios
              </h2>

              <p
                data-testid="precio"
                className="neon-text mt-10 font-display text-6xl font-black text-magenta sm:text-8xl"
              >
                {PRICE_LABEL}
              </p>

              <p className="mt-3 font-display text-sm font-bold tracking-[0.3em] text-cyan">
                {PRICE_CURRENCY} · PAGO ÚNICO
              </p>

              <CtaButton className="mt-10 px-10 py-5 text-sm">
                Quiero acceder al curso
              </CtaButton>

              <p className="mt-6 text-xs text-muted-foreground">
                Precio de referencia. Confirma el precio y las
                condiciones vigentes en Hotmart.
              </p>

            </div>
          </div>
        </section>

      </main>

      {/* PIE DE PÁGINA */}
      <footer className="relative border-t border-violet/25">

        <div className="mx-auto max-w-6xl space-y-4 px-5 py-10 text-sm">

          <Logo />

          <p className="max-w-2xl text-muted-foreground">
            Este sitio participa en un programa de afiliados.
            Podemos recibir una comisión por las compras realizadas
            mediante nuestro enlace, sin costo adicional para el comprador.
          </p>

          <p className="text-xs text-muted-foreground/70">
            © {new Date().getFullYear()} CREA CON IA
          </p>

        </div>
      </footer>

    </div>
  );
}
