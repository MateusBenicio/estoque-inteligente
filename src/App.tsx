import './App.css'
import type { Produto } from './types/produto'

function App() {

  const produto: Produto = {
    nome: "Arroz",
    quantidade: 2,
    estoqueMinimo: 3
  }

  const estoqueBaixo = produto.quantidade < produto.estoqueMinimo;


  
  return (
    <>
      <section id="center">
        <div>
          <h1>Estoque Inteligente</h1>
          <p>
            O Estoque Inteligente tem por objetivo resolver os seguintes problemas: dinheiro gasto à toa em itens repetidos, 
            esquecer de comprar itens que estão em falta e produtos estragados.
          </p>
          <h2>Meu estoque</h2>

          <p>
            Produto: {produto.nome} <br />
            Quantidade: {produto.quantidade} <br />
            Estoque mínimo: {produto.estoqueMinimo}
          </p>
          {estoqueBaixo && <p>Estoque baixo: adicione à lista de compras</p>}
        </div>
        
      </section>




    </>
  )
}

export default App
