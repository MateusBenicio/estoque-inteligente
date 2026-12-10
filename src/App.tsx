import './App.css'
import type { Produto } from './types/produto'
import { useState, useEffect } from 'react'
import { ListaProdutos } from './components/ListaProdutos'


function formatarNomeProduto(nome: string) {
  const nomeLimpo = nome.trim()
  return nomeLimpo.charAt(0).toUpperCase() + nomeLimpo.slice(1)
}

function App() {

  const [produtos, setProdutos] = useState<Produto[]>(() => {
  const dadosSalvos = localStorage.getItem("produtos")

    if (dadosSalvos === null) {
      return []
    }

  const produtosSalvos: Produto[] = JSON.parse(dadosSalvos)

    return produtosSalvos.map(produto => ({
      ...produto,
      nome: formatarNomeProduto(produto.nome),
    })
    )
  })

  useEffect(() => {localStorage.setItem("produtos", JSON.stringify(produtos))}, [produtos])

  const [produtoEmEdicao, setProdutoEmEdicao] = useState<Produto | null>(null)
  const [abaAtiva, setAbaAtiva] = useState<'estoque' | 'compras'>('estoque')
  const estoqueBaixo = produtos.some(produto => produto.quantidade < produto.estoqueMinimo);
  const produtosAbaixoDoMinimo = produtos.filter(produto => produto.quantidade < produto.estoqueMinimo);

  function removerProduto(produtoRemovido : Produto) {
    setProdutos(listaAnterior => listaAnterior.filter(produto => produto !== produtoRemovido))

    if (produtoEmEdicao === produtoRemovido) {
      setProdutoEmEdicao(null)
    }
  }
  return (
    <>
      <section id="center">
        <div>
          <h1>Estoque Inteligente</h1>
          <p>
            O Estoque Inteligente tem por objetivo resolver os seguintes problemas: dinheiro gasto à toa em itens repetidos, 
            esquecer de comprar itens que estão em falta e produtos estragados.
          </p>

          <button 
          type="button"
          aria-pressed={abaAtiva === 'estoque'} 
          onClick={() => setAbaAtiva('estoque')}>
            Meu Estoque
          </button>

          <button 
          type="button"
          aria-pressed={abaAtiva === 'compras'}
          onClick={() => setAbaAtiva('compras')}>
            Lista de Compras
          </button>

          <section hidden={abaAtiva !== 'estoque'}>
            <h2>Meu estoque</h2>
          

          <form onSubmit={evento => {
            evento.preventDefault()
            const dados = new FormData(evento.currentTarget)
            const quantidade = Number(dados.get("quantidade"))
            const estoqueMinimo = Number (dados.get("estoqueMinimo"))

            const nome = dados.get("produto")
            if (typeof nome !== "string") return

            const novoProduto: Produto = {
              nome: formatarNomeProduto(nome),
              quantidade,
              estoqueMinimo
            }
            
            const nomeParaComparar = novoProduto.nome.trim().toLowerCase()
            const produtoExistente = produtos.some(produto => produto.nome.trim().toLowerCase() === nomeParaComparar)
            
            if (produtoExistente) {
              alert("Esse produto já foi cadastrado.")
              return
            }

            setProdutos(produtosAnteriores => [...produtosAnteriores, novoProduto])

            console.log("Produto adicionado")
            console.log(dados.get("produto"))
            console.log("quantidade: ", dados.get("quantidade"))
            console.log(typeof quantidade)
            console.log("estoqueMinimo: ", dados.get("estoqueMinimo"))
          }}>
            <label
              htmlFor="produto">Produto:
            </label>
            <input id="produto" name="produto" type="text" placeholder="Digite o nome do produto" />
            <label
              htmlFor="quantidade">Quantidade Atual:
            </label>
            <input id="quantidade" name="quantidade" type="number" placeholder="Digite a quantidade do produto" min={0} required/>
            <label
              htmlFor="estoqueMinimo">Estoque Mínimo:
            </label>
            <input id="estoqueMinimo" name="estoqueMinimo" type="number" placeholder="Digite o estoque mínimo do produto" min={0} required/>
            <button type="submit">Adicionar Produto</button>
          </form>



          <p>Produtos cadastrados: {produtos.length}</p>
          <p>Produtos abaixo do mínimo: {produtosAbaixoDoMinimo.length}</p>

          



          {produtoEmEdicao && (
            <form
              key={produtoEmEdicao.nome}
              onSubmit={evento => {
              evento.preventDefault()
            const dados = new FormData(evento.currentTarget)

            const nomeInformado = dados.get("nome")
            if (typeof nomeInformado !== "string" || nomeInformado.trim() === ""){
              alert("informe o nome do produto")
              return
            }

            const nome = formatarNomeProduto(nomeInformado)
            const nomeExistente = produtos.some(
              produto => produto !== produtoEmEdicao && produto.nome.trim().toLowerCase() === nome.toLowerCase()
            )

            if (nomeExistente) {
              alert("Esse produto já foi cadastrado.")
              return
            }


            const quantidade = Number(dados.get("quantidade"))
            const estoqueMinimo = Number (dados.get("estoqueMinimo"))

                setProdutos(listaAnterior => 
              listaAnterior.map(produto => {
                if (produto === produtoEmEdicao){
                  return {...produto, nome, quantidade, estoqueMinimo}
                }
                return produto
              })
            )
            setProdutoEmEdicao(null)
              }}
            >
              <p>Editando {produtoEmEdicao.nome}</p>

              <label>
                Nome do produto
                <input name="nome" defaultValue={produtoEmEdicao.nome} required/>
              </label>

              <label>
                Quantidade atual
                <input
                  name="quantidade"
                  type="number"
                  min={0}
                  required
                  defaultValue={produtoEmEdicao.quantidade}
                  />
              </label>
              <label>
                Estoque mínimo
                <input
                  name="estoqueMinimo"
                  type="number"
                  min={0}
                  required
                  defaultValue={produtoEmEdicao.estoqueMinimo}
                  />
              </label>
              <button type="submit">Salvar</button>
            </form>
          )}
          
          <ListaProdutos
            produtos={produtos}
            aoEditar={produto => setProdutoEmEdicao(produto)}
            aoRemover={removerProduto}
          />
          
          {estoqueBaixo && <p>Estoque baixo: adicione à lista de compras</p>}
          </section>
          <section hidden={abaAtiva !== 'compras'}>
            <h2>Lista de compras</h2>
            <p>Produtos abaixo do mínimo: {produtosAbaixoDoMinimo.length}</p>
          </section>
        </div>
        
      </section>
    </>
  )
}

export default App
