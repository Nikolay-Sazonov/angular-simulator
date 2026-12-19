import { Component, inject, OnDestroy } from '@angular/core';
import { DatePipe, NgClass } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { LocalStorageService } from '../app/servis/local-storage.service';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { IMainLink } from '../app/interfaces/MainLink';
import { Router, RouterLink, RouterLinkActive } from '@angular/router';
import { ThemeService } from '../app/servis/theme.service';
import { AsyncPipe } from '@angular/common';
import { SelectButtonModule } from 'primeng/selectbutton';
import { usePreset } from '@primeuix/themes';
import Aura from '@primeuix/themes/aura';
import Lara from '@primeuix/themes/lara';``
import Nora from '@primeuix/themes/nora';
import { ButtonModule } from 'primeng/button';
import { AuthService } from '../app/auth/auth.service';
import { DATE_FORMAT } from '../app/tokens/date-format.token';
import { IAppConfig } from '../app/interfaces/app-config';
import { APP_CONFIG } from '../app/tokens/app-config.token';

@Component({
  selector: 'app-header',
  standalone: true,
  imports: [
    NgClass,
    ToggleSwitchModule,
    SelectButtonModule,
    FormsModule,
    ButtonModule,
    RouterLink,
    RouterLinkActive,
    AsyncPipe,
    DatePipe
  ],
  templateUrl: './header.component.html',
  styleUrl: './header.component.scss',
})
export class HeaderComponent implements OnDestroy {
  LocalStorageService: LocalStorageService = inject(LocalStorageService);
  themeService: ThemeService = inject(ThemeService);
  authService: AuthService = inject(AuthService);
  router: Router = inject(Router);
  dateFormat: string = inject(DATE_FORMAT);
  appConfig: IAppConfig = inject(APP_CONFIG);

  valueTimeDate!: Date;
  lastLogin: Date | null = null;
  timeUpdate!: number;
  writtenText!: string;
  isLoading: boolean = false;
  changingValue: boolean = true;
  numberClicks: number = 0;
  selectedTheme: string = 'Aura';

  mainLink: IMainLink[] = [
    {
      name: 'Главная',
      link: '/',
    },
    {
      name: 'Пользователи',
      link: '/users',
    },
  ];

  themeOptions = [
    { label: 'Aura', value: 'Aura' },
    { label: 'Lara', value: 'Lara' },
    { label: 'Nora', value: 'Nora' },
  ];

  constructor() {
    this.saveVisitcount();
    this.timeOutput();
    this.lastLogin = this.authService.getLastLogin();

    if (this.appConfig.enableTheming){
      const savedTheme = this.LocalStorageService.get<string>('app-theme');
      if (savedTheme) {
        this.selectedTheme = savedTheme;
        this.onThemeChange(savedTheme);
      }
    } else {
      this.selectedTheme = 'Aura';
      this.onThemeChange('Aura');
      this.themeService.setTheme('light');
    }
  }

  ngOnDestroy(): void {
    if (this.timeUpdate) {
      clearInterval(this.timeUpdate);
    }
  }

  subtraction() {
    if (this.numberClicks > 0) {
      this.numberClicks -= 1;
    }
  }

  addition() {
    this.numberClicks += 1;
  }

  switchingTasks() {
    this.changingValue = !this.changingValue;
  }

  private saveVisitcount(): void {
    const savedCount = this.LocalStorageService.get<number>('visitCount') ?? 0;
    const newCount = savedCount + 1;
    this.LocalStorageService.set('visitCount', newCount);
  }

  private timeOutput(): void {
    this.valueTimeDate = new Date();
    this.timeUpdate = setInterval(() => {
      this.valueTimeDate = new Date();
    }, 1000);
  }

  onThemeToggle(isDark: boolean) {
    if(~this.appConfig.enableTheming) return;
    this.themeService.setTheme(isDark ? 'dark' : 'light');
  }

  onThemeChange(themeName: string) {
    if(~this.appConfig.enableTheming) return;
    this.selectedTheme = themeName;
    let preset;
    if (themeName === 'Nora') {
      preset = Nora;
    } else if (themeName === 'Lara') {
      preset = Lara;
    } else {
      preset = Aura;
    }
    usePreset(preset);
    this.LocalStorageService.set('app-theme', themeName);
  }

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
