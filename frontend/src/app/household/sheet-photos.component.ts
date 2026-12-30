import {
  Component,
  DestroyRef,
  inject,
  input,
  OnInit,
  signal,
} from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { MatDialog } from '@angular/material/dialog';
import { MatIcon } from '@angular/material/icon';
import { DomSanitizer } from '@angular/platform-browser';
import { TranslatePipe } from '@ngx-translate/core';
import { CardPhotosService, ICardPhoto } from './card-photos.service';
import { openPhoto } from './photo-viewer.component';

/** On the code sheet: a dot for each original photo still on the server. */
@Component({
  selector: 'app-sheet-photos',
  imports: [MatIcon, TranslatePipe],
  template: `
    @for (photo of photos(); track photo.id) {
      <button
        type="button"
        [attr.aria-label]="'HOUSEHOLD.PHOTO_ORIGINAL' | translate"
        [title]="'HOUSEHOLD.PHOTO_ORIGINAL' | translate"
        (click)="open(photo)">
        <mat-icon>photo</mat-icon>
      </button>
    }
  `,
  styles: `
    :host {
      display: inline-flex;
      gap: 6px;
    }
    button {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 32px;
      height: 32px;
      padding: 0;
      border: 1px solid #0003;
      border-radius: 50%;
      background: #fff;
      color: #333;
      cursor: pointer;
    }
    mat-icon {
      width: 18px;
      height: 18px;
      font-size: 18px;
    }
  `,
})
export class SheetPhotosComponent implements OnInit {
  private readonly cardPhotosService = inject(CardPhotosService);
  private readonly matDialog = inject(MatDialog);
  private readonly domSanitizer = inject(DomSanitizer);
  private readonly destroyRef = inject(DestroyRef);

  readonly cardId = input.required<number>();
  readonly caption = input('');

  protected readonly photos = signal<ICardPhoto[]>([]);

  ngOnInit(): void {
    this.cardPhotosService
      .list(this.cardId())
      .pipe(takeUntilDestroyed(this.destroyRef))
      // Offline, or a card shared by someone else: there is nothing to show.
      .subscribe({ next: (list) => this.photos.set(list), error: () => null });
  }

  protected open({ id, days_left }: ICardPhoto): void {
    this.cardPhotosService
      .blob(id)
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((blob) => {
        const url = URL.createObjectURL(blob);
        openPhoto(this.matDialog, {
          src: this.domSanitizer.bypassSecurityTrustUrl(url),
          caption: this.caption(),
          daysLeft: days_left,
        })
          .afterClosed()
          .subscribe(() => URL.revokeObjectURL(url));
      });
  }
}
