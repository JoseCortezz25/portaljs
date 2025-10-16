import { Portal } from 'portaljs';
import './style.css';

const btnCloseModal = document.getElementById('close-modal');
const btnOpenModal = document.getElementById('open-modal');


const modal = new Portal({
  element: document.getElementById('modal'),
  closeOnEscape: true,
  closeOnOverlayClick: true,
  animation: 'none'
});

btnOpenModal.addEventListener('click', () => {
  modal.open();
  console.log('open modal');
});

btnCloseModal.addEventListener('click', () => {
  modal.close();
  console.log('close modal');
});

