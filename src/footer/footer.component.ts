import { Component, inject } from '@angular/core';
import { FontAwesomeModule } from '@fortawesome/angular-fontawesome';
import {
  IconDefinition,
  faTelegram,
  faVk,
  faPinterest,
  faSkype,
} from '@fortawesome/free-brands-svg-icons';
import { IAppConfig } from '../app/interfaces/app-config';
import { APP_CONFIG } from '../app/tokens/app-config.token';

@Component({
  selector: 'app-footer',
  imports: [FontAwesomeModule],
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.scss',
})
export class FooterComponent {
  appConfig: IAppConfig = inject(APP_CONFIG);

  faTelegram: IconDefinition = faTelegram;
  faVk: IconDefinition = faVk;
  faPinterest: IconDefinition = faPinterest;
  faSkype: IconDefinition = faSkype;
}
