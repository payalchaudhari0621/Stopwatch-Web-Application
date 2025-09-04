let startTime, interval;
let running = false;

function formatTime(ms) {
  const totalSeconds = Math.floor(ms / 1000);
  const hours = String(Math.floor(totalSeconds / 3600)).padStart(2, '0');
  const minutes = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, '0');
  const seconds = String(totalSeconds % 60).padStart(2, '0');
  return `${hours}:${minutes}:${seconds}`;
}

function updateDisplay() {
  const now = Date.now();
  const elapsed = now - startTime;
  document.getElementById('display').textContent = formatTime(elapsed);
}

function start() {
  if (!running) {
    startTime = Date.now() - (window.elapsed || 0);
    interval = setInterval(updateDisplay, 100);
    running = true;
  }
}

function stop() {
  if (running) {
    clearInterval(interval);
    window.elapsed = Date.now() - startTime;
    running = false;
  }
}

function reset() {
  clearInterval(interval);
  document.getElementById('display').textContent = '00:00:00';
  document.getElementById('laps').innerHTML = '';
  window.elapsed = 0;
  running = false;
}

function lap() {
  if (running) {
    const lapTime = document.getElementById('display').textContent;
    const lapEntry = document.createElement('div');
    lapEntry.className = 'lap';
    lapEntry.textContent = `Lap ${document.getElementById('laps').children.length + 1}: ${lapTime}`;
    document.getElementById('laps').appendChild(lapEntry);
  }
}