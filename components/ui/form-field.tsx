import type { ReactNode } from "react";

type FormFieldProps = {
  /** The field's id is `enquiry-${name}`. */
  name: string;
  label: string;
  hint?: string;
  error?: string;
  children: (props: { id: string; describedBy?: string; isInvalid: boolean }) => ReactNode;
};

/** A visible label, the control, and an error that is announced and linked with aria-describedby. */
export function FormField({ name, label, hint, error, children }: FormFieldProps) {
  const id = `enquiry-${name}`;
  const errorId = `${id}-error`;
  return (
    <div>
      <label htmlFor={id} className="mb-2 flex items-baseline gap-2 text-nav font-semibold">
        {label}
        {hint ? <span className="font-normal text-slate-mute">({hint})</span> : null}
      </label>
      {children({ id, describedBy: error ? errorId : undefined, isInvalid: Boolean(error) })}
      {error ? (
        <p id={errorId} role="alert" className="mt-2 text-nav text-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
