# MG NYI ZAW — Webpage Project

Local static webpage (Host မလုပ်ရသေးပါ)။  
PC နှင့် Mobile နှစ်မျိုးလုံးတွင် ကြည့်ရန် ဖိုလ်ဒါတစ်ခုလုံးကို ထိန်းသိမ်းပါ။

## ဖိုင်ဖွဲ့ပုံ

```text
Mg Nyi Zaw/
├── index.html          ← စာမျက်နှာ
├── start-local.bat     ← PC/ဖုန်း ကြည့်ရန် local server
├── start-local.ps1
├── css/styles.css
├── js/main.js
├── images/             ← WebP ပုံများ
├── assets/             ← မူရင်းပုံ backup
├── docs/               ← project_spec စသည့် မှတ်တမ်း
└── hosting/            ← နောက်မှ host လုပ်ရင် သုံးမည့် ဖိုင်များ
```

## PC တွင် ကြည့်ရန်

1. `start-local.bat` ကို double-click နှိပ်ပါ  
2. Browser အလိုအလျောက် ပွင့်ပါမည် (`http://127.0.0.1:8080/`)

> `index.html` ကို တိုက်ရိုက် double-click ဖြင့်လည်း ဖွင့်နိုင်သော်လည်း  
> Mobile Menu / ပုံများ တည်ငြိမ်စေရန် **local server** သုံးရန် အကြံပြုသည်။

## Mobile တွင် ကြည့်ရန် (အကောင်းဆုံး)

1. PC နှင့် ဖုန်းကို **Wi‑Fi တူ** ချိတ်ပါ  
2. PC တွင် `start-local.bat` ဖွင့်ထားပါ  
3. Terminal / အနက်ရောင် window ထဲရှိ **Phone URL** ကို ဖုန်း browser တွင် ဖွင့်ပါ  
   - ဥပမာ: `http://192.168.1.10:8080/`

ဒါဖြင့် CSS, JS, ပုံများ အပြည့်အစုံ အလုပ်လုပ်ပြီး Host မလိုပါ။

## သတိ

- `css/`, `js/`, `images/` ကို ခွဲမရွှေ့ပါနှင့်  
- Google Font (Noto Sans Myanmar) အတွက် အင်တာနက် လိုနိုင်သည်  
- Host လုပ်ချင်မှ `hosting/` ထဲမှ လမ်းညွှန်ကို ကြည့်ပါ
