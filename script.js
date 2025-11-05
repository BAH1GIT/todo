//selecteur
const todoInput = document.querySelector(".todo-input")
const todoButton = document.querySelector(".todo-button")
const todoList = document.querySelector(".todo-list")
const filterOption = document.querySelector(".filter-todo")


//ecouteur
todoButton.addEventListener("click", addTodo);
todoList.addEventListener("click", deleteCheck);
filterOption.addEventListener("click", filterTodo);

//fonction
function addTodo(event) {
    event.preventDefault();
    if(todoInput.value===''){
        alert("le champ 'Ajouter une tache est vide ' \n \nveillez ajouter une tache.")
        return;
    }
    //todo div
    const todoDiv = document.createElement("div");
    todoDiv.classList.add("todo");
    //creer le li
    const newTodo = document.createElement("li");
    newTodo.innerHTML = todoInput.value;
    newTodo.classList.add("todo-item");
    todoDiv.appendChild(newTodo);
    // ajout la todo au localstorage
    saveLocalTodos(todoInput.value);
    //bouton check
    const completeButton = document.createElement("button");
    completeButton.innerHTML = '<i class="fas fa-circle-check"></i>';
    completeButton.classList.add("complete-btn");
    todoDiv.appendChild(completeButton);
    //bouton supprimer
    const trashButton = document.createElement("button");
    trashButton.innerHTML = '<i class="fas fa-trash"></i>';
    trashButton.classList.add("trash-btn");
    todoDiv.appendChild(trashButton);
    //ajout du todo a la liste
    todoList.appendChild(todoDiv);
    //vider le champ input
    todoInput.value = "";
}

// Fonction : supprimer ou valider un todo
function deleteCheck(e) {
    const item = e.target;

    // supprimer
    if (item.classList[0] === "trash-btn") {
        const todo = item.parentElement;
        todo.classList.add("fall")

        // animation
        todo.addEventListener("transitionend", function () {
            todo.remove();

        });
    }

    // Mpdifier
    if (item.classList[0] === "complete-btn") {
        const todo = item.parentElement;
        todo.classList.add("completed");
    }
}

function filterTodo(e) {
    const todos = todoList.childNodes;
    todos.forEach(function (todo) {
        switch (e.target.value) {
            case "all":
                todo.style.display = "flex";
                break;
            case "completed":
                if(todo.classList.contains("completed")){
                todo.style.display = "flex";
                }else{
                todo.style.display = "none";
                }
                break;
             case "uncompleted":
                if(!todo.classList.contains("completed")){
                todo.style.display = "flex";
                }else{
                todo.style.display = "none";
                }
                break;
        }
    })
}

function saveLocalTodos(todo) {
    // verification

    let todos;
    if(localStorage.getItem("todos")===null){
        todos = [];

    }else{
        todos = JSON.parse(localStorage.getItem("todos"))
    }
    todos.push(todo)
    localStorage.setItem("todos",JSON.stringify(todos))
}