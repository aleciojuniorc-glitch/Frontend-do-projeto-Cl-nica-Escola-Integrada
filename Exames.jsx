
import { Link } from "react-router-dom";

const exames = [
  {
    nome: "Exames laboratoriais",
    descricao:
      "Consulte informações sobre exames laboratoriais e orientações de atendimento.",
    icone: "✚",
  },
  {
    nome: "Exames de imagem",
    descricao:
      "Confira informações sobre exames de imagem disponíveis na clínica.",
    icone: "▧",
  },
  {
    nome: "Exames clínicos",
    descricao:
      "Conheça os procedimentos e serviços de avaliação clínica.",
    icone: "♡",
  },
  {
    nome: "Outros exames",
    descricao:
      "Consulte a equipe da clínica para conhecer outros exames disponíveis.",
    icone: "＋",
  },
];

function Exames() {
  return (
    <main className="exams-page">
      <section className="exams-hero">
        <span className="exams-label">INFORMAÇÃO E CUIDADO</span>
        <h1>Exames disponíveis</h1>
        <p>
          Encontre informações sobre os exames e consulte a clínica
          para saber mais sobre disponibilidade e agendamento.
        </p>
      </section>

      <section className="exams-content">
        <div className="exams-heading">
          <span className="exams-label">CONSULTE OS SERVIÇOS</span>
          <h2>Informações sobre exames</h2>
          <p>
            Acesse as informações e saiba como solicitar seu atendimento.
          </p>
        </div>

        <div className="exams-grid">
          {exames.map((exame) => (
            <article className="exam-card" key={exame.nome}>
              <div className="exam-icon">{exame.icone}</div>
              <h3>{exame.nome}</h3>
              <p>{exame.descricao}</p>

              <Link to="/agendamento">
                Consultar atendimento →
              </Link>
            </article>
          ))}
        </div>

        <div className="exams-notice">
          <div>
            <h3>Tem dúvidas sobre algum exame?</h3>
            <p>
              Entre em contato com a clínica para confirmar
              disponibilidade, horários e orientações necessárias.
            </p>
          </div>

          <Link to="/sobre" className="exams-button">
            Informações da clínica
          </Link>
        </div>
      </section>
    </main>
  );
}

export default Exames;
