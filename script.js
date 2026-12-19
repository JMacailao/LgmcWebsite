// ---------- Data ----------
const departments = [
  { id: 'cardiology', name: 'Cardiology', icon: '❤️', desc: 'Heart checks, ECG, stress tests and cardiac surgery.' },
  { id: 'pediatrics', name: 'Pediatrics', icon: '🧸', desc: 'Care for newborns, children and teens, with a child-friendly ward.' },
  { id: 'orthopedics', name: 'Orthopedics', icon: '🦴', desc: 'Bones, joints and sports injuries, from casts to joint replacement.' },
  { id: 'neurology', name: 'Neurology', icon: '🧠', desc: 'Diagnosis and treatment for the brain, spine and nervous system.' },
  { id: 'obgyn', name: 'Obstetrics & Gynecology', icon: '🤰', desc: 'Prenatal care, delivery suites and women\'s health.' },
  { id: 'emergency', name: 'Emergency', icon: '🚑', desc: '24/7 emergency room with trauma and critical care teams.' }
];

const doctors = [
  { name: 'Dr. Maria Santos', dept: 'cardiology', role: 'Head of Cardiology', years: 18 },
  { name: 'Dr. James Okafor', dept: 'cardiology', role: 'Interventional Cardiologist', years: 11 },
  { name: 'Dr. Aiko Tanaka', dept: 'pediatrics', role: 'Pediatrician', years: 9 },
  { name: 'Dr. Daniel Reyes', dept: 'pediatrics', role: 'Neonatologist', years: 14 },
  { name: 'Dr. Priya Nair', dept: 'orthopedics', role: 'Orthopedic Surgeon', years: 12 },
  { name: 'Dr. Lukas Weber', dept: 'neurology', role: 'Neurologist', years: 16 },
  { name: 'Dr. Grace Villanueva', dept: 'obgyn', role: 'Obstetrician', years: 10 },
  { name: 'Dr. Samuel Cruz', dept: 'emergency', role: 'Emergency Physician', years: 8 }
];

const testimonials = [
  { quote: 'The ER team saw my father within minutes and explained every step. We felt looked after the whole time.', author: 'Ana L.', meta: 'Emergency patient family' },
  { quote: 'I booked online in the evening and had a call back the next morning. The pediatric ward is wonderful with kids.', author: 'Mark D.', meta: 'Parent, Pediatrics' },
  { quote: 'After my knee surgery the physiotherapy plan was clear and the follow-ups were on time. Back to running in four months.', author: 'Rhea P.', meta: 'Orthopedics patient' }
];

const faqs = [
  { q: 'Do I need a referral to see a specialist?', a: 'Not always. Many departments accept self-referrals; some insurance plans require one. Our front desk can check for you.' },
  { q: 'What should I bring to my appointment?', a: 'A photo ID, your insurance card, a list of current medications, and any recent test results.' },
  { q: 'What are the visiting hours?', a: 'General wards are open to visitors from 8:00 to 20:00. ICU and maternity have their own schedules; ask the nurses\' station.' },
  { q: 'Is parking available?', a: 'Yes. Visitor parking is next to the main entrance, with free drop-off spaces at the ER.' }
];

const deptName = id => departments.find(d => d.id === id)?.name ?? id;
const initials = name => name.replace('Dr. ', '').split(' ').map(p => p[0]).join('');
const $ = sel => document.querySelector(sel);

// ---------- Services ----------
$('#servicesGrid').innerHTML = departments.map(d => `
  <article class="reveal group rounded-2xl bg-white p-6 border border-slate-200 hover:border-brand-500 hover:shadow-lg transition">
    <div class="grid place-items-center w-12 h-12 rounded-xl bg-brand-50 text-2xl" aria-hidden="true">${d.icon}</div>
    <h3 class="mt-4 text-lg font-semibold">${d.name}</h3>
    <p class="mt-2 text-sm text-slate-600">${d.desc}</p>
    <button data-book="${d.id}" class="mt-4 text-sm font-semibold text-brand-700 group-hover:underline">Book in ${d.name} →</button>
  </article>`).join('');

document.addEventListener('click', e => {
  const btn = e.target.closest('[data-book]');
  if (!btn) return;
  $('#department').value = btn.dataset.book;
  fillDoctorSelect();
  if (btn.dataset.doctor) $('#doctor').value = btn.dataset.doctor;
  $('#appointment').scrollIntoView({ behavior: 'smooth' });
});

