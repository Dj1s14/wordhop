// Run with node test.cjs. Minimal DOM for exercising game logic without a browser.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict')
const localStorage = {wordhop1:JSON.stringify({index:0,runs:{0:['cold','cord']},best:{1:3}})}
const elements = {}
function element(){
 return {style:{},children:[],setAttribute(){},append(child){this.children.push(child)},
 replaceChildren(){this.children=[]},close(){this.open=false},showModal(){this.open=true}}
}
const document = {createElement:element,addEventListener(){},getElementById:id=>elements[id]??=element()}
const source = ['words.js','puzzles.js','game.js'].map(file=>fs.readFileSync(__dirname+'/'+file,'utf8')).join('\n;')
vm.runInNewContext(source+'\n;('+function test(){
 $("popup").close()
 assert.equal(path.at(-1),'cord')
 assert.equal(save.best[1],3)
 $('undo').onclick()
 for(const invalid of ['cold','waxy','zold']){
  for(const c of invalid)key(c)
  key('Enter')
  assert.equal(path.length,1)
 }
 assert.equal(new Set(pairs.map(pair=>[...pair].sort().join())).size,2000)
 assert.equal(pairs.length,2000)
 $('num').onclick()
 $('lengthFilter').value='6'
 $('lengthFilter').onchange()
 assert.equal($('list').children.length,40)
 $('random').onclick()
 assert.equal(a.length,6)
 advance()
 assert.equal(a.length,6)
 level=0
 function solve(){
  while(!won()){$('hint').onclick();key('Enter')}
  $('popup').close()
 }
 daily()
 solve()
 assert.equal(currentStreak(),1)
 daily()
 assert.ok(won())
 $('reset').onclick()
 solve()
 assert.equal(profile.days,1)
 for(let size=3;size<=8;size++){
  unlimited(size)
  assert.equal(a.length,size)
  assert.ok(par>=3)
  solve()
 }
 assert.equal(profile.wins,6)
 assert.equal(save.best[1],3)
 assert.equal(Object.keys(save.best).length,1)
 assert.deepEqual(byLength.map(group=>group.length),[250,500,500,400,250,100])
 console.log(words.size, [3,4,5,6,7,8].map(n=>pairs.filter(([a])=>a.length===n).length))
 pairs.forEach(([start,goal],i)=>{
  load(i)
  assert.equal(a,start)
  assert.equal(b,goal)
  assert.ok(par>0)
  for(let j=0;j<par;j++){
   $('hint').onclick()
   assert.ok(words.has(input))
   assert.equal([...input].filter((c,k)=>path.at(-1)[k]!==c).length,1)
   key('Enter')
  }
  assert.ok(won())
  assert.equal(save.best[i],par)
  assert.ok($('popup').open)
  if(verbose) console.log(path.join(' '))
  $('close').onclick()
 })
 assert.equal(index,0)
 assert.equal(Object.keys(JSON.parse(localStorage.wordhop1).best).length,2000)
 $('stats').onclick()
 $('unfinished').checked=true
 $('unfinished').onchange()
 assert.ok($('random').disabled)
 console.log('All 2000 puzzles passed.')
}.toString()+')()', {assert,document,localStorage,console,verbose:!!process.env.VERBOSE})
