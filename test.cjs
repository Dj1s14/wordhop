// Run with node test.cjs. Minimal DOM for exercising game logic without a browser.
const fs = require('node:fs'), vm = require('node:vm'), assert = require('node:assert/strict')
const localStorage = {wordhop1:JSON.stringify({index:0,runs:{0:['cold','cord']},best:{1:3}})}
const elements = {}
function element(){
 return {style:{},children:[],setAttribute(){},append(child){this.children.push(child)},
 replaceChildren(){this.children=[]},close(){this.open=false},showModal(){this.open=true}}
}
const document = {createElement:element,addEventListener(){},getElementById:id=>elements[id]??=element()}
const source = ['words.js','game.js'].map(file=>fs.readFileSync(__dirname+'/'+file,'utf8')).join('\n;')
vm.runInNewContext(source+'\n;('+function test(){
 assert.equal(path.at(-1),'cord')
 assert.equal(save.best[1],3)
 $('undo').onclick()
 for(const invalid of ['cold','waxy','zold']){
  for(const c of invalid)key(c)
  key('Enter')
  assert.equal(path.length,1)
 }
 assert.equal(new Set(pairs.map(pair=>[...pair].sort().join())).size,200)
 assert.equal(pairs.length,200)
 $('num').onclick()
 $('lengthFilter').value='6'
 $('lengthFilter').onchange()
 assert.equal($('list').children.length,8)
 $('random').onclick()
 assert.equal(a.length,6)
 console.log(words.size, [3,4,5,6].map(n=>pairs.filter(([a])=>a.length===n).length))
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
 assert.equal(Object.keys(JSON.parse(localStorage.wordhop1).best).length,200)
 $('stats').onclick()
 $('unfinished').checked=true
 $('unfinished').onchange()
 assert.ok($('random').disabled)
 console.log('All 200 puzzles passed.')
}.toString()+')()', {assert,document,localStorage,console,verbose:!!process.env.VERBOSE})
