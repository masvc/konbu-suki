/**
 * ガイド記事のアイキャッチ画像をGeminiで生成
 */
import "dotenv/config";
import { GoogleGenAI } from "@google/genai";
import { writeFileSync, existsSync, mkdirSync } from "fs";
import sharp from "sharp";

/** 記事のアイキャッチの寸法。横1200px以上あると Discover で大きく出やすい。 */
const WIDTH = 1200;
const HEIGHT = 675;
/** CLAUDE.md の「全画像200KB以下」に合わせる */
const MAX_BYTES = 200 * 1024;

/**
 * 生成結果を WebP に変換する。
 *
 * 画像モデルが返すのは PNG で、そのまま .webp という名前で保存すると
 * 中身は PNG のまま 2MB を超える。拡張子だけ webp になっていても
 * 変換したことにはならない。
 *
 * 200KB に収まるまで品質を落とす。一定以下にしても収まらない場合は、
 * その時点のものを使う（画質より表示速度を優先する）。
 */
async function toWebp(png: Buffer): Promise<Buffer> {
  const base = sharp(png).resize(WIDTH, HEIGHT, { fit: "cover", position: "centre" });
  for (const quality of [82, 72, 62, 52, 42]) {
    const out = await base.clone().webp({ quality }).toBuffer();
    if (out.length <= MAX_BYTES) return out;
  }
  return base.clone().webp({ quality: 35 }).toBuffer();
}

const API_KEY = process.env.GEMINI_API_KEY;
if (!API_KEY) { console.error("GEMINI_API_KEY missing"); process.exit(1); }
const ai = new GoogleGenAI({ apiKey: API_KEY });

const STYLE = "Minimal, clean food photography style. Deep green and warm amber tones. No text, no letters, no watermarks. Japanese kombu kelp theme. Wide 16:9 aspect ratio. Professional, warm, natural.";

