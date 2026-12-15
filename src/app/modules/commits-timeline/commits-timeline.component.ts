import { AsyncPipe } from '@angular/common';
import { Component, inject, Input, OnChanges } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { CommitModel } from './commit.model';
import { GithubService } from '../../services/github.service';
import { ModulesService } from '../modules.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-commits-timeline',
  standalone: true,
  imports: [AsyncPipe, MatIconModule],
  templateUrl: './commits-timeline.component.html',
  styleUrls: ['./commits-timeline.component.scss']
})
export class CommitsTimelineComponent implements OnChanges {

  @Input() username: string | null | undefined;
  @Input() repository: string | null | undefined;

  public readonly commits = new BehaviorSubject<CommitModel[] | undefined>([]);

  private readonly githubService = inject(GithubService);
  public readonly service = inject(ModulesService);

  ngOnChanges(): void {
    if (this.username && this.repository) {
      this.githubService.getCommits(this.username, this.repository).subscribe(commit => {
        this.commits.next(commit);
      });
    }
  }

  public userImage(commit: CommitModel): string {
    return commit.author?.avatar_url ?? '../../../assets/images/user-image.png';
  }
}
