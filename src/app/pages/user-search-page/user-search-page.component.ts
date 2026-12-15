import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user-search-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule
  ],
  templateUrl: './user-search-page.component.html',
  styleUrls: ['./user-search-page.component.scss']
})
export class UserSearchPageComponent {

  public readonly usernameFormControl = new FormControl('');

  private readonly router = inject(Router);

  public selectUsername(): void {
    const username = this.usernameFormControl.value?.trim();
    if (username) {
      this.router.navigate([`projects/${username.toLowerCase()}`]);
    }
  }
}
