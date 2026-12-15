import { AsyncPipe } from '@angular/common';
import { Component, DestroyRef, inject, OnInit } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { BehaviorSubject } from 'rxjs';
import { UserModel } from './user.model';
import { GithubService } from '../../services/github.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToolbarComponent } from '../../modules/toolbar/toolbar.component';
import { UserInfoPanelComponent } from '../../modules/user-info-panel/user-info-panel.component';
import { RepositoriesAccordionComponent } from '../../modules/repositories-accordion/repositories-accordion.component';
import { CommitsTimelineComponent } from '../../modules/commits-timeline/commits-timeline.component';

@Component({
  selector: 'app-projects-info-page',
  standalone: true,
  imports: [
    AsyncPipe,
    ToolbarComponent,
    UserInfoPanelComponent,
    RepositoriesAccordionComponent,
    CommitsTimelineComponent
  ],
  templateUrl: './projects-info-page.component.html',
  styleUrls: ['./projects-info-page.component.scss']
})
export class ProjectsInfoPageComponent implements OnInit {

  public readonly user = new BehaviorSubject<UserModel | null | undefined>(null);
  public readonly selectedRepository = new BehaviorSubject<string | null | undefined>('');
  private readonly destroyRef = inject(DestroyRef);

  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly githubService = inject(GithubService);
  private readonly router = inject(Router);

  ngOnInit(): void {
    this.activatedRoute.paramMap
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe(params => {
        const username = params.get('username');
        if (username) {
          this.syncUser(username);
        }
      });
  }

  public selectRepository(repository: string | undefined | null): void {
    this.selectedRepository.next(repository);
  }

  private syncUser(username: string): void {
    this.githubService.getUser(username)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: user => this.user.next(user),
        error: () => this.router.navigate(['search'])
      });
  }
}
