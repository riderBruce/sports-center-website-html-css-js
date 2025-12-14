const clock = (function () {
  const clock = document.getElementById("clock");
  function updateClock() {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, "0");
    const minutes = String(now.getMinutes()).padStart(2, "0");
    const seconds = String(now.getSeconds()).padStart(2, "0");

    const timeString = `${hours}:${minutes}:${seconds}`;
    clock.textContent = timeString;
  }
  setInterval(updateClock, 1000); // 1 second
  updateClock(); // run once immediately
})();

const todo = (function () {
  const taskInput = document.getElementById("taskInput");
  const addTaskBtn = document.getElementById("addTaskBtn");
  const taskList = document.getElementById("taskList");

  addTaskBtn.addEventListener("click", addTask);
  taskInput.addEventListener("keypress", (e) => {
    if (e.key === "Enter") addTask();
  });

  function addTask() {
    const todo = taskInput.value.trim();
    if (todo === "") return;

    const li = document.createElement("li");
    li.textContent = todo;
    li.addEventListener("click", () => {
      li.classList.toggle("completed");
    });

    const rmBtn = document.createElement("button");
    rmBtn.textContent = "x";
    rmBtn.classList = "remove-btn";
    rmBtn.addEventListener("click", (e) => {
      e.stopPropagation(); // do not bubble this to li
      taskList.removeChild(li);
    });

    li.appendChild(rmBtn);
    taskList.appendChild(li);

    taskInput.value = "";
  }
})();
