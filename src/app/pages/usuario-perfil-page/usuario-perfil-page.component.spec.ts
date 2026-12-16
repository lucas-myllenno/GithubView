import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import { provideRouter } from '@angular/router';

import { UsuarioPerfilPageComponent } from './usuario-perfil-page.component';

describe('UsuarioPerfilPageComponent', () => {
    let component: UsuarioPerfilPageComponent;
    let fixture: ComponentFixture<UsuarioPerfilPageComponent>;

    beforeEach(async () => {
        await TestBed.configureTestingModule({
            imports: [UsuarioPerfilPageComponent],
            providers: [provideHttpClient(), provideRouter([])]
        })
            .compileComponents();
    });

    beforeEach(() => {
        fixture = TestBed.createComponent(UsuarioPerfilPageComponent);
        component = fixture.componentInstance;
        fixture.detectChanges();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
    });
});
