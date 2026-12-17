//DOM, Browser APIs and Events
// Try the buttons and form in index.html.

const messageBox = document.querySelector("#message");
const changeTextButton = document.querySelector("#change-text");
const colorButton = document.querySelector("#change-color");
const addTaskButton = document.querySelector("#add-task");
const taskInput = document.querySelector("#task-input");
const taskList = document.querySelector("#task-list");
const taskForm = document.querySelector("#task-form");

// Problem 1: Change text using the DOM.
changeTextButton.addEventListener("click", function () {
    messageBox.textContent = "The text was changed using JavaScript!";
});


// Problem 2: Change a style when a button is clicked.
colorButton.addEventListener("click", function () {
    messageBox.classList.toggle("highlight");
});

