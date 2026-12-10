# AI Tools (PWA)

دليل أدوات وسكيلات وبرومبتات AI مقسم حسب مجال الشغل، بالعربي والإنجليزي، وبيتثبت على الموبايل.

الموقع: https://a7med3lim.github.io/AiPWA-tools-Skills-mcps/

## التشغيل محليًا
```bash
npm install
npm run dev
```

## النشر
أي `push` على `main` بيبني الموقع وينشره تلقائيًا عن طريق GitHub Actions.
في Settings ← Pages لازم يكون Source = **GitHub Actions**.

## التحديث اليومي
الـworkflow بيشتغل كل يوم الساعة 03:15 UTC، وبيحدّث `data.json` و `public/data.json` من مصادر مجانية (GitHub وHugging Face وGoogle News). مفيش أي مفاتيح API ولا خدمات مدفوعة.

## الملفات
- `src/`: كود التطبيق (React + Ionic)
- `public/`: البيانات والأيقونات والـmanifest والـservice worker
- `scripts/`: سكريبت التحديث اليومي ومصادره
- `data.json`: نسخة البيانات اللي السكريبت بيقرأ منها
