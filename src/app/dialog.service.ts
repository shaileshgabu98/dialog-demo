import { Injectable } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Injectable({ providedIn: 'root' })
export class DialogService {
  bringToFront(dialogRef: MatDialogRef<any>) {
    const pane =
      dialogRef.componentInstance?._elementRef?.nativeElement?.closest(
        '.cdk-overlay-pane',
      );

    if (!pane) return;

    const container = pane.parentElement;
    if (!container) return;

    // 🔥 CRITICAL: run after Angular CDK
    setTimeout(() => {
      container.appendChild(pane);
    }, 0);
  }
}
