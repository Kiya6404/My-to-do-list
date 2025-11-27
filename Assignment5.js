const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const clearBtn = document.getElementById("clearBtn");

input.addEventListener("keypress", function(event) {
  if (event.key === "Enter" && input.value.trim() !== "") {
    addTask(input.value.trim());
    input.value = "";
  }
});

function addTask(taskText) {
  const li = document.createElement("li");

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";

  const label = document.createElement("label");
  label.textContent = taskText;

  checkbox.addEventListener("change", function () {
    label.classList.toggle("completed", checkbox.checked);
  });

  li.appendChild(checkbox);
  li.appendChild(label);
  list.appendChild(li);
}

clearBtn.addEventListener("click", function () {
  list.innerHTML = "";
});
