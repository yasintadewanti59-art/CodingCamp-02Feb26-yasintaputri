let todos = [];
let selectedIndex = -1;

function addTodo() {
  const todoInput = document.getElementById("todo-input");
  const todoDate = document.getElementById("todo-date");

  if (todoInput.value === "" || todoDate.value === "") {
    alert("Enter todo item and date!");
    return;
  }

  todos.push({
    text: todoInput.value,
    date: todoDate.value
  });

  todoInput.value = "";
  todoDate.value = "";
  renderTodo();
}

function renderTodo() {
  const list = document.getElementById("todoList");
  list.innerHTML = "";

  if (todos.length === 0) {
    list.innerHTML = "<li>No Todos List Available</li>";
    return;
  }

  todos.forEach((todo, index) => {
    list.innerHTML += `
      <li onclick="selectTodo(${index})">
        ${todo.text} <small>(${todo.date})</small>
      </li>
    `;
  });
}

function selectTodo(index) {
  selectedIndex = index;
  document.getElementById("todo-input").value = todos[index].text;
  document.getElementById("todo-date").value = todos[index].date;
}

function deleteTodo() {
  if (selectedIndex === -1) {
    alert("Pilih todo dulu!");
    return;
  }

  todos.splice(selectedIndex, 1);
  selectedIndex = -1;

  document.getElementById("todo-input").value = "";
  document.getElementById("todo-date").value = "";

  renderTodo();
}

function filterTodos() {
  const keyword = document
    .getElementById("todo-input")
    .value
    .toLowerCase();

  const list = document.getElementById("todoList");
  list.innerHTML = "";

  const filtered = todos.filter(todo =>
    todo.text.toLowerCase().includes(keyword)
  );

  if (filtered.length === 0) {
    list.innerHTML = "<li>Todo tidak ditemukan</li>";
    return;
  }

  filtered.forEach(todo => {
    list.innerHTML += `
      <li>${todo.text} <small>(${todo.date})</small></li>
    `;
  });
}


