interface NavLinkProps {
  text: string
}

export function NavLink({ text }: NavLinkProps) {
  return (
    <li>
      <a className="text-sm text-zinc-300 duration-500 hover:text-zinc-50" href="">
        { text }
      </a>
    </li>
  )
}