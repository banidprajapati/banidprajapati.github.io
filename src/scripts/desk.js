// The logo sticker repaints the desk.
const desk = document.querySelector('.desk');
const colors = ['#12604A', '#1D3F8F', '#7F2130', '#4B2A86'];
let color = 0;

desk.querySelector('.sticker').addEventListener('click', () => {
  color = (color + 1) % colors.length;
  desk.style.backgroundColor = colors[color];
});
