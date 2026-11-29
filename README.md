# Giona Digital web sitesi

Dijital pazarlama ve nöropazarlama ajansı Giona Digital'in statik web sitesi. Derleme adımı yoktur; dosyalar olduğu gibi yayınlanır.

## Sayfalar

| Dosya | İçerik |
|---|---|
| `index.html` | Ana sayfa (/): özetler, dikkat laboratuvarı, SSS |
| `hizmetler.html` | /hizmetler: tüm hizmetler ve yöntem |
| `norolab.html` | /norolab: laboratuvar ve cihazlar |
| `iletisim.html` | /iletisim: teklif formu |
| `noropazarlama.html` | Nöropazarlama rehberi (kaynaklı) |
| `arastirmaya-katil.html` | Katılımcı paneli kayıt sayfası |
| `kvkk.html` | KVKK aydınlatma metni |
| `acik-riza.html` | Araştırma katılımcıları için açık rıza metni |
| `cerez-politikasi.html` | Çerez politikası |
| `assets/site.css`, `assets/pages.css` | Ortak stiller |
| `assets/site.js` | Tema, menü, çerez onayı, formlar |

## Yayından önce / sonra doldurulacak ayarlar

- **Formlar:** `index.html` ve `arastirmaya-katil.html` içindeki formların `data-endpoint=""` özelliğine form servisinin adresini yazın (ör. Formspree). Boşken form gönderim yapmaz, ziyaretçiye e-posta adresini gösterir.
- **Google Analytics 4:** `assets/site.js` içinde `GA4_ID = "G-P47Y4NZ336"` tanımlı; yalnızca analitik çerez onayıyla yüklenir.
- **Google Tag Manager:** `assets/site.js` içinde `GTM_ID = "GTM-N33Z6B3T"` tanımlı; ziyaretçi analitik ya da pazarlama çerezlerine onay verirse yüklenir (Google İzin Modu v2). GA4 zaten doğrudan bağlı olduğu için GTM içine ayrıca GA4 yapılandırma etiketi eklemeyin, ziyaretler iki kez sayılır.
- **Alan adı:** `robots.txt` ve `sitemap.xml` `https://gionadigital.com` için hazırlandı.

## Yerelde önizleme

Herhangi bir statik sunucu yeterlidir, örneğin:

```
npx serve .
```

## Yasal not

KVKK, açık rıza ve çerez metinleri genel bir taslaktır. Yayından önce şirket unvanı ve açık adres eklenmeli, metinler bir hukukçu tarafından kontrol edilmelidir.
