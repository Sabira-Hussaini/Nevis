const messages = {
  en: "This is a test response from Nevis.",
  prs: "\u0627\u06cc\u0646 \u06cc\u06a9 \u067e\u0627\u0633\u062e \u0622\u0632\u0645\u0627\u06cc\u0634\u06cc \u0627\u0633\u062a.",
  fa: "\u0627\u06cc\u0646 \u06cc\u06a9 \u067e\u0627\u0633\u062e \u0622\u0632\u0645\u0627\u06cc\u0634\u06cc \u0627\u0633\u062a.",
  ps: "\u062f\u0627 \u06cc\u0648 \u0627\u0632\u0645\u0627\u06cc\u069a\u062a\u064a \u0681\u0648\u0627\u0628 \u062f\u06cc."
};

export async function generateMock(request) {
  const language = request.action === "translate"
    ? request.targetLanguage
    : request.language;

  await new Promise(resolve => setTimeout(resolve, 400));

  return {
    text: messages[language] ?? messages.en,
    isMock: true
  };
}
