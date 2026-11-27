// Quiz widget. Markup: <div class="quiz"><p>Question</p><button data-ok>Right</button><button>Wrong</button>...<div class="fb"></div></div>
document.querySelectorAll('.quiz').forEach(function (q) {
  var fb = q.querySelector('.fb');
  q.querySelectorAll('button').forEach(function (b) {
    b.addEventListener('click', function () {
      q.querySelectorAll('button').forEach(function (x) { x.classList.remove('right', 'wrong'); });
      if (b.hasAttribute('data-ok')) {
        b.classList.add('right');
        fb.textContent = 'Correct. ' + (q.dataset.why || '');
      } else {
        b.classList.add('wrong');
        fb.textContent = 'Not quite. Try again, then check the playbook section named below the quiz.';
      }
    });
  });
});
