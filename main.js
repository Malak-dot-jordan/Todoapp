function addTask() {
  const input = document.getElementById('taskInput');
  const taskText = input.value.trim();

  if (taskText === '') return;

  const taskDiv = document.createElement('div');
  taskDiv.className = 'task';

  const taskSpan = document.createElement('span');
  taskSpan.textContent = taskText;

  const actionsDiv = document.createElement('div');
  actionsDiv.className = 'actions';

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.className = 'delete-btn';
  deleteBtn.onclick = () => taskDiv.remove();

  const updateBtn = document.createElement('button');
  updateBtn.textContent = 'Update';
  updateBtn.className = 'update-btn';
  updateBtn.onclick = () => updateTask(taskSpan);

  actionsDiv.appendChild(updateBtn);
  actionsDiv.appendChild(deleteBtn);

  taskDiv.appendChild(taskSpan);
  taskDiv.appendChild(actionsDiv);

  document.getElementById('taskList').appendChild(taskDiv);

  input.value = '';
}

function updateTask(taskSpan) {
  const newText = prompt('Update your task:', taskSpan.textContent);

  if (newText !== null && newText.trim() !== '') {
    taskSpan.textContent = newText.trim();
  }
}
