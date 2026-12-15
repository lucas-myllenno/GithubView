import { Component, inject, Input } from '@angular/core';
import { Router } from '@angular/router';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-toolbar',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './toolbar.component.html',
  styleUrls: ['./toolbar.component.scss']
})
export class ToolbarComponent {

  @Input() userName: string | null | undefined;
  @Input() avatarUrl: string | null | undefined;

  private readonly router = inject(Router);

  public changeUser(): void {
    this.router.navigate(['search']);
  }
}
