import { addTask, getTasks, updateTaskStatus } from "./taskService";
import { TaskStatus } from "./types";

console.log("Task Manager iniciado");

addTask("Conceptos de typescript", "Repasar tipos, interfaces y enums");
addTask("Practicar commits", "Usar Conventional Commits en GitHub")

updateTaskStatus(1, TaskStatus.InProgress);
updateTaskStatus(2, TaskStatus.Done);

console.log(getTasks());