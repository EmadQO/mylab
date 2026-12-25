/* برای افزودن دستگاه جدید: فایل صفحه را کنار index.html بگذار و یک خط به این فهرست اضافه کن */
window.DEVICES = [
  { id: "bioreactor",  fa: "بیوراکتور",  en: "Bioreactor",  tags: "تخمیر کشت سلول محیط کشت هم‌زن فرمانتور fermenter",      path: "bioreactor.html", color: "#e8805a",
    icon: '<path d="M22 8h20M26 8v14L14 48a6 6 0 0 0 5.4 8.6h25.2A6 6 0 0 0 50 48L38 22V8"/><path d="M19 40h26" /><circle cx="28" cy="46" r="2"/><circle cx="37" cy="44" r="1.6"/><circle cx="33" cy="33" r="1.6"/>' },
  { id: "centrifuge",  fa: "سانتریفیوژ", en: "Centrifuge",  tags: "جداسازی رسوب پلاسما سرم خون چرخش روتور ×g",           path: "centrifuge.html", color: "#1c6fd1",
    icon: '<ellipse cx="32" cy="24" rx="22" ry="8"/><path d="M10 24v20c0 5 10 9 22 9s22-4 22-9V24"/><circle cx="32" cy="24" r="3"/><path d="M20 26l-2 6M44 26l2 6M32 30v8"/>' },
  { id: "incubator",   fa: "انکوباتور",  en: "Incubator",   tags: "گرمخانه کشت سلول باکتری دما CO2 رطوبت",                  path: "incubator.html",  color: "#7c5cd6",
    icon: '<rect x="12" y="8" width="40" height="48" rx="6"/><rect x="18" y="14" width="22" height="36" rx="3"/><path d="M18 26h22M18 38h22"/><path d="M46 16v8M46 30v10"/>' },
  { id: "biosafety",   fa: "کابین ایمنی زیستی", en: "Biosafety Cabinet", tags: "هود کابین استریل BSC laminar HEPA هپا آلودگی کشت سلول جریان لایه‌ای کلاس II پنجره",   path: "biosafety.html",  color: "#2f9e6e",
    icon: '<rect x="10" y="8" width="44" height="14" rx="4"/><rect x="14" y="22" width="36" height="26" rx="2"/><path d="M14 36h36"/><path d="M12 53h40M18 58h28"/><path d="M22 15h10"/>' },
  { id: "pcr",         fa: "ترموسایکلر (PCR)", en: "Thermocycler", tags: "پی‌سی‌آر PCR تکثیر DNA پرایمر Taq ژنتیک ژن واکنش زنجیره‌ای پلیمراز دما سیکل qPCR",   path: "pcr.html",  color: "#d6457a",
    icon: '<rect x="8" y="16" width="48" height="12" rx="4"/><rect x="12" y="28" width="40" height="22" rx="3"/><path d="M20 34v10M28 34v10M36 34v10M44 34v10"/><path d="M16 56h32"/>' },
  { id: "autoclave",   fa: "اتوکلاو", en: "Autoclave", tags: "استریل بخار فشار ضدعفونی ۱۲۱ درجه اسپور میکروب psi steam sterilization",   path: "autoclave.html",  color: "#d9981a",
    icon: '<rect x="8" y="14" width="40" height="34" rx="10"/><circle cx="28" cy="31" r="9"/><path d="M52 24v20M40 8h12"/><path d="M14 54h28"/>' }
];
