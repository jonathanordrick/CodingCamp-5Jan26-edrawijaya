let todo = [];

function addTodo(item){
    const TodoInput = document.getElementById('todo-input');
    const TodoDate = document.getElementById('todo-date');

    if(TodoInput.value === '' || TodoDate.value === ''){
        alert('Please fill in both fields.');
    } else {
        const newTodo = {
            text: TodoInput.value,
            date: TodoDate.value,
            completed: false
        };
        todo.push(newTodo);
        renderTodos();

        TodoInput.value = '';
        TodoDate.value = '';

        }
}   

let currentFilter = "all";

function renderTodos(){
    const toolList = document.getElementById('todo-list');
    toolList.innerHTML = '';

    let filteredTodo = todo;
    if (currentFilter === "completed") {
        filteredTodo = todo.filter(item => item.completed);
    } 
    if (currentFilter === "incomplete") {
        filteredTodo = todo.filter(item => !item.completed);
    }

    filteredTodo.forEach((item, index) => {
        toolList.innerHTML += `
            <tr class="text-center">
                <td class="border border-gray-300 px-4 py-2">${item.text}</td>
                <td class="border border-gray-300 px-4 py-2">${item.date}</td>
                <td class="border border-gray-300 px-4 py-2">${item.completed ? 'Completed' : 'Incomplete'}</td>
                <td class="border border-gray-300 px-4 py-2">
                    <div class="flex flex-row items-center gap-2 justify-center">
                    <button onclick="toggleStatus(${index})" class="bg-emerald-500 hover:bg-emerald-600 transition text-white font-bold px-4 py-2 rounded-lg">Toggle Task</button>
                    <button onclick="removeTodo(${index})" class="bg-rose-600 hover:bg-rose-700 transition text-white font-bold px-5 py-2 rounded-lg shadow">Remove</button>
                    </div>
                </td>
            </tr>
        `;
    })
}

function toggleStatus(index){
    todo[index].completed = !todo[index].completed;
    renderTodos();
}

function removeTodo(index){
    todo.splice(index, 1);
    renderTodos();
}

function deleteAllTodos() {
    if (todo.length === 0) {
        alert("No tasks to delete!");
        return;
    }

    const confirmDelete = confirm("Are you sure you want to delete all tasks?");

    if (confirmDelete) {
        todo = [];        // kosongkan array
        renderTodos();   // refresh UI
    }
}

function setFilter(filter){
    currentFilter = filter;
    renderTodos();
}

function filterTodos(query){}

