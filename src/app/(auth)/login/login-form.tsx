"use client";

import { useActionState } from "react";
import { login } from "@/lib/actions/auth";

export function LoginForm() {
  const [state, formAction, pending] = useActionState(login, {});

  return (
    <form action={formAction} className="space-y-4">
      {state.error && <p className="alert-error">{state.error}</p>}

      <div>
        <label htmlFor="email" className="label">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          autoComplete="email"
          defaultValue={state.values?.email}
          className="input"
        />
      </div>

      <div>
        <label htmlFor="password" className="label">
          Hasło
        </label>
        <input id="password" name="password" type="password" required autoComplete="current-password" className="input" />
      </div>

      <button type="submit" disabled={pending} className="btn w-full">
        {pending ? "Logowanie..." : "Zaloguj się"}
      </button>
    </form>
  );
}
