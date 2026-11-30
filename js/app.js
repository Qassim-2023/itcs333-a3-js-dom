(function () {
  'use strict';

  var started = false;

  function init() {
    if (started) return;
    started = true;

    var list = document.getElementById('todo-list');
    var errorMsg = document.getElementById('error-msg');
    var counter = document.getElementById('counter');
    var input = document.querySelector('input');
    var form = input.closest('form');

    // Find the add button: first button that isn't a filter or delete button
    var addBtn = null;
    var buttons = document.getElementsByTagName('button');
    for (var i = 0; i < buttons.length; i++) {
      var id = buttons[i].id || '';
      if (id.indexOf('filter') !== 0 && !buttons[i].classList.contains('delete-btn')) {
        addBtn = buttons[i];
        break;
      }
    }

    var currentFilter = 'all';

    function refresh() {
      var left = 0;
      for (var j = 0; j < list.children.length; j++) {
        var li = list.children[j];
        var done = li.classList.contains('completed');
        if (!done) left++;
        var show = currentFilter === 'all' ||
          (currentFilter === 'active' && !done) ||
          (currentFilter === 'done' && done);
        li.style.display = show ? '' : 'none';
      }
      counter.textContent = left + ' item(s) left';
    }

    function showError(show) {
  if (show) {
    errorMsg.classList.remove('hidden');
    errorMsg.style.display = '';
    errorMsg.hidden = false;
  } else {
    errorMsg.classList.add('hidden');
    errorMsg.style.display = 'none';
    errorMsg.hidden = true;
  }
    }

    function addItem() {
      var text = input.value.trim();
      if (text === '') {
        showError(true);
        return;
      }
      showError(false);

      var li = document.createElement('li');
      var span = document.createElement('span');
      span.className = 'item-text';
      span.textContent = text;
      var del = document.createElement('button');
      del.className = 'delete-btn';
      del.type = 'button';
      del.textContent = 'Delete';
      li.appendChild(span);
      li.appendChild(del);
      list.appendChild(li);

      input.value = '';
      refresh();
    }

    if (addBtn) {
      addBtn.addEventListener('click', function (e) {
        e.preventDefault();
        addItem();
      });
    }
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') {
        e.preventDefault();
        addItem();
      }
    });
    if (form) {
      form.addEventListener('submit', function (e) {
        e.preventDefault();
        addItem();
      });
    }

    // Event delegation: ONE listener on the list (toggle + delete)
    list.addEventListener('click', function (e) {
      var del = e.target.closest('.delete-btn');
      if (del) {
        list.removeChild(del.closest('li'));
        refresh();
        return;
      }
      var li = e.target.closest('li');
      if (li) {
        li.classList.toggle('completed');
        refresh();
      }
    });

    // Filters
    function setFilter(name) {
      currentFilter = name;
      refresh();
    }
    var fAll = document.getElementById('filter-all');
    var fActive = document.getElementById('filter-active');
    var fDone = document.getElementById('filter-done');
    if (fAll) fAll.addEventListener('click', function () { setFilter('all'); });
    if (fActive) fActive.addEventListener('click', function () { setFilter('active'); });
    if (fDone) fDone.addEventListener('click', function () { setFilter('done'); });

    showError(false);
    refresh();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
