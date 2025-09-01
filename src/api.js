export async function getJSON(url, options={}){ const r = await fetch(url, options); if(!r.ok) throw new Error(`HTTP ${r.status}`); return r.json(); }
