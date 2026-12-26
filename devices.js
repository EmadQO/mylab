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
    icon: '<rect x="8" y="14" width="40" height="34" rx="10"/><circle cx="28" cy="31" r="9"/><path d="M52 24v20M40 8h12"/><path d="M14 54h28"/>' },
  { id: "gel",         fa: "الکتروفورز ژل", en: "Gel Electrophoresis", tags: "الکتروفورز ژل آگارز DNA باند نردبان ولتاژ جداسازی gel electrophoresis agarose ladder",   path: "gel.html",  color: "#4a6fd6",
    icon: '<rect x="8" y="10" width="48" height="44" rx="6"/><path d="M16 18h8M28 18h8M40 18h8"/><path d="M18 30h6M30 36h6M42 44h6M18 44h6"/>' },
  { id: "microscope",  fa: "میکروسکوپ", en: "Microscope", tags: "میکروسکوپ لام عدسی فوکوس سلول بزرگ‌نمایی شمارش microscope focus objective cell",   path: "microscope.html",  color: "#8a4fc7",
    icon: '<rect x="24" y="6" width="12" height="22" rx="3" transform="rotate(25 30 17)"/><path d="M18 52h28M32 52V36"/><path d="M20 30a14 14 0 0 0 20 8"/><path d="M14 58h36"/>' },
  { id: "spectrophotometer", fa: "اسپکتروفتومتر", en: "Spectrophotometer", tags: "اسپکتروفتومتر نانودراپ جذب طول‌موج کوت بیر لامبرت غلظت spectrophotometer nanodrop absorbance cuvette", path: "spectrophotometer.html", color: "#1aa7c0",
    icon: '<rect x="8" y="22" width="48" height="26" rx="5"/><path d="M8 35h18M26 28l10 7-10 7z"/><path d="M36 35h20"/>' },
  { id: "micropipette", fa: "میکروپیپت", en: "Micropipette", tags: "میکروپیپت پیپت نوک حجم میکرولیتر micropipette pipette tip plunger", path: "micropipette.html", color: "#8a9a24",
    icon: '<rect x="26" y="6" width="12" height="14" rx="3"/><rect x="22" y="20" width="20" height="22" rx="6"/><path d="M28 42l2 16h4l2-16"/>' }
];
