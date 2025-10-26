import { Component, Input } from '@angular/core';
import { Task } from './task/task';
import { NewTask } from './new-task/new-task';
import {type  newdata } from './new-task/new-task.model';
import { TaskService } from './tasks.service';



 interface TaskId {
  id: string;
  userId: string;
  title : string;
  summary : string;
  dueDate : string;
 }

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [Task,NewTask,],
  templateUrl: './tasks.html',
  styleUrl: './tasks.css',
})
export class Tasks {
@Input({required: true}) name?: string ;
@Input({required: true})  UserId!: string;
isAddingtask =false;


 constructor(private taskService : TaskService){
 
 }


 

get selectUserTask(){
 return this.taskService.getUserTasks(this.UserId);
}


onstartAddTask(){
this.isAddingtask = true;
}

OnCancel(){
  this.isAddingtask=false;
}

onAddTask(taskdata: newdata){

this.isAddingtask = false;
}
}

