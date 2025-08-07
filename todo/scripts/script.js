const form = document.querySelector('.todo-control');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  
  const inputValue = event.target[0].value;
  if (!inputValue) {
    return;
  }
  const list = document.querySelector('#todo');
  const listItem = document.createElement('li');
  listItem.className = 'todo-item';

  const newSpan = document.createElement('span');
  newSpan.className = 'text-todo';
  newSpan.innerText = inputValue;
  listItem.appendChild(newSpan);

  const newDiv = document.createElement('div');
  newDiv.className = 'todo-buttons';
  newDiv.innerHTML = `
    <button class="todo-remove"></button>
		<button class="todo-complete"></button>
  `;
  listItem.appendChild(newDiv);
  list.appendChild(listItem);
  event.target[0].value = '';
})

const todoList = document.querySelector('#todo');

todoList.addEventListener('click', ({target}) => {
  const className = target.className;
  if (className === 'todo-remove') {
    target.parentNode.parentNode.remove();
  }
  if (className === 'todo-complete') {
    const li = target.parentNode.parentNode;
    const completedList = document.querySelector('#completed');
    completedList.appendChild(li);
  }
})

const completedList = document.querySelector('#completed');

completedList.addEventListener('click', ({target}) => {
  const className = target.className;
  if (className === 'todo-remove') {
    target.parentNode.parentNode.remove();
  }
  if (className === 'todo-complete') {
    const li = target.parentNode.parentNode;
    const completedList = document.querySelector('#todo');
    completedList.appendChild(li);
  }
})