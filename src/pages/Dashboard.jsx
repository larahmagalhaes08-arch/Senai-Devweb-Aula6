import { useState, useEffect } from 'react'
import { supabase } from '../supabase'
import PaginaLayout from '../components/PaginaLayout'
import CartaoIndicador from '../components/CartaoIndicador'
import './Dashboard.css'

function Dashboard() {
  const [totalProdutos, setTotalProdutos] = useState(0)
  const [totalFornecedores, setTotalFornecedores] = useState(0)

  useEffect(() => {
    async function carregarIndicadores() {
      const { count: qtdProdutos } = await supabase
        .from('produtos')
        .select('*', { count: 'exact', head: true })

      const { count: qtdFornecedores } = await supabase
        .from('fornecedores')
        .select('*', { count: 'exact', head: true })

      setTotalProdutos(qtdProdutos || 0)
      setTotalFornecedores(qtdFornecedores || 0)
    }

    carregarIndicadores()
  }, [])

  return (
    <PaginaLayout>
      <h2>Painel Geral do Depósito</h2>
      <p>Bem-vindo ao sistema de controle de materiais de construção, estoque e fornecedores.</p>

      <div className="indicadores">
        <CartaoIndicador titulo="Materiais Cadastrados" valor={totalProdutos} />
        <CartaoIndicador titulo="Fornecedores Ativos" valor={totalFornecedores} />
        <CartaoIndicador titulo="Entregas Programadas" valor="14" />
      </div>
    </PaginaLayout>
  )
}

export default Dashboard
