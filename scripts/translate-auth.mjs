import fs from "node:fs";

const read = (path) => fs.readFileSync(path, "utf8").replace(/\r\n/g, "\n");

const translations = {
  en: {
    welcome: "Welcome back.",
    loginDescription: "A little space for your big ideas.",
    email: "Email address",
    password: "Password",
    enterPassword: "Enter your password",
    hidePassword: "Hide password",
    showPassword: "Show password",
    loginError: "Unable to log in. Please check your credentials and try again.",
    loggingIn: "Logging in...",
    login: "Log in",
    newToNevis: "New to Nevis?",
    createAccount: "Create an account",
    nameRequired: "Please enter your name.",
    passwordLength: "Password must be at least 8 characters.",
    passwordMismatch: "Passwords do not match.",
    registerError: "Unable to create your account. Please try again.",
    checkInbox: "Check your inbox.",
    inboxDescription: "One more step before your writing journey begins.",
    confirmationBefore: "If registration is successful, you will receive a confirmation email at",
    confirmationAfter: "Follow the link to verify your account.",
    backToLogin: "Back to login",
    registerTitle: "Make room for your ideas.",
    registerDescription: "Your writing journey starts here.",
    fullName: "Full name",
    yourName: "Your name",
    createPassword: "Create a password",
    passwordHint: "Use at least 8 characters.",
    confirmPassword: "Confirm password",
    repeatPassword: "Repeat your password",
    creatingAccount: "Creating account...",
    register: "Create account",
    existingAccount: "Already have an account?",
    home: "Nevis home",
    brandInitial: "n",
    panelTitle: "Good writing begins with a little space.",
    panelDescription: "A quieter place to think, create and find your voice.",
    preparing: "Preparing your workspace...",
  },

  prs: {
    welcome: "دوباره خوش آمدید.",
    loginDescription: "فضایی کوچک برای اندیشه‌های بزرگ شما.",
    email: "آدرس ایمیل",
    password: "رمز عبور",
    enterPassword: "رمز عبور خود را وارد کنید",
    hidePassword: "پنهان کردن رمز عبور",
    showPassword: "نمایش رمز عبور",
    loginError: "ورود ممکن نشد. معلومات حساب خود را بررسی کرده و دوباره تلاش کنید.",
    loggingIn: "در حال ورود...",
    login: "ورود",
    newToNevis: "در نویس تازه‌وارد هستید؟",
    createAccount: "ایجاد حساب",
    nameRequired: "لطفاً نام خود را وارد کنید.",
    passwordLength: "رمز عبور باید حداقل ۸ کاراکتر داشته باشد.",
    passwordMismatch: "رمزهای عبور یکسان نیستند.",
    registerError: "ایجاد حساب ممکن نشد. لطفاً دوباره تلاش کنید.",
    checkInbox: "ایمیل خود را بررسی کنید.",
    inboxDescription: "تنها یک قدم تا آغاز سفر نوشتن شما باقی مانده است.",
    confirmationBefore: "در صورت موفقیت ثبت‌نام، ایمیل تأیید به این آدرس فرستاده می‌شود:",
    confirmationAfter: "برای تأیید حساب خود، لینک داخل ایمیل را باز کنید.",
    backToLogin: "بازگشت به صفحه ورود",
    registerTitle: "برای اندیشه‌های خود فضایی بسازید.",
    registerDescription: "سفر نوشتن شما از اینجا آغاز می‌شود.",
    fullName: "نام کامل",
    yourName: "نام شما",
    createPassword: "یک رمز عبور بسازید",
    passwordHint: "حداقل از ۸ کاراکتر استفاده کنید.",
    confirmPassword: "تأیید رمز عبور",
    repeatPassword: "رمز عبور را دوباره وارد کنید",
    creatingAccount: "در حال ایجاد حساب...",
    register: "ایجاد حساب",
    existingAccount: "قبلاً حساب ایجاد کرده‌اید؟",
    home: "صفحه اصلی نویس",
    brandInitial: "ن",
    panelTitle: "نوشتن خوب از یک فضای کوچک آغاز می‌شود.",
    panelDescription: "فضایی آرام برای فکر کردن، آفرینش و یافتن سبک بیان خودتان.",
    preparing: "فضای کاری شما در حال آماده شدن است...",
  },

  ps: {
    welcome: "بېرته ښه راغلاست.",
    loginDescription: "ستاسې د سترو نظرونو لپاره یو کوچنی ځای.",
    email: "د برېښنالیک پته",
    password: "پټنوم",
    enterPassword: "خپل پټنوم ولیکئ",
    hidePassword: "پټنوم پټ کړئ",
    showPassword: "پټنوم ښکاره کړئ",
    loginError: "ننوتل ممکن نه شول. خپل معلومات وګورئ او بیا هڅه وکړئ.",
    loggingIn: "ننوتل روان دي...",
    login: "ننوتل",
    newToNevis: "په نویس کې نوي یاست؟",
    createAccount: "حساب جوړ کړئ",
    nameRequired: "مهرباني وکړئ خپل نوم ولیکئ.",
    passwordLength: "پټنوم باید لږ تر لږه ۸ توري ولري.",
    passwordMismatch: "پټنومونه سره سمون نه لري.",
    registerError: "حساب جوړ نه شو. مهرباني وکړئ بیا هڅه وکړئ.",
    checkInbox: "خپل برېښنالیک وګورئ.",
    inboxDescription: "ستاسې د لیکلو سفر پیل ته یوازې یو ګام پاتې دی.",
    confirmationBefore: "که نوم‌لیکنه بریالۍ شي، د تایید برېښنالیک به دې پتې ته درولېږل شي:",
    confirmationAfter: "د خپل حساب د تایید لپاره د برېښنالیک لینک پرانیځئ.",
    backToLogin: "د ننوتلو پاڼې ته ستنېدل",
    registerTitle: "خپلو نظرونو ته ځای ورکړئ.",
    registerDescription: "ستاسې د لیکلو سفر له همدې ځایه پیلېږي.",
    fullName: "بشپړ نوم",
    yourName: "ستاسې نوم",
    createPassword: "پټنوم جوړ کړئ",
    passwordHint: "لږ تر لږه ۸ توري وکاروئ.",
    confirmPassword: "پټنوم تایید کړئ",
    repeatPassword: "خپل پټنوم بیا ولیکئ",
    creatingAccount: "حساب جوړېږي...",
    register: "حساب جوړ کړئ",
    existingAccount: "له مخکې حساب لرئ؟",
    home: "د نویس کورپاڼه",
    brandInitial: "ن",
    panelTitle: "ښه لیکنه له یوه کوچني ځای څخه پیلېږي.",
    panelDescription: "د فکر کولو، نوښت او خپل سبک موندلو لپاره یو ارام ځای.",
    preparing: "ستاسې کاري ځای چمتو کېږي...",
  },
};

