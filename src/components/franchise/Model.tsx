import { body, button, container, heading, Photo, spacing } from '../ui'

export default function Model() {
  return <section id="modelo" className={container + ' ' + spacing + ' grid items-center gap-7 md:grid-cols-[1.12fr_1fr] xl:gap-12'}>
    <Photo src="franchise/modelo" alt="Extratora conceitual junto a um sofá bege, com o bocal sobre o tapete" className="aspect-[1.35] rounded-[20px] md:col-start-1 md:row-start-1 md:row-span-2" />
    <div className="row-start-1 md:col-start-2 md:self-end">
      <h2 className={heading}>Um equipamento.<br /> Novas locações.</h2>
      <p className={body + ' mt-4 text-body'}>O cliente aluga, faz a própria limpeza e devolve a máquina.</p>
      <p className={body + ' mt-2 text-body'}>O equipamento pode voltar a ser alugado.</p>
    </div>
    <a href="#investimento" className={button + ' w-fit self-start md:col-start-2'}>Conheça o modelo</a>
  </section>
}
