import { Injectable } from '@angular/core';

import { BehaviorSubject } from 'rxjs';

import { User } from '../models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private usersSubject =
    new BehaviorSubject<User[]>([
      {
        name: 'Priya',
        email: 'priya@gmail.com',
        role: 'Admin'
      },
      {
        name: 'Rahul',
        email: 'rahul@gmail.com',
        role: 'Viewer'
      }
    ]);

  users$ = this.usersSubject.asObservable();

  constructor() {}

  addUser(user: User) {

    const updatedUsers = [
      ...this.usersSubject.value,
      user
    ];

    this.usersSubject.next(updatedUsers);

  }

}