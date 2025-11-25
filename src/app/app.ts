import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, MatToolbarModule, MatButtonModule, MatInputModule, MatFormFieldModule, MatCardModule, MatGridListModule],
  template: `
    <mat-toolbar color="primary">
      <span>My Angular Project</span>
      <span style="flex:1 1 auto"></span>

      <button mat-button routerLink="./pages/connexion/connexion">Connexion</button>
      <button mat-button routerLink="/inscription">Inscription</button>
      <button mat-button routerLink="/accueil">Accueil</button>
    </mat-toolbar>

    <router-outlet></router-outlet>
  `
})
export class AppComponent {}
