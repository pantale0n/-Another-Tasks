const newTask = {
  tasks: [{ 
    id: 1, 
    name: 'тест', 
    description: 'описание', 
    order: 0 }]
};

const ExtendedTask = {
    tasks: [],
    pushTask: function(name, description, order) {
        let id = this.tasks.length + 1;
        this.tasks.push({id, name, description, order});
    },
    deleteTask: function(id) {
       const findTask = this.tasks.findIndex(tasks => tasks.id === id);
       if (findTask != -1) {
            this.tasks.splice(findTask, 1);
       }
    },
    updateTask: function(id, name, description, order) {
        const task = this.tasks.find(tasks => tasks.id === id);
        if (task) {
            task.name = name;
            task.order = order;
            task.description = description;
        }
    },
    sortTask: function() {
       this.tasks.sort((a, b) => a.order - b.order)
    }
};
const addTaskToDo = ExtendedTask.pushTask.bind(newTask);
const delTaskToDo = ExtendedTask.deleteTask.bind(newTask);
const updTaskToDo = ExtendedTask.updateTask.bind(newTask);
const sortTaskToDo = ExtendedTask.sortTask.bind(newTask);

addTaskToDo('Fist task', 'Readmy 1', 5);
addTaskToDo('Second task', 'Readmy 2', 0);
addTaskToDo('Three task', 'Readmy 3', 2);
addTaskToDo('Four task', 'Readmy 4', 6);
addTaskToDo('Five task', 'Readmy 5', 8);
addTaskToDo('Sex task', 'Readmy 6', 3);
delTaskToDo(2);
updTaskToDo(3,'Ten Task', 'No', 10),
sortTaskToDo();
console.log(newTask.tasks);

