document.addEventListener('DOMContentLoaded', () => {
  'use strict';

  const list = document.getElementById('todo-list');
  const errorMsg = document.getElementById('error-msg');
  const counter = document.getElementById('counter');
  // ASSUMPTION: adjust these two IDs to match your index.html
  const input = document.getElementById('todo-input') || document.querySelector('input[type="text"]');
  const addBtn = document.getElementById('add-btn') || document.querySelector('button[type="submit"], #add-button');

  let filter = 'all';

  function applyFilter() {
    list.querySelectorAll('li').forEach((li) => {
      const done = li.classList.contains('completed');
      const show =
        filter === 'all' ||
        (filter === 'active' && !done) ||
        (filter === 'done' && done);
      li.hidden = !show;
      li.style.display = show ? '' : 'none';
    });
  }

  function updateCounter() {
    const left = list.querySelectorAll('li:not(.completed)').length;
    counter.textContent = left + ' item(s) left';
  }

  function refresh() {
    applyFilter();
    updateCounter();
  }

  function showError(show) {
    errorMsg.hidden = !show;
    errorMsg.style.display = show ? '' : 'none';
  }

  function addItem() {
    const text = input.value.trim();
    if (!text) {
      showError(true);
      return;
    }
    showError(false);

    const li = document.createElement('li');
    const span = document.createElement('span');
    span.textContent = text;
    const del = document.createElement('button');
    del.className = 'delete-btn';
    del.textContent = 'Delete';
    li.append(span, del);
    list.appendChild(li);

    input.value = '';
    input.focus();
    refresh();
  }

  // Add: button click and Enter key
  if (addBtn) addBtn.addEventListener('click', (e) => { e.preventDefault(); addItem(); });
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') { e.preventDefault(); addItem(); }
  });

  // Event delegation: ONE listener on the list handles toggle + delete
  list.addEventListener('click', (e) => {
    const del = e.target.closest('.delete-btn');
    if (del) {
      del.closest('li').remove();
      refresh();
      return;
    }
    const li = e.target.closest('li');
    if (li && list.contains(li)) {
      li.classList.toggle('completed');
      refresh();
    }
  });

  // Filters
  const filters = { 'filter-all': 'all', 'filter-active': 'active', 'filter-done': 'done' };
  Object.keys(filters).forEach((id) => {
    const btn = document.getElementById(id);
    if (btn) btn.addEventListener('click', () => { filter = filters[id]; refresh(); });
  });

  showError(false);
  refresh();
});// ITCS333 A3 starter — implement the to-do app per README.
// You may wrap everything in a DOMContentLoaded handler or an IIFE.
// Requirements: add / toggle-complete / delete / filter / counter,
// using event delegation on #todo-list.

// TODO: your code here
