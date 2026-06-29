const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");
const filterBtns = document.querySelectorAll(".filter-btn");

let todos = JSON.parse(localStorage.getItem("todos")) || [];
let currentFilter = "all";

// Add Task
addBtn.addEventListener("click", () => {
  const text = taskInput.value.trim();

  if (text === "") {
    alert("Please enter a task.");
    return;
  }

  const todo = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  todos.push(todo);

  saveTodos();
  renderTodos();

  taskInput.value = "";
});

// Save in Local Storage
function saveTodos() {
  localStorage.setItem("todos", JSON.stringify(todos));
}

// Render Tasks
function renderTodos() {
  taskList.innerHTML = "";

  let filteredTodos = todos;

  if (currentFilter === "active") {
    filteredTodos = todos.filter((todo) => !todo.completed);
  }

  if (currentFilter === "completed") {
    filteredTodos = todos.filter((todo) => todo.completed);
  }

  filteredTodos.forEach((todo) => {
    const li = document.createElement("li");
    li.classList.add("task-item");

    li.innerHTML = `
      <div class="left">
        <input
          type="checkbox"
          class="checkbox"
          data-id="${todo.id}"
          ${todo.completed ? "checked" : ""}
        >

        <span
          class="${todo.completed ? "completed" : ""}"
        >
          ${todo.text}
        </span>
      </div>

      <div class="actions">
        <button
          class="edit-btn"
          data-id="${todo.id}"
        >
          Edit
        </button>

        <button
          class="delete-btn"
          data-id="${todo.id}"
        >
          Delete
        </button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Event Delegation
taskList.addEventListener("click", (e) => {
  const id = Number(e.target.dataset.id);

  // Delete
  if (e.target.classList.contains("delete-btn")) {
    todos = todos.filter((todo) => todo.id !== id);

    saveTodos();
    renderTodos();
  }

  // Edit
  if (e.target.classList.contains("edit-btn")) {
    const newText = prompt("Edit your task:");

    if (newText && newText.trim() !== "") {
      todos = todos.map((todo) => {
        if (todo.id === id) {
          todo.text = newText;
        }
        return todo;
      });

      saveTodos();
      renderTodos();
    }
  }
});

// Checkbox Event
taskList.addEventListener("change", (e) => {
  if (e.target.classList.contains("checkbox")) {
    const id = Number(e.target.dataset.id);

    todos = todos.map((todo) => {
      if (todo.id === id) {
        todo.completed = !todo.completed;
      }
      return todo;
    });

    saveTodos();
    renderTodos();
  }
});

// Filter Buttons
filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterBtns.forEach((b) =>
      b.classList.remove("active")
    );

    btn.classList.add("active");

    currentFilter = btn.dataset.filter;

    renderTodos();
  });
});

// Initial Render
renderTodos();