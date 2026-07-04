# Titip Rey — E-commerce Store

Website e-commerce dengan tema hitam-biru, dibangun dengan **Next.js (App Router)**,
**Tailwind CSS**, dan **Firebase** (Auth, Firestore, Storage).

## Fitur

- Home (hero + produk terbaru)
- Katalog produk (pencarian & filter kategori)
- Detail produk (tambah ke keranjang / beli via WhatsApp)
- Keranjang belanja (tersimpan di localStorage)
- Checkout (form data diri + upload bukti transfer)
- Login Admin (Firebase Auth)
- Dashboard Admin (kelola order & produk)
- Upload produk (dengan gambar ke Firebase Storage)
- Order otomatis dikirim ke WhatsApp admin
- Pembayaran transfer bank manual + upload bukti transfer

## 1. Instalasi

```bash
npm install
```

## 2. Setup Firebase

1. Buat project di https://console.firebase.google.com
2. Aktifkan:
   - **Authentication** → Email/Password → buat 1 akun admin (email + password)
   - **Firestore Database** → buat database (mode production)
   - **Storage** → aktifkan
3. Salin `.env.local.example` menjadi `.env.local`, lalu isi dengan kredensial dari
   Project Settings > General > Your apps > SDK setup and configuration.
4. Isi juga `NEXT_PUBLIC_WHATSAPP_NUMBER` dan info rekening bank di file yang sama.
5. Deploy rules keamanan (opsional tapi disarankan):

```bash
firebase deploy --only firestore:rules,storage:rules
```

(gunakan file `firestore.rules` dan `storage.rules` yang sudah disediakan)

## 3. Menjalankan project

```bash
npm run dev
```

Buka http://localhost:3000

## 4. Struktur Data Firestore

**Collection `products`**
```
{
  name: string,
  price: number,
  stock: number,
  category: string,
  description: string,
  image: string (URL),
  createdAt: timestamp
}
```

**Collection `orders`**
```
{
  customerName: string,
  customerPhone: string,
  customerAddress: string,
  items: [{ id, name, price, qty, image }],
  total: number,
  proofUrl: string (URL bukti transfer),
  status: "menunggu_konfirmasi" | "diproses" | "dikirim" | "selesai",
  createdAt: timestamp
}
```

## 5. Alur Order

1. Customer memilih produk → tambah ke keranjang / langsung "Beli via WhatsApp"
2. Di halaman **Checkout**, customer isi data diri, transfer sesuai info rekening,
   lalu upload bukti transfer
3. Order tersimpan di Firestore, dan otomatis membuka WhatsApp berisi ringkasan
   pesanan untuk dikonfirmasi ke admin
4. Admin login di `/admin/login`, memantau order & mengubah status di
   `/admin/dashboard`

## 6. Deploy

Disarankan deploy ke **Vercel**:
```bash
vercel
```
Jangan lupa tambahkan environment variables (isi `.env.local`) di dashboard Vercel.
