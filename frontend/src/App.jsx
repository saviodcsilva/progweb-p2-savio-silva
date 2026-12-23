import { Link, Routes, Route } from 'react-router';
import Cabecalho from './components/Cabecalho';
import PaginaClientes from './pages/PaginaClientes';
import PaginaPedidos from './pages/PaginaPedidos';

export default function App() {
  return (
    <>
      <Cabecalho />
      <main className="container pb-5">
        <Routes>
          <Route path="/" element={<PaginaClientes />} />
          <Route path="/pedidos" element={<PaginaPedidos />} />
          <Route path="*" element={
            <section className="painel">
              <h1>Página não encontrada</h1>
              <Link to="/">Voltar para clientes</Link>
            </section>
          } />
        </Routes>
      </main>
    </>
  );
}
