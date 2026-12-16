import { Component, inject, Input, OnChanges, signal } from '@angular/core';
import { CommitModel } from './commit.model';
import { GithubService } from '../../services/github.service';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-commits-timeline',
  standalone: true,
  imports: [MatIconModule],
  templateUrl: './commits-timeline.component.html',
  styleUrls: ['./commits-timeline.component.scss']
})
export class CommitsTimelineComponent implements OnChanges {

  @Input() username: string | null | undefined;
  @Input() repositorio: string | null | undefined;

  readonly commits = signal<CommitModel[] | undefined>([]);

  private readonly githubService = inject(GithubService);

  ngOnChanges() {
    if (this.username && this.repositorio) {
      this.githubService.getCommits(this.username, this.repositorio).subscribe(commit => {
        this.commits.set(commit);
      });
    }
  }

  imagemUsuario(commit: CommitModel): string {
    return commit.author?.avatar_url ?? '../../../assets/images/user-image.png';
  }

  formatoData(date: string | undefined): string {
    return date ? new Date(date).toLocaleDateString('pt-BR') : '';
  }
}
