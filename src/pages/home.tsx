import { ArrowRightIcon } from "@phosphor-icons/react";

export function Home() {
  return (
  <main className="w-6xl m-auto">
    <section className="flex flex-col items-center justify-center h-screen">
      <div className="flex flex-col-reverse">
        <h1 className="text-zinc-600 text-5xl font-bebas">
          Desenvolvedor Front-end
        </h1>
        <span className="flex items-center gap-1 text-sm text-zinc-500 duration-1000 hover:text-emerald-500 cursor-pointer leading-none">
          pablorafael.dev@gmail.com
          <ArrowRightIcon/>
        </span>
      </div>
      
      <p className="w-4xl text-center text-zinc-700">
        Sou um desenvolvedor focado em criar interfaces limpas, organizadas e funcionais.
        Desenvolvo layouts modernos e intuitivos, ajudando a impulsionar o seu negócio de forma estratégica e eficiente.
      </p>
    </section>
  </main>
  )
}