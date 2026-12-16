import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { UserModel } from '../pages/usuario-perfil-page/user.model';
import { environment } from '../../environments/environment';
import { RepositoryModel } from '../modules/repositories-accordion/repository.model';
import { CommitModel } from '../modules/commits-timeline/commit.model';

export interface GithubSearchResponse<T> {
  total_count: number;
  items: T[];
}

export interface GithubCommitSearchItem {
  commit: {
    committer: {
      date: string;
    };
  };
}

@Injectable({
    providedIn: 'root'
})
export class GithubService {

    private readonly http = inject(HttpClient);

    public getUsuario(user: string): Observable<UserModel> {
        return this.http.get<UserModel>(`${environment.apiUrl}/users/${user}`);
    }

    public getRepositorios(user: string): Observable<RepositoryModel[]> {
        return this.http.get<RepositoryModel[]>(`${environment.apiUrl}/users/${user}/repos`);
    }

    public getCommits(user: string, repositoryName: string): Observable<CommitModel[]> {
        return this.http.get<CommitModel[]>(`${environment.apiUrl}/repos/${user}/${repositoryName}/commits`);
    }

    public getPullRequestsMergeados(user: string): Observable<GithubSearchResponse<unknown>> {
        const query = encodeURIComponent(`author:${user} is:pr is:merged`);
        return this.http.get<GithubSearchResponse<unknown>>(
            `${environment.apiUrl}/search/issues?q=${query}`
        );
    }

    public getCommitsEsteAno(user: string): Observable<GithubSearchResponse<GithubCommitSearchItem>> {
        const year = new Date().getUTCFullYear();
        const query = encodeURIComponent(`author:${user} committer-date:>=${year}-01-01`);
        return this.http.get<GithubSearchResponse<GithubCommitSearchItem>>(
            `${environment.apiUrl}/search/commits?q=${query}&per_page=100`,
            {
                headers: {
                    Accept: 'application/vnd.github+json'
                }
            }
        );
    }
}
