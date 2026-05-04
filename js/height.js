export function determineHeight(clients) {
  const $clientsTable = document.getElementById('clients-table');

  $clientsTable.style.height = clients.length * 60 + 'px';
}