import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { ProjectsInfoPageComponent } from './projects-info-page.component';

describe('ProjectsInfoPageComponent', () => {
    let component: ProjectsInfoPageComponent;
    let fixture: ComponentFixture<ProjectsInfoPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [ProjectsInfoPageComponent],
            providers: [provideHttpClient(), provideRouter([])]
        })
            .compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(ProjectsInfoPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
