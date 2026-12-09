# AiPWA-tools-Skills-mcps
Helps Ai environment 
# كل الـSkills (PWA)

تطبيق ويب بيتثبت على الموبايل، بالعربي RTL. 77 سكيل في 9 أقسام. ملفات ثابتة بس، من غير build.

## النشر على GitHub Pages
1. ارفع كل محتويات الفولدر ده في جذر الريبو (مش جوه فولدر). لازم `index.html` و `.nojekyll` يبقوا في الجذر.
2. Settings > Pages > Source: Deploy from a branch > Branch: main > Folder: / (root) > Save.
3. بعد دقيقة أو اتنين افتح: https://a7med3lim.github.io/AiPWA-tools-Skills-mcps/

## التحديث اليومي
كل المحتوى في `data.json`. للتحديث: ضيف عنصر في `skills` (نفس شكل الباقي، مع `"added": "YYYY-MM-DD"`)، وغيّر `meta.lastUpdated` و `meta.lastUpdatedAr`. تبويب «جديد» بيعرض أي سكيل `added` بتاعه في آخر 7 أيام من `lastUpdated`. التطبيق بيجيب `data.json` من النت الأول (network-first)، فالتحديث بيظهر من غير ما تغيّر حاجة تانية.
لو غيرت `app.js` أو `style.css` أو `index.html`، غيّر رقم `CACHE` في `sw.js` (مثلا skills-shell-v2).

## الملفات
index.html, app.js, style.css, data.json, manifest.webmanifest, sw.js, icons/, .nojekyll
