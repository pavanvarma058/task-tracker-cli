const fs = require("fs");

const TASKS_FILE = "tasks.json";

function loadTasks() {
  if (!fs.existsSync(TASKS_FILE)) {
    return [];
  }

  const data = fs.readFileSync(TASKS_FILE, "utf-8");
  return JSON.parse(data);
}

function saveTasks(tasks) {
  fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
}

function addTask(description) {
  const tasks = loadTasks();
  const task = {
    id: tasks.length + 1,
    description: description,
    status: "todo",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  tasks.push(task);
  saveTasks(tasks);
  console.log(`Task added successfully: (ID: ${task.id})`);
}

function listTasks() {
  const tasks = loadTasks();

  if (tasks.length === 0) {
    console.log("No tasks found.");
    return;
  }

  tasks.forEach((task) => {
    console.log(`${task.id}. [${task.status}] ${task.description}`);
  });
}

function main() {
  const args = process.argv.slice(2);

  const command = args[0];
  const description = args[1];

  if (!command) {
    showHelp();
    return;
  }

  if (command === "add") {
    if (!description) {
      console.log("Error: Please provide a task description.");
      return;
    }

    addTask(description);
    return;
  }

  if (command === "list") {
    listTasks();
    return;
  }
  console.log(`Error: Unknown command "${command}"`);
  showHelp();
}

function showHelp() {
  console.log(`
        Task Tracker CLI
        
        Usage:
         node task-cli.js add "Task Description"
         node task-cli.js list
          node task-cli.js update <task_id> "New Description"

         Commands:
           add   Add a new task
           list  List all tasks
           update Update a task description`);
}
main();
