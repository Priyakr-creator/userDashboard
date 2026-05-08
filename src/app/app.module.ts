import { NgModule } from '@angular/core';

import { BrowserModule }
from '@angular/platform-browser';

import { ReactiveFormsModule }
from '@angular/forms';

import { BrowserAnimationsModule }
from '@angular/platform-browser/animations';

import { MatDialogModule }
from '@angular/material/dialog';

import { AppRoutingModule }
from './app-routing.module';

import { AppComponent }
from './app.component';

import { UserDashboardComponent }
from './dashboard/user-dashboard/user-dashboard.component';

import { UserFormComponent }
from './user-form/user-form/user-form.component';
import { RouterModule } from '@angular/router';

@NgModule({

  declarations: [

    AppComponent,
    UserDashboardComponent,
    UserFormComponent

  ],

  imports: [
  RouterModule,
    BrowserModule,
    AppRoutingModule,

    ReactiveFormsModule,
    BrowserAnimationsModule,
    MatDialogModule

  ],

  providers: [],

  bootstrap: [AppComponent]

})

export class AppModule {}