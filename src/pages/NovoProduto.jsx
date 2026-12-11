import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function NovoProduto() {
  const [codigo, setCodigo] = useState('')
  const [nome, setNome] = useState('')
  const [categoria, setCategoria] = useState('')
  const [preco, setPreco] = useState('')
  const [estoque, setEstoque] = useState('')
  const navegar = useNavigate()

  async function cadastrarProduto(e) {
    e.preventDefault()

    if (!codigo || !nome || !categoria || !preco) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('produtos')
      .insert({
        codigo: codigo,
        nome: nome,
        categoria: categoria,
        preco: preco,
        estoque: estoque || '0 un'
      })

    if (error) {
      alert('Erro ao cadastrar material: ' + error.message)
    } else {
      alert('Material cadastrado com sucesso!')
      navegar('/produtos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Novo Material de Construção</h1>
        <form onSubmit={cadastrarProduto}>
          <CampoTexto
            label="Código"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="Ex: MAT-001"
          />
          <CampoTexto
            label="Nome do Material"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
            placeholder="Ex: Cimento CP-II 50kg"
          />
          <CampoTexto
            label="Categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
            placeholder="Ex: Cimento, Hidráulica, Elétrica, Ferragens"
          />
          <CampoTexto
            label="Preço Unitário"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            placeholder="Ex: R$ 36,90"
          />
          <CampoTexto
            label="Quantidade em Estoque"
            value={estoque}
            onChange={(e) => setEstoque(e.target.value)}
            placeholder="Ex: 150 sacos"
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Cadastrar</Botao>
            <Botao type="button" onClick={() => navegar('/produtos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default NovoProduto
