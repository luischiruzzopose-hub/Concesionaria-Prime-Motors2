const grid = document.getElementById('carGrid');
const search = document.getElementById('search');
const brandSelect = document.getElementById('brandSelect');
const typeSelect = document.getElementById('typeSelect');
const clearFilters = document.getElementById('clearFilters');
const interest = document.getElementById('interest');
let activeBrand = 'Todos';
let modalImages = [];
let modalIndex = 0;
let modalCar = null;

CARS.forEach(car => {
  const opt = document.createElement('option');
  opt.textContent = `${car.brand} ${car.model}`;
  interest.appendChild(opt);
});

function imgPath(name){ return `assets/${name}`; }
function waLink(car){ return `https://wa.me/59899366787?text=${encodeURIComponent('Hola, quiero consultar por el ' + car.brand + ' ' + car.model)}`; }

function renderCars(){
  const q = search.value.toLowerCase().trim();
  const brand = brandSelect.value || activeBrand;
  const type = typeSelect.value;
  const cars = CARS.filter(car =>
    (brand === 'Todos' || car.brand === brand) &&
    (activeBrand === 'Todos' || car.brand === activeBrand || brand !== 'Todos') &&
    (type === 'Todos' || car.type === type) &&
    (`${car.brand} ${car.model} ${car.tag}`.toLowerCase().includes(q))
  );

  grid.innerHTML = cars.map((car, index) => `
    <article class="car-card reveal visible">
      <div class="car-media">
        <img src="${imgPath(car.images[0])}" alt="${car.brand} ${car.model}">
        <span class="badge">${car.brand}</span>
      </div>
      <div class="car-body">
        <div class="car-top">
          <div><h3>${car.model}</h3><p>${car.tag}</p></div>
          <span class="price">${car.price}</span>
        </div>
        <div class="specs">
          <span>Año: ${car.year}</span><span>${car.km}</span><span>${car.engine}</span><span>${car.trans}</span>
        </div>
        <div class="card-actions">
          <button class="gallery-btn" onclick="openGallery('${car.brand}','${car.model}')">Ver galería</button>
          <a class="btn ghost-btn" href="${waLink(car)}" target="_blank">WhatsApp</a>
        </div>
      </div>
    </article>`).join('');
}

window.openGallery = function(brand, model){
  modalCar = CARS.find(c => c.brand === brand && c.model === model);
  modalImages = modalCar.images;
  modalIndex = 0;
  updateModal();
  document.getElementById('modal').classList.add('open');
  document.getElementById('modal').setAttribute('aria-hidden','false');
}
function updateModal(){
  document.getElementById('modalImg').src = imgPath(modalImages[modalIndex]);
  document.getElementById('modalTitle').textContent = `${modalCar.brand} ${modalCar.model} · ${modalIndex + 1}/${modalImages.length}`;
  document.getElementById('modalWhats').href = waLink(modalCar);
}
document.getElementById('closeModal').onclick = () => document.getElementById('modal').classList.remove('open');
document.getElementById('next').onclick = () => { modalIndex = (modalIndex + 1) % modalImages.length; updateModal(); };
document.getElementById('prev').onclick = () => { modalIndex = (modalIndex - 1 + modalImages.length) % modalImages.length; updateModal(); };

search.addEventListener('input', renderCars);
brandSelect.addEventListener('change', () => { activeBrand = 'Todos'; document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active', b.dataset.brand==='Todos')); renderCars(); });
typeSelect.addEventListener('change', renderCars);
clearFilters.addEventListener('click', () => { search.value=''; brandSelect.value='Todos'; typeSelect.value='Todos'; activeBrand='Todos'; document.querySelectorAll('.filter').forEach(b=>b.classList.toggle('active', b.dataset.brand==='Todos')); renderCars(); });

document.querySelectorAll('.filter').forEach(btn => btn.addEventListener('click', () => {
  activeBrand = btn.dataset.brand;
  brandSelect.value = activeBrand;
  document.querySelectorAll('.filter').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderCars();
}));

function sendLead(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const phone = document.getElementById('phone').value;
  const car = document.getElementById('interest').value;
  const text = `Hola, soy ${name}. Mi teléfono es ${phone}. Quiero consultar por: ${car}`;
  window.open(`https://wa.me/59899366787?text=${encodeURIComponent(text)}`, '_blank');
}

const io = new IntersectionObserver(entries => entries.forEach(e => { if(e.isIntersecting) e.target.classList.add('visible'); }), {threshold:.12});
document.querySelectorAll('.reveal').forEach(el => io.observe(el));
renderCars();
