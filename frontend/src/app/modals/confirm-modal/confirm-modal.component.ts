import { Component, EventEmitter, Input, Output } from '@angular/core';
import { Router } from '@angular/router';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';

@Component({
  selector: 'app-confirm-modal',
  templateUrl: './confirm-modal.component.html',
  styleUrls: ['./confirm-modal.component.scss']
})
export class ConfirmModalComponent {
  @Output() confirmEvent = new EventEmitter<boolean>();
  // Optional explanation shown below "Are you sure?", e.g. what will be deleted
  @Input() message = '';
  // Optional text the user has to type before "Yes" can be clicked,
  // for actions that destroy a lot of data (e.g. the name of the project that is deleted)
  @Input() requiredText = '';
  // What the user typed so far
  typedText = '';

  /**
   * Whether the action can be confirmed: always, unless a text has to be typed first
   */
  get canConfirm(): boolean {
    return !this.requiredText || this.typedText.trim() === this.requiredText;
  }

  /**
   * Initializes the NgbActiveModal and the router
   * 
   * @param activeModal instance of NgbActiveModal
   * @param route instance of Router
   */
  constructor(public activeModal: NgbActiveModal, private route: Router) { }

  confirm(): void {
    if (!this.canConfirm) {
      return;
    }
    this.confirmEvent.emit(true);
    this.activeModal.close();
  }

}
