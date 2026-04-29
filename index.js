let input = document.getElementById("taskInput");
let button = document.getElementById("addTaskButton");
let taskList = document.getElementById("taskList");
let clearBtn = document.getElementById("clearInput");
let check = document.getElementById("checkOption");
let wrapper = document.querySelector(".input-wrapper");

window.addEventListener("DOMContentLoaded", loadTasks);

check.addEventListener("change", function () {
    if (check.checked) {
        wrapper.classList.add("active");
    } else {
        wrapper.classList.remove("active");
    }
});

button.addEventListener("click", function () {
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(task);
    localStorage.setItem("tasks", JSON.stringify(tasks));

    displayTasks();

    input.value = "";
    check.checked = false;
    wrapper.classList.remove("active");
});

clearBtn.addEventListener("click", function () {
    input.value = "";
    check.checked = false;
    wrapper.classList.remove("active");
});

function displayTasks() {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    let output = "";

    tasks.forEach(function (task) {
        output += `<li>${task}</li>`;
    });

    taskList.innerHTML = output;
}

function loadTasks() {
    displayTasks();
}