import { Component, computed, EventEmitter, input, Input, Output, output, signal } from '@angular/core';
import { DUMMY_USERS } from '../dummy-user';
const randomIndex = Math.floor(Math.random() * DUMMY_USERS.length )
import{type UserId } from './user.model'
import { Card } from '../shared/card/card';
// type User = {
//   id : string;
//   avatar : string;
//   name : string;
// }
@Component({
  selector: 'app-user',
  standalone: true,
  imports: [Card],
  templateUrl: './user.html',
  styleUrl: './user.css',
})
export class User {
    // @Input({required: true}) id!: string;
    // @Input({required: true}) avatar!: string;
    // @Input({required:true}) name!: string;
    @Input({required: true}) user!:UserId;
    @Input({required: true}) selected!: boolean;
    @Output() select = new EventEmitter();
    //select = output<string>();
    get imagePath(){
      return 'users/' + this.user.avatar;
    }

  //   avatar = input.required<string>();
  //   name = input.required<string>();
  //  imagePath= computed(()=>{
  //     return 'users/'+ this.avatar();
  //   })
  OnselectUser(){
    this.select.emit(this.user.id);
  }
}
