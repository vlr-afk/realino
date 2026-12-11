var FAV_KEY = 'kitis-de:fav';
var GROUP = 'ИСр24-1';

function renderDay(dayIndex) {
  var day = window.SCHEDULE.days[dayIndex];
  var app = document.getElementById('app');

  if (!day || !day.lessons || day.lessons.length === 0) {
    app.innerHTML = '<div class="empty">пар нет</div>';
    return;
  }

  var cards = day.lessons.map(function (l) {
    var roomText = l.room === null ? 'Дистант' : 'ауд. ' + l.room;
    return '<div class="lesson-card" data-num="' + l.badge + '">' +
      '<span class="lesson-num">' + l.badge + '</span>' +
      '<div class="lesson-subject">' + l.subject + '</div>' +
      '<div class="lesson-meta">' + l.start + '–' + l.end + ' • ' +
        l.teacher + ' • ' + roomText + '</div>' +
      '</div>';
  }).join('');

  app.innerHTML = '<h2 class="day-title">' + day.weekday + '</h2>' + cards;
}

var FAV_KEY = 'kitis-de-fav';
var GROUP = 'ИСр24-1';

function selectDay(i) {

  document.querySelectorAll('.day-btn').forEach(function (btn) {
    btn.classList.remove('active');
  });

  var targetBtn = document.querySelector('.day-btn[data-day="' + i + '"]');
  if (targetBtn) {
    targetBtn.classList.add('active');
  }

  renderDay(i);
}

document.querySelectorAll('.day-btn').forEach(function (btn) {
  btn.addEventListener('click', function () {
    var day = Number(btn.dataset.day); 
    selectDay(day);
  });
});

var favBtn = document.getElementById('fav-btn');

function updateFavButton() {
  var isFav = localStorage.getItem(FAV_KEY) === GROUP;
  if (favBtn) {
    favBtn.setAttribute('aria-pressed', String(isFav));
    favBtn.textContent = isFav ? 'В избранном' : 'Не в избранном';
  }
}

if (favBtn) {
  favBtn.addEventListener('click', function () {
    if (localStorage.getItem(FAV_KEY) === GROUP) {
      localStorage.removeItem(FAV_KEY);
    } else {
      localStorage.setItem(FAV_KEY, GROUP);
    }
    updateFavButton();
  });
}

updateFavButton();

function getNow() {
  var params = new URLSearchParams(location.search);
  var nowParam = params.get('now');
  if (nowParam) {
    return new Date(nowParam);
  }
  return new Date();
}

function findDayIndex(now) {
  var y = now.getFullYear();
  var m = now.getMonth();   
  var d = now.getDate();

  for (var i = 0; i < window.SCHEDULE.days.length; i++) {
    var sd = new Date(window.SCHEDULE.days[i].date);
    if (sd.getFullYear() === y && sd.getMonth() === m && sd.getDate() === d) {
      return i;
    }
  }
  return null;
}

function tick() {
  var now = getNow();


  document.querySelectorAll('.lesson-card').forEach(function (card) {
    card.classList.remove('current');
  });

  var dayIdx = findDayIndex(now);
  if (dayIdx === null) {

    var timerEl = document.getElementById('timer');
    if (timerEl) timerEl.textContent = '';
    return;
  }

  var day = window.SCHEDULE.days[dayIdx];
  var currentMinutes = now.getHours() * 60 + now.getMinutes();

  var activeCard = null;
  var minToNext = Infinity; 

  if (day.lessons) {
    for (var i = 0; i < day.lessons.length; i++) {
      var l = day.lessons[i];
      var sh = parseInt(l.start.split(':')[0], 10);
      var sm = parseInt(l.start.split(':')[1], 10);
      var eh = parseInt(l.end.split(':')[0], 10);
      var em = parseInt(l.end.split(':')[1], 10);
      var startMin = sh * 60 + sm;
      var endMin = eh * 60 + em;

      if (currentMinutes >= startMin && currentMinutes < endMin) {
        // Пара идёт сейчас
        var cards = document.querySelectorAll('.lesson-card');
        if (cards[i]) {
          activeCard = cards[i];
        }
        break;
      }

      if (startMin > currentMinutes && (startMin - currentMinutes) < minToNext) {
        minToNext = startMin - currentMinutes;
      }
    }
  }

  if (activeCard) {
    activeCard.classList.add('current');
  }

  var timerEl = document.getElementById('timer');
  if (timerEl) {
    if (minToNext < Infinity) {
      timerEl.textContent = 'До начала пары: ' + minToNext + ' мин';
    } else {
      timerEl.textContent = '';
    }
  }
}

(function init() {
  var now = getNow();
  var dayIdx = findDayIndex(now);

  if (dayIdx !== null) {
    selectDay(dayIdx);
  } else {
    selectDay(0);
  }

  updateFavButton();
  tick();
  setInterval(tick, 1000);
})();
