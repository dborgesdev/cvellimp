import { GraduationCap, Headset, Settings } from 'lucide-react'
import { container, heading, Photo, spacing } from '../ui'

const items = [[GraduationCap, 'Treinamento inicial'], [Settings, 'Orientação na implantação'], [Headset, 'Suporte à operação']] as const
export default function Support() {
  return <section className="bg-ice">
    <div className={container + ' ' + spacing + ' grid items-center gap-x-8 gap-y-5 md:grid-cols-[.91fr_1fr] xl:gap-x-14'}>
      <h2 className={heading + ' md:col-start-2 md:self-end'}>Você não precisa começar <span className="text-blue">do zero.</span></h2>
      <Photo src="franchise/suporte" alt="Caderno, caneta, notebook e caneca em uma mesa" className="aspect-[1.48] rounded-[20px] md:row-span-2 md:row-start-1" />
      <ul className="md:self-start">
        {items.map(([Icon, label]) => <li key={label} className="flex items-center gap-5 border-line-light py-4 text-lg font-bold not-last:border-b lg:text-xl"><Icon className="size-8 shrink-0 text-blue lg:size-10" aria-hidden="true" />{label}</li>)}
      </ul>
    </div>
  </section>
}
