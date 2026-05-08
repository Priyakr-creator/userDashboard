import { Component } from '@angular/core';

import {
  FormBuilder,
  Validators
} from '@angular/forms';

import {
  MatDialogRef
} from '@angular/material/dialog';

import { UserService }
from '../../services/user.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent {

  constructor(
    private fb: FormBuilder,
    private dialogRef:
      MatDialogRef<UserFormComponent>,
    private userService: UserService
  ) {}

  userForm = this.fb.group({

    name: [
      '',
      Validators.required
    ],

    email: [
      '',
      [
        Validators.required,
        Validators.email
      ]
    ],

    role: [
      '',
      Validators.required
    ]

  });

  submit() {

    if (this.userForm.invalid) {

      this.userForm.markAllAsTouched();

      return;
    }

    this.userService.addUser(
      this.userForm.value as any
    );

    this.dialogRef.close();

  }

}