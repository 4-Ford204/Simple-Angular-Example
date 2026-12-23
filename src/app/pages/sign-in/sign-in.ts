import { MessageService, PrimeIcons } from 'primeng/api';

import { APP_ROUTES } from '../../database/app-route';
import { AuthService } from '../../core/services/auth.service';
import { ButtonComponent } from '../../shared/ui-components/button-component/button-component';
import { Component } from '@angular/core';
import { FloatLabelInputComponent } from '../../shared/ui-components/form/float-label/float-label-input-component/float-label-input-component';
import { FloatLabelModule } from 'primeng/floatlabel';
import { FloatLabelPasswordComponent } from '../../shared/ui-components/form/float-label/float-label-password-component/float-label-password-component';
import { FormsModule } from '@angular/forms';
import { HttpStatusCode } from '@angular/common/http';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { Router } from '@angular/router';
import { ToastComponent } from '../../shared/ui-components/messages/toast-component/toast-component';

@Component({
  selector: 'app-sign-in',
  imports: [
    ButtonComponent,
    FloatLabelModule,
    FormsModule,
    InputTextModule,
    PasswordModule,
    FloatLabelInputComponent,
    FloatLabelPasswordComponent,
    ToastComponent,
  ],
  templateUrl: './sign-in.html',
  styleUrl: './sign-in.css',
  providers: [MessageService],
})
export class SignIn {
  username: string = '';
  password: string = '';
  error: string = '';

  PrimeIcons = PrimeIcons;

  constructor(
    private readonly authService: AuthService,
    private readonly messageService: MessageService,
    private readonly router: Router
  ) {}

  onSignInButtonPressed() {
    this.authService.signIn(this.username, this.password).subscribe({
      next: async (response) => {
        this.error = '';
        await this.router.navigateByUrl(APP_ROUTES.HOME);
      },
      error: (error) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail:
            error.status === HttpStatusCode.Unauthorized
              ? 'Incorrect username or password'
              : 'Unexpected error',
        });
      },
    });
  }
}
