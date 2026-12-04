import fs from "node:fs";

const translations = [
  // English | Afghan Dari | Iranian Persian
  ["Built for every kind of writer", "برای هر نویسنده", "برای هر نوع نویسنده"],
  ["Everything your words need.", "هر آنچه برای نوشتن نیاز دارید.", "هر آنچه برای نوشتن نیاز دارید."],
  ["From your first thought to your final draft.", "از نخستین اندیشه تا نسخه نهایی نوشته.", "از اولین ایده تا نسخه نهایی نوشته."],
  ["Write freely", "آزادانه بنویسید", "آزادانه بنویسید"],
  ["A quiet, distraction-free space to turn your thoughts into words.", "فضایی آرام و بدون مزاحمت برای بیان اندیشه‌های شما.", "فضایی آرام و بدون حواس‌پرتی برای بیان افکار شما."],
  ["Find the right words", "واژه‌های مناسب را پیدا کنید", "کلمات مناسب را پیدا کنید"],
  ["Improve clarity, grammar, and style without losing your own voice.", "روشنی، دستور زبان و سبک نوشته خود را بهتر بسازید.", "وضوح، دستور زبان و سبک نوشته خود را بهبود دهید."],
  ["Stay organized", "منظم بمانید", "منظم بمانید"],
  ["Keep your documents, drafts, and ideas together in one workspace.", "سندها، پیش‌نویس‌ها و اندیشه‌های خود را در یک فضای کاری نگهداری کنید.", "اسناد، پیش‌نویس‌ها و ایده‌های خود را در یک فضای کاری نگه دارید."],
  ["Beyond languages", "فراتر از زبان‌ها", "فراتر از زبان‌ها"],
  ["Express yourself naturally across different languages.", "اندیشه‌های خود را به زبان‌های مختلف به‌گونه طبیعی بیان کنید.", "خودتان را به زبان‌های مختلف به شکلی طبیعی بیان کنید."],

  ["The Nevis experience", "تجربه نویس", "تجربه نویس"],
  ["Make every word count.", "هر واژه ارزش دارد.", "هر کلمه ارزش دارد."],
  ["A better draft is just a small edit away. Try a writing suggestion below.", "با یک ویرایش کوچک، نوشته بهتری داشته باشید. پیشنهاد زیر را امتحان کنید.", "با یک ویرایش کوچک، نوشته بهتری داشته باشید. پیشنهاد زیر را امتحان کنید."],
  ["Untitled document", "سند بدون عنوان", "سند بدون عنوان"],
  ["Interactive demo", "نمونه تعاملی", "نمایش تعاملی"],
  ["Your document", "سند شما", "سند شما"],
  ["A new opportunity", "یک فرصت تازه", "یک فرصت جدید"],
  ["I am writing to let you know that I am very interested in this opportunity.", "این نامه را می‌نویسم تا به شما اطلاع بدهم که به این فرصت بسیار علاقه دارم.", "این نامه را می‌نویسم تا به شما اطلاع دهم که به این فرصت بسیار علاقه‌مند هستم."],
  ["I'm excited about this opportunity.", "به این فرصت بسیار علاقه دارم.", "از این فرصت بسیار هیجان‌زده‌ام."],
  ["Thank you for considering my application. I look forward to hearing from you.", "از بررسی درخواست من تشکر می‌کنم. منتظر پاسخ شما هستم.", "از بررسی درخواست من سپاسگزارم. منتظر پاسخ شما هستم."],
  ["Writing assistant", "دستیار نوشتن", "دستیار نگارش"],
  ["Suggestion applied", "پیشنهاد اعمال شد", "پیشنهاد اعمال شد"],
  ["Clarity suggestion", "پیشنهاد برای بیان روشن‌تر", "پیشنهاد برای افزایش وضوح"],
  ["Make this sentence more concise while keeping its original meaning.", "این جمله را کوتاه‌تر بسازید، بدون تغییر معنای اصلی آن.", "این جمله را بدون تغییر معنای اصلی، کوتاه‌تر کنید."],
  ["Undo changes", "برگرداندن تغییرات", "لغو تغییرات"],
  ["Apply suggestion", "اعمال پیشنهاد", "اعمال پیشنهاد"],
  ["This demo uses a prepared example.", "این نمایش از یک نمونه آماده استفاده می‌کند.", "این نمایش از یک نمونه آماده استفاده می‌کند."],
  ["Your ideas. Your voice. A little more clarity.", "اندیشه‌های شما، صدای شما، با بیان روشن‌تر.", "ایده‌های شما، صدای شما، با وضوح بیشتر."],

  ["Made for your everyday", "برای زندگی روزمره شما", "برای زندگی روزمره شما"],
  ["Whatever you write,", "هر آنچه می‌نویسید،", "هر آنچه می‌نویسید،"],
  ["make it", "با سبک", "با سبک"],
  ["your own.", "خودتان بنویسید.", "خودتان بنویسید."],
  ["Students & researchers", "محصلان و پژوهشگران", "دانشجویان و پژوهشگران"],
  ["Develop your ideas, structure essays, and write research with greater clarity.", "اندیشه‌های خود را گسترش دهید و مقاله‌ها و پژوهش‌های خود را منظم‌تر بنویسید.", "ایده‌های خود را توسعه دهید و مقالات و پژوهش‌های خود را منسجم‌تر بنویسید."],
  ["Professionals", "افراد مسلکی", "افراد حرفه‌ای"],
  ["Communicate confidently through emails, proposals, and everyday documents.", "ایمیل‌ها، پیشنهادها و سندهای کاری خود را با اطمینان بنویسید.", "ایمیل‌ها، پیشنهادها و اسناد کاری خود را با اطمینان بنویسید."],
  ["Creative minds", "ذهن‌های خلاق", "ذهن‌های خلاق"],
  ["Explore ideas, tell stories, and develop your own writing style.", "اندیشه‌های تازه را کشف کنید، داستان بنویسید و سبک خود را بسازید.", "ایده‌های تازه را کشف کنید، داستان بنویسید و سبک خود را توسعه دهید."],
  ["An open notebook and books on a naturally lit desk", "کتابچه و کتاب‌ها روی میز با روشنایی طبیعی", "دفترچه و کتاب‌ها روی میز با نور طبیعی"],

  ["Membership", "عضویت", "عضویت"],
  ["Room for every writer.", "فضایی برای هر نویسنده.", "فضایی برای هر نویسنده."],
  ["Start with the essentials. Grow at your own pace.", "با امکانات ضروری آغاز کنید و به تدریج پیشرفت کنید.", "با امکانات ضروری شروع کنید و با سرعت خودتان پیشرفت کنید."],
  ["Free", "رایگان", "رایگان"],
  ["Pro", "حرفه‌ای", "حرفه‌ای"],
  ["For everyday writing.", "برای نوشته‌های روزمره.", "برای نوشتن روزمره."],
  ["For your best work.", "برای بهترین نوشته‌های شما.", "برای بهترین نوشته‌های شما."],
  ["Coming soon", "به‌زودی", "به‌زودی"],
  ["Personal writing space", "فضای شخصی نوشتن", "فضای شخصی نگارش"],
  ["Document management", "مدیریت سندها", "مدیریت اسناد"],
  ["Basic formatting", "قالب‌بندی ابتدایی", "قالب‌بندی پایه"],
  ["Limited writing suggestions", "پیشنهادهای محدود نوشتن", "پیشنهادهای محدود نگارش"],
  ["Everything in Free", "تمام امکانات نسخه رایگان", "تمام امکانات نسخه رایگان"],
  ["Advanced writing assistance", "دستیار پیشرفته نوشتن", "دستیار پیشرفته نگارش"],
  ["More document storage", "فضای بیشتر برای ذخیره سندها", "فضای بیشتر برای ذخیره اسناد"],
  ["Advanced export options", "امکانات پیشرفته دریافت فایل", "امکانات پیشرفته خروجی گرفتن"],
  ["Get started", "شروع کنید", "شروع کنید"],
  ["Planned memberships. Features and availability may change before launch.", "طرح‌های پیشنهادی عضویت؛ امکانات ممکن است پیش از راه‌اندازی تغییر کنند.", "طرح‌های پیشنهادی عضویت؛ امکانات ممکن است پیش از انتشار تغییر کنند."],

  ["Every great idea", "هر اندیشه بزرگ", "هر ایده بزرگ"],
  ["begins with a word.", "با یک واژه آغاز می‌شود.", "با یک کلمه آغاز می‌شود."],
  ["Make room for yours.", "برای اندیشه‌های خود فضا بسازید.", "برای ایده‌های خود فضا ایجاد کنید."],
  ["Start writing", "نوشتن را آغاز کنید", "نوشتن را شروع کنید"],

  ["Nevis home", "صفحه اصلی نویس", "صفحه اصلی نویس"],
  ["A thoughtful space for your words, your ideas, and your everyday writing.", "فضایی برای واژه‌ها، اندیشه‌ها و نوشته‌های روزمره شما.", "فضایی برای کلمات، ایده‌ها و نوشته‌های روزمره شما."],
  ["Footer navigation", "منوی پایین صفحه", "منوی پایین صفحه"],
  ["Product", "محصول", "محصول"],
  ["Features", "امکانات", "امکانات"],
  ["How it works", "طرز کار", "نحوه کار"],
  ["Pricing", "قیمت‌ها", "تعرفه‌ها"],
  ["Log in", "ورود", "ورود"],
  ["Create an account", "ایجاد حساب", "ایجاد حساب کاربری"],
  ["All rights reserved.", "تمام حقوق محفوظ است.", "تمام حقوق محفوظ است."],
  ["Your words. Your voice.", "واژه‌های شما، صدای شما.", "کلمات شما، صدای شما."],
];

