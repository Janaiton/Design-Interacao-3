import { buscarCEP } from './api1.js';

const form = document.getElementById('cepForm');
const cepInput = document.getElementById('cep');
const resultado = document.getElementById('cepResultado');

function limparResultado() {
  resultado.innerHTML = '';
}

function montarCardCep(data) {
  return `
    <div class="card">
      <h3>CEP: ${data.cep}</h3>
      <p><strong>Logradouro:</strong> ${data.street || data.logradouro || '—'}</p>
      <p><strong>Bairro:</strong> ${data.neighborhood || data.bairro || '—'}</p>
      <p><strong>Cidade/UF:</strong> ${data.city || data.localidade || '—'} / ${data.state || data.uf || '—'}</p>
    </div>
  `;
}

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  limparResultado();
  const cep = cepInput.value.trim();
  if (!/^[0-9]{8}$/.test(cep)) {
    resultado.innerHTML = `<div class="error">CEP inválido. Use 8 dígitos numéricos.</div>`;
    return;
  }

  resultado.innerHTML = '<div class="loading">Consultando CEP...</div>';

  try {
    const res = await buscarCEP(cep);
    if (!res.ok) {
      resultado.innerHTML = `<div class="error">Erro: ${res.error}</div>`;
      return;
    }
    resultado.innerHTML = montarCardCep(res.data);
  } catch (err) {
    resultado.innerHTML = `<div class="error">Erro inesperado: ${err.message}</div>`;
  }
});
