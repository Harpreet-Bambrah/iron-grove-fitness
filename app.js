'use strict';

const classes = [
  { id: 'barbell', title: 'Barbell Foundations', day: 'Monday', time: '6:00 PM', type: 'Strength', coach: 'Mira', level: 'Beginner' },
  { id: 'tempo', title: 'Tempo Circuit', day: 'Tuesday', time: '7:00 AM', type: 'Cardio', coach: 'Dev', level: 'Intermediate' },
  { id: 'reset', title: 'Mobility Reset', day: 'Wednesday', time: '6:30 PM', type: 'Mobility', coach: 'Leena', level: 'All levels' },
  { id: 'ride', title: 'Indoor Ride', day: 'Friday', time: '5:30 PM', type: 'Cardio', coach: 'Dev', level: 'All levels' },
  { id: 'basics', title: 'Strength Basics', day: 'Saturday', time: '8:00 AM', type: 'Strength', coach: 'Mira', level: 'Beginner' },
  { id: 'stretch', title: 'Weekend Stretch', day: 'Saturday', time: '10:00 AM', type: 'Mobility', coach: 'Leena', level: 'All levels' },
];

const day = document.querySelector('#day');
const type = document.querySelector('#type');
const session = document.querySelector('#session');
const schedule = document.querySelector('#schedule');
const guest = document.querySelector('#guest');
const preview = document.querySelector('#preview');
const form = document.querySelector('#trial-form');

for (const value of new Set(classes.map(item => item.day))) day.add(new Option(value, value));
for (const value of new Set(classes.map(item => item.type))) type.add(new Option(value, value));
for (const item of classes) session.add(new Option(item.title + ' · ' + item.day + ', ' + item.time, item.id));

function renderSchedule() {
  const matches = classes.filter(item => (!day.value || item.day === day.value) && (!type.value || item.type === type.value));
  document.querySelector('#result-count').textContent = matches.length
    ? matches.length + (matches.length === 1 ? ' class' : ' classes')
    : 'No classes match. Change a filter or clear both.';
  schedule.innerHTML = matches.map(item => `
    <article>
      <h3>${item.title}</h3>
      <p>${item.day} · ${item.time}<br>${item.type} · ${item.level}<br>Coach ${item.coach}</p>
      <button type="button" data-session="${item.id}" aria-label="Try ${item.title}">Try this class</button>
    </article>`).join('');
}

day.addEventListener('change', renderSchedule);
type.addEventListener('change', renderSchedule);
document.querySelector('#clear').addEventListener('click', () => {
  day.value = '';
  type.value = '';
  renderSchedule();
});
schedule.addEventListener('click', event => {
  const button = event.target.closest('[data-session]');
  if (!button) return;
  session.value = button.dataset.session;
  preview.textContent = '';
  session.focus();
});
form.addEventListener('input', () => {
  guest.setCustomValidity('');
  preview.textContent = '';
});
form.addEventListener('submit', event => {
  event.preventDefault();
  const name = guest.value.trim();
  const item = classes.find(entry => entry.id === session.value);
  guest.setCustomValidity(name ? '' : 'Enter your name.');
  if (!form.reportValidity() || !item) return;
  preview.textContent = 'Demo booking for ' + name + ' · ' + item.title + ' · ' + item.day + ' at ' + item.time + '. No spot reserved.';
});
renderSchedule();
