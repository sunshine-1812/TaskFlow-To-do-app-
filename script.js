const taskList = document.querySelector("#task-list");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
const totalCount = document.querySelector("#total-count");
const pendingCount = document.querySelector("#pending-count");
const completedCount = document.querySelector("#completed-count");

taskForm.addEventListener("submit", function (event) {
  event.preventDefault();

  const taskText = taskInput.value;

  if (taskText.trim() === "") {
    alert("Please enter a task.");
    return;
  }

  // Create list item
  const li = document.createElement("li");

  // Create checkbox
  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  // Create task text
  const taskTextElement = document.createElement("span");
  taskTextElement.textContent = taskText;

  // Create delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "🗑";
  deleteBtn.classList.add("delete-btn");
  deleteBtn.setAttribute("aria-label", "Delete task");

  // Add elements to list item
  li.appendChild(checkbox);
  li.appendChild(taskTextElement);
  li.appendChild(deleteBtn);
  checkbox.addEventListener("change", function () {
    taskTextElement.classList.toggle("completed");
  });

  // Delete task
  deleteBtn.addEventListener("click", function () {
    li.remove();
  });

  // Add task to task list
  taskList.appendChild(li);

  // Clear input
  taskInput.value = "";
});
