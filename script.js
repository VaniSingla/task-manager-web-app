if (Notification.permission !== "granted") {
  Notification.requestPermission();
}



const todoList = JSON.parse(localStorage.getItem('todoList')) ||
  [];

renderTodoList();

function renderTodoList() {
  let todoListHTML = '';


  todoList.forEach((todoObject, index) => {

    const { name, dueDate } = todoObject;
    const html = `
    <div>
     ${name}
    </div>
    <div>
     ${dueDate}
    </div>
     <button onclick="
      
     " class="delete-button js-delete-button">
       Delete
     </button>`  //generating the html
    todoListHTML += html;
  });

  document.querySelector('.js-todo-list').innerHTML = todoListHTML;


  document.querySelectorAll('.js-delete-button').forEach((deleteButton, index) => {
    deleteButton.addEventListener('click', () => {
      todoList.splice(index, 1);
      renderTodoList();
    });
  })


  localStorage.setItem('todoList', JSON.stringify(todoList)) //in the format message and object , suppotrs only string so use JSON stringify
}


document.querySelector('.js-add-button').addEventListener('click', () => { addTodo(); });



function addTodo() {
  const inputElement = document.querySelector('.js-name-input');

  const name = inputElement.value;

  const inputElement2 = document.querySelector('.js-dueDate-input');

  const dueDate = inputElement2.value;

  todoList.push({

    name, dueDate, notified: false
  });


  inputElement.value = '';
  inputElement2.value = '';

  renderTodoList()
}



function showNotification(taskName) {
  if (Notification.permission === "granted") {
    
    new Notification(" Task Reminder", {
      body: `Task: ${taskName} is due now!`,
    });
  }
  alert(`Task: ${taskName} is due now!`);
}

setInterval(() => {
  const now = new Date().getTime();
  let updated = false;
  todoList.forEach((todo) => 
  {
    const dueTime = new Date(todo.dueDate).getTime();
    if (dueTime <= now && !todo.notified)
    {
      showNotification(todo.name);
      todo.notified = true;
      updated=true;
    }
    
  });
  if(updated){
  localStorage.setItem('todoList', JSON.stringify(todoList)) ;
  }
  
},1000);