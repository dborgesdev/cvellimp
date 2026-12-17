import { House, Layers, PiggyBank, Sofa, Zap } from 'lucide-react'
import { rental, whatsapp } from '../../data/site'
import { button, container } from '../ui'

const rentalBenefits = [[PiggyBank, 'Economia'], [Zap, 'Praticidade'], [Layers, 'Autonomia']] as const
const franchiseBenefits = [[House, 'Home Based'], [Layers, 'Treinamento e suporte'], [Sofa, 'Sem executar a limpeza']] as const

export default function Hero({ franchise = false }: { franchise?: boolean }) {
  const folder = franchise ? 'franchise' : 'home'
  return <>
    <section className="relative isolate overflow-hidden bg-navy-deep text-white lg:min-h-[clamp(570px,51vw,748px)]">
      <picture className={'hero-photo absolute inset-x-0 overflow-hidden lg:inset-0 ' + (franchise ? 'bottom-28 h-[74%] max-lg:[mask-image:linear-gradient(to_bottom,#000_80%,transparent)] lg:h-full' : 'bottom-0 h-[82%] lg:h-full')}>
        <source media="(min-width: 1024px)" srcSet={'/images/' + folder + '/hero-1280.webp 1280w, /images/' + folder + '/hero-desktop.webp 1536w'} sizes="100vw" />
        <img src={'/images/' + folder + '/hero-mobile.webp'} alt="" width="1536" height="1024" fetchPriority="high" className="size-full object-cover object-[center_70%] lg:object-[center_62%]" />
      </picture>
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-navy-deep via-navy-deep/50 to-transparent lg:bg-linear-to-r lg:from-navy-deep/95 lg:via-navy-deep/35 lg:to-transparent" />
      <div className={container + ' relative flex flex-col pb-9 pt-9 lg:pb-28 lg:pt-[clamp(75px,8vw,130px)]'}>
        <h1 className="max-w-[815px] text-[clamp(2rem,9.25vw,3.3rem)] font-extrabold leading-[1.065] tracking-[-.047em] lg:text-[clamp(3.35rem,5vw,4.5rem)]">
          {franchise ? <>Leve a CVEL’LIMP<br className="hidden lg:block" /> para <span className="text-cyan">sua cidade.</span></> : <>Sua casa renovada.<br /><span className="text-cyan">Sem precisar<br className="hidden lg:block" /> comprar uma máquina.</span></>}
        </h1>
        <p className="hero-copy mt-5 max-w-[525px] text-[clamp(1rem,2.8vw,1.2rem)] leading-[1.35] text-white lg:text-[clamp(1.22rem,1.75vw,1.55rem)]">
          {franchise ? 'Um modelo de locação de máquinas para quem quer empreender com estrutura e autonomia.' : 'Alugue extratoras e lavadoras de alta pressão para cuidar dos seus espaços.'}
        </p>
        <div className={'hero-copy flex flex-wrap items-center gap-x-7 gap-y-2 lg:mt-9 lg:pb-0 ' + (franchise ? 'mt-[clamp(16rem,65vw,28rem)]' : 'mt-6 pb-[clamp(15rem,65vw,26rem)]')}>
          <a className={button + (franchise ? ' max-sm:w-full xl:min-w-[280px]' : ' xl:min-w-[310px]')} href={franchise ? '#contato' : whatsapp(rental)} target={franchise ? undefined : '_blank'} rel={franchise ? undefined : 'noopener noreferrer'}>{franchise ? 'Conhecer a franquia' : 'Quero alugar uma máquina'}</a>
          <a className="inline-flex min-h-12 items-center font-bold text-white underline decoration-2 underline-offset-[7px] hover:text-cyan" href={franchise ? '#modelo' : '#equipamentos'}>{franchise ? 'Entenda o modelo' : 'Conheça os equipamentos'}</a>
        </div>
      </div>
    </section>
    <div className="border-y border-blue/60 bg-[#05213a] text-white">
      <ul className={container + ' grid py-3 sm:grid-cols-3 lg:py-5'}>
        {(franchise ? franchiseBenefits : rentalBenefits).map(([Icon, label]) => <li key={label} className="flex items-center gap-4 border-line-dark px-3 py-2 text-base font-extrabold not-last:border-b sm:justify-center sm:not-last:border-b-0 sm:not-last:border-r xl:text-xl"><Icon size={32} className="shrink-0 text-cyan" aria-hidden="true" />{label}</li>)}
      </ul>
    </div>
  </>
}
