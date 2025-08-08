import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';
import * as path from 'path';

@Injectable()
export class FirebaseService {
  private fcmTokens: string[] = [];

  constructor() {
    // Firebase admin başlatma
    const serviceAccountPath = path.join(__dirname, '..', 'firebase-key.json');
    admin.initializeApp({
      credential: admin.credential.cert(require(serviceAccountPath)),
    });
  }

  saveToken(token: string) {
    if (!this.fcmTokens.includes(token)) {
      this.fcmTokens.push(token);
      console.log(`✅ Token kaydedildi: ${token}`);
    }
  }

  getTokens() {
    return this.fcmTokens;
  }

  async sendNotification(payload: { from: string; to: string; amount: string; hash: string }) {
    if (!this.fcmTokens.length) {
      console.log('⚠️ Henüz kayıtlı FCM token yok, bildirim gönderilmedi.');
      return;
    }

    for (const token of this.fcmTokens) {
      try {
        await admin.messaging().send({
          token,
          notification: {
            title: '🚨 Büyük Transfer Tespit Edildi!',
            body: `Gönderen: ${payload.from}\nAlıcı: ${payload.to}\nMiktar: ${payload.amount} USDT`
          },
          data: {
            hash: payload.hash
          }
        });
        console.log(`📨 Bildirim gönderildi: ${token}`);
      } catch (err) {
        console.error('❌ Bildirim hatası:', err);
      }
    }
  }
}
