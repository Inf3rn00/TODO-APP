// Get DOM elements
const btn = document.getElementById("add-todo-btn");
const input = document.getElementById("todo-input");
const container = document.querySelector(".todo-div");

// Create UL once and append to container
const ul = document.createElement("ul");
ul.classList.add("todo-list");
container.appendChild(ul);

// Array to store todo items
const todoArray = [];

const addTodo = () => {
  const todoItem = input.value.trim();

  if (todoItem === "") {
    alert("Please enter a todo item.");
    return;
  }

  todoArray.push(todoItem);
  const todoValue =
    todoItem.charAt(0).toUpperCase() + todoItem.slice(1).toLowerCase();

  const li = document.createElement("li");
  li.classList.add("lists");
  li.innerHTML = `
  
    <span class="todo-text">${todoValue}</span>
    <img src="/Quiz App/Arsenal_FC.svg" class="trash-can" alt="Delete">
  
`;

  // Add delete functionality
  li.querySelector(".trash-can").addEventListener("click", () => {
    // Remove from array
    const index = todoArray.indexOf(todoItem);
    if (index > -1) {
      todoArray.splice(index, 1);
    }
    // Remove from DOM
    li.remove();
  });

  ul.appendChild(li);
  input.value = "";
  input.focus();
};

btn.addEventListener("click", addTodo);
input.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTodo();
});
