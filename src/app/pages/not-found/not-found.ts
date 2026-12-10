import { ButtonComponent } from '../../shared/ui-components/button-component/button-component';
import { Component } from '@angular/core';
import { ImageComponent } from '../../shared/ui-components/media/image-component/image-component';
import { Router } from '@angular/router';

@Component({
  selector: 'app-not-found',
  imports: [ButtonComponent, ImageComponent],
  templateUrl: './not-found.html',
  styleUrl: './not-found.css',
})
export class NotFound {
  constructor(private readonly router: Router) {}

  async onGoHomeButtonPressed() {
    await this.router.navigateByUrl('/');
  }
}
