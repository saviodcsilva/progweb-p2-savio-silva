import { useRef, useState } from 'react';
import Cabecalho from './components/Cabecalho.jsx';
import Aviso from './components/Aviso.jsx';
import FormCliente from './components/FormCliente.jsx';
import ListaClientes from './components/ListaClientes.jsx';
import { clientesIniciais } from './data/clientes.js';
import { prepararCliente } from './services/clienteRegras.js';

export default function App() {
  const [clientes, setClientes] = useState(clientesIniciais);
  const [aviso, setAviso] = useState(null);
  const tituloLista = useRef(null);

  function cadastrar(campos) {
    const resultado = prepararCliente(campos, clientes);
    if (!resultado.dados) {
      setAviso({ tipo: 'erro', ...resultado });
      return false;
    }
    const id = Math.max(0, ...clientes.map((c) => c.id)) + 1;
    setClientes([...clientes, { id, ...resultado.dados }]);
    setAviso({ tipo: 'sucesso', texto: `cliente ${resultado.dados.nome} cadastrado.` });
    return true;
  }

  function remover(cliente) {
    if (!window.confirm(`Remover ${cliente.nome} da lista de clientes?`)) return;
    setClientes(clientes.filter((c) => c.id !== cliente.id));
    setAviso({ tipo: 'sucesso', texto: `cliente ${cliente.nome} removido.` });
    tituloLista.current.focus();
  }

  return (
    <>
      <Cabecalho titulo="Loja Esportiva" subtitulo="Cadastro de clientes" />
      <main className="container">
        <Aviso aviso={aviso} />
        <div className="row g-4">
          <section className="col-xl-4" aria-labelledby="novo">
            <div className="painel">
              <h2 id="novo">Novo cliente</h2>
              <FormCliente onCadastrar={cadastrar}
                erro={aviso?.tipo === 'erro' ? aviso : null}
                limparAviso={() => setAviso(null)} />
            </div>
          </section>
          <section className="col-xl-8" aria-labelledby="lista">
            <div className="painel">
              <h2 id="lista" ref={tituloLista} tabIndex={-1}>
                Clientes <span className="contador">{clientes.length}</span>
              </h2>
              <ListaClientes clientes={clientes} onRemover={remover} />
            </div>
          </section>
        </div>
        <p className="nota">Dados de demonstração. Ao recarregar a página, a lista original será restaurada.</p>
      </main>
    </>
  );
}
