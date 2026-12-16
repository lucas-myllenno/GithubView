import { Component, EventEmitter, Input, OnChanges, OnDestroy, Output, signal } from '@angular/core';
import { Subscription } from 'rxjs';
import { RepositoryModel } from './repository.model';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { debounceTime, distinctUntilChanged } from 'rxjs/operators';
import { MatIconModule } from '@angular/material/icon';

@Component({
  selector: 'app-repositories-accordion',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    MatIconModule
  ],
  templateUrl: './repositories-accordion.component.html',
  styleUrls: ['./repositories-accordion.component.scss']
})
export class RepositoriesAccordionComponent implements OnChanges, OnDestroy {

  @Input() repositorios: RepositoryModel[] = [];
  @Output() selecionarRepositorioEvent = new EventEmitter<string | undefined | null>();

  readonly repositoriosFiltrados = signal<RepositoryModel[] | undefined>([]);
  repositoriosSelecionados: RepositoryModel | null = null;
  buscarSubscription: Subscription | null = null;
  readonly searchFormControl = new FormControl<string | RepositoryModel | null>(null);

  constructor() {
    this.filtrarRepositorio();
  }

  ngOnChanges() {
    this.repositoriosFiltrados.set(this.repositorios);
    if (this.repositorios.length > 0) {
      this.onSelecionarRepositorio(this.repositorios[0]);
    }
  }

  ngOnDestroy() {
    this.buscarSubscription?.unsubscribe();
  }

  filtrarRepositorio() {
    this.buscarSubscription = this.searchFormControl.valueChanges.pipe(
      distinctUntilChanged(),
      debounceTime(150)
    ).subscribe(term => {
      const termoVazio = term === '' || term === null;
      const noRepositories = this.repositorios.length === 0;

      if (termoVazio) {
        this.repositoriosFiltrados.set(this.repositorios);
      } else if (!termoVazio && !noRepositories) {
        const searchTerm = typeof term === 'string'
          ? term.trim().toLowerCase()
          : term.name.trim().toLowerCase();
        const filtered = this.repositorios.filter(repository =>
          repository.name.trim().toLowerCase().includes(searchTerm)
        );
        this.repositoriosFiltrados.set(filtered);
      }
    });
  }

  isRepositorioSelecionado(repository: RepositoryModel): boolean {
    return this.repositoriosSelecionados?.id === repository.id;
  }

  onSelecionarRepositorio(repository: RepositoryModel): void {
    const isDifferentRepository = !this.repositoriosSelecionados || this.repositoriosSelecionados.id !== repository.id;
    if (isDifferentRepository) {
      this.repositoriosSelecionados = repository;
      this.selecionarRepositorioEvent.emit(repository.name);
    }
  }

  repositorioLinguagem(repository: RepositoryModel): string {
    return repository.language || 'Sem linguagem';
  }

  repositorioAtualizacao(repository: RepositoryModel): string {
    return new Date(repository.pushed_at).toLocaleDateString('pt-BR');
  }
}