const updates = new Map();

function replaceRequired(code, oldText, newText) {
  if (!code.includes(oldText)) {
    throw new Error("Text not found: " + oldText);
  }

  return code.replaceAll(oldText, newText);
}

function addHook(code, component) {
  code =
    'import { useTranslation } from "react-i18next";\n' +
    code;

  return replaceRequired(
    code,
    component,
    component + '\n  const { t } = useTranslation();'
  );
}

function translateText(code, text, key) {
  const escaped = text.replace(
    /[.*+?^${}()|[\]\\]/g,
    "\\$&"
  );

  const pattern = new RegExp(
    "(>\\s*)" + escaped + "(?=\\s*(?:<|\\{))",
    "g"
  );

  return code.replace(
    pattern,
    '$1{t("auth.' + key + '")}'
  );
}

function translateAttribute(code, text, key) {
  for (const attr of [
    "title",
    "description",
    "placeholder",
    "aria-label",
  ]) {
    code = code.replaceAll(
      `${attr}="${text}"`,
      `${attr}={t("auth.${key}")}`
    );
  }

  return code;
}

function translatePage(code, keys) {
  for (const key of keys) {
    const text = translations.en[key];

    code = translateText(code, text, key);
    code = translateAttribute(code, text, key);
  }

  return code;
}

function translateError(code, key) {
  return replaceRequired(
    code,
    `setError("${translations.en[key]}")`,
    `setError("auth.${key}")`
  );
}

// Prepare locale files.

for (const [language, auth] of Object.entries(translations)) {
  const path = `src/i18n/locales/${language}.json`;
  const locale = JSON.parse(read(path));

  if (locale.auth) {
    throw new Error("Auth translations already exist: " + path);
  }

  locale.auth = auth;

  updates.set(
    path,
    JSON.stringify(locale, null, 2) + "\n"
  );
}

// Login page.

const loginPath = "src/pages/Login.tsx";

let login = addHook(
  read(loginPath),
  "export default function Login() {"
);

login = translatePage(login, [
  "welcome",
  "loginDescription",
  "email",
  "password",
  "enterPassword",
  "newToNevis",
  "createAccount",
]);

login = translateError(login, "loginError");

login = replaceRequired(
  login,
  'showPassword ? "Hide password" : "Show password"',
  'showPassword ? t("auth.hidePassword") : t("auth.showPassword")'
);

login = replaceRequired(
  login,
  'loading ? "Logging in..." : "Log in"',
  'loading ? t("auth.loggingIn") : t("auth.login")'
);

login = replaceRequired(
  login,
  "{error}",
  "{t(error)}"
);

login = login
  .replaceAll("pl-4 pr-12", "ps-4 pe-12")
  .replaceAll("absolute right-4", "absolute end-4")
  .replaceAll(
    '<ArrowRight size={18} aria-hidden="true" />',
    '<ArrowRight size={18} aria-hidden="true" className="rtl:rotate-180" />'
  )
  .replace(
    'type="email"',
    'type="email"\n            dir="ltr"'
  );

updates.set(loginPath, login);

// Register page.

const registerPath = "src/pages/Register.tsx";

let register = addHook(
  read(registerPath),
  "export default function Register() {"
);

