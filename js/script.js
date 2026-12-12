// dashboard
class Dashboard {
    constructor(totalTasks, pendingTasks, completedTasks, overdueTasks, recentTasks) {
        this.totalTasks = totalTasks;
        this.pendingTasks = pendingTasks;
        this.completedTasks = completedTasks;
        this.overdueTasks = overdueTasks;
        this.recentTasks = recentTasks;
    }

    // displayDashboard  
    displayDashboard() {
        return "Total Tasks: " + this.totalTasks + "\n" +
               "Pending Tasks: " + this.pendingTasks + "\n" +
               "Completed Tasks: " + this.completedTasks + "\n" +
               "Overdue Tasks: " + this.overdueTasks + "\n" +
               "Recent Tasks: " + this.recentTasks;
    };
}

class Task {
    constructor(title, description, Course, dueDate, priority) {
        this.title = title;
        this.description = description;
        this.Course = Course;
        this.dueDate = dueDate;
        this.priority = "Low";
    }

    displayTask() {
        return "Title: " + this.title + "\n" +
               "Description: " + this.description + "\n" +
               "Course: " + this.Course + "\n" +
               "Due Date: " + this.dueDate + "\n" +
               "Priority: " + this.priority;
    }
}

const dashboard = new Dashboard(0, 0, 0, 0, []);
console.log(dashboard.displayDashboard());

const task1 = new Task("Math Assignment", "Complete exercises 1-10", "Math", "2024-06-15", "High");
console.log(task1.displayTask());