/* Extra cards, game codes and in-page dialogs for The Conversation Deck.
   Loaded before the page's main script; functions here use its globals at call time. */

const MORE_CATEGORIES = {
  barstool:  { label: "At the Bar", color: "#7A5320" },
  table:     { label: "At the Table", color: "#A34A28" },
  toybox:    { label: "Toy Box", color: "#B03A6B" },
  soundtrack:{ label: "Soundtrack", color: "#4B3F8F" },
  whatif:    { label: "What If", color: "#1F6E8C" },
  storytime: { label: "Story Time", color: "#5F6B2D" },
  slowburn:  { label: "Slow Burn", color: "#8E1F3C" },
};

/* [question, follow-up] */
const MORE_CARDS = {
  barstool: [
    ["Pick two strangers in the room. What brought them here tonight?", "Give them names and a happy ending."],
    ["If you ran this place for one night, what would you change first?", "What would you never touch?"],
    ["Describe my personality as a drink order.", "What is the garnish, and why?"],
    ["Which seat in this room is the best one, and why is it not ours?", "If it opens up, do we move?"],
    ["Invent a house rule for every bar we visit from now on.", "What is the penalty for breaking it?"],
    ["What is the best thing a bartender ever made for you?", "Could you describe it well enough to order it again?"],
    ["Rate this place on lighting, music, drinks and people. Four numbers, no explanations.", "Now defend your lowest score."],
    ["What would our bar crawl team be called?", "Design the shirt. Front and back."],
    ["What alias would you use at a speakeasy?", "Use it on me for the next three cards."],
    ["What makes a bar feel hidden, even when it is easy to find?", "Which one of ours did it best?"],
    ["If the walls here could repeat one thing we said tonight, what should it be?", "What should they keep quiet about?"],
    ["What drink have you pretended to like?", "What would you order if nobody were watching?"],
  ],
  table: [
    ["What meal would you use to explain your childhood to me?", "Who made it, and what did the kitchen sound like?"],
    ["Build a three-course dinner from three different places we have eaten.", "Which course would you skip if you had to?"],
    ["What food did you hate at ten and love now?", "What changed your mind?"],
    ["Which cuisine should we learn to cook properly at home?", "Which dish do we start with, and when?"],
    ["What is the best bite you have ever stolen from my plate?", "Did I notice?"],
    ["If our marriage had a signature dish, what would be in it?", "What is the secret ingredient?"],
    ["Who, living or gone, would you add to this table for one hour?", "What would you serve them?"],
    ["What dish would you put up against any restaurant's version?", "Who gets to judge?"],
    ["What was our worst meal out?", "What saved the night, if anything did?"],
    ["Bread, dessert or drinks: which one do you give up for a year?", "What would you miss at the first dinner without it?"],
    ["What is a food rule you will not bend on?", "Who taught it to you?"],
    ["What should we cook for each other's next birthday?", "Agree on it now and shake hands."],
  ],
  toybox: [
    ["Which toy from your childhood would you know by its smell?", "Where did you keep it?"],
    ["Which toy did you break, lose or trade away and still think about?", "What would you pay to have that exact one back?"],
    ["What did the Saturday mornings of your childhood look like?", "What was on, and what was in the bowl?"],
    ["Which toy line had the best commercial?", "Perform it. Ten seconds."],
    ["What would today's kids not believe about how we played?", "What did we get away with?"],
    ["If they made an action figure of me, what are the accessories?", "What does the voice button say?"],
    ["Name the arcade game you would back yourself on against anyone.", "What does the loser between us owe?"],
    ["What was the best present you ever unwrapped?", "What was the best one you ever gave?"],
    ["What is the find you still hope to make on a toy hunt?", "Would you open the box or leave it sealed?"],
    ["Which cartoon character raised you a little?", "What did they teach you?"],
    ["Which board game shows my true character?", "And what does it show about you?"],
    ["If we opened a toy shop, what is in the front window?", "What is behind the counter and not for sale?"],
  ],
  soundtrack: [
    ["Which song takes you straight back to when we met?", "Play the first thirty seconds."],
    ["What was the first album you bought with your own money?", "Does it hold up?"],
    ["Which song do I ruin by singing along?", "Which one do I improve?"],
    ["Pick the entrance music for each other.", "Now make the entrance."],
    ["Which artist would you see live anywhere, any decade?", "What song do they close with?"],
    ["Which song should be banned from every party?", "And which one saves a dying party?"],
    ["What did your house sound like when you were growing up?", "Who controlled the music?"],
    ["What is your cleaning-the-house song?", "Do you perform it when nobody is home?"],
    ["Name a song you know every word to and would rather not admit.", "Prove it. One line."],
    ["Which dance should we finally learn properly?", "Who leads?"],
    ["Which song says something about us that we do not say out loud?", "Which part of it?"],
    ["Build a five-song playlist for tonight, taking turns.", "Vote one song off."],
  ],
  whatif: [
    ["What if we had met ten years earlier?", "Would we have liked each other?"],
    ["What if we had to move to a new city in thirty days?", "What is the first thing you would find there?"],
    ["What if we had one extra room in the house, no rules?", "What is the last thing you would allow in it?"],
    ["What if you could be excellent at one thing by tomorrow morning?", "Who would you show first?"],
    ["What if we swapped lives for a week?", "What would I get wrong by Tuesday?"],
    ["What if we could rewatch one hour of our life together?", "Would you change anything, or just watch?"],
    ["What if we won a year off?", "What would we be sick of by month three?"],
    ["What if they made a film about us?", "What is the scene everybody quotes?"],
    ["What if you could ask your 80-year-old self one question?", "What do you suspect the answer is?"],
    ["What if we had to start a business together tomorrow?", "Who is in charge of what, honestly?"],
    ["What if phones stopped working for a month?", "What would we do on the first evening?"],
    ["What if you could give our younger selves one object from today?", "What would they make of it?"],
  ],
  storytime: [
    ["Tell me a story from before we met that I have not heard.", "What did you leave out just now?"],
    ["Tell the story of the most trouble you got into at school.", "Did you deserve it?"],
    ["Tell two true things and one lie about your twenties.", "Which one do you wish were true?"],
    ["Tell the story of your worst job in under a minute.", "What did it teach you anyway?"],
    ["Tell me about a stranger you still think about.", "What would you say to them now?"],
    ["Tell the story of a time you were completely lost.", "Who or what got you home?"],
    ["Start a story with: we should have turned around. I finish it.", "Which part has really happened to us?"],
    ["Tell the story of the best party you ever went to.", "What time did you get home?"],
    ["Tell me about the first person you had a crush on.", "What would they make of you now?"],
    ["Tell our proposal story as a sports commentator.", "Now give the post-game interview."],
    ["Tell the story of something you nearly bought and did not.", "Relief or regret?"],
    ["Tell the family story that gets bigger every year.", "What is the version that really happened?"],
  ],
  slowburn: [
    ["When did you first want to kiss me?", "What stopped you, or what did not?"],
    ["What do I wear that you always notice?", "Where was I wearing it the first time?"],
    ["Describe our best kiss without using the word kiss.", "Where should the next one be?"],
    ["What is the most romantic place we have ever been by accident?", "Could we find it again?"],
    ["What does a perfect hour alone with me look like?", "What is on the door: a lock or a sign?"],
    ["What do I do that turns an ordinary evening around?", "Do I know I am doing it?"],
    ["Hold my hand until the next card.", "What did you notice?"],
    ["What did you tell your friends about me after we first met?", "What did you keep to yourself?"],
    ["Flirt with me as if tonight were our third date.", "Would you get a fourth?"],
    ["What is a compliment you have been saving?", "Say it again, slower."],
    ["Candlelight, hot tub, dance floor or balcony?", "What are we talking about there?"],
    ["What should we do more often after the lights go down, even if it is just talking?", "Start tonight?"],
  ],
  travel: [
    ["Which city should we give a second chance?", "What would we do differently this time?"],
    ["Plan a 24-hour trip using only a train, a bag and a dinner reservation.", "Who packs the bag?"],
    ["What guided ride or tour should we try next?", "What is the strangest vehicle you would agree to?"],
    ["Which hotel, room or view would you go back to just to sit in?", "What time of day?"],
    ["What is your most useful travel habit, and your most annoying one?", "Now name mine."],
    ["Which trip changed how you see me?", "What did you see?"],
  ],
  appreciate: [
    ["What did I do this year that took more courage than people noticed?", "When did you notice?"],
    ["Which of my habits makes our home run better?", "What would fall apart first without it?"],
    ["What is something I taught you without meaning to?", "When did you last use it?"],
    ["What do you brag about when I am not in the room?", "Brag about it now, to me."],
    ["When did I last make you feel completely understood?", "What did I say or not say?"],
    ["What do you hope I never lose?", "How can you help me keep it?"],
  ],
};

