import { Component, Input } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-user-info-panel',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './user-info-panel.component.html',
  styleUrls: ['./user-info-panel.component.scss']
})
export class UserInfoPanelComponent {

  @Input() publicRepos: number | null | undefined;
  @Input() publicGists: number | null | undefined;
  @Input() followers: number | null | undefined;
  @Input() following: number | null | undefined;
}
