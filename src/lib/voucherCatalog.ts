// Ajándékutalványok a weboldalon. Az azonosítók és az árak egyeznek a Kinga Stúdió katalógusával
// (kinga-studio-live/src/vouchers-catalog.mjs); a fizetendő összeget mindig a Stúdió határozza meg.
// `code`: hol van a képen az „Utalvány sorszáma:” felirat vége (a kép szélességének és magasságának %-ában),
// ide kerül a vásárlás után a sorszám.

export type VoucherCollection = 'karacsony' | 'altalanos';

export interface Voucher {
  id: string;
  collection: VoucherCollection;
  title: string;
  price: number;
  validityMonths: number;
  image: string;
  width: number;
  height: number;
  valueVoucher: boolean;
  description: string;
  code: { x: number; y: number };
}

const XMAS = { width: 2000, height: 647 };
const GENERAL = { width: 1920, height: 1080 };

export const voucherCollections: { id: VoucherCollection; title: string; intro: string }[] = [
  { id: 'karacsony', title: 'Karácsonyi ajándékutalványok', intro: 'Ünnepi kiadású utalványok – azonnal, nyomtatható formában, hogy a fa alá is kerülhessen.' },
  { id: 'altalanos', title: 'Ajándékutalványok', intro: 'Születésnapra, évfordulóra vagy csak úgy – egész évben.' },
];

export const vouchers: Voucher[] = [
  { id: 'xmas-szemoldok-100', collection: 'karacsony', title: 'Szemöldöktetoválás', price: 100000, validityMonths: 6, image: 'karacsony-szemoldok-100.webp', ...XMAS, valueVoucher: true, code: { x: 82.6, y: 94.6 },
    description: 'Szemöldöktetoválásra 100 000 Ft értékben. A technikát – szálas microblading, púderes ombre vagy kombinált microshading – a konzultáción Kinga a megajándékozott arcához és bőréhez választja ki.' },
  { id: 'xmas-microblading-80', collection: 'karacsony', title: 'Microblading szemöldöktetoválás', price: 80000, validityMonths: 6, image: 'karacsony-microblading-80.webp', ...XMAS, valueVoucher: false, code: { x: 82.6, y: 94.6 },
    description: 'Ultravékony, kézzel húzott szálak, amelyek a természetes szemöldökszálak növekedési irányát követik – a legtermészetesebb hatásért.' },
  { id: 'xmas-ajak-120', collection: 'karacsony', title: 'Ajaktetoválás', price: 120000, validityMonths: 6, image: 'karacsony-ajak-120.webp', ...XMAS, valueVoucher: false, code: { x: 82.6, y: 94.6 },
    description: 'Ombre Lips a diszkrét kontúrért és természetes volumenért, vagy teljes satír / Lip Blush az egyenletes, ragyogó tónusért.' },
  { id: 'xmas-sminktetovalas-100', collection: 'karacsony', title: 'Sminktetoválás – értékutalvány', price: 100000, validityMonths: 6, image: 'karacsony-sminktetovalas-100.webp', ...XMAS, valueVoucher: true, code: { x: 76.5, y: 94.4 },
    description: 'Bármelyik sminktetoválásra beváltható 100 000 Ft értékben: szemöldök, szemhéj vagy ajak. A legjobb választás, ha a megajándékozott maga dönti el, mire használja.' },
  { id: 'xmas-szemhej-100', collection: 'karacsony', title: 'Szemhéjtetoválás', price: 100000, validityMonths: 6, image: 'karacsony-szemhej-100.webp', ...XMAS, valueVoucher: true, code: { x: 82.6, y: 94.6 },
    description: 'Szemhéjtetoválásra 100 000 Ft értékben – füstös szemhéjkontúr, elegáns tusvonal vagy szempillasűrítés, a szem formájához igazítva.' },

  { id: 'ajak-120', collection: 'altalanos', title: 'Ajaktetoválás', price: 120000, validityMonths: 6, image: 'altalanos-ajak-120.webp', ...GENERAL, valueVoucher: false, code: { x: 76.2, y: 95.6 },
    description: 'Ombre Lips a természetes volumenért, vagy teljes satír / Lip Blush az egyenletes, ragyogó ajakszínért – smink nélkül is üde, ápolt hatás.' },
  { id: 'puderes-szemoldok-90', collection: 'altalanos', title: 'Púderes (ombre) szemöldöktetoválás', price: 90000, validityMonths: 6, image: 'altalanos-puderes-szemoldok-90.webp', ...GENERAL, valueVoucher: false, code: { x: 76.2, y: 95.6 },
    description: 'Lágy, satírszerű porozás, amely púderes, elegánsan kontúrozott, enyhén sminkelt hatást ad.' },
  { id: 'microblading-80', collection: 'altalanos', title: 'Microblading szemöldöktetoválás', price: 80000, validityMonths: 6, image: 'altalanos-microblading-80.webp', ...GENERAL, valueVoucher: false, code: { x: 76.2, y: 95.6 },
    description: 'Kézzel húzott, ultravékony szálak, amelyek a természetes szemöldök növekedési irányát követik.' },
  { id: 'microshading-100', collection: 'altalanos', title: 'Microshading szemöldöktetoválás', price: 100000, validityMonths: 6, image: 'altalanos-microshading-100.webp', ...GENERAL, valueVoucher: false, code: { x: 76.2, y: 95.6 },
    description: 'Kombinált prémium technika: hiperrealisztikus szálak az orrtőnél és lágy, púderes satír a szemöldök testében.' },
  { id: 'szemhej-100', collection: 'altalanos', title: 'Szemhéjtetoválás', price: 100000, validityMonths: 6, image: 'altalanos-szemhej-100.webp', ...GENERAL, valueVoucher: true, code: { x: 76.2, y: 95.6 },
    description: 'Szemhéjtetoválásra 100 000 Ft értékben – füstös szemhéjkontúr, elegáns tusvonal vagy szempillasűrítés, a szem formájához tervezve.' },
  { id: 'profi-sminktanfolyam-990', collection: 'altalanos', title: '100 órás Profi Sminktanfolyam', price: 990000, validityMonths: 12, image: 'altalanos-profi-sminktanfolyam-990.webp', ...GENERAL, valueVoucher: false, code: { x: 72.4, y: 95.6 },
    description: 'A Miskolczi Kinga Makeup Academy 100 órás profi sminkképzése: gyakorlatközpontú oktatás élő modelleken, személyes mentorálás és portfólióépítés. 12 hónapig érvényes.' },
  { id: 'onsminkeles-60', collection: 'altalanos', title: '„Hogyan sminkeljem magam?” – privát önsminkelési kurzus', price: 60000, validityMonths: 6, image: 'altalanos-onsminkeles-60.webp', ...GENERAL, valueVoucher: false, code: { x: 72.4, y: 95.6 },
    description: '3 órás személyre szabott kurzus: bőrápolás, arcforma, a saját neszesszer átnézése, majd közös gyakorlás – az arc egyik felét Kinga készíti, a másikat a megajándékozott festi meg lépésről lépésre.' },
];

export const formatHuf = (value: number) => `${new Intl.NumberFormat('hu-HU').format(value)} Ft`;
