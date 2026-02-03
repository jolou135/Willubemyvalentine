const yes = document.querySelector('.yes');
const no = document.querySelector('.no');

const modalYes = document.getElementById('modal-yes');
const modalNo = document.getElementById('modal-no');

const closes = document.querySelectorAll('.close');

yes.onclick = () => modalYes.style.display = 'flex';
no.onclick = () => modalNo.style.display = 'flex';

closes.forEach(btn => {
  btn.onclick = () => {
    modalYes.style.display = 'none';
    modalNo.style.display = 'none';
  };
});

// Fermer en cliquant hors de la boîte
window.onclick = (e) => {
  if (e.target.classList.contains('modal')) {
    modalYes.style.display = 'none';
    modalNo.style.display = 'none';
  }
};