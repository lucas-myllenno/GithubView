import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-buscar-usuario-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatIconModule
  ],
  templateUrl: './buscar-usuario-page.component.html',
  styleUrls: ['./buscar-usuario-page.component.scss']
})
export class BuscarUsuarioPageComponent {

  readonly usernameFormControl = new FormControl('');

  private readonly router = inject(Router);

  onSelecionarUsuario(event: Event) {
    event.preventDefault();
    const username = this.usernameFormControl.value?.trim();
    if (username) {
      this.router.navigate(['/projects', username.toLowerCase()]);
    }
  }
}
