export function formatDate(date) {
  let dd = date.getDate();
  if (dd < 10) dd = '0' + dd;
  let mm = date.getMonth() + 1;
  if (mm < 10) mm = '0' + mm;
  let yy = date.getFullYear();
  if (yy < 10) yy = '0' + yy;
  return dd + '.' + mm + '.' + yy;
}

export function formatTime(date) {
  let hh = date.getHours();
  if (hh < 10) hh = '0' + hh;
  let mm = date.getMinutes();
  if (mm < 10) mm = '0' + mm;
  return hh + ':' + mm;
}