import { AsyncPipe } from '@angular/common';
import { Component, EventEmitter, inject, Input, OnChanges, OnDestroy, Output } from '@angular/core';
import { BehaviorSubject, Subscription } from 'rxjs';
import { RepositoryModel } from './repository.model';
import { GithubService } from '../../services/github.service';
import { ModulesService } from '../modules.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { MatAutocompleteModule, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatDividerModule } from '@angular/material/divider';

@Component({
  selector: 'app-repositories-accordion',
  standalone: true,
  imports: [
    AsyncPipe,
    ReactiveFormsModule,
    MatAutocompleteModule,
    MatFormFieldModule,
    MatInputModule,
    MatIconModule,
    MatExpansionModule,
    MatDividerModule
  ],
  templateUrl: './repositories-accordion.component.html',
  styleUrls: ['./repositories-accordion.component.scss']
})
export class RepositoriesAccordionComponent implements OnChanges, OnDestroy {

  @Input() username: string | null | undefined;
  @Output() selectRepositoryEvent = new EventEmitter<string | undefined | null>();

  public repositories: RepositoryModel[] = [];
  public readonly filteredRepositories = new BehaviorSubject<RepositoryModel[] | undefined>([]);
  public selectedRepository: RepositoryModel | null = null;
  public searchSubscription: Subscription | null = null;
  public readonly searchFormControl = new FormControl<string | RepositoryModel | null>(null);

  private readonly githubService = inject(GithubService);
  public readonly service = inject(ModulesService);

  constructor() {
    this.startRepositoriesFilter();
  }

  ngOnChanges(): void {
    if (this.username) {
      this.githubService.getRepositories(this.username).subscribe(repositories => {
        this.repositories = this.sortRepositories(repositories);
        this.filteredRepositories.next(this.repositories);
        if (repositories.length > 0) {
          this.selectRepository(repositories[0]);
        }
      });
    }
  }

  ngOnDestroy(): void {
    this.searchSubscription?.unsubscribe();
  }

  public sortRepositories(repositories: RepositoryModel[]): RepositoryModel[] {
    return repositories.sort((a, b) =>
      new Date(a.pushed_at).valueOf() > new Date(b.pushed_at).valueOf() ? -1 : 1
    );
  }

  public startRepositoriesFilter(): void {
    this.searchSubscription = this.searchFormControl.valueChanges.pipe(
      distinctUntilChanged(),
      debounceTime(150)
    ).subscribe(term => {
      const emptyTerm = term === '' || term === null;
      const noRepositories = this.repositories.length === 0;

      if (emptyTerm) {
        this.filteredRepositories.next(this.repositories);
      } else if (!emptyTerm && !noRepositories) {
        const searchTerm = typeof term === 'string'
          ? term.trim().toLowerCase()
          : term.name.trim().toLowerCase();
        const filtered = this.repositories.filter(repository =>
          repository.name.trim().toLowerCase().includes(searchTerm)
        );
        this.filteredRepositories.next(filtered);
      }
    });
  }

  public isSelectedRepository(repository: RepositoryModel): boolean {
    return this.selectedRepository?.id === repository.id;
  }

  public selectRepository(repository: RepositoryModel): void {
    const isDifferentRepository = !this.selectedRepository || this.selectedRepository.id !== repository.id;
    if (isDifferentRepository) {
      this.selectedRepository = repository;
      this.selectRepositoryEvent.emit(repository.name);
    }
  }

  public selectRepositoryBySearch(event: MatAutocompleteSelectedEvent): void {
    const repository = event.option.value as RepositoryModel;
    this.selectRepository(repository);
  }

  public repositoryNameDisplayFn(repository: RepositoryModel | null | undefined): string {
    return repository?.name ?? '';
  }

  public repositoryLanguageDisplayFn(repository: RepositoryModel | null | undefined): string {
    return repository?.language ?? '';
  }
}
