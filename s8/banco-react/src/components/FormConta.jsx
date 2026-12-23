import { useState } from 'react';

// A entidade "filha": a conta pertence a um cliente.
// O <select> é controlado como um input: value e onChange.
export default function FormConta({ clientes, onSalvar }) {
  const [clienteId, setClienteId] = useState('');
  const [tipo, setTipo] = useState('corrente');
  const [saldo, setSaldo] = useState('');
  const [salvando, setSalvando] = useState(false);

  async function handleSubmit(evento) {
    evento.preventDefault();
    setSalvando(true);
    const deuCerto = await onSalvar({ clienteId, tipo, saldo });
    setSalvando(false);
    if (deuCerto) {
      setClienteId('');
      setTipo('corrente');
      setSaldo('');
    }
  }

  if (clientes.length === 0) {
    return <p className="text-muted mb-0">Cadastre um cliente antes de abrir uma conta.</p>;
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <div className="mb-3">
        <label htmlFor="conta-cliente" className="form-label">Cliente</label>
        <select
          id="conta-cliente"
          className="form-select"
          value={clienteId}
          onChange={(evento) => setClienteId(evento.target.value)}
        >
          <option value="">Selecione…</option>
          {clientes.map((cliente) => (
            <option key={cliente.id} value={cliente.id}>{cliente.nome}</option>
          ))}
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="conta-tipo" className="form-label">Tipo</label>
        <select
          id="conta-tipo"
          className="form-select"
          value={tipo}
          onChange={(evento) => setTipo(evento.target.value)}
        >
          <option value="corrente">Corrente</option>
          <option value="poupanca">Poupança</option>
        </select>
      </div>
      <div className="mb-3">
        <label htmlFor="conta-saldo" className="form-label">Saldo inicial (R$)</label>
        <input
          id="conta-saldo"
          type="text"
          className="form-control"
          inputMode="decimal"
          value={saldo}
          onChange={(evento) => setSaldo(evento.target.value)}
        />
      </div>
      <button type="submit" className="btn btn-primary" disabled={salvando}>
        {salvando ? 'Salvando…' : 'Abrir conta'}
      </button>
    </form>
  );
}
