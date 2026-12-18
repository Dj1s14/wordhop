// Skip unsuitable entries and abbreviations seen in generated routes.
for (const term of 'dat wast gook chink titty boobs cocks sexes sexts pee poop poo hell puss teats glans jct fld twp tsp jun mig cen diag cont herm puls dup coom suck snot'.split(' ')) words.delete(term)

// Append puzzles only. Their positions identify saved games.
for (const word of "aching acting alight baffle baking balling basket batter battle beasts beating besting better billing bitten bitter blacks blanks blight blocks boating booked bottle bottom braces brains brands breads breaks bricks bright bundle butter caking calling candle castle cattle chants charms charts cheats checks cheeks cheers chests chicks chucks chunks cleans clears clicks clocks coating cooked cooled costing cracks cranes crates creams dating deeper dinner donut donuts drains dreams drinks drunks eating facing failing faking falling feasts fights filing filler filling filter finger fitted fitter flights foamed forked formed freaks fright gamer gamers gasket giving gleams gleans glides gloves grapes grates gripes groves guests guides guises handle hating heating hooked hunger hunter jacket jingle jungle keeper kicked killer kitten letter lights living locked locker looked losing loving mailing making marked market mating mingle mitten moving nailing nesting nights pacing packed packet paddle parked paving pens picked piling places planes planet planks plants plates plight pocket pooled posing posting prices prides prizes pulled racing raking rating rattle resting rights roamed rocker rocket rolled saddle sailing saving scares scores scream seating selfie setter shades shapes shares sharks shears sheets shells shifts shirts shocks shorts sights singer single sitter skates skills skirts skulls slants slates sleeper sleeps slices slicks slides slight smalls smells smiling snacks snakes socket spaces spades spares sparks speaks spears spells spices spills sports stacks stages stakes stalls stamps stands stares starts states steaks steeps sticks stills stocks stones stores stoves streak stream streets stripes sweeps sweets taking talked talking testing ticked ticket tights tingle traces tracks trails trains trials tricks trucks trunks waffle wailing waiting waking walked walker walking waving wicked wicket wifi winner winter worked worker".split(" ")) words.add(word)
const pairs = `
cold-warm cat-dog lead-gold head-tail love-hate sun-sky hand-foot milk-cake
moon-star ship-boat east-west book-page fish-bird slow-fast star-dust frog-pond
blue-pink sleep-dream train-plane heart-brain smile-frown beach-water grass-green cloud-storm
bat-owl ant-bee fox-hen pig-cow pup-dog eel-cod fly-bug pet-zoo
hot-ice day-sun red-tan wet-dry big-wee old-new sad-joy yes-nay
pen-ink map-key cup-mug bed-nap car-bus jet-van run-jog sit-lay
dig-mud pie-tea ham-egg pea-nut toe-leg ear-eye arm-hip lip-jaw
boy-man one-two six-ten fire-rain snow-heat wind-rain sand-wave tide-moon
lake-pond tree-leaf seed-root bark-wood dirt-rock hill-peak dawn-dusk noon-dark
land-seas lion-bear duck-swan wolf-deer goat-lamb mice-cats bird-nest fish-reef
seal-fish frog-toad bees-hive worm-soil pony-mule crow-hawk salt-lime rice-bean
meat-fish soup-stew pear-plum corn-peas bread-toast beef-pork food-dish chef-cook
soda-milk mint-lime king-duke rich-poor soft-hard tall-tiny wide-thin near-away
open-shut push-pull give-take lost-find true-fake safe-risk calm-wild cool-heat
jump-walk stop-move play-work hide-seek drop-lift ball-goal team-game golf-club
kick-ball swim-pool surf-wave road-trip ship-sail cars-road home-yard door-gate
roof-wall room-hall desk-book note-song band-drum bell-ring gold-coin cash-bank
lock-safe hair-head eyes-face knee-foot shoe-sock coat-vest silk-wool blue-gold
jade-pink black-white green-brown storm-sunny water-flame stone-brick plant-bloom trees-grass
cloud-clear coast-beach frost-steam rocks-sands woods-trail horse-sheep shark-whale snake-mouse
goose-ducks puppy-kitty peach-cream bread-flour toast-jelly spoon-plate sweet-salty laugh-smile
sharp-blunt great-small quick-speed fresh-stale awake-sleep music-dance paint-brush paper-books
write-story class-study learn-teach clock-watch floor-walls wheel-drive truck-train score-point
games-plays beach-shore heart-pulse blood-bones sound-voice shirt-pants socks-shoes dress-skirt
planet-spaces stones-sticks sports-skirts snakes-stocks plants-sharks castle-bottle butter-kitten jacket-rocket
`.trim().split(/\s+/).map(pair => pair.split('-'))

