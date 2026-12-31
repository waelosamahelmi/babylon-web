import { fetchBranches, fetchLunch, translated, type LunchBranch, type LunchDish } from "@/lib/lunch";
import { isoWeek, mondayOf } from "@/lib/week";
import type { Lang } from "@/lib/i18n";

const root = document.querySelector<HTMLElement>("[data-lunch]");
if (root) void start(root);

/** Builds elements from text only, so nothing typed into the admin app can become markup */
function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls = "", ...kids: (Node | string)[]): HTMLElementTagNameMap[K] {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  node.append(...kids);
  return node;
}

async function start(root: HTMLElement): Promise<void> {
  const lang = document.documentElement.lang as Lang;
  const words = JSON.parse(root.dataset["words"]!) as Record<string, string>;
  const tabs = root.querySelector<HTMLElement>("[data-branches]")!;
  const list = root.querySelector<HTMLElement>("[data-list]")!;
  const label = root.querySelector<HTMLElement>("[data-week]")!;
  const dayName = new Intl.DateTimeFormat(lang === "ar" ? "ar-u-nu-latn" : lang, { weekday: "long" });

  let monday = mondayOf(new Date());
  let branch: LunchBranch | undefined;
  let ticket = 0;
  const say = (text: string) => list.replaceChildren(el("p", "t3 note", text));

  const row = (day: number, dishes: LunchDish[]) => {
    const date = new Date(monday);
    date.setDate(date.getDate() + ((day + 6) % 7));
    const now = date.toDateString() === new Date().toDateString();
    const name = dayName.format(date);
    const head = el("div", "", el("h2", "t3", name.charAt(0).toUpperCase() + name.slice(1)), el("small", "num", `${date.getDate()}.${date.getMonth() + 1}.${now ? ` ${words["today"]}` : ""}`));
    const price = dishes.find((d) => d.price)?.price;
    if (price) head.append(el("p", "cost num", price));
    const items = dishes.map((d) => {
      const li = el("li", "", el("b", "", translated(d, "name", lang)));
      const text = translated(d, "description", lang);
      if (text) li.append(el("p", "", text));
      const tags = [d.is_vegan && words["vegan"], d.is_gluten_free && words["gluten"], d.is_lactose_free && words["lactose"], d.is_milk_free && words["milk"], d.is_hot && words["hot"]].filter((x): x is string => Boolean(x));
      if (tags.length) li.append(el("p", "tags", tags.join(", ")));
      return li;
    });
    return el("div", now ? "day now" : "day", head, el("ul", "", ...items));
  };

  const load = async () => {
    const mine = ++ticket;
    label.textContent = `${words["week"]} ${isoWeek(monday).week}`;
    say(words["loading"]!);
    try {
      const all = await fetchLunch(monday);
      if (mine !== ticket) return;
      const dishes = all.filter((d) => d.branch_id === branch?.id);
      const rows = [1, 2, 3, 4, 5, 6, 0].flatMap((day) => { const d = dishes.filter((x) => x.day_of_week === day); return d.length ? [row(day, d)] : []; });
      if (rows.length) list.replaceChildren(...rows);
      else say(words["empty"]!);
    } catch {
      if (mine === ticket) say(words["failed"]!);
    }
  };

  root.querySelectorAll<HTMLElement>("[data-step]").forEach((b) => b.addEventListener("click", () => {
    monday = new Date(monday);
    monday.setDate(monday.getDate() + 7 * Number(b.dataset["step"]));
    void load();
  }));

  label.textContent = `${words["week"]} ${isoWeek(monday).week}`;
  try {
    const branches = await fetchBranches();
    branch = branches[0];
    tabs.replaceChildren(...branches.map((b) => {
      const button = el("button", "", b.name);
      button.type = "button";
      button.setAttribute("aria-pressed", String(b === branch));
      button.addEventListener("click", () => {
        branch = b;
        tabs.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === button)));
        void load();
      });
      return button;
    }));
    await load();
  } catch {
    say(words["failed"]!);
  }
}
