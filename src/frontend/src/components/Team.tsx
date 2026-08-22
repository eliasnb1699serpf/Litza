import { useGetTeam } from "../hooks/useQueries";

export default function Team() {
  const { data: team = [] } = useGetTeam();

  return (
    <section id="team" className="bg-background py-16 md:py-24">
      <div className="container">
        <div className="mb-12 max-w-2xl">
          <p className="text-sm font-semibold uppercase tracking-widest text-primary">
            Nuestro equipo
          </p>
          <h2 className="mt-3 font-display text-4xl font-medium tracking-tight text-foreground md:text-5xl">
            Los profesionales detrás de Litza
          </h2>
          <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
            Un despacho de tamaño deliberado: los mismos rostros expertos en
            cada asunto, con la cercanía y el rigor que exige el arbitraje, el
            derecho y la economía.
          </p>
        </div>

        {team.length === 0 ? (
          <div
            data-ocid="team.empty_state"
            className="rounded-2xl border border-border bg-card p-10 text-center"
          >
            <p className="font-display text-xl text-foreground">
              Conozca a nuestro equipo
            </p>
            <p className="mt-2 text-muted-foreground">
              La información de nuestros profesionales estará disponible muy
              pronto.
            </p>
          </div>
        ) : (
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {team.map((member, index) => (
              <li
                key={member.id.toString()}
                data-ocid={`team.card.${index + 1}`}
                className="group rounded-2xl border border-border bg-card p-5 shadow-subtle transition-all duration-300 hover:-translate-y-1 hover:border-primary/40 hover:shadow-lg focus-within:ring-2 focus-within:ring-ring focus-within:ring-offset-2 focus-within:ring-offset-background"
              >
                <div className="overflow-hidden rounded-xl">
                  <img
                    src={member.photo}
                    alt={`Retrato de ${member.name}`}
                    loading="lazy"
                    className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <h3 className="mt-5 font-display text-xl font-medium text-foreground">
                  {member.name}
                </h3>
                <p className="mt-1 text-sm font-semibold uppercase tracking-wider text-primary">
                  {member.role}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
                  {member.bio}
                </p>
              </li>
            ))}
          </ul>
        )}
      </div>
    </section>
  );
}
