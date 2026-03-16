// Select all desktop icons
const icons = document.querySelectorAll(".icon");

// Select all windows
const windows = document.querySelectorAll(".window");

// Z-index counter so newest window comes to front
let highestZ = 1;

// OPEN WINDOW
icons.forEach(icon => {
  icon.addEventListener("click", () => {
    const windowId = icon.getAttribute("data-window");
    const targetWindow = document.getElementById(windowId);

    if (targetWindow) {
      targetWindow.classList.remove("hidden");

      highestZ++;
      targetWindow.style.zIndex = highestZ;
      targetWindow.style.top = `${50 + highestZ * 5}px`;
      targetWindow.style.left = `${50 + highestZ * 5}px`;
    }
  });
});

// CLOSE WINDOW
const closeButtons = document.querySelectorAll(".close-btn");

closeButtons.forEach(button => {
  button.addEventListener("click", (e) => {
    const windowElement = e.target.closest(".window");
    windowElement.classList.add("hidden");
  });
});

// BRING WINDOW TO FRONT WHEN CLICKED
windows.forEach(win => {
  win.addEventListener("mousedown", () => {
    highestZ++;
    win.style.zIndex = highestZ;
  });
});

// DRAG FUNCTIONALITY
let currentDragging = null;
let offsetX, offsetY;

windows.forEach(win => {
  const titleBar = win.querySelector('.title-bar');
  titleBar.addEventListener('mousedown', (e) => {
    currentDragging = win;
    offsetX = e.clientX - win.offsetLeft;
    offsetY = e.clientY - win.offsetTop;
    highestZ++;
    win.style.zIndex = highestZ;
  });
});

document.addEventListener('mousemove', (e) => {
  if (currentDragging) {
    currentDragging.style.left = `${e.clientX - offsetX}px`;
    currentDragging.style.top = `${e.clientY - offsetY}px`;
  }
});

document.addEventListener('mouseup', () => {
  currentDragging = null;
});

// CLOCK UPDATE
const clock = document.getElementById('clock');
function updateClock() {
  const now = new Date();
  const time = now.toLocaleTimeString('en-US', { hour12: false });
  clock.textContent = time;
}
setInterval(updateClock, 1000);
updateClock();

// START MENU
const startButton = document.querySelector('.start-button');
const startMenu = document.querySelector('.start-menu');

startButton.addEventListener('click', () => {
  startMenu.classList.toggle('hidden');
});

document.addEventListener('click', (e) => {
  if (!startMenu.contains(e.target) && !startButton.contains(e.target)) {
    startMenu.classList.add('hidden');
  }
});

// KEYBOARD SUPPORT
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') {
    windows.forEach(win => win.classList.add('hidden'));
    startMenu.classList.add('hidden');
  }
});

icons.forEach(icon => {
  icon.tabIndex = 0;
  icon.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      icon.click();
    }
  });
});

// CLOSE WINDOWS BY CLICKING OUTSIDE ON MOBILE
if (window.innerWidth <= 768) {
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.window') && !e.target.closest('.icon') && !e.target.closest('.start-button') && !e.target.closest('.start-menu')) {
      windows.forEach(win => win.classList.add('hidden'));
      startMenu.classList.add('hidden');
    }
  });
}