const PROMPTS: Record<string, string> = {
  "sujime-kombu": `${STYLE} On a light wooden table, a ceramic plate of vinegar-cured Pacific saury (sanma) fillets, skin removed, sliced into bite-size pieces with a silvery-pink sheen, topped with finely chopped green onion and thin strips of fresh ginger. Beside the plate, a shallow glass dish holding clear rice vinegar with two thick, stiff, leathery rectangular pieces of dried kombu kelp (dark olive-brown, slightly wavy edges, with a faint white powdery bloom; clearly NOT nori) soaking in it. A small bowl of coarse salt in the background. Soft daylight, calm homely Japanese kitchen mood. No text, no labels, no brand packaging.`,
  "sushi-meshi-kombu": `${STYLE} A wooden sushi rice tub (hangiri) on a light wooden table filled with glossy white vinegared sushi rice, a flat wooden rice paddle resting on the rim. Beside the tub, on a small plate, a thick, stiff, leathery rectangular piece of dried kombu kelp (dark olive-brown, slightly wavy edges, with a faint white powdery bloom on the surface; clearly NOT a thin sheet of nori seaweed), a small glass pitcher of clear rice vinegar and a folded cloth. In the background, a softly blurred plate of colorful chirashi sushi with thin yellow egg strips. Soft daylight, calm homely Japanese kitchen mood. No text, no labels, no brand packaging.`,
  "kohaku-namasu-kombu": `${STYLE} A small lacquered New Year serving box and a small ceramic bowl on a light wooden table with Japanese kohaku namasu: very thin julienned white daikon radish and orange carrot strands in a sweet vinegar dressing, mixed with a few thin dark green-black strips of shredded kombu kelp and a few slivers of yellow yuzu peel. Beside the bowl, a piece of dried kombu on a small plate, a halved yuzu and a pair of chopsticks. Soft winter daylight, quiet Japanese New Year mood. No text, no labels, no brand packaging.`,
  "harihari-zuke": `${STYLE} A small glass jar and a shallow ceramic bowl on a light wooden table with a Japanese pickle (harihari-zuke): pale beige-yellow strands of dried shredded daikon radish, lightly glistening with a soy-vinegar marinade, mixed with thin dark green-black julienned strips of kombu kelp, thin orange carrot strips, and a few small red chili rings. Beside the bowl, a small pile of dry shredded daikon on a plate, a few dried kombu strips and a pair of chopsticks. Soft winter daylight, homely preserved side-dish mood. No text, no labels, no brand packaging.`,
  "asazuke-kombu": `${STYLE} A small shallow ceramic bowl on a light wooden table with Japanese quick-pickled vegetables (asazuke): bite-size pieces of napa cabbage and chunky cut cucumber, lightly glistening, mixed with thin dark green-black strips of kombu kelp. Beside the bowl, a few short dried kombu strips on a small plate and a pair of chopsticks. Fresh, crisp, homely side-dish mood in soft daylight. No text, no labels, no brand packaging, no plastic bags.`,
  "kombu-kinpira": `${STYLE} A small ceramic dish on a light wooden table with a Japanese home-style stir-fried side dish (kinpira): thin dark green-black strips of kombu kelp tossed with thin slices of lotus root and julienned carrot, glossy with sesame oil and soy, sprinkled with white sesame seeds and a little shredded green shiso. A pair of chopsticks beside the dish and a few dried kombu strips on a small plate. Soft daylight, homely side-dish mood. No text, no labels, no brand packaging.`,
  "kizami-kombu-nimono": `${STYLE} A shallow ceramic bowl on a light wooden table filled with a Japanese home-style simmered dish of thin, glossy, dark green-black shredded kombu kelp strands mixed with thin julienned carrot and thin strips of fried tofu (aburaage), lightly glistening with soy-based simmering liquid. Beside the bowl, a small pile of dried shredded kombu strands on a plate and a pair of chopsticks. Soft daylight, homely side-dish mood. No text, no labels, no brand packaging.`,
  "tororo-kombu-onigiri": `${STYLE} A plain ceramic plate on a light wooden table with three round Japanese rice balls (onigiri) completely coated in fluffy, fine, dark brownish-green shredded kombu kelp (kuro tororo kombu) instead of nori seaweed; one rice ball is cut in half showing white rice and a red pickled plum in the center. Beside the plate, a small loose heap of fluffy shredded kombu on a sheet of paper and a cup of green tea. Soft daylight, homely lunchbox mood. No text, no labels, no brand packaging.`,
  "kubu-jushi": `${STYLE} A rustic ceramic rice bowl of Okinawan-style mixed rice on a light wooden table: glossy, lightly soy-tinted cooked rice mixed with fine thin strips of dark green-black kombu kelp, small thin strips of pork belly and slivers of orange carrot. A pair of chopsticks and a small cup of tea beside it, and a few dried shredded kombu strips on a small plate. Bright, warm southern daylight, homely mood. No text, no labels, no brand packaging.`,
  "shiraita-kombu": `${STYLE} A wooden board on a light table with a row of sliced pressed mackerel sushi (oshizushi): rectangular pieces of vinegared rice topped with silvery cured mackerel, each covered by a very thin, semi-transparent pale greenish-white sheet of kelp. Beside it, a few folded thin translucent pale kelp sheets and a small mound of pickled ginger. Soft daylight, calm and clean mood. No text, no labels, no brand packaging.`,
  "senmaizuke-kombu": `${STYLE} A small ceramic plate of Kyoto-style senmaizuke pickles on a light wooden table: very thin, translucent white rounds of large turnip slices overlapping in a fan, with a few fine strips of dark green-black kombu kelp tucked between the slices and a couple of thin red chili rings. Beside it, a whole large round white turnip and a folded sheet of dried kombu. Soft winter daylight, calm and clean mood. No text, no labels, no brand packaging.`,
  "kubu-irichi": `${STYLE} A shallow ceramic bowl of Okinawan kubu irichi on a light wooden table: a generous pile of thin, glossy dark green-black kombu kelp strips stir-fried and simmered until almost dry, mixed with short strips of boiled pork belly, konnyaku, pale fish cake and fried tofu. A pair of chopsticks and a small cup of tea beside it. Bright, warm southern daylight, homely mood. No text, no labels, no brand packaging.`,
  "matsumaezuke": `${STYLE} A small ceramic bowl of Japanese matsumaezuke on a dark wooden table: thin glossy strips of dark kombu kelp and pale dried squid strips tangled together in a little amber soy marinade, a few small golden pieces of herring roe mixed in, a pinch of finely chopped yuzu peel on top. Beside it, a lacquered New Year tray edge and chopsticks. Soft warm light, winter mood. No text, no labels, no brand packaging.`,
  "oden-kombu": `${STYLE} A clay donabe pot of Japanese oden simmering in light golden broth on a wooden table: daikon radish rounds, peeled boiled eggs, triangular konnyaku, fish cakes, and several small knots of dark kombu kelp tied from thin strips. A small dish of yellow mustard beside the pot. Gentle steam, cozy winter evening, soft warm light. No text, no labels, no brand packaging.`,
  "kobujime-arrange": `${STYLE} A Japanese table with three small serving ideas of kombu-cured white fish: a few pieces of nigiri sushi topped with pale cured fish, a small rice bowl topped with sliced cured fish, cubes of avocado and thin threads of nagaimo, and a small dish of ponzu. Beside them, a few thin strips of dark kombu kelp cut from the curing sheet. Overhead, soft natural light, calm and appetizing.`,
  "kombu-oyatsu-guide": `${STYLE} Overhead view of several small plain ceramic dishes on a light wooden table, each holding a different kind of snack kombu: short thick strips of dried kelp, thin dark kelp sticks, small square pieces of reddish vinegared kelp dusted with white powder, and curly dried kelp pieces. No packaging, no brand logos. Afternoon light, relaxed snack time mood.`,
  "oshaburi-kombu": `${STYLE} Close-up of a few short, thick strips of dried kombu kelp for chewing on a small plain ceramic plate, some plain dark green-black and some with a slight reddish plum tint, faint white powder on the surface. No packaging, no brand logos. Simple light wooden table, soft daylight.`,
  "miyako-kombu": `${STYLE} Small flat rectangular pieces of sweet-and-sour vinegared kombu kelp, dark with a fine white powdery coating, arranged loosely on a small plain dish beside a cup of green tea. No packaging, no boxes, no brand logos, no red boxes. Soft warm light, nostalgic snack mood.`,
  "otsumami-kombu": `${STYLE} An evening drinks scene: a small plate of thin dried kombu kelp strips and crisp kelp pieces next to a small glass of sake or beer on a dark wooden counter. No bottles with labels, no brand logos. Warm dim izakaya-style light.`,
  "kombu-diet-oyatsu": `${STYLE} A light, healthy snack scene: a few pieces of dried kombu kelp snack in a small plain bowl, a glass of water, and a small notebook with a pencil (blank pages, no writing) on a bright white table. Calm, clean, balanced mood. No scales, no measuring tapes, no body images.`,
  "kombu-tsukudani": `${STYLE} A small ceramic bowl of homemade kombu tsukudani: glossy dark brown bite-sized squares of simmered kombu kelp, lightly coated in soy-based glaze and topped with a few bonito flakes, next to a bowl of white rice and a pair of chopsticks on a wooden table. A small frying pan in the soft-focus background. Warm natural light, homely Japanese kitchen mood. No text, no labels, no brand packaging.`,
  "kombu-seaweed-types": `${STYLE} Four small ceramic plates side by side on a light wooden table, each holding a different dried seaweed: a folded sheet of dark green-brown dried kombu kelp, a small heap of dried curly wakame, a small heap of thin black dried hijiki sprigs, and a few square sheets of dark dried nori. Soft natural daylight, simple and neat comparison layout, top-down angle. No text, no labels, no brand packaging.`,
  "kombu-life-cycle": `${STYLE} An underwater view of a calm northern sea: long ribbons of brown kombu kelp growing upward from rocks on the sea floor, sunlight filtering down from the surface through clear blue-green water, small young kelp sprouts on the rocks in the foreground. Natural, quiet, documentary mood. No text, no people.`,
  "kombu-cha-uses": `${STYLE} A small ceramic dish of fine pale-green kombu tea powder with a wooden spoon, next to a rice ball (onigiri) and a small bowl of thinly sliced turnip and carrot, and a cup of warm kombu tea with gentle steam. Wooden table, linen cloth, soft natural morning light. No text, no labels, no brand packaging.`,
  "yudofu-kombu": `${STYLE} A clay donabe pot of yudofu on a wooden table: white silken tofu cubes simmering gently in clear broth over a wide sheet of dried kombu kelp laid on the bottom of the pot, a little tororo kombu floating on top. Small dishes of sliced green onion and grated ginger beside it. Steam rising, cozy winter evening, soft warm light.`,
  "toshikoshi-soba-dashi": `${STYLE} A bowl of hot soba noodles in clear brown broth with sliced green onion, on a dark wooden table on a winter night; beside it a small saucepan with a strip of dried kombu kelp soaking in water and a small dish of bonito and mackerel flakes. Warm, quiet New Year's Eve mood, soft lamp light.`,
  "nanakusa-gayu-dashi": `${STYLE} A Japanese earthenware donabe pot of soft rice porridge with chopped spring greens, thin slices of white daikon and pink-red turnip, on a pale linen cloth; beside it a small glass jug of clear pale kombu dashi with a strip of dried kombu kelp resting in it, and a small bundle of fresh green herbs. Overhead, soft winter morning light, calm and simple.`,
  "kombu-processed-foods": `${STYLE} An overhead flat lay of many small Japanese dishes and saucers on a pale linen cloth, each holding a different kombu kelp product: dark glossy salted kelp strips, a fluffy mound of shaved tororo kombu, a translucent sheet of oboro kombu, small tied kelp knots, thin kelp threads, square sheets of white shiraita kelp, a small cup of pale kombu tea. Even soft light, catalogue-like grid composition.`,
  "rausu-kombu": `${STYLE} A broad sheet of dried rausu kombu kelp, warm reddish brown in color and slightly soft-looking, laid diagonally on a dark wooden board, beside a small glass bowl of slightly yellowish rich kombu dashi. Side light showing the wide leaf. Calm, premium mood.`,
  "ma-kombu": `${STYLE} A thick, wide sheet of dried ma-kombu kelp, dark olive green with a gently wavy edge, laid on a pale linen cloth; a cut end facing the camera shows a pale whitish cross-section. A small glass bowl of very clear pale dashi beside it. Soft daylight, refined and clean.`,
  "kombu-katsuo-dashi": `${STYLE} Two small glass bowls of clear Japanese dashi side by side on a pale linen cloth: the left pale and almost colorless with a strip of dried kombu kelp beside it, the right light golden with a small heap of shaved bonito flakes beside it. Overhead, soft natural light, calm comparison composition.`,
  "kobujime-hare": `${STYLE} A festive Japanese table for a new year celebration: a long lacquered platter of thinly sliced kombu-cured sea bream and flounder sashimi fanned in rows, a few sheets of broad dark rausu kombu kelp beside it, small dishes of grated ginger, a sprig of pine and a pair of chopsticks on a rest. Overhead, soft warm light, elegant and calm.`,
  "kombumaki": `${STYLE} Several glossy simmered kombu rolls tied with pale kanpyo gourd strips, some cut in half to show a core of salmon and burdock, arranged in a black lacquered Japanese new year jubako box. Overhead, warm soft light, festive but calm.`,
  "kobujime-salmon": `${STYLE} Slices of kombu-cured salmon sashimi, about one centimeter wide and glossy orange, arranged alternately with slices of camembert cheese on a pale plate, drizzled with olive oil and garnished with a few basil leaves. A sheet of moistened dark kombu kelp lies beside the plate. Overhead, soft natural light.`,
  "kobujime-tai": `${STYLE} Thin slices of kombu-cured sea bream (tai) sashimi with pink-edged white flesh, fanned on a pale plate as a carpaccio with thin rings of red onion, a few radish sprouts and a drizzle of olive oil. A sheet of dark kombu kelp and a whole cured fillet block resting on it beside the plate. Overhead, bright soft light, elegant.`,
  "kobujime-tips": `${STYLE} A cutting board with two small plates side by side: on the left, neat glossy slices of kombu-cured white fish; on the right, a few slices that look slightly firm and darker from over-curing. A sheet of moistened kombu kelp, a small dish of salt and a folded damp cloth beside them. Overhead, soft natural light, instructive comparison.`,
  "kobujime-hirame": `${STYLE} Thin translucent slices of white fish sashimi arranged on a sheet of dark moistened kombu kelp, with a finished plate of sliced kombu-cured fish and a lemon round beside it. Overhead, cool clean light, refined Japanese presentation.`,
  "kobujime-vegetables": `${STYLE} A rehydrated sheet of kombu kelp on a pale plate, topped with thin slices of yamaimo and daikon radish and a few mizuna leaves, a second kombu sheet resting beside it ready to cover. Overhead flat lay, fresh and crisp, soft daylight.`,
  "kobujime-chicken": `${STYLE} Thin pale slices of chicken breast cured between sheets of dark kombu kelp, fanned out on a plate next to a small donabe pot of clear simmering kombu broth for shabu-shabu, chopsticks resting beside. Overhead, warm soft light, homely Japanese table.`,
  "kobujime-iwashi-katsuo": `${STYLE} On a wooden board, a sheet of moistened wide dried kombu kelp (olive brown, wavy edged, thick and leathery, clearly not thin nori seaweed) holding four flat boneless raw sardine fillets (already filleted, no heads, no tails, no whole fish; thin flat pieces of pinkish flesh with a silvery skin edge) next to slices of peeled grilled eggplant; beside it a small dark plate of garlic-glazed pan-fried bonito pieces that are cooked through and opaque, topped with chopped green onion. Overhead, soft natural light, homely Japanese kitchen.`,
  "kobujime-beef": `${STYLE} Thick, leathery, wide sheets of dried kombu kelp (olive brown, wavy edged, with a faint white powder, clearly not thin nori seaweed) on a wooden board, with a few slices of well-done cooked beef that are uniformly grayish-brown all the way through (no pink or red anywhere) resting on one sheet; beside it a small cast-iron pan of well-done seared beef cubes, halved small onions and a few rapeseed blossoms. Overhead, warm soft light, homely Japanese kitchen.`,
  "kobujime": `${STYLE} A sheet of moistened dark kombu kelp on a pale ceramic plate with thin slices of white fish laid across it, a second sheet of kombu being placed on top. Overhead, soft natural light, Japanese kitchen, clean and precise.`,
  "gagome-kombu": `${STYLE} A single piece of dried kombu kelp photographed at a slight angle in raking side light, its surface covered in a distinctive raised lattice texture like woven basketwork. Dark olive green, pale linen background, macro texture detail.`,
  "tororo-oboro": `${STYLE} Two kinds of shaved kombu side by side on a pale linen cloth: a fluffy tangled mound of fine kombu shavings on the left, and a single broad translucent sheet of shaved kombu on the right, thin enough to see through. Overhead flat lay, soft even light, texture comparison.`,
  "kombu-water": `${STYLE} A clear glass bottle of pale golden kombu water with a strip of dried kelp inside, resting on a refrigerator shelf. Cool clean light, minimal, calm.`,
  "how-to-choose-kombu": `${STYLE} Several kinds of dried kombu laid out beside small Japanese bowls and a wooden spoon on a linen cloth, overhead flat lay suggesting choosing by dish.`,
  "kombu-comparison": `${STYLE} Four pieces of dried kombu kelp laid out in a row on a pale linen cloth, clearly different in width, thickness and color from thin pale to broad dark. Overhead flat lay, even soft light, comparison composition.`,
  "kombu-types": `${STYLE} Four different types of dried kombu kelp arranged side by side on a wooden surface, each slightly different in color and thickness. Labels-free comparison layout. From dark thick (rausu) to thin light (rishiri).`,
  "how-to-make-dashi": `${STYLE} A glass pitcher of golden clear kombu dashi stock next to a piece of dried kombu on a clean white surface. Steam rising gently. Simple, instructional cooking atmosphere.`,
  "kombu-nutrition": `${STYLE} A cross-section artistic view of kombu kelp showing internal structure, surrounded by mineral icons (calcium, iron symbols as abstract shapes). Scientific yet warm illustration.`,
  "shiokombu-guide": `${STYLE} A small ceramic bowl of dark shio-kombu (salt kelp) next to a bowl of white rice and chopsticks. Traditional Japanese breakfast setting. Warm morning light.`,
  "kombu-storage": `${STYLE} Dried kombu stored in a glass jar and a wooden box on a kitchen shelf. Clean, organized pantry setting. Preservation theme.`,
  "kombu-recipes": `${STYLE} Multiple dishes featuring kombu arranged in a grid - miso soup, onigiri with tororo kombu, tsukudani on rice, kombu water in a pitcher. Recipe collection overview.`,
  "kombu-history": `${STYLE} Historical Japanese sailing ship (kitamae-bune) on the Sea of Japan with cargo. Vintage map elements in background. Kombu trade route theme. Sepia-tinted warm tones.`,
  "kombu-production": `${STYLE} Aerial view of kombu drying on a beach in Hokkaido. Workers spreading dark kelp on the shore. Blue ocean and green mountains in background. Documentary photography style.`,
};

