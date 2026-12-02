
import { Link } from "react-router-dom";

const especialidades = [
  {
    nome: "Clínica Médica",
    descricao: "Atendimento e orientação para cuidados gerais com a saúde.",
    icone: "✚",
  },
  {
    nome: "Psicologia",
    descricao: "Atendimento voltado à saúde mental e ao bem-estar.",
    icone: "♡",
  },
  {
    nome: "Fisioterapia",
    descricao: "Cuidados relacionados à mobilidade e à reabilitação.",
    icone: "↗",
  },
  {
    nome: "Nutrição",
    descricao: "Orientações sobre alimentação e hábitos saudáveis.",
    icone: "✳",
  },
];

function Especialidades() {
  return (
    <main className="spec-page">
      <section className="spec-hero">
        <span className="spec-label">CUIDADO E ATENÇÃO</span>
        <h1>Nossas especialidades</h1>
        <p>
          Conheça as áreas de atendimento da Clínica-Escola Integrada
          e encontre as informações necessárias antes de agendar.
        </p>
      </section>

      <section className="spec-content">
        <div className="spec-heading">
          <div>
            <span className="spec-label">ÁREAS DE ATENDIMENTO</span>
            <h2>Como podemos cuidar de você?</h2>
            <p>
              Consulte as especialidades disponíveis e solicite
              seu atendimento.
            </p>
          </div>
        </div>

        <div className="spec-grid">
          {especialidades.map((item) => (
            <article className="spec-card" key={item.nome}>
              <div className="spec-icon">{item.icone}</div>
              <h3>{item.nome}</h3>
              <p>{item.descricao}</p>
              <Link to="/agendamento" className="spec-link">
                Solicitar atendimento →
              </Link>
            </article>
          ))}
        </div>

        <div className="spec-info">
          <div>
            <h3>Precisa de mais informações?</h3>
            <p>
              Entre em contato com a clínica para confirmar
              horários e disponibilidade dos atendimentos.
            </p>
          </div>

          <Link to="/agendamento" className="spec-button">
            Ir para agendamento
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Especialidades;
