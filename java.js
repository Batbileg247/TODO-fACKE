const input = document.querySelector(`#input`);
const addElment = document.querySelector(`#add`);
const tasksText = document.querySelector(`#tasktxt`);
const allBtn = document.getElementById("all");
const activeBtn = document.getElementById("active");
const compBtn = document.getElementById("comp");
const counter = document.getElementById("counter");

let tasks = [];
let taskId = 1;

const add = () => {
  const todoText = input.value;
  const task = {
    id: taskId,
    text: todoText,
    isComplete: false,
  };

  if (todoText.length === 0) {
    return window.alert("Please enter a task!");
  }

  tasks.push(task);

  taskId++;

  clearInput();
  showCompleted();
  renderTasks(tasks);
};

const renderTasks = (tasksArr) => {
  let taskElementsHTML = "";

  tasksArr.forEach((task) => {
    const taskElement = createTaskElement(task);

    taskElementsHTML += taskElement;
  });

  tasksText.innerHTML = taskElementsHTML;
  showCompleted();
};

const deleteTask = (id) => {
  if (confirm("Are you sure you want to delete this task?")){
    const newTasks = tasks.filter((task) => task.id !== id);
  tasks.length = 0;
  tasks.push(...newTasks);
  return renderTasks(newTasks);
  } else {
    return
  }
};

const createTaskElement = (task) => {
  return `<div class="tax" id="task">
         <div class="tast">
         <div class="hoyr"><input type="checkbox" onclick="toggleComplete(${
           task.id
         })" class="task__checkbox" ${task.isComplete && "checked"} />
         <p class="task__text ${task.isComplete && "del"}">${
    task.text
  }</p></div>
         <button class="task__delete" onclick="deleteTask(${
           task.id
         })">Delete</button>
         </div>
      </div>
      `;
};

const clearInput = () => {
  input.value = "";
};

const toggleComplete = (taskId) => {
  const newTasks = tasks.map((task) => {
    if (task.id === taskId) {
      const newTask = {
        ...task,
        isComplete: !task.isComplete,
      };
      return newTask;
    } else {
      return task;
    }
  });

  tasks = newTasks;
  renderTasks(tasks);
};

const allBtnClicked = () => {
  allBtn.classList.add("active");
  activeBtn.classList.remove("active");
  compBtn.classList.remove("active");
  renderTasks(tasks);
};
const activeBtnClicked = () => {
  activeBtn.classList.add("active");
  allBtn.classList.remove("active");
  compBtn.classList.remove("active");

  const activeTasks = tasks.filter((task) => task.isComplete !== true);

  renderTasks(activeTasks);
};
const compBtnClicked = () => {
  compBtn.classList.add("active");
  allBtn.classList.remove("active");
  activeBtn.classList.remove("active");

  const activeTasks = tasks.filter((task) => task.isComplete === true);

  renderTasks(activeTasks);
};
const showCompleted = () => {
  let completedTask = tasks.filter((task) => task.isComplete === true);
  const countTask = tasks.length;
  if (countTask !== 0) {
    return (counter.innerHTML = `<div class="etseg"><p>${completedTask.length} of ${tasks.length} tasks completed</p><button class="clearcomp" onclick="chinba()"><p>Clear completed</p></button></div>`);
  } else {
    return (counter.innerHTML = `<div class="texttom">No tasks yet. Add one above!</div>`);
  }
};
function chinba() {
  if (confirm("Are you sure you want to clear all completed tasks?")) {
    let completedTask = tasks.filter((task) => task.isComplete !== true);
    tasks.length = 0;
    tasks.push(...completedTask);
    return renderTasks(completedTask);
  } else {
    return;
  }
}

allBtn.addEventListener("click", allBtnClicked);
activeBtn.addEventListener("click", activeBtnClicked);
compBtn.addEventListener("click", compBtnClicked);
const filter = addElment.addEventListener("click", add);
