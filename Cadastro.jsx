
import { useState } from "react";

function Cadastro() {
  const [form, setForm] = useState({
    nome: "",
    cpf: "",
    nascimento: "",
    telefone: "",
    email: "",
    endereco: "",
    senha: "",
    confirmarSenha: "",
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

    if (form.senha !== form.confirmarSenha) {
      setMensagem("As senhas não coincidem. Verifique os campos.");
      return;
    }

    setMensagem(
      "Dados preenchidos com sucesso! O cadastro será integrado ao sistema da clínica posteriormente."
    );
  }

  return (
    <main className="register-page">
      <section className="register-hero">
        <span>CLÍNICA-ESCOLA INTEGRADA</span>
        <h1>Cadastro de paciente</h1>
        <p>
          Faça seu cadastro de maneira simples e tenha mais
          praticidade para solicitar seus atendimentos.
        </p>
      </section>

      <section className="register-content">
        <div className="register-heading">
          <h2>Seus dados pessoais</h2>
          <p>Preencha as informações abaixo para solicitar seu cadastro.</p>
        </div>

        <form className="register-form" onSubmit={handleSubmit}>
          <div className="form-section-title">
            <span>01</span>
            <h3>Informações pessoais</h3>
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
              <label>Data de nascimento *</label>
              <input
                type="date"
                name="nascimento"
                value={form.nascimento}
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

            <div className="form-group">
              <label>E-mail *</label>
              <input
                type="email"
                name="email"
                placeholder="seuemail@email.com"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group full-width">
              <label>Endereço *</label>
              <input
                type="text"
                name="endereco"
                placeholder="Rua, número, bairro e cidade"
                value={form.endereco}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="form-divider"></div>

          <div className="form-section-title">
            <span>02</span>
            <h3>Criação de acesso</h3>
          </div>

          <div className="form-grid">
            <div className="form-group">
              <label>Senha *</label>
              <input
                type="password"
                name="senha"
                placeholder="Crie uma senha"
                value={form.senha}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label>Confirmar senha *</label>
              <input
                type="password"
                name="confirmarSenha"
                placeholder="Digite a senha novamente"
                value={form.confirmarSenha}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          <div className="register-submit">
            <p>
              Confira seus dados antes de enviar a solicitação.
              O cadastro real dependerá da integração com o sistema da clínica.
            </p>

            <button type="submit">
              Solicitar cadastro →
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

export default Cadastro;
