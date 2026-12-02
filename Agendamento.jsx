
import { useState } from "react";

function Agendamento() {
  const [form, setForm] = useState({
    nome: "",
    cpf: "",
    telefone: "",
    email: "",
    especialidade: "",
    data: "",
    horario: "",
    observacoes: "",
  });

  const [mensagem, setMensagem] = useState("");

  function handleChange(event) {
    const { name, value } = event.target;

    setForm({
      ...form,
      [name]: value,
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    setMensagem(
      "Solicitação preenchida com sucesso! O envio real será disponibilizado após a integração com o sistema da clínica."
    );
  }

  return (
    <main className="appointment-page">
      <section className="appointment-hero">
        <span className="appointment-label">
          CLÍNICA-ESCOLA INTEGRADA
        </span>

        <h1>Agende seu atendimento</h1>

        <p>
          Preencha seus dados e informe qual atendimento deseja solicitar.
          Mais praticidade para você!
        </p>
      </section>

      <section className="appointment-content">
        <div className="appointment-heading">
          <h2>Solicitação de atendimento</h2>
          <p>
            Informe seus dados nos campos abaixo.
            Os campos marcados com * são obrigatórios.
          </p>
        </div>

        <form
          className="appointment-form"
          onSubmit={handleSubmit}
        >
          <div className="form-section-title">
            <span>01</span>
            <h3>Dados pessoais</h3>
          </div>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Nome completo *</label>
              <input
                type="text"
                name="nome"
                placeholder="Digite seu nome completo"
                value={form.nome}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>CPF *</label>
              <input
                type="text"
                name="cpf"
                placeholder="000.000.000-00"
                value={form.cpf}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Telefone *</label>
              <input
                type="tel"
                name="telefone"
                placeholder="(00) 00000-0000"
                value={form.telefone}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>E-mail</label>
              <input
                type="email"
                name="email"
                placeholder="seuemail@email.com"
                value={form.email}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="form-divider"></div>

          <div className="form-section-title">
            <span>02</span>
            <h3>Dados do atendimento</h3>
          </div>

          <div className="form-grid">
            <div className="form-group full-width">
              <label>Especialidade desejada *</label>

              <select
                name="especialidade"
                value={form.especialidade}
                onChange={handleChange}
                required
              >
                <option value="">Selecione uma especialidade</option>
                <option value="Clinica Medica">Clínica Médica</option>
                <option value="Psicologia">Psicologia</option>
                <option value="Fisioterapia">Fisioterapia</option>
                <option value="Nutricao">Nutrição</option>
                <option value="Outra">Outra / Não sei informar</option>
              </select>
            </div>

            <div className="form-group">
              <label>Data desejada *</label>

              <input
                type="date"
                name="data"
                min={new Date().toLocaleDateString("en-CA")}
                value={form.data}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Horário desejado *</label>

              <select
                name="horario"
                value={form.horario}
                onChange={handleChange}
                required
              >
                <option value="">Selecione um horário</option>
                <option value="08:00">08:00</option>
                <option value="09:00">09:00</option>
                <option value="10:00">10:00</option>
                <option value="11:00">11:00</option>
                <option value="13:00">13:00</option>
                <option value="14:00">14:00</option>
                <option value="15:00">15:00</option>
                <option value="16:00">16:00</option>
              </select>
            </div>

            <div className="form-group full-width">
              <label>Observações</label>

              <textarea
                name="observacoes"
                rows="4"
                placeholder="Alguma informação adicional? (Opcional)"
                value={form.observacoes}
                onChange={handleChange}
              />
            </div>
          </div>

          <div className="appointment-submit">
            <p>
              Ao enviar, você estará solicitando um atendimento.
              A confirmação dependerá da disponibilidade da clínica.
            </p>

            <button type="submit">
              Solicitar atendimento →
            </button>
          </div>

          {mensagem && (
            <div className="appointment-message">
              {mensagem}
            </div>
          )}
        </form>
      </section>
    </main>
  );
}

export default Agendamento;
