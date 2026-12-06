import './Card.css'

const NOMES_NIVEL = {
  comum: 'Comum',
  raro: 'Rara',
  epico: 'Épica',
  lendario: 'Lendária',
}

function Card({ icone, titulo, descricao, nivel }) {
  return (
    <article className={`card card--${nivel}`}>
      <span className="card__icone" aria-hidden="true">{icone}</span>
      <h3>{titulo}</h3>
      <p>{descricao}</p>
      <span className="card__nivel">{NOMES_NIVEL[nivel]}</span>
    </article>
  )
}

export default Card