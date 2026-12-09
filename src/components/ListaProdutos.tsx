import type { Produto } from '../types/produto';

type ListaProdutosProps = {
    produtos : Produto []
    aoEditar: (produto: Produto) => void
    aoRemover: (produto: Produto) => void
}

export function ListaProdutos({ produtos, aoEditar, aoRemover }: ListaProdutosProps) {
    return (
        <>
            {produtos.map(produto => (
                <p key={produto.nome}>
                    Produto: {produto.nome} <br />
                    Quantidade: {produto.quantidade} <br />
                    Estoque mínimo: {produto.estoqueMinimo}
                    <button type="button" onClick={() => aoEditar(produto)}>
                        Editar
                    </button>
                    <button type="button" onClick={() => aoRemover(produto)}>
                        Remover
                    </button>
                </p>
            ))}
        </>
    )
}