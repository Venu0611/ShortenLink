const API_BASE = 'http://localhost:8080/api/links';

async function handleResponse(response) {
  const contentType = response.headers.get('content-type');
  const isJson = contentType && contentType.includes('application/json');

  if (!response.ok) {
    const body = isJson ? await response.json() : await response.text();
    const message = body && body.message ? body.message : body || `Request failed with status ${response.status}`;
    throw new Error(message);
  }

  if (response.status === 204) {
    return { success: true };
  }

  return isJson ? response.json() : response.text();
}

export async function createShortUrl(originalUrl) {
  return handleResponse(
    await fetch(API_BASE, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ originalUrl }),
    })
  );
}

export async function fetchHistory() {
  return handleResponse(await fetch(API_BASE, { method: 'GET' }));
}

export async function getShortUrlById(id) {
  return handleResponse(await fetch(`${API_BASE}/${id}`, { method: 'GET' }));
}

export async function updateShortUrl(id, updates) {
  return handleResponse(
    await fetch(`${API_BASE}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(updates),
    })
  );
}

export async function deleteShortUrl(id) {
  return handleResponse(
    await fetch(`${API_BASE}/${id}`, {
      method: 'DELETE',
    })
  );
}