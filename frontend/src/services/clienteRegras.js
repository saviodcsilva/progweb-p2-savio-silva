export function prepararCliente(campos, clientes) {
  const nome = campos.nome.trim();
  const email = campos.email.trim();
  const telefone = campos.telefone.trim() || null;

  if (!nome) return { campo: 'nome', texto: 'Informe o nome do cliente.' };
  if (!email) return { campo: 'email', texto: 'Informe o e-mail do cliente.' };
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { campo: 'email', texto: 'Use um e-mail como nome@exemplo.com.' };
  }
  if (clientes.some((c) => c.email.toLowerCase() === email.toLowerCase())) {
    return { campo: 'email', texto: 'E-mail já cadastrado. Use outro endereço.' };
  }
  return { dados: { nome, email, telefone } };
}
