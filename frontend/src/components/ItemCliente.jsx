export default function ItemCliente({ cliente, onRemover }) {
  return (
    <tr>
      <th scope="row">{cliente.nome}</th>
      <td>{cliente.email}</td>
      <td>{cliente.telefone || 'Não informado'}</td>
      <td>
        <button type="button" className="btn btn-outline-danger btn-sm"
          aria-label={`Remover ${cliente.nome}`} onClick={() => onRemover(cliente)}>
          Remover
        </button>
      </td>
    </tr>
  );
}
