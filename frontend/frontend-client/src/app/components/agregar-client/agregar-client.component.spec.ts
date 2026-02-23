import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AgregarClientComponent } from './agregar-client.component';

describe('AgregarClientComponent', () => {
  let component: AgregarClientComponent;
  let fixture: ComponentFixture<AgregarClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AgregarClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AgregarClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
