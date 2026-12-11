import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Produtos() {
  const [produtos, setProdutos] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarProdutos() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('produtos')
      .select('*')
      .order('nome')

    if (error) {
      alert('Erro ao consultar materiais: ' + error.message)
    } else {
      setProdutos(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarProdutos()
  }, [])

  async function excluirProduto(id) {
    if (!confirm('Deseja realmente excluir este material?')) return

    const { error } = await supabase
      .from('produtos')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir material: ' + error.message)
    } else {
      buscarProdutos()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Materiais de Construção</h1>
        <Botao onClick={() => navegar('/novoproduto')}>Novo Material</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Código</th>
            <th>Material</th>
            <th>Categoria</th>
            <th>Preço Unitário</th>
            <th>Estoque</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="6">Carregando materiais...</td>
            </tr>
          ) : produtos.length === 0 ? (
            <tr>
              <td colSpan="6">Nenhum material cadastrado.</td>
            </tr>
          ) : (
            produtos.map((produto) => (
              <tr key={produto.id}>
                <td>{produto.codigo}</td>
                <td>{produto.nome}</td>
                <td>{produto.categoria}</td>
                <td>{produto.preco}</td>
                <td>{produto.estoque || '0 un'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarproduto/${produto.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirProduto(produto.id)}
                  >
                    Excluir
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </PaginaLayout>
  )
}

export default Produtos
