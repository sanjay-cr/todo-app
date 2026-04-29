// Get all the elements from the HTML using their IDs
const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const uList = document.getElementById('uList');

// Get todos from local storage if they exist, otherwise start empty
let todos = JSON.parse(localStorage.getItem('todos')) || [];

// Display saved todos when the page loads
displayTodos();

// When "Add" button is clicked
addBtn.addEventListener('click', addTodo);

// Also allow pressing Enter to add todos
inputBox.addEventListener('keypress', function(e) {
  if (e.key === 'Enter') {
    addTodo();
  }
});

// Function to add a new todo
function addTodo() {
  const todoText = inputBox.value.trim();

  // If user didn’t type anything, stop here
  if (todoText === '') return;

  // Create a todo object
  const todo = {
    id: Date.now(), // unique ID
    text: todoText,
    completed: false
  };

  // Add to the list
  todos.push(todo);

  // Save to local storage
  saveTodos();

  // Update the displayed list
  displayTodos();

  // Clear the input box
  inputBox.value = '';
}

// Function to display todos on the page
function displayTodos() {
  // Clear everything before showing the updated list
  uList.innerHTML = '';

  todos.forEach(function(todo) {
    // Create todo item
    const li = document.createElement('li');
    li.className = ' li-item';

    // Add "completed" style if done
    

    // Create the checkbox
    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.completed;
    let checkboxId=checkbox.id;
    checkbox.className = 'form-check-input me-2';
    checkbox.addEventListener('change', function() {
      toggleComplete(todo.id);
    });

    // Create the text span
    const span = document.createElement('span');
    span.textContent = todo.text;
    li.setAttribute('for','checkboxId');

    // Create the delete button
    const delBtn = document.createElement('button');
    delBtn.textContent = 'Delete';
    delBtn.className = 'btn dlt-btn btn-sm';
    delBtn.addEventListener('click', function() {
      deleteTodo(todo.id);
    });
    if (todo.completed) {
      span.classList.add('text-decoration-line-through', 'text-muted');
    }

    // Add all parts to the list item
    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(delBtn);

    // Add this todo to the list on screen
    uList.appendChild(li);
  });
}

// Function to mark a todo as complete/incomplete
function toggleComplete(id) {
  todos = todos.map(function(todo) {
    if (todo.id === id) {
      todo.completed = !todo.completed;
    }
    return todo;
  });

  saveTodos();
  displayTodos();
}

// Function to delete a todo
function deleteTodo(id) {
  todos = todos.filter(function(todo) {
    return todo.id !== id;
  });

  saveTodos();
  displayTodos();
}

// Save todos to local storage
function saveTodos() {
  localStorage.setItem('todos', JSON.stringify(todos));
}
