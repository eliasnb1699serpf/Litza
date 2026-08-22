import { useGetGallery } from "../hooks/useQueries";

export default function Gallery() {
  const { data: gallery = [] } = useGetGallery();

  return (
    <section id="gallery" className="bg-background py-16 md:py-24">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-primary">
            Galería
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl">
            Nuestro despacho
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Un vistazo a los espacios donde Litza recibe a sus clientes, analiza
            datos y prepara cada estrategia jurídica y económica.
          </p>
        </div>

        {gallery.length === 0 ? (
          <div
            data-ocid="gallery.empty_state"
            className="rounded-2xl border border-border bg-card p-10 text-center"
          >
            <p className="font-display text-xl text-foreground">
              Imágenes del despacho
            </p>
            <p className="mt-2 text-muted-foreground">
              La galería de nuestras instalaciones estará disponible muy pronto.
            </p>
          </div>
        ) : (
          <ul className="grid grid-cols-2 gap-4 md:grid-cols-3">
            {gallery.map((image, index) => (
              <li
                key={image.id.toString()}
                data-ocid={`gallery.item.${index + 1}`}
                className="group relative overflow-hidden rounded-2xl border border-border shadow-subtle focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
              >
                <img
                  src={image.url}
                  alt={image.caption}
                  loading="lazy"
                  className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-foreground/80 to-transparent px-4 pb-3 pt-10 text-sm font-medium text-primary-foreground transition-opacity duration-300 group-hover:opacity-100 md:opacity-90">
                  {image.caption}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
