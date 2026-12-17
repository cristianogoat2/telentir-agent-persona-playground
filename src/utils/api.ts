export const fetchData = (url: string) => {
  return fetch(url)
    .then(response => response.json())
    .catch(error => console.error('API fetch error:', error));
};