/** Packed meals and sweets for the shop shelf. Names, weights and origins as printed on the 154 × 104 mm stickers. */
import type { Text } from "@/lib/i18n";

export interface Product {
  id: string;
  name: Text;
  desc: Text;
  weight?: number;
  origin?: Text;
  /** How to serve it, as printed on the pack */
  serve: Text;
  /** Colour world of the product, taken from its sticker */
  tone: string;
}

const micro: Text = ["Mikro 3–5 min, 650 W", "Microwave 3–5 min, 650 W", "ميكروويف 3–5 دقائق، 650 واط"];
const poland: Text = ["Puola", "Poland", "بولندا"];
const thailand: Text = ["Thaimaa", "Thailand", "تايلاند"];

export const PRODUCTS: readonly Product[] = [
  { id: "kebab", name: ["Kebab, sinihomejuusto ja riisi", "Kebab, blue cheese and rice", "كباب بالجبنة الزرقاء والأرز"], desc: ["Itämainen grilliklassikko, naudankebabia basmatiriisillä.", "A grill classic: beef kebab on basmati rice.", "كلاسيكية المشاوي: كباب لحم بقري على أرز بسمتي."], weight: 350, origin: ["Suomi ja useat EU-maat", "Finland and several EU countries", "فنلندا وعدة دول أوروبية"], serve: micro, tone: "#6d1219" },
  { id: "currypasta", name: ["Kana-currypasta", "Chicken curry pasta", "باستا دجاج بالكاري"], desc: ["Kanaa ja pastaa kermaisessa currykastikkeessa.", "Chicken and pasta in a creamy curry sauce.", "دجاج وباستا بصوص كاري كريمي."], weight: 300, origin: thailand, serve: micro, tone: "#12408f" },
  { id: "rulla", name: ["Kanadöner-rulla", "Chicken döner wrap", "راب دونر دجاج"], desc: ["Kanadöneriä, sinihomejuustoa ja currymajoneesia vehnätortillassa.", "Chicken döner, blue cheese and curry mayo in a wheat tortilla.", "دونر دجاج وجبنة زرقاء ومايونيز كاري في خبز تورتيلا."], weight: 250, origin: poland, serve: micro, tone: "#93351b" },
  { id: "kanadoner", name: ["Kanadöner riisillä", "Chicken döner with rice", "دونر دجاج مع الأرز"], desc: ["Välimerellisiä makuja: kanadöneriä, riisiä ja kahta majoneesia.", "Mediterranean flavours: chicken döner, rice and two mayos.", "نكهات متوسطية: دونر دجاج وأرز ونوعان من المايونيز."], weight: 300, origin: poland, serve: micro, tone: "#431856" },
  { id: "tikka", name: ["Chicken tikka masala", "Chicken tikka masala", "دجاج تكا ماسالا"], desc: ["Indian Food -sarjan tikka masala basmatiriisillä.", "Tikka masala on basmati rice, from our Indian Food label.", "تكا ماسالا على أرز بسمتي من سلسلة الطعام الهندي."], weight: 350, origin: thailand, serve: micro, tone: "#8a4113" },
  { id: "lohi", name: ["Lohipasta", "Salmon pasta", "باستا السلمون"], desc: ["Lohta ja pastaa kermaisessa tomaattikastikkeessa.", "Salmon and pasta in a creamy tomato sauce.", "سلمون وباستا بصوص طماطم كريمي."], weight: 450, serve: ["Mikro 4–5 min, 800 W, tai uuni 20–25 min, 175 °C", "Microwave 4–5 min, 800 W, or oven 20–25 min, 175 °C", "ميكروويف 4–5 دقائق، 800 واط، أو فرن 20–25 دقيقة، 175 درجة"], tone: "#a3564b" },
  { id: "vegetaari", name: ["Vegetaari Babylon Mix", "Vegetarian Babylon Mix", "بابلون ميكس نباتي"], desc: ["Falafelia, hummusta, viininlehtikääryleitä, oliiveja, juustoa ja leipää.", "Falafel, hummus, stuffed vine leaves, olives, cheese and bread.", "فلافل وحمص وورق عنب وزيتون وجبن وخبز."], serve: ["Säilytys jääkaapissa 0–6 °C", "Keep chilled at 0–6 °C", "يُحفظ مبرداً بين 0 و6 درجات"], tone: "#3c6631" },
  { id: "kanakori", name: ["KanaKori ja riisi", "Crispy chicken and rice", "دجاج مقرمش مع الأرز"], desc: ["Rapeaa kanan sisäfileetä, riisiä ja currymajoneesia.", "Crispy chicken tenders, rice and curry mayo.", "قطع دجاج مقرمشة وأرز ومايونيز كاري."], weight: 320, origin: poland, serve: micro, tone: "#52205f" },
  { id: "baklava", name: ["Mix-baklava", "Mixed baklava", "بقلاوة مشكلة"], desc: ["Itämaista makeaa nautintoa: pistaasia, saksanpähkinää ja mantelia.", "A sweet from the East with pistachio, walnut and almond.", "حلاوة الشرق بالفستق والجوز واللوز."], serve: ["Huoneenlämpöisenä, tai uunissa 5 min, 150 °C", "At room temperature, or 5 min in the oven, 150 °C", "بحرارة الغرفة، أو 5 دقائق في الفرن، 150 درجة"], tone: "#1a4a27" },
];
