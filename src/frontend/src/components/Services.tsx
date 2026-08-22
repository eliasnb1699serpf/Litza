import { Clock } from "lucide-react";
import { useGetServices } from "../hooks/useQueries";

export default function Services() {
  const { data: services = [] } = useGetServices();

  return (
    <section
      id="services"
      className="bg-background py-16 md:py-24"
      data-ocid="services.section"
    >
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Servicios y honorarios
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl">
            Asesoría jurídica y económica a la medida
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            En Litza ofrecemos servicios de arbitraje, derecho, economía y
            análisis de datos empresariales. Cada encargo comienza con un
            diagnóstico claro, para que siempre sepas qué recibes y cuánto
            cuesta.
          </p>
        </div>

        <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((service, index) => (
            <li
              key={service.id.toString()}
              data-ocid={`services.item.${index}`}
              className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
            >
              <h3 className="font-display text-xl font-medium text-foreground transition-colors duration-300 group-hover:text-primary">
                {service.name}
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-muted-foreground">
                {service.description}
              </p>
              <div className="mt-5 flex items-center justify-between border-t border-border pt-4">
                <span className="flex items-center gap-1.5 text-sm text-muted-foreground">
                  <Clock className="h-4 w-4 text-primary" aria-hidden="true" />
                  {service.duration}
                </span>
                <span className="font-display text-lg font-semibold text-primary">
                  {service.price}
                </span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
