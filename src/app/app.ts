import { Component, signal } from '@angular/core';
import { header } from './header/header';
import { RouterOutlet } from '@angular/router';
import { User } from './user/user';
import { DUMMY_USERS } from './dummy-user';
import { Tasks } from './tasks/tasks';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [header, RouterOutlet, User, Tasks],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  users=DUMMY_USERS;
  selectedUserId?: string;
  get selectedUser(){
  return this.users.find((users)=> users.id === this.selectedUserId);
  }

  onSelectUser(id: string){
 this.selectedUserId = id;
  }
}
