# دليل الرفع على Vercel

## الطريقة 1: الرفع المباشر من GitHub (موصى به)

### الخطوة 1: رفع المشروع على GitHub
```bash
# تهيئة Git
git init

# إضافة جميع الملفات
git add .

# إنشاء commit
git commit -m "Initial commit - Carousel Studio Pro"

# إنشاء الفرع الرئيسي
git branch -M main

# إضافة remote (استبدل YOUR_USERNAME و YOUR_REPO بمعلوماتك)
git remote add origin https://github.com/YOUR_USERNAME/YOUR_REPO.git

# الرفع على GitHub
git push -u origin main
```

### الخطوة 2: الربط مع Vercel
1. اذهب إلى [vercel.com](https://vercel.com)
2. سجل الدخول باستخدام حساب GitHub
3. انقر على **"New Project"**
4. اختر **"Import Git Repository"**
5. ابحث عن المستودع الخاص بك وانقر على **"Import"**
6. في صفحة الإعدادات:
   - **Framework Preset**: Vite
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`

### الخطوة 3: إضافة متغيرات البيئة
1. انقر على **"Environment Variables"**
2. أضف المتغير التالي:
   - **Name**: `GEMINI_API_KEY`
   - **Value**: (مفتاح API الخاص بك من Google AI Studio)
3. انقر **"Save"**

### الخطوة 4: النشر
انقر على **"Deploy"** وانتظر حتى تكتمل العملية.

---

## الطريقة 2: استخدام Vercel CLI

### التثبيت
```bash
npm install -g vercel
```

### تسجيل الدخول
```bash
vercel login
```

### النشر الأولي
```bash
# في مجلد المشروع
vercel
```

اتبع التعليمات:
1. Set up and deploy? **Y**
2. Which scope? (اختر حسابك)
3. Link to existing project? **N**
4. Project name? (اكتب اسم المشروع)
5. Directory? `./`
6. Override settings? **N**

### إضافة متغير البيئة
```bash
vercel env add GEMINI_API_KEY production
```
أدخل قيمة مفتاح API عندما يُطلب منك.

### النشر النهائي
```bash
vercel --prod
```

---

## الطريقة 3: Vercel Dashboard (بدون Git)

1. اذهب إلى [vercel.com/new](https://vercel.com/new)
2. انقر على **"Add New Project"**
3. اختر **"Deploy from GitHub"** أو **"Import Third Party Git"**
4. اتبع نفس الخطوات في الطريقة 1

---

## التحقق من نجاح النشر

بعد اكتمال النشر:
- ستحصل على رابط مباشر لمشروعك: `https://your-project.vercel.app`
- يمكنك مشاركة هذا الرابط مع أي شخص
- أي تحديث على GitHub سيتم نشره تلقائياً

---

## استكشاف الأخطاء

### ❌ خطأ في البناء
```
Error: Build failed with errors
```
**الحل**: تأكد من تشغيل `npm run build` محلياً بنجاح قبل الرفع.

### ❌ خطأ في متغير البيئة
```
API key is not defined
```
**الحل**: تأكد من إضافة `GEMINI_API_KEY` في Vercel Environment Variables.

### ❌ الصفحة البيضاء
**الحل**: أضف هذا إلى `vercel.json`:
```json
{
  "rewrites": [
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```
(موجود بالفعل في المشروع)

---

## روابط مفيدة

- [Vercel Documentation](https://vercel.com/docs)
- [Vite Deployment Guide](https://vitejs.dev/guide/static-deploy.html)
- [Google Gemini API](https://makersuite.google.com/app/apikey)

---

## نصائح إضافية

1. **النشر التلقائي**: أي push على GitHub سيتم نشره تلقائياً
2. **Preview Deployments**: كل pull request يحصل على رابط معاينة
3. **Analytics**: فعل Vercel Analytics لتتبع الزوار
4. **Custom Domain**: أضف نطاقك الخاص من إعدادات المشروع
