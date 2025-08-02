//как я писал в 2017

const inputElement = document.querySelector(".input");
const buttonElement = document.querySelector(".addButton");
const tasksContainer = document.querySelector(".tasksContainer");
const todoTitle = document.querySelector(".titleTodo");

const tasks = [];

let viewInput = false;
let viiewInputForTitle = false;

inputElement.addEventListener("input", function () {
  buttonElement.disabled = this.value.trim() === "";
});

buttonElement.disabled = inputElement.value === "";

todoTitle.addEventListener("dblclick", function () {
  viiewInputForTitle = true;

  if (viiewInputForTitle) {
    const container = document.createElement("div");

    const input = document.createElement("input");
    input.type = "text";
    input.value = this.textContent;

    const button = document.createElement("button");
    button.className = "changeTitle";
    button.textContent = "Подтвердить";

    container.append(input, button);

    const originalElement = this;
    originalElement.style.display = "none";
    originalElement.parentNode.insertBefore(container, originalElement);

    input.focus();

    button.addEventListener("click", function () {
      originalElement.textContent = input.value;

      originalElement.style.display = "";

      viiewInputForTitle = false;
      container.remove();
    });
  }
});

inputElement.addEventListener("change", (event) => {
  const value = event.target.value;
});

function renderTasks() {
  if (tasksContainer) {
    console.log("tasksContainer1", tasksContainer);
    tasksContainer.innerHTML = tasks
      .map((task) => {
        return `<ul class="task-item" data-id="${task.id}">
            <li>
              ${
                viewInput
                  ? `<input type="text" class="inputForChange" value="${task.value}" />`
                  : `<span class="myTask">${task.value}</span>`
              }
                ${
                  viewInput
                    ? `<button class='changeButton'>Подтвердить</button>`
                    : `<button class='deleteButton'>×</button>`
                }
              
            </li>
          </ul>`;
      })
      .join("");
  }
}

buttonElement.addEventListener("click", () => {
  const task = inputElement.value.trim();

  if (task === "") return;
  const randomId = Math.floor(Math.random() * 1000000);
  tasks.push({ id: randomId, value: task });
  console.log("inputElement", task);
  renderTasks();

  inputElement.value = "";
  buttonElement.disabled = true;
});

tasksContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("deleteButton")) {
    const listItem = event.target.closest("ul");
    const idToDelete = Number(listItem.dataset.id);
    const indexToDelete = tasks.findIndex((task) => task.id === idToDelete);
    if (indexToDelete !== -1) {
      tasks.splice(indexToDelete, 1);
      renderTasks();
    }
  }
});

tasksContainer.addEventListener("dblclick", () => {
  viewInput = true;
  renderTasks();
});

tasksContainer.addEventListener("click", (event) => {
  if (event.target.classList.contains("changeButton")) {
    const listItem = event.target.closest(".task-item");
    const idToChange = Number(listItem.dataset.id);
    const indexToChange = tasks.findIndex((task) => task.id === idToChange);
    const input = listItem.querySelector(".inputForChange");
    tasks[indexToChange].value = input.value;

    viewInput = false;
    renderTasks();
  }
});
