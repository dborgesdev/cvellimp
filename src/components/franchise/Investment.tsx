import { ChartNoAxesColumnIncreasing, Coins } from 'lucide-react'
import { body, button, container, heading, spacing } from '../ui'

const figures = [[Coins, 'R$ 40 mil', 'Investimento inicial de referência*'], [ChartNoAxesColumnIncreasing, 'R$ 10 a 15 mil', 'Faturamento mensal estimado*']] as const

export default function Investment() {
  return <section id="investimento" className="bg-navy-deep text-white">
    <div className={container + ' ' + spacing + ' grid items-center gap-8 md:grid-cols-2 xl:gap-12'}>
      <div>
        <h2 className={heading}>Seu negócio próprio, com <span className="text-cyan">estrutura enxuta.</span></h2>
        <p className={body + ' mt-4 text-muted-dark'}>Conheça as condições comerciais e a disponibilidade da sua região.</p>
        <a className={button + ' mt-6'} href="#contato">Conversar com a expansão</a>
      </div>
      <div className="rounded-[20px] border-2 border-cyan bg-navy/70 px-4 py-5 sm:px-6 lg:p-7">
        <dl>{figures.map(([Icon, value, label]) => <div key={label} className="relative grid border-muted-dark/60 py-4 pl-12 not-last:border-b sm:pl-17 lg:pl-20">
          <dt className="relative border-l border-line-dark pl-3 text-sm text-muted-dark sm:pl-5 md:row-start-2 lg:text-base">
            <Icon className="absolute -left-12 top-0 size-8 -translate-y-1/4 text-cyan sm:-left-16 sm:size-11 md:-translate-y-3/4 lg:-left-19 lg:size-14" aria-hidden="true" />
            {label}
          </dt>
          <dd className="border-l border-line-dark pl-3 text-[clamp(1.85rem,4vw,3.45rem)] font-extrabold leading-tight tracking-tight text-cyan sm:pl-5 md:text-white">{value}</dd>
        </div>)}</dl>
        <p className="mt-3 text-sm text-muted-dark">*Valores preliminares, sujeitos à confirmação. Não representam garantia de faturamento ou retorno.</p>
      </div>
    </div>
  </section>
}
