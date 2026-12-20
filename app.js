const toDoList = {
    tasks: [],
    count: 0
};

const ExtendedTask = {
    tasks: [],
    count: 0,
    pushTask: function(title, description, priority) {
        this.count += 1;
        let id = this.count;
        this.tasks.push({title, description, priority, id});
    },
    deleteTask: function(id) {
       const findTask = toDoList.tasks.findIndex(tasks => tasks.id === id);
       if (findTask != -1) {
            this.tasks.splice(findTask, 1);
       }
    },
    updateTask: function(id, title, description, priority) {
        const task = toDoList.tasks.find(tasks => tasks.id === id);
        if (task) {
            task.title = title;
            task.priority = priority;
            task.description = description;
        }
    },
    sortTask: function() {
       this.tasks.sort((a, b) => a.priority - b.priority)
    }
};
const addTaskToDo = ExtendedTask.pushTask.bind(toDoList);
const delTaskToDo = ExtendedTask.deleteTask.bind(toDoList);
const updTaskToDo = ExtendedTask.updateTask.bind(toDoList);
const sortTaskToDo = ExtendedTask.sortTask.bind(toDoList);

addTaskToDo('Fist task', 'Readmy 1', 5);
addTaskToDo('Second task', 'Readmy 2', 0);
addTaskToDo('Three task', 'Readmy 3', 2);
addTaskToDo('Four task', 'Readmy 4', 6);
addTaskToDo('Five task', 'Readmy 5', 8);
addTaskToDo('Sex task', 'Readmy 6', 3);
delTaskToDo(2);
updTaskToDo(1,'Ten Task', 'No', 10),
sortTaskToDo();
console.log(toDoList.tasks);

