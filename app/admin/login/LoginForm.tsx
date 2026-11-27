"use client";

import { useActionState } from "react";
import { login } from "../actions";

export function LoginForm() {
  const [state, action, pending] = useActionState(login, undefined);
  return (
    <form action={action} className="mt-8 space-y-4">
      <input
        type="password"
        name="password"
        required
        autoFocus
        autoComplete="current-password"
        placeholder="Password"
        className="field"
      />
      {state?.error && <p className="text-sm text-ember">{state.error}</p>}
      <button
        disabled={pending}
        className="w-full rounded-xl bg-volt py-3 text-sm font-semibold text-ink transition hover:brightness-110 disabled:opacity-60"
      >
        {pending ? "Checking…" : "Enter"}
      </button>
    </form>
  );
}
