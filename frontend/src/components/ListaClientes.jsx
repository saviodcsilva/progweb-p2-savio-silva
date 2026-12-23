import ItemCliente from './ItemCliente.jsx';

export default function ListaClientes({ itens, onEditar, onRemover, ocupado }) {
  return (
    <table className="table align-middle mb-0" aria-labelledby="lista">
      <thead>
        <tr>
          <th scope="col">Nome</th>
          <th scope="col">E-mail</th>
          <th scope="col">Telefone</th>
          <th scope="col">Ações</th>
        </tr>
      </thead>
      <tbody>
        {itens.map((cliente) => (
          <ItemCliente key={cliente.id} cliente={cliente} acoes={{ onEditar, onRemover, ocupado }} />
        ))}
      </tbody>
    </table>
  );
}
