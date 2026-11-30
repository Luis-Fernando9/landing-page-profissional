import { habilidades } from '../dados.js'

export default function Habilidades() {
  return (
    <section id="habilidades" className="secao">
      <div className="container">
        <h2>Habilidades</h2>
        <div className="grade grade--habilidades">
          {habilidades.map((grupo) => (
            <div key={grupo.id} className="grupo">
              <h3>{grupo.grupo}</h3>
              <ul className="etiquetas">
                {grupo.itens.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
