const timeDisplay = document.querySelector("#time");
const statusDisplay = document.querySelector("#status");
const startButton = document.querySelector("#start");
const resetButton = document.querySelector("#reset");
const modeButtons = [...document.querySelectorAll(".mode")];
let duration = 25 * 60;
let remaining = duration;
let interval = null;
let running = false;

function renderTime() {
  const minutes = Math.floor(remaining / 60).toString().padStart(2, "0");
  const seconds = (remaining % 60).toString().padStart(2, "0");
  timeDisplay.textContent = `${minutes}:${seconds}`;
  document.title = `${minutes}:${seconds} — FocusFlow`;
}
function stopTimer() {
  clearInterval(interval);
  interval = null;
  running = false;
  startButton.textContent = "Resume";
}
function tick() {
  if (remaining > 0) {
    remaining -= 1;
    renderTime();
  } else {
    stopTimer();
    statusDisplay.textContent = "Session complete. Nice work!";
    startButton.textContent = "Start again";
    if ("Notification" in window && Notification.permission === "granted") {
      new Notification("FocusFlow", { body: "Your session is complete." });
    }
  }
}
startButton.addEventListener("click", () => {
  if (running) {
    stopTimer();
    statusDisplay.textContent = "Paused. Take your time.";
    return;
  }
  if (remaining === 0) remaining = duration;
  running = true;
  startButton.textContent = "Pause";
  statusDisplay.textContent = "You're doing great. Keep going.";
  interval = setInterval(tick, 1000);
});
resetButton.addEventListener("click", () => {
  stopTimer();
  remaining = duration;
  renderTime();
  startButton.textContent = "Start focus";
  statusDisplay.textContent = "Ready when you are.";
});
modeButtons.forEach(button => button.addEventListener("click", () => {
  stopTimer();
  modeButtons.forEach(item => item.classList.toggle("active", item === button));
  duration = Number(button.dataset.minutes) * 60;
  remaining = duration;
  renderTime();
  startButton.textContent = "Start focus";
  statusDisplay.textContent = "Ready when you are.";
}));
renderTime();

// A small task list persisted locally in this browser.
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const emptyMessage = document.querySelector("#empty");
const taskCount = document.querySelector("#task-count");
let tasks = JSON.parse(localStorage.getItem("focusflow-tasks") || "[]");

function saveTasks() {
  localStorage.setItem("focusflow-tasks", JSON.stringify(tasks));
  renderTasks();
}
function renderTasks() {
  taskList.replaceChildren();
  tasks.forEach(task => {
    const item = document.createElement("li");
    item.className = `task${task.done ? " done" : ""}`;
    const label = document.createElement("label");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => {
      task.done = checkbox.checked;
      saveTasks();
    });
    const text = document.createElement("span");
    text.textContent = task.text;
    label.append(checkbox, text);
    const remove = document.createElement("button");
    remove.className = "delete";
    remove.type = "button";
    remove.setAttribute("aria-label", `Delete ${task.text}`);
    remove.textContent = "×";
    remove.addEventListener("click", () => {
      tasks = tasks.filter(entry => entry.id !== task.id);
      saveTasks();
    });
    item.append(label, remove);
    taskList.append(item);
  });
  const remainingTasks = tasks.filter(task => !task.done).length;
  taskCount.textContent = `${remainingTasks} left`;
  emptyMessage.hidden = tasks.length > 0;
}
taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ id: `${Date.now()}-${Math.random()}`, text, done: false });
  taskInput.value = "";
  saveTasks();
  taskInput.focus();
});
renderTasks();
