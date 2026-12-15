import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';

import { RepositoriesAccordionComponent } from './repositories-accordion.component';

describe('RepositoriesAccordionComponent', () => {
  let component: RepositoriesAccordionComponent;
  let fixture: ComponentFixture<RepositoriesAccordionComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RepositoriesAccordionComponent],
      providers: [provideHttpClient()]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(RepositoriesAccordionComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
