// =====================================================================
// Data: taken from the hospital's Doctors Schedule, Directory and
// Accredited HMO posters. Update these lists when schedules change.
// days: 0 = Sunday … 6 = Saturday. null = on call / by schedule.
// =====================================================================
const AIKO = { secretary: 'Ms. Aiko', phone: '09478970588' };   // OPD Clinic 4
const MIA = { secretary: 'Ms. Mia', phone: '09681315769' };     // OPD Clinic 5
const AIREEN = { secretary: 'Ms. Aireen', phone: '09911342924' };
const MIMARD = { secretary: 'Sir Mimard', phone: '09501382577' };
const EYE = { secretary: 'Ms. Cherry / Ms. Lori Mae', phone: '09989526707' };

// Optional: add photo: 'images/doctors/<file>.jpg' to a doctor to show their photo on the card.
const doctors = [
  { name: 'Dr. Nicolai Miguel Victorino', dept: 'Neurosurgery & Spine Surgery', days: [1, 2, 3], time: '1PM onwards', room: 'Clinic 1', secretary: 'Ms. Lovely', phone: '09208927641' },
  { name: 'Dr. Augelito Goco', dept: 'Orthopedic Surgery', days: [1, 2, 4, 5, 6], time: '9AM – 5PM', room: 'Wound Care Center', secretary: 'Ms. Sandy', phone: '09287697870' },
  { name: 'Dr. Aimee Ng Tsai-Chua', dept: 'Ophthalmology', days: [4], time: '10:30AM – 1PM', room: 'Clinic 2', ...EYE },
  { name: 'Dr. Liza Goco-Santos', dept: 'Optometry', days: null, time: 'On call', room: 'Clinic 2', ...EYE },
  { name: 'Dr. Ma. Estrella Goco-Marasigan', dept: 'Internal Medicine – Nephrology', days: [2, 4], time: '10AM – 1PM', room: 'Clinic 3', secretary: 'Ms. Abby / Ms. Jacq', phone: '09295714209' },
  { name: 'Dr. Ann Lorainne Basilan-Butiong', dept: 'Internal Medicine – Nephrology', days: [2], time: '12NN – 2PM', room: 'Clinic 5', ...AIKO },
  { name: 'Dr. Mercedita Madla-Ramos', dept: 'Internal Medicine – Cardiology', days: null, time: 'On call', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Kathleen Corpuz-Mendoza', dept: 'Internal Medicine – Cardiology', days: [1, 4], time: '10AM – 12NN', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Alfonso Barrientos, Jr.', dept: 'Internal Medicine – Pulmonology', days: [4, 5, 6], time: '8AM – 9AM', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Carla Barbon', dept: 'Internal Medicine – Pulmonology', days: [1, 3, 5, 6], time: '12NN – 2PM', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Uzziel De Mesa', dept: 'Internal Medicine – Endocrinology', days: [1, 3, 5, 6], time: '11AM – 12NN', room: 'Clinic 7', ...MIMARD },
  { name: 'Dr. Nesciree F. Cabagyo-Panagsagan', dept: 'Internal Medicine – Endocrinology', days: [2, 3, 5], time: '10AM – 12NN', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Glenda Marquez', dept: 'Internal Medicine – Gastroenterology', days: [1, 2, 3, 6], time: '11AM – 3PM', room: 'Clinic 6', ...AIREEN },
  { name: 'Dr. Fleurdeliz Siatan', dept: 'Internal Medicine – Gastroenterology', days: [1, 3, 5], time: '10AM – 12NN', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Christopher Gonzales', dept: 'Internal Medicine – Gastroenterology', days: null, time: 'On call', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Austin James Sy', dept: 'ENT', days: [1, 2, 3, 4, 5, 6], time: '2PM – 4PM', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Miggo Mejico', dept: 'ENT', days: [4, 6], time: '1PM – 5PM', room: 'Clinic 5', ...MIA },
  { name: 'Dr. Ambrosio Jumangit', dept: 'Lifestyle Medicine', days: [5], time: '9AM – 12NN', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Rolando Marquez', dept: 'Pediatrics', days: [1, 2, 3, 5, 6], time: '1PM – 3PM', room: 'Clinic 6', ...AIREEN },
  { name: 'Dr. Joy Salvador', dept: 'Pediatrics', days: [2], time: '9AM – 12NN', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Danika Natanauan', dept: 'Pediatrics', days: [4], time: '1PM – 4PM', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Cherry Santiago', dept: 'Pediatrics', days: [1], time: '8AM – 10AM', room: 'Clinic 4', ...AIKO },
  { name: 'Dr. Elvira Javier', dept: 'Skin Specialist', days: null, time: 'On call', room: 'Clinic 7', ...MIMARD },
  { name: 'Dr. Arrene Mae Mejia-Balmes', dept: 'Obstetrics & Gynecology', days: [3], time: '9AM – 12NN', room: 'Clinic 5', ...MIA },
  { name: 'Dr. Raquel Adolfo', dept: 'Obstetrics & Gynecology', days: null, time: 'On call', room: 'Clinic 5', ...MIA },
  { name: 'Dr. Roland Cabral', dept: 'Surgery', days: [2, 4], time: '1PM', room: 'Clinic 5', ...MIA },
  { name: 'Dr. Ronalyn Umali', dept: 'Surgery', days: [1, 3, 5], time: '10AM – 12NN', room: 'Clinic 5', ...MIA },
  { name: 'Dr. Minda Perez', dept: 'Surgery', days: null, time: 'By schedule', room: 'Clinic 5', ...MIA }
];

const directory = [
  ['Billing', ['09190979155']],
  ['Cardiovascular Unit', ['09190079056']],
  ['Dental Clinic', ['09498828053']],
  ['Derma Clinic', ['09189598687']],
  ['EEG Center', ['09985355613']],
  ['Emergency Room', ['09190979153']],
  ['Health & Wellness Center', ['09209138950']],
  ["Health and Women's Center", ['09190979153']],
  ['Hemodialysis', ['09399838414', '09275623645']],
  ['Histopath Department', ['09088901910']],
  ['HMO', ['09190978585', '09189149809', '09209663580']],
  ['Human Resource', ['09295714209']],
  ['Neuropsych Department', ['09681756620']],
  ['Ophthalmology Department', ['09989526707']],
  ['Operating Room', ['09688582106']],
  ['OPD Clinic 4', ['09478970588']],
  ['OPD Clinic 5', ['09681315769']],
  ['Pathology / Laboratory', ['09190979152']],
  ['Pharmacy', ['09190979160']],
  ['PhilHealth', ['09088901932']],
  ['YAKAP Konsulta', ['09088996951']],
  ['Radiology', ['09190979154']],
  ['Rehabilitation / Physical Therapy', ['09088901934']],
  ['Sleep Center', ['09985355613']],
  ['Smile Train Clinic', ['09688622151']]
];

const services = [
  { name: 'Emergency Room', icon: 'ambulance', desc: 'Open 24 hours for urgent and emergency care.', phone: '09190979153', urgent: true },
  { name: 'Cardiovascular Unit', icon: 'heart-rate', desc: 'Heart tests and care for heart conditions.', phone: '09190079056' },
  { name: 'Hemodialysis', icon: 'kidneys', desc: 'Dialysis sessions for patients with kidney disease.', phone: '09399838414' },
  { name: 'Pathology / Laboratory', icon: 'microscope', desc: 'Blood tests, lab work and histopathology.', phone: '09190979152' },
  { name: 'Radiology', icon: 'x-ray', desc: 'X-ray and other imaging tests.', phone: '09190979154' },
  { name: 'Ophthalmology', icon: 'eye', desc: 'Eye check-ups and eye surgery, with a trained ophthalmic OR nursing team.', phone: '09989526707' },
  { name: "Health and Women's Center", icon: 'woman-head', desc: "Women's health care, working with our OB-GYN doctors.", phone: '09190979153' },
  { name: 'Rehabilitation / Physical Therapy', icon: 'wheelchair', desc: 'Therapy to help you recover movement and strength.', phone: '09088901934' },
  { name: 'Dental Clinic', icon: 'tooth', desc: 'Dental check-ups and treatment.', phone: '09498828053' },
  { name: 'Sleep Center & EEG', icon: 'brain', desc: 'Sleep studies and brain-wave (EEG) tests.', phone: '09985355613' },
  { name: 'Smile Train Clinic', icon: 'smile', desc: 'Care for cleft lip and palate.', phone: '09688622151' },
  { name: 'Pharmacy', icon: 'capsules', desc: 'In-house pharmacy for your prescriptions.', phone: '09190979160' }
];

const hmos = [
  'AXA', 'Amaphil', 'Avega', 'Coop Health', 'AsianCare', 'Etiqa', 'Cocolife', 'Fortune Life',
  'Forticare', 'Generali', 'Intellicare', 'HMI', 'IMS Wellth Care', 'Kaiser', 'Maxicare',
  'Medicare Plus', 'InLife iCare', 'MedAsia', 'MediCard', 'WellCare', 'MedoCare',
  'Pacific Cross', 'PhilCare', 'ValuCare', 'Sun Life Grepa'
];

const faqs = [
  { q: 'How do I book an appointment?', a: "Call or text the doctor's secretary using the number in the doctors' schedule, or use the booking form on this page to prepare a text message. The secretary will confirm your schedule." },
  { q: 'Is the Emergency Room open at night and on holidays?', a: 'Yes. The Emergency Room is open 24 hours, every day, including holidays. Call 0919 097 9153.' },
  { q: 'Do you accept my HMO?', a: `We are accredited with ${hmos.length} HMOs, including Maxicare, MediCard, Intellicare and PhilCare. See the full list in the HMO section, or call our HMO desk.` },
  { q: 'What does "on call" mean in the schedule?', a: "The doctor has no fixed clinic hours. Contact the secretary and they will set a schedule with the doctor for you." },
  { q: 'What should I bring to my appointment?', a: 'A valid ID, your HMO or PhilHealth card if you have one, a list of your current medicines, and any recent test results.' },
  { q: 'Where are you located?', a: 'J.P. Rizal Street, Lalud, Calapan City, Oriental Mindoro. Most doctors\u2019 clinics are on the 3rd floor.' }
];

// =====================================================================
// Helpers
// =====================================================================
const $ = sel => document.querySelector(sel);
const DAY_SHORT = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const DAY_LONG = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
const fmtPhone = p => p.replace(/^(\d{4})(\d{3})(\d{4})$/, '$1 $2 $3');
const telHref = p => 'tel:+63' + p.slice(1);
const phoneLink = (p, cls = 'text-brand-700 hover:underline') => `<a href="${telHref(p)}" class="${cls}">${fmtPhone(p)}</a>`;
const daysText = d => d ? d.map(i => DAY_SHORT[i]).join(', ') : '';
const scheduleText = d => d.days ? `${daysText(d.days)} · ${d.time}` : d.time;
const initials = name => name.replace(/^Dr\.\s*/, '').replace(/,.*$/, '').split(/[\s-]+/)
  .filter(w => /^[A-Z]/.test(w) && !/\.$/.test(w)).map(w => w[0]).slice(0, 2).join('');
const specialties = [...new Set(doctors.map(d => d.dept))];
const today = new Date().getDay();

// Fill in counts shown around the page
const counts = { doctors: doctors.length, specialties: specialties.length, hmos: hmos.length };
document.querySelectorAll('[data-count]').forEach(el => {
  el.dataset.target = counts[el.dataset.count];
  if (!el.classList.contains('counter')) el.textContent = counts[el.dataset.count];
});

// =====================================================================
// Services
// =====================================================================
$('#servicesGrid').innerHTML = services.map(s => `
  <article class="reveal group relative border-r border-b border-slate-200 p-8 flex flex-col bg-white hover:bg-cream transition-colors">
    <span class="absolute inset-x-0 top-0 h-0.5 ${s.urgent ? 'bg-crimson-600' : 'bg-brand-600'} scale-x-0 group-hover:scale-x-100 origin-left transition-transform duration-500"></span>
    <i class="fi-rr-${s.icon} text-3xl leading-none flex ${s.urgent ? 'text-crimson-600' : 'text-brand-700'}" aria-hidden="true"></i>
    <h3 class="mt-6 font-serif text-xl text-brand-900">${s.name}</h3>
    <p class="mt-3 text-sm text-slate-600 leading-relaxed flex-1">${s.desc}</p>
    <p class="mt-6 text-sm font-semibold flex items-center gap-2"><i class="fi-rr-phone-call text-slate-400 leading-none flex" aria-hidden="true"></i>${phoneLink(s.phone, s.urgent ? 'text-crimson-600 hover:underline' : undefined)}</p>
  </article>`).join('');

// =====================================================================
// Doctors
// =====================================================================
let activeDept = 'all';
// Clinic days as short ranges, e.g. [1,2,3] -> "Mon–Wed", [2,4] -> "Tue, Thu"
function dayRange(days) {
  const runs = [];
  days.forEach(d => { const r = runs[runs.length - 1]; r && d === r[1] + 1 ? r[1] = d : runs.push([d, d]); });
  return runs.map(([a, b]) => a === b ? DAY_SHORT[a] : b === a + 1 ? `${DAY_SHORT[a]}, ${DAY_SHORT[b]}` : `${DAY_SHORT[a]}–${DAY_SHORT[b]}`).join(', ');
}
$('#todayName').textContent = DAY_LONG[today];

function renderFilters() {
  const items = [['all', `All (${doctors.length})`], ...specialties.map(s => [s, s])];
  $('#deptChips').innerHTML = items.map(([id, label]) => `
    <button type="button" aria-pressed="${id === activeDept}" data-dept="${id}"
      class="px-4 py-2 text-xs font-semibold uppercase tracking-[0.08em] border transition ${id === activeDept
        ? 'bg-brand-900 border-brand-900 text-white'
        : 'bg-white border-slate-300 text-slate-600 hover:border-brand-900 hover:text-brand-900'}">${label}</button>`).join('');
  $('#deptFilter').innerHTML = items.map(([id, label]) =>
    `<option value="${id}" ${id === activeDept ? 'selected' : ''}>${label}</option>`).join('');
}

function renderDoctors() {
  const q = $('#doctorSearch').value.trim().toLowerCase();
  const todayOnly = $('#todayOnly').checked;
  const list = doctors.filter(d =>
    (activeDept === 'all' || d.dept === activeDept) &&
    (d.name.toLowerCase().includes(q) || d.dept.toLowerCase().includes(q)) &&
    (!todayOnly || (d.days && d.days.includes(today))));
  $('#doctorGrid').innerHTML = list.map(d => {
    const i = doctors.indexOf(d);
    const inToday = d.days && d.days.includes(today);
    const status = inToday
      ? '<span class="w-2 h-2 rounded-full bg-green-500"></span>In clinic today'
      : !d.days ? `<i class="fi-rr-clock leading-none flex" aria-hidden="true"></i>${d.time}` : '';
    const photo = d.photo || 'images/doctors/no-profile.svg';
    const roomValue = d.room === 'Wound Care Center' ? 'Wound Care' : d.room;
    const roomLabel = d.room === 'Wound Care Center' ? 'Center' : '3rd floor';
    if (d.photo) return `
    <article class="group relative min-h-[520px] overflow-hidden rounded-[28px] bg-brand-950 text-white shadow-lg shadow-brand-900/20 hover:shadow-2xl hover:-translate-y-1 transition duration-300 flex flex-col justify-end">
      <img src="${d.photo}" alt="Photo of ${d.name}" class="absolute inset-0 w-full h-full object-cover object-top group-hover:scale-105 transition duration-700" loading="lazy" />
      <div class="absolute inset-x-0 bottom-0 h-[68%] bg-gradient-to-t from-brand-950 via-brand-950/80 to-transparent" aria-hidden="true"></div>
      ${status ? `<span class="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold ${inToday ? 'text-green-700' : 'text-brand-900'} shadow">${status}</span>` : ''}
      <div class="relative p-4 sm:p-5">
        <h3 class="text-2xl font-bold leading-tight">${d.name}</h3>
        <p class="mt-1.5 text-white/90">${d.dept}</p>
        <p class="text-sm text-white/80">Secretary: ${d.secretary}</p>
        <dl class="mt-4 grid grid-cols-3 divide-x divide-white/25 rounded-2xl bg-white/10 ring-1 ring-white/15 backdrop-blur-md py-3 text-[13px]">
          <div class="px-3"><dt class="sr-only">Clinic days</dt><dd class="font-semibold leading-tight">${d.days ? dayRange(d.days) : 'On call'}</dd><dd class="mt-0.5 text-[11px] text-white/70">Clinic days</dd></div>
          <div class="px-3"><dt class="sr-only">Clinic hours</dt><dd class="font-semibold leading-tight">${d.days ? d.time : '—'}</dd><dd class="mt-0.5 text-[11px] text-white/70">Clinic hours</dd></div>
          <div class="px-3"><dt class="sr-only">Room</dt><dd class="font-semibold leading-tight">${roomValue}</dd><dd class="mt-0.5 text-[11px] text-white/70">${roomLabel}</dd></div>
        </dl>
        <div class="mt-4 flex gap-3">
          <button type="button" data-book="${i}" class="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-bold text-brand-950 hover:bg-brand-100 transition">
            <i class="fi-rr-calendar text-base leading-none flex" aria-hidden="true"></i>Book a visit
          </button>
          <a href="${telHref(d.phone)}" class="grid place-items-center w-16 rounded-xl border-2 border-white/80 hover:bg-white hover:text-brand-950 transition" aria-label="Call ${d.secretary}, ${d.name}'s secretary, at ${fmtPhone(d.phone)}" title="Call ${fmtPhone(d.phone)}">
            <i class="fi-rr-phone-call text-lg leading-none flex" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </article>`;
    return `
    <article class="group overflow-hidden rounded-[28px] bg-white text-ink ring-1 ring-slate-200 shadow-lg shadow-brand-900/5 hover:shadow-2xl hover:-translate-y-1 transition duration-300 flex flex-col">
      <div class="relative aspect-[5/4] overflow-hidden bg-[#f1f3f6]">
        <img src="${photo}" alt="${d.photo ? 'Photo of ' + d.name : ''}" class="absolute inset-0 w-full h-full object-cover ${d.photo ? 'object-top group-hover:scale-105 transition duration-500' : 'object-[50%_30%]'}" loading="lazy" />
        ${status ? `<span class="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-xs font-semibold text-brand-900 shadow">${status}</span>` : ''}
      </div>
      <div class="flex-1 flex flex-col p-5">
        <h3 class="text-lg font-semibold leading-snug text-brand-950">${d.name}<i class="fi-rr-badge-check ml-1.5 inline-block align-[-3px] text-brand-500 leading-none" title="Luna Goco doctor" aria-hidden="true"></i></h3>
        <p class="mt-1 text-sm text-slate-600 leading-relaxed">${d.dept}. Secretary: ${d.secretary}.</p>
        <dl class="mt-4 grid grid-cols-3 gap-2 text-[13px]">
          <div><dt class="sr-only">Clinic days</dt><dd class="font-semibold leading-tight text-brand-950">${d.days ? dayRange(d.days) : 'On call'}</dd><dd class="text-[11px] text-slate-500 mt-0.5">Clinic days</dd></div>
          <div><dt class="sr-only">Clinic hours</dt><dd class="font-semibold leading-tight text-brand-950">${d.days ? d.time : '—'}</dd><dd class="text-[11px] text-slate-500 mt-0.5">Clinic hours</dd></div>
          <div><dt class="sr-only">Room</dt><dd class="font-semibold leading-tight text-brand-950">${d.room === 'Wound Care Center' ? 'Wound Care' : d.room}</dd><dd class="text-[11px] text-slate-500 mt-0.5">${d.room === 'Wound Care Center' ? 'Center' : '3rd floor'}</dd></div>
        </dl>
        <div class="mt-auto pt-5 flex gap-2">
          <button type="button" data-book="${i}" class="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-950 py-3 text-sm font-semibold text-white hover:bg-brand-700 transition">
            <i class="fi-rr-calendar leading-none flex" aria-hidden="true"></i>Book a visit
          </button>
          <a href="${telHref(d.phone)}" class="grid place-items-center w-12 rounded-2xl bg-brand-950 text-white hover:bg-crimson-600 transition" aria-label="Call ${d.secretary}, ${d.name}'s secretary, at ${fmtPhone(d.phone)}" title="Call ${fmtPhone(d.phone)}">
            <i class="fi-rr-phone-call leading-none flex" aria-hidden="true"></i>
          </a>
        </div>
      </div>
    </article>`;
  }).join('');
  $('#noDoctors').classList.toggle('hidden', list.length > 0);
}

function setDept(id) { activeDept = id; renderFilters(); renderDoctors(); }
document.addEventListener('click', e => {
  const b = e.target.closest('[data-goto-dept]');
  if (!b) return;
  $('#doctorSearch').value = '';
  $('#todayOnly').checked = false;
  setDept(b.dataset.gotoDept);
  $('#doctors').scrollIntoView({ behavior: 'smooth' });
});
$('#deptChips').addEventListener('click', e => { const b = e.target.closest('[data-dept]'); if (b) setDept(b.dataset.dept); });
$('#deptFilter').addEventListener('change', e => setDept(e.target.value));
$('#doctorSearch').addEventListener('input', renderDoctors);
$('#todayOnly').addEventListener('change', renderDoctors);
renderFilters();
renderDoctors();

// =====================================================================
// HMOs and directory
// =====================================================================
$('#hmoList').innerHTML = hmos.map(h =>
  `<li class="border-r border-b border-slate-200 px-4 py-6 text-center font-serif text-lg text-brand-900 hover:bg-cream transition-colors">${h}</li>`).join('');
$('#hmoPhones').innerHTML = directory.find(([n]) => n === 'HMO')[1].map(p => phoneLink(p)).join('');

function renderDirectory() {
  const q = $('#dirSearch').value.trim().toLowerCase();
  const list = directory.filter(([n]) => n.toLowerCase().includes(q));
  $('#dirList').innerHTML = list.map(([n, phones]) => `
    <li class="flex items-start justify-between gap-4 border-b border-slate-300/70 py-3 text-sm">
      <span class="font-medium">${n}</span>
      <span class="text-right flex flex-col">${phones.map(p => phoneLink(p, n === 'Emergency Room' ? 'text-crimson-600 font-semibold hover:underline' : undefined)).join('')}</span>
    </li>`).join('');
  $('#noDir').classList.toggle('hidden', list.length > 0);
}
$('#dirSearch').addEventListener('input', renderDirectory);
renderDirectory();

// =====================================================================
// Appointment form (prepares an SMS to the doctor's secretary)
// =====================================================================
const form = $('#apptForm');
form.elements.department.insertAdjacentHTML('beforeend',
  specialties.map(s => `<option value="${s}">${s}</option>`).join(''));

function fillDoctorSelect() {
  const dept = form.elements.department.value;
  const opts = doctors.map((d, i) => d.dept === dept ? `<option value="${i}">${d.name}</option>` : '').join('');
  form.elements.doctor.innerHTML = dept ? `<option value="">Select…</option>${opts}` : '<option value="">Choose a specialty first</option>';
  showDoctorInfo();
}
function selectedDoctor() { const v = form.elements.doctor.value; return v === '' ? null : doctors[+v]; }
function showDoctorInfo() {
  const d = selectedDoctor(), box = $('#doctorInfo');
  box.classList.toggle('hidden', !d);
  if (d) box.textContent = `${d.name}: ${scheduleText(d)}. Secretary: ${d.secretary}, ${fmtPhone(d.phone)}.`;
}
form.elements.department.addEventListener('change', fillDoctorSelect);
form.elements.doctor.addEventListener('change', () => { showDoctorInfo(); if (form.elements.date.value) validateField('date'); });

const toISO = d => new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const tomorrow = new Date(); tomorrow.setDate(tomorrow.getDate() + 1);
form.elements.date.min = toISO(tomorrow);

const dateError = document.querySelector('.error[data-for="date"]');
const validators = {
  name: v => v.trim().length >= 2,
  department: v => v !== '',
  doctor: v => v !== '',
  date: v => {
    dateError.textContent = 'Pick a date from tomorrow on.';
    if (!v || v < form.elements.date.min) return false;
    const d = selectedDoctor();
    if (d && d.days && !d.days.includes(new Date(v + 'T00:00').getDay())) {
      dateError.textContent = `${d.name} is in clinic on ${daysText(d.days)} only. Please pick one of those days.`;
      return false;
    }
    return true;
  }
};

function validateField(name) {
  const input = form.elements[name];
  const ok = validators[name](input.value);
  input.classList.toggle('invalid', !ok);
  input.setAttribute('aria-invalid', String(!ok));
  document.querySelector(`.error[data-for="${name}"]`).classList.toggle('show', !ok);
  return ok;
}
Object.keys(validators).forEach(name => form.elements[name].addEventListener('blur', () => validateField(name)));

form.addEventListener('submit', e => {
  e.preventDefault();
  if (Object.keys(validators).map(validateField).includes(false)) {
    form.querySelector('.invalid')?.focus();
    return;
  }
  const d = selectedDoctor(), f = form.elements;
  const date = new Date(f.date.value + 'T00:00').toLocaleDateString('en-PH', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const msg = `Good day! I would like to request an appointment with ${d.name} (${d.dept}) on ${date}.\n` +
    `Patient: ${f.name.value.trim()}` + (f.notes.value.trim() ? `\nReason: ${f.notes.value.trim()}` : '') +
    `\nThank you.`;
  $('#modalTo').textContent = `To ${d.secretary}, ${d.name}'s secretary · ${fmtPhone(d.phone)}`;
  $('#modalMsg').value = msg;
  $('#modalSms').href = `sms:${d.phone}?&body=${encodeURIComponent(msg)}`;
  $('#modalCall').href = telHref(d.phone);
  $('#modalCopy').innerHTML = '<i class="fi-rr-copy leading-none flex" aria-hidden="true"></i>Copy text';
  openModal();
});

// Booking buttons on doctor cards
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-book]');
  if (!btn) return;
  const d = doctors[+btn.dataset.book];
  form.elements.department.value = d.dept;
  fillDoctorSelect();
  form.elements.doctor.value = btn.dataset.book;
  showDoctorInfo();
  $('#appointment').scrollIntoView({ behavior: 'smooth' });
});

// =====================================================================
// Modal
// =====================================================================
const modal = $('#modal');
function openModal() { modal.classList.remove('hidden'); modal.classList.add('flex'); $('#modalSms').focus(); }
function closeModal() { modal.classList.add('hidden'); modal.classList.remove('flex'); }
$('#modalClose').addEventListener('click', closeModal);
modal.addEventListener('click', e => { if (e.target === modal) closeModal(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeModal(); });
$('#modalCopy').addEventListener('click', async () => {
  try { await navigator.clipboard.writeText($('#modalMsg').value); }
  catch { $('#modalMsg').select(); document.execCommand('copy'); }
  $('#modalCopy').innerHTML = '<i class="fi-rr-check leading-none" aria-hidden="true"></i> Copied';
});

// =====================================================================
// FAQ accordion
// =====================================================================
$('#faq').innerHTML = faqs.map((f, i) => `
  <div>
    <button class="faq-q w-full flex items-center justify-between gap-6 py-6 text-left font-serif text-xl text-brand-900" aria-expanded="false" aria-controls="faq-${i}">
      ${f.q}<i class="fi-rr-plus shrink-0 text-base text-crimson-600 leading-none flex transition-transform" aria-hidden="true"></i>
    </button>
    <div id="faq-${i}" class="hidden pb-6 text-slate-600 leading-relaxed max-w-2xl">${f.a}</div>
  </div>`).join('');
$('#faq').addEventListener('click', e => {
  const btn = e.target.closest('.faq-q');
  if (!btn) return;
  const open = btn.getAttribute('aria-expanded') === 'true';
  btn.setAttribute('aria-expanded', String(!open));
  btn.nextElementSibling.classList.toggle('hidden', open);
  btn.querySelector('i').style.transform = open ? '' : 'rotate(45deg)';
});

// =====================================================================
// Mobile menu, scroll effects
// =====================================================================
const menuBtn = $('#menuBtn'), mobileMenu = $('#mobileMenu');
menuBtn.addEventListener('click', () => {
  const open = mobileMenu.classList.toggle('hidden') === false;
  menuBtn.setAttribute('aria-expanded', String(open));
  updateHeader();
});
mobileMenu.addEventListener('click', e => {
  if (e.target.closest('a')) { mobileMenu.classList.add('hidden'); menuBtn.setAttribute('aria-expanded', 'false'); updateHeader(); }
});

const toTop = $('#toTop');
const header = $('#header');
function updateHeader() {
  const scrolled = window.scrollY > 40;
  header.classList.toggle('solid', scrolled || !mobileMenu.classList.contains('hidden'));
  header.classList.toggle('compact', scrolled);
  toTop.classList.toggle('hidden', window.scrollY < 600);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

const navLinks = document.querySelectorAll('.nav-link');
const sectionObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (!entry.isIntersecting) return;
    navLinks.forEach(a => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
  });
}, { rootMargin: '-50% 0px -50% 0px' });
['about', 'services', 'doctors', 'hmo', 'contact'].forEach(id => sectionObserver.observe(document.getElementById(id)));

const revealObserver = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) { entry.target.classList.add('in'); revealObserver.unobserve(entry.target); }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => revealObserver.observe(el));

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

// =====================================================================
// Hero background video: pause button, and no autoplay for reduced motion
// =====================================================================
const heroVideo = $('#heroVideo'), videoToggle = $('#videoToggle');
function setVideoButton() {
  const paused = heroVideo.paused;
  videoToggle.setAttribute('aria-label', paused ? 'Play background video' : 'Pause background video');
  videoToggle.innerHTML = `<i class="fi-rr-${paused ? 'play' : 'pause'} leading-none flex" aria-hidden="true"></i>`;
}
videoToggle.addEventListener('click', () => { heroVideo.paused ? heroVideo.play() : heroVideo.pause(); });
heroVideo.addEventListener('play', setVideoButton);
heroVideo.addEventListener('pause', setVideoButton);
if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { heroVideo.removeAttribute('autoplay'); heroVideo.pause(); }
setVideoButton();

$('#year').textContent = new Date().getFullYear();
