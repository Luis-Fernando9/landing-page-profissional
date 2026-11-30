import { contatos } from '../dados.js'

export default function Contato() {
  return (
    <section id="contato" className="secao secao--escura">
      <div className="container container--estreito">
        <h2>Contato</h2>
        <p className="contato__intro">
          Quer conversar sobre um estágio ou um projeto? Escreva para mim.
        </p>
        <ul className="contatos">
          {contatos.map((contato) => (
            <li key={contato.id}>
              <span>{contato.nome}</span>
              <a href={contato.href} target="_blank" rel="noreferrer">
                {contato.texto}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
