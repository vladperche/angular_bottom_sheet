import { Component, inject } from '@angular/core';
import { MatButton } from "@angular/material/button";

import { NotificationService, NotificationMessageType } from '../../shared/services/notification.service';

@Component({
  selector: 'app-home',
  imports: [MatButton],
  templateUrl: './home.html',
  styleUrl: './home.scss'
})
export class Home {
  private _notification = inject<NotificationService>(NotificationService);

  show(event: MouseEvent) {
    let m : NotificationMessageType = {
      title: 'Requisição enviada',
      message: 'Processo iniciado com sucesso...',
      duration: 5000
    };
    this._notification.add(m);
    this._notification.show();
    event.preventDefault();

    let m2: NotificationMessageType = {
      title: 'Requisição em andamento...',
      message: 'Processamento do pedido está sendo feito...',
      duration: 7000
    };
    setTimeout(() => {
      this._notification.add(m2);
      this._notification.show()
    }, 3000);

    let m3: NotificationMessageType = {
      title: 'Requisição finalizada',
      message: 'Pedido enviado para a transportadora',
      duration: 5000
    };
    setTimeout(() => {
      this._notification.add(m3);
      this._notification.show();
    }, 7000);

  }
}
