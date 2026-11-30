import { projetos } from '../dados.js'
import CardProjeto from './CardProjeto.jsx'

export default function Projetos() {
  return (
    <section id="projetos" className="secao secao--clara">
      <div className="container">
        <h2>Projetos</h2>
        <div className="grade grade--projetos">
          {projetos.map((projeto) => (
            <CardProjeto key={projeto.id} projeto={projeto} />
          ))}
        </div>
      </div>
    </section>
  )
}
