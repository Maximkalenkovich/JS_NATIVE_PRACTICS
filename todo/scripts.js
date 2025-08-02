// нынешние практики

const TodoApp = (() => {
  const elements = {
    input: document.querySelector(".input"),
    addButton: document.querySelector(".addButton"),
    tasksContainer: document.querySelector(".tasksContainer"),
    todoTitle: document.querySelector(".titleTodo"),
  };

  const state = {
    tasks: [],
    editMode: {
      active: false,
      taskId: null,
    },
    titleEdit: false,
  };

  function init() {
    setupEventListeners();
    updateAddButtonState();
  }

  function setupEventListeners() {
    elements.input.addEventListener("input", updateAddButtonState);
    elements.addButton.addEventListener("click", addTask);
    elements.todoTitle.addEventListener("dblclick", startTitleEdit);
    elements.tasksContainer.addEventListener("click", handleTaskAction);
    elements.tasksContainer.addEventListener("dblclick", startTaskEdit);
  }

  function updateAddButtonState() {
    elements.addButton.disabled = elements.input.value.trim() === "";
  }

  function addTask() {
    const taskText = elements.input.value.trim();
    if (!taskText) return;

    state.tasks.push({
      id: Date.now(),
      value: taskText,
    });

    elements.input.value = "";
    updateAddButtonState();
    renderTasks();
  }
  function renderTasks() {
    const fragment = document.createDocumentFragment();

    state.tasks.forEach((task) => {
      const taskElement = createTaskElement(task);
      fragment.appendChild(taskElement);
    });

    elements.tasksContainer.innerHTML = "";
    elements.tasksContainer.appendChild(fragment);
  }

  function createTaskElement(task) {
    const taskItem = document.createElement("div");
    taskItem.className = "task-item";
    taskItem.dataset.id = task.id;

    const isEditing =
      state.editMode.active && state.editMode.taskId === task.id;

    taskItem.innerHTML = `
      <li>
        ${
          isEditing
            ? `<input type="text" class="inputForChange" value="${escapeHtml(
                task.value
              )}" />`
            : `<span class="myTask">${escapeHtml(task.value)}</span>`
        }
        ${
          isEditing
            ? `<button class='changeButton'>Подтвердить</button>`
            : `<button class='deleteButton'>×</button>`
        }
      </li>
    `;

    return taskItem;
  }

  function handleTaskAction(event) {
    const taskItem = event.target.closest(".task-item");
    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);

    if (event.target.classList.contains("deleteButton")) {
      deleteTask(taskId);
    } else if (event.target.classList.contains("changeButton")) {
      saveTaskEdit(taskId, taskItem);
    }
  }

  function deleteTask(taskId) {
    state.tasks = state.tasks.filter((task) => task.id !== taskId);
    renderTasks();
  }

  function startTaskEdit(event) {
    const taskItem = event.target.closest(".task-item");
    if (!taskItem) return;

    const taskId = Number(taskItem.dataset.id);
    state.editMode = { active: true, taskId };
    renderTasks();
    taskItem.querySelector(".inputForChange")?.focus();
  }

  function saveTaskEdit(taskId, taskItem) {
    const input = taskItem.querySelector(".inputForChange");
    const newValue = input.value.trim();

    if (newValue) {
      const task = state.tasks.find((t) => t.id === taskId);
      if (task) task.value = newValue;
    }

    state.editMode = { active: false, taskId: null };
    renderTasks();
  }

  function startTitleEdit() {
    if (state.titleEdit) return;

    state.titleEdit = true;
    const originalText = elements.todoTitle.textContent;

    const container = document.createElement("div");
    const input = document.createElement("input");
    input.type = "text";
    input.value = originalText;

    const button = document.createElement("button");
    button.className = "changeTitle";
    button.textContent = "Подтвердить";

    container.append(input, button);
    elements.todoTitle.style.display = "none";
    elements.todoTitle.parentNode.insertBefore(container, elements.todoTitle);
    input.focus();

    const saveTitle = () => {
      elements.todoTitle.textContent = input.value.trim() || originalText;
      elements.todoTitle.style.display = "";
      container.remove();
      state.titleEdit = false;
    };

    button.addEventListener("click", saveTitle);
    input.addEventListener("keyup", (e) => e.key === "Enter" && saveTitle());
  }

  function escapeHtml(unsafe) {
    return unsafe
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  return {
    init,
  };
})();

document.addEventListener("DOMContentLoaded", TodoApp.init);
