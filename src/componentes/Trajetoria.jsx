import { trajetoria } from '../dados.js'

export default function Trajetoria() {
  return (
    <section id="trajetoria" className="secao">
      <div className="container container--estreito">
        <h2>Trajetória</h2>
        <ol className="linha">
          {trajetoria.map((marco) => (
            <li key={marco.id}>
              <h3>{marco.marco}</h3>
              <p>{marco.descricao}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
