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
        return this.tasks.filter(task => task.category === "personal")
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
        console.log(this.dashboardDisplay())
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
                return task.priority.toLowerCase() === filterTerm
            });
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
    }

    display() {
        console.log(this.taskManager.dashboardDisplay())
    }
}

const mathTask = new Task("Calculus Assignment 3", "Worksheet", "Mathematics", "2026-12-18", "High");
const csProject = new Task("Final Software Project", "Build app", "Computer Science", "2026-12-22", "High");
const historyExam = new Task("Midterm History Exam", "Chapters 1-6", "History", "2026-12-10", "Medium");
const personalTask = new Task("Personal Workout", "5km run", "Personal", "2026-12-15", "Low");
const physicsLab = new Task("Physics Lab Assignment", "Lab report", "Physics", "2026-12-19", "Medium", "Exam");

const taskManager = new TaskManager()
taskManager.addTask(mathTask, physicsLab, csProject, historyExam, personalTask )
console.log(taskManager.displayTasks(taskManager.overdueTasks))
console.log(taskManager.displayTasks(taskManager.exams))
console.log(taskManager.displayTasks(taskManager.organize))
console.log(taskManager.organize())
