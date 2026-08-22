import { Check, Inbox, Trash2, Undo2 } from "lucide-react";
import type { BookingRequest } from "../backend";
import {
  useDeleteBookingRequest,
  useListBookingRequests,
  useSetBookingRequestHandled,
} from "../hooks/useQueries";

function formatDate(createdAt: bigint): string {
  return new Date(Number(createdAt / 1_000_000n)).toLocaleString(undefined, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

function RequestCard({ request }: { request: BookingRequest }) {
  const setHandled = useSetBookingRequestHandled();
  const deleteRequest = useDeleteBookingRequest();

  return (
    <li
      data-ocid={`admininbox.item.${request.id.toString()}`}
      className={`rounded-2xl border p-6 ${
        request.handled
          ? "border-border bg-muted/50 opacity-70"
          : "border-primary/40 bg-card"
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-medium">{request.name}</h3>
          <p className="text-sm text-muted-foreground">{request.contact}</p>
        </div>
        <span className="text-xs text-muted-foreground/70">
          {formatDate(request.createdAt)}
        </span>
      </div>
      <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
        <div>
          <dt className="font-semibold text-muted-foreground">Servicio</dt>
          <dd>{request.service || "Aún no lo sé"}</dd>
        </div>
        <div>
          <dt className="font-semibold text-muted-foreground">
            Horario preferido
          </dt>
          <dd>{request.preferredTime || "—"}</dd>
        </div>
      </dl>
      {request.message && (
        <p className="mt-3 text-sm leading-relaxed">{request.message}</p>
      )}
      <div className="mt-5 flex items-center gap-4 border-t border-border pt-4 text-sm font-semibold">
        <button
          type="button"
          onClick={() =>
            setHandled.mutate({ id: request.id, handled: !request.handled })
          }
          disabled={setHandled.isPending}
          data-ocid={`admininbox.toggle_handled_button.${request.id.toString()}`}
          className="flex items-center gap-1.5 text-primary transition-opacity hover:opacity-80 disabled:opacity-50"
        >
          {request.handled ? (
            <>
              <Undo2 className="h-4 w-4" /> Marcar como nueva
            </>
          ) : (
            <>
              <Check className="h-4 w-4" /> Marcar como atendida
            </>
          )}
        </button>
        <button
          type="button"
          onClick={() => deleteRequest.mutate(request.id)}
          disabled={deleteRequest.isPending}
          data-ocid={`admininbox.delete_button.${request.id.toString()}`}
          className="flex items-center gap-1.5 text-muted-foreground transition-colors hover:text-destructive disabled:opacity-50"
        >
          <Trash2 className="h-4 w-4" /> Eliminar
        </button>
      </div>
    </li>
  );
}

export default function AdminInbox() {
  const { data: requests = [], isPending } = useListBookingRequests(true);

  const sorted = [...requests].sort((a, b) => {
    if (a.handled !== b.handled) return a.handled ? 1 : -1;
    return Number(b.id - a.id);
  });

  return (
    <main className="container max-w-3xl py-12">
      <h1 className="font-display text-3xl font-medium tracking-tight">
        Bandeja de solicitudes
      </h1>
      <p className="mt-2 text-muted-foreground">
        Solicitudes enviadas a través del sitio web. Confírmelas por teléfono o
        correo y luego márquelas como atendidas.
      </p>
      {isPending ? (
        <div
          data-ocid="admininbox.loading_state"
          className="mt-10 flex justify-center"
        >
          <div className="h-8 w-8 animate-spin rounded-full border-b-2 border-primary" />
        </div>
      ) : sorted.length === 0 ? (
        <div
          data-ocid="admininbox.empty_state"
          className="mt-10 flex flex-col items-center rounded-2xl border border-dashed border-border p-12 text-center text-muted-foreground"
        >
          <Inbox className="h-10 w-10 text-primary" />
          <p className="mt-4 font-medium">Aún no hay solicitudes</p>
          <p className="mt-1 text-sm">
            Las nuevas solicitudes del sitio web aparecerán aquí.
          </p>
        </div>
      ) : (
        <ul className="mt-8 space-y-4">
          {sorted.map((request) => (
            <RequestCard key={request.id.toString()} request={request} />
          ))}
        </ul>
      )}
    </main>
  );
}
