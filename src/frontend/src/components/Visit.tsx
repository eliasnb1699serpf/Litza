import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { useGetBusinessInfo } from "../hooks/useQueries";
import BookingForm from "./BookingForm";

export default function Visit() {
  const { data: info } = useGetBusinessInfo();

  return (
    <section
      id="visit"
      className="bg-foreground py-16 text-background md:py-24"
    >
      <div className="container grid gap-12 lg:grid-cols-2">
        <div>
          <h2 className="font-display text-4xl font-medium tracking-tight">
            Contacto
          </h2>
          <p className="mt-4 max-w-md text-lg leading-relaxed text-background/75">
            Envíe una solicitud de consulta y confirmaremos una cita por
            teléfono o correo — normalmente el mismo día.
          </p>

          {info && (
            <dl className="mt-10 space-y-6">
              <div className="flex items-start gap-4">
                <MapPin className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-background/60">
                    Dirección
                  </dt>
                  <dd className="mt-1">{info.address}</dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Clock className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-background/60">
                    Horario
                  </dt>
                  <dd className="mt-1 space-y-1">
                    {info.openingHours.map((entry) => (
                      <div key={entry.days} className="flex gap-4">
                        <span className="w-44">{entry.days}</span>
                        <span className="text-background/75">
                          {entry.hours}
                        </span>
                      </div>
                    ))}
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Phone className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-background/60">
                    Teléfono
                  </dt>
                  <dd className="mt-1 flex flex-wrap items-center gap-3">
                    <span>{info.phone}</span>
                    <a
                      href="https://wa.me/526631631486"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label="Chatear por WhatsApp al +52 663 163 1486"
                      data-ocid="visit.whatsapp_link"
                      className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-3 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-[#1ebe5b] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                    >
                      <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                      WhatsApp
                    </a>
                  </dd>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="mt-1 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <dt className="text-sm font-semibold uppercase tracking-wider text-background/60">
                    Correo
                  </dt>
                  <dd className="mt-1">{info.email}</dd>
                </div>
              </div>
            </dl>
          )}
        </div>

        <BookingForm />
      </div>
    </section>
  );
}
