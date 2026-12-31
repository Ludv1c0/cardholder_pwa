import { Component, inject } from '@angular/core';
import { MatButton } from '@angular/material/button';
import {
  MAT_DIALOG_DATA,
  MatDialogActions,
  MatDialogClose,
  MatDialogContent,
  MatDialogTitle,
} from '@angular/material/dialog';
import { TranslatePipe } from '@ngx-translate/core';

/**
 * Asks before a card is deleted. Cancel is the big, obvious choice; deleting
 * takes a small button that says what it does. Closes with true only for it.
 */
@Component({
  selector: 'app-delete-card-dialog',
  imports: [
    MatButton,
    MatDialogActions,
    MatDialogClose,
    MatDialogContent,
    MatDialogTitle,
    TranslatePipe,
  ],
  template: `
    <h2 mat-dialog-title>{{ 'HOUSEHOLD.DELETE_CARD_ASK' | translate }}</h2>
    <mat-dialog-content>
      <p class="name">{{ data.name }}</p>
      <p>{{ 'HOUSEHOLD.DELETE_CARD_HINT' | translate }}</p>
    </mat-dialog-content>
    <mat-dialog-actions>
      <button
        mat-flat-button
        class="keep"
        cdkFocusInitial
        [mat-dialog-close]="false">
        {{ 'GENERAL.CANCEL' | translate }}
      </button>
      <button
        mat-button
        class="remove"
        [mat-dialog-close]="true">
        {{ 'HOUSEHOLD.DELETE_CARD_YES' | translate }}
      </button>
    </mat-dialog-actions>
  `,
  styles: `
    .name {
      font-weight: 700;
      overflow-wrap: anywhere;
    }

    mat-dialog-actions {
      flex-direction: column;
      gap: 14px;
      padding: 8px 24px 16px;
    }

    .keep {
      width: 100%;
      height: 52px;
      margin: 0;
      font-size: 1.1rem;
    }

    .remove {
      margin: 0;
      font-size: 0.85rem;
      --mat-button-text-label-text-color: var(--mat-sys-error);
    }
  `,
})
export class DeleteCardDialogComponent {
  protected readonly data: { name?: string } = inject(MAT_DIALOG_DATA);
}
