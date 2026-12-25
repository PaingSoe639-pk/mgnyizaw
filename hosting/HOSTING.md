# Hosting (နောက်မှ သုံးရန်)

ယခုအချိန်တွင် project ကို **local webpage** အဖြစ်သာ ထားရှိသည်။  
Host လုပ်ချင်မှ အောက်ပါအတိုင်း သုံးပါ။

## Deploy ဖိုင်များ

Project root မှ —

- `index.html`
- `css/`
- `js/`
- `images/`

နှင့် ဤ `hosting/` ဖိုလ်ဒါမှ —

- `_headers` → Netlify / Cloudflare Pages root သို့ ကူးထည့်
- `.htaccess` → Apache / cPanel `public_html` သို့ ကူးထည့်

## မှတ်ချက်

Local ကြည့်ရန် root ရှိ `start-local.bat` ကို သုံးပါ (README.md ကြည့်ရန်)။
