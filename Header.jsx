import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="site-header">
      <div className="header-container">
        <Link to="/" className="logo">
          <div className="logo-symbol">CE</div>

          <div className="logo-text">
            <strong>Clínica-Escola</strong>
            <span>Integrada</span>
          </div>
        </Link>

        <nav className="main-nav">
          <Link to="/">Início</Link>
          <Link to="/especialidades">Especialidades</Link>
          <Link to="/exames">Exames</Link>
          <Link to="/sobre">Sobre</Link>
        </nav>

        <Link to="/agendamento" className="header-button">
          Agendar atendimento
        </Link>
      </div>
    </header>
  );
}

export default Header;