import { Instagram, Mail, MapPin, Phone } from 'lucide-react'
import { email, instagram, rental, franchise, whatsapp, type Route } from '../../data/site'
import { container, WhatsAppIcon } from '../ui'

export default function Footer({ route }: { route: Route }) {
  return <footer className="bg-navy-deep pb-24 pt-9 text-white sm:pb-10">
    <div className={container}>
      <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-[.7fr_1.2fr_1fr] lg:items-center">
        <a href="/" className="w-fit rounded-xl bg-white px-4 py-1"><img src="/brand/cvellimp.webp" width="200" height="112" alt="CVEL’LIMP" className="h-19 w-40 object-contain" /></a>
        <nav aria-label="Rodapé" className="flex flex-wrap gap-x-6 gap-y-3 lg:border-x lg:border-muted-dark/60 lg:px-7 lg:py-6">
          <a href="/">Início</a><a href="/#equipamentos">Equipamentos</a><a href="/franquia">Franquia</a>
        </nav>
        <address className="grid gap-2 not-italic">
          <a className="flex items-center gap-3" href={'tel:+5545998264154'}><Phone size={18} aria-hidden="true" /> (45) 99826-4154</a>
          <a className="flex items-center gap-3" href={'mailto:' + email}><Mail size={18} aria-hidden="true" /> {email}</a>
          <span className="flex items-center gap-3"><MapPin size={18} aria-hidden="true" /> Cascavel – PR</span>
          <a className="flex items-center gap-3" href={instagram} target="_blank" rel="noopener noreferrer"><Instagram size={18} aria-hidden="true" /> Instagram</a>
        </address>
      </div>
      <p className="mt-7 border-t border-muted-dark/65 pt-4 text-sm"><a href="https://smartlocal.com.br" target="_blank" rel="noopener noreferrer">Desenvolvido por Douglas Borges - Smart Local</a></p>
    </div>
    <a data-whatsapp-float href={whatsapp(route === '/' ? rental : franchise)} target="_blank" rel="noopener noreferrer" aria-label="Falar no WhatsApp" className="fixed bottom-[max(1rem,env(safe-area-inset-bottom))] right-[max(1rem,env(safe-area-inset-right))] z-30 grid size-13 place-items-center rounded-full bg-[#16bd66] text-navy-deep shadow-lg transition hover:scale-105 sm:size-14">
      <WhatsAppIcon className="size-8 text-white drop-shadow-[0_1px_1px_#065c36]" />
    </a>
  </footer>
}
