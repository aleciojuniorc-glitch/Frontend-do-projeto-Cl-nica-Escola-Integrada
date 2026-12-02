
function Sobre() {
  return (
    <main className="about-page">
      <section className="about-hero">
        <span>CONHEÇA NOSSA CLÍNICA</span>
        <h1>Sobre a Clínica-Escola</h1>
        <p>
          Conhecimento, cuidado e compromisso com a comunidade.
        </p>
      </section>

      <section className="about-intro">
        <div className="about-text">
          <span className="about-label">QUEM SOMOS</span>
          <h2>Unindo aprendizado e cuidado com a comunidade</h2>

          <p>
            A Clínica-Escola Integrada é um espaço voltado à prestação
            de serviços de atendimento à comunidade, contribuindo também
            para a formação prática dos estudantes.
          </p>

          <p>
            Por meio de diferentes áreas de atendimento, busca oferecer
            acolhimento, orientação e serviços que contribuam para o
            bem-estar da população.
          </p>
        </div>

        <div className="about-highlight">
          <div className="about-highlight-icon">✦</div>
          <h3>Nosso propósito</h3>
          <p>
            Aproximar a comunidade dos serviços de atendimento e
            proporcionar uma experiência mais acessível e organizada.
          </p>
        </div>
      </section>

      <section className="about-values">
        <div className="about-section-heading">
          <span className="about-label">NOSSOS PRINCÍPIOS</span>
          <h2>O que nos orienta</h2>
          <p>
            Valores que fazem parte da proposta da Clínica-Escola.
          </p>
        </div>

        <div className="about-cards">
          <article className="about-card">
            <div className="about-card-icon">♡</div>
            <h3>Acolhimento</h3>
            <p>
              Atendimento com atenção, respeito e cuidado com cada pessoa.
            </p>
          </article>

          <article className="about-card">
            <div className="about-card-icon">✧</div>
            <h3>Aprendizado</h3>
            <p>
              Integração entre conhecimento acadêmico e experiência prática.
            </p>
          </article>

          <article className="about-card">
            <div className="about-card-icon">◎</div>
            <h3>Acessibilidade</h3>
            <p>
              Busca por informações e serviços mais acessíveis à comunidade.
            </p>
          </article>
        </div>
      </section>

      <section className="about-contact">
        <h2>Precisa de mais informações?</h2>
        <p>
          Consulte nossas especialidades, conheça os exames disponíveis
          ou solicite um atendimento.
        </p>

        <a href="/especialidades">
          Conhecer especialidades →
        </a>
      </section>
    </main>
  );
}

export default Sobre;
