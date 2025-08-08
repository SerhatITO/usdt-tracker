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



env Dosyası

backend klasöründe .env dosyası oluşturun:



ini

Kopyala

Düzenle

INFURA\_URL=https://mainnet.infura.io/v3/YOUR\_INFURA\_PROJECT\_ID

Firebase Service Account

firebase-key.json dosyasını backend klasörüne ekleyin.



Bu dosya repo içinde paylaşılmaz, kendi Firebase projenizden oluşturun.



Firebase Console → Project Settings → Service Accounts → Generate new private key.



Backend’i Başlat

bash

Kopyala

Düzenle

npm run start:dev



2️⃣ Frontend Kurulumu



bash

Kopyala

Düzenle

cd frontend

npm install

Firebase Web Config

src/FirebaseMessaging.js dosyasında kendi Firebase web config bilgilerinizi girin.



public/firebase-messaging-sw.js içinde de aynı config’i kullanın.



Frontend’i Başlat

bash

Kopyala

Düzenle

npm start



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



