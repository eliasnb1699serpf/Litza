import { MapPin } from "lucide-react";
import { useGetBusinessInfo } from "../hooks/useQueries";

const HERO_IMAGE = "/assets/generated/hero-firma.dim_1200x900.jpg";

export default function Hero() {
  const { data: info } = useGetBusinessInfo();

  return (
    <section
      id="top"
      className="container grid items-center gap-12 py-16 md:grid-cols-2 md:py-24"
    >
      <div>
        <p className="mb-4 inline-block rounded-full bg-secondary px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-secondary-foreground">
          {info?.tagline ?? "Despacho jurídico mexicano"}
        </p>
        <h1 className="font-display text-5xl font-medium leading-tight tracking-tight text-foreground md:text-6xl">
          Estrategia legal y económica para decisiones que importan.
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-muted-foreground">
          En Litza combinamos arbitraje, derecho y economía con análisis de
          datos empresariales para resolver los problemas internos de tu
          organización con rigor y discreción. Agende una consulta y
          construyamos juntos la mejor defensa de sus intereses.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <a
            href="#visit"
            data-ocid="hero.primary_button"
            className="rounded-full bg-primary px-7 py-3.5 font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Agendar Consulta
          </a>
          <a
            href="#services"
            data-ocid="hero.secondary_button"
            className="rounded-full border border-border px-7 py-3.5 font-semibold text-foreground transition-colors hover:bg-secondary"
          >
            Conoce nuestros servicios
          </a>
        </div>
        {info && (
          <p className="mt-8 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 text-primary" />
            {info.address}
          </p>
        )}
      </div>
      <div className="relative">
        <img
          src={HERO_IMAGE}
          alt="Fachada del despacho jurídico Litza, un estudio de abogados mexicano"
          className="aspect-[4/3] w-full rounded-3xl object-cover shadow-lift"
        />
        <div className="absolute -bottom-5 left-6 rounded-2xl bg-primary px-5 py-3 text-sm font-medium text-primary-foreground shadow-lift">
          Arbitraje · Derecho · Economía
        </div>
      </div>
    </section>
  );
}
