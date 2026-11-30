/* Quest Complete! language data.
   Student-facing strings follow ENGLISH-MASTER-game-lock-2026-11-27.
   Distractors are generated from that lock (type-a, contrasts, rank walk, mix rule). */
(function (root) {
  'use strict';

  var VERB_ROWS = [
  [1, 'be', 'been', 'was'],
  [2, 'have', 'had', ''],
  [3, 'do', 'done', 'did'],
  [4, 'say', 'said', ''],
  [5, 'go', 'gone', 'went'],
  [6, 'know', 'known', 'knew'],
  [7, 'get', 'got', ''],
  [8, 'like', 'liked', ''],
  [9, 'think', 'thought', ''],
  [10, 'make', 'made', ''],
  [11, 'see', 'seen', 'saw'],
  [12, 'take', 'taken', 'took'],
  [13, 'come', 'come', 'came'],
  [14, 'work', 'worked', ''],
  [15, 'use', 'used', ''],
  [16, 'look', 'looked', ''],
  [17, 'want', 'wanted', ''],
  [18, 'give', 'given', 'gave'],
  [19, 'find', 'found', ''],
  [20, 'need', 'needed', ''],
  [21, 'mean', 'meant', ''],
  [22, 'tell', 'told', ''],
  [23, 'call', 'called', ''],
  [24, 'show', 'shown', 'showed'],
  [25, 'feel', 'felt', ''],
  [26, 'write', 'written', 'wrote'],
  [27, 'try', 'tried', ''],
  [28, 'leave', 'left', ''],
  [29, 'own', 'owned', ''],
  [30, 'point', 'pointed', ''],
  [31, 'help', 'helped', ''],
  [32, 'ask', 'asked', ''],
  [33, 'meet', 'met', ''],
  [34, 'start', 'started', ''],
  [35, 'talk', 'talked', ''],
  [36, 'put', 'put', ''],
  [37, 'become', 'become', 'became'],
  [38, 'live', 'lived', ''],
  [39, 'play', 'played', ''],
  [40, 'include', 'included', ''],
  [41, 'book', 'booked', ''],
  [42, 'let', 'let', ''],
  [43, 'keep', 'kept', ''],
  [44, 'hear', 'heard', ''],
  [45, 'set', 'set', ''],
  [46, 'study', 'studied', ''],
  [47, 'run', 'run', 'ran'],
  [48, 'turn', 'turned', ''],
  [49, 'bring', 'brought', ''],
  [50, 'read', 'read', ''],
  [51, 'pay', 'paid', ''],
  [52, 'hold', 'held', ''],
  [53, 'love', 'loved', ''],
  [54, 'happen', 'happened', ''],
  [55, 'hope', 'hoped', ''],
  [56, 'cost', 'cost', ''],
  [57, 'learn', 'learnt', ''],
  [58, 'present', 'presented', ''],
  [59, 'speak', 'spoken', 'spoke'],
  [60, 'train', 'trained', '']
  ];

  var SENTENCE_ROWS = [
  ['Ken ____ been at the library since three o’clock.', 'has'],
  ['I ____ had this schoolbag for two years.', 'have'],
  ['The students ____ not done the writing task yet.', 'have'],
  ['Mum ____ said no to a new computer game already.', 'has'],
  ['Dad ____ gone to the wet market. He is not at home now.', 'has'],
  ['We ____ known our neighbour, Mrs Lam, for a long time.', 'have'],
  ['May ____ just got a postcard from her cousin.', 'has'],
  ['They ____ always liked drawing more than singing.', 'have'],
  ['He ____ thought of a better title for the story.', 'has'],
  ['Ken and May ____ made a card for Ms Chan already.', 'have'],
  ['____ you ever seen a wild boar in the country park?', 'Have'],
  ['She ____ taken my umbrella by mistake.', 'has'],
  ['My parents ____ just come home from work.', 'have'],
  ['Ms Chan ____ worked at this school since 2019.', 'has'],
  ['Tom ____ used this dictionary since last month.', 'has'],
  ['You ____ not looked at the last page yet.', 'have'],
  ['I ____ wanted a new set of colour pencils since my birthday.', 'have'],
  ['Mum ____ already given me the lunch money.', 'has'],
  ['The children ____ found a lost kitten near the park.', 'have'],
  ['We ____ needed more chairs in the hall since Monday.', 'have'],
  ['This sign ____ meant ‘keep quiet’ since the start of term.', 'has'],
  ['He ____ told the teacher about the broken window already.', 'has'],
  ['My parents ____ called the office twice today.', 'have'],
  ['Ms Chan ____ just shown us a map of Hong Kong.', 'has'],
  ['I ____ felt tired since the morning PE lesson.', 'have'],
  ['Ken ____ written three pages already.', 'has'],
  ['____ they ever tried making mango pudding at home?', 'Have'],
  ['She ____ left her water bottle on the MTR.', 'has'],
  ['They ____ owned that little shop for ten years.', 'have'],
  ['Mr Wong ____ already pointed to the correct exit.', 'has'],
  ['Ken and May ____ helped Mum with the housework today.', 'have'],
  ['You ____ asked that question already.', 'have'],
  ['I ____ never met my uncle from Canada.', 'have'],
  ['The show ____ not started yet.', 'has'],
  ['We ____ talked about the outing for two weeks.', 'have'],
  ['He ____ put the keys on the shoe cabinet already.', 'has'],
  ['May ____ become much faster at swimming this term.', 'has'],
  ['My grandparents ____ lived near the harbour since they retired.', 'have'],
  ['The boys ____ just played a game of table tennis.', 'have'],
  ['Ms Chan ____ included a song in today’s lesson.', 'has'],
  ['Mum ____ already booked a table at the restaurant.', 'has'],
  ['Dad ____ never let us eat ice cream before dinner.', 'has'],
  ['I ____ kept this ticket since the concert.', 'have'],
  ['You ____ not heard the fire-drill bell yet.', 'have'],
  ['She ____ set the table for dinner already.', 'has'],
  ['The students ____ studied the poem since Tuesday.', 'have'],
  ['He ____ run five laps already.', 'has'],
  ['We ____ already turned off the lights in the classroom.', 'have'],
  ['Ken and May ____ brought fruit for the class party.', 'have'],
  ['I ____ read this story twice already.', 'have'],
  ['Mum and Dad ____ paid the MTR fares already.', 'have'],
  ['Ken ____ held the class flag since the parade began.', 'has'],
  ['They ____ loved this park since they were small.', 'have'],
  ['This problem ____ happened twice this week already.', 'has'],
  ['I ____ always hoped to join the school choir.', 'have'],
  ['The school trip ____ cost two hundred dollars already.', 'has'],
  ['You ____ learnt a lot of new words this month.', 'have'],
  ['She ____ just presented her travel diary to the class.', 'has'],
  ['Mr Cheung ____ spoken to our class about road safety.', 'has'],
  ['The runners ____ trained in the park since September.', 'have']
  ];

  var REGULAR = {
    liked: 1, worked: 1, used: 1, looked: 1, wanted: 1, needed: 1, called: 1,
    tried: 1, owned: 1, pointed: 1, helped: 1, asked: 1, started: 1, talked: 1,
    lived: 1, played: 1, included: 1, booked: 1, studied: 1, turned: 1, loved: 1,
    happened: 1, hoped: 1, presented: 1, trained: 1
  };

  var CONTRAST = {
    be: ['gone'],
    go: ['been'],
    do: ['made'],
    make: ['done'],
    see: ['looked', 'shown'],
    show: ['seen'],
    come: ['gone'],
    write: ['read'],
    read: ['written'],
    speak: ['talked'],
    talk: ['spoken'],
    know: ['thought'],
    think: ['known'],
    get: ['given'],
    give: ['got'],
    take: ['brought'],
    bring: ['taken'],
    say: ['told'],
    tell: ['said'],
    leave: ['put'],
    learn: ['known'],
    feel: ['thought']
  };

  /* Every locked-60 base has comic wells:
     l1-<base>-{incomplete|complete}-well-{1232x336|1848x444}.png
     and l2-<base>-result-well-* copied from the complete well.
     Level 1 options are the 2026-11-29 lock (same-verb forms, including invented spellings). */

  /* Measured signboard boxes on the painted maps. Visible board = hit target.
     1280: [x, y, w, h] on map-overview-1280x800.png
     1920: same on map-overview.png
     Island-name signs are not places and are not listed. */
  var PLACES = [
    { slug: 'harbour', name: 'Harbour', route: 1, level: 1, box: { 1280: [59, 270, 193, 42], 1920: [94, 346, 278, 60] } },
    { slug: 'market', name: 'Market', route: 2, level: 1, box: { 1280: [122, 167, 176, 43], 1920: [190, 192, 251, 61] } },
    { slug: 'ferry-pier', name: 'Ferry Pier', route: 3, level: 1, box: { 1280: [86, 446, 229, 50], 1920: [136, 610, 329, 71] } },
    { slug: 'beach', name: 'Beach', route: 4, level: 1, box: { 1280: [132, 610, 157, 42], 1920: [202, 855, 227, 61] } },
    { slug: 'park', name: 'Park', route: 5, level: 1, box: { 1280: [404, 519, 134, 43], 1920: [610, 720, 192, 61] } },
    { slug: 'school', name: 'School', route: 6, level: 1, box: { 1280: [417, 130, 167, 42], 1920: [630, 135, 241, 61] } },
    { slug: 'hill', name: 'Hill', route: 1, level: 2, box: { 1280: [744, 119, 113, 43], 1920: [1120, 120, 161, 61] } },
    { slug: 'farm', name: 'Farm', route: 2, level: 2, box: { 1280: [831, 168, 139, 40], 1920: [1250, 194, 200, 58] } },
    { slug: 'library', name: 'Library', route: 3, level: 2, box: { 1280: [927, 366, 187, 50], 1920: [1397, 490, 267, 71] } },
    { slug: 'sports-ground', name: 'Sports Ground', route: 4, level: 2, box: { 1280: [920, 224, 301, 49], 1920: [1389, 278, 433, 70] } },
    { slug: 'country-park', name: 'Country Park', route: 5, level: 2, box: { 1280: [708, 570, 285, 50], 1920: [1070, 798, 410, 71] } },
    { slug: 'village', name: 'Village', route: 6, level: 2, box: { 1280: [1050, 466, 182, 50], 1920: [1582, 640, 258, 70] } }
  ];

  function isRegular(form) {
    return !!REGULAR[form];
  }

  function buildDistractors(verbs, index) {
    var verb = verbs[index];
    var correct = verb.pp;
    var chosen = [];
    if (verb.typeA) chosen.push(verb.typeA);
    (CONTRAST[verb.base] || []).forEach(function (form) {
      if (chosen.length >= 3) return;
      if (form !== correct && chosen.indexOf(form) < 0 && form !== 'have' && form !== 'has') {
        chosen.push(form);
      }
    });
    var walk = [];
    var n = verbs.length;
    var k;
    for (k = 0; k < n; k++) {
      var form = verbs[(index + 1 + k) % n].pp;
      if (form === correct || form === 'have' || form === 'has') continue;
      walk.push(form);
    }
    walk.forEach(function (form) {
      if (chosen.length >= 3) return;
      if (chosen.indexOf(form) < 0) chosen.push(form);
    });
    function mixOk(forms) {
      var reg = false;
      var irr = false;
      forms.forEach(function (form) {
        if (isRegular(form)) reg = true;
        else irr = true;
      });
      return reg && irr;
    }
    if (!mixOk(chosen)) {
      var lastB = -1;
      var i;
      for (i = chosen.length - 1; i >= 0; i--) {
        if (!verb.typeA || chosen[i] !== verb.typeA) { lastB = i; break; }
      }
      var hasReg = chosen.some(isRegular);
      var wantReg = !hasReg;
      var startAt = 0;
      if (lastB >= 0) {
        var at = walk.indexOf(chosen[lastB]);
        if (at >= 0) startAt = at + 1;
      }
      var blocked = {};
      chosen.forEach(function (form) { blocked[form] = 1; });
      var order = walk.slice(startAt).concat(walk.slice(0, startAt));
      var repl = null;
      order.forEach(function (form) {
        if (repl) return;
        if (lastB >= 0 && form === chosen[lastB]) return;
        if (blocked[form]) return;
        if (isRegular(form) === wantReg) repl = form;
      });
      if (repl && lastB >= 0) chosen[lastB] = repl;
    }
    return chosen.slice(0, 3);
  }

  var verbs = VERB_ROWS.map(function (row, index) {
    return { rank: row[0], base: row[1], pp: row[2], typeA: row[3] || '', index: index };
  });

  var LOCKED_L1 = [
  { options: ['was', 'been', 'were', 'beed'], answer: 1 },
  { options: ['haved', 'haded', 'haven', 'had'], answer: 3 },
  { options: ['done', 'did', 'does', 'doed'], answer: 0 },
  { options: ['sayed', 'says', 'said', 'say'], answer: 2 },
  { options: ['went', 'gone', 'goes', 'goed'], answer: 1 },
  { options: ['known', 'knew', 'knows', 'knowed'], answer: 0 },
  { options: ['getted', 'gets', 'get', 'got'], answer: 3 },
  { options: ['likes', 'like', 'liked', 'likked'], answer: 2 },
  { options: ['thinked', 'thought', 'thinks', 'think'], answer: 1 },
  { options: ['made', 'maked', 'makes', 'make'], answer: 0 },
  { options: ['saw', 'sees', 'seed', 'seen'], answer: 3 },
  { options: ['took', 'taked', 'taken', 'takes'], answer: 2 },
  { options: ['come', 'came', 'comes', 'comed'], answer: 0 },
  { options: ['workt', 'worked', 'work', 'works'], answer: 1 },
  { options: ['use', 'uses', 'useed', 'used'], answer: 3 },
  { options: ['looks', 'look', 'looked', 'lookd'], answer: 2 },
  { options: ['wanted', 'wants', 'want', 'wantted'], answer: 0 },
  { options: ['gave', 'given', 'gives', 'gived'], answer: 1 },
  { options: ['finded', 'finds', 'find', 'found'], answer: 3 },
  { options: ['needs', 'need', 'needed', 'needded'], answer: 2 },
  { options: ['meaned', 'meant', 'means', 'mean'], answer: 1 },
  { options: ['told', 'telled', 'tells', 'tell'], answer: 0 },
  { options: ['calls', 'call', 'calld', 'called'], answer: 3 },
  { options: ['showed', 'shows', 'shown', 'showen'], answer: 2 },
  { options: ['feeled', 'felt', 'feels', 'feel'], answer: 1 },
  { options: ['written', 'wrote', 'writes', 'writed'], answer: 0 },
  { options: ['tryed', 'tries', 'tried', 'try'], answer: 2 },
  { options: ['leaved', 'leaves', 'leave', 'left'], answer: 3 },
  { options: ['owns', 'owned', 'own', 'ownd'], answer: 1 },
  { options: ['pointed', 'points', 'point', 'pointted'], answer: 0 },
  { options: ['helpt', 'help', 'helped', 'helps'], answer: 2 },
  { options: ['asks', 'askt', 'ask', 'asked'], answer: 3 },
  { options: ['meeted', 'met', 'meets', 'meet'], answer: 1 },
  { options: ['started', 'starts', 'start', 'startd'], answer: 0 },
  { options: ['talks', 'talk', 'talked', 'talkt'], answer: 2 },
  { options: ['putted', 'puts', 'puted', 'put'], answer: 3 },
  { options: ['become', 'became', 'becomes', 'becomed'], answer: 0 },
  { options: ['lives', 'lived', 'live', 'livd'], answer: 1 },
  { options: ['plaied', 'play', 'plays', 'played'], answer: 3 },
  { options: ['includes', 'include', 'included', 'includeed'], answer: 2 },
  { options: ['booked', 'books', 'book', 'bookd'], answer: 0 },
  { options: ['letted', 'let', 'lets', 'leted'], answer: 1 },
  { options: ['keeped', 'keeps', 'keep', 'kept'], answer: 3 },
  { options: ['heared', 'hears', 'heard', 'hear'], answer: 2 },
  { options: ['set', 'setted', 'sets', 'seted'], answer: 0 },
  { options: ['studyed', 'studied', 'studies', 'study'], answer: 1 },
  { options: ['ran', 'runs', 'runned', 'run'], answer: 3 },
  { options: ['turnned', 'turn', 'turned', 'turnd'], answer: 2 },
  { options: ['bringed', 'brought', 'brings', 'bring'], answer: 1 },
  { options: ['read', 'readed', 'reads', 'red'], answer: 0 },
  { options: ['payed', 'pays', 'paid', 'pay'], answer: 2 },
  { options: ['holded', 'holds', 'hold', 'held'], answer: 3 },
  { options: ['loves', 'loved', 'love', 'lovd'], answer: 1 },
  { options: ['happened', 'happens', 'happen', 'happenned'], answer: 0 },
  { options: ['hopes', 'hope', 'hoped', 'hopeed'], answer: 2 },
  { options: ['costed', 'costs', 'costd', 'cost'], answer: 3 },
  { options: ['learns', 'learnt', 'learn', 'learnted'], answer: 1 },
  { options: ['presented', 'presents', 'present', 'presentd'], answer: 0 },
  { options: ['spoke', 'speaks', 'spoken', 'speaked'], answer: 2 },
  { options: ['trains', 'trainned', 'train', 'trained'], answer: 3 }
];

  var items = verbs.map(function (verb, index) {
    var sent = SENTENCE_ROWS[index];
    var locked = LOCKED_L1[index];
    var aux = sent[1];
    return {
      rank: verb.rank,
      base: verb.base,
      pp: verb.pp,
      typeA: verb.typeA,
      options: locked.options.slice(),
      answer: locked.answer,
      sentence: sent[0],
      aux: aux,
      cap: aux.charAt(0) === 'H',
      art: verb.base
    };
  });

  function questionsFor(route) {
    var start = (route - 1) * 10;
    var out = [];
    var i;
    for (i = 0; i < 10; i++) {
      if (items[start + i].art) out.push(items[start + i]);
    }
    return out;
  }

  function boxesOverlap(a, b) {
    return a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  }

  function selfTest() {
    var errors = [];
    if (items.length !== 60 || LOCKED_L1.length !== 60) errors.push('expected 60 items');
    var letters = [];
    var haveCount = 0;
    var hasCount = 0;
    items.forEach(function (item, index) {
      var locked = LOCKED_L1[index];
      if (item.options.join('|') !== locked.options.join('|')) errors.push(item.base + ' options drifted');
      if (item.answer !== locked.answer) errors.push(item.base + ' answer index drifted');
      var set = {};
      item.options.forEach(function (form) {
        if (set[form]) errors.push(item.base + ' duplicate ' + form);
        set[form] = 1;
        if (/^(have|has)$/i.test(form)) errors.push(item.base + ' auxiliary option ' + form);
        if (form === 'gotten' || form === 'learned') errors.push(item.base + ' banned form ' + form);
      });
      if (item.options.length !== 4) errors.push(item.base + ' option count');
      if (item.options[item.answer] !== item.pp) errors.push(item.base + ' answer is not locked participle');
      if (item.options.indexOf(item.pp) !== item.answer) errors.push(item.base + ' participle repeated');
      if (!item.art) errors.push(item.base + ' missing art');
      letters.push('ABCD'[item.answer]);
      if (item.sentence.indexOf('____') < 0) errors.push(item.base + ' missing blank');
      if (/gotten|learned/.test(item.sentence)) errors.push(item.base + ' american form in sentence');
      var key = item.aux.toLowerCase();
      if (key === 'have') haveCount++;
      else if (key === 'has') hasCount++;
      else errors.push(item.base + ' bad aux ' + item.aux);
      if (item.cap !== (item.sentence.indexOf('____') === 0)) errors.push(item.base + ' cap flag');
    });
    var i;
    for (i = 1; i < letters.length; i++) {
      if (letters[i] === letters[i - 1]) errors.push('correct letter repeats at ' + (i + 1));
    }
    if (haveCount !== 32 || hasCount !== 28) errors.push('aux counts ' + haveCount + '/' + hasCount);
    var learn = items[56];
    if (learn.base !== 'learn' || learn.pp !== 'learnt' || learn.options.join('|') !== 'learns|learnt|learn|learnted') errors.push('learn lock');
    var get = items[6];
    if (get.base !== 'get' || get.pp !== 'got' || get.options.indexOf('gotten') >= 0) errors.push('get lock');
    if (items[49].pp !== 'read' || items[49].options.join('|') !== 'read|readed|reads|red') errors.push('read lock');
    var know = items[5];
    if (know.base !== 'know' || know.pp !== 'known' || !know.art) errors.push('know lock');
    if (items[10].options.join('|') !== 'saw|sees|seed|seen' || items[10].answer !== 3) errors.push('see example');
    function qCount(route) { return questionsFor(route).length; }
    [1, 2, 3, 4, 5, 6].forEach(function (route) {
      if (qCount(route) !== 10) errors.push('route ' + route + ' count ' + qCount(route));
    });
    if (questionsFor(1)[5].base !== 'know') errors.push('harbour should include know');
    ['1280', '1920'].forEach(function (key) {
      var limit = key === '1280' ? [1280, 800] : [1920, 1080];
      var i2, j2;
      for (i2 = 0; i2 < PLACES.length; i2++) {
        var box = PLACES[i2].box[key];
        if (box[0] < 0 || box[1] < 0 || box[0] + box[2] > limit[0] || box[1] + box[3] > limit[1]) {
          errors.push(PLACES[i2].slug + ' outside ' + key);
        }
        for (j2 = i2 + 1; j2 < PLACES.length; j2++) {
          if (boxesOverlap(box, PLACES[j2].box[key])) {
            errors.push('overlap ' + key + ' ' + PLACES[i2].slug + ' ' + PLACES[j2].slug);
          }
        }
      }
    });
    var names = PLACES.map(function (p) { return p.name; });
    ['Harbour', 'Market', 'Ferry Pier', 'Beach', 'Park', 'School', 'Hill', 'Farm', 'Library', 'Sports Ground', 'Country Park', 'Village'].forEach(function (name) {
      if (names.indexOf(name) < 0) errors.push('missing place ' + name);
    });
    return errors;
  }

  root.QC = {
    items: items,
    places: PLACES,
    item: function (route, qIndex) { return items[(route - 1) * 10 + qIndex]; },
    questions: questionsFor,
    selfTest: selfTest
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
