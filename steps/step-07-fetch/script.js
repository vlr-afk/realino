/* Шаг 07 · fetch + состояния. Контракт — в README.md (там же каркас loadSchedule).
 * Рендер карточек перенеси из шага 4/5. */

var DATA_URL = '../../data/schedule.json';
var lastUrl = DATA_URL;
var statusEl = document.getElementById('status');
var retryEl = document.getElementById('retry');
var appEl = document.getElementById('app');

function renderDay(data, dayIndex) {
  var day = data.days[dayIndex];

  if (!day || !day.lessons || !day.lessons.length) {
    appEl.innerHTML = '<div class="empty">Пар нет</div>';
    return;
  }

var cards = '';
  for (var j = 0; j < day.lessons.length; j++) {
    var l = day.lessons[j];
    var roomText = l.room ? 'ауд. ' + l.room : 'Дистант';
    cards += '<div class="lesson-card" data-start="' + l.start + '"data-end="' + l.end + '">'+
      '<span class="lesson-num">' + l.badge + '</span>' +
      '<div><div class="lesson-subject' + l.subject + '</div>' +
      '<div class="lesson-meta">' + l.start + '-' + l.end + ' · ' + l.teacher + ' · ' + roomText + '</div></div>' +
      '</div>';
  }

  appEl.innerHTML = '<h2 class="day-title">' + day.weekday + '</h2>' + cards;
}

async function loadSchedule(url){
  lastUrl = url;


statusEl.textContent = 'Загрузка...';
retryEl.hidden = true;
appEl.innerHTML = '';

try{

  var response = await fetch(url);
  if (!response.ok){
    throw new Error ('HTTP' + response.status);
  }


var data = await response.json();

var isEmpty = !data.days || data.days.length === 0;
if(!isEmpty) {
  var hasLessons = false;
  for (var i = 0; i < data.days.length; i++) {
    if (data.days[i].lessons && data.days[i].lessons.length > 0) {
      hasLessons = true;
      break;
    }
  }
  isEmpty = !hasLessons;
}
if (isEmpty){
  statusEl.textContent = 'Пар нет';
  return;
}

renderDay(data,0);
statusEl.textContent = '';

} catch(e){
  console.error('Ошибка загрузки:', e );
  statusEl.textContent ='Не удалось загрузить расписание';
  retryEl.hidden = false;
 }
}

retryEl.addEventListener('click', function () { loadSchedule(lastUrl); });

loadSchedule(DATA_URL);


