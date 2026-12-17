import { body, container, heading, Photo, spacing } from '../ui'

const subjects = [['sofa', 'Sofá com almofada azul'], ['colchao', 'Colchão acolchoado'], ['carro', 'Banco de carro em tecido escuro']]
export default function Market() {
  return <section className="bg-ice">
    <div className={container + ' ' + spacing}>
      <h2 className={heading}>Acesso em vez de propriedade.</h2>
      <div className="my-6 grid grid-cols-2 gap-3 md:grid-cols-3 lg:my-8 lg:gap-4">
        {subjects.map(([file, alt], index) => <Photo key={file} src={'franchise/mercado-' + file} alt={alt} className={'aspect-[1.25] rounded-[18px] ' + (index === 2 ? 'col-span-2 max-md:aspect-[2.15] md:col-span-1' : '')} />)}
      </div>
      <p className={body + ' max-w-[75ch] text-body'}>O consumidor pode acessar equipamentos profissionais sem precisar comprá-los. A mesma máquina pode atender diferentes clientes em locações sucessivas.</p>
    </div>
  </section>
}