// ---------- Doctors ----------
let activeDept = 'all';
const palette = ['bg-brand-100 text-brand-700', 'bg-sky-100 text-sky-700', 'bg-amber-100 text-amber-700', 'bg-rose-100 text-rose-700'];

function renderFilters() {
  const items = [{ id: 'all', name: 'All' }, ...departments];
  $('#deptFilters').innerHTML = items.map(d => `
    <button role="tab" aria-selected="${d.id === activeDept}" data-dept="${d.id}"
      class="rounded-full px-4 py-1.5 text-sm font-medium border transition ${d.id === activeDept
        ? 'bg-brand-600 border-brand-600 text-white'
        : 'bg-white border-slate-300 text-slate-600 hover:border-brand-500'}">${d.name}</button>`).join('');
}

function renderDoctors() {
  const q = $('#doctorSearch').value.trim().toLowerCase();
  const list = doctors.filter(d =>
    (activeDept === 'all' || d.dept === activeDept) && d.name.toLowerCase().includes(q));
  $('#doctorGrid').innerHTML = list.map(d => `
    <article class="rounded-2xl border border-slate-200 p-6 text-center hover:shadow-lg transition">
      <div class="mx-auto grid place-items-center w-20 h-20 rounded-full text-xl font-bold ${palette[doctors.indexOf(d) % palette.length]}">${initials(d.name)}</div>
      <h3 class="mt-4 font-semibold">${d.name}</h3>
      <p class="text-sm text-slate-500">${d.role}</p>
      <p class="mt-1 text-xs text-slate-400">${deptName(d.dept)} · ${d.years} yrs experience</p>
      <button data-book="${d.dept}" data-doctor="${d.name}" class="mt-4 w-full rounded-lg border border-brand-600 py-2 text-sm font-semibold text-brand-700 hover:bg-brand-600 hover:text-white transition">Book</button>
    </article>`).join('');
  $('#noDoctors').classList.toggle('hidden', list.length > 0);
}

$('#deptFilters').addEventListener('click', e => {
  const btn = e.target.closest('[data-dept]');
  if (!btn) return;
  activeDept = btn.dataset.dept;
  renderFilters();
  renderDoctors();
});
$('#doctorSearch').addEventListener('input', renderDoctors);
renderFilters();
renderDoctors();

// ---------- Appointment form ----------
$('#department').insertAdjacentHTML('beforeend',
  departments.map(d => `<option value="${d.id}">${d.name}</option>`).join(''));

function fillDoctorSelect() {
  const dept = $('#department').value;
  const opts = doctors.filter(d => d.dept === dept)
    .map(d => `<option value="${d.name}">${d.name}</option>`).join('');
  $('#doctor').innerHTML = `<option value="">Any available</option>${opts}`;
}
$('#department').addEventListener('change', fillDoctorSelect);

const toISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
$('#date').min = toISO(tomorrow);

const validators = {
  name: v => v.trim().length >= 2,
  phone: v => /^[+\d][\d\s().-]{6,}$/.test(v.trim()),
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()),
  department: v => v !== '',
  date: v => {
    if (!v || v < $('#date').min) return false;
    const day = new Date(v + 'T00:00').getDay();
    return day !== 0; // closed Sundays
  },
  time: v => v !== ''
};

function validateField(name) {
  const input = $('#apptForm').elements[name];
  const ok = validators[name](input.value);
  input.classList.toggle('invalid', !ok);
  input.setAttribute('aria-invalid', String(!ok));
  document.querySelector(`.error[data-for="${name}"]`).classList.toggle('show', !ok);
  return ok;
}

Object.keys(validators).forEach(name => {
  $('#apptForm').elements[name].addEventListener('blur', () => validateField(name));
});

$('#apptForm').addEventListener('submit', e => {
  e.preventDefault();
  const results = Object.keys(validators).map(validateField);
  if (results.includes(false)) {
    $('#apptForm').querySelector('.invalid')?.focus();
    return;
  }
  const f = e.target.elements;
  const date = new Date(f.date.value + 'T00:00').toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' });
  $('#modalBody').textContent =
    `Thanks, ${f.name.value.trim().split(' ')[0]}. We've noted your request for ${deptName(f.department.value)}` +
    `${f.doctor.value ? ` with ${f.doctor.value}` : ''} on ${date} at ${f.time.value}. We'll call ${f.phone.value.trim()} to confirm.`;
  openModal();
  e.target.reset();
  fillDoctorSelect();
});

