const FACTORIAL_MODE_KEY = "factorialMode";

export function getFactorialMode(): string {
  const mode = Office.context.document.settings.get(FACTORIAL_MODE_KEY);
  return mode || "row";
}

export function setFactorialMode(mode: string) {
  Office.context.document.settings.set(FACTORIAL_MODE_KEY, mode);
  Office.context.document.settings.saveAsync((result) => {
    if (result.status === Office.AsyncResultStatus.Succeeded) {
        console.log("Settings saved.");
    }
});
}