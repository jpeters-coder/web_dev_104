/**
 * Milestone 4 – DOM Interaction + Form Validation
 * Uses querySelector / addEventListener, lives in a separate JS file,
 * and works from the keyboard (Tab, Enter, Space).
 */

(function () {
  // ── Question 1: Nav toggle ──────────────────────────────────────────────
  var toggle = document.querySelector('#nav-toggle');
  var nav = document.querySelector('#site-nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var isOpen = nav.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      toggle.textContent = isOpen ? 'Close' : 'Menu';
    });
  }

  // ── Question 2: Form validation ─────────────────────────────────────────
  var form = document.querySelector('#message-form');
  if (!form) return;

  var status = document.querySelector('#form-status');

  function showError(fieldId, message) {
    var field = document.querySelector('#' + fieldId);
    var error = document.querySelector('#' + fieldId + '-error');
    if (!field || !error) return;
    field.setAttribute('aria-invalid', 'true');
    error.textContent = message;
    error.hidden = false;
  }

  function clearError(fieldId) {
    var field = document.querySelector('#' + fieldId);
    var error = document.querySelector('#' + fieldId + '-error');
    if (!field || !error) return;
    field.removeAttribute('aria-invalid');
    error.textContent = '';
    error.hidden = true;
  }

  // Clear error as soon as the user corrects the field
  ['name', 'email', 'message'].forEach(function (id) {
    var el = document.querySelector('#' + id);
    if (el) {
      el.addEventListener('input', function () {
        clearError(id);
      });
    }
  });

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    if (status) {
      status.hidden = true;
      status.textContent = '';
    }

    var valid = true;
    var name = (document.querySelector('#name') || {}).value || '';
    var email = (document.querySelector('#email') || {}).value || '';
    var message = (document.querySelector('#message') || {}).value || '';

    name = name.trim();
    email = email.trim();
    message = message.trim();

    if (name === '') {
      showError('name', 'Please enter your name.');
      valid = false;
    }
    if (email === '' || email.indexOf('@') === -1 || email.indexOf('.') === -1) {
      showError('email', 'Please enter a valid email address.');
      valid = false;
    }
    if (message === '') {
      showError('message', 'Please write a message.');
      valid = false;
    }

    if (!valid) {
      // Move keyboard focus to the first invalid field
      var firstError = document.querySelector('[aria-invalid="true"]');
      if (firstError) firstError.focus();
      return;
    }

    if (status) {
      status.textContent = 'Thanks for your message! I will get back to you soon.';
      status.hidden = false;
    }
    form.reset();
  });
})();
