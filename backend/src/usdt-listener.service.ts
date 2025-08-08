import { Injectable, OnModuleInit } from '@nestjs/common';
import { ethers } from 'ethers';
import * as dotenv from 'dotenv';
import { FirebaseService } from './firebase.service';

dotenv.config();

@Injectable()
export class UsdtListenerService implements OnModuleInit {
  constructor(private readonly firebaseService: FirebaseService) {}

  async onModuleInit() {
    const provider = new ethers.JsonRpcProvider(process.env.INFURA_URL);
    const usdtAddress = '0xdAC17F958D2ee523a2206206994597C13D831ec7';
    const abi = ['event Transfer(address indexed from, address indexed to, uint256 value)'];
    const contract = new ethers.Contract(usdtAddress, abi, provider);

    contract.on('Transfer', (from, to, value, event) => {
      const amount = Number(value.toString()) / 1_000_000;

      if (amount >= 100000) {
        console.log('🚨 Büyük Transfer Tespit Edildi!');
        console.log('Gönderen:', from);
        console.log('Alıcı:', to);
        console.log('Miktar (USDT):', amount);
        console.log('İşlem Hash:', event?.log?.transactionHash);
        console.log('-------------------------');

        this.firebaseService.sendNotification({
          from,
          to,
          amount: amount.toString(),
          hash: event?.log?.transactionHash,
        });
      }
    });

    console.log('✅ USDT transferleri dinleniyor...');
  }
}
