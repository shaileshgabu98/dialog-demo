import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { TestDialogComponent } from './component/test-dialog/test-dialog.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss'],
})
export class AppComponent {
  title = 'dialog-demo';

  minimizedDialogs: any[] = [];

  constructor(private dialog: MatDialog) {}

  open() {
    this.dialog.open(TestDialogComponent, {
      hasBackdrop: false,
      autoFocus: true,
    });
  }
}
