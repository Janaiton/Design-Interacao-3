export async function buscarPersonagem(id=1) {
  try {
    const resp = await fetch(`https://swapi.dev/api/people/${id}/`);
    if (!resp.ok) throw new Error('SWAPI retornou erro');
    const data = await resp.json();
    return { ok:true, data };
  } catch (err) {
    return { ok:false, error:err.message };
  }
}
