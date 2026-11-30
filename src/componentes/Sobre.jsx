import { sobre, pessoa } from '../dados.js'

export default function Sobre() {
  return (
    <section id="sobre" className="secao">
      <div className="container container--estreito">
        <h2>Sobre mim</h2>
        <p className="sobre__texto">{sobre.paragrafo}</p>
        <p className="sobre__cidade">{pessoa.cidade}</p>
      </div>
    </section>
  )
}
