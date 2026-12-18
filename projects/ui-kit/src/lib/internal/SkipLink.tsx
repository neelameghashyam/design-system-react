/** The first thing Tab reaches on a page. Jumps over the navigation. */
export function SkipLink({ target, label }: { target: string; label: string }) {
  return (
    <a
      className="cu-skip-link"
      href={`#${target}`}
      // Moves focus by itself instead of through the address, which belongs to the router.
      onClick={(event) => {
        event.preventDefault();
        document.getElementById(target)?.focus();
      }}
    >
      {label}
    </a>
  );
}
