const addBtn = document.getElementById('addBtn');
const taskInput = document.getElementById('taskInput');
const taskList = document.getElementById('taskList');

addBtn.addEventListener('click', addTask);

function addTask() {
    const taskText = taskInput.value.trim();
    if (taskText === "") return;

    const li = document.createElement('li');
    li.textContent = taskText;

    // دکمه حذف
    const delBtn = document.createElement('button');
    delBtn.textContent = "Supprimer";
    delBtn.addEventListener('click', () => li.remove());

    // اضافه کردن به li
    li.appendChild(delBtn);

    // علامت زدن انجام شده
    li.addEventListener('click', () => li.classList.toggle('completed'));

    taskList.appendChild(li);
    taskInput.value = "";
}
