import { api } from '../api.js';

const TIPOS = ['corrente', 'poupanca'];

// É o contaService.js da Semana 4, sem mudar a lógica.
function prepararConta({ tipo, saldo, clienteId }) {
  if (!clienteId) throw new Error('Selecione o cliente.');
  if (!TIPOS.includes(tipo)) throw new Error('Tipo de conta inválido.');
  if (saldo === '' || Number.isNaN(Number(saldo))) {
    throw new Error('Informe o saldo em números.');
  }
  // O formulário só entrega string: convertemos antes de enviar.
  return { tipo, saldo: Number(saldo), clienteId: Number(clienteId) };
}

export function formatarSaldo(saldo) {
  return saldo.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
}

export const contaService = {
  listar() {
    return api.get('/contas');
  },

  async criar(campos) {
    return api.post('/contas', prepararConta(campos));
  },

  remover(id) {
    return api.delete(`/contas/${id}`);
  },
};
