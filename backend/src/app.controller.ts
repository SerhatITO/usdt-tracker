import { Controller, Post, Body } from '@nestjs/common';
import { FirebaseService } from './firebase.service';

@Controller()
export class AppController {
  constructor(private readonly firebaseService: FirebaseService) {}

  @Post('save-token')
  saveToken(@Body('token') token: string) {
    console.log('📥 Backend token aldı:', token); // TOKEN GELİYOR MU BURADAN GÖRECEĞİZ
    if (token) {
      this.firebaseService.saveToken(token);
      console.log('✅ Token kaydedildi');
      return { success: true };
    } else {
      console.warn('⚠️ Boş token geldi, kayıt yapılmadı');
      return { success: false, message: 'Boş token' };
    }
  }
}
