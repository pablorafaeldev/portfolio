import { NavLink } from "./nav-link"

export function Header() {
  return (
    <header className="mx-auto flex h-14 max-w-6xl items-center justify-between">
      <span className="font-medium text-zinc-300">_pablorafael.dev 🔥</span>

      <nav>
        <ul className="flex gap-10">
          <NavLink text="Início"/>
          <NavLink text="Sobre"/>
          <NavLink text="Projetos"/>
        </ul>
      </nav>

      <div className="flex items-center gap-4">
        <span className="text-sm text-zinc-400 duration-1000 hover:text-lime-300">
          Open to work
        </span>
        <a
          className="rounded-lg bg-zinc-300 px-2 py-2 text-sm duration-500 hover:bg-zinc-50"
          href=""
        >
          Entre em contato
        </a>
      </div>
    </header>
  );
}
