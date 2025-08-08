import { Injectable } from '@nestjs/common';

@Injectable()
export class TokenStoreService {
  private latestToken: string | null = null;

  setToken(token: string) {
    this.latestToken = token;
  }

  getToken() {
    return this.latestToken;
  }
}
