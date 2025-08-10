import { AsyncLocalStorage } from 'async_hooks';
export declare class AlsService extends AsyncLocalStorage<Express.Auth> {
    constructor();
    get auth(): Express.Auth;
    get currentUser(): Express.User;
}
