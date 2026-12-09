// Fictional demo listings. No API or database is required.
const cars = [
  { name: 'Urban Cruiser', type: 'SUV', price: '₹12.5 lakh', fuel: 'Petrol', transmission: 'Automatic', color: '#287c91', description: 'A spacious SUV for weekend adventures and everyday travel.' },
  { name: 'City Glide', type: 'Sedan', price: '₹10.2 lakh', fuel: 'Petrol', transmission: 'Manual', color: '#b84c42', description: 'A comfortable sedan with a refined design for city and highway drives.' },
  { name: 'Metro Spark', type: 'Hatchback', price: '₹6.8 lakh', fuel: 'Petrol', transmission: 'Manual', color: '#d6a33d', description: 'A compact hatchback designed for easy parking and daily commutes.' },
  { name: 'Trail Explorer', type: 'SUV', price: '₹18.4 lakh', fuel: 'Diesel', transmission: 'Automatic', color: '#526e53', description: 'A rugged SUV with generous cabin space for longer journeys.' },
  { name: 'Executive Drive', type: 'Sedan', price: '₹15.3 lakh', fuel: 'Hybrid', transmission: 'Automatic', color: '#435473', description: 'A stylish sedan for a smooth and comfortable driving experience.' },
  { name: 'Eco Sprint', type: 'Hatchback', price: '₹9.5 lakh', fuel: 'Electric', transmission: 'Automatic', color: '#775b9a', description: 'A compact electric car for everyday urban travel.' }
];
const list = document.getElementById('car-list');
const search = document.getElementById('search');
const category = document.getElementById('category');
const dialog = document.getElementById('details');

// Inline SVG illustrations keep this demo fully offline and self-contained.
function carImage(car) {
  const roof = car.type === 'SUV' ? 'M68 91 L91 49 Q96 43 110 43 H213 L250 91' : car.type === 'Sedan' ? 'M70 91 L116 55 Q123 49 140 49 H187 Q201 49 213 62 L247 91' : 'M69 91 L96 49 H198 Q216 49 233 91';
  return `<svg viewBox="0 0 320 180" role="img" aria-label="Illustration of ${car.name}"><rect width="320" height="180" fill="#e8edf2"/><ellipse cx="160" cy="137" rx="130" ry="12" fill="#c3cbd5"/><path d="${roof} Z" fill="${car.color}"/><path d="M90 88 L115 59 H181 L211 88 Z" fill="#c7e0e8"/><path d="M42 94 Q45 85 71 85 H244 Q275 88 288 105 L291 124 Q290 132 279 132 H42 Q30 132 30 119 V108 Q30 99 42 94Z" fill="${car.color}"/><path d="M44 102 H61 M267 103 H282" stroke="#fff1bd" stroke-width="6" stroke-linecap="round"/><path d="M155 90 V119" stroke="#ffffff44" stroke-width="2"/><circle cx="83" cy="130" r="22" fill="#202a35"/><circle cx="83" cy="130" r="10" fill="#aab5c1"/><circle cx="240" cy="130" r="22" fill="#202a35"/><circle cx="240" cy="130" r="10" fill="#aab5c1"/></svg>`;
}
function renderCars() {
  const term = search.value.trim().toLowerCase();
  const matches = cars.filter(car => (category.value === 'all' || car.type === category.value) && `${car.name} ${car.type} ${car.fuel}`.toLowerCase().includes(term));
  list.innerHTML = matches.map(car => `<article class="car-card">${carImage(car)}<div class="card-body"><span class="tag">${car.type}</span><h3>${car.name}</h3><p class="specs">${car.fuel} · ${car.transmission}</p><p class="price">${car.price}</p><button class="view" data-index="${cars.indexOf(car)}">View details</button></div></article>`).join('');
  document.getElementById('empty').hidden = matches.length !== 0;
}
search.addEventListener('input', renderCars);
category.addEventListener('change', renderCars);
list.addEventListener('click', event => {
  const button = event.target.closest('button[data-index]');
  if (!button) return;
  const car = cars[Number(button.dataset.index)];
  document.getElementById('detail-content').innerHTML = `${carImage(car)}<h2>${car.name}</h2><p>${car.description}</p><p>Category: ${car.type}<br>Fuel: ${car.fuel}<br>Transmission: ${car.transmission}</p><p class="price">${car.price}</p><p class="specs">Illustrative listing and price.</p>`;
  dialog.showModal();
});
document.getElementById('close').addEventListener('click', () => dialog.close());
renderCars();
