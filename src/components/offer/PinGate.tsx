"use client";

import { useActionState } from "react";
import type { UnlockState } from "@/app/oferta/[kod]/actions";

type Props = { action: (prev: UnlockState, form: FormData) => Promise<UnlockState> };

export function PinGate({ action }: Props) {
  const [state, formAction, pending] = useActionState(action, {});
  return (
    <main className="of-gate">
      <div className="of-gate-card">
        <p className="of-brand">Łukasz Chomicz</p>
        <h1>Oferta przygotowana po naszym spotkaniu</h1>
        <p className="of-gate-lede">
          Ta strona jest tylko dla Ciebie. Wpisz PIN, czyli dzień i miesiąc naszego spotkania w formacie DDMM.
        </p>
        <form action={formAction} className="of-gate-form">
          <label htmlFor="pin" className="of-sr">PIN</label>
          <input
            id="pin"
            name="pin"
            inputMode="numeric"
            autoComplete="one-time-code"
            pattern="\d{4}"
            maxLength={4}
            placeholder="DDMM"
            required
            autoFocus
            aria-invalid={state.error ? true : undefined}
            aria-describedby={state.error ? "pin-error" : undefined}
          />
          <button type="submit" disabled={pending}>
            {pending ? "Sprawdzam..." : "Otwórz ofertę"}
          </button>
        </form>
        {state.error && (
          <p id="pin-error" className="of-gate-error" role="alert">
            {state.error}
          </p>
        )}
        <p className="of-gate-help">
          Nie pamiętasz daty? Napisz na <a href="mailto:biuro@lukaszchomicz.pl">biuro@lukaszchomicz.pl</a>.
        </p>
      </div>
    </main>
  );
}
