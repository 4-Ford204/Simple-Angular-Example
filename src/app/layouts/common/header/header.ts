import { Component, OnDestroy, OnInit } from '@angular/core';
import { MenuItem, PrimeIcons } from 'primeng/api';
import { Router, RouterLink } from '@angular/router';

import { APP_ROUTES } from '../../../database/app-route';
import { AuthService } from '../../../core/services/auth.service';
import { AvatarModule } from 'primeng/avatar';
import { BadgeModule } from 'primeng/badge';
import { CommonModule } from '@angular/common';
import { ImageComponent } from '../../../shared/ui-components/media/image-component/image-component';
import { InputTextModule } from 'primeng/inputtext';
import { MenuModule } from 'primeng/menu';
import { MenubarModule } from 'primeng/menubar';
import { Ripple } from 'primeng/ripple';
import { ToggleSwitchComponent } from '../../../shared/ui-components/form/toggle-switch-component/toggle-switch-component';

@Component({
  selector: 'app-header',
  imports: [
    AvatarModule,
    BadgeModule,
    CommonModule,
    ImageComponent,
    InputTextModule,
    MenuModule,
    MenubarModule,
    Ripple,
    RouterLink,
    ToggleSwitchComponent,
  ],
  templateUrl: './header.html',
  styleUrls: ['./header.css'],
})
export class Header implements OnInit, OnDestroy {
  checked = true;
  items: MenuItem[] = [
    { label: 'Home', routerLink: [''] },
    { label: 'Sandbox', routerLink: [APP_ROUTES.SANDBOX] },
    {
      label: 'Samples',
      badge: '2',
      items: [
        {
          label: 'Resume',
          icon: PrimeIcons.BOOK,
          shortcut: '⌘+R',
          routerLink: [APP_ROUTES.RESUME_SAMPLE],
          target: '_blank',
        },
        { separator: true },
        {
          label: 'Envelope',
          icon: PrimeIcons.ENVELOPE,
          shortcut: '⌘+S',
          routerLink: [APP_ROUTES.LETTER_SAMPLE],
          target: '_blank',
        },
      ],
    },
  ];
  avatarMenuItems: MenuItem[] = [
    { label: 'Le Tu Huynh Duy', icon: PrimeIcons.USER, routerLink: [APP_ROUTES.ADMINISTRATION] },
    {
      label: 'Degree - Certificate',
      icon: PrimeIcons.ETHEREUM,
      routerLink: [APP_ROUTES.DEGREE_SANDBOX],
    },
    { separator: true },
    { label: 'Sign Out', icon: PrimeIcons.SIGN_OUT, command: () => this.onSignOutButtonPressed() },
  ];

  PrimeIcons = PrimeIcons;

  constructor(
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  ngOnInit(): void {
    this.onDarkModeChanged();
  }

  ngOnDestroy(): void {
    document.documentElement.classList.remove('dark-mode');
  }

  onDarkModeChanged() {
    document.documentElement.classList.toggle('dark-mode', this.checked);
  }

  async onSignOutButtonPressed(): Promise<void> {
    this.authService.signOut();
    await this.router.navigateByUrl(APP_ROUTES.SIGN_IN);
  }
}
