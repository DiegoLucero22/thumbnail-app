'use strict';

const button = document.getElementById('pick');
const status = document.getElementById('status');

button.addEventListener('click', async () => {
  button.disabled = true;
  status.textContent = 'Working…';
  try {
    const result = await window.thumbnails.pickAndCreate();
    if (result.canceled) status.textContent = '';
    else if (result.error) status.textContent = `Error: ${result.error}`;
    else status.textContent = `Saved: ${result.target}`;
  } catch (err) {
    status.textContent = `Error: ${err.message}`;
  } finally {
    button.disabled = false;
  }
});
