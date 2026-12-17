import { useEffect, useRef, useState } from 'react'
import { Menu, X } from 'lucide-react'
import { button, container } from '../ui'
import type { Route } from '../../data/site'

export default function Header({ route }: { route: Route | undefined }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef<HTMLButtonElement>(null)
  const first = useRef<HTMLAnchorElement>(null)
  useEffect(() => { if (open) first.current?.focus() }, [open])
  const franchise = route === '/franquia'
  const links = franchise
    ? [['Início', '/'], ['Locação', '/#equipamentos'], ['O negócio', '#modelo'], ['Seja franqueado', '/franquia']]
    : [['Início', '/'], ['Equipamentos', '/#equipamentos'], ['Como funciona', '/#como-funciona'], ['Sobre', '/#sobre']]
  return <header className="sticky top-0 z-40 border-b border-line-light bg-white" onKeyDown={event => {
    if (event.key === 'Escape' && open) { setOpen(false); toggle.current?.focus() }
  }}>
    <a href="#conteudo" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:bg-white focus:p-3">Pular para o conteúdo</a>
    <div className={container + ' relative flex min-h-[76px] items-center justify-between gap-4 lg:min-h-[94px]'}>
      <a href="/" aria-label="CVEL’LIMP — Início"><img src="/brand/cvellimp.webp" width="200" height="112" alt="CVEL’LIMP" className="h-[62px] w-[136px] object-contain object-left lg:h-[82px] lg:w-[190px]" /></a>
      <button ref={toggle} type="button" className="grid size-12 place-items-center rounded-lg lg:hidden" aria-expanded={open} aria-controls="principal" aria-label={open ? 'Fechar menu' : 'Abrir menu'} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
      <nav id="principal" aria-label="Principal" className={(open ? 'menu-enter flex ' : 'hidden ') + 'absolute inset-x-0 top-full flex-col gap-2 border-b border-line-light bg-white px-5 py-4 shadow-md lg:static lg:flex lg:flex-row lg:items-center lg:gap-6 lg:border-0 lg:p-0 lg:shadow-none xl:gap-10'}>
        {links.map(([label, href], index) => <a key={href} ref={index === 0 ? first : undefined} href={href} onClick={() => setOpen(false)} aria-current={href === route ? 'page' : undefined} className={'min-h-11 border-b-2 py-3 font-bold hover:text-blue ' + (href === route ? 'border-blue text-blue' : 'border-transparent')}>{label}</a>)}
        <a className={button + ' lg:min-h-11 lg:py-2 lg:text-base'} href={franchise ? '#contato' : '/franquia'} onClick={() => setOpen(false)}>{franchise ? 'Fale conosco' : 'Seja franqueado'}</a>
      </nav>
    </div>
  </header>
}
