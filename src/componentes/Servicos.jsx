import { servicos } from '../dados.js'

export default function Servicos() {
  return (
    <section id="servicos" className="secao secao--clara">
      <div className="container">
        <h2>Serviços</h2>
        <ul className="grade grade--servicos">
          {servicos.map((servico) => (
            <li key={servico.id} className="servico">
              <h3>{servico.nome}</h3>
              <p>{servico.descricao}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