function esc(s){
  return String(s).replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c]));
}

/* ---------- In-page dialogs (browser pop-ups are blocked here) ---------- */
function ask(message, okOnly){
  return new Promise(resolve => {
    const d = document.getElementById('askBox');
    const yes = document.getElementById('askYes'), no = document.getElementById('askNo');
    document.getElementById('askText').textContent = message;
    yes.textContent = okOnly ? 'OK' : 'YES, DO IT';
    no.hidden = !!okOnly;
    const finish = answer => { if(d.open) d.close(); resolve(answer); };
    yes.onclick = () => finish(true);
    no.onclick = () => finish(false);
    d.oncancel = e => { e.preventDefault(); finish(false); }; // Escape or the back gesture
    if(d.open) d.close();
    d.showModal();
  });
}
const tell = message => ask(message, true);

let roomWarned = false;
function warnRoomWrite(){
  if(!roomCode || roomWarned) return;
  roomWarned = true;
  tell("This phone can't save to the room, so the two phones won't stay in sync. The deck's owner needs to give you edit access. Or leave the room and use a Game Code, which works for everyone.");
}

/* ---------- Game codes ----------
   A code fixes the order of the cards, so every phone that enters it deals
   the same deck. Nothing is stored or sent, so no sign-in is needed. */
