import type { Icon } from "@phosphor-icons/react"

interface NavLinkProps {
  text: string
  icon: Icon
}

export function NavLink({ text, icon: Icon }: NavLinkProps) {
  return (
    <li>
      <a className="text-sm cursor-pointer flex items-center gap-3 hover:bg-zinc-200 h-9 rounded-lg px-2 trans duration-500 text-zinc-700" href="">
        <Icon size={20} weight="thin" />
        { text }
      </a>
    </li>

  )
}