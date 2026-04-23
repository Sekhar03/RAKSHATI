(() => {
  const key = "project-hub-tasks";
  const taskInput = document.getElementById("taskInput");
  const addTask = document.getElementById("addTask");
  const taskList = document.getElementById("taskList");
  if (!taskInput || !addTask || !taskList) return;

  const state = JSON.parse(localStorage.getItem(key) || '{"tasks":[]}');

  function render() {
    taskList.innerHTML = "";
    state.tasks.forEach((task, i) => {
      const li = document.createElement("li");
      li.innerHTML = `${task} <button data-rm="${i}" type="button">Done</button>`;
      taskList.appendChild(li);
    });
    localStorage.setItem(key, JSON.stringify(state));
  }

  addTask.addEventListener("click", () => {
    const task = taskInput.value.trim();
    if (!task) return;
    state.tasks.push(task);
    taskInput.value = "";
    render();
  });

  taskList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-rm]");
    if (!button) return;
    state.tasks.splice(Number(button.getAttribute("data-rm")), 1);
    render();
  });

  render();
})();
