import { useEffect } from "react";
import { useState } from 'react';

export default function FormCliente({ onCadastrar, erro, limparAviso }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [telefone, setTelefone] = useState('');

  useEffect(() => {
    if (erro) document.getElementById(erro.campo).focus();
  }, [erro]);

  function enviar(evento) {
    evento.preventDefault();
    if (onCadastrar({ nome, email, telefone })) {
      setNome('');
      setEmail('');
      setTelefone('');
    }
  }

  function mudar(campo, valor, atualizar) {
    atualizar(valor);
    if (!erro || erro.campo === campo) limparAviso();
  }

  return (
    <form onSubmit={enviar} noValidate>
      <label htmlFor="nome">Nome completo</label>
      <input id="nome" className="form-control" autoComplete="name" required
        value={nome} onChange={(e) => mudar('nome', e.target.value, setNome)}
        aria-invalid={erro?.campo === 'nome'}
        aria-describedby={erro?.campo === 'nome' ? 'erro-nome' : undefined} />
      {erro?.campo === 'nome' && <p className="erro" id="erro-nome">{erro.texto}</p>}

      <label htmlFor="email">E-mail</label>
      <input id="email" className="form-control" type="email" autoComplete="email" required
        value={email} onChange={(e) => mudar('email', e.target.value, setEmail)}
        aria-invalid={erro?.campo === 'email'}
        aria-describedby={erro?.campo === 'email' ? 'erro-email' : undefined} />
      {erro?.campo === 'email' && <p className="erro" id="erro-email">{erro.texto}</p>}

      <label htmlFor="telefone">Telefone <span>(opcional)</span></label>
      <input id="telefone" className="form-control" type="tel" autoComplete="tel"
        value={telefone} onChange={(e) => mudar('telefone', e.target.value, setTelefone)} />
      <button className="btn btn-primary w-100 mt-4" type="submit">Cadastrar cliente</button>
    </form>
  );
}
