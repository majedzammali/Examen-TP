import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-connexion',
  standalone: true,
  imports: [FormsModule, CommonModule, MatInputModule, MatFormFieldModule, MatCardModule, MatButtonModule],
  templateUrl: './connexion.html',
  styleUrls: ['./connexion.scss']
})
export class Connexion {
  email: string = '';
  password: string = '';

  onSubmit() {
    console.log('Login attempt:', this.email, this.password);
  }
}
