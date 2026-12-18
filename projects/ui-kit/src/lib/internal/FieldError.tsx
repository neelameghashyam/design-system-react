/** The error message under a control. Its id is what `aria-describedby` points at. */
export function FieldError({ id, error, className = 'cu-control-error' }: { id: string; error?: string | undefined; className?: string }) {
  if (!error) return null;
  return (
    <span id={id} className={className}>
      {error}
    </span>
  );
}
