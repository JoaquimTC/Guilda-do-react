import Header from '../components/Header/Header'
import Footer from '../components/Footer/Footer'
import Card from '../components/Card/Card'
import Lista from '../components/Lista/Lista'
import './App.css'

function App() {
  const cartas = [
    {
      id: 1,
      icone: '📜',
      titulo: 'JSX',
      nivel: 'comum',
      descricao: 'Mistura JavaScript e marcação. Lembre: className, não class.',
    },
    {
      id: 2,
      icone: '🧩',
      titulo: 'Componentes',
      nivel: 'raro',
      descricao: 'Funções com letra maiúscula que retornam JSX e se reutilizam.',
    },
    {
      id: 3,
      icone: '🎒',
      titulo: 'Props',
      nivel: 'epico',
      descricao: 'Dados que o componente pai entrega para o filho renderizar.',
    },
    {
      id: 4,
      icone: '⚡',
      titulo: 'Virtual DOM',
      nivel: 'lendario',
      descricao: 'Compara versões da tela e muda só o que realmente mudou.',
    },
  ]

  const inventario = ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Git e GitHub']

  // Fragment (<> </>) mantém um único elemento raiz sem criar uma <div> extra
  return (
    <>
      <Header
        titulo="Guilda do React"
        subtitulo="Nível 1 · Primeira missão: dominar JSX e componentes"
      />

      <main className="conteudo">
        <section>
          <h2>Deck de conceitos</h2>
          <div className="cartas">
            {cartas.map((carta) => (
              <Card
                key={carta.id}
                icone={carta.icone}
                titulo={carta.titulo}
                nivel={carta.nivel}
                descricao={carta.descricao}
              />
            ))}
          </div>
        </section>

        <section>
          <h2>Inventário do aventureiro</h2>
          <Lista itens={inventario} />
        </section>
      </main>

      <Footer texto="Aventureiro: Joaquim · Engenharia da Computação" />
    </>
  )
}

export default App