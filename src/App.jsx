import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { supabase } from './supabase'
import RotaProtegida from './components/RotaProtegida'

import Login from './pages/Login'
import Dashboard from './pages/Dashboard'
import Produtos from './pages/Produtos'
import NovoProduto from './pages/NovoProduto'
import EditarProduto from './pages/EditarProduto'
import Fornecedores from './pages/Fornecedores'
import NovoFornecedor from './pages/NovoFornecedor'
import EditarFornecedor from './pages/EditarFornecedor'

function App() {
  const [sessao, setSessao] = useState(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    async function verificarSessao() {
      const { data } = await supabase.auth.getSession()
      setSessao(data.session)
      setCarregando(false)
    }

    verificarSessao()

    const { data } = supabase.auth.onAuthStateChange((_evento, sessaoAtual) => {
      setSessao(sessaoAtual)
    })

    return () => {
      data.subscription.unsubscribe()
    }
  }, [])

  if (carregando) {
    return <p style={{ padding: '20px' }}>Carregando sistema...</p>
  }

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />

        <Route
          path="/dashboard"
          element={
            <RotaProtegida sessao={sessao}>
              <Dashboard />
            </RotaProtegida>
          }
        />

        <Route
          path="/produtos"
          element={
            <RotaProtegida sessao={sessao}>
              <Produtos />
            </RotaProtegida>
          }
        />

        <Route
          path="/novoproduto"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoProduto />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarproduto/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarProduto />
            </RotaProtegida>
          }
        />

        <Route
          path="/fornecedores"
          element={
            <RotaProtegida sessao={sessao}>
              <Fornecedores />
            </RotaProtegida>
          }
        />

        <Route
          path="/novofornecedor"
          element={
            <RotaProtegida sessao={sessao}>
              <NovoFornecedor />
            </RotaProtegida>
          }
        />

        <Route
          path="/editarfornecedor/:id"
          element={
            <RotaProtegida sessao={sessao}>
              <EditarFornecedor />
            </RotaProtegida>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
