import { inject, Injectable } from '@angular/core';
import { MatBottomSheet } from '@angular/material/bottom-sheet';
import { BottomSheet } from '../components/bottom-sheet/bottom-sheet';
import { BehaviorSubject, Observable } from 'rxjs';

export interface NotificationMessageType {
  title: string;
  message: string;
  duration?: number;
}

interface NotificationMessageControl extends NotificationMessageType {
  created?: Date;
  until?: Date;
}

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private _bottomSheet = inject(MatBottomSheet);

  private _notificationList: NotificationMessageControl[] = [];
  private _notificationSubject = new BehaviorSubject<NotificationMessageControl[]>([]);

  get Observer$(): Observable<NotificationMessageControl[]> {
    return this._notificationSubject.asObservable();
  }

  timerHandler = () => {
    let now = new Date();
    this._notificationList = this._notificationList.filter(x => (x.until != undefined) && x.until >= now);
    this._notificationSubject.next(this._notificationList);
  }

  add(message: NotificationMessageType) {
    if(!message.duration || message.duration <= 0) {
      message.duration = 3000;
    }

    let now = new Date();
    let messageControl:NotificationMessageControl = {
      title: message.title,
      message: message.message,
      duration: message.duration,
      created: now,
      until: (new Date(now.getTime() + message.duration))
    };

    this._notificationList.push(messageControl);
    this._notificationSubject.next(this._notificationList);
    setTimeout(this.timerHandler, message.duration);
  }

  show(): void {
    this._bottomSheet.open(BottomSheet);
  }

}
