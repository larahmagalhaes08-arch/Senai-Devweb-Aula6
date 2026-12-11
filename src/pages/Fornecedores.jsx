import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import Botao from '../components/Botao'
import './Tabelas.css'

function Fornecedores() {
  const [fornecedores, setFornecedores] = useState([])
  const [carregando, setCarregando] = useState(true)
  const navegar = useNavigate()

  async function buscarFornecedores() {
    setCarregando(true)
    const { data, error } = await supabase
      .from('fornecedores')
      .select('*')
      .order('nome')

    if (error) {
      alert('Erro ao consultar fornecedores: ' + error.message)
    } else {
      setFornecedores(data)
    }
    setCarregando(false)
  }

  useEffect(() => {
    buscarFornecedores()
  }, [])

  async function excluirFornecedor(id) {
    if (!confirm('Deseja realmente excluir este fornecedor?')) return

    const { error } = await supabase
      .from('fornecedores')
      .delete()
      .eq('id', id)

    if (error) {
      alert('Erro ao excluir fornecedor: ' + error.message)
    } else {
      buscarFornecedores()
    }
  }

  return (
    <PaginaLayout>
      <div className="cabecalho-pagina">
        <h1>Fornecedores Cadastrados</h1>
        <Botao onClick={() => navegar('/novofornecedor')}>Novo Fornecedor</Botao>
      </div>

      <table className="tabela-clinica">
        <thead>
          <tr>
            <th>Empresa / Fornecedor</th>
            <th>CNPJ</th>
            <th>Telefone</th>
            <th>Cidade / UF</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carregando ? (
            <tr>
              <td colSpan="5">Carregando fornecedores...</td>
            </tr>
          ) : fornecedores.length === 0 ? (
            <tr>
              <td colSpan="5">Nenhum fornecedor cadastrado.</td>
            </tr>
          ) : (
            fornecedores.map((fornecedor) => (
              <tr key={fornecedor.id}>
                <td>{fornecedor.nome}</td>
                <td>{fornecedor.cnpj || '-'}</td>
                <td>{fornecedor.telefone || '-'}</td>
                <td>{fornecedor.cidade || '-'}</td>
                <td>
                  <button
                    className="botao-acao"
                    onClick={() => navegar(`/editarfornecedor/${fornecedor.id}`)}
                  >
                    Editar
                  </button>
                  <button
                    className="botao-acao botao-excluir"
                    onClick={() => excluirFornecedor(fornecedor.id)}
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

export default Fornecedores
