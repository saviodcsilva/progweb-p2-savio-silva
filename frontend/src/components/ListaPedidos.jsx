import Acoes from './Acoes';

const moeda = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
const rotulos = { aberto: 'Aberto', pago: 'Pago', cancelado: 'Cancelado' };

export default function ListaPedidos({ itens, clientes, ...acoes }) {
  const nomes = new Map(clientes.map(c => [c.id, c.nome]));
  return (
    <table className="table align-middle mb-0" aria-labelledby="lista">
      <thead>
        <tr>
          {['Pedido', 'Cliente', 'Status', 'Total', 'Ações'].map(t => <th key={t} scope="col">{t}</th>)}
        </tr>
      </thead>
      <tbody>
        {itens.map(p => (
          <tr key={p.id}>
            <th scope="row">#{p.id}</th>
            <td data-label="Cliente">{nomes.get(p.clienteId) ?? 'Cliente #' + p.clienteId}</td>
            <td data-label="Status">{rotulos[p.status]}</td>
            <td data-label="Total">{moeda.format(p.total)}</td>
            <td><Acoes item={p} nome={'pedido ' + p.id} {...acoes} /></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
