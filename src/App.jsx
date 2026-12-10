import Header from './components/Header'
import Footer from './components/Footer'
import Card from './components/Card'
import Lista from './components/Lista'

const carros = [
  {
    id: 1,
    titulo: 'Toyota Corolla 2024',
    descricao: 'Sedã automático, 2.0 flex, completo.',
    preco: 'R$ 145.000',
    imagem: 'https://placehold.co/400x200/18181b/ffffff?text=Corolla',
  },
  {
    id: 2,
    titulo: 'Honda Civic 2022',
    descricao: 'Sedã esportivo, baixa quilometragem.',
    preco: 'R$ 128.000',
    imagem: 'https://placehold.co/400x200/1e3a8a/ffffff?text=Civic',
  },
  {
    id: 3,
    titulo: 'Toyota Hilux SRX 2024',
    descricao: 'Caminhonete 4x4 diesel, topo de linha.',
    preco: 'R$ 310.000',
    imagem: 'https://placehold.co/400x200/7f1d1d/ffffff?text=Hilux',
  },
]

const servicos = ['Financiamento facilitado', 'Aceitamos seu usado na troca', 'Garantia de 3 meses', 'Vistoria cautelar inclusa']

function App() {
  return (
    <>
      <Header titulo="Garagem DL" subtitulo="Seminovos selecionados em São Luís - MA" />
      <main>
        <h2>Destaques do estoque</h2>
        <section className="grid">
          {carros.map((carro) => (
            <Card
              key={carro.id}
              imagem={carro.imagem}
              titulo={carro.titulo}
              descricao={carro.descricao}
              preco={carro.preco}
            />
          ))}
        </section>
        <h2>Nossos serviços</h2>
        <Lista itens={servicos} />
      </main>
      <Footer texto="Garagem DL - Todos os direitos reservados." />
    </>
  )
}

export default App
