const refs = {
  openModalBtn: document.querySelector('[data-modal-open]'),
  closeModalBtn: document.querySelector('[data-modal-close]'),
  modal: document.querySelector('[data-modal]'),
  backdrop: document.querySelector('.backdrop'),
  openMenuBtn: document.querySelector('[data-menu-open]'),
  closeMenuBtn: document.querySelector('[data-menu-close]'),
  menu: document.querySelector('[data-menu]'),
};

refs.openModalBtn.addEventListener('click', toggleModal);
refs.closeModalBtn.addEventListener('click', toggleModal);
refs.backdrop.addEventListener('click', handleBackdropClick);
window.addEventListener('keydown', handleKeyDown);

if (refs.openMenuBtn && refs.closeMenuBtn && refs.menu) {
  refs.openMenuBtn.addEventListener('click', toggleMenu);
  refs.closeMenuBtn.addEventListener('click', toggleMenu);
}

function toggleModal() {
  refs.modal.classList.toggle('is-hidden');
}

function handleBackdropClick(event) {
  if (event.target === refs.backdrop) {
    toggleModal();
  }
}

function handleKeyDown(event) {
  if (event.code === 'Escape' && !refs.modal.classList.contains('is-hidden')) {
    toggleModal();
  }
}

function toggleMenu() {
  refs.menu.classList.toggle('is-open');
}
