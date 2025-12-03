export async function buscarBancos() {
  try {
    const resp = await fetch('https://brasilapi.com.br/api/banks/v1');
    if (!resp.ok) throw new Error('BrasilAPI bancos retornou erro');
    const data = await resp.json();
    return { ok:true, data };
  } catch (err) {
    return { ok:false, error:err.message };
  }
}
