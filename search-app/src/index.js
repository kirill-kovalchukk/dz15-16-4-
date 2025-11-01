import './styles.css';
import resultTemplate from './templates/result.hbs';
import { fetchResults } from './api/api.js';
import { Notify } from '@pnotify/core';
import '@pnotify/core/dist/PNotify.css';
import '@pnotify/core/dist/BrightTheme.css';

const form = document.querySelector('#search-form');
const resultsContainer = document.querySelector('#results');

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const query = e.target.elements.query.value.trim();

  if (!query) {
    Notify.warning('Введіть запит для пошуку!');
    return;
  }

  try {
    const data = await fetchResults(query);

    if (!data) {
      Notify.info('Нічого не знайдено');
      resultsContainer.innerHTML = '';
      return;
    }

    resultsContainer.innerHTML = data.map(resultTemplate).join('');
  } catch (error) {
    Notify.failure('Сталася помилка при запиті!');
    console.error(error);
  }
});

