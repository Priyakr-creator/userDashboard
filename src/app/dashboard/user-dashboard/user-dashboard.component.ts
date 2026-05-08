import {
  Component,
  OnInit
} from '@angular/core';

import { MatDialog }
from '@angular/material/dialog';

import { UserService }
from '../../services/user.service';

import { User }
from '../../models/user.model';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrls: ['./user-dashboard.component.scss']
})
export class UserDashboardComponent
implements OnInit {

  users: User[] = [];

  chart: any;

  constructor(
    private userService: UserService,
    private dialog: MatDialog
  ) {}

  ngOnInit(): void {

    this.userService.users$
      .subscribe(users => {

        this.users = users;

        setTimeout(() => {
          this.loadChart(users);
        });

      });

  }

  async openAddUserModal() {

    const component = await import(
      '../../user-form/user-form/user-form.component'
    );

    this.dialog.open(
      component.UserFormComponent,
      {
       width: '500px',
       panelClass: 'custom-dialog-container'
      }
    );

  }

  async loadChart(users: User[]) {

    const Chart =
      await import('chart.js/auto');

    const roleCounts = {

      Admin: 0,
      Editor: 0,
      Viewer: 0

    };

    users.forEach(user => {

      roleCounts[user.role]++;

    });

    if (this.chart) {
      this.chart.destroy();
    }

    this.chart =
      new Chart.default(
        'roleChart',
        {

          type: 'pie',

          data: {

            labels: [
              'Admin',
              'Editor',
              'Viewer'
            ],

            datasets: [
              {
                data: [

                  roleCounts.Admin,
                  roleCounts.Editor,
                  roleCounts.Viewer

                ],

                backgroundColor: [

                  '#1c4980',
                  '#383838',
                  '#6c757d'

                ]

              }
            ]

          }

        }
      );

  }

  trackByEmail(
    index: number,
    user: User
  ) {

    return user.email;

  }

}