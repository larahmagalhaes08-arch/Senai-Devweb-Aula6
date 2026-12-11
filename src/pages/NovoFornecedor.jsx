import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoFornecedor() {
  const [nome, setNome] = useState('')
  const [cnpj, setCnpj] = useState('')
  const [telefone, setTelefone] = useState('')
  const [cidade, setCidade] = useState('')
  const navegar = useNavigate()

  async function cadastrarFornecedor(e) {
    e.preventDefault()

    if (!nome) {
      alert('Preencha o nome do fornecedor!')
      return
    }

    const { error } = await supabase
      .from('fornecedores')
      .insert({
        nome: nome,
        cnpj: cnpj,
        telefone: telefone,
        cidade: cidade
      })

    if (error) {
      alert('Erro ao cadastrar fornecedor: ' + error.message)
    } else {
      alert('Fornecedor cadastrado com sucesso!')
      navegar('/fornecedores')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Fornecedor</h1>
        <form onSubmit={cadastrarFornecedor}>
          <CampoTexto
            label="Razão Social / Nome"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Distribuidora Aço Forte Ltda"
          />
          <CampoTexto
            label="CNPJ"
            value={cnpj}
            onChange={(e) => setCnpj(e.target.value)}
            placeholder="00.000.000/0001-00"
            required={false}
          />
          <CampoTexto
            label="Telefone"
            value={telefone}
            onChange={(e) => setTelefone(e.target.value)}
            placeholder="(24) 3355-0000"
            required={false}
          />
          <CampoTexto
            label="Cidade / UF"
            value={cidade}
            onChange={(e) => setCidade(e.target.value)}
            placeholder="Resende - RJ"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/fornecedores')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoFornecedor
