export function filter(arr, prop, value) {
  const result = [];

  for (const item of arr) {
    if (String(item[prop]).includes(value) === true) {
      result.push(item);
    }
  }

  return result
}