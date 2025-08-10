import { Injectable } from '@nestjs/common';
import { AsyncLocalStorage } from 'async_hooks';

@Injectable()
export class AlsService extends AsyncLocalStorage<Express.Auth> {
  constructor() {
    super();
  }

  get auth(): Express.Auth {
    const store = this.getStore();
    if (!store) {
      throw new Error('No auth store found');
    }
    return store;
  }

  get currentUser(): Express.User {
    const user = this.auth?.user;
    if (!user) {
      throw new Error('No user found in auth store');
    }
    return user;
  }
}
