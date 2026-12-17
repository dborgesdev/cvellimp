import { GraduationCap, House, Layers, Sofa, Store } from 'lucide-react'
import { container, heading, Photo, spacing } from '../ui'

const items = [[House, 'Home Based'], [Store, 'Sem loja física'], [GraduationCap, 'Sem experiência anterior'], [Sofa, 'Sem executar a limpeza'], [Layers, 'Expansão da frota conforme a demanda']] as const
export default function Operation() {
  return <section className={container + ' ' + spacing}>
    <h2 className={heading + ' mb-7 text-center lg:mb-9'}>Uma operação pensada para ser <span className="text-blue">enxuta.</span></h2>
    <div className="grid items-center gap-5 md:grid-cols-[.84fr_1fr] lg:gap-7">
      <Photo src="franchise/operacao" alt="Extratora conceitual ao lado de prateleiras com toalhas e caixas" className="aspect-[1.25] rounded-[20px]" />
      <ul className="grid gap-3 sm:grid-cols-2 lg:gap-4">
        {items.map(([Icon, label], index) => <li key={label} className={'flex min-h-18 items-center gap-3 rounded-2xl bg-ice px-4 py-4 text-base font-extrabold leading-tight lg:min-h-23 lg:gap-5 lg:text-xl ' + (index === 4 ? 'sm:col-span-2' : '')}><Icon className="size-8 shrink-0 text-blue lg:size-11" aria-hidden="true"/>{label}</li>)}
      </ul>
    </div>
  </section>
}
