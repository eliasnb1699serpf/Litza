import { useInternetIdentity } from "@caffeineai/core-infrastructure";
import { useGetBusinessInfo, useIsCallerAdmin } from "../hooks/useQueries";

export default function Footer({
  onOwnerSignIn,
}: {
  onOwnerSignIn: () => void;
}) {
  const { data: info } = useGetBusinessInfo();
  const { identity, clear } = useInternetIdentity();
  const { data: isAdmin = false } = useIsCallerAdmin();
  const isAuthenticated = !!identity;

  return (
    <footer className="border-t border-border bg-card py-10">
      <div className="container flex flex-col items-center gap-4 text-center text-sm text-muted-foreground sm:flex-row sm:justify-between sm:text-left">
        <p>
          © {new Date().getFullYear()} {info?.name ?? "Litza"}. {info?.address}
        </p>
        <div className="flex flex-col items-center gap-3 sm:flex-row sm:items-center sm:gap-4">
          <div className="flex items-center gap-4">
            {isAuthenticated && !isAdmin && (
              <span className="text-muted-foreground/70">
                Sesión iniciada (no es el propietario)
              </span>
            )}
            {isAuthenticated ? (
              <button
                type="button"
                onClick={clear}
                data-ocid="footer.sign_out_button"
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                Cerrar sesión
              </button>
            ) : (
              <button
                type="button"
                onClick={onOwnerSignIn}
                data-ocid="footer.owner_sign_in_button"
                className="font-semibold text-foreground underline-offset-4 hover:underline"
              >
                Acceso del propietario
              </button>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
