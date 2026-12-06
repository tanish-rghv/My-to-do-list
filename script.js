let btn = document.querySelector("#btn");
let taskBox = document.querySelector(".box");
let taskContainer = document.querySelector
  (".container");
let taskList = document.querySelector('.taskList');



function newTask(task) {
  let notes = document.createElement("div");
  notes.setAttribute("class", "notes");
  taskList.appendChild(notes);

  let checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  notes.appendChild(checkbox);

  checkbox.addEventListener("click", () => {
    task.completed = checkbox.checked;
    if (checkbox.checked) {
      para.style.textDecoration = "line-through";
    }
    else {
      para.style.textDecoration = "none";
    }
    saveTasks();
  })


  let para = document.createElement('p');
  para.innerHTML = task.text;
  para.setAttribute("class", "task");
  notes.appendChild(para);

 checkbox.checked = task.completed;
  if (checkbox.checked) {
    para.style.textDecoration = "line-through";
  }
  
  let deletebtn = document.createElement('button');
  deletebtn.innerHTML = "Delete "
  deletebtn.setAttribute("class", "dltbtn");
  notes.appendChild(deletebtn);


  deletebtn.addEventListener("click", () => {
    let index = tasks.indexOf(task);
    tasks.splice(index, 1);

    saveTasks();

    deletebtn.parentElement.remove();
  });


let editbtn = document.createElement('button');
  editbtn.innerHTML = "Edit "
  editbtn.setAttribute("class", "editbtn");
  notes.appendChild(editbtn);


  
editbtn.addEventListener("click", ()=> {

let newtext= prompt("Enter new text..")
if(newtext=== null){
  return;
}
 newtext = newtext.trim();
  if(newtext==" "){
    return;
  }
  else{
      
task.text = newtext;
    para.innerHTML = task.text;
    para.style.textDecoration="none";
    task.completed = false;
    checkbox.checked= false;
  }
  saveTasks();
})



  
}
btn.addEventListener("click", () => {
  let task = prompt('Enter new task');
  if (task === null) {
    return;
}
  task = task.trim();
  if (task == "") {
    //  newTask(task);
  }
  
    else {
    let newTaskData = {
        text: task,
        completed: false
    };

    tasks.push(newTaskData);
    newTask(newTaskData);
    saveTasks();
    }
    });
    

  


let tasks = [];

console.log(tasks);

function saveTasks() {
  let sData = JSON.stringify(tasks);
  localStorage.setItem("storedData", sData);


}
console.log(localStorage.getItem("storedData"))

document.addEventListener("DOMContentLoaded", () => {
  let storedData = localStorage.getItem("storedData");

  if (storedData) {
    tasks = JSON.parse(storedData);

    tasks.forEach((task) => {
      newTask(task);
    });
  }
});