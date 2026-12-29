MQR AI ASSISTANT - Starter PWA
================================

یہ ایک ابتدائی installable web app ہے۔ اس میں:
- موبائل کے لیے responsive design
- Home, Chat, English, Translator, Jobs, Tools, Tasks, Profile
- 10 روزمرہ English جملے
- Browser text-to-speech
- جہاں browser support کرے وہاں voice input
- مقامی طور پر محفوظ ہونے والی task list
- PWA manifest اور service worker

اہم حدود:
- Chat ابھی demo/rule-based ہے، مکمل AI نہیں۔
- Translator میں صرف چند built-in phrases ہیں۔
- Live AI کے لیے محفوظ backend اور AI provider/API درکار ہے۔
- API key کو index.html یا app.js میں ہرگز نہ رکھیں۔
- Job section live vacancies نہیں دکھاتا؛ ہر job اور visa کو official sources سے verify کریں۔
- PWA install/service worker کے لیے HTTPS hosting ضروری ہے (مثلاً GitHub Pages)۔

استعمال:
1. ZIP extract کریں۔
2. تمام فائلیں ایک GitHub repository میں upload کریں۔
3. Repository Settings > Pages میں Deploy from branch منتخب کریں۔
4. Branch main اور folder /(root) منتخب کرکے Save کریں۔
5. Pages کا HTTPS URL کھولیں۔
6. Chrome menu > Install app یا Add to Home screen منتخب کریں۔

Local testing کے لیے صرف file:// کھولنے سے PWA install/service worker لازمی طور پر کام نہیں کریں گے؛ HTTPS hosting استعمال کریں۔