let codeGame = null; // {code, deck, index}: deck and index are the solo game to return to

function codeHash(str){ // cyrb53
  let a = 0xdeadbeef, b = 0x41c6ce57;
  for(let i = 0; i < str.length; i++){
    const c = str.charCodeAt(i);
    a = Math.imul(a ^ c, 2654435761); b = Math.imul(b ^ c, 1597334677);
  }
  a = Math.imul(a ^ (a >>> 16), 2246822507) ^ Math.imul(b ^ (b >>> 13), 3266489909);
  b = Math.imul(b ^ (b >>> 16), 2246822507) ^ Math.imul(a ^ (a >>> 13), 3266489909);
  return 4294967296 * (2097151 & b) + (a >>> 0);
}

function codeDeck(code){
  const by = (list, key) => list.map(x => [codeHash(code + "|" + key(x)), x]).sort((p, q) => p[0] - q[0]).map(p => p[1]);
  const piles = by([...activeFilters].filter(c => c !== "custom"), c => c)
    .map(cat => by(QUESTIONS.filter(q => q.cat === cat), q => q.text)).filter(p => p.length);
  const out = [];
  for(let i = 0; piles.some(p => i < p.length); i++) piles.forEach(p => { if(i < p.length) out.push(p[i]); });
  return out.length ? out : by(QUESTIONS, q => q.text);
}

function startCodeGame(raw){
  const code = raw.toUpperCase().replace(/[^A-Z0-9]/g, "").slice(0, 12);
  if(!code){ tell("Type a code first. Any word works, as long as both phones use the same one."); return; }
  if(!codeGame) codeGame = { code, deck, index: currentIndex };
  codeGame.code = code;
  activeFilters = new Set(Object.keys(CATEGORIES));
  buildDeck();
  renderRoomUI(); renderFilters(); renderCard();
}

function endCodeGame(){
  if(!codeGame) return;
  deck = codeGame.deck; currentIndex = codeGame.index;
  codeGame = null;
  if(!deck[currentIndex]) buildDeck();
  renderRoomUI(); renderFilters(); renderCard();
}

function goToCard(n){
  if(!codeGame || !Number.isFinite(n)) return;
  currentIndex = Math.min(Math.max(Math.round(n), 1), deck.length) - 1;
  renderCard();
}

function renderCodeUI(){
  document.getElementById('codeSection').hidden = !!roomCode;
  document.getElementById('codeOff').hidden = !!codeGame;
  document.getElementById('codeOn').hidden = !codeGame;
  if(!codeGame) return;
  document.getElementById('codeName').textContent = codeGame.code;
  document.getElementById('codeCard').value = currentIndex + 1;
}

/* ---------- Full list ---------- */
function showDeckList(view, html){
  view.innerHTML = '<button class="secondary" id="copyList">COPY THE LIST</button> <button class="secondary" id="closeList">CLOSE</button>' + html;
  view.classList.add('open');
  document.getElementById('closeList').onclick = () => { view.classList.remove('open'); view.innerHTML = ''; scrollTo(0, 0); };
  document.getElementById('copyList').onclick = async e => {
    const text = [...view.querySelectorAll('h2,h3,li')].map(n => (n.tagName === 'LI' ? '- ' : '\n') + n.textContent).join('\n');
    try{ await navigator.clipboard.writeText(text); e.target.textContent = 'COPIED'; }
    catch(err){ e.target.textContent = 'COPY BLOCKED: SELECT THE TEXT INSTEAD'; }
  };
  view.scrollIntoView();
}

/* ---------- Category shortcuts ---------- */
let pickOnly = false; // the next category tapped becomes the only one

function wireExtras(){
  const on = (id, ev, fn) => document.getElementById(id).addEventListener(ev, fn);
  const input = document.getElementById('codeInput');
  on('codeStart', 'click', () => startCodeGame(input.value));
  on('codeInput', 'keydown', e => { if(e.key === 'Enter') startCodeGame(input.value); });
  on('codeNew', 'click', () => {
    let code = "";
    for(let i = 0; i < 5; i++) code += ROOM_CODE_ALPHABET[Math.floor(Math.random() * ROOM_CODE_ALPHABET.length)];
    input.value = code; startCodeGame(code);
  });
  on('codeBack', 'click', () => goToCard(currentIndex));
  on('codeCard', 'change', e => goToCard(parseFloat(e.target.value)));
  on('codeEnd', 'click', endCodeGame);
  on('catAll', 'click', () => {
    pickOnly = false; document.getElementById('catOne').textContent = 'JUST ONE CATEGORY';
    activeFilters = new Set(Object.keys(CATEGORIES));
    renderFilters(); buildDeck(); renderCard();
  });
  on('catOne', 'click', e => { pickOnly = true; e.target.textContent = 'NOW TAP A CATEGORY'; });
}

function takePickOnly(key){
  if(!pickOnly) return false;
  pickOnly = false; document.getElementById('catOne').textContent = 'JUST ONE CATEGORY';
  activeFilters = new Set([key]);
  return true;
}
