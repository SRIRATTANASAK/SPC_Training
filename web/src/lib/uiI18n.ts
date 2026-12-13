import { UI_DICT_SHARED } from './uiDictShared';
import { UI_DICT_M01 } from './uiDictM01';
import { UI_DICT_M02 } from './uiDictM02';
import { UI_DICT_M03 } from './uiDictM03';
import { UI_DICT_M04 } from './uiDictM04';
import { UI_DICT_M05 } from './uiDictM05';
import { UI_DICT_M06 } from './uiDictM06';
import { UI_DICT_M07 } from './uiDictM07';
import { UI_DICT_M08 } from './uiDictM08';
import { UI_DICT_M09 } from './uiDictM09';
import { UI_DICT_M10 } from './uiDictM10';

const DICT: Record<string, string> = {};
for (const dict of [UI_DICT_SHARED, UI_DICT_M01, UI_DICT_M02, UI_DICT_M03, UI_DICT_M04, UI_DICT_M05, UI_DICT_M06, UI_DICT_M07, UI_DICT_M08, UI_DICT_M09, UI_DICT_M10]) {
  for (const [k, v] of Object.entries(dict)) {
    if (Object.prototype.hasOwnProperty.call(DICT, k)) {
      throw new Error(`Duplicate UI translation key: ${k}`);
    }
    DICT[k] = v;
  }
}

const state = { lang: 'th' as 'th' | 'en' };

export function setUiLang(l: 'th' | 'en') {
  state.lang = l;
}

export function getUiLang(): 'th' | 'en' {
  return state.lang;
}

export const uiT = (th: string, ...args: (string | number)[]) => {
  const s = state.lang === 'en' ? (DICT[th] ?? th) : th;
  return args.length ? args.reduce<string>((acc, v, i) => acc.replaceAll(`{${i}}`, String(v)), s) : s;
};
