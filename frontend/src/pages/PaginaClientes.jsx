import { clienteService } from '../services/clienteService';
import Painel from '../components/Painel';
import FormCliente from '../components/FormCliente';
import ListaClientes from '../components/ListaClientes';

async function carregar() {
  return { itens: await clienteService.listar() };
}

export default function PaginaClientes() {
  return (
    <Painel titulo="Clientes" tipo="cliente" carregar={carregar}
      service={clienteService} identificar={cliente => cliente.nome}
      Formulario={FormCliente} Lista={ListaClientes} />
  );
}
