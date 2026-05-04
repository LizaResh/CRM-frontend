const url = 'https://crm-backend-y4ut.onrender.com';

export async function serverAddClients(obj) {
  let response = await fetch(url + '/api/clients', {
    method: "POST",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(obj),
  });

  let data = await response.json();
  return data
}

export async function serverGetClients() {
  let response = await fetch(url + '/api/clients', {
    method: "GET",
    headers: {
      'Content-Type': 'application/json'
    }
  });

  let data = await response.json();
  return data
}

export async function serverGetClientsId(id) {
  let response = await fetch(url + '/api/clients/' + id, {
    method: "GET",
    headers: {
      'Content-Type': 'application/json'
    }
  });

  let data = await response.json();
  return data
}

export async function serverUpdateClients(obj, id) {
  let response = await fetch(url + '/api/clients/' + id, {
    method: "PATCH",
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(obj)
  });

  let data = await response.json();
  return data
}

export async function serverDeleteClients(id) {
  let response = await fetch(url + '/api/clients/' + id, {
    method: "DELETE",
  });

  let data = await response.json();
  return data
}
