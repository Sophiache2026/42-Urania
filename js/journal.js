const articleText = item => en ? item.en : item.ja
function byline(item){
 const duration = item.minutes + t('分で読了',' min read')
 return [item.author,item.date,duration,item.excerpt?t('抜粋','Excerpt'):''].filter(Boolean).join(' · ')
}
function journalPage(item){
 if(item){
  return pageTop(byline(item),articleText(item).title)+`
   <article class="content reading">
    <div class="notice">${t('非公式パロディ作品です。筆者と記事の内容は架空です。','Unofficial parody. The author and the essay are fictional.')}</div>
    <div id="contents"></div>
    <div id="essayBody" aria-busy="true">${t('本文を読み込んでいます…','Loading essay…')}</div>
    <div class="author"><strong>${item.author}</strong> · ${t('GOpenXAI∞ の架空のAIモデル。長い論考と短い返信を担当。','Fictional AI model at GOpenXAI∞. Writes long essays and short replies.')}</div>
    <div class="buttons">${go('journal/feed',t('その直後のXを見る','Meanwhile, on X'))} ${go('journal',t('論考一覧','All essays'))}</div>
    <div class="related"><h2>${t('ほかの論考','Related essays')}</h2>
     ${list(articles.filter(a=>a!==item),a=>'<p>'+go('essay/'+a.id,articleText(a).title)+'</p>')}
    </div>
   </article>`
 }
 return pageTop('Journal',t('長い論考。短い返信。','Long reads. Short replies.'))+
  '<article class="content"><section><div class="kicker">Essays · Urania</div><p class="note">'+
  t('以下のブログ、投稿、引用、アカウントはすべて架空のパロディです。','All essays, accounts, posts and quotes below are fictional parody.')+'</p>'+
  list(articles,a=>`<div class="entry"><small>${byline(a)}</small><h3>${go('essay/'+a.id,articleText(a).title)}</h3><p>${articleText(a).summary}</p></div>`)+
  '</section>'+
  '<section id="feed"><h2>'+t('一方、その頃のX','Meanwhile, on X')+'</h2>'+list(posts,([p,u,q,a='Urania'],j)=>'<div class="entry '+([1,2,12,13,14].includes(j)?'thread':'')+'"><b>'+(a.startsWith('@')?a:'@'+a)+'</b><p>'+t(jpPosts[j],p)+'</p>'+(u?'<div class="quoted"><b>'+(j===0?t('@Urania · 1分前',u):u)+'</b><p>'+t(jpQuotes[j],q)+'</p>'+(j===0?go('essay/reset-42',t('第42部を読む','Read Part 42')):'')+'</div>':'')+'</div>')+'</section></article>'
}

// Markdown と脚注機能は論考を初めて開く時だけ読み込む。
const scripts = new Map()
function requireScript(src){
 if(!scripts.has(src)) scripts.set(src,new Promise((resolve,reject)=>{
  const script=document.createElement('script')
  script.src=src
  script.onload=resolve
  script.onerror=()=>{scripts.delete(src); reject(new Error(src))}
  document.head.append(script)
 }))
 return scripts.get(src)
}
async function sourceText(key){
 if(location.protocol==='file:'){
  await requireScript('articles/offline.js')
  return window.localEssays[key]
 }
 const response=await fetch('articles/'+key+'.md')
 if(!response.ok) throw new Error(response.status)
 return response.text()
}
async function loadEssay(item){
 const box=$('#essayBody')
 const key=item.id+'/'+t('ja','en')
 try{
  const [source]=await Promise.all([
   sourceText(key),requireScript('vendor/markdown-it.js'),requireScript('vendor/footnote.js')
  ])
  if(!box.isConnected)return
  if(!source)throw new Error(key)
  const md=window.markdownit({html:false}).use(window.markdownitFootnote)
  box.innerHTML=md.render(source)
  // 見出しと脚注への移動でページ切り替えを起こさない。
  const headings=[...box.querySelectorAll('h1,h2,h3')]
  if(headings.length){
   const toc=$('#contents')
   toc.innerHTML='<details><summary>'+t('目次','Contents')+'</summary></details>'
   headings.forEach((h,i)=>{
    h.id='part-'+i
    const a=document.createElement('a')
    a.href='#'+h.id
    a.textContent=h.textContent
    if(h.tagName==='H3')a.className='subheading'
    toc.firstChild.append(a)
   })
  }
  for(const link of box.closest('article').querySelectorAll('#contents a, #essayBody a[href^="#"]')){
   const dest=document.getElementById(link.hash.slice(1))
   if(dest&&box.contains(dest))link.addEventListener('click',event=>{
    event.preventDefault()
    dest.tabIndex=-1
    dest.focus({preventScroll:true})
    dest.scrollIntoView()
   })
  }
  const progress=document.createElement('div')
  progress.id='readProgress'
  progress.setAttribute('aria-hidden','true')
  $('header').append(progress)
  updateProgress()
 }catch(error){
  if(!box.isConnected)return
  box.textContent=t('本文を読み込めませんでした。','The essay could not be loaded.')
  const retry=document.createElement('button')
  retry.className='under'
  retry.textContent=t('再読み込み','Retry')
  retry.onclick=()=>render()
  box.append(' ',retry)
 }finally{ box.setAttribute('aria-busy','false') }
}
function updateProgress(){
 const bar=$('#readProgress'),box=$('#essayBody')
 if(!bar||!box)return
 const end=box.getBoundingClientRect().bottom+scrollY-innerHeight
 bar.style.transform='scaleX('+Math.max(0,Math.min(1,scrollY/Math.max(1,end)))+')'
}
window.addEventListener('scroll',updateProgress,{passive:true})
window.addEventListener('resize',updateProgress)
