export async function buscarCEP(cep) {
  try {
    const resp = await fetch(`https://brasilapi.com.br/api/cep/v1/${cep}`);
    if (!resp.ok) {
      const text = await resp.text();
      throw new Error(`Erro na requisição CEP: ${resp.status} ${text}`);
    }
    const data = await resp.json();
    return { ok: true, data };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}
