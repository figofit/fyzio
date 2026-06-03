const yearNode = document.getElementById('year');
if (yearNode) {
  yearNode.textContent = String(new Date().getFullYear());
}

const navToggle = document.getElementById('navToggle');
if (navToggle) {
  document.querySelectorAll('.nav a').forEach((link) => {
    link.addEventListener('click', () => {
      navToggle.checked = false;
    });
  });
}

const demoForm = document.querySelector('.form');
if (demoForm) {
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    demoForm.classList.add('is-sent');
    const note = demoForm.querySelector('.form-note');
    if (note) {
      note.textContent = 'Díky! V ostré verzi formulář napojíme na e-mail nebo CRM.';
    }
  });
}
