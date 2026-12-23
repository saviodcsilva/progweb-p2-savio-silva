import ItemCliente from './ItemCliente.jsx';

export default function ListaClientes({ clientes, onRemover }) {
  if (!clientes.length) {
    return <p>Nenhum cliente cadastrado. Preencha o formulário para cadastrar o primeiro.</p>;
  }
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
        {clientes.map((cliente) => (
          <ItemCliente key={cliente.id} cliente={cliente} onRemover={onRemover} />
        ))}
      </tbody>
    </table>
  );
}
