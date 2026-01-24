# 📚 Challenge 2: Sui Coin CLI Tutorial

Panduan lengkap perintah CLI untuk mengelola Coin di Sui blockchain. Dokumen ini menjelaskan setiap fungsi dan cara penggunaannya.

---

## 🔑 Object IDs yang Diperlukan

Sebelum memulai, pastikan Anda memiliki Object IDs berikut dari hasil deploy:

```
PACKAGE_ID      = 0x694fe8fde7ed87a72b717fcc80723741848dda0207619ae7846a26d9b8a4136c
TREASURY_CAP_ID = 0xaf93490925a07967e2b7ffebb3fa5cbfc6928db0c4ac8f318d2b01bb5a5b319c
METADATA_ID     = 0x0d82e0e4bf1c4d1b010b7de627f9f1597e1e344acd1f220f6805cce4cb60efed
```

---

## 6.1 View Coin Metadata

### Apa itu CoinMetadata?
CoinMetadata adalah object yang menyimpan informasi tentang coin Anda:
- **name**: Nama lengkap coin
- **symbol**: Ticker symbol (contoh: MORA, BTC, ETH)
- **decimals**: Jumlah desimal (6 = 1.000000)
- **description**: Deskripsi coin
- **icon_url**: URL gambar icon

### Command:
```bash
# Format biasa
sui client object <METADATA_ID>

# Format JSON (lebih mudah dibaca)
sui client object <METADATA_ID> --json
```

### Contoh:
```bash
sui client object 0x0d82e0e4bf1c4d1b010b7de627f9f1597e1e344acd1f220f6805cce4cb60efed --json
```

### Expected Output:
```json
{
  "decimals": 6,
  "description": "The currency of Teyvat.",
  "icon_url": "https://static.wikia.nocookie.net/gensin-impact/images/8/84/Item_Mora.png/...",
  "name": "Mora Coin",
  "symbol": "MORA"
}
```

---

## 6.2 Mint Coins

### Apa itu Mint?
Mint adalah proses **membuat coin baru**. Hanya pemilik TreasuryCap yang bisa melakukan mint.

### Kalkulasi Amount:
```
amount = jumlah_coin × 10^decimals
```

| Jumlah Coin | Decimals | Amount yang Dimasukkan |
|-------------|----------|------------------------|
| 1 MORA      | 6        | 1,000,000              |
| 10 MORA     | 6        | 10,000,000             |
| 100 MORA    | 6        | 100,000,000            |
| 0.5 MORA    | 6        | 500,000                |

### Command:
```bash
sui client call \
  --package <PACKAGE_ID> \
  --module coin_module \
  --function mint \
  --args <TREASURY_CAP_ID> <AMOUNT> \
  --gas-budget 10000000
```

### Penjelasan Parameter:
| Parameter | Fungsi |
|-----------|--------|
| `--package` | Package ID dari contract yang di-deploy |
| `--module` | Nama module Move (coin_module) |
| `--function` | Nama fungsi yang dipanggil (mint) |
| `--args` | Argumen: TreasuryCap + jumlah mint |
| `--gas-budget` | Maksimal gas yang bisa digunakan |

### Contoh - Mint 1 MORA:
```bash
sui client call \
  --package 0x694fe8fde7ed87a72b717fcc80723741848dda0207619ae7846a26d9b8a4136c \
  --module coin_module \
  --function mint \
  --args 0xaf93490925a07967e2b7ffebb3fa5cbfc6928db0c4ac8f318d2b01bb5a5b319c 1000000 \
  --gas-budget 10000000
```

### Output Penting:
```
Created Objects:
│ ObjectID: 0x8533669638e706fe...  ← INI ADALAH COIN OBJECT ID BARU
│ ObjectType: 0x2::coin::Coin<...::COIN_MODULE>
```

**💡 Tips:** Simpan Coin Object ID dari setiap mint!

---

## 6.3 Check Balance & Objects

### Check Semua Balance:
```bash
sui client balance
```

