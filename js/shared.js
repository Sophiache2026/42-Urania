const $=s=>document.querySelector(s), dialog=$('dialog')
let en=false
try{en=localStorage.uraniaLang==='en'}catch{}
const t=(a,b)=>en?b:a
const model='GemiClokPT-42 Urania', poster='assets/poster.svg'
const icons={
 globe:'<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/>',
 play:'<path d="M6 4l13 8-13 8z" fill="currentColor"/>',
 expand:'<path d="M8 4H4v4m12-4h4v4M4 16v4h4m8 0h4v-4"/>',
 menu:'<path d="M2 8h20M2 16h20"/>',close:'<path d="M5 5l14 14M5 19L19 5"/>',
 check:'<path d="M4 13l5 5L20 6"/>',
 star:'<path d="M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z" fill="currentColor" stroke="none"/>',
}
const icon=id=>'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+icons[id]+'</svg>'
const tryBtn=()=>'<button class="pill dark" data-action="demo">'+t('Urania を試す','Try Urania')+'</button>'
const priceLink=()=>'<a href="#pricing" class="pill outline">'+t('料金プランを見る','View pricing')+'</a>'
const notice=()=>t(
 '本サイトはAI業界を題材とした非営利のパロディ作品です。GOpenXAI∞とUraniaは架空の企業・製品で、実在の企業・団体・個人との提携、協賛、承認はありません。発表、評価結果、推薦コメント、ブログ、投稿はすべて創作です。実際のサービス提供、登録、請求はありません。実在する企業名・製品名・商標に関する権利は各権利者に帰属します。',
 'This unofficial, non-commercial parody of the AI industry is not affiliated with, sponsored by or endorsed by any real company, organization or individual. GOpenXAI∞ and Urania are fictional. Announcements, evaluations, endorsements, essays and posts are invented. No actual service, registration or billing is offered. All real names and trademarks belong to their respective owners.'
)
function shell(page){
 let links=[['home','モデル','Model'],['features','機能','Features'],['journal','読みもの','Journal'],['benchmarks','ベンチマーク','Benchmarks'],['system','システムカード','System card'],['pricing','料金プラン','Pricing']]
 $('header').innerHTML='<div class="wrap bar"><a class="brand" href="#home"><img src="assets/brand-dark.svg" alt="GOpenXAI∞"></a><nav id="nav">'+links.map(([id,a,b])=>'<a href="#'+id+'" '+(page===id?'aria-current="page"':'')+'>'+t(a,b)+'</a>').join('')+'</nav><div class="actions"><button class="lang" data-action="lang" aria-label="'+t('Switch to English','日本語で表示')+'">'+icon('globe')+t('EN','日本語')+'</button>'+tryBtn()+'<button class="menu" data-action="menu" aria-label="'+t('メニュー','Menu')+'" aria-controls="nav" aria-expanded="false">'+icon('menu')+'</button></div></div>'
 $('footer').innerHTML='<div class="wrap"><div class="footbar"><a href="#home"><img src="assets/brand.svg" alt="GOpenXAI∞"></a><div><a href="#system">'+t('システムカード','System card')+'</a><a href="#pricing">'+t('料金プラン','Pricing')+'</a><button data-action="assets">'+t('プレスキット','Press kit')+'</button></div></div><p>'+notice()+'</p><small>© 2026 GOpenXAI∞ &nbsp; · &nbsp; '+t('すべての権利について協議中です。','All rights under discussion.')+'</small></div>'
}
const faq=(q,a)=>'<details><summary>'+q+'</summary><div>'+a+'</div></details>'

const list=(items,fn)=>items.map(fn).join('')
const go=(id,label)=>'<a class="under" href="#'+id+'">'+label+' ↗</a>'
const pageTop=(key,title)=>'<div class="pagehead sky"><div class="wrap"><div class="date">'+icon('star')+' '+key+'</div><h1>'+title+'</h1></div></div>'
const featureLink=i=>go('feature-'+i,tinted(features[i][1]))

// 色は css/accents.css で指定。ブラウザのタイトルにはプレーンテキストを使う。
function tinted(name){
 const label = name==='Mandatory Viewing' ? t('Mandatory Viewing（強制視聴）',name) : name
 const key = name.toLowerCase().replace(/[^a-z0-9]+/g,'-')
 return '<span class="spectrum '+key+'">'+label+'</span>'
}
