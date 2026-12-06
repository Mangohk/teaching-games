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
    lived: 1, played: 1, included: 1, booked: 1, studied: 1, turned: 1,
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
  { options: ['was', 'beed', 'been', 'ben'], answer: 2 },
  { options: ['had', 'haved', 'haded', 'hadn'], answer: 0 },
  { options: ['did', 'done', 'doed', 'don'], answer: 1 },
  { options: ['sayed', 'sayd', 'sed', 'said'], answer: 3 },
  { options: ['went', 'goed', 'gone', 'gon'], answer: 2 },
  { options: ['known', 'knew', 'knowed', 'knon'], answer: 0 },
  { options: ['getted', 'got', 'goted', 'gott'], answer: 1 },
  { options: ['likked', 'likeed', 'likt', 'liked'], answer: 3 },
  { options: ['thinked', 'thoght', 'thought', 'thinkt'], answer: 2 },
  { options: ['made', 'maked', 'maded', 'madde'], answer: 0 },
  { options: ['saw', 'seen', 'seed', 'sen'], answer: 1 },
  { options: ['took', 'taked', 'takn', 'taken'], answer: 3 },
  { options: ['came', 'comed', 'come', 'comen'], answer: 2 },
  { options: ['worked', 'workt', 'workd', 'workked'], answer: 0 },
  { options: ['useed', 'used', 'uset', 'ussed'], answer: 1 },
  { options: ['lookd', 'lookt', 'lookked', 'looked'], answer: 3 },
  { options: ['wantted', 'wantid', 'wanted', 'wantd'], answer: 2 },
  { options: ['given', 'gave', 'gived', 'givn'], answer: 0 },
  { options: ['finded', 'found', 'foundd', 'foun'], answer: 1 },
  { options: ['needded', 'needid', 'needd', 'needed'], answer: 3 },
  { options: ['meaned', 'ment', 'meant', 'meannt'], answer: 2 },
  { options: ['told', 'telled', 'tolt', 'telld'], answer: 0 },
  { options: ['calld', 'called', 'calt', 'callled'], answer: 1 },
  { options: ['showed', 'showen', 'showd', 'shown'], answer: 3 },
  { options: ['feeled', 'feeld', 'felt', 'feltt'], answer: 2 },
  { options: ['written', 'wrote', 'writed', 'writen'], answer: 0 },
  { options: ['tryed', 'tried', 'tryd', 'tryied'], answer: 1 },
  { options: ['leaved', 'leaft', 'leavd', 'left'], answer: 3 },
  { options: ['ownd', 'ownt', 'owned', 'ownned'], answer: 2 },
  { options: ['pointed', 'pointted', 'pointd', 'pointid'], answer: 0 },
  { options: ['helpt', 'helped', 'helpd', 'helpet'], answer: 1 },
  { options: ['askt', 'askd', 'askked', 'asked'], answer: 3 },
  { options: ['meeted', 'mett', 'met', 'meted'], answer: 2 },
  { options: ['started', 'startd', 'startted', 'startid'], answer: 0 },
  { options: ['talkt', 'talked', 'talkd', 'talkked'], answer: 1 },
  { options: ['putted', 'puted', 'putten', 'put'], answer: 3 },
  { options: ['became', 'becomed', 'become', 'becomen'], answer: 2 },
  { options: ['lived', 'livd', 'liveed', 'livved'], answer: 0 },
  { options: ['plaied', 'played', 'playd', 'playyed'], answer: 1 },
  { options: ['includeed', 'includded', 'includd', 'included'], answer: 3 },
  { options: ['bookd', 'bookt', 'booked', 'bookked'], answer: 2 },
  { options: ['let', 'letted', 'leted', 'letten'], answer: 0 },
  { options: ['keeped', 'kept', 'keept', 'keppt'], answer: 1 },
  { options: ['heared', 'hearred', 'heerd', 'heard'], answer: 3 },
  { options: ['setted', 'seted', 'set', 'setten'], answer: 2 },
  { options: ['studied', 'studyed', 'studdied', 'studyd'], answer: 0 },
  { options: ['ran', 'run', 'runned', 'rund'], answer: 1 },
  { options: ['turnned', 'turnd', 'turnt', 'turned'], answer: 3 },
  { options: ['bringed', 'brougt', 'brought', 'bringt'], answer: 2 },
  { options: ['read', 'readed', 'red', 'readen'], answer: 0 },
  { options: ['payed', 'paid', 'payd', 'paied'], answer: 1 },
  { options: ['holded', 'helded', 'holt', 'held'], answer: 3 },
  { options: ['happened', 'happenned', 'happend', 'happnd'], answer: 0 },
  { options: ['hopeed', 'hoped', 'hopd', 'hopet'], answer: 1 },
  { options: ['costed', 'costd', 'costen', 'cost'], answer: 3 },
  { options: ['learnted', 'learnd', 'learnt', 'learntt'], answer: 2 },
  { options: ['presented', 'presentd', 'presentted', 'presentid'], answer: 0 },
  { options: ['spoke', 'spoken', 'speaked', 'spokn'], answer: 1 },
  { options: ['trainned', 'traind', 'trainet', 'trained'], answer: 3 }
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
      if (!items[start + i]) break;
      if (items[start + i].art) out.push(items[start + i]);
    }
    return out;
  }

  function boxesOverlap(a, b) {
    return a[0] < b[0] + b[2] && a[0] + a[2] > b[0] && a[1] < b[1] + b[3] && a[1] + a[3] > b[1];
  }

  function selfTest() {
    var errors = [];
    if (items.length !== 59 || LOCKED_L1.length !== 59) errors.push('expected 59 items');
    if (items.some(function (item) { return item.base === 'love'; })) errors.push('love must be absent');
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
    if (haveCount !== 31 || hasCount !== 28) errors.push('aux counts ' + haveCount + '/' + hasCount);
    var learn = items[55];
    if (learn.base !== 'learn' || learn.pp !== 'learnt' || learn.options.join('|') !== 'learnted|learnd|learnt|learntt') errors.push('learn lock');
    var get = items[6];
    if (get.base !== 'get' || get.pp !== 'got' || get.options.indexOf('gotten') >= 0) errors.push('get lock');
    if (items[49].pp !== 'read' || items[49].options.join('|') !== 'read|readed|red|readen') errors.push('read lock');
    var know = items[5];
    if (know.base !== 'know' || know.pp !== 'known' || !know.art) errors.push('know lock');
    if (items[4].base !== 'go' || items[4].options.join('|') !== 'went|goed|gone|gon' || items[4].answer !== 2) errors.push('go lock');
    if (items[10].options.join('|') !== 'saw|seen|seed|sen' || items[10].answer !== 1) errors.push('see lock');
    function qCount(route) { return questionsFor(route).length; }
    [1, 2, 3, 4, 5].forEach(function (route) {
      if (qCount(route) !== 10) errors.push('route ' + route + ' count ' + qCount(route));
    });
    if (qCount(6) !== 9) errors.push('route 6 count ' + qCount(6));
    var route6 = questionsFor(6).map(function (item) { return item.base; }).join(',');
    if (route6 !== 'pay,hold,happen,hope,cost,learn,present,speak,train') errors.push('route 6 verbs ' + route6);
    if (questionsFor(1)[5].base !== 'know') errors.push('harbour should include know');
    var seq1 = [0,1,2,3,4,5,6,7,8,9].map(function (q) { return modeFor(1, q); }).join(',');
    if (seq1 !== 'choose,drag,balloons,choose,drag,balloons,choose,drag,balloons,choose') errors.push('route1 modes ' + seq1);
    var seq2 = [0,1,2,3,4,5,6,7,8,9].map(function (q) { return modeFor(2, q); }).join(',');
    if (seq2 !== 'drag,balloons,choose,drag,balloons,choose,drag,balloons,choose,drag') errors.push('route2 modes ' + seq2);
    var seq3 = [0,1,2,3,4,5,6,7,8,9].map(function (q) { return modeFor(3, q); }).join(',');
    if (seq3 !== 'balloons,choose,drag,balloons,choose,drag,balloons,choose,drag,balloons') errors.push('route3 modes ' + seq3);
    if (modeFor(5, 0) !== 'drag' || modeFor(6, 0) !== 'balloons') errors.push('route offset');
    [1, 2, 3, 4, 5, 6].forEach(function (route) {
      var counts = { choose: 0, drag: 0, balloons: 0 };
      var q;
      for (q = 0; q < questionsFor(route).length; q++) {
        var modeName = modeFor(route, q);
        if (!counts.hasOwnProperty(modeName)) errors.push('unknown mode ' + modeName);
        else counts[modeName] += 1;
      }
      if (counts.choose < 3 || counts.drag < 3 || counts.balloons < 3) errors.push('uneven ' + route);
    });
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

  var MODE_ORDER = ['choose', 'drag', 'balloons'];
  function modeFor(route, qIndex) {
    var offset = (route - 1) % 3;
    return MODE_ORDER[(offset + qIndex) % 3];
  }

  root.QC = {
    items: items,
    places: PLACES,
    item: function (route, qIndex) {
      var start = (route - 1) * 10;
      if (qIndex < 0 || !items[start + qIndex]) return null;
      return items[start + qIndex];
    },
    questions: questionsFor,
    mode: modeFor,
    hasResult: {be:1,become:1,book:1,bring:1,come:1,do:1,find:1,get:1,give:1,happen:1,have:1,help:1,include:1,keep:1,let:1,like:1,look:1,make:1,mean:1,need:1,own:1,pay:1,play:1,point:1,present:1,put:1,read:1,say:1,set:1,show:1,speak:1,study:1,take:1,tell:1,think:1,train:1,try:1,turn:1,use:1,work:1,write:1},
    selfTest: selfTest
  };
})(typeof globalThis !== 'undefined' ? globalThis : this);