const files = [
  "src/components/landing/Features.tsx",
  "src/components/landing/EditorPreview.tsx",
  "src/components/landing/UseCases.tsx",
  "src/components/landing/Pricing.tsx",
  "src/components/landing/FinalCTA.tsx",
  "src/components/layout/Footer.tsx",
];

const languages = ["en", "prs", "fa"];

const escapeRegex = (value) =>
  value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

const patternFor = (value) =>
  value.split(/\s+/).map(escapeRegex).join("\\s+");

const updates = new Map();

for (let i = 0; i < languages.length; i++) {
  const path = `src/i18n/locales/${languages[i]}.json`;

  const data = JSON.parse(
    fs.readFileSync(path, "utf8").replace(/^\uFEFF/, "")
  );

  data.landing = {
    ...data.landing,
    ...Object.fromEntries(
      translations.map((row, index) => [
        `text${index}`,
        row[i],
      ])
    ),
    words: i === 0 ? "{{count}} words" : "{{count}} واژه",
  };

  updates.set(path, JSON.stringify(data, null, 2) + "\n");
}

for (const path of files) {
  let code = fs.readFileSync(path, "utf8");

  if (code.includes("useTranslation")) {
    throw new Error(`Already translated: ${path}`);
  }

  const componentName = path.split("/").pop().replace(".tsx", "");

  // Move data inside the component so translation
  // updates immediately when the language changes.
  const start = code.indexOf("\nconst ");
  const componentStart = code.indexOf("export default function");

  let localData = "";

  if (start !== -1 && start < componentStart) {
    localData = code.slice(start, componentStart).trim();
    code =
      code.slice(0, start) +
      "\n\n" +
      code.slice(componentStart);
  }

  const signature = `export default function ${componentName}() {`;

  if (!code.includes(signature)) {
    throw new Error(`Unexpected component: ${path}`);
  }

  code = code.replace(
    signature,
    `${signature}\n  const { t } = useTranslation();\n\n${localData}\n`
  );

  code = 'import { useTranslation } from "react-i18next";\n' + code;

  translations.forEach(([english], index) => {
    const key = `landing.text${index}`;
    const pattern = patternFor(english);

    // Translate JSX attributes.
    code = code.replace(
      new RegExp(`(alt|aria-label)="${pattern}"`, "g"),
      (_, attribute) => `${attribute}={t("${key}")}`
    );

    // Translate string values in component data.
    code = code.replace(
      new RegExp(`"${pattern}"`, "g"),
      `t("${key}")`
    );

    // Translate plain JSX text.
    code = code.replace(
      new RegExp(`(>\\s*)${pattern}(?=\\s*<|\\s*\\{)`, "g"),
      (_, prefix) => `${prefix}{t("${key}")}`
    );
  });

  // Mirror directional arrows in RTL.
  code = code.replace(
    /<ArrowRight\b/g,
    '<ArrowRight className="rtl:rotate-180"'
  );

  if (componentName === "EditorPreview") {
    code = code.replace(
      "{wordCount + 13} words",
      '{t("landing.words", { count: wordCount + t("landing.text19").trim().split(/\\s+/).length })}'
    );

    // Use the actual translated closing paragraph
    // rather than a fixed English word count.
    const closingIndex = translations.findIndex(
      ([english]) => english.startsWith("Thank you for considering")
    );

    code = code.replace(
      't("landing.text19").trim().split',
      `t("landing.text${closingIndex}").trim().split`
    );
  }

  if (componentName === "Footer") {
    code = code.replace(
      'nevis<span className="text-accent">',
      '{t("common.brand")}<span className="text-accent">'
    );

    code = code.replace(
      /(?:Â)?©\s*\{new Date\(\).getFullYear\(\)\}\s*Nevis\.\s*All rights reserved\./,
      '© {new Date().getFullYear()} {t("common.brand")}. {t("landing.text65")}'
    );

    const rightsIndex = translations.findIndex(
      ([english]) => english === "All rights reserved."
    );

    code = code.replace(
      't("landing.text65")',
      `t("landing.text${rightsIndex}")`
    );
  }

  updates.set(path, code);
}

// Prepare backups before writing any changes.
for (const path of updates.keys()) {
  if (fs.existsSync(`${path}.bak`)) {
    throw new Error(`Backup already exists: ${path}.bak`);
  }
}

for (const path of updates.keys()) {
  fs.copyFileSync(path, `${path}.bak`);
}

for (const [path, content] of updates) {
  fs.writeFileSync(path, content, "utf8");
  console.log(`Updated: ${path}`);
}

console.log("\nLanding translations added successfully.");