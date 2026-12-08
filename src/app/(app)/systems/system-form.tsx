"use client";

import Link from "next/link";
import { useActionState } from "react";
import type { SystemFormState } from "@/lib/actions/systems";
import { environmentLabels } from "@/lib/labels";

type Props = {
  action: (prevState: SystemFormState, formData: FormData) => Promise<SystemFormState>;
  system?: { name: string; environment: string; description: string | null };
};

export function SystemForm({ action, system }: Props) {
  const [state, formAction, pending] = useActionState(action, {});

  return (
    // React czyści formularz po wysłaniu – key sprawia, że po błędzie formularz
    // renderuje się od nowa z wartościami wpisanymi przez użytkownika
    <form key={JSON.stringify(state.values)} action={formAction} className="max-w-xl space-y-4">
      <div>
        <label htmlFor="name" className="label">
          Nazwa
        </label>
        <input
          id="name"
          name="name"
          required
          minLength={2}
          maxLength={100}
          defaultValue={state.values?.name ?? system?.name}
          className="input"
        />
        {state.errors?.name && <p className="field-error">{state.errors.name[0]}</p>}
      </div>

      <div>
        <label htmlFor="environment" className="label">
          Środowisko
        </label>
        <select
          id="environment"
          name="environment"
          required
          defaultValue={state.values?.environment ?? system?.environment ?? "PRODUCTION"}
          className="input"
        >
          {Object.entries(environmentLabels).map(([value, label]) => (
            <option key={value} value={value}>
              {label}
            </option>
          ))}
        </select>
        {state.errors?.environment && <p className="field-error">{state.errors.environment[0]}</p>}
      </div>

      <div>
        <label htmlFor="description" className="label">
          Opis (opcjonalnie)
        </label>
        <textarea
          id="description"
          name="description"
          rows={4}
          maxLength={1000}
          defaultValue={state.values?.description ?? system?.description ?? ""}
          className="input"
        />
        {state.errors?.description && <p className="field-error">{state.errors.description[0]}</p>}
      </div>

      <div className="flex items-center gap-4">
        <button type="submit" disabled={pending} className="btn">
          {pending ? "Zapisywanie..." : "Zapisz"}
        </button>
        <Link href="/systems" className="link text-sm">
          Anuluj
        </Link>
      </div>
    </form>
  );
}
