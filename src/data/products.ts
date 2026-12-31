/** Packed meals and sweets for the shop shelf. Names, weights and origins as printed on the 154 × 104 mm stickers. */
import type { Text } from "@/lib/i18n";

export interface Product {
  id: string;
  name: Text;
  desc: Text;
  weight?: number;
  origin?: Text;
  /** Sticker colours: panel and ground */
  panel: string;
  ground: string;
}

const poland: Text = ["Puola", "Poland", "بولندا"];
const thailand: Text = ["Thaimaa", "Thailand", "تايلاند"];

export const PRODUCTS: readonly Product[] = [
  { id: "kebab", name: ["Kebab, sinihomejuusto ja riisi", "Kebab, blue cheese and rice", "كباب بالجبنة الزرقاء والأرز"], desc: ["Itämainen grilliklassikko, naudankebabia basmatiriisillä.", "A grill classic: beef kebab on basmati rice.", "كلاسيكية المشاوي: كباب لحم بقري على أرز بسمتي."], weight: 350, origin: ["Suomi ja useat EU-maat", "Finland and several EU countries", "فنلندا وعدة دول أوروبية"], panel: "#5b1415", ground: "#a01c2a" },
  { id: "currypasta", name: ["Kana-currypasta", "Chicken curry pasta", "باستا دجاج بالكاري"], desc: ["Kanaa ja pastaa kermaisessa currykastikkeessa.", "Chicken and pasta in a creamy curry sauce.", "دجاج وباستا بصوص كاري كريمي."], weight: 300, origin: thailand, panel: "#468fcd", ground: "#0f3f9e" },
  { id: "kanadoner", name: ["Kanadöner riisillä", "Chicken döner with rice", "دونر دجاج مع الأرز"], desc: ["Välimerellisiä makuja: kanadöneriä, riisiä ja kahta majoneesia.", "Mediterranean flavours: chicken döner, rice and two mayos.", "نكهات متوسطية: دونر دجاج وأرز ونوعان من المايونيز."], weight: 300, origin: poland, panel: "#c5492d", ground: "#4a1c5a" },
  { id: "rulla", name: ["Kanadöner-rulla", "Chicken döner wrap", "راب دونر دجاج"], desc: ["Kanadöneriä, sinihomejuustoa ja currymajoneesia vehnätortillassa.", "Chicken döner, blue cheese and curry mayo in a wheat tortilla.", "دونر دجاج وجبنة زرقاء ومايونيز كاري في خبز تورتيلا."], weight: 250, origin: poland, panel: "#c5492d", ground: "#4a1c5a" },
  { id: "kanakori", name: ["KanaKori ja riisi", "Crispy chicken and rice", "دجاج مقرمش مع الأرز"], desc: ["Rapeaa kanan sisäfileetä, riisiä ja currymajoneesia.", "Crispy chicken tenders, rice and curry mayo.", "قطع دجاج مقرمشة وأرز ومايونيز كاري."], weight: 320, origin: poland, panel: "#c5492d", ground: "#4a1c5a" },
  { id: "tikka", name: ["Chicken tikka masala", "Chicken tikka masala", "دجاج تكا ماسالا"], desc: ["Indian Food -sarjan tikka masala basmatiriisillä.", "Tikka masala on basmati rice, from our Indian Food label.", "تكا ماسالا على أرز بسمتي من سلسلة الطعام الهندي."], weight: 350, origin: thailand, panel: "#194e26", ground: "#b95e22" },
  { id: "lohi", name: ["Lohipasta", "Salmon pasta", "باستا السلمون"], desc: ["Lohta ja pastaa kermaisessa tomaattikastikkeessa.", "Salmon and pasta in a creamy tomato sauce.", "سلمون وباستا بصوص طماطم كريمي."], weight: 450, panel: "#468fcd", ground: "#17479f" },
  { id: "vegetaari", name: ["Vegetaari Babylon Mix", "Vegetarian Babylon Mix", "بابلون ميكس نباتي"], desc: ["Falafelia, hummusta, viininlehtikääryleitä, oliiveja, juustoa ja leipää.", "Falafel, hummus, stuffed vine leaves, olives, cheese and bread.", "فلافل وحمص وورق عنب وزيتون وجبن وخبز."], panel: "#3f6f2a", ground: "#1c5530" },
  { id: "baklava", name: ["Mix-baklava", "Mixed baklava", "بقلاوة مشكلة"], desc: ["Itämaista makeaa nautintoa: pistaasia, saksanpähkinää ja mantelia.", "A sweet from the East with pistachio, walnut and almond.", "حلاوة الشرق بالفستق والجوز واللوز."], panel: "#3f6f2a", ground: "#1c5530" },
];
