# Project Spec — MG NYI ZAW One-Page Website

> Local static webpage project။ Host မလုပ်ရသေးပါ။  
> ကြည့်ရန်: root ရှိ `start-local.bat` (README.md ကြည့်ပါ)။

---

## 1. လုပ်ငန်းအကြောင်း

| အချက် | အကြောင်းအရာ |
| --- | --- |
| **လုပ်ငန်းအမည်** | **MG NYI ZAW** (မောင်ညီဇော် နှင့် တွဲဖက်) |
| **အမျိုးအစား** | Personal Shopping Assistant / App Concierge (Lazada / Shopee) |
| **ပို့ဆောင်နယ်မြေ** | မော်လမြိုင်မြို့တွင်း အိမ်အရောက် |
| **Brand asset** | `images/logo.webp` |

### Public content တွင် မသုံးရ

- **ထိုင်းနိုင်ငံ**, **ဘန်ကောက်**
- Public တွင် **၂၀% ဝန်ဆောင်ခ**, **ကားခ** အသေးစိတ်
- Fake reviews / fake stats
- ပစ္စည်းတိုင်း ၅၀% / ၁၀ ရက် သေချာပေါက် အလွန်အကျွံအာမခံ

### Tone

Transparent၊ Polite & Friendly၊ Helpful & Trustworthy — “မိတ်ဆွေတို့”, “မောင်ညီဇော်”, “...ခင်ဗျာ”

---

## 2. ရည်ရွယ်ချက်

ဝန်ဆောင်မှု နားလည်စေရန် + ဆက်သွယ်ရန် (ဖုန်း / Facebook / TikTok)

---

## 3. ကြည့်မယ့်သူ

- မော်လမြိုင် / ပြည်တွင်း ဈေးသက်သာစွာ ဝယ်လိုသူများ
- ရှာမရသော ပစ္စည်း ဝယ်လိုသူများ
- လက်လီ / online shop များ
- ယုံကြည်ရသော ဝန်ဆောင်မှု ရှာသူများ

---

## 4. Sections

Hero → Menu → About → Trust → Social Proof → Core Values → Contact → Footer

| Section | မှတ်ချက် |
| --- | --- |
| Hero | Logo + brand + headline (ဖုန်းခေါ်ရန် CTA မပါ) |
| Menu | ဈေးဝယ်လမ်းညွှန် အဆင့် ၃ + ပုံ |
| About | ကျွန်တော် အကြောင်း + delivery ပုံ |
| Trust | Zero-Risk စသည့် အချက်များ + app ပုံ |
| Social Proof | ယုံကြည်မှု သက်သေ + လက်ဆွဲပုံ |
| Core Values | စာဘေး icon တစ်ခုစီ + motion |
| Contact | ဖုန်း / Facebook / TikTok |
| Footer | Logo + contact အကျဉ်း |

အသေးစိတ်: [`section_trust_core.md`](section_trust_core.md)

### Contact

| နည်းလမ်း | တန်ဖိုး |
| --- | --- |
| ဖုန်း | `09662623350` |
| Facebook | https://www.facebook.com/share/1CTmY4RaYE/ |
| TikTok | https://www.tiktok.com/@youhavemgnyizaw |

---

## 5. Tech stack

- HTML + CSS + JS အနည်းငယ်
- Framework / build / package.json မရှိ
- Google Fonts: Noto Sans Myanmar 400 + 700
- ပုံများ: WebP (`images/`)
- Local preview: `start-local.bat`

---

## 6. Design

- Logo palette: orange / pink / black
- Mobile-first၊ motion အနည်းငယ်
- Fake review / awards / stats မထည့်

---

## 7. ဖိုင်ဖွဲ့ပုံ

```text
/
  index.html
  start-local.bat / start-local.ps1
  README.md
  css/styles.css
  js/main.js
  images/*.webp
  assets/          (မူရင်း backup)
  docs/            (ဤ spec)
  hosting/         (နောက်မှ host)
```

---

## 8. Acceptance (local)

- [ ] `start-local.bat` ဖြင့် PC တွင် ဖွင့်ရသည်
- [ ] ဖုန်း (Wi‑Fi တူ) တွင် Phone URL ဖြင့် ဖွင့်ရသည်
- [ ] ပုံ / icon / mobile menu အလုပ်လုပ်သည်
- [ ] Base64 HTML ထဲ မပါ
- [ ] React / Next / package.json မပါ
