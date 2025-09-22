import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';

import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-master-page',
  imports: [
    RouterModule,
    MatToolbarModule
  ],
  templateUrl: './master-page.html',
  styleUrl: './master-page.scss'
})
export class MasterPage {

}
