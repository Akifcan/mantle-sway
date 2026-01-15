# Citrea Network Deployment Guide

Bu rehber, BuyItem kontratını Citrea ağında deploy etmek için gerekli adımları içerir.

## 🚀 Hızlı Başlangıç

### 1. Gerekli Kurulumlar
```bash
# Dependencies yükle
npm install

# Kontratı compile et
npm run compile
```

### 2. Environment Variables Ayarla
`.env` dosyası oluştur ve aşağıdaki değişkenleri ekle:

```env
# Citrea Network Configuration
PRIVATE_KEY=your_private_key_here
ETHERS_RPC_PROVIDER=https://rpc.citrea.tech

# Citrea Testnet
CITREA_TESTNET_RPC=https://rpc.citrea.tech
CITREA_TESTNET_CHAIN_ID=12345
```

### 3. Citrea Network'e Deploy Et
```bash
# Devnet'e deploy (geliştirme)
npm run deploy:citrea:devnet

# Testnet'e deploy (test)
npm run deploy:citrea:testnet
```

## 📋 Deployment Parametreleri

### BuyItem Contract Constructor:
- **maxParticipantCount**: 10 (maksimum katılımcı sayısı)
- **price**: 0.05 ETH (kampanya fiyatı)
- **title**: "Sway Campaign - iPhone 15 Pro"
- **description**: "Bulk purchase campaign for iPhone 15 Pro with Web3 technology"

## 🔧 Network Konfigürasyonu

### Citrea Devnet
- **RPC URL**: https://rpc.citrea.tech
- **Chain ID**: 62298
- **Explorer**: https://explorer.citrea.tech
- **Amaç**: Geliştirme ve test

### Citrea Testnet
- **RPC URL**: https://rpc.citrea.tech
- **Chain ID**: 5115
- **Explorer**: https://explorer.citrea.tech
- **Amaç**: Test ve doğrulama

## 📊 Contract Functions

### Temel Fonksiyonlar:
- `purchase()`: Kampanyaya katıl
- `submitOffer()`: Teklif gönder
- `finalize()`: Kampanyayı sonlandır
- `withdraw()`: Para çek
- `getParticipantInfo()`: Katılımcı bilgilerini al

### View Functions:
- `getOffers()`: Tüm teklifleri getir
- `getOffersCount()`: Teklif sayısını getir
- `isParticipant(address)`: Katılımcı kontrolü
- `getBalance()`: Kontrat bakiyesi

## 🧪 Test Etme

```bash
# Testleri çalıştır
npm test

# Belirli bir test dosyasını çalıştır
npx hardhat test test/Counter.ts
```

## 🔍 Contract Verification

Deploy sonrası kontratı verify etmek için:

```bash
# Hardhat verify plugin kullan
npx hardhat verify --network citreaTestnet <CONTRACT_ADDRESS> <CONSTRUCTOR_ARGS>
```

## 📝 Deployment Sonrası

Deploy işlemi tamamlandıktan sonra:

1. **Contract Address**'i kaydet
2. **Frontend**'de yeni contract address'i güncelle
3. **Citrea Explorer**'da kontratı kontrol et
4. **Test işlemleri** yap

## 🚨 Önemli Notlar

- Citrea ağında gas fee'ler düşük olacak
- Testnet'te gerçek para kullanılmaz
- Mainnet'e geçmeden önce testnet'te test yap
- Private key'inizi güvenli tutun

## 📞 Destek

Sorunlar için:
- Citrea Documentation: https://docs.citrea.tech
- Hardhat Documentation: https://hardhat.org/docs
- GitHub Issues: Proje repository'sinde issue aç
