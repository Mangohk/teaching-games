/* UNLOCKED DRAFT — not a locked question bank.
   Source: English Master draft, 6 Dec 2026
   (ENGLISH-MASTER-mixed-tenses-rpg-draft-2026-12-06.md).
   Wording, option order, and which items appear in which battle
   are placeholders. Swap this file when English Master locks a bank.

   The draft has 20 items, not a full set for 12 battles, so pools
   below reuse those items. That reuse is intentional for this
   playable skeleton. Do not treat it as the final syllabus.

   Draft items 7 and 17 are written here in the one-blank form the
   draft itself allows. No extra items were invented.

   Separate product from Quest Complete!. Do not copy that game's
   present-perfect bank into this list. */
(function (root) {
  var QUESTIONS = [
    {
      id: "d01",
      tense: "simple-present",
      stem: "Ken ______ to the castle on foot every day.",
      options: ["is walking", "walked", "walks", "will walk"],
      answer: 2,
      model: "Ken walks to the castle on foot every day."
    },
    {
      id: "d02",
      tense: "simple-present",
      stem: "Water ______ at 100 degrees Celsius.",
      options: ["boiled", "boils", "is boiling", "has boiled"],
      answer: 1,
      model: "Water boils at 100 degrees Celsius."
    },
    {
      id: "d03",
      tense: "simple-present",
      stem: "The shop ______ at nine o'clock every morning.",
      options: ["has opened", "is opening", "opened", "opens"],
      answer: 3,
      model: "The shop opens at nine o'clock every morning."
    },
    {
      id: "d04",
      tense: "simple-past",
      stem: "May ______ her grandma last Sunday.",
      options: ["has visited", "visited", "is visiting", "visits"],
      answer: 1,
      model: "May visited her grandma last Sunday."
    },
    {
      id: "d05",
      tense: "simple-past",
      stem: "The knight ______ a golden key two days ago.",
      options: ["has found", "finds", "found", "will find"],
      answer: 2,
      model: "The knight found a golden key two days ago."
    },
    {
      id: "d06",
      tense: "simple-past",
      stem: "They ______ the forest late last night.",
      options: ["leave", "have left", "are leaving", "left"],
      answer: 3,
      model: "They left the forest late last night."
    },
    {
      id: "d07",
      tense: "present-perfect",
      stem: "Ken has just ______ a map of the forest.",
      options: ["found", "finds", "will find", "is finding"],
      answer: 0,
      model: "Ken has just found a map of the forest."
    },
    {
      id: "d08",
      tense: "present-perfect",
      stem: "The children ______ the gate yet.",
      options: ["did not open", "have not opened", "are not opening", "will not open"],
      answer: 1,
      model: "The children have not opened the gate yet."
    },
    {
      id: "d09",
      tense: "present-perfect",
      stem: "I ______ this sword since I was ten.",
      options: ["had", "am having", "have had", "will have"],
      answer: 2,
      model: "I have had this sword since I was ten."
    },
    {
      id: "d10",
      tense: "simple-future",
      stem: "We ______ the country tomorrow.",
      options: ["saved", "have saved", "are saving", "will save"],
      answer: 3,
      model: "We will save the country tomorrow."
    },
    {
      id: "d11",
      tense: "simple-future",
      stem: "Look at those dark clouds. It ______ rain soon.",
      options: ["rains", "rained", "is going to", "has rained"],
      answer: 2,
      model: "Look at those dark clouds. It is going to rain soon."
    },
    {
      id: "d12",
      tense: "simple-future",
      stem: "I think the king ______ us later.",
      options: ["helps", "will help", "helped", "has helped"],
      answer: 1,
      model: "I think the king will help us later."
    },
    {
      id: "d13",
      tense: "present-continuous",
      stem: "Look! The wizard ______ over the castle.",
      options: ["flies", "flew", "has flown", "is flying"],
      answer: 3,
      model: "Look! The wizard is flying over the castle."
    },
    {
      id: "d14",
      tense: "present-continuous",
      stem: "They ______ the river at the moment.",
      options: ["cross", "are crossing", "crossed", "have crossed"],
      answer: 1,
      model: "They are crossing the river at the moment."
    },
    {
      id: "d15",
      tense: "present-continuous",
      stem: "She ______ her armour right now.",
      options: ["puts on", "put on", "is putting on", "has put on"],
      answer: 2,
      model: "She is putting on her armour right now."
    },
    {
      id: "d16",
      tense: "present-continuous",
      stem: "Listen! The horse ______ this way now.",
      options: ["comes", "came", "is coming", "has come"],
      answer: 2,
      model: "Listen! The horse is coming this way now."
    },
    {
      id: "d17",
      tense: "present-perfect",
      stem: "Dad has already ______ the tickets for the quest.",
      options: ["bought", "buys", "will buy", "is buying"],
      answer: 0,
      model: "Dad has already bought the tickets for the quest."
    },
    {
      id: "d18",
      tense: "simple-past",
      stem: "The queen ______ a letter to the knight yesterday.",
      options: ["has sent", "sent", "is sending", "sends"],
      answer: 1,
      model: "The queen sent a letter to the knight yesterday."
    },
    {
      id: "d19",
      tense: "simple-present",
      stem: "The guards ______ the gate every night.",
      options: ["are closing", "closed", "have closed", "close"],
      answer: 3,
      model: "The guards close the gate every night."
    },
    {
      id: "d20",
      tense: "simple-future",
      stem: "Next Monday the children ______ the old tower.",
      options: ["climbed", "have climbed", "will climb", "climb"],
      answer: 2,
      model: "Next Monday the children will climb the old tower."
    }
  ];

  /* Provisional place names, enemy names, and map positions.
     Not locked. Enemy art, map art, and backgrounds are still placeholders.
     Hearts: road and castle fights 5, Apprentice's Camp 8, Wizard's Throne 10.
     Pools mix all five tenses and are at least as long as the heart total,
     because each correct answer removes one enemy heart. */
  var BATTLES = [
    {
      id: "old-bridge",
      name: "Old Bridge",
      lines: ["Old Bridge"],
      region: "road",
      enemy: "imp",
      enemyName: "Mischief Imp",
      hearts: 5,
      bg: "road-a",
      prop: "bridge",
      x: 14,
      y: 76,
      label: "below",
      questions: ["d01", "d04", "d07", "d10", "d13", "d02", "d05", "d16"]
    },
    {
      id: "mill-lane",
      name: "Mill Lane",
      lines: ["Mill Lane"],
      region: "road",
      enemy: "golem",
      enemyName: "Stone Golem",
      hearts: 5,
      bg: "road-b",
      prop: "mill",
      x: 26,
      y: 62,
      label: "left",
      questions: ["d03", "d06", "d08", "d12", "d14", "d19", "d18", "d11"]
    },
    {
      id: "river-crossing",
      name: "River Crossing",
      lines: ["River", "Crossing"],
      region: "road",
      enemy: "sprite",
      enemyName: "Storm Sprite",
      hearts: 5,
      bg: "road-a",
      prop: "boat",
      x: 38,
      y: 50,
      label: "left",
      questions: ["d02", "d05", "d09", "d20", "d15", "d01", "d06", "d17"]
    },
    {
      id: "watchtower",
      name: "Watchtower",
      lines: ["Watchtower"],
      region: "road",
      enemy: "imp",
      enemyName: "Mischief Imp",
      hearts: 5,
      bg: "road-b",
      prop: "flag",
      x: 46,
      y: 38,
      label: "left",
      questions: ["d03", "d04", "d08", "d10", "d16", "d19", "d18", "d12"]
    },
    {
      id: "stone-gate",
      name: "Stone Gate",
      lines: ["Stone", "Gate"],
      region: "road",
      enemy: "golem",
      enemyName: "Stone Golem",
      hearts: 5,
      bg: "camp",
      prop: "gate",
      x: 54,
      y: 28,
      label: "right",
      questions: ["d19", "d06", "d07", "d11", "d14", "d01", "d05", "d20"]
    },
    {
      id: "apprentice-camp",
      name: "Apprentice's Camp",
      lines: ["Apprentice's", "Camp"],
      region: "road",
      enemy: "apprentice",
      enemyName: "Wizard's Apprentice",
      hearts: 8,
      bg: "camp",
      prop: "campfire",
      x: 64,
      y: 16,
      label: "left",
      questions: ["d01", "d04", "d07", "d10", "d13", "d03", "d06", "d09", "d12", "d15"]
    },
    {
      id: "outer-wall",
      name: "Outer Wall",
      lines: ["Outer", "Wall"],
      region: "castle",
      enemy: "book",
      enemyName: "Cursed Book",
      hearts: 5,
      bg: "castle",
      prop: "ivy",
      x: 73,
      y: 30,
      label: "above",
      questions: ["d02", "d18", "d08", "d20", "d16", "d03", "d05", "d11"]
    },
    {
      id: "courtyard",
      name: "Courtyard",
      lines: ["Courtyard"],
      region: "castle",
      enemy: "sprite",
      enemyName: "Storm Sprite",
      hearts: 5,
      bg: "castle",
      prop: "fountain",
      x: 86,
      y: 42,
      label: "right",
      questions: ["d19", "d04", "d17", "d12", "d14", "d01", "d06", "d10"]
    },
    {
      id: "great-hall",
      name: "Great Hall",
      lines: ["Great Hall"],
      region: "castle",
      enemy: "imp",
      enemyName: "Mischief Imp",
      hearts: 5,
      bg: "hall",
      prop: "candle",
      x: 74,
      y: 54,
      label: "left",
      questions: ["d03", "d05", "d09", "d11", "d15", "d19", "d18", "d20"]
    },
    {
      id: "spell-library",
      name: "Spell Library",
      lines: ["Spell", "Library"],
      region: "castle",
      enemy: "book",
      enemyName: "Cursed Book",
      hearts: 5,
      bg: "library",
      prop: "books",
      x: 88,
      y: 64,
      label: "left",
      questions: ["d01", "d06", "d07", "d12", "d13", "d03", "d04", "d08"]
    },
    {
      id: "tower-stairs",
      name: "Tower Stairs",
      lines: ["Tower", "Stairs"],
      region: "castle",
      enemy: "golem",
      enemyName: "Stone Golem",
      hearts: 5,
      bg: "hall",
      prop: "stairs",
      x: 70,
      y: 78,
      label: "below",
      questions: ["d19", "d05", "d17", "d10", "d16", "d02", "d18", "d11"]
    },
    {
      id: "wizard-throne",
      name: "Wizard's Throne",
      lines: ["Wizard's", "Throne"],
      region: "castle",
      enemy: "wizard",
      enemyName: "Dark Wizard",
      hearts: 10,
      bg: "throne",
      prop: "hourglass",
      x: 94,
      y: 16,
      label: "left",
      final: true,
      questions: ["d01", "d03", "d04", "d06", "d07", "d08", "d10", "d12", "d13", "d14", "d16", "d20"]
    }
  ];

  root.RPG_DRAFT = {
    questions: QUESTIONS,
    battles: BATTLES
  };
})(window);
