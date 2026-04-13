import { Component, AfterViewInit, ElementRef } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { DialogService } from 'src/app/dialog.service';

@Component({
  selector: 'app-test-dialog',
  templateUrl: './test-dialog.component.html',
  styleUrls: ['./test-dialog.component.scss'],
})
export class TestDialogComponent implements AfterViewInit {
  constructor(
    private el: ElementRef,
    private dialogRef: MatDialogRef<TestDialogComponent>,
    private dialogService: DialogService,
  ) {}

  ngAfterViewInit() {
    const pane = this.el.nativeElement.closest('.cdk-overlay-pane');

    if (!pane) return;

    pane.addEventListener(
      'mousedown',
      () => {
        this.dialogService.bringToFront(this.dialogRef);
      },
      true,
    );
  }
}
