// ===========================
// Selecting HTML Elements
// ===========================

const input = document.getElementById("taskInput");

const button = document.getElementById("addBtn");

const taskList = document.getElementById("taskList");

// ===========================
// Add Task
// ===========================

button.addEventListener("click", function () {

    // Get input value

    const task = input.value.trim();

    // Check if input is empty

    if(task === ""){

        alert("Please enter a task");

        return;

    }

    // Create a new list item

    const li = document.createElement("li");

    // Add Bootstrap class

    li.className = "list-group-item";

    // Set task text

    li.innerText = task;

    // Add task to the list

    taskList.appendChild(li);

    // Clear input field

    input.value = "";

    // Keep cursor in input box

    input.focus();

});

// ===========================
// Add Task using Enter Key
// ===========================

input.addEventListener("keypress", function(e){

    if(e.key==="Enter"){

        button.click();

    }

});