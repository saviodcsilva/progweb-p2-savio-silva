import { NavLink } from 'react-router';

export default function Cabecalho() {
  return (
    <header className="bg-primary text-white py-3 mb-4">
      <div className="container d-flex flex-wrap align-items-center justify-content-between gap-3">
        <strong className="h3 fw-bold mb-0">Loja Esportiva</strong>
        <nav aria-label="Principal">
          <NavLink to="/" end>Clientes</NavLink>
          <NavLink to="/pedidos">Pedidos</NavLink>
        </nav>
      </div>
    </header>
  );
}
