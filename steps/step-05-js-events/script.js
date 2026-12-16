/* Шаг 05 · дни, избранное, таймер. Контракт — в README.md.
 * Перенеси сюда свой renderDay из шага 4 (данные SCHEDULE уже подключены в index.html). */

var FAV_KEY = 'kitis-de:fav';
var GROUP = 'ИСр24-1';

function renderDay(i) {
  var day = window.SCHEDULE.days[i];
  var app = document.getElementById('app');
  
  if (!day || !day.lessons || !day.lessons.length) {
    app.innerHTML = '<div class="empty">Пар нет</div>';
    return;
  }

  var cards = '';
  for (var j = 0; j < day.lessons.length; j++) {
    var l = day.lessons[j];
    var roomText = l.room ? 'ауд. ' + l.room : 'Дистант';
    cards += '<div class="lesson-card" data-start="' + l.start + '" data-end="' + l.end + '">' +
      '<span class="lesson-num">' + l.badge + '</span>' +
      '<div><div class="lesson-subject">' + l.subject + '</div>' +
      '<div class="lesson-meta">' + l.start + '–' + l.end + ' · ' + l.teacher + ' · ' + roomText + '</div></div>' +
      '</div>';
  }
    
  app.innerHTML = '<h2 class="day-title">' + day.weekday + '</h2>' + cards;
}

function selectDay(i) {
  var buttons = document.querySelectorAll('.day-btn');
  for (var j = 0; j < buttons.length; j++) {
    buttons[j].classList.remove('active');
  }
  var btn = document.querySelector('.day-btn[data-day="' + i + '"]');
  if (btn) btn.classList.add('active');
  renderDay(i);
}

function updateFav() {
  var isFav = localStorage.getItem(FAV_KEY) === GROUP;
  var btn = document.getElementById('fav-btn');
  btn.setAttribute('aria-pressed', isFav ? 'true' : 'false');
  btn.textContent = isFav ? '★ В избранном' : '☆ В избранное';
}

function getNow() {
  var nowParam = new URLSearchParams(location.search).get('now');
  return nowParam ? new Date(nowParam) : new Date();
}

function getDayIndex(date) {
  var jsDay = date.getDay();
  return jsDay === 0 ? 6 : jsDay - 1;
}

function tick() {
  var now = getNow();
  var currentMin = now.getHours() * 60 + now.getMinutes();
  
  var currentCards = document.querySelectorAll('.lesson-card.current');
  for (var i = 0; i < currentCards.length; i++) {
    currentCards[i].classList.remove('current');
  }
  
  var found = false;
  var cards = document.querySelectorAll('.lesson-card');
  for (var i = 0; i < cards.length; i++) {
    var card = cards[i];
    var startStr = card.getAttribute('data-start');
    var endStr = card.getAttribute('data-end');
    
    if (startStr && endStr) {
      var startParts = startStr.split(':');
      var endParts = endStr.split(':');
      var startMin = parseInt(startParts[0]) * 60 + parseInt(startParts[1]);
      var endMin = parseInt(endParts[0]) * 60 + parseInt(endParts[1]);
      
      if (currentMin >= startMin && currentMin < endMin) {
        card.classList.add('current');
        var endMs = new Date(now.getFullYear(), now.getMonth(), now.getDate(), parseInt(endParts[0]), parseInt(endParts[1])).getTime();
        var diffMin = Math.ceil((endMs - now.getTime()) / 60000);
        document.getElementById('timer').textContent = 'До конца пары: ' + diffMin + ' мин';
        found = true;
      }
    }
  }
  
  if (!found) document.getElementById('timer').textContent = 'Пар нет';
}

document.addEventListener('DOMContentLoaded', function() {
  updateFav();
  
  var favBtn = document.getElementById('fav-btn');
  favBtn.addEventListener('click', function() {
    if (localStorage.getItem(FAV_KEY) === GROUP) {
      localStorage.removeItem(FAV_KEY);
    } else {
      localStorage.setItem(FAV_KEY, GROUP);
    }
    updateFav();
  });

  var nowParam = new URLSearchParams(location.search).get('now');
  var startDay = nowParam ? getDayIndex(new Date(nowParam)) : 0;
  selectDay(startDay);

  var dayButtons = document.querySelectorAll('.day-btn');
  for (var i = 0; i < dayButtons.length; i++) {
    dayButtons[i].addEventListener('click', function() {
      selectDay(parseInt(this.getAttribute('data-day')));
    });
  }

  tick();
  setInterval(tick, 1000);
});
// TODO 1: renderDay(dayIndex) — из шага 4 (.lesson-card, .lesson-num = badge, «Дистант», «Пар нет»).

// TODO 2: selectDay(i): снять .active со всех .day-btn, поставить нужной, вызвать renderDay(i).

// TODO 3: клики по .day-btn: querySelectorAll + forEach + addEventListener('click', …).
//         Номер дня бери из btn.dataset.day (это строка → Number(...)).

// TODO 4: избранное:
//   клик по #fav-btn: если localStorage[FAV_KEY] === GROUP → removeItem, иначе setItem(FAV_KEY, GROUP);
//   обнови aria-pressed и текст кнопки («★ В избранном» / «☆ В избранное»);
//   при загрузке восстанови состояние из localStorage.

// TODO 5: время:
//   getNow(): ?now=YYYY-MM-DDTHH:MM из адреса → new Date(строка), иначе new Date();
//   при загрузке с ?now: открой день, чья date совпадает с датой now (сравнивай локальные
//   год-месяц-день, не toISOString — часовой пояс сдвинет дату);
//   tick(): сними .current со всех карточек; найди пару, где start <= сейчас < end
//   (переведи «ЧЧ:ММ» в минуты: h*60+m); повесь .current на её карточку;
//   #timer = 'До конца пары: ' + Math.ceil((конец - сейчас) / 60000) + ' мин';
//   setInterval(tick, 1000).

// TODO 6: старт: без ?now — selectDay(0); с ?now — день из now. Восстанови избранное. Запусти tick.
