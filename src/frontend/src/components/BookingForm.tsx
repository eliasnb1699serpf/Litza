import { CheckCircle2 } from "lucide-react";
import { useState } from "react";
import { useGetServices, useSubmitBookingRequest } from "../hooks/useQueries";

const inputClasses =
  "w-full rounded-xl border border-background/20 bg-background/10 px-4 py-3 text-background placeholder:text-background/40 focus:border-accent focus:outline-none focus:ring-1 focus:ring-accent";

export default function BookingForm() {
  const { data: services = [] } = useGetServices();
  const submitBooking = useSubmitBookingRequest();
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [service, setService] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (!name.trim() || !contact.trim()) return;

    await submitBooking.mutateAsync({
      name: name.trim(),
      contact: contact.trim(),
      service,
      preferredTime: preferredTime.trim(),
      message: message.trim(),
    });
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div
        id="book"
        data-ocid="booking.success_state"
        className="flex flex-col items-center justify-center rounded-3xl bg-background/10 p-10 text-center"
      >
        <CheckCircle2 className="h-12 w-12 text-accent" />
        <h3 className="mt-5 font-display text-2xl font-medium">
          ¡Solicitud enviada!
        </h3>
        <p className="mt-3 max-w-sm text-background/75">
          Gracias, {name.trim()}. Nos pondremos en contacto con usted en breve
          para confirmar su consulta.
        </p>
        <button
          type="button"
          onClick={() => {
            setSubmitted(false);
            setName("");
            setContact("");
            setService("");
            setPreferredTime("");
            setMessage("");
          }}
          data-ocid="booking.reset_button"
          className="mt-6 text-sm font-semibold text-accent underline-offset-4 hover:underline"
        >
          Enviar otra solicitud
        </button>
      </div>
    );
  }

  return (
    <form
      id="book"
      onSubmit={handleSubmit}
      className="rounded-3xl bg-background/10 p-8"
    >
      <h3 className="font-display text-2xl font-medium">
        Solicitud de consulta
      </h3>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-background/75">
            Su nombre *
          </span>
          <input
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="María Fernández"
            data-ocid="booking.name_input"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-background/75">
            Teléfono o correo *
          </span>
          <input
            type="text"
            required
            value={contact}
            onChange={(e) => setContact(e.target.value)}
            placeholder="(55) 5555-0000"
            data-ocid="booking.contact_input"
            className={inputClasses}
          />
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-background/75">
            Servicio
          </span>
          <select
            value={service}
            onChange={(e) => setService(e.target.value)}
            data-ocid="booking.service_select"
            className={inputClasses}
          >
            <option value="" className="text-foreground">
              Aún no lo sé
            </option>
            {services.map((option) => (
              <option
                key={option.id.toString()}
                value={option.name}
                className="text-foreground"
              >
                {option.name}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-background/75">
            Horario preferido
          </span>
          <input
            type="text"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            placeholder="Jueves por la tarde"
            data-ocid="booking.time_input"
            className={inputClasses}
          />
        </label>
      </div>
      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-medium text-background/75">
          ¿Algo más que debamos saber?
        </span>
        <textarea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          rows={3}
          placeholder="Describa brevemente su caso o consulta…"
          data-ocid="booking.message_input"
          className={inputClasses}
        />
      </label>
      {submitBooking.isError && (
        <p
          data-ocid="booking.error_state"
          className="mt-4 text-sm text-destructive"
        >
          Ocurrió un error al enviar su solicitud. Por favor, inténtelo de
          nuevo.
        </p>
      )}
      <button
        type="submit"
        disabled={submitBooking.isPending}
        data-ocid="booking.submit_button"
        className="mt-6 w-full rounded-full bg-accent px-7 py-3.5 font-semibold text-accent-foreground transition-colors hover:bg-accent/90 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitBooking.isPending ? "Enviando…" : "Enviar solicitud de consulta"}
      </button>
      <p className="mt-3 text-center text-xs text-background/50">
        No se requiere cuenta. Solo usamos sus datos para confirmar la consulta.
      </p>
    </form>
  );
}
