import { CalendarDays, RotateCw, SprayCan } from 'lucide-react'
import type { CSSProperties } from 'react'
import useReveal from '../../hooks/useReveal'
import { container, heading, Photo } from '../ui'

const stages = [
  [CalendarDays, 'Reserva e locação', 'md:left-0 md:top-[42%]'],
  [SprayCan, 'Recebimento e uso pelo cliente', 'md:right-0 md:top-[42%]'],
  [RotateCw, 'Devolução e nova locação', 'md:bottom-0 md:left-1/2 md:-translate-x-1/2'],
] as const

export default function Cycle() {
  const ref = useReveal<HTMLElement>()
  return <section ref={ref} className="relative isolate overflow-hidden bg-navy-deep text-white">
    <Photo src="franchise/ciclo" className="absolute left-0 top-26 -z-20 h-80 w-full object-cover object-[50%_64%] sm:h-96 md:inset-0 md:size-full" />
    <div className="absolute inset-0 -z-10 bg-linear-to-b from-navy-deep via-transparent to-navy-deep" />
    <div className={container + ' py-10 md:py-12'}>
      <h2 className={heading + ' text-center'}>Alugou. Recebeu.<br /><span className="text-cyan">Alugue novamente.</span></h2>
      <div className="relative mx-auto mt-[clamp(16rem,61vw,23rem)] max-w-[1160px] md:mt-4 md:h-[clamp(360px,37vw,550px)]">
        <svg viewBox="0 0 400 340" className="reveal-item pointer-events-none absolute left-1/2 top-0 hidden h-[91%] w-[47%] -translate-x-1/2 md:block" aria-hidden="true">
          <defs><linearGradient id="cycle-light" x1="0" x2="1" y1="0" y2="1"><stop stopColor="#078399"/><stop offset=".45" stopColor="#69DDEB"/><stop offset="1" stopColor="#078399"/></linearGradient></defs>
          <path d="M44 131C79 18 272 -26 348 91M374 145c17 78-45 165-142 180M176 324C97 314 41 270 29 211" stroke="url(#cycle-light)" strokeWidth="8" fill="none" strokeLinecap="round"/>
          <path d="m336 96 24 12 3-27M230 312l-25 16 28 11M43 218l-18-22-9 26" fill="#69DDEB" />
        </svg>
        <ol className="relative mx-auto grid max-w-md gap-3 md:h-full md:max-w-none">
          {stages.map(([Icon, label, placement], index) => <li key={label} className={'md:absolute md:w-[29%] ' + placement}>
            <div className="reveal-item flex min-h-18 items-center gap-3 rounded-[20px] border border-cyan bg-navy-deep/92 px-4 py-3 font-extrabold leading-tight shadow-sm lg:gap-4 lg:px-5 lg:text-xl" style={{ '--delay': 250 * index + 'ms' } as CSSProperties}>
              <span className="grid size-9 shrink-0 place-items-center rounded-full bg-blue text-white">{index + 1}</span><Icon aria-hidden="true" className="size-7 shrink-0 text-cyan md:hidden xl:block" />{label}
            </div>
          </li>)}
        </ol>
      </div>
      <p className="mx-auto mt-4 max-w-[70ch] text-center text-sm text-muted-dark">Antes de uma nova locação, o equipamento passa por conferência, limpeza e preparação.</p>
    </div>
  </section>
}
