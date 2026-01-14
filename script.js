// ================================
// SELECTORS
// ================================
const todo = document.querySelector("#todo");
const progress = document.querySelector("#progress");
const done  = document.querySelector("#done");

let drag = null;
const showCount = [todo, progress, done];

let toggleModel = document.querySelector("#toggle");
let model = document.querySelector(".model");
let bg = document.querySelector(".model .bg");
let addTaskbtn = document.querySelector("#addnewtask");

// ================================
// LOCAL STORAGE FUNCTIONS
// ================================

// Load tasks from localStorage on page load
function loadTasks() {
    // Get stored tasks
    const data = JSON.parse(localStorage.getItem("tasks")) || [];
    
    // Clear current columns
    showCount.forEach(col => col.querySelectorAll(".task").forEach(t => t.remove()));

    // Recreate tasks
    data.forEach(task => {
        const div = document.createElement("div");
        div.classList.add("task");
        div.setAttribute("draggable","true");
        div.dataset.column = task.column; // store column
        div.innerHTML = `
            <h2>${task.title}</h2>
            <p>${task.desc}</p>
            <button>Delete</button>
        `;
        // Add drag event
        div.addEventListener("dragstart",(e)=>{ drag = div; });

        // Add delete functionality
        div.querySelector("button").addEventListener("click",()=>{
            div.remove();
            updateCount();
            saveTasks(); // update localStorage after delete
        });

        // Append to correct column
        const colEl = document.querySelector(`#${task.column}`);
        colEl.appendChild(div);
    });

    // Update count after load
    updateCount();
}

// Save current tasks to localStorage
function saveTasks() {
    const data = [];
    showCount.forEach(col => {
        const tasks = col.querySelectorAll(".task");
        tasks.forEach(task => {
            data.push({
                title: task.querySelector("h2").innerText,
                desc: task.querySelector("p").innerText,
                column: col.id
            });
        });
    });

    localStorage.setItem("tasks", JSON.stringify(data));
}

// ================================
// COUNT UPDATE
// ================================
function updateCount(){
    showCount.forEach((col)=>{
        let tasks = col.querySelectorAll(".task");
        let countBox = col.querySelector(".right-h");
        countBox.innerText = tasks.length;
    });

    // Save after count update
    saveTasks();
}

// ================================
// DRAG & DROP
// ================================
function dragingColumn(col){
    col.addEventListener("dragenter",(e)=>{
        e.preventDefault();
        col.classList.add("hover-over");
    })

    col.addEventListener("dragleave",(e)=>{
        e.preventDefault();
        col.classList.remove("hover-over");
    })

    col.addEventListener("dragover",(e)=>{
        e.preventDefault();
    })

    col.addEventListener("drop",(e)=>{
        e.preventDefault();
        if(drag) {
            col.appendChild(drag);
            col.classList.remove("hover-over");
            updateCount(); // ✅ update counts & save
        }
    })
}

dragingColumn(todo);
dragingColumn(progress);
dragingColumn(done);

// ================================
// MODAL LOGIC
// ================================
toggleModel.addEventListener("click",()=>{
    model.classList.toggle("active");
})

bg.addEventListener("click",()=>{
    model.classList.remove("active");
})

// ================================
// ADD NEW TASK
// ================================
addTaskbtn.addEventListener("click",()=>{

    let taskTitle = document.querySelector("#input").value.trim();
    let taskDes = document.querySelector("#textarea").value.trim();

    if(taskTitle === "") return alert("Task title required!");

    let div = document.createElement("div");
    div.classList.add("task");
    div.setAttribute("draggable","true");
    div.innerHTML = `
        <h2>${taskTitle}</h2>
        <p>${taskDes}</p>
        <button>Delete</button>
    `;

    // Drag start
    div.addEventListener("dragstart",(e)=>{
        drag = div;
    });

    // Delete button
    div.querySelector("button").addEventListener("click",()=>{
        div.remove();
        updateCount();
        saveTasks();
    });

    // Add to "todo" column by default
    todo.appendChild(div);

    updateCount(); // update count & save
    model.classList.remove("active");

    // Clear inputs
    document.querySelector("#input").value = "";
    document.querySelector("#textarea").value = "";
});

// ================================
// INITIALIZE
// ================================
window.addEventListener("DOMContentLoaded",()=>{
    loadTasks(); // load from localStorage
});
