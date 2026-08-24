import type { ReactNode, InputHTMLAttributes, SelectHTMLAttributes, TextareaHTMLAttributes } from "react";

const inputCls =
  "w-full rounded-lg border border-line bg-white px-3.5 py-2.5 text-sm text-ink placeholder:text-muted/60 focus:border-route-blue focus:outline-none focus:ring-2 focus:ring-route-blue/20 disabled:bg-paper disabled:text-muted";

export function FieldLabel({
  children,
  optional,
  htmlFor,
}: {
  children: ReactNode;
  optional?: string;
  htmlFor?: string;
}) {
  return (
    <label htmlFor={htmlFor} className="mb-1.5 flex items-baseline justify-between gap-2 text-sm font-semibold text-navy">
      <span>{children}</span>
      {optional && <span className="text-xs font-normal text-muted">{optional}</span>}
    </label>
  );
}

export function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} rows={props.rows ?? 4} className={`${inputCls} ${props.className ?? ""}`} />;
}

export function Select(props: SelectHTMLAttributes<HTMLSelectElement> & { children: ReactNode }) {
  return (
    <select {...props} className={`${inputCls} ${props.className ?? ""}`}>
      {props.children}
    </select>
  );
}

export function CheckboxRow({
  name,
  children,
  defaultChecked,
  required,
  onChangeChecked,
}: {
  name: string;
  children: ReactNode;
  defaultChecked?: boolean;
  required?: boolean;
  /** Optional — used when the checkbox's boolean state also needs to be
   * mirrored into a parent's React state (e.g. for a hidden-input mirror
   * that survives the field being unmounted on a different wizard step). */
  onChangeChecked?: (checked: boolean) => void;
}) {
  return (
    <label className="flex items-start gap-2.5 text-sm text-ink">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        required={required}
        onChange={onChangeChecked ? (e) => onChangeChecked(e.target.checked) : undefined}
        className="mt-0.5 h-4 w-4 shrink-0 rounded border-line text-route-blue focus:ring-route-blue/30"
      />
      <span>{children}</span>
    </label>
  );
}

export function FieldRow({ children }: { children: ReactNode }) {
  return <div>{children}</div>;
}

export function FieldGrid({ children }: { children: ReactNode }) {
  return <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">{children}</div>;
}
