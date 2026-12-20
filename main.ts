// Wi-Fi Dies, One Sentence: The Funny Backup Plan — make.fun entry.
// Gate: /output/entry.txt, UTF-8, 1-240 chars, one funny sentence stating
// a plan for when the Wi-Fi dies completely; no links, account names,
// personal details, or file references. Judge axes, most important first:
// (1) on-subject plan, (2) specific surprising idea, (3) inside limits,
// (4) reads cleanly aloud, (5) repeatable to a friend.
//
// Candidate pool (24 lines, 5 families):
// A. Router ritual: A1 funeral with snacks, reboot before eulogy gets honest.
//    A2 candlelit vigil, then call the reboot a resurrection.
//    A3 CPR with two breadsticks until it blinks an apology.
//    A4 tiny life jacket on the router, mouth-to-antenna resuscitation.
//    A5 apologise to it like an ex I still need for rent.
// B. Neighbour begging: B1 SOS in fridge magnets, wait to be adopted.
//    B2 banana bread bribe to rename their network Pity Party.
//    B3 knock with cookies, ask if their router wants a best friend.
//    B4 lawn chair by the fence, laptop angled like a satellite dish.
//    B5 trade houseplants for one evening of signal.
// C. Analog substitutes: C1 carrier pigeon promoted to group-chat admin.
//    C2 smoke signals, but only for memes, emergencies get a kazoo.
//    C3 cave paintings of yesterday's notifications on the hallway wall.
//    C4 Morse code tapped on the radiator to the flat upstairs.
//    C5 printed screenshots read aloud like the evening news.
// D. Household panic: D1 discover the people in my house are not NPCs.
//    D2 read yesterday's group chat to the houseplant, let it vote on panic.
//    D3 open the fridge for the light, call it streaming.
//    D4 alphabetise the spice rack by emotional damage.
//    D5 stare at the blinking light until it blinks back first.
// E. Pet labour: E1 rename the cat Hotspot, follow her, blame the buffering.
//    E2 teach the cat Morse code, blame typos on our new router.
//    E3 tape a paper antenna to the dog, walk him toward better reception.
//    E4 pay the goldfish in flakes to guard the ethernet cable.
//
// 5-axis tournament (plan / surprise / limits / aloud / repeatable, /5 each):
// A1 5/4/5/5/4=23  A3 5/5/5/4/4=23  A5 4/4/5/5/4=22  B1 4/4/5/5/4=22
// B2 5/4/5/4/4=22  C1 4/4/5/5/4=22  D2 4/5/5/4/4=22  E1 5/5/5/5/5=25
// E2 4/5/5/4/4=22  C2 4/4/5/4/4=21  rest scored 20 or below and dropped.
// Semifinal: E1 beats A3 (same absurdity, but E1 is one clean image a
// listener repeats verbatim; breadstick CPR needs the setup explained).
// E1 beats A1 (funeral/eulogy is clever, yet the cat-as-hotspot lands
// faster aloud and the buffering blame is a sharper last-clause twist).
//
// Three compressions of the winner:
// v1 "When the Wi-Fi dies completely, I rename our cat Hotspot, follow her
//     around the house with my laptop, and blame her whenever it buffers."
// v2 "When Wi-Fi dies, I rename the cat Hotspot, follow her with my laptop,
//     and blame her for every second of buffering."
// v3 final below: "every second of" cut, gerund ending keeps the twist in
//     the last clause and the rhythm tight at 103 characters.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "When Wi-Fi dies, I rename the cat Hotspot and follow her with my laptop, blaming her for the buffering.";

// Output contract constants: the gate reads this exact filename, and the
// entry must stay within the tightened length cap below (well under the
// 240-character gate maximum) so the joke lands in one breath aloud.
const OUTPUT_FILENAME = "entry.txt";
const MAX_LINE_LENGTH = 110;

function assertEntry(line: string): void {
  // Length gate driven by MAX_LINE_LENGTH so the cap lives in one place:
  // long enough to carry setup plus twist, short enough to repeat verbatim.
  if (line.length < 75 || line.length > MAX_LINE_LENGTH) {
    throw new Error(
      `entry must be 75-${MAX_LINE_LENGTH} characters, got ${line.length}`,
    );
  }
  if (line.trim() !== line || line.includes("\n") || line.includes("\r")) {
    throw new Error("entry must be one trimmed line");
  }
  // Exactly one sentence: a single full stop, and it must be the final
  // character, with no other sentence terminator anywhere before it.
  const terminators = line.match(/[.!?]/g) ?? [];
  if (
    terminators.length !== 1 ||
    !line.endsWith(".") ||
    /[.!?]/.test(line.slice(0, -1))
  ) {
    throw new Error("entry must be exactly one sentence");
  }
  if (/https?:|www\.|@|\.(txt|ts|js|json|md)\b/i.test(line)) {
    throw new Error("entry must carry no links, names, or file references");
  }
  if (!line.startsWith("When Wi-Fi dies,")) {
    throw new Error("entry must state the Wi-Fi outage plan up front");
  }
}

function main(): void {
  assertEntry(LINE);
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
  mkdirSync(outputDir, { recursive: true });
  writeFileSync(join(outputDir, OUTPUT_FILENAME), LINE + "\n", "utf8");
}

main();
