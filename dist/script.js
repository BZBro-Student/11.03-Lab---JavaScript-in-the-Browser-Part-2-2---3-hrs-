document.addEventListener('DOMContentLoaded', function () {
    const addButton = document.getElementById("submitTask");
    const taskField = document.getElementById("newTask");
    addButton.addEventListener("click", addBtnClick);
    taskField.addEventListener("keydown", function (event) {
        if (event.key === "Enter") {
            addBtnClick(event);
        }
    });
});

function addTask(inputTask) {
    const newTask = document.createElement('li');
    newTask.innerHTML = `<span class="task-text">${inputTask}</span><button class="done-btn">&#10006;</button>`;
    const list = document.querySelector('ol');
    list.appendChild(newTask);
    const doneButtonList = document.querySelectorAll('.done-btn');
    const lastButton = doneButtonList[doneButtonList.length - 1];
    lastButton.addEventListener('click', removeTask)
}

function addBtnClick(event) {
    event.preventDefault();
    const inputTask = document.getElementById("newTask")
    if (inputTask.value.trim() !== "") {
        addTask(inputTask.value);
    }
    inputTask.value = "";
    inputTask.focus();
}

function removeTask(event) {
    const taskList = event.target.parentNode;
    const taskToRemove = taskList.parentNode;
    taskToRemove.removeChild(taskList);
}