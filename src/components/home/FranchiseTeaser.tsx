import { body, button, container, heading, Photo, spacing } from '../ui'

export default function FranchiseTeaser() {
  return <section className="relative isolate bg-navy-deep text-white lg:min-h-[500px]">
    <Photo src="home/franquia-teaser" className="absolute inset-0 -z-20 hidden size-full object-[center_60%] md:block" />
    <div className="absolute inset-0 -z-10 hidden bg-linear-to-r from-navy-deep/90 via-navy-deep/30 to-transparent md:block" />
    <div className={container + ' ' + spacing}>
      <div className="max-w-[525px] md:w-[52%]">
        <h2 className={heading}>Um novo negócio começa com uma <span className="text-cyan">ideia simples.</span></h2>
        <p className={body + ' mt-4 max-w-[24ch] text-muted-dark'}>Conheça o modelo de franquia CVEL’LIMP.</p>
        <a className={button + ' mt-6'} href="/franquia">Conhecer a franquia</a>
      </div>
    </div>
    <Photo src="franchise/hero-mobile" className="aspect-[1.3] object-[center_83%] md:hidden" />
  </section>
}
