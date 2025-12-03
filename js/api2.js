export async function buscarTodo(id=1) {
  try {
    const resp = await fetch(`https://jsonplaceholder.typicode.com/todos/${id}`);
    if (!resp.ok) throw new Error('Requisição JSONPlaceholder não OK');
    const data = await resp.json();
    return { ok:true, data };
  } catch (err) {
    return { ok:false, error:err.message };
  }
}
