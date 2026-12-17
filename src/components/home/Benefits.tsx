import { CalendarDays, Coins, Layers } from 'lucide-react'
import { container, heading, Photo, spacing } from '../ui'

const items = [[Coins, 'Economize sem comprar'], [CalendarDays, 'Limpe no seu ritmo'], [Layers, 'Use equipamento profissional']] as const
export default function Benefits() {
  return <section className="relative isolate bg-navy-deep text-white">
    <Photo src="home/beneficios-macro" className="h-60 object-[25%_60%] md:absolute md:inset-0 md:-z-10 md:size-full" />
    <div className="absolute inset-0 -z-10 hidden bg-linear-to-r from-transparent via-navy-deep/25 to-navy-deep/90 md:block" />
    <div className={container + ' ' + spacing + ' grid md:grid-cols-[1.1fr_1fr]'}>
      <div className="md:col-start-2">
        <h2 className={heading}>A limpeza<br /> nas <span className="text-cyan">suas mãos.</span></h2>
        <ul className="mt-4 lg:mt-7">
          {items.map(([Icon, label]) => <li key={label} className="flex items-center gap-5 border-cyan/65 py-4 text-[clamp(1.1rem,2vw,1.65rem)] font-extrabold leading-tight not-last:border-b"><Icon className="size-9 shrink-0 text-cyan xl:size-12" aria-hidden="true"/>{label}</li>)}
        </ul>
      </div>
    </div>
  </section>
}
