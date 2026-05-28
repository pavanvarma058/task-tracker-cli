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

    console.log("Adding task: ", description);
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
         
         Commands:
           add   Add a new task`);
}
main();
