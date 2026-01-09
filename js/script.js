let todo = [];

function addTodo(item){
    const TodoInput = document.getElementById('todo-input');
    const TodoDate = document.getElementById('todo-date');

    if(TodoInput.value === '' || TodoDate.value === ''){
        alert('Please fill in both fields.');
    } else {
        const newTodo = {
            text: TodoInput.value,
            date: TodoDate.value
        };
        todo.push(newTodo);
        renderTodos();

        TodoInput.value = '';
        TodoDate.value = '';

        }
}   

function renderTodos(){
    const toolList = document.getElementById('todo-list');
    toolList.innerHTML = '';

    todo.forEach((item, index) => {
        toolList.innerHTML += `
            <tr>
                <td class="border border-gray-300 px-4 py-2">${item.text}</td>
                <td class="border border-gray-300 px-4 py-2">${item.date}</td>
                <td class="border border-gray-300 px-4 py-2">Incomplete</td>
                <td class="border border-gray-300 px-4 py-2">
                    <button onclick="removeTodo(${index})" class="bg-red-500 hover:bg-red-700 text-white font-bold py-1 px-2 rounded">Delete</button>
                </td>
            </tr>
        `;
    })
}

function removeTodo(index){ 
    todo.splice(index, 1);
    renderTodos();
}

function filterTodos(query){}

