import { body, container, heading, Photo, spacing } from '../ui'

export default function Brand() {
  return <section className={container + ' ' + spacing + ' grid items-center gap-7 md:grid-cols-[.78fr_1fr] xl:gap-12'}>
    <div>
      <h2 className={heading}>A marca por trás do <span className="text-cyan-dark">negócio.</span></h2>
      <p className={body + ' mt-4 text-body'}>A CVEL’LIMP atua com locação de equipamentos em Cascavel, PR, e está preparando sua expansão.</p>
    </div>
    <Photo src="franchise/marca" alt="Extratora conceitual próxima a um sofá, com bocal sobre o tapete" className="aspect-[4/3] rounded-[20px] md:aspect-[1.65]" />
  </section>
}
