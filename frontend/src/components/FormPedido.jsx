import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router';

export default function FormPedido({ clientes, item, onSalvar, onCancelar, ocupado, limparAviso }) {
  const [clienteId, setClienteId] = useState(item?.clienteId ?? '');
  const [total, setTotal] = useState(item?.total ?? '');
  const [status, setStatus] = useState(item?.status ?? 'aberto');
  const campoCliente = useRef(null);

  useEffect(() => {
    if (item) campoCliente.current?.focus();
  }, [item]);

  async function enviar(evento) {
    evento.preventDefault();
    if (await onSalvar({ clienteId, total, status })) {
      setClienteId('');
      setTotal('');
      setStatus('aberto');
    }
  }

  if (!clientes.length) return <p>Para registrar um pedido, <Link to="/">cadastre um cliente</Link>.</p>;

  return (
    <form onSubmit={enviar} onChange={limparAviso}>
      <fieldset disabled={ocupado}>
        <label htmlFor="cliente">Cliente</label>
        <select id="cliente" ref={campoCliente} className="form-select" required
          value={clienteId} onChange={e => setClienteId(e.target.value)}>
          <option value="">Selecione um cliente</option>
          {clientes.map(c => <option key={c.id} value={c.id}>{c.nome} · {c.email}</option>)}
        </select>
        <label htmlFor="total">Total (R$)</label>
        <input id="total" type="number" step="0.01" required className="form-control"
          value={total} onChange={e => setTotal(e.target.value)} />
        <label htmlFor="status">Status</label>
        <select id="status" className="form-select" value={status} onChange={e => setStatus(e.target.value)}>
          <option value="aberto">Aberto</option>
          <option value="pago">Pago</option>
          <option value="cancelado">Cancelado</option>
        </select>
        <button className="btn btn-primary w-100 mt-4">{item ? 'Salvar alterações' : 'Registrar pedido'}</button>
        {item && <button type="button" className="btn btn-outline-secondary mt-2 w-100" onClick={onCancelar}>Cancelar</button>}
      </fieldset>
    </form>
  );
}
