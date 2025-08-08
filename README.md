\# 💸 USDT Tracker



USDT Tracker, Ethereum mainnet üzerindeki \*\*büyük USDT transferlerini\*\* izleyen ve \*\*Firebase Cloud Messaging (FCM)\*\* ile tarayıcınıza anında bildirim gönderen bir projedir.  



Bu proje 2 ana kısımdan oluşur:  

\- \*\*Backend\*\* → NestJS ile yazıldı, Ethereum blockchain’i dinler ve bildirim gönderir.  

\- \*\*Frontend\*\* → React ile yazıldı, tarayıcı üzerinden FCM token alır ve bildirimleri gösterir.



---



\## 📂 Proje Yapısı



usdt-tracker/

├── backend/ # NestJS backend

├── frontend/ # React frontend

└── README.md





---



\## ⚙️ Teknolojiler

\- \*\*Ethereum / Ethers.js\*\* → Blockchain dinleme

\- \*\*NestJS\*\* → Backend API

\- \*\*Firebase Admin SDK\*\* → Bildirim gönderme

\- \*\*Firebase Cloud Messaging\*\* → Tarayıcı bildirimi alma

\- \*\*React\*\* → Frontend arayüz



---



\## 🚀 Kurulum Adımları



\### 1️⃣ Backend Kurulumu



```bash

cd backend
npm install

```


```INFURA_URL=https://mainnet.infura.io/v3/<YOUR_INFURA_KEY>```
Firebase Admin key
backend/ içine firebase-key.json dosyanızı koyun.
Bu dosya GitHub'a yüklenmez, .gitignore içinde olmalıdır.

Backend'i çalıştır



2️⃣ Frontend Kurulumu


```bash

cd frontend
npm install

```
Firebase Config
frontend/src/FirebaseMessaging.js içinde kendi Firebase Web API Key, Sender ID, App ID ve VAPID key bilgilerinizi girin.

Frontend'i çalıştır


3️⃣ Çalıştırma Sırası


Önce backend’i başlatın (blockchain’i dinlemeye başlar).

Sonra frontend’i başlatın (tarayıcıdan FCM token alınır).

Tarayıcıda bildirim iznini verin.


🔔 Bildirim Akışı

Backend, Ethereum mainnet’te 100,000 USDT ve üzerindeki transferleri dinler.

Büyük bir transfer algılandığında, kayıtlı FCM token’larına bildirim gönderilir.

Tarayıcı push notification olarak bildirimi gösterir.


⚠️ Önemli Notlar

firebase-key.json dosyası .gitignore içinde olmalı ve asla GitHub’a yüklenmemeli.

Infura URL’nizi .env dosyasında saklayın.