// Index words by their unchanged letters. Each bucket is a set of legal hops.
const buckets = new Map()
function patterns(word) {
 return Array.from(word, (_, i) => word.slice(0,i) + '_' + word.slice(i+1))
}
for (const word of words) {
 for (const pattern of patterns(word)) {
  if (!buckets.has(pattern)) buckets.set(pattern, [])
  buckets.get(pattern).push(word)
 }
}
const preferred = new Set('cord card ward warm cot dot bat bit bet bed bad bag big bog dog dig fig fog log leg let lay day dry way win wet hat hot pot pop top too toy ton ten tin pin pan can man mat sat fat fan fun run rug mug tug tag tap nap map cap cup cut cat cow how now low bow bun sun son key hen men pen den net not nod rod red rid rip zip tip sit fit hit hut hop hip lip lid kid did hid had has hay pay say may bay boy buy bug bus bar car jar far war wag rag rat ran van vet vat yet yes eat tea bee see eye ice pie tie lie die dip mud dad pig wig fig bag beg gig got get gas gap lap clap trap trip cook book look hook took good wood food foot fool cool heat heal head held hold told toll tall tail fall ball hall hill fill bill bell belt sell well wall walk talk work worm form foam'.split(' '))
const neighbors = new Map()
function nextWords(word) {
 if (!neighbors.has(word)) {
  const choices = patterns(word).flatMap(pattern => buckets.get(pattern))
  choices.sort((x,y)=>Number(preferred.has(y))-Number(preferred.has(x)))
  neighbors.set(word,choices)
 }
 return neighbors.get(word)
}
function route(start, goal) {
 if (!words.has(start) || !words.has(goal) || start.length !== goal.length) return
 const queue = [start], previous = new Map([[start, null]])
 for (const word of queue) {
  if (word === goal) {
   const result = []
   for (let step = goal; step; step = previous.get(step)) result.unshift(step)
   return result
  }
  // Prefer familiar alternatives when several next hops are available.
  for (const next of nextWords(word)) {
    if (previous.has(next)) continue
    previous.set(next, word)
    queue.push(next)
   }
 }
}
const $=id=>document.getElementById(id),icon=d=>'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="'+d+'"/></svg>'
const icons={help:'M22 12a10 10 0 1 1-20 0 10 10 0 1 1 20 0 M9 9a3 3 0 1 1 4 3q-1 0-1 2 M12 17h.01',stats:'M3 20V10h5v10z M10 20V4h5v16z M17 20v-7h4v7z',prev:'M15 5l-7 7 7 7',next:'M9 5l7 7-7 7',undo:'M9 5l-6 6 6 6 M4 11h10q7 0 7 8',reset:'M4 10a8 8 0 1 1 1 7 M4 4v6h6',hint:'M9 17c0-4-4-4-4-9a7 7 0 0 1 14 0c0 5-4 5-4 9zM10 21h4'}
for(let [id,d] of Object.entries(icons))$(id).innerHTML=icon(d)+(['undo','reset','hint'].includes(id)?id[0].toUpperCase()+id.slice(1):'')
let save={index:0,best:{},runs:{}}
try {
 const data = JSON.parse(localStorage.wordhop1)
 if (Number.isInteger(data?.index) && pairs[data.index]) save.index = data.index
 pairs.forEach(([start,goal],i)=>{
  const best = data?.best?.[i]
  if (Number.isSafeInteger(best) && best > 0) save.best[i]=best
  const run = data?.runs?.[i]
  if (Array.isArray(run) && run[0]===start && run.every((w,j)=>
   words.has(w) && w.length===start.length && (!j || (run[j-1]!==goal &&
    [...w].filter((c,k)=>c!==run[j-1][k]).length===1)))) save.runs[i]=run
 })
} catch {}
function persist(){try{localStorage.wordhop1=JSON.stringify(save)}catch{}}
let index,a,b,path,par,input='',solution
const won=()=>path.at(-1)===b
function load(i){
 index=save.index=(i+pairs.length)%pairs.length
 ;[a,b]=pairs[index];solution=route(a,b);par=solution.length-1
 path=save.runs[index]??[a];input=''
 $('num').textContent='Puzzle '+String(index+1).padStart(2,'0')+' / '+pairs.length
 $('start').textContent=a;$('goal').textContent=b
 draw();persist()
}
function draw(message='',error=false){
 $('moves').textContent=path.length-1
 $('shortest').textContent=par
 $('best').textContent=save.best[index] || '—'
 $('chain').innerHTML=path.length>1?path.map((w,i)=>i===path.length-1?'<mark>'+w+'</mark>':w).join(' › '):''
 $('chain').scrollTop=$('chain').scrollHeight
 $('tiles').innerHTML=Array.from(a,(_,i)=>'<div class="tile '+(i===input.length&&!won()?'active':'')+'">'+((won()?b:input)[i]||'')+'</div>').join('')
 $('msg').style.color=error?'#a32b22':''
 $('msg').textContent=message||(won()?'Solved! Press Enter for the next puzzle.':'Change one letter in '+path.at(-1).toUpperCase()+'. Type your word and press Enter.')
 $('hint').innerHTML=won()?'Next puzzle':icon(icons.hint)+'Hint'
 save.runs[index]=path
}
function modal(title,content,action='Close',cb=null){
 $('popup').innerHTML='<h2>'+title+'</h2>'+content+'<button id="close">'+action+'</button>'
 $('close').onclick=()=>{$('popup').close();cb?.()}
 $('popup').showModal()
}
function key(k){
 if(won()){if(k==='Enter')load(index+1);return}
 if(k==='Backspace'){input=input.slice(0,-1);draw();return}
 if(k==='Enter'){
 let last=path.at(-1)
 if(input.length!==a.length)return draw('Enter a '+a.length+'-letter word.',true)
 let problem=[...last].filter((c,i)=>input[i]!==c).length!==1?'Change exactly one letter in '+last.toUpperCase()+'.':!words.has(input)?input.toUpperCase()+' isn’t in the word list.':''
 if(problem){input='';return draw(problem,true)}
 path.push(input);input=''
 if(won()){
 let n=path.length-1
 save.best[index]=Math.min(save.best[index]||Infinity,n)
 modal(n===par?'Perfect hop!':'Puzzle solved!','<p>'+path.join(' → ').toUpperCase()+'</p><p>'+n+' moves · Shortest '+par+'</p>','Next puzzle',()=>load(index+1))
 }
 draw();persist();return
 }
 if(/^[a-z]$/i.test(k)&&input.length<a.length){input+=k.toLowerCase();draw()}
}
for(let row of ['QWERTYUIOP','ASDFGHJKL','ZXCVBNM']){
 let div=document.createElement('div');div.className='keys'
 for(let k of (row[0]=='Z'?['Backspace',...row,'Enter']:[...row])){
 let btn=document.createElement('button');btn.innerHTML=k==='Backspace'?icon('M9 5h13v14H9l-7-7z M12 9l6 6m0-6-6 6'):k.toUpperCase()
 btn.setAttribute('aria-label',k)
 if(k.length>1)btn.className='special '+k.toLowerCase()
 btn.onclick=()=>key(k);div.append(btn)
 }
 $('keyboard').append(div)
}
document.addEventListener('keydown',e=>{
 if($('popup').open||e.altKey||e.ctrlKey||e.metaKey)return
 if(e.key==='Enter'&&e.target.matches('button:focus-visible')&&!input)return
 if(['Enter','Backspace'].includes(e.key)||/^[a-z]$/i.test(e.key)){e.preventDefault();key(e.key)}
})
$('hint').onclick=()=>{
 if(won())return load(index+1)
 let w=path.at(-1),i=solution.indexOf(w)
 input=i>=0?solution[i+1]:route(w,b)[1]
 draw('Try '+input.toUpperCase()+'. Press Enter to play it.')
}
$('reset').onclick=()=>{path=[a];input='';draw();persist()}
$('undo').onclick=()=>{if(input)input='';else if(path.length>1)path.pop();draw();persist()}
$('prev').onclick=()=>load(index-1)
$('next').onclick=()=>load(index+1)
$('help').onclick=()=>modal('How to play','<p>Reach the goal by changing one letter at a time. Keep the letters in order and type the entire new word. Press Enter to submit.</p><p><b>CAT → COT → DOT → DOG</b></p><p>Every word must be in the game’s English word list. Try to match the shortest route. Select the puzzle number to filter puzzles or pick one at random. Hint fills in a possible next word. Undo clears your entry or takes back a move.</p><a href="credits.txt" target="_blank">Word list credits</a><p></p>')
$('num').onclick = $('stats').onclick = () => {
 modal('Choose a puzzle', `
  <p>${Object.keys(save.best).length} of ${pairs.length} solved on this browser</p>
  <div id="filters">
   <select id="lengthFilter" aria-label="Word length">
    <option value="">All lengths</option>
    ${[3,4,5,6].map(n=>`<option value="${n}">${n} letters</option>`).join('')}
   </select>
   <label><input type="checkbox" id="unfinished"> Unsolved only</label>
  </div>
  <button id="random">Surprise me</button>
  <div id="list"></div>`)
 const choose = i => { $('popup').close(); load(i) }
 function refresh() {
  const list = $('list'), options = []
  list.replaceChildren()
  const size = Number($('lengthFilter').value)
  pairs.forEach(([start,goal], i) => {
   if ((size && start.length !== size) || ($('unfinished').checked && save.best[i])) return
   options.push(i)
   const button = document.createElement('button')
   button.textContent = (i+1) + ' · ' + start + ' → ' + goal
   if (save.best[i]) {
    button.textContent += ' ✓'
    button.className = 'solved'
   }
   if (i===index) button.setAttribute('aria-current','true')
   button.onclick = () => choose(i)
   list.append(button)
  })
  list.scrollTop = 0
  if (!options.length) list.textContent = 'All solved! Try another length.'
  $('random').disabled = !options.length
  $('random').onclick = () => {
   const pool = options.length>1 ? options.filter(i=>i!==index) : options
   choose(pool[Math.floor(Math.random()*pool.length)])
  }
 }
 $('lengthFilter').onchange = $('unfinished').onchange = refresh
 refresh()
}
load(save.index)