async function generate(slug: string, prompt: string) {
  const dir = "public/guide";
  const path = `${dir}/${slug}.webp`;
  if (existsSync(path)) { console.log(`  skip ${slug}`); return; }
  if (!existsSync(dir)) mkdirSync(dir, { recursive: true });

  try {
    const res = await ai.models.generateContent({
      model: "gemini-2.5-flash-image",
      contents: [{ role: "user", parts: [{ text: `Generate an image: ${prompt}` }] }],
      config: { responseModalities: ["image", "text"] },
    });
    const parts = res.candidates?.[0]?.content?.parts;
    // parts は Part[] なので推論に任せる
    const img = parts?.find((p) => p.inlineData?.mimeType?.startsWith("image/"));
    if (!img?.inlineData?.data) { console.log(`  FAIL ${slug}`); return; }
    const png = Buffer.from(img.inlineData.data, "base64");
    const buf = await toWebp(png);
    writeFileSync(path, buf);
    console.log(
      `  OK ${slug} (${(png.length / 1024).toFixed(0)}KB PNG → ${(buf.length / 1024).toFixed(0)}KB WebP ${WIDTH}x${HEIGHT})`
    );
  } catch (e) {
    const message = e instanceof Error ? e.message : String(e);
    console.log(`  FAIL ${slug}: ${message.substring(0, 80)}`);
  }
}

async function main() {
  const target = process.argv[2];
  const entries = target ? [[target, PROMPTS[target]]] : Object.entries(PROMPTS);
  console.log(`\nGenerating ${entries.length} guide images\n`);
  for (const [slug, prompt] of entries) {
    if (!prompt) continue;
    await generate(slug, prompt);
    await new Promise(r => setTimeout(r, 3000));
  }
  console.log("\nDone\n");
}
main();
