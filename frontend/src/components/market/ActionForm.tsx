"use client";

import { useActionState, type ReactNode } from "react";
import { useFormStatus } from "react-dom";
import type { FormState } from "@/app/(market)/actions";

type Props = {
  action: (state: FormState, form: FormData) => Promise<FormState>;
  hidden?: Record<string, string | number>;
  className?: string;
  children: ReactNode;
};

/** A form for one Server Action, with its error shown next to it. */
export function ActionForm({ action, hidden = {}, className, children }: Props) {
  const [state, run] = useActionState(action, {});
  return (
    <form action={run} className={className}>
      {Object.entries(hidden).map(([name, value]) => (
        <input key={name} type="hidden" name={name} value={value} />
      ))}
      {children}
      <p role="alert" className="form-error">
        {state.error}
      </p>
    </form>
  );
}

type ButtonProps = { children: ReactNode; className?: string; name?: string; value?: string };

export function SubmitButton({ children, className = "btn btn-solid", name, value }: ButtonProps) {
  const { pending } = useFormStatus();
  return (
    <button type="submit" className={className} name={name} value={value} disabled={pending}>
      {children}
    </button>
  );
}
