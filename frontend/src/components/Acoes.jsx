export default function Acoes({ item, nome, onEditar, onRemover, ocupado }) {
  return (
    <div className="acoes">
      <button disabled={ocupado} className="btn btn-outline-primary btn-sm"
        aria-label={'Editar ' + nome} onClick={() => onEditar(item)}>Editar</button>
      <button disabled={ocupado} className="btn btn-outline-danger btn-sm"
        aria-label={'Remover ' + nome} onClick={() => onRemover(item)}>Remover</button>
    </div>
  );
}
