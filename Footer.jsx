import { Link } from "react-router-dom";

function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-container">

        <div className="footer-brand">
          <Link to="/" className="footer-logo">
            <div className="logo-symbol">CE</div>

            <div className="logo-text">
              <strong>Clínica-Escola</strong>
              <span>Integrada</span>
            </div>
          </Link>

          <p>
            Informação e acesso mais simples para facilitar
            o atendimento dos pacientes.
          </p>
        </div>

        <div className="footer-column">
          <h3>Links rápidos</h3>

          <Link to="/">Início</Link>
          <Link to="/especialidades">Especialidades</Link>
          <Link to="/exames">Exames</Link>
          <Link to="/agendamento">Agendamento</Link>
        </div>

        <div className="footer-column">
          <h3>Atendimento</h3>

          <strong>Segunda a quinta</strong>
          <span>08:00 às 18:00</span>

          <strong>Sexta-feira</strong>
          <span>08:00 às 17:00</span>
        </div>

        <div className="footer-column">
          <h3>Contato</h3>

          <span>Clínica-Escola CEUMA</span>
          <span>São Luís - MA</span>
          <span>(98) 0000-0000</span>
        </div>

      </div>

      <div className="footer-bottom">
        <p>
          © 2026 Clínica-Escola Integrada. Projeto acadêmico.
        </p>
      </div>
    </footer>
  );
}

export default Footer;