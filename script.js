const todoListElement = document.getElementById('todo-list');
const addButton = document.getElementById('add-button');
const titleInput = document.getElementById('todo-title');
const descriptionInput = document.getElementById('todo-description');
const descriptionOutput = document.getElementById('description-output');

const todos = [
  { id: crypto.randomUUID(), title: 'todo1', description: '這是第一個 todo 的描述。', checked: false },
  { id: crypto.randomUUID(), title: 'todo2', description: '這是第二個 todo 的描述。', checked: false }
];

function renderTodos() {
  todoListElement.innerHTML = '';

  todos.forEach((todo) => {
    const item = document.createElement('li');
    item.className = 'todo-item';
    item.dataset.id = todo.id;

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = todo.checked;
    checkbox.addEventListener('click', (event) => {
      event.stopPropagation();
      todo.checked = checkbox.checked;
      title.classList.toggle('checked', todo.checked);
    });

    const title = document.createElement('p');
    title.className = 'todo-item-title';
    title.textContent = todo.title;
    title.classList.toggle('checked', todo.checked);

    const deleteButton = document.createElement('button');
    deleteButton.className = 'delete-button';
    deleteButton.textContent = '刪除';
    deleteButton.addEventListener('click', (event) => {
      event.stopPropagation();
      removeTodo(todo.id);
    });

    item.appendChild(checkbox);
    item.appendChild(title);
    item.appendChild(deleteButton);

    item.addEventListener('click', () => {
      showDescription(todo);
    });

    todoListElement.appendChild(item);
  });
}

function addTodo() {
  const title = titleInput.value.trim();
  const description = descriptionInput.value.trim();

  if (!title) {
    alert('請輸入 todo 名稱。');
    titleInput.focus();
    return;
  }

  const newTodo = {
    id: crypto.randomUUID(),
    title,
    description: description || '尚未提供描述。',
    checked: false
  };

  todos.push(newTodo);
  renderTodos();
  titleInput.value = '';
  descriptionInput.value = '';
  titleInput.focus();
}

function removeTodo(id) {
  const index = todos.findIndex((item) => item.id === id);
  if (index === -1) return;
  todos.splice(index, 1);
  renderTodos();
  clearDescriptionIfRemoved(id);
}

function showDescription(todo) {
  descriptionOutput.textContent = todo.description;
  descriptionOutput.classList.remove('empty');
}

function clearDescriptionIfRemoved(id) {
  const currentDescription = descriptionOutput.textContent;
  const removedTodo = todos.find((todo) => todo.description === currentDescription);
  if (!removedTodo) {
    descriptionOutput.textContent = '尚未選擇 todo。';
    descriptionOutput.classList.add('empty');
  }
}

addButton.addEventListener('click', addTodo);

document.addEventListener('keydown', (event) => {
  if (event.key === 'Enter' && document.activeElement === titleInput) {
    event.preventDefault();
    addTodo();
  }
});

renderTodos();
