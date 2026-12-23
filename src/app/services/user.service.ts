import { Injectable, inject } from '@angular/core';

import { APIService } from '../core/services/api.service';

@Injectable({ providedIn: 'root' })
export class UserService {
  private readonly api = inject(APIService);

  getUsers = (): Promise<any> => {
    return new Promise((resolve, reject) => {
      this.api.get<any>('user').subscribe({
        next: (response) => {
          resolve({ data: response });
        },
        error: (error) => {
          reject(error);
        },
      });
    });
  };
}
