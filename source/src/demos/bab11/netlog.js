// Mencatat setiap fetch untuk ditampilkan di panel (pengganti tab Network)
export const lines = [];
const realFetch = window.fetch.bind(window);
let count = 0;

export async function loggedFetch(url, options = {}) {
  count += 1;
  if (count > 30) {
    // rem darurat untuk step "loop"
    return new Promise(() => {});
  }
  const label = `${options.method || 'GET'} ${new URL(url).pathname}${options.body ? ' ' + short(options.body) : ''}`;
  try {
    const response = await realFetch(url, options);
    lines.push(`${label} → ${response.status}`);
    return response;
  } catch (error) {
    lines.push(`${label} → gagal: ${error.message}`);
    throw error;
  }
}

// Ringkas body JSON: hanya id tempat yang dikirim
function short(body) {
  const data = JSON.parse(body);
  const list = Array.isArray(data) ? data : data.places;
  const ids = '[' + list.map((p) => p.id).join(',') + ']';
  return Array.isArray(data) ? ids : `{places:${ids}}`;
}
