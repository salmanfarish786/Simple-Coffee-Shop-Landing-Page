const specials = [
  { title: 'Honey Cinnamon Latte', note: 'Warm spice and silky foam' },
  { title: 'Golden Oat Muffin', note: 'Soft, sweet, and perfectly toasted' },
  { title: 'House Cold Brew', note: 'Chilled, smooth, and refreshing' }
];

const specialList = document.getElementById('special-list');
const specialMessage = document.getElementById('special-message');

let currentIndex = 0;

function rotateSpecial() {
  const item = specials[currentIndex];
  specialList.innerHTML = `<li>${item.title}</li>`;
  specialMessage.textContent = item.note;
  currentIndex = (currentIndex + 1) % specials.length;
}

setInterval(rotateSpecial, 2200);
rotateSpecial();
