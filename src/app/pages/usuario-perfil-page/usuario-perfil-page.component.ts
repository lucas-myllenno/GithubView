import { Component, DestroyRef, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { forkJoin } from 'rxjs';
import { UserModel } from './user.model';
import { GithubService } from '../../services/github.service';
import { ActivatedRoute, Router } from '@angular/router';
import { ToolbarComponent } from '../../modules/toolbar/toolbar.component';
import { RepositoriesAccordionComponent } from '../../modules/repositories-accordion/repositories-accordion.component';
import { CommitsTimelineComponent } from '../../modules/commits-timeline/commits-timeline.component';
import { RepositoryModel } from '../../modules/repositories-accordion/repository.model';
import { MatIconModule } from '@angular/material/icon';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';

@Component({
  selector: 'app-usuario-perfil-page',
  standalone: true,
  imports: [
    RouterLink,
    MatIconModule,
    ToolbarComponent,
    RepositoriesAccordionComponent,
    CommitsTimelineComponent,
    MatProgressSpinnerModule
  ],
  templateUrl: './usuario-perfil-page.component.html',
  styleUrls: ['./usuario-perfil-page.component.scss']
})
export class UsuarioPerfilPageComponent implements OnInit {

  readonly user = signal<UserModel | null | undefined>(null);
  readonly repositorioSelecionado = signal<string | null | undefined>('');
  readonly repositories = signal<RepositoryModel[]>([]);
  isLoading = signal<boolean>(true);

  pullRequestsMergeados = 0;
  contribuicoesEsteAno = 0;
  sequenciaAtual = 0;
  totalDeEstrelas = 0;
  diasDeAtividade: number[] = [];
  loadError = false;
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

  public selectRepository(repository: string | undefined | null) {
    this.repositorioSelecionado.set(repository);
  }

  private syncUser(username: string) {
    forkJoin({
      user: this.githubService.getUsuario(username),
      repositorios: this.githubService.getRepositorios(username),
      pullRequestsMergeados: this.githubService.getPullRequestsMergeados(username),
      commits: this.githubService.getCommitsEsteAno(username)
    })
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe({
        next: result => {
          const repositories = result.repositorios.sort((a, b) =>
            new Date(b.pushed_at).getTime() - new Date(a.pushed_at).getTime()
          );

          this.user.set(result.user);
          this.repositories.set(repositories);
          this.pullRequestsMergeados = result.pullRequestsMergeados.total_count;
          this.contribuicoesEsteAno = result.commits.total_count;
          this.totalDeEstrelas = repositories.reduce(
            (total, repository) => total + repository.stargazers_count,
            0
          );
          this.sequenciaAtual = this.calcularSequenciaAtualDeCommits(result.commits.items);
          this.diasDeAtividade = this.calcularDiasDeAtividade(result.commits.items);
          this.isLoading.set(false);
        },
        error: () => {
          this.loadError = true;
          this.isLoading.set(false);
        }
      });
  }

  private calcularSequenciaAtualDeCommits(
    commits: Array<{ commit: { committer: { date: string } } }>
  ): number {
    const commitDays = new Set(
      commits.map(commit => commit.commit.committer.date.slice(0, 10))
    );
    const cursor = new Date();
    cursor.setUTCHours(0, 0, 0, 0);

    if (!commitDays.has(this.toIsoDate(cursor))) {
      cursor.setUTCDate(cursor.getUTCDate() - 1);
      if (!commitDays.has(this.toIsoDate(cursor))) {
        return 0;
      }
    }

    let sequencia = 0;
    while (commitDays.has(this.toIsoDate(cursor))) {
      sequencia += 1;
      cursor.setUTCDate(cursor.getUTCDate() - 1);
    }
    return sequencia;
  }

  private calcularDiasDeAtividade(
    commits: Array<{ commit: { committer: { date: string } } }>
  ): number[] {
    const counts = new Map<string, number>();
    commits.forEach(commit => {
      const date = commit.commit.committer.date.slice(0, 10);
      counts.set(date, (counts.get(date) ?? 0) + 1);
    });

    const hoje = new Date();
    hoje.setUTCHours(0, 0, 0, 0);
    return Array.from({ length: 30 }, (_, index) => {
      const date = new Date(hoje);
      date.setUTCDate(date.getUTCDate() - (29 - index));
      return counts.get(this.toIsoDate(date)) ?? 0;
    });
  }

  private toIsoDate(date: Date): string {
    return date.toISOString().slice(0, 10);
  }
}
