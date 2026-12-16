import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Router, provideRouter } from '@angular/router';

import { BuscarUsuarioPageComponent } from './buscar-usuario-page.component';

describe('BuscarUsuarioPageComponent', () => {
  let component: BuscarUsuarioPageComponent;
  let fixture: ComponentFixture<BuscarUsuarioPageComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [BuscarUsuarioPageComponent],
      providers: [provideRouter([])]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(BuscarUsuarioPageComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should prevent the native form submission and navigate to the profile', () => {
    const router = TestBed.inject(Router);
    const navigateSpy = vi.spyOn(router, 'navigate').mockResolvedValue(true);
    component.usernameFormControl.setValue(' OctoCat ');
    fixture.detectChanges();

    const submitEvent = new Event('submit', { bubbles: true, cancelable: true });
    fixture.nativeElement.querySelector('form').dispatchEvent(submitEvent);

    expect(submitEvent.defaultPrevented).toBe(true);
    expect(navigateSpy).toHaveBeenCalledWith(['/projects', 'octocat']);
  });
});
