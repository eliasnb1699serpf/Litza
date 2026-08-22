import { Quote } from "lucide-react";
import { useGetTestimonials } from "../hooks/useQueries";

export default function Testimonials() {
  const { data: testimonials = [] } = useGetTestimonials();

  return (
    <section id="testimonials" className="bg-background py-16 md:py-24">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Testimonios
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl">
            Lo que dicen nuestros clientes
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            La confianza se construye asunto por asunto. Estas son las palabras
            de quienes han confiado en Litza para resolver sus conflictos y
            tomar decisiones con certeza.
          </p>
        </div>

        {testimonials.length === 0 ? (
          <div
            data-ocid="testimonials.empty_state"
            className="rounded-2xl border border-border bg-card p-10 text-center"
          >
            <p className="font-display text-xl text-foreground">
              Testimonios de nuestros clientes
            </p>
            <p className="mt-2 text-muted-foreground">
              Pronto compartiremos las experiencias de quienes han confiado en
              nuestro despacho.
            </p>
          </div>
        ) : (
          <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial, index) => (
              <li
                key={testimonial.id.toString()}
                data-ocid={`testimonials.card.${index + 1}`}
                className="group flex flex-col rounded-2xl border border-border bg-card p-6 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lift focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
              >
                <Quote
                  className="h-7 w-7 text-primary transition-transform duration-300 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
                <blockquote className="mt-4 flex-1 leading-relaxed text-foreground">
                  {testimonial.quote}
                </blockquote>
                <p className="mt-5 border-t border-border pt-4 text-sm font-semibold text-primary">
                  {testimonial.author}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
