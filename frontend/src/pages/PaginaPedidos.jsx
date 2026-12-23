import { clienteService } from '../services/clienteService';
import { pedidoService } from '../services/pedidoService';
import Painel from '../components/Painel';
import FormPedido from '../components/FormPedido';
import ListaPedidos from '../components/ListaPedidos';

async function carregar() {
  const [itens, clientes] = await Promise.all([pedidoService.listar(), clienteService.listar()]);
  return { itens, clientes };
}

export default function PaginaPedidos() {
  return (
    <Painel titulo="Pedidos" tipo="pedido" carregar={carregar}
      service={pedidoService} identificar={pedido => '#' + pedido.id}
      Formulario={FormPedido} Lista={ListaPedidos} />
  );
}
