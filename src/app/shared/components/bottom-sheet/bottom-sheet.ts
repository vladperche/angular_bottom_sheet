import { Component, inject, OnInit } from '@angular/core';
import { MatBottomSheetRef } from '@angular/material/bottom-sheet';
import { MatListModule } from '@angular/material/list';
import { Observable, of } from 'rxjs';

import { NotificationMessageType, NotificationService } from '../../services/notification.service';

@Component({
  selector: 'app-bottom-sheet',
  imports: [
    MatListModule
  ],
  templateUrl: './bottom-sheet.html',
  styleUrl: './bottom-sheet.scss'
})
export class BottomSheet implements OnInit {
  private _notificationService = inject<NotificationService>(NotificationService);
  private _bottomSheetRef = inject<MatBottomSheetRef<BottomSheet>>(MatBottomSheetRef);
  public _notificationList : NotificationMessageType[] = [];

  ngOnInit(): void {
    this._notificationService.Observer$.subscribe((result) => {
      this._notificationList = result;
      if(this._notificationList.length == 0) {
        this._bottomSheetRef.dismiss();
      }
    });
  }

  close(event: MouseEvent) {
    this._bottomSheetRef.dismiss();
    event.preventDefault();
  }
}
