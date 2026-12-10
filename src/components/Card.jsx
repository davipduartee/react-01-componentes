function Card({ imagem, titulo, descricao, preco }) {
  return (
    <article className="card">
      <img src={imagem} alt={titulo} />
      <div className="card-body">
        <h3>{titulo}</h3>
        <p>{descricao}</p>
        <p className="preco">{preco}</p>
      </div>
    </article>
  )
}

export default Card
