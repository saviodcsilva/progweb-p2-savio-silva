import { useEffect, useRef, useState } from 'react';
import Aviso from './Aviso';

export default function Painel({ titulo, tipo, carregar, service, identificar, Formulario, Lista }) {
  const [itens, setItens] = useState([]);
  const [clientes, setClientes] = useState([]);
  const [estado, setEstado] = useState('carregando');
  const [erro, setErro] = useState('');
  const [tentativa, setTentativa] = useState(0);
  const [aviso, setAviso] = useState(null);
  const [editando, setEditando] = useState(null);
  const [ocupado, setOcupado] = useState(false);
  const lista = useRef(null);

  useEffect(() => {
    document.title = titulo + ' | Loja Esportiva';
    let ignorar = false;
    carregar().then(dados => {
      if (ignorar) return;
      setItens(dados.itens);
      setClientes(dados.clientes ?? []);
      setEstado('pronto');
    }).catch(e => {
      if (ignorar) return;
      setErro(e.message);
      setEstado('erro');
    });
    return () => { ignorar = true; };
  }, [tentativa, carregar, titulo]);

  function editar(item) {
    setAviso(null);
    setEditando(item);
    if (!item) lista.current.focus();
  }

  async function salvar(campos) {
    setOcupado(true);
    try {
      const salvo = editando
        ? await service.atualizar(editando.id, campos)
        : await service.criar(campos);
      setItens(atuais => editando
        ? atuais.map(i => i.id === salvo.id ? salvo : i)
        : [...atuais, salvo]);
      const acao = editando ? 'atualizado' : 'cadastrado';
      setAviso({ tipo: 'sucesso', texto: tipo + ' ' + identificar(salvo) + ' ' + acao + '.' });
      setEditando(null);
      lista.current?.focus();
      return true;
    } catch (e) {
      const duplicado = /UNIQUE constraint failed: clientes.email/i.test(e.message);
      const texto = duplicado ? 'Já existe um cliente cadastrado com este e-mail' : e.message;
      setAviso({ tipo: 'erro', texto, campo: /e-?mail/i.test(texto) ? 'email' : null });
      return false;
    } finally {
      setOcupado(false);
    }
  }

  async function remover(item) {
    if (!window.confirm('Remover ' + identificar(item) + '?')) return;
    setOcupado(true);
    try {
      await service.remover(item.id);
      setItens(atuais => atuais.filter(i => i.id !== item.id));
      if (editando?.id === item.id) setEditando(null);
      setAviso({ tipo: 'sucesso', texto: tipo + ' ' + identificar(item) + ' removido.' });
    } catch (e) {
      setAviso({ tipo: 'erro', texto: e.message });
    } finally {
      setOcupado(false);
      lista.current?.focus();
    }
  }

  return (
    <>
      <h1 className="h3 fw-bold mb-4">{titulo}</h1>
      <Aviso aviso={aviso} />
      {estado === 'carregando' && <p className="painel" role="status">Carregando {titulo.toLowerCase()}…</p>}
      {estado === 'erro' && (
        <section className="painel">
          <p role="alert">{erro}</p>
          <button className="btn btn-primary" onClick={() => {
            setEstado('carregando');
            setTentativa(t => t + 1);
          }}>Tentar de novo</button>
        </section>
      )}
      {estado === 'pronto' && (
        <div className="row g-4">
          <section className="col-xl-4">
            <div className="painel">
              <h2>{editando ? 'Editar ' : 'Novo '}{tipo}</h2>
              <Formulario key={editando?.id ?? 'novo'} item={editando} clientes={clientes}
                onSalvar={salvar} onCancelar={() => editar(null)} ocupado={ocupado}
                erro={aviso?.campo ? aviso : null} limparAviso={() => setAviso(null)} />
            </div>
          </section>
          <section className="col-xl-8">
            <div className="painel">
              <h2 id="lista" ref={lista} tabIndex={-1}>Lista de {titulo.toLowerCase()} <span className="contador">{itens.length}</span></h2>
              {itens.length
                ? <Lista itens={itens} clientes={clientes} onEditar={editar} onRemover={remover} ocupado={ocupado} />
                : <p role="status">Nenhum {tipo} cadastrado.</p>}
            </div>
          </section>
        </div>
      )}
    </>
  );
}
