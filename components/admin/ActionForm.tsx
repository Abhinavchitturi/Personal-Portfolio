"use client";

import { useActionState, useEffect, useState } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/app/admin/actions";

type Action = (s: FormState, fd: FormData) => Promise<FormState>;

export function ActionForm({
  action,
  children,
  submitLabel = "Save",
  className = "",
}: {
  action: Action;
  children: React.ReactNode;
  submitLabel?: string;
  className?: string;
}) {
  const [state, formAction] = useActionState(action, undefined);
  const [showOk, setShowOk] = useState(false);
  useEffect(() => {
    if (state?.ok) {
      setShowOk(true);
      const t = setTimeout(() => setShowOk(false), 2500);
      return () => clearTimeout(t);
    }
  }, [state]);

  return (
    <form action={formAction} className={`space-y-6 ${className}`}>
      {children}
      <div className="sticky bottom-4 z-10 flex items-center gap-4 rounded-2xl glass p-3">
        <Submit label={submitLabel} />
        {state?.error && <p className="text-sm text-ember">{state.error}</p>}
        {showOk && <p className="text-sm text-volt">Saved — live on the site.</p>}
      </div>
    </form>
  );
}

function Submit({ label }: { label: string }) {
  const { pending } = useFormStatus();
  return (
    <button
      disabled={pending}
      className="rounded-xl bg-volt px-5 py-2.5 text-sm font-semibold text-ink transition hover:brightness-110 disabled:opacity-60"
    >
      {pending ? "Saving…" : label}
    </button>
  );
}

export function ConfirmAction({
  action,
  label,
  confirmText,
  className = "",
}: {
  action: () => Promise<void>;
  label: string;
  confirmText?: string;
  className?: string;
}) {
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (confirmText && !window.confirm(confirmText)) e.preventDefault();
      }}
    >
      <button className={className}>{label}</button>
    </form>
  );
}
