/** Texts by key, taken from the app: `was_one` and `was_other` are plural forms of `was`. */
export type ImposterRoomCopy = Record<string, string>;

export type Translate = (key: string, values?: Record<string, string | number>) => string;

export function createTranslate(copy: ImposterRoomCopy, language: string): Translate {
  const plurals = new Intl.PluralRules(language);
  return (key, values = {}) => {
    const plural = typeof values.count === "number" ? plurals.select(values.count) : "other";
    const text = copy[key] ?? copy[`${key}_${plural}`] ?? copy[`${key}_other`] ?? "";
    return text.replace(/\{\{(\w+)\}\}/g, (_, name: string) => String(values[name] ?? ""));
  };
}
