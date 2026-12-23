
function addTask() {

    let input = document.getElementById("taskInput");
    let task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";

    let span = document.createElement("span");
    span.textContent = task;
    span.className = "task-text";

    checkbox.addEventListener("change", function() {

    if (checkbox.checked) {
        span.classList.add("completed");
        li.classList.add("task-done");
    } else {
        span.classList.remove("completed");
        li.classList.remove("task-done");
    }

    updateCount();
});

    let deleteBtn = document.createElement("button");
    deleteBtn.textContent = "🗑";
    deleteBtn.className = "delete-btn";

    deleteBtn.addEventListener("click", function() {
        li.remove();
        updateCount();
    });

    li.appendChild(checkbox);
    li.appendChild(span);
    li.appendChild(deleteBtn);

    document.getElementById("taskList").appendChild(li);

    input.value = "";

    updateCount();
}

function updateCount() {

    let tasks = document.querySelectorAll("#taskList li");
    let completed = document.querySelectorAll(
        "#taskList input:checked"
    );

    document.getElementById("totalTasks").textContent =
        tasks.length;

    document.getElementById("completedTasks").textContent =
        completed.length;
}
