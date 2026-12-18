const frog=['   ###    ###   ','  #ggg####ggg#  ',' #gwwggggggwwg# ',' #gw#ggggggw#g# ',' #gggggggggggg# ','#glpggggggggplg#','#gggg#gggg#gggg#',' #gggg####gggg# ','  #ggyyyyyygg#  ',' #dg#yyyyyy#gd# ','#dg#g#yyyy#g#gd#','#gg#gg####gg#gg#',' ###gg#  #gg### ','   ###    ###   ']
function paint(){
const c=document.querySelector('canvas'),p=c.getContext('2d'),s=innerWidth<650?3:4,W=c.width=Math.ceil(innerWidth/s),H=c.height=Math.ceil(innerHeight/s)
let seed=44,r=()=> (seed=seed*16807%2147483647)/2147483647
function box(x,y,w,h,col){p.fillStyle=col;p.fillRect(Math.round(x),Math.round(y),w,h)}
function disc(x,y,a,b,col){for(let i=-b;i<=b;i++){let d=Math.round(a*Math.sqrt(1-i*i/b/b));box(x-d,y+i,d*2+1,1,col)}}
function cloud(x,y,k){for(let [dy,col] of [[2,'#ace4fd'],[0,'#fffef4']]){
for(let [i,h] of [2,4,5,5,8,10,11,11,11,10,8,6,7,7,6,4,4,2].entries())box(x+i*k,y-h+dy,k,h,col)}
box(x-5,y+4,10,1,'#fffef4');box(x+18*k+2,y,5,1,'#fffef4')}
cloud(W*.06,H*.21,2);cloud(W*.77,H*.16,3);cloud(W*.19,H*.43,2);cloud(W*.88,H*.39,2);cloud(-12,H*.49,3)
for(let i=0;i<28;i++){let x=r()*W,y=r()*H*.65;box(x,y,1,1,'white');if(i%4==0){box(x-1,y,3,1,'white');box(x,y-1,1,3,'white')}}
for(let j=0;j<3;j++)for(let x=0;x<W;x++){
let y=H*(.65+j*.094+.055*Math.sin(x*.036+2*j)+.04*Math.sin(x*.074+1+j))
box(x,y,1,H,['#93d6db','#65bfbc','#419f96'][j])
if(j===2&&r()<.31){let h=3+Math.floor(r()*9);for(let i=0;i<h;i++)box(x-Math.floor(i/4),y-h+i,1+2*Math.floor(i/4),3,'#419f96')}}
let floor=H-Math.round(H*.083)
for(let x=0;x<W;x+=5){let a=4+Math.floor(r()*9);disc(x,floor-2,a,a,'#237a64');disc(x,floor-4,a-1,a-1,'#57b75c');disc(x-1,floor-7,a-3,a-4,'#93d858')}
box(0,floor,W,H,'#4fac57');box(0,floor,W,4,'#b1e95e');box(0,floor+4,W,4,'#7ece4d')
for(let i=0;i<W*.7;i++){let x=r()*W,y=floor+Math.floor(r()*(H-floor));box(x,y,2,1,'#92dc56');if(i%7===0){box(x,y-2,1,3,'#2e8851');box(x-1,y-3,3,1,'white');box(x,y-4,1,3,'white');box(x,y-3,1,1,'#ffb433')}}
if(W>225){let x=Math.round(W*.113),k=W>320?3:2;disc(x,floor+3,k*10,2,'#409a4e');frog.forEach((row,i)=>[...row].forEach((a,j)=>{if(a!=' ')box(x+(j-8)*k,floor+3+(i-14)*k,k,k,{'#':'#17344a',g:'#8bde4b',d:'#4db057',w:'white',p:'#ff9691',l:'#ff9691',y:'#fff1a3'}[a])}))}
}
paint();window.addEventListener('resize',paint)