Output akan menampilkan semua jenis coin yang Anda miliki:
```
╭──────────────────────────────────────────────────────╮
│ Balance of coins owned by this address               │
├──────────────────────────────────────────────────────┤
│ Coin Type                          │ Balance         │
├────────────────────────────────────┼─────────────────┤
│ 0x2::sui::SUI                      │ 2.609 SUI       │
│ 0x694fe8...::coin_module::COIN_... │ 6 MORA          │
╰──────────────────────────────────────────────────────╯
```

### Check Semua Objects yang Dimiliki:
```bash
sui client objects
```

### Check dengan Format JSON:
```bash
sui client objects --json
```

### Penjelasan:
- `balance` = Total saldo per jenis coin
- `objects` = Semua object (termasuk coin, NFT, dll)

---

## 6.4 View Coin Details

### Apa fungsinya?
Melihat detail spesifik dari satu coin object, termasuk balance-nya.

### Command:
```bash
# Format biasa
sui client object <COIN_OBJECT_ID>

# Format JSON
sui client object <COIN_OBJECT_ID> --json
```

### Contoh:
```bash
sui client object 0x8533669638e706fefb87e3e3f6288184f6544de69b9128663ce8b7e512cc6a1b --json
```

### Expected Output:
```json
{
  "objectId": "0x8533669638...",
  "type": "0x2::coin::Coin<...::coin_module::COIN_MODULE>",
  "content": {
    "fields": {
      "balance": "1000000",
      "id": { "id": "0x8533669638..." }
    }
  }
}
```

**balance: "1000000"** = 1 MORA (karena decimals = 6)

---

## 6.5 Burn Coins

### Apa itu Burn?
Burn adalah proses **menghancurkan coin secara permanen**. Ini akan:
- Mengurangi total supply
- Coin tidak bisa dikembalikan!

### Command:
```bash
sui client call \
  --package <PACKAGE_ID> \
  --module coin_module \
  --function burn \
  --args <TREASURY_CAP_ID> <COIN_OBJECT_ID> \
  --gas-budget 10000000
```

### Contoh - Burn 1 coin:
```bash
sui client call \
  --package 0x694fe8fde7ed87a72b717fcc80723741848dda0207619ae7846a26d9b8a4136c \
  --module coin_module \
  --function burn \
  --args 0xaf93490925a07967e2b7ffebb3fa5cbfc6928db0c4ac8f318d2b01bb5a5b319c 0x8533669638e706fefb87e3e3f6288184f6544de69b9128663ce8b7e512cc6a1b \
  --gas-budget 10000000
```

### ⚠️ PERINGATAN:
- Burning bersifat **PERMANEN**
- Coin yang di-burn **TIDAK BISA** dikembalikan
- Pastikan burn coin yang benar!

---

## 6.6 Split Coins

### Apa itu Split?
Split adalah proses **memecah satu coin menjadi dua coin baru**.

Contoh: Coin 3 MORA → Split 1.5 MORA → Hasil:
- Coin original: 1.5 MORA (sisa)
- Coin baru: 1.5 MORA (hasil split)

### Command:
```bash
sui client split-coin \
  --coin-id <COIN_OBJECT_ID> \
  --amounts <AMOUNT_TO_SPLIT> \
  --gas-budget 10000000
```

### Penjelasan Parameter:
| Parameter | Fungsi |
|-----------|--------|
| `--coin-id` | ID coin yang akan dipecah |
| `--amounts` | Jumlah yang akan dipisahkan (dalam smallest unit) |

### Contoh - Split 1.5 MORA dari coin 3 MORA:
```bash
sui client split-coin \
  --coin-id 0xe7af91c0eef521ca27d96956e677912fd664c89a5a66a0da548bd3ea44b3c72a \
  --amounts 1500000 \
  --gas-budget 10000000
```

### Hasil:
- **Original coin** (0xe7af...): 1.5 MORA (3 - 1.5)
- **New coin** (baru): 1.5 MORA

### 💡 Multiple Split:
Anda bisa split menjadi beberapa coin sekaligus:
```bash
sui client split-coin \
  --coin-id <COIN_ID> \
  --amounts 1000000 500000 250000
```
Ini akan menghasilkan 3 coin baru dengan jumlah masing-masing.

