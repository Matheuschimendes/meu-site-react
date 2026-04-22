import { Link } from "react-router-dom";

export default function Header() {
  return (
    <header>
      <h1>Meu Site</h1>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">Sobre</Link>
        <Link to="/contact">Contato</Link>
        <Link to="/users">Usuários</Link>
      </nav>
    </header>
  )
}