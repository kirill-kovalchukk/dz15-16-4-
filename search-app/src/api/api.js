const BASE_URL = 'https://www.themealdb.com/api/json/v1/1/search.php?s=';

export async function fetchResults(query) {
  try {
    const response = await fetch(`${BASE_URL}${query}`);
    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }
    const data = await response.json();
    return data.meals; 
  } catch (error) {
    console.error('Помилка при запиті:', error);
    throw error;
  }
}

