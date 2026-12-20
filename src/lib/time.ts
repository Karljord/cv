import { AS_OF, entries, ui, type Entry, type Lang, type SkillId } from './cv';

/** Months since year 0 for a YYYY-MM string. */
export const month = (ym: string) => {
	const [y, m] = ym.split('-').map(Number);
	return y * 12 + m - 1;
};

/** Exclusive end month, so an entry covers [start, end). */
export const endOf = (e: Entry) => month(e.end ?? AS_OF) + 1;

export const entriesFor = (skill: SkillId) => entries.filter((e) => e.skills.includes(skill));

const monthNames: Record<Lang, string[]> = {
	en: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
	sv: ['jan', 'feb', 'mar', 'apr', 'maj', 'jun', 'jul', 'aug', 'sep', 'okt', 'nov', 'dec']
};

const pretty = (ym: string, lang: Lang) => `${monthNames[lang][Number(ym.slice(5)) - 1]} ${ym.slice(0, 4)}`;

export const formatPeriod = (e: Entry, lang: Lang) => {
	const end = e.end ? `${e.approx ? (lang === 'sv' ? 'ca ' : 'c. ') : ''}${pretty(e.end, lang)}` : ui.ongoing[lang];
	return `${pretty(e.start, lang)} – ${end}`;
};

/** A client's description inside a sentence. Clients are described, not named, so the first letter can be lowered. */
export const client = (e: Entry, lang: Lang) => e.org[lang].charAt(0).toLowerCase() + e.org[lang].slice(1);
