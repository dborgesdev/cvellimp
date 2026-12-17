import { useState } from 'react'
import { ChevronsLeftRight } from 'lucide-react'
import { body, container, heading, Photo, spacing } from '../ui'

export default function Comparison() {
  const [position, setPosition] = useState(50)
  return <section className="bg-navy text-white md:bg-ice md:text-ink">
    <div className={container + ' ' + spacing + ' grid items-center gap-6 md:grid-cols-[.58fr_1fr] xl:gap-12'}>
      <div>
        <h2 className={heading}>Veja o potencial da <span className="text-cyan md:text-cyan-dark">limpeza.</span></h2>
        <p className={body + ' mt-3 md:text-body'}>Mais cuidado com os seus estofados.</p>
      </div>
      <figure className="relative isolate overflow-hidden rounded-[20px] border-2 border-white/90 md:row-span-2 md:border-0">
        <div className="relative aspect-[4/3] md:aspect-[2.35]">
          <Photo src="home/comparador-depois" alt="Tecido cinza acolchoado sem manchas aparentes" className="absolute inset-0 size-full" />
          <Photo src="home/comparador-antes" alt="O mesmo tecido cinza com manchas ilustrativas" className="absolute inset-0 size-full" style={{ clipPath: 'inset(0 ' + (100 - position) + '% 0 0)' }} />
          <span className="pointer-events-none absolute left-3 top-3 rounded-lg bg-navy-deep/90 px-3 py-1 font-bold text-white">Antes</span>
          <span className="pointer-events-none absolute right-3 top-3 rounded-lg bg-blue px-3 py-1 font-bold text-white">Depois</span>
          <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white" style={{ left: position + '%' }}>
            <ChevronsLeftRight className="absolute left-1/2 top-1/2 size-10 -translate-1/2 rounded-full bg-white p-2 text-blue" />
          </div>
          <input className="comparison-range absolute -left-[22px] top-0 m-0 h-full w-[calc(100%+44px)] cursor-ew-resize rounded-[20px] opacity-0 focus-visible:opacity-[.02]" aria-label="Comparar antes e depois" aria-describedby="nota-comparador" aria-valuetext={position + '% antes, ' + (100-position) + '% depois'} type="range" min="0" max="100" value={position} onChange={event => setPosition(event.currentTarget.valueAsNumber)} />
          <div className="pointer-events-none absolute inset-0 hidden rounded-[20px] border-4 border-focus in-focus-within:block" />
        </div>
      </figure>
      <p id="nota-comparador" className="text-sm leading-relaxed md:-mt-4 md:self-start md:text-body">Demonstração ilustrativa. O resultado depende do material, da sujeira e da utilização.</p>
    </div>
  </section>
}
