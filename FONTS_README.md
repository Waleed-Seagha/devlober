# 🎨 Custom Fonts Setup Guide

## الخطوط المستخدمة في المشروع

### 1. Baskerville Old Face
- **النوع**: Serif Font
- **الاستخدام**: للنصوص الإنجليزية والعناوين
- **الخصائص**: خط كلاسيكي أنيق يناسب المشاريع المعمارية

### 2. Myriad Arabic
- **النوع**: Sans-serif Font
- **الاستخدام**: للنصوص العربية والمحتوى
- **الخصائص**: خط عربي حديث وواضح للقراءة

## 📁 هيكل الملفات المطلوبة

```
public/
└── fonts/
    ├── BaskervilleOldFace.ttf
    ├── BaskervilleOldFace-Bold.ttf
    ├── BaskervilleOldFace-Italic.ttf
    ├── BaskervilleOldFace-BoldItalic.ttf
    ├── MyriadArabic-Regular.ttf
    ├── MyriadArabic-Bold.ttf
    ├── MyriadArabic-Light.ttf
    └── MyriadArabic-Medium.ttf
```

## 🚀 خطوات التثبيت

### الخطوة 1: تحميل الخطوط
قم بتحميل ملفات الخطوط المطلوبة ووضعها في مجلد `public/fonts/`

### الخطوة 2: التأكد من الملفات
تأكد من وجود جميع ملفات الخطوط في المجلد الصحيح

### الخطوة 3: تشغيل المشروع
```bash
pnpm install
pnpm run dev
```

## 🎯 كيفية الاستخدام

### Classes الجاهزة
```css
.font-baskerville    /* لخط Baskerville Old Face */
.font-myriad         /* لخط Myriad Arabic */
```

### Classes التصنيفية
```css
.text-display        /* للعناوين الرئيسية */
.text-heading        /* للعناوين الفرعية */
.text-subheading     /* للعناوين الصغيرة */
.text-body           /* للنصوص الأساسية */
.text-caption        /* للنصوص التوضيحية */
```

### التطبيق التلقائي
- **النصوص الإنجليزية**: تستخدم Baskerville Old Face تلقائياً
- **النصوص العربية**: تستخدم Myriad Arabic تلقائياً
- **العناوين**: تستخدم Baskerville Old Face
- **المحتوى**: يستخدم Myriad Arabic

## 🔧 التخصيص

### إضافة خطوط جديدة
```css
@font-face {
  font-family: 'اسم الخط';
  src: url('/fonts/اسم-الملف.ttf') format('truetype');
  font-weight: 400;
  font-style: normal;
  font-display: swap;
}
```

### تغيير الخط الافتراضي
```css
:root {
  --font-primary: 'اسم الخط الجديد';
}
```

## 📱 الاستجابة
الخطوط مصممة لتكون متجاوبة مع جميع أحجام الشاشات:
- **Desktop**: أحجام كبيرة وواضحة
- **Tablet**: أحجام متوسطة
- **Mobile**: أحجام صغيرة مع الحفاظ على الوضوح

## 🖨️ الطباعة
تم تحسين الخطوط للطباعة مع:
- `font-display: block` للطباعة
- أحجام مناسبة للورق
- مسافات سطرية محسنة

## ⚠️ ملاحظات مهمة

1. **حقوق الملكية**: تأكد من امتلاكك لتراخيص الخطوط
2. **الأداء**: استخدم `font-display: swap` لتحسين الأداء
3. **النسخ الاحتياطية**: احتفظ بنسخ من الخطوط الأصلية
4. **التوافق**: اختبر الخطوط على مختلف المتصفحات

## 🆘 حل المشاكل

### الخط لا يظهر
- تأكد من صحة مسار الملف
- تحقق من اسم الخط في CSS
- افحص وحدة تحكم المتصفح للأخطاء

### الخط بطيء في التحميل
- استخدم `font-display: swap`
- اختصر أحجام الملفات
- استخدم CDN للخطوط

### مشاكل في العرض
- تأكد من دعم المتصفح للخط
- اختبر على أجهزة مختلفة
- تحقق من إعدادات CSS

## 📞 الدعم
للمساعدة في إعداد الخطوط، راجع:
- ملف `src/lib/fonts.css`
- ملف `src/index.css`
- ملف `tailwind.config.ts`