// ---------- Modal ----------
const modal = $('#modal');
function openModal() { modal.classList.remove('hidden'); modal.classList.add('flex'); $('#modalClose').focus(); }
function closeModal() { modal.classList.add('hidden'); modal.classList.remove('flex'); }
$('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });

// ---------- Testimonials ----------
let tIndex = 0, tTimer;
$('#tDots').innerHTML = testimonials.map((_, i) =>
  `<button data-t="${i}" class="w-2.5 h-2.5 rounded-full bg-white/30" aria-label="Show testimonial ${i + 1}"></button>`).join('');

function showTestimonial(i) {
  tIndex = (i + testimonials.length) % testimonials.length;
  const box = $('#testimonial');
  box.style.opacity = 0;
  setTimeout(() => {
    const t = testimonials[tIndex];
    $('#tQuote').textContent = `“${t.quote}”`;
    $('#tAuthor').textContent = t.author;
    $('#tMeta').textContent = t.meta;
    box.style.opacity = 1;
  }, 200);
  document.querySelectorAll('[data-t]').forEach((d, j) =>
    d.className = `w-2.5 h-2.5 rounded-full ${j === tIndex ? 'bg-white' : 'bg-white/30'}`);
  clearInterval(tTimer);
  tTimer = setInterval(() => showTestimonial(tIndex + 1), 7000);
}
$('#tPrev').addEventListener('click', () => showTestimonial(tIndex - 1));
$('#tNext').addEventListener('click', () => showTestimonial(tIndex + 1));
$('#tDots').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) showTestimonial(+b.dataset.t); });
showTestimonial(0);

// ---------- FAQ accordion ----------
$('#faq').innerHTML = faqs.map((f, i) => `
  <div>
    <button class="faq-q w-full flex items-center justify-between py-5 text-left font-medium" aria-expanded="false" aria-controls="faq-${i}">
      ${f.q}<span class="ml-4 text-brand-600 text-xl transition-transform" aria-hidden="true">+</span>
    </button>
    <div id="faq-${i}" class="hidden pb-5 text-slate-600">${f.a}</div>
  </div>`).join('');
$('#faq').addEventListener('click', e => {
  const btn = e.target.closest('.faq-q');
  if (!btn) return;
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!open));
  btn.nextElementSibling.classList.toggle('hidden', open);
  btn.querySelector('span').style.transform = open ? '' : 'rotate(45deg)';
});

// ---------- Mobile menu ----------
const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
});
mobileMenu.addEventListener('click', e => {
  if (e.target.closest('a')) { mobileMenu.classList.add('hidden'); menuBtn.setAttribute('aria-expanded', 'false'); }
});

// ---------- Scroll effects ----------
const toTop = $('#toTop');
window.addEventListener('scroll', () => {
  $('#header').classList.toggle('shadow-md', window.scrollY > 10);
  toTop.classList.toggle('hidden', window.scrollY < 600);
}, { passive: true });
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

// Active nav link
const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => {
      const active = a.getAttribute('href') === `#${entry.target.id}`;
      a.classList.toggle('text-brand-600', active);
    });
  });
}, { rootMargin: '-50% 0px -50% 0px' });
['services', 'doctors', 'about', 'contact'].forEach(id => sectionObserver.observe(document.getElementById(id)));

// Reveal on scroll
const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

// Counters
const counterObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    const el = entry.target, target = +el.dataset.target, start = performance.now();
    const step = now => {
      const p = Math.min((now - start) / 1200, 1);
      el.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
      if (p < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
    counterObserver.unobserve(el);
  });
}, { threshold: 0.5 });
document.querySelectorAll('.counter').forEach(el => counterObserver.observe(el));

// ---------- Live clock & sample ER wait ----------
function tick() {
  $('#liveClock').textContent = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
}
tick();
setInterval(tick, 30000);
setInterval(() => { $('#erWait').textContent = 8 + Math.floor(Math.random() * 15); }, 15000);

$('#year').textContent = new Date().getFullYear();
