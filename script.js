const inputBox = document.getElementById('inputBox');
const addBtn = document.getElementById('addBtn');
const todoList = document.getElementById('todoList');

let editTodo = null;

const addTodo = () => {

    const inputText = inputBox.value.trim();

    if (inputText.length <= 0) {
        alert("you must write something in your to do");
        return false;
    }
    
    if(addBtn.value ==="Edit"){
        editTodo.target.previousElementSibling.innerHTML=inputBox;
        addBtn.value = "Add";
        inputBox.value = "";

    }
    // Creating li & p tag
    const li = document.createElement("li");
    const p = document.createElement("p");
    p.innerText = inputText;
    li.appendChild(p);

    // Creating delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.innerText = "Remove";
    deleteBtn.classList.add("btn", "deleteBtn");
    li.appendChild(deleteBtn);

    // Creating edit button 
    const editBtn = document.createElement("button");
    editBtn.innerText = "Edit";
    editBtn.classList.add("btn", "editBtn");
    li.appendChild(editBtn);

    todoList.appendChild(li);
    inputBox.value = "";
}
const updateTodo = (e)=>{
    if(e.target.innerHTML === "Remove"){
        todoList.removeChild(e.target.parentElement);
    }
    if(e. target.innerHTML === ""){
        inputBox.value = e.target.previousElementSibling.innerHTML;
        inputBox.focus();
        addBtn.value= "Edit";
    }
}

addBtn.addEventListener('click', addTodo);
todoList.addEventListener('click',updateTodo);