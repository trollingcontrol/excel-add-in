import { getFactorialMode, setFactorialMode } from "../util";

Office.onReady((info) => {
  const factorialMode = getFactorialMode();
  (document.getElementById(factorialMode) as HTMLInputElement).checked = true;
});

const radioButtons = document.querySelectorAll<HTMLInputElement>('input[name="layout_mode"]');
type LayoutMode = 'row' | 'column';

radioButtons.forEach(radio => {
  radio.addEventListener('change', async (event: Event) => {
    const target = event.target as HTMLInputElement;
    const selectedMode = target.value as LayoutMode;
    await handleModeChange(selectedMode);
  });
});

async function handleModeChange(mode: LayoutMode) {
  setFactorialMode(mode);
  await Excel.run(async (context: any) => {
    const application = context.workbook.application;
    application.calculate("Full");
    await context.sync();
  });
}