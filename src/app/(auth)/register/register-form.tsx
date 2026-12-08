"use client";

import { useActionState } from "react";
import { register } from "@/lib/actions/auth";

export function RegisterForm() {
  const [state, formAction, pending] = useActionState(register, {});

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="name" className="label">
          Imię i nazwisko
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={3}
          maxLength={100}
          autoComplete="name"
          defaultValue={state.values?.name}
          className="input"
        />
        {state.errors?.name && <p className="field-error">{state.errors.name[0]}</p>}
      </div>

      <div>
        <label htmlFor="email" className="label">
          E-mail
        </label>
        <input
          id="email"
          name="email"
          type="email"
          required
          maxLength={100}
          autoComplete="email"
          defaultValue={state.values?.email}
          className="input"
        />
        {state.errors?.email && <p className="field-error">{state.errors.email[0]}</p>}
      </div>

      <div>
        <label htmlFor="password" className="label">
          Hasło (co najmniej 8 znaków)
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          minLength={8}
          autoComplete="new-password"
          className="input"
        />
        {state.errors?.password && <p className="field-error">{state.errors.password[0]}</p>}
      </div>

      <p className="text-sm text-slate-600">Nowe konto otrzymuje rolę Developer.</p>

      <button type="submit" disabled={pending} className="btn w-full">
        {pending ? "Zakładanie konta..." : "Załóż konto"}
      </button>
    </form>
  );
}
