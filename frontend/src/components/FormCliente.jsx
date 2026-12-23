import { useEffect, useRef, useState } from 'react';

export default function FormCliente({ item, onSalvar, onCancelar, erro, limparAviso, ocupado }) {
  const [nome, setNome] = useState(item?.nome ?? '');
  const [email, setEmail] = useState(item?.email ?? '');
  const [telefone, setTelefone] = useState(item?.telefone ?? '');
  const campoEmail = useRef(null);
  const campoNome = useRef(null);

  useEffect(() => {
    if (item) campoNome.current.focus();
  }, [item]);

  useEffect(() => {
    if (erro) campoEmail.current.focus();
  }, [erro]);

  async function enviar(evento) {
    evento.preventDefault();
    if (await onSalvar({ nome, email, telefone })) {
      setNome('');
      setEmail('');
      setTelefone('');
    }
  }

  return (
    <form onSubmit={enviar} onChange={limparAviso}>
      <fieldset disabled={ocupado}>
        <label htmlFor="nome">Nome completo</label>
        <input id="nome" ref={campoNome} className="form-control" required autoComplete="name"
          value={nome} onChange={e => setNome(e.target.value)} />
        <label htmlFor="email">E-mail</label>
        <input id="email" ref={campoEmail} className="form-control" required type="email" autoComplete="email"
          value={email} onChange={e => setEmail(e.target.value)}
          aria-invalid={Boolean(erro)} aria-describedby={erro ? 'erro-email' : undefined} />
        {erro && <p id="erro-email" className="erro">{erro.texto}. Use outro endereço.</p>}
        <label htmlFor="telefone">Telefone <span>(opcional)</span></label>
        <input id="telefone" type="tel" autoComplete="tel" className="form-control"
          value={telefone} onChange={e => setTelefone(e.target.value)} />
        <button className="btn btn-primary w-100 mt-4">{item ? 'Salvar alterações' : 'Cadastrar cliente'}</button>
        {item && <button type="button" className="btn btn-outline-secondary mt-2 w-100" onClick={onCancelar}>Cancelar</button>}
      </fieldset>
    </form>
  );
}
