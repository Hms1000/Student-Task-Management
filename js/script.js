// creating a Task class with title, description, course, due date, and priority
class Task {
    constructor(title, description, course, dueDate, priority = "Low", category = "Assignment", completed = false) {
        this.title = title;
        this.description = description;
        this.course = course;
        this.dueDate = dueDate;
        this.priority = priority;
        this.category = category;
        this.completed = completed;
    }

    // display task information
    display() {
        return "Title: " + this.title + "\n" +
               "Description: " + this.description + "\n" +
               "Course: " + this.course + "\n" +
               "Due Date: " + this.dueDate + "\n" +
               "Priority: " + this.priority + "\n" +
               "Completed: " + this.completed
    }
}

// class to manage tasks
class TaskManager {
    constructor() {
        this.tasks = [];
    }

    // get completed tasks
    get completedTasks() {
        return this.tasks.filter(task => task.completed === true);
    }

    // get overdue Tasks
    get overdueTasks() {
        const now = new Date();
        return this.tasks.filter(task => !task.completed && new Date(task.dueDate) < now);
    }

    // get pending Tasks
    get pendingTasks() {
        const now = new Date();
        return this.tasks.filter(task => !task.completed && new Date(task.dueDate) >= now )
    }

    // get recently added Tasks
    get recentTasks() {
        return this.tasks.slice(-1)
    }

    // get assignments 
    get assignments() {
        return this.tasks.filter(task => task.category.toLowerCase() === "assignment")
    }

    // get projects
    get projects() {
        return this.tasks.filter(task => task.category.toLowerCase() === "project")
    }

    // get exams
    get exams() {
        return this.tasks.filter(task => task.category.toLowerCase() === "exam")
    }

    // get personal activities
    get personalActivities() {
        return this.tasks.filter(task => task.category.toLowerCase() === "personal")
    }
    
    dashboardDisplay() {
        return "Tasks: " + this.tasks.length + "\n" +
               "Pending: " + this.pendingTasks.length + "\n" +
               "Completed: " + this.completedTasks.length + "\n" +
               "Overdue: " + this.overdueTasks.length + "\n" +
               "Recent: " + this.recentTasks.length;
    }

    addTask(...tasks) {
        tasks.forEach(task => {
            if (task) this.tasks.push(task)
        });
    }

    // organize task into categories
    organize() {
        return "Assignments: " + this.assignments.length + "\n" +
               "Projects: " + this.projects.length + "\n" +
               "Exams: " + this.exams.length + "\n" +
               "Personal Activities: " + this.personalActivities.length;
    }
    
    // edit task details
    editExistingTask(task, updates) {
        if (!task || !this.tasks.includes(task)) {
            return
        }

         Object.assign(task, updates);
    }
   
    // delete task
    deleteTask(task) {
        this.tasks = this.tasks.filter(t => t !== task);
        }

    // search for tasks based on title, course, or priority
    searchTasks(searchTerm) {
        if (!searchTerm) return [];

        const term = searchTerm.toLowerCase();

        return this.tasks.filter(task => 
                      task.title.toLowerCase().includes(term) ||
                      task.course.toLowerCase().includes(term) ||
                      task.priority.toLowerCase().includes(term) ||
                      task.category.toLowerCase().includes(term)
        ) 
    }

    // filter tasks based on status or priority
    filterTasks(filterTerm) {
        return this.tasks.filter(
            (task) => { if (typeof filterTerm === "boolean") return task.completed == filterTerm;
                const term = String(filterTerm).toLocaleLowerCase();
                return task.priority.toLowerCase() === term
            });
    }

    
    // toggle task completion
    toggleComplete(task) {
       if (!task || !this.tasks.includes(task)) {
        return;
       }

       task.completed = !task.completed
    }

    // format a list of task for the user
    displayTasks(taskList) {
        if (taskList.length === 0) {
            return "No tasks found."
        }

        return taskList.map(task => task.display()).join("\n-------------------\n")
    }

    }
class Dashboard {
    constructor(taskManager) {
        this.taskManager = taskManager;
        this.statsContainer =  document.getElementById("dashboard")
        this.taskListContainer =document.getElementById("task-list")
    }

    // update and dispaly stats
    renderStats() {
        this.statsContainer.textContent = "";

        const stats = [
            `Total: ${this.taskManager.tasks.length}`,
            `Pending: ${this.taskManager.pendingTasks.length}`,
            `Completed: ${this.taskManager.completedTasks.length}`,
            `Overdue: ${this.taskManager.overdueTasks.length}`
        ];

        stats.forEach(text => {
            const p = document.createElement("p")
            p.textContent = text
            this.statsContainer.append(p);
        });
    }

    // update and display stats
    renderTasks(tasksToRender = this.taskManager.tasks) {
        this.taskListContainer.textContent = "";
        tasksToRender.forEach(task => {
            const p = document.createElement("p")
            p.textContent = task.title
            p.addEventListener(
            "click", () => {this.taskManager.toggleComplete(task); 
            this.render()
        }
    
);
            this.taskListContainer.appendChild(p)
        })
    }

    // update and display screen at the same time
    render(tasksToRender = this.taskManager.tasks) {
        this.renderStats();
        this.renderTasks(tasksToRender);
    }
}

const taskManager = new TaskManager()
const dashboard = new Dashboard(taskManager)
dashboard.render()

document.getElementById("task-form")
.addEventListener("submit", (event) => {
    event.preventDefault()
    const title = document.getElementById("title").value
    const description = document.getElementById("description").value
    const course = document.getElementById("course").value
    const date = document.getElementById("date").value
    const category = document.getElementById("category").value
    const completed = document.getElementById("completed").checked
    const priority = document.getElementById("priority").value
    
    const newTask = new Task(title, description, course, date, category, completed, priority  )
    taskManager.addTask(newTask)
    dashboard.render()
})

document.getElementById("search-input")
.addEventListener("input", (event) => {
    const searchTerm = event.target.value
    if (searchTerm.trim() === "") {
        dashboard.renderTasks();
    } else {
    const results = taskManager.searchTasks(searchTerm);
    dashboard.renderTasks(results)
    }
});


document.getElementById("filter-priority")
.addEventListener("input", (event) => {
    const filterTerm = event.target.value
    if (filterTerm.trim() === "all") {
        dashboard.renderTasks();
    } else {
    const results = taskManager.filterTasks(filterTerm);
    dashboard.renderTasks(results)
    }
});







