import { CalendarDays, ChevronRight, Handshake, Sparkles } from 'lucide-react'
import { rental, whatsapp } from '../../data/site'
import { button, container, heading, spacing, WhatsAppIcon } from '../ui'

const steps = [
  [CalendarDays, 'Consulte a disponibilidade', 'Veja as datas e planeje sua locação.'],
  [Handshake, 'Combine a locação', 'Defina o período e combine os detalhes com nossa equipe.'],
  [Sparkles, 'Faça sua limpeza', 'Higienize seus estofados com autonomia.'],
] as const
export default function Process() {
  return <section id="como-funciona" className={container + ' ' + spacing + ' text-center'}>
    <h2 className={heading}>Como funciona a locação?</h2>
    <ol className="my-8 grid gap-6 text-left md:grid-cols-3 lg:my-10 lg:gap-9">
      {steps.map(([Icon, title, description], index) => <li key={title} className="relative flex items-start gap-4">
        <span className="grid size-16 shrink-0 place-items-center rounded-2xl bg-blue-light text-blue xl:size-[84px]"><Icon className="size-8 xl:size-11" aria-hidden="true" /></span>
        <div><h3 className="text-lg font-extrabold leading-tight xl:text-2xl">{index + 1}. {title}</h3><p className="mt-1 leading-snug text-body">{description}</p></div>
        {index < steps.length - 1 && <ChevronRight className="absolute -right-8 top-1/3 hidden text-cyan-dark lg:block" aria-hidden="true"/>}
      </li>)}
    </ol>
    <a className={button + ' w-full sm:w-auto'} href={whatsapp(rental)} target="_blank" rel="noopener noreferrer"><WhatsAppIcon />Falar no WhatsApp</a>
  </section>
}