---

## 6.7 Merge Coins

### Apa itu Merge?
Merge adalah proses **menggabungkan dua coin menjadi satu**.

Contoh: Coin 1 MORA + Coin 2 MORA → Merge → Coin 3 MORA

### Command:
```bash
sui client merge-coin \
  --primary-coin <COIN_UTAMA_ID> \
  --coin-to-merge <COIN_YANG_DIGABUNG_ID> \
  --gas-budget 10000000
```

### Penjelasan Parameter:
| Parameter | Fungsi |
|-----------|--------|
| `--primary-coin` | Coin utama yang akan menerima balance |
| `--coin-to-merge` | Coin yang akan digabungkan (akan dihapus) |

### Contoh:
```bash
sui client merge-coin \
  --primary-coin 0x8533669638e706fefb87e3e3f6288184f6544de69b9128663ce8b7e512cc6a1b \
  --coin-to-merge 0x8b50440dd56baf21cc85c622f5d8b3d52558a7410c097465433d4f096ad8c3af \
  --gas-budget 10000000
```

### Hasil:
- **Primary coin**: Balance bertambah (1 + 2 = 3 MORA)
- **Coin to merge**: Dihapus/tidak ada lagi

### ⚠️ Catatan:
- Kedua coin harus **tipe yang sama**
- Coin yang di-merge akan **dihapus**

---

## 6.8 Transfer Coins

### Apa itu Transfer?
Transfer adalah proses **mengirim coin ke wallet address lain**.

### Command:
```bash
sui client transfer \
  --object-id <COIN_OBJECT_ID> \
  --to <RECIPIENT_ADDRESS> \
  --gas-budget 10000000
```

### Penjelasan Parameter:
| Parameter | Fungsi |
|-----------|--------|
| `--object-id` | ID coin yang akan dikirim |
| `--to` | Address penerima |

### Contoh:
```bash
sui client transfer \
  --object-id 0x8533669638e706fefb87e3e3f6288184f6544de69b9128663ce8b7e512cc6a1b \
  --to 0x1234567890abcdef... \
  --gas-budget 10000000
```

### ⚠️ Catatan:
- Transfer mengirim **seluruh coin object**
- Jika ingin mengirim sebagian, **split dulu** kemudian transfer

### Alternatif - Pay (Transfer dengan Amount):
```bash
sui client pay \
  --input-coins <COIN_ID> \
  --recipients <ADDRESS> \
  --amounts <AMOUNT> \
  --gas-budget 10000000
```

---

## 📋 Command Summary

| Aksi | Command | Fungsi |
|------|---------|--------|
| **View Metadata** | `sui client object <ID>` | Lihat info coin |
| **Mint** | `sui client call --function mint` | Buat coin baru |
| **Balance** | `sui client balance` | Lihat total saldo |
| **Objects** | `sui client objects` | Lihat semua object |
| **Burn** | `sui client call --function burn` | Hancurkan coin |
| **Split** | `sui client split-coin` | Pecah coin |
| **Merge** | `sui client merge-coin` | Gabung coin |
| **Transfer** | `sui client transfer` | Kirim coin |

---

## 🔗 Lihat di Explorer

Untuk melihat transaksi dan object di blockchain:

1. Buka https://suiscan.xyz/testnet
2. Paste Object ID atau Transaction Digest
3. Lihat detail lengkap termasuk history

---

## 💡 Tips & Best Practices

1. **Selalu simpan Object IDs** - Catat setiap Object ID yang dibuat
2. **Test dengan jumlah kecil** - Mulai dengan 1 coin sebelum jumlah besar
3. **Perhatikan decimals** - 1 MORA = 1,000,000 (6 decimals)
4. **Hati-hati burn** - Tidak bisa di-undo!
5. **Split sebelum transfer** - Jika hanya ingin kirim sebagian

---

**🎉 Selamat! Anda sudah memahami semua operasi coin di Sui!**
