
import fs from "node:fs";

const translations = {
  en: {
    footer: "Demo mode. AI responses are for testing only.",
    demo: "Demo response",
    unauthorized: "Please sign in again to use the AI assistant.",
    rateLimit: "Too many requests. Please wait one minute."
  },

  prs: {
    footer: "حالت آزمایشی؛ پاسخ‌ها فقط برای آزمایش سیستم هستند.",
    demo: "پاسخ آزمایشی",
    unauthorized: "لطفاً برای استفاده از دستیار نوشتاری دوباره وارد حساب شوید.",
    rateLimit: "تعداد درخواست‌ها زیاد است. لطفاً یک دقیقه منتظر بمانید."
  },

  ps: {
    footer: "ازمایښتي حالت؛ ځوابونه یوازې د سیستم د ازموینې لپاره دي.",
    demo: "ازمایښتي ځواب",
    unauthorized: "مهرباني وکړئ خپل حساب ته بیا ننوځئ.",
    rateLimit: "غوښتنې ډېرې دي. مهرباني وکړئ یوه دقیقه انتظار وکړئ."
  }
};

for (const [language, values] of Object.entries(translations)) {
  const path = `src/i18n/locales/${language}.json`;

  const data = JSON.parse(
    fs.readFileSync(path, "utf8").replace(/^\uFEFF/, "")
  );

  data.ai.footer = values.footer;
  data.ai.demo = values.demo;
  data.ai.errors.unauthorized = values.unauthorized;
  data.ai.errors.rateLimit = values.rateLimit;

  fs.writeFileSync(
    path,
    JSON.stringify(data, null, 2) + "\n",
    "utf8"
  );

  console.log(`Updated: ${language}`);
}

console.log("Security translations completed.");
