import { FolderIcon, HouseSimpleIcon, IdentificationCardIcon } from "@phosphor-icons/react";
import { NavLink } from "./nav-link"
import { MicrosoftOutlookLogoIcon } from "@phosphor-icons/react/dist/ssr";

export function Aside() {
  return (
    <aside className="sticky top-0 min-w-60 h-dvh py-4 px-8 border-r border-zinc-300 flex flex-col justify-start">
      <div className="flex flex-col">
       <span className="font-medium text-zinc-600 leading-none">pablorafael.dev</span>
       <span className="text-zinc-400 text-sm leading-none">Desenvolvedor</span>
      </div>

      <nav>
        <ul className="flex flex-col gap-2 mt-4">
          <NavLink text="Início" icon={HouseSimpleIcon}/>
          <NavLink text="Sobre" icon={IdentificationCardIcon}/>
          <NavLink text="Projetos" icon={FolderIcon}/>
          <NavLink text="Contato" icon={MicrosoftOutlookLogoIcon}/>
        </ul>
      </nav>

      <a className="rounded-lg bg-zinc-800 text-zinc-200 px-2 py-2 text-sm cursor-pointer self-end mt-auto w-full text-center">
        Download CV
      </a>
    </aside>
  );
}