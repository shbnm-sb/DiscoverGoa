// Toggle mobile nav
document.getElementById('navToggle').addEventListener('click', () => {
  const nav = document.getElementById('navLinks');
  nav.style.display = nav.style.display === 'flex' ? 'none' : 'flex';
});

// Populate attractions dynamically
const attractions = [
  {name: 'Baga Beach', desc: 'Nightlife & water sports'},
  {name: 'Fort Aguada', desc: '17th‑century Portuguese fort'},
  {name: 'Dudhsagar Falls', desc: 'Lush waterfall'},
  {name: 'Anjuna Market', desc: 'Flea market & hippy culture'},
];
const container = document.getElementById('attractionCards');
attractions.forEach(a => {
  const card = document.createElement('div');
  card.className = 'card';
  card.innerHTML = `<h3>${a.name}</h3><p>${a.desc}</p>`;
  container.appendChild(card);
});

// Chart.js stats
const ctx = document.getElementById('visitorChart').getContext('2d');
new Chart(ctx, {
  type: 'bar',
  data: {
    labels: ['2022','2023','2024','2025H1'],
    datasets: [{
      label: 'Tourist Arrivals (in lakhs)',
      data: [80, 86, 104, 55],
      backgroundColor: '#0288D1'
    }]
  },
  options: { responsive: true, scales: { y: { beginAtZero: true } } }
});

// Itinerary generator
document.getElementById('itineraryForm').addEventListener('submit', e => {
  e.preventDefault();
  const days = document.getElementById('days').value;
  const result = document.getElementById('itineraryResult');
  let html = '<ul>';
  for(let d=1; d<=days; d++){
    html += `<li>Day ${d}: Explore ${d%2===1?'North Goa beaches & forts':'South Goa & heritage'}</li>`;
  }
  html += '</ul>';
  result.innerHTML = html;
});

// Gallery filler
const gallery = document.querySelector('.gallery-grid');
for(let i=1; i<=6; i++){
  const img = document.createElement('img');
  img.src = `https://via.placeholder.com/300?text=Goa+${i}`;
  img.alt = `Goa image ${i}`;
  gallery.appendChild(img);
}
