/** Dishes and prices from the January 2026 menu. */
import type { Text } from "@/lib/i18n";

export interface Pizza { num: number; img: string; name: string; desc: Text; norm: number; perhe: number }

export const PIZZAS: Pizza[] = [
  { num: 1, img: "buffalo-margarita", name: "Buffalo margarita", desc: ["Basilika, mozzarella", "Basil, mozzarella", "ريحان، موزاريلا"], norm: 10.5, perhe: 17.5 },
  { num: 2, img: "bresaola", name: "Bresaola", desc: ["Vihannekset, rucola, kuivattu naudanliha", "Vegetables, rocket, air-dried beef", "خضار، جرجير، لحم بقري مجفف"], norm: 13.5, perhe: 20.5 },
  { num: 3, img: "smoked-salmon", name: "Smoked salmon", desc: ["Kylmäsavulohi, smetana, kaprikset", "Cold-smoked salmon, sour cream, capers", "سلمون مدخن، كريمة حامضة، كبر"], norm: 15.5, perhe: 22.5 },
  { num: 4, img: "super-supreme", name: "Super supreme", desc: ["Kana, sipuli, oliivi, paprika, mozzarella", "Chicken, onion, olive, bell pepper, mozzarella", "دجاج، بصل، زيتون، فلفل، موزاريلا"], norm: 13.5, perhe: 20.5 },
  { num: 5, img: "juusto", name: "Juusto", desc: ["Aurajuusto, juustokuutiosalaatti, tomaatti, 5 mozzarellatikkua, cheddarkastike", "Blue cheese, cubed cheese, tomato, 5 mozzarella sticks, cheddar sauce", "جبنة زرقاء، مكعبات جبن، طماطم، 5 أصابع موزاريلا، صوص شيدر"], norm: 15.5, perhe: 22.5 },
  { num: 6, img: "joes", name: "Joe’s", desc: ["Pepperoni, herkkusieni, tryffeliöljy", "Pepperoni, mushroom, truffle oil", "بيبروني، فطر، زيت الكمأة"], norm: 14.5, perhe: 22 },
  { num: 7, img: "piccolo-mondo", name: "Piccolo mondo", desc: ["Suguk-makkara, kananmuna, tomaatti, jalapeño", "Sujuk sausage, egg, tomato, jalapeño", "سجق، بيض، طماطم، هالابينو"], norm: 14.5, perhe: 22 },
  { num: 8, img: "lucca", name: "Lucca", desc: ["Kebab, sipuli, ranskalaiset, salaatti, paprikamajoneesi", "Kebab, onion, fries, lettuce, paprika mayo", "كباب، بصل، بطاطس، خس، مايونيز بابريكا"], norm: 14.5, perhe: 21 },
  { num: 9, img: "americano", name: "Americano", desc: ["Pizzasuikale, ananas, aurajuusto", "Pizza ham strips, pineapple, blue cheese", "شرائح بيتزا، أناناس، جبنة زرقاء"], norm: 13.5, perhe: 21 },
  { num: 10, img: "babylon", name: "Babylon", desc: ["Kebab, salami, sipuli, kanapekoni, jalapeño, pepperoni", "Kebab, salami, onion, chicken bacon, jalapeño, pepperoni", "كباب، سلامي، بصل، بيكون دجاج، هالابينو، بيبروني"], norm: 14.5, perhe: 21 },
];

export interface Dish { num: number; name: Text; desc: Text; price: number }
const extras: Text = ["Lisätäytteet 1,50 €/kpl: juusto, kuutiosalaatti, aura, jalapeño", "Extras 1.50 € each: cheese, cubed salad, blue cheese, jalapeño", "إضافات 1.50 € للقطعة: جبن، سلطة، جبنة زرقاء، هالابينو"];
const sides: Text = ["Lisuke: riisi, ranskalaiset tai kermaperunat", "Side: rice, fries or creamy potatoes", "طبق جانبي: أرز أو بطاطس مقلية أو بطاطس بالكريمة"];
const wings: Text = ["Ranskalaiset ja kastike: hot, BBQ, valkosipulikerma tai mango", "Fries and a sauce: hot, BBQ, garlic cream or mango", "بطاطس وصوص: حار أو باربكيو أو كريمة ثوم أو مانجو"];

