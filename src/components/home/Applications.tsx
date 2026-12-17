import type { CSSProperties } from 'react'
import useReveal from '../../hooks/useReveal'
import { container, heading, Photo } from '../ui'

const items = [
  ['sofa', 'Sofá', 'col-span-2 aspect-[1.45] lg:col-span-10 lg:row-span-2 lg:aspect-auto'],
  ['colchao', 'Colchão', 'aspect-[1.25] lg:col-span-7 lg:aspect-auto'],
  ['tapete', 'Tapete', 'aspect-[1.25] lg:col-span-7 lg:aspect-auto'],
  ['cadeira', 'Cadeira', 'aspect-[1.25] lg:col-span-5 lg:aspect-auto'],
  ['carro', 'Banco de carro', 'aspect-[1.25] lg:col-span-5 lg:aspect-auto'],
  ['poltrona', 'Poltrona', 'col-span-2 aspect-[1.8] lg:col-span-4 lg:aspect-auto'],
]
export default function Applications() {
  const ref = useReveal<HTMLDivElement>()
  return <section className={container + ' pb-10 pt-6 xl:pb-12'}>
    <h2 className={heading + ' mb-7'}>Uma locação.<br /><span className="text-cyan-dark">Muitas possibilidades.</span></h2>
    <div ref={ref} className="grid grid-cols-2 gap-3 lg:h-[clamp(400px,37vw,520px)] lg:grid-cols-24 lg:grid-rows-2 lg:gap-2.5">
      {items.map(([file, label, placement], index) => <figure key={file} className={'reveal-item relative isolate overflow-hidden rounded-2xl ' + placement} style={{ '--delay': 60 * index + 'ms' } as CSSProperties}>
        <Photo src={'home/aplicacao-' + file} className="absolute inset-0 size-full" srcSet={'/images/home/aplicacao-' + file + '-480.webp 480w, /images/home/aplicacao-' + file + '.webp 800w'} sizes={index === 0 ? '(min-width: 1024px) 39vw, 92vw' : '(min-width: 1024px) 27vw, 46vw'} />
        <figcaption className="absolute bottom-2 left-2 rounded-lg bg-navy-deep/90 px-3 py-1 text-sm font-extrabold text-white sm:bottom-4 sm:left-4 sm:text-base">{label}</figcaption>
      </figure>)}
    </div>
    <p className="mt-3 text-sm text-body">Utilize os equipamentos conforme as instruções e a compatibilidade de cada superfície.</p>
  </section>
}
