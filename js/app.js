function render(keep=false){
 const [page,anchor]=(location.hash.slice(1)||'home').split('/'),k=Number(page.split('-')[1]),productPage=page==='features'||/^feature-\d+$/.test(page),reading=page==='journal'||page==='essay'||/^essay-\d+$/.test(page),report=page==='benchmarks'
 const article=page==='essay'?articles.find(item=>item.id===anchor):/^essay-\d+$/.test(page)?articles[k]:null
 const sys=['system','naming'].includes(page)
 const oldSection=keep?[...document.querySelectorAll('main section, .pricing, .hero, .pagehead')].filter(s=>s.getBoundingClientRect().top<110).at(-1):null
 const pos=oldSection?.getBoundingClientRect().top
 const index=[...document.querySelectorAll('main section, .pricing, .hero, .pagehead')].indexOf(oldSection)
 const opened=keep?[...document.querySelectorAll('main details')].map(e=>e.open):[]
 dialog.close()
 document.documentElement.lang=en?'en':'ja'
 document.title=t('【非公式パロディ】','[Unofficial parody] ')+(productPage?(features[k]?.[1]||t('機能','Features')):reading?(article?t(article.ja.title,article.en.title):t('読みもの','Journal')):report?t('ベンチマーク','Benchmarks'):page==='pricing'?t('料金プラン','Pricing'):sys?'Urania System Card':'Introducing '+model)+' | GOpenXAI∞'
 shell(productPage?'features':reading?'journal':sys?'system':page)
 $('main').innerHTML=productPage?product(k):reading?journalPage(article):report?research():page==='pricing'?pricing():sys?system():home()
 if(article) loadEssay(article)
 if(keep){
 document.querySelectorAll('main details').forEach((e,i)=>e.open=opened[i]??e.open)
 let s=document.querySelectorAll('main section, .pricing, .hero, .pagehead')[index]
 if(s)scrollBy(0,s.getBoundingClientRect().top-pos)
 }else if(report&&anchor)document.getElementById('metric'+anchor)?.scrollIntoView()
 else if(reading&&anchor==='feed')document.getElementById('feed')?.scrollIntoView()
 else if(['naming','article'].includes(page))document.getElementById(page).scrollIntoView()
 else scrollTo(0,0)
}
document.addEventListener('change',e=>{
 let id=e.target.id,v=Number(e.target.value)
 if(id==='test'){test=v;$('#graph').innerHTML=graph()}
 if(id==='plan'||id==='topic'){if(id==='plan')plan=v;else topic=v;$('#answer').innerHTML=answer()}
})
function menu(open){
 $('nav').classList.toggle('open',open)
 $('.menu').setAttribute('aria-expanded',String(open));$('.menu').innerHTML=icon(open?'close':'menu')
}
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
document.addEventListener('click',e=>{
 const b=e.target.closest('button,a')
 if(!b){if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close()}menu(false);return}
 const act=b.dataset.action
 if(act==='send'||act==='reset'){sent=act==='send'?Math.min(8,sent+1):0;$('#meter').innerHTML=meter();return}
 if(b.dataset.preview!==undefined){plan=Number(b.dataset.preview);demo();return}
 if(act==='menu')return menu(!$('nav').classList.contains('open'))
 menu(false)
 if(b.hash&&b.hash===location.hash){e.preventDefault();render()}
 if(act==='close')dialog.close()
 if(act==='lang'){en=!en;try{localStorage.uraniaLang=en?'en':'ja'}catch{}render(true)}
 if(act==='poster')modal('<img class="poster" src="'+poster+'" alt="GemiClokPT-42 Urania">',true)
 if(act==='assets')modal('<h2>'+t('プレスキット','Press kit')+'</h2><p>'+notice()+'</p>'+[[poster,model],['assets/wordmark.svg','GOpenXAI∞']].map(([f,n])=>'<a class="asset" href="'+f+'" download><img src="'+f+'" alt="'+n+'"><span>'+n+' · SVG '+t('を保存','download')+'</span></a>').join(''))
 if(act==='demo')demo()
 if(b.dataset.plan){
 plan=Number(b.dataset.plan)
 if(plan===7)modal('<div class="kicker">Everything</div><h2>Contact Sales</h2><p>'+t('営業担当は現在、Everythingを契約できるお客様のペルソナを生成中です。','Our sales team is generating a persona who can afford Everything.')+'</p><p class="note">'+t('架空のプランです。お問い合わせの送信・契約・請求は行われません。','This is a parody. No inquiry, subscription or charge will be made.')+'</p><button class="pill dark" data-action="demo">'+t('Everythingの回答を見る','Preview Everything')+'</button>')
 else demo()
 }
})
window.addEventListener('hashchange',()=>render())

render()
