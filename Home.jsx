import { Link } from "react-router-dom";

function Home() {
  return (
    <div className="home">
      {/* HERO */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <span className="eyebrow">CLÍNICA-ESCOLA INTEGRADA</span>

            <h1>
              Cuidado que
              <br />
              aproxima.
            </h1>

            <p>
              Encontre informações sobre especialidades, exames, horários e
              atendimento da clínica de forma simples e acessível.
            </p>

            <div className="hero-buttons">
              <Link to="/agendamento" className="btn-primary">
                Agendar atendimento
              </Link>

              <Link to="/especialidades" className="btn-secondary">
                Ver especialidades
              </Link>
            </div>
          </div>

          <div className="hero-card">
            <div className="plus-icon">+</div>

            <h2>Atendimento mais acessível</h2>

            <p>
              Consulte informações antes de sair de casa e facilite o início
              do seu atendimento.
            </p>

            <div className="hero-info">
              <div>
                <strong>Informação</strong>
                <span>Especialidades e exames</span>
              </div>

              <div>
                <strong>Praticidade</strong>
                <span>Cadastro e agendamento</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SERVIÇOS */}
      <section className="services">
        <div className="section-header">
          <span className="eyebrow">ENCONTRE O QUE PRECISA</span>

          <h2>Como podemos ajudar?</h2>

          <p>
            Acesse rapidamente os principais serviços da clínica.
          </p>
        </div>

        <div className="service-grid">
          <div className="service-card">
            <div className="service-icon">✦</div>

            <h3>Especialidades</h3>

            <p>
              Consulte as áreas de atendimento disponíveis na clínica.
            </p>

            <Link to="/especialidades">
              Ver especialidades →
            </Link>
          </div>

          <div className="service-card">
            <div className="service-icon">▣</div>

            <h3>Exames</h3>

            <p>
              Consulte os exames disponíveis e suas informações.
            </p>

            <Link to="/exames">
              Ver exames →
            </Link>
          </div>

          <div className="service-card">
            <div className="service-icon">▦</div>

            <h3>Agendamento</h3>

            <p>
              Solicite seu atendimento de maneira rápida e simples.
            </p>

            <Link to="/agendamento">
              Agendar →
            </Link>
          </div>

          <div className="service-card">
            <div className="service-icon">♙</div>

            <h3>Cadastro</h3>

            <p>
              Cadastre seus dados antes de ir até a clínica.
            </p>

            <Link to="/cadastro">
              Fazer cadastro →
            </Link>
          </div>
        </div>
      </section>

      {/* SOBRE A SOLUÇÃO */}
      <section className="access-section">
        <div className="access-content">
          <div>
            <span className="eyebrow">MAIS PRATICIDADE</span>

            <h2>
              Resolva o que puder
              <br />
              antes de sair de casa.
            </h2>

            <p>
              Tenha acesso às principais informações da clínica, faça seu
              cadastro e solicite um atendimento de forma mais simples.
            </p>
          </div>

          <div className="access-box">
            <span>01</span>
            <strong>Consulte</strong>
            <p>Veja especialidades, exames e informações.</p>

            <span>02</span>
            <strong>Cadastre-se</strong>
            <p>Informe seus dados de forma prática.</p>

            <span>03</span>
            <strong>Agende</strong>
            <p>Solicite seu atendimento.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;