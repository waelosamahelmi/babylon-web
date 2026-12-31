const DAY = 86_400_000;
const utc = (d: Date) => Date.UTC(d.getFullYear(), d.getMonth(), d.getDate());

export interface Week { week: number; year: number }

export function mondayOf(date: Date): Date {
  const d = new Date(date.getFullYear(), date.getMonth(), date.getDate());
  d.setDate(d.getDate() - ((d.getDay() + 6) % 7));
  return d;
}

/** ISO 8601 week, the numbering Finnish calendars use */
export function isoWeek(date: Date): Week {
  const thursday = mondayOf(date);
  thursday.setDate(thursday.getDate() + 3);
  const year = thursday.getFullYear();
  return { week: Math.floor((utc(thursday) - Date.UTC(year, 0, 1)) / DAY / 7) + 1, year };
}

/**
 * The admin app counts weeks from 1 January and saves lunch menus under that number,
 * which differs from the ISO week in some years (all of 2027). Look menus up its way.
 */
export function adminWeek(monday: Date): Week {
  const year = monday.getFullYear();
  const days = Math.round((utc(monday) - Date.UTC(year, 0, 1)) / DAY);
  return { week: Math.ceil((days + new Date(year, 0, 1).getDay() + 1) / 7), year };
}
