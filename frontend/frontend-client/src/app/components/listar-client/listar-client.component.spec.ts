import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ListarClientComponent } from './listar-client.component';

describe('ListarClientComponent', () => {
  let component: ListarClientComponent;
  let fixture: ComponentFixture<ListarClientComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListarClientComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ListarClientComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