export const DISH_GROUPS: { id: string; title: Text; items: Dish[] }[] = [
  { id: "kebab", title: ["Kebab ja kana", "Kebab and chicken", "كباب ودجاج"], items: [
    { num: 11, name: ["Rulla, kebab tai kana", "Wrap, kebab or chicken", "راب كباب أو دجاج"], desc: extras, price: 12.5 },
    { num: 12, name: ["Pitaleipä", "Pita", "خبز بيتا"], desc: extras, price: 11.5 },
    { num: 13, name: ["Kanashawarma", "Chicken shawarma", "شاورما دجاج"], desc: ["Kana, valkosipulikerma, suolakurkku, ranskalaiset", "Chicken, garlic cream, pickles, fries", "دجاج، كريمة ثوم، مخلل، بطاطس"], price: 10.5 },
    { num: 14, name: ["Kebab-annos", "Kebab plate", "طبق كباب"], desc: sides, price: 11.5 },
    { num: 15, name: ["Kana döner tai kanafilee", "Chicken döner or fillet plate", "دونر دجاج أو فيليه"], desc: sides, price: 11.5 },
    { num: 16, name: ["Kanakori, 4 kpl", "Chicken basket, 4 pcs", "سلة دجاج، 4 قطع"], desc: ["Ranskalaiset, mozzarellatikut, sipulirenkaat", "Fries, mozzarella sticks, onion rings", "بطاطس، أصابع موزاريلا، حلقات بصل"], price: 12.5 },
  ] },
  { id: "sipit", title: ["Sipit", "Wings", "أجنحة دجاج"], items: [
    { num: 17, name: ["Sipit, 10 kpl", "Wings, 10 pcs", "أجنحة، 10 قطع"], desc: wings, price: 10.5 },
    { num: 18, name: ["Sipit, 16 kpl", "Wings, 16 pcs", "أجنحة، 16 قطعة"], desc: wings, price: 14.5 },
    { num: 19, name: ["Sipit, 20 kpl", "Wings, 20 pcs", "أجنحة، 20 قطعة"], desc: wings, price: 17.5 },
  ] },
  { id: "burgerit", title: ["Burgerit", "Burgers", "برغر"], items: [
    { num: 20, name: ["Burger-annos", "Burger plate", "طبق برغر"], desc: ["180 g pihvi, sipuli, tomaatti. Ateriana +3,00 €", "180 g patty, onion, tomato. As a meal +3.00 €", "قرص 180 غ، بصل، طماطم. كوجبة +3.00 €"], price: 11.5 },
    { num: 21, name: ["Kanaburger", "Chicken burger", "برغر دجاج"], desc: ["Ateriana +3,00 €", "As a meal +3.00 €", "كوجبة +3.00 €"], price: 7.5 },
  ] },
];

/** Own pizza: price by number of toppings; every topping after the fourth costs extra. */
export const OWN_PIZZA = {
  regular: [11.5, 12.5, 13.5, 14.5],
  family: [19.5, 21.5, 22.5, 24.5],
  extra: { regular: 1.5, family: 2.5 },
} as const;

export const DOUBLE_MEAT = 5;

export const TOPPINGS: { title: Text; items: Text[] }[] = [
  {
    title: ["Liha ja kana", "Meat and chicken", "لحوم ودجاج"],
    items: [
      ["Kebab", "Kebab", "كباب"],
      ["Pizzasuikale", "Pizza ham strips", "شرائح بيتزا"],
      ["Salami", "Salami", "سلامي"],
      ["Pepperoni", "Pepperoni", "بيبروني"],
      ["Jauheliha", "Minced beef", "لحم مفروم"],
      ["Kana", "Chicken", "دجاج"],
      ["Kanapekoni", "Chicken bacon", "بيكون دجاج"],
    ],
  },
  {
    title: ["Merenelävät", "Seafood", "مأكولات بحرية"],
    items: [
      ["Katkarapu", "Shrimp", "روبيان"],
      ["Simpukka", "Mussel", "بلح البحر"],
      ["Savulohi", "Smoked salmon", "سلمون مدخن"],
    ],
  },
  {
    title: ["Vihannekset", "Vegetables", "خضار"],
    items: [
      ["Jalapeño", "Jalapeño", "هالابينو"],
      ["Sipuli", "Onion", "بصل"],
      ["Tomaatti", "Tomato", "طماطم"],
      ["Kirsikkatomaatti", "Cherry tomato", "طماطم كرزية"],
      ["Tuore herkkusieni", "Fresh mushroom", "فطر طازج"],
      ["Tuore paprika", "Bell pepper", "فلفل طازج"],
      ["Vihreä pepperoni", "Green chilli pepper", "فلفل أخضر حار"],
      ["Suolakurkku", "Pickle", "مخلل"],
      ["Oliivi", "Olive", "زيتون"],
      ["Jäävuorisalaatti", "Iceberg lettuce", "خس"],
      ["Ananas", "Pineapple", "أناناس"],
    ],
  },
  {
    title: ["Juustot", "Cheeses", "أجبان"],
    items: [
      ["Mozzarella", "Mozzarella", "موزاريلا"],
      ["Vuohenjuusto", "Goat cheese", "جبن ماعز"],
      ["Cheddar", "Cheddar", "شيدر"],
      ["Juustokuutio", "Cubed cheese", "مكعبات جبن"],
    ],
  },
  {
    title: ["Kastikkeet", "Sauces", "صلصات"],
    items: [
      ["Smetana", "Sour cream", "كريمة حامضة"],
      ["Majoneesi", "Mayonnaise", "مايونيز"],
      ["Talon majoneesi", "House mayo", "مايونيز البيت"],
      ["BBQ-kastike", "BBQ sauce", "صوص باربكيو"],
      ["Tacokastike", "Taco sauce", "صوص تاكو"],
      ["Valkokastike", "White sauce", "صوص أبيض"],
      ["Pesto", "Pesto", "بيستو"],
      ["Valkosipulikerma", "Garlic cream", "كريمة ثوم"],
      ["Tahini", "Tahini", "طحينة"],
      ["Mango", "Mango", "مانجو"],
      ["Hot-kastike", "Hot sauce", "صوص حار"],
    ],
  },
  {
    title: ["Lisäkkeet", "On top", "إضافات"],
    items: [
      ["Kananmuna", "Egg", "بيض"],
      ["Ranskalaiset", "Fries", "بطاطس مقلية"],
      ["Rucola", "Rocket", "جرجير"],
    ],
  },
];
