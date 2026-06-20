let tasks =
JSON.parse(localStorage.getItem("tasks")) || [];

renderTasks();

function addTask(){

let input =
document.getElementById("taskInput");

if(input.value===""){
return;
}

tasks.push({
text:input.value,
completed:false
});

saveTasks();

input.value="";
}

function saveTasks(){

localStorage.setItem(
"tasks",
JSON.stringify(tasks)
);

renderTasks();
}

function renderTasks(){

let list =
document.getElementById("taskList");

if(!list) return;

list.innerHTML="";

let completed=0;

tasks.forEach((task,index)=>{

let li =
document.createElement("li");

li.innerHTML=`
${task.text}

<button onclick="toggleTask(${index})">
${task.completed ? "Undo":"Done"}
</button>

<button onclick="deleteTask(${index})">
Delete
</button>
`;

if(task.completed){
li.style.textDecoration="line-through";
completed++;
}

list.appendChild(li);

});

document.getElementById("taskCount").innerText=
tasks.length;

document.getElementById("completedCount").innerText=
completed;
}

function deleteTask(index){

tasks.splice(index,1);

saveTasks();
}

function toggleTask(index){

tasks[index].completed=
!tasks[index].completed;

saveTasks();
}

document
.getElementById("themeBtn")
.addEventListener("click",()=>{

document.body.classList.toggle("dark");

});