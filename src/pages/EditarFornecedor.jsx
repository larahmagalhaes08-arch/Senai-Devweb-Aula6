import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarFornecedor() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [nome, setNome] = useState('')
  const [cnpj, setCnpj] = useState('')
  const [telefone, setTelefone] = useState('')
  const [cidade, setCidade] = useState('')

  useEffect(() => {
    async function buscarFornecedor() {
      const { data, error } = await supabase
        .from('fornecedores')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setNome(data.nome)
        setCnpj(data.cnpj || '')
        setTelefone(data.telefone || '')
        setCidade(data.cidade || '')
      }
    }

    buscarFornecedor()
  }, [id])

  async function atualizarFornecedor(e) {
    e.preventDefault()

    if (!nome) {
      alert('Preencha o nome do fornecedor!')
      return
    }

    const { error } = await supabase
      .from('fornecedores')
      .update({
        nome: nome,
        cnpj: cnpj,
        telefone: telefone,
        cidade: cidade
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar fornecedor: ' + error.message)
    } else {
      alert('Fornecedor atualizado com sucesso!')
      navegar('/fornecedores')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Fornecedor</h1>
        <form onSubmit={atualizarFornecedor}>
          <CampoTexto
            label="Razão Social / Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <CampoTexto
            label="CNPJ"
            value={cnpj}
            onChange={(e) => setCnpj(e.target.value)}
            required={false}
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            required={false}
          />
          <CampoTexto
            label="Cidade / UF"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/fornecedores')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarFornecedor
