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
