const MODULE_ID = "disable-electrum";

/** Sheets and windows of the dnd5e system; other modules' selects are left alone. */
const DND5E_SCOPE = '.dnd5e2, .dnd5e, select[name="system.price.denomination"]';

/**
 * Hide electrum controls without altering CONFIG.DND5E.currencies or stored actor data.
 * Keeping the system currency definition intact prevents old EP balances and EP-priced
 * items from being discarded when their documents are next saved.
 * The stylesheet hides the same controls; this adds what CSS cannot (disabled options, tab order).
 */
function disableElectrumControls(root = document) {
  const element = root instanceof HTMLElement || root instanceof Document
    ? root
    : root?.[0];

  if (!element?.querySelectorAll) return;

  const electrumInputs = element.querySelectorAll(
    'input[name="system.currency.ep"], input[name="amount.ep"]'
  );

  for (const input of electrumInputs) {
    const control = input.closest("label") ?? input;
    control.classList.add(`${MODULE_ID}--hidden`);
    control.setAttribute("aria-hidden", "true");
    input.tabIndex = -1;
  }

  for (const option of element.querySelectorAll('select option[value="ep"]')) {
    if (!option.closest(DND5E_SCOPE)) continue;
    option.disabled = true;
    option.hidden = true;
  }
}

/**
 * dnd5e's "Convert All Currency" (and anything else that adds electrum) would put coins into the
 * hidden EP field. Turn every increase of EP into silver of the same value before it is saved.
 * EP that is already stored stays, and may still go down.
 */
function redirectElectrum(doc, changes) {
  const next = foundry.utils.getProperty(changes, "system.currency.ep");
  if (!Number.isFinite(next)) return;
  const current = Number(doc.system?.currency?.ep) || 0;
  const gain = next - current;
  if (!(gain > 0)) return;
  const coins = CONFIG.DND5E?.currencies ?? {};
  const rate = Number(coins.sp?.conversion) / Number(coins.ep?.conversion);
  if (!Number.isFinite(rate) || rate <= 0) return;
  const silver = foundry.utils.getProperty(changes, "system.currency.sp");
  const base = Number.isFinite(silver) ? silver : (Number(doc.system?.currency?.sp) || 0);
  foundry.utils.setProperty(changes, "system.currency.ep", current);
  foundry.utils.setProperty(changes, "system.currency.sp", base + Math.round(gain * rate));
}

Hooks.once("ready", () => {
  if (game.system.id !== "dnd5e") return;

  disableElectrumControls(document);
  console.info(`${MODULE_ID} | Electrum controls disabled; stored EP values preserved.`);
});

Hooks.on("preUpdateActor", (doc, changes) => {
  if (game.system.id === "dnd5e") redirectElectrum(doc, changes);
});

Hooks.on("preUpdateItem", (doc, changes) => {
  if (game.system.id === "dnd5e") redirectElectrum(doc, changes);
});

Hooks.on("renderApplicationV2", (_application, element) => {
  if (game.system.id === "dnd5e") disableElectrumControls(element);
});

Hooks.on("renderActorSheet", (_application, element) => {
  if (game.system.id === "dnd5e") disableElectrumControls(element);
});

Hooks.on("renderItemSheet", (_application, element) => {
  if (game.system.id === "dnd5e") disableElectrumControls(element);
});
