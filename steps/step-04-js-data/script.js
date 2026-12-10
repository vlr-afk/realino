/* Шаг 04 · рендер дня из данных.
 * Данные: window.SCHEDULE (подключён в index.html из ../../data/schedule.js).
 * Контракт: renderDay(dayIndex) — глобальная, рисует в #app. См. README.md.
 * Подсказки с готовыми кусками кода — в README, раздел «Подсказки». */

function renderDay(dayIndex) {
  var day = window.SCHEDULE.days[dayIndex];
  var app = document.getElementById('app');

  if(!day ||!day.lessons||day.lessons.length === 0){
    app.innerHTML ='<div class ="empty">Пар нет</div>';
      return;
  } 
    
    var cards = day.lessons.map(function (l) {
  var room = l.roomText === null ? 'Дистант' : 'ауд. ' + l.room;
  return '<div class="lesson-card">' +
    '<span class="lesson-num">' + l.badge + '</span>' +
    '<div><div class="lesson-subject">' + l.subject + '</div>' +
    '<div class="lesson-meta">' + l.start + '–' + l.end + ' · ' + l.teacher + ' · ' + roomText + '</div></div>' +
    '</div>';
}).join('');

app.innerHTML = '<h2 class = "day-title">' + day.weekday + '</h2>' + cards;
  }
}
renderDay(0);    
  // TODO 1: возьми день из SCHEDULE.days[dayIndex]
  // TODO 2: если дня нет или lessons пуст → «Пар нет» в #app, выход
  // TODO 3: собери HTML карточек (.lesson-card, .lesson-num = badge; room null → «Дистант»)
  // TODO 4: вставь заголовок дня (weekday) + карточки в #app через innerHTML

// TODO 5: при открытии страницы покажи понедельник
// renderDay(0);
