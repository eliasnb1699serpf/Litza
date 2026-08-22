import { useGetBusinessInfo } from "../hooks/useQueries";

const NAV_LINKS = [
  { href: "#services", label: "Áreas de Práctica" },
  { href: "#gallery", label: "Galería" },
  { href: "#team", label: "Nuestro Equipo" },
  { href: "#visit", label: "Contacto" },
];

export default function Header() {
  const { data: info } = useGetBusinessInfo();

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur">
      <div className="container flex h-16 items-center justify-between">
        <a
          href="#top"
          className="flex items-center gap-3"
          data-ocid="header.brand"
        >
          <img
            src="/assets/generated/lobo-litza-logo.dim_400x400.png"
            alt="Logo de Litza: lobo mexicano minimalista en terracota con el nombre del despacho"
            className="h-9 w-9 object-contain"
          />
          <span className="font-display text-xl font-semibold tracking-tight text-foreground">
            {info?.name ?? "Litza"}
          </span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-foreground"
            >
              {link.label}
            </a>
          ))}
        </nav>
        <a
          href="#visit"
          data-ocid="header.book_button"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90"
        >
          Agendar Consulta
        </a>
      </div>
    </header>
  );
}
