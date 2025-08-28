const numberEl = document.getElementById('number');
    const scoreEl = document.getElementById('score');
    const roundEl = document.getElementById('round');
    const hepBtn = document.getElementById('hepBtn');
    const startBtn = document.getElementById('startBtn');
    const resetBtn = document.getElementById('resetBtn');
    const timeFill = document.getElementById('timeFill');
    const livesArea = document.getElementById('livesArea');

    let score = 0;
    let round = 1;
    let lives = 3;
    let intervalMs = 1600;
    const minInterval = 700;
    let timerId = null;
    let current = null;
    let isMultiple = false;
    let clickedThisRound = false;
    let running = false;

    const rnd = (min, max)=> Math.floor(Math.random()*(max-min+1))+min;

    function setLives(n){
      livesArea.innerHTML = '❤️'.repeat(n).split('').map(h=>`<span class="heart">${h}</span>`).join('');
    }

    function nextRound(){
      if(isMultiple && !clickedThisRound){
        loseLife('مضرب ۳ بود و نزدی!');
        if(!running) return;
      }

      clickedThisRound = false;

      current = rnd(10,99);
      isMultiple = current % 3 === 0;
      numberEl.textContent = current;

      timeFill.style.animation = 'none';
      timeFill.offsetHeight;
      timeFill.style.animation = `drain ${intervalMs}ms linear forwards`;
    }

    function startGame(){
      if(running) return;
      running = true;
      startBtn.disabled = true;
      hepBtn.disabled = false;
      nextRound();
      timerId = setInterval(nextRound, intervalMs);
    }

    function stopGame(){
      running = false;
      startBtn.disabled = false;
      hepBtn.disabled = true;
      clearInterval(timerId);
      timeFill.style.animation = 'none';
    }

    function resetGame(){
      stopGame();
      score = 0; round = 1; lives = 3; intervalMs = 1600;
      scoreEl.textContent = score;
      roundEl.textContent = round;
      numberEl.textContent = '—';
      setLives(lives);
    }

    function loseLife(reason=''){
      lives--;
      setLives(lives);
      if(lives <= 0){
        stopGame();
        numberEl.textContent = 'Game Over 😵';
        alert(`بازی تمام شد!\nامتیاز نهایی: ${score}\n${reason? 'علت آخرین باخت: '+reason : ''}`);
      }
    }

    function onHepClick(){
      if(!running || clickedThisRound) return;

      if(isMultiple){
        clickedThisRound = true;
        score++;
        scoreEl.textContent = score;

        if(score % 5 === 0){
          round++;
          roundEl.textContent = round;
          intervalMs = Math.max(minInterval, Math.round(intervalMs * 0.9));
          clearInterval(timerId);
          timerId = setInterval(nextRound, intervalMs);

          timeFill.style.animation = 'none';
          timeFill.offsetHeight;
          timeFill.style.animation = `drain ${intervalMs}ms linear forwards`;
        }

        hepBtn.animate([{transform:'scale(1)'},{transform:'scale(0.95)'},{transform:'scale(1)'}],
                       {duration:140, easing:'ease-out'});

      } else {
        clickedThisRound = true;
        loseLife('روی عددی که مضرب ۳ نبود کلیک کردی!');
      }
    }

    hepBtn.addEventListener('click', onHepClick);
    startBtn.addEventListener('click', startGame);
    resetBtn.addEventListener('click', resetGame);

    resetGame();