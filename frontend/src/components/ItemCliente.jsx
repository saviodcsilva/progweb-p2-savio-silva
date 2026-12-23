import Acoes from './Acoes';

export default function ItemCliente({ cliente, acoes }) {
  return (
    <tr>
      <th scope="row">{cliente.nome}</th>
      <td data-label="E-mail">{cliente.email}</td>
      <td data-label="Telefone">{cliente.telefone || 'Não informado'}</td>
      <td><Acoes item={cliente} nome={cliente.nome} {...acoes} /></td>
    </tr>
  );
}
