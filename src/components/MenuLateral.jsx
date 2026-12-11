import './MenuLateral.css'
import { useNavigate } from 'react-router-dom'
import { supabase } from '../supabase'

function MenuLateral() {
  const navegar = useNavigate()

  async function sair() {
    const { error } = await supabase.auth.signOut()
    if (error) {
      alert('Erro ao sair do sistema!')
      return
    }
    navegar('/')
  }

  return (
    <aside className="menu-lateral">
      <h2>Menu Depósito</h2>
      <ul>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); navegar('/dashboard') }}>
            Dashboard
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); navegar('/produtos') }}>
            Materiais & Estoque
          </a>
        </li>
        <li>
          <a href="#" onClick={(e) => { e.preventDefault(); navegar('/fornecedores') }}>
            Fornecedores
          </a>
        </li>
      </ul>

      <button onClick={sair}>Sair</button>
    </aside>
  )
}

export default MenuLateral
