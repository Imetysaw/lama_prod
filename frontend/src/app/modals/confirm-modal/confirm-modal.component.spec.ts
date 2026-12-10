import { ComponentFixture, TestBed } from '@angular/core/testing';
import { NgbActiveModal, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { ConfirmModalComponent } from './confirm-modal.component';
import { RouterTestingModule } from '@angular/router/testing';

describe('ConfirmModalComponent', () => {
  let component: ConfirmModalComponent;
  let fixture: ComponentFixture<ConfirmModalComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [ ConfirmModalComponent ],
      providers: [ NgbModal, NgbActiveModal],
      imports: [RouterTestingModule]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ConfirmModalComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should call the functions in the confirm method', () => {
    // Creates the spies
    let spy = spyOn(component["confirmEvent"], "emit");
    let spy2 = spyOn(component["activeModal"], "close");

    // Calls the function which we want to test
    component.confirm();

    // Checks whether the correct functions are called
    expect(spy).toHaveBeenCalledWith(true);
    expect(spy2).toHaveBeenCalled();
  });

  it('should only confirm after the required text is typed', () => {
    let spy = spyOn(component["confirmEvent"], "emit");
    spyOn(component["activeModal"], "close");
    component.requiredText = "My project";

    // Nothing typed, or the wrong text
    expect(component.canConfirm).toBeFalse();
    component.typedText = "my project";
    component.confirm();
    expect(spy).not.toHaveBeenCalled();

    // The right text
    component.typedText = "My project";
    expect(component.canConfirm).toBeTrue();
    component.confirm();
    expect(spy).toHaveBeenCalledWith(true);
  });
});
