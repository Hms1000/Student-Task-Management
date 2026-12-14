// creating a Task class with title, description, course, due date, and priority
class Task {
    constructor(title, description, course, dueDate, priority = "Low", category = "Assignment", completed = "false") {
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
        this.assignments = [];
        this.projects = [];
        this.exams = [];
        this.personalActivities = [];
        this.tasks = [];
        this.pendingTasks = [];
        this.completedTasks = [];
        this.overdueTasks = [];
        this.recentTasks = [];
    }  

    dashboardDisplay() {
        return "Tasks: " + this.tasks.length + "\n" +
               "Pending: " + this.pendingTasks.length + "\n" +
               "Completed: " + this.completedTasks.length + "\n" +
               "Overdue: " + this.overdueTasks.length + "\n" +
               "Recent: " + this.recentTasks.length;
    }

    addTask(task) {
        if (!task) {
            return;
        }

        this.tasks.push(task);

        if (task.completed) {
            this.completedTasks.push(task);
        } else if (new Date(task.dueDate) < new Date()) {
            this.overdueTasks.push(task);
        } else if (task.pending) {
            this.pendingTasks.push(task);
        } 
           
        this.recentTasks.push(task)
        
        console.log(this.dashboardDisplay())
    }

    // organize task into categories
    organize(task) {
        if (!task) {
            return;
        }

        const category = task.category.toUpperCase();

        if (category.includes("assignment")) {
            this.assignments.push(task);
        } else if (category.includes("project")) {
            this.projects.push(task);
        } else if (category.includes("exam")) {
            this.exams.push(task);
        } else if (category.includes("personal")) {
            this.personalActivities.push(task);
        }

        return "Assignments: " + this.assignments.length + "\n" +
               "Projects: " + this.projects.length + "\n" +
               "Exams: " + this.exams.length + "\n" +
               "Personal Activities: " + this.personalActivities.length;
    }
    
    // edit task details
    editExistingTask(task, newTitle, newDescription, newCourse, newDueDate, newPriority, category, completed) {
        task.title = newTitle;
        task.description = newDescription;
        task.course = newCourse;
        task.dueDate = newDueDate;
        task.priority = newPriority;
        task.category = category;
        task.completed = completed;
    }

    // delete task
    deleteTask(task) {
        const index = this.tasks.indexOf(task);
        if (index > -1) {
            this.tasks.splice(index, 1);
        }
    }

    // search for tasks based on title, course, or priority
    searchTasks(searchTerm) {
        return this.tasks.filter(
            (task) => task.title.includes(searchTerm) ||
                      task.course.includes(searchTerm) ||
                      task.priority.includes(searchTerm) ||
                      task.category.includes(searchTerm) ||
                      task.completed
        );
    }

    // filter tasks based on status or priority
    filterTasks(filterTerm) {
        return this.tasks.filter(
            (task) => task.completed === filterTerm ||
                      task.priority === filterTerm
        );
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

console.log(physicsLab.display())
console.log(csProject.display())

const taskManager = new TaskManager()
console.log(taskManager.dashboardDisplay())

console.log(taskManager.addTask(personalTask))
console.log(taskManager.dashboardDisplay())