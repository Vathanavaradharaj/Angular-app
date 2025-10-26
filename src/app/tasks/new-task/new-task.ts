import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { type newdata } from './new-task.model';
import { TaskService } from '../tasks.service';

@Component({
  selector: 'app-new-task',
  imports: [FormsModule],
  templateUrl: './new-task.html',
  styleUrl: './new-task.css',
})
export class NewTask {
  @Input({required : true}) userId!: string;
   @Output() cancel = new EventEmitter<void>() 
  
   eneterTitle =''; 
   enetersummary='';
   eneterdata='';

private taskService = inject(TaskService)

 onCancelTask(){
 this.cancel.emit();
 }

 onSubmit(){
  this.taskService.addTask(
    {
      title:this.eneterTitle,
      summary:this.enetersummary,
      dueDate:this.eneterdata,
    },this.userId);
     this.cancel.emit();
 }
}
