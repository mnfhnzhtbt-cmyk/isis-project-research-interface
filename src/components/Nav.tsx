const links = [
  ["/", "Map"],
  ["/archive", "Archive"],
  ["/perfume-lab", "Perfume Lab"],
  ["/method", "Method"],
];

export function Nav({ path, navigate }: { path: string; navigate: (path: string) => void }) {
  return (
    <nav className="nav" aria-label="Primary navigation">
      {links.map(([href, label], index) => (
        <a
          href={href}
          key={href}
          className={path === href ? "is-active" : ""}
          onClick={(event) => {
            event.preventDefault();
            navigate(href);
          }}
        >
          <span>{String(index + 1).padStart(2, "0")}</span>
          {label}
        </a>
      ))}
    </nav>
  );
}
