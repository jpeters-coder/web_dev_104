/**
 * Homework 7 — Interactive DOM Project
 * All four required parts live in this separate file.
 * No inline onclick handlers. Readable names. No console errors.
 */

(function () {
  // ── Part 1: Button changes content (25 pts) ─────────────────────────────
  var changeMessageBtn = document.querySelector('#change-message-btn');
  var messageDisplay = document.querySelector('#message-display');

  var messages = [
    'Hello! The button worked.',
    'You clicked again — still no page reload.',
    'DOM updates in real time.',
    'Click once more to cycle back.'
  ];
  var messageIndex = 0;

  if (changeMessageBtn && messageDisplay) {
    changeMessageBtn.addEventListener('click', function () {
      messageIndex = (messageIndex + 1) % messages.length;
      messageDisplay.textContent = messages[messageIndex];
    });
  }

  // ── Part 2: Style changes on input (15 pts) ─────────────────────────────
  var colorInput = document.querySelector('#color-input');
  var previewLine = document.querySelector('#preview-line');

  if (colorInput && previewLine) {
    colorInput.addEventListener('input', function () {
      var value = colorInput.value.trim();

      if (value === '') {
        previewLine.textContent = 'Preview text appears here';
        previewLine.style.color = '';
        previewLine.classList.remove('has-text');
      } else {
        previewLine.textContent = value;
        // Change color in real time based on length
        if (value.length < 5) {
          previewLine.style.color = '#38bdf8'; // secondary blue
        } else if (value.length < 12) {
          previewLine.style.color = '#f59e0b'; // accent amber
        } else {
          previewLine.style.color = '#4ade80'; // green
        }
        previewLine.classList.add('has-text');
      }
    });
  }

  // ── Part 3: Dynamic list (15 pts + remove bonus) ────────────────────────
  var taskInput = document.querySelector('#task-input');
  var addTaskBtn = document.querySelector('#add-task-btn');
  var taskList = document.querySelector('#task-list');
  var emptyNote = document.querySelector('#empty-note');

  function updateEmptyNote() {
    if (!emptyNote || !taskList) return;
    emptyNote.hidden = taskList.children.length > 0;
  }

  function addTask() {
    if (!taskInput || !taskList) return;

    var text = taskInput.value.trim();
    if (text === '') return;

    // Build the list item with createElement + appendChild
    var listItem = document.createElement('li');

    var taskText = document.createElement('span');
    taskText.textContent = text;

    var removeBtn = document.createElement('button');
    removeBtn.type = 'button';
    removeBtn.className = 'remove-btn';
    removeBtn.textContent = 'Remove';
    removeBtn.addEventListener('click', function () {
      listItem.remove();
      updateEmptyNote();
    });

    listItem.appendChild(taskText);
    listItem.appendChild(removeBtn);
    taskList.appendChild(listItem);

    taskInput.value = '';
    taskInput.focus();
    updateEmptyNote();
  }

  if (addTaskBtn) {
    addTaskBtn.addEventListener('click', addTask);
  }

  // Also allow Enter key in the input to add a task
  if (taskInput) {
    taskInput.addEventListener('keydown', function (event) {
      if (event.key === 'Enter') {
        event.preventDefault();
        addTask();
      }
    });
  }

  updateEmptyNote();
})();
