# ليلة الأمنيات ✦

موقع هدية **فرونت-إند فقط**: شجرة مرسومة، عدّاد للسنة الجديدة، ضرف بكلمة سر، ورسالة بتتكتب قدامها كلمة كلمة.

**الرابط:** https://mostafa7amedfront.github.io/

## التشغيل
افتح `index.html` مباشرة في المتصفح. أو:

```bash
python -m http.server 8000
```

ثم `http://localhost:8000`.

## النشر
الموقع منشور على GitHub Pages مجاناً على رابطين:
- `https://mostafa7amedfront.github.io/` (الرابط الأساسي — من مستودع `Mostafa7amedFront.github.io`)
- `https://mostafa7amedfront.github.io/faten-newyear/` (نسخة احتياطية — من مستودع `faten-newyear`)

أي تعديل: `git add -A && git commit -m "..." && git push origin main && git push root main` والموقع بيتحدث لوحده خلال دقيقة تقريباً.

## التخصيص
من أول `script.js` داخل `CONFIG`:

```js
herName: "فاتن",            // اسمها
fromName: "صاحبك",          // توقيعك
acceptedAnswers: ["2027", "2026"],
hint: "رقم السنة اللي جاية.. أربع أرقام ✦",
wrongMessage: "مش دي.. جرّبي تاني",
fireworkDuration: 3800
```

كلمة السر الافتراضية هي السنة الجاية (مثلاً `2027`)، والتلميح بيظهر بعد 3 محاولات.
لو عايز كلمة سر خاصة بينكم، حطها في `acceptedAnswers`.

نص الرسالة في `index.html` داخل `.letter-sheet` (كل فقرة عليها كلاس `reveal`)، والنص الرئيسي داخل `.hero-copy`.
السنة بتتحدث تلقائياً من تاريخ الجهاز.

## قرارات التصميم
النسخة دي اتعملت بعد مراجعة مبادئ من [ui-skills](https://www.ui-skills.com/) (UI Research / Frontend Design / Better UI / Playbook). المهم منها هنا:

- هوية واضحة: ليل أخضر غامق، ورق كريمي، ولمسة نحاس واحدة. الشجرة SVG مرسومة بالكامل بدون صور.
- خطوط محلية بالكامل جوه `fonts/` (SIL OFL) فمفيش اعتماد على خطوط الجهاز أو CDN: `Amiri` للعناوين، `Aref Ruqaa` لاسم «فاتن»، و`IBM Plex Sans Arabic` للنص والأرقام.
- الرسالة بتتكتب كلمة كلمة بتأخير 24ms، مع خط بيمتد تحت التوقيع. التقسيم بالكلمات مش بالحروف عشان تشكيل العربي يفضل سليم.
- الأرقام `tabular-nums`، أهداف اللمس 44px، `:focus-visible` واضح، labels ظاهرة، و`prefers-reduced-motion` بيوقف الأنيميشن ويظهر الرسالة كاملة.

التفاصيل في `DESIGN.md`.
