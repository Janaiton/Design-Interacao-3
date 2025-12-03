import { buscarPersonagem } from './api3.js';
import { buscarTodo } from './api2.js';
import { buscarBancos } from './api4.js';

const container = document.getElementById('resultadoAll');

function montaHtml(personagem, todo, bancos) {
  return `
    <div class="card">
      <h3>SWAPI — Personagem: ${personagem.name}</h3>
      <p>Altura: ${personagem.height} — Peso: ${personagem.mass} — Gênero: ${personagem.gender}</p>
    </div>

    <div class="card">
      <h3>JSONPlaceholder — Todo</h3>
      <p><strong>ID:</strong> ${todo.id} — <strong>Título:</strong> ${todo.title}</p>
      <p>Concluído: ${todo.completed}</p>
    </div>

    <div class="card">
      <h3>BrasilAPI — Alguns bancos (mostrando 5 primeiros)</h3>
      <ul>
        ${bancos.slice(0,5).map(b => `<li>${b.name} — código: ${b.code}</li>`).join('')}
      </ul>
    </div>
  `;
}

async function carregarTudo() {
  container.innerHTML = '<div class="loading">Carregando dados das 3 APIs...</div>';
  try {
    const [pRes, tRes, bRes] = await Promise.all([
      buscarPersonagem(1),
      buscarTodo(1),
      buscarBancos()
    ]);
    
    if (!pRes.ok || !tRes.ok || !bRes.ok) {
      const mensagens = [];
      if (!pRes.ok) mensagens.push('SWAPI: ' + pRes.error);
      if (!tRes.ok) mensagens.push('JSONPlaceholder: ' + tRes.error);
      if (!bRes.ok) mensagens.push('BrasilAPI: ' + bRes.error);
      container.innerHTML = `<div class="error">Problemas nas APIs: <br>${mensagens.join('<br>')}</div>`;
      return;
    }

    container.innerHTML = montaHtml(pRes.data, tRes.data, bRes.data);
  } catch (err) {
    container.innerHTML = `<div class="error">Erro inesperado: ${err.message}</div>`;
  }
}

document.addEventListener('DOMContentLoaded', carregarTudo);
