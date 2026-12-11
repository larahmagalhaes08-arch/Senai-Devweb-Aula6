import { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CampoTexto from '../components/CampoTexto'
import Botao from '../components/Botao'
import './Formulario.css'

function EditarProduto() {
  const { id } = useParams()
  const navegar = useNavigate()
  const [codigo, setCodigo] = useState('')
  const [nome, setNome] = useState('')
  const [categoria, setCategoria] = useState('')
  const [preco, setPreco] = useState('')
  const [estoque, setEstoque] = useState('')

  useEffect(() => {
    async function buscarProduto() {
      const { data, error } = await supabase
        .from('produtos')
        .select('*')
        .eq('id', id)
        .single()

      if (error) {
        alert('Erro ao carregar dados: ' + error.message)
      } else {
        setCodigo(data.codigo)
        setNome(data.nome)
        setCategoria(data.categoria)
        setPreco(data.preco)
        setEstoque(data.estoque || '')
      }
    }

    buscarProduto()
  }, [id])

  async function atualizarProduto(e) {
    e.preventDefault()

    if (!codigo || !nome || !categoria || !preco) {
      alert('Preencha os campos obrigatórios!')
      return
    }

    const { error } = await supabase
      .from('produtos')
      .update({
        codigo: codigo,
        nome: nome,
        categoria: categoria,
        preco: preco,
        estoque: estoque
      })
      .eq('id', id)

    if (error) {
      alert('Erro ao atualizar material: ' + error.message)
    } else {
      alert('Material atualizado com sucesso!')
      navegar('/produtos')
    }
  }

  return (
    <PaginaLayout>
      <div className="pagina-formulario">
        <h1>Editar Material de Construção</h1>
        <form onSubmit={atualizarProduto}>
          <CampoTexto
            label="Código"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
          />
          <CampoTexto
            label="Nome do Material"
            value={nome}
            onChange={(e) => setNome(e.target.value)}
          />
          <CampoTexto
            label="Categoria"
            value={categoria}
            onChange={(e) => setCategoria(e.target.value)}
          />
          <CampoTexto
            label="Preço Unitário"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
          />
          <CampoTexto
            label="Quantidade em Estoque"
            value={estoque}
            onChange={(e) => setEstoque(e.target.value)}
            required={false}
          />

          <div className="botoes-formulario">
            <Botao type="submit">Salvar Alterações</Botao>
            <Botao type="button" onClick={() => navegar('/produtos')}>Voltar</Botao>
          </div>
        </form>
      </div>
    </PaginaLayout>
  )
}

export default EditarProduto
