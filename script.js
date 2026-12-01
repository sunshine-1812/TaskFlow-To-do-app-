const taskList = document.querySelector("#task-list");
const taskForm = document.querySelector("#task-form");
const taskInput = document.querySelector("#task-input");
taskForm.addEventListener("submit", function (event) {
  event.preventDefault();
  const taskText = taskInput.value;
  console.log("Task text:", taskText);
  if (taskText.trim() === "") {
    alert("Please enter a task.");
    return;
  }
  const li = document.createElement("li");
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  li.textContent = taskText;
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
  console.log("Form submitted!");
});
