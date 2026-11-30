export default function CardProjeto({ projeto }) {
  return (
    <article className="card">
      <img
        className="card__imagem"
        src={projeto.imagem}
        alt={projeto.imagemAlt}
        width="640"
        height="360"
        loading="lazy"
      />
      <div className="card__corpo">
        <h3>{projeto.nome}</h3>
        <p>{projeto.descricao}</p>
        <ul className="etiquetas">
          {projeto.tecnologias.map((tec) => (
            <li key={tec}>{tec}</li>
          ))}
        </ul>
        <div className="card__links">
          <a href={projeto.codigo} target="_blank" rel="noreferrer">
            Código no GitHub
          </a>
          {projeto.online && (
            <a href={projeto.online} target="_blank" rel="noreferrer">
              Ver online
            </a>
          )}
        </div>
      </div>
    </article>
  )
}
