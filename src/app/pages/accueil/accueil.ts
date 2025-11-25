import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatGridListModule } from '@angular/material/grid-list';

@Component({
  selector: 'app-accueil',
  standalone: true,
  imports: [MatToolbarModule, MatButtonModule, MatGridListModule],
  template: `
    <mat-toolbar color="primary">
      <span>Accueil</span>
      <span style="flex: 1 1 auto"></span>
      <button mat-button (click)="onLogout()">Déconnexion</button>
    </mat-toolbar>

    <mat-grid-list cols="3" rowHeight="100px" gutterSize="10px">
      <mat-grid-tile *ngFor="let tile of tiles" [colspan]="tile.cols" [rowspan]="tile.rows" [style.background]="tile.color">
        {{tile.text}}
      </mat-grid-tile>
    </mat-grid-list>
  `
})
export class Accueil {
  tiles = [
    {text: 'One', cols: 1, rows: 1, color: 'lightblue'},
    {text: 'Two', cols: 1, rows: 2, color: 'lightgreen'},
    {text: 'Three', cols: 2, rows: 1, color: 'lightpink'},
  ];

  onLogout() {
    // Implement logout logic here, e.g., navigate to connexion page
    console.log('Logout clicked');
  }
}
