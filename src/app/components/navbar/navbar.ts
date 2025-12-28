import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive, MatToolbarModule, MatButtonModule, MatIconModule],
  template: `
    <mat-toolbar color="primary">
      <span class="logo">🥜 Nuttterra</span>
      <span class="spacer"></span>
      <a mat-button routerLink="/" routerLinkActive="active" [routerLinkActiveOptions]="{exact: true}">Home</a>
      <a mat-button routerLink="/products" routerLinkActive="active">Products</a>
      <a mat-button routerLink="/add-product" routerLinkActive="active">Add Product</a>
      <a mat-button routerLink="/contact" routerLinkActive="active">Contact</a>
    </mat-toolbar>
  `,
  styles: `
    .logo {
      font-size: 1.5rem;
      font-weight: bold;
    }

    .spacer {
      flex: 1 1 auto;
    }

    a {
      margin-left: 10px;
    }

    a.active {
      background-color: rgba(255, 255, 255, 0.1);
    }
  `
})
export class NavbarComponent {}
