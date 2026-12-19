import { Component, inject } from '@angular/core';
import { NgTemplateOutlet, AsyncPipe } from '@angular/common';
import { MessageManagementService } from '../app/servis/message-management.service';
import { APP_CONFIG } from '../app/tokens/app-config.token';
import { IAppConfig } from '../app/interfaces/app-config';

@Component({
  selector: 'app-message',
  imports: [NgTemplateOutlet, AsyncPipe],
  templateUrl: './message.component.html',
  styleUrl: './message.component.scss',
})
export class MessegeComponent {
  messageManagementService = inject(MessageManagementService);
  appConfig: IAppConfig = inject(APP_CONFIG);
  constructor() {}
}