register = translatePage(register, [
  "checkInbox",
  "inboxDescription",
  "backToLogin",
  "registerTitle",
  "registerDescription",
  "fullName",
  "yourName",
  "email",
  "password",
  "createPassword",
  "passwordHint",
  "confirmPassword",
  "repeatPassword",
  "existingAccount",
  "login",
]);

for (const key of [
  "nameRequired",
  "passwordLength",
  "passwordMismatch",
  "registerError",
]) {
  register = translateError(register, key);
}

register = replaceRequired(
  register,
  'showPassword ? "Hide passwords" : "Show passwords"',
  'showPassword ? t("auth.hidePassword") : t("auth.showPassword")'
);

register = replaceRequired(
  register,
  'loading ? "Creating account..." : "Create account"',
  'loading ? t("auth.creatingAccount") : t("auth.register")'
);

register = replaceRequired(
  register,
  "{error}",
  "{t(error)}"
);

const confirmationPattern =
  /If registration is successful, you will receive a\s+confirmation email at\{" "\}\s*<strong className="text-primary">\{email\}<\/strong>\.\s*Follow the link to verify your account\./;

if (!confirmationPattern.test(register)) {
  throw new Error("Confirmation message not found.");
}

register = register.replace(
  confirmationPattern,
  `{t("auth.confirmationBefore")}{" "}
            <strong className="text-primary">
              <bdi>{email}</bdi>
            </strong>.{" "}
            {t("auth.confirmationAfter")}`
);

register = register
  .replaceAll(" pr-12", " pe-12")
  .replaceAll("absolute right-4", "absolute end-4")
  .replace(
    'type="email"',
    'type="email"\n            dir="ltr"'
  )
  .replace(
    'autoComplete="name"',
    'autoComplete="name"\n            dir="auto"'
  )
  .replaceAll(
    /<ArrowRight size=\{(16|18)\} aria-hidden="true" \/>/g,
    '<ArrowRight size={$1} aria-hidden="true" className="rtl:rotate-180" />'
  );

updates.set(registerPath, register);

// Shared Authentication layout.

const layoutPath = "src/features/auth/AuthLayout.tsx";

let layout = read(layoutPath);

layout =
  'import { useTranslation } from "react-i18next";\n' +
  'import LanguageSwitcher from "../../components/common/LanguageSwitcher";\n' +
  layout;

layout = replaceRequired(
  layout,
  "}: AuthLayoutProps) {",
  '}: AuthLayoutProps) {\n  const { t } = useTranslation();'
);

layout = translatePage(layout, [
  "home",
  "panelTitle",
  "panelDescription",
]);

layout = replaceRequired(
  layout,
  'nevis<span className="text-accent">',
  '{t("common.brand")}<span className="text-accent">'
);

layout = replaceRequired(
  layout,
  'n<span className="text-[#D49A78]">',
  '{t("auth.brandInitial")}<span className="text-[#D49A78]">'
);

layout = replaceRequired(
  layout,
  '<Link\n',
  '<div className="flex flex-wrap items-center justify-between gap-4">\n        <Link\n'
);

layout = replaceRequired(
  layout,
  "</Link>",
  "</Link>\n        <LanguageSwitcher />\n        </div>"
);

layout = layout
  .replaceAll(
    "tracking-tight",
    "tracking-tight rtl:tracking-normal"
  )
  .replaceAll("-right-32", "-end-32")
  .replaceAll("-left-32", "-start-32");

updates.set(layoutPath, layout);

// Protected route loading screen.

const protectedPath =
  "src/features/auth/ProtectedRoute.tsx";

let protectedRoute = addHook(
  read(protectedPath),
  "export default function ProtectedRoute() {"
);

protectedRoute = translatePage(
  protectedRoute,
  ["preparing"]
);

protectedRoute = replaceRequired(
  protectedRoute,
  'nevis<span className="text-accent">',
  '{t("common.brand")}<span className="text-accent">'
);

protectedRoute = protectedRoute.replace(
  "animate-spin",
  "animate-spin motion-reduce:animate-none"
);

updates.set(protectedPath, protectedRoute);

// Main application loading screen.

const appPath = "src/App.tsx";

let app = addHook(
  read(appPath),
  "function PageLoader() {"
);

app = replaceRequired(
  app,
  "Loading your writing space...",
  '{t("common.loading")}'
);

app = replaceRequired(
  app,
  'nevis<span className="text-accent">',
  '{t("common.brand")}<span className="text-accent">'
);

updates.set(appPath, app);

// Check backups before modifying files.

for (const path of updates.keys()) {
  if (fs.existsSync(path + ".auth.bak")) {
    throw new Error("Backup already exists: " + path);
  }
}

// Create backups.

for (const path of updates.keys()) {
  fs.copyFileSync(path, path + ".auth.bak");
}

// Save all updated files.

for (const [path, content] of updates) {
  fs.writeFileSync(path, content, "utf8");
  console.log("Updated: " + path);
}

console.log("\nAuthentication localization completed.");
console.log("English, Dari and Pashto are supported.");
console.log("Original files backed up.");