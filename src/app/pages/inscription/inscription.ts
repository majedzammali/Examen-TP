import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-inscription',
  standalone: true,
  imports: [FormsModule, CommonModule, MatInputModule, MatFormFieldModule, MatCardModule, MatButtonModule],
  template: `
    <form class="inscription-form">
      <mat-card>
        <mat-card-header>
          <mat-card-title>Inscription</mat-card-title>
        </mat-card-header>
        <mat-card-content>
          <mat-form-field appearance="fill" class="full-width">
            <mat-label>Nom</mat-label>
            <input matInput type="text" name="nom" required />
          </mat-form-field>
          <mat-form-field appearance="fill" class="full-width">
            <mat-label>Email</mat-label>
            <input matInput type="email" name="email" required />
          </mat-form-field>
          <mat-form-field appearance="fill" class="full-width">
            <mat-label>Mot de passe</mat-label>
            <input matInput type="password" name="password" required />
          </mat-form-field>
        </mat-card-content>
        <mat-card-actions>
          <button mat-raised-button color="primary" type="submit">S'inscrire</button>
        </mat-card-actions>
      </mat-card>
    </form>
  `,
  styles: [`
    form.inscription-form {
      max-width: 400px;
      margin: 20px auto;
      display: flex;
      flex-direction: column;
    }
    .full-width {
      width: 100%;
    }
  `]
})
export class Inscription {}
