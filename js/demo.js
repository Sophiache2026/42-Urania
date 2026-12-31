let plan=2,topic=0
const samples=()=>[
 [t('水の化学式は？','What’s the chemical formula for water?'),t('水の化学式はH₂Oです。','The chemical formula for water is H₂O.'),t('水素原子2個と酸素原子1個から構成されています。','Each molecule contains two hydrogen atoms and one oxygen atom.'),t('【衝撃】毎日飲んでいる水の正体がヤバすぎた…科学者も絶句！！','What you REALLY drink every day… scientists are speechless!'),'18:42',t('水に水素が入ってるって、いつから知ってた？','How long have you known they put hydrogen in water?'),t('あなたのコップに入っている、あの透明な液体。その正体を知る覚悟はありますか？','Ready to learn what’s REALLY in that clear liquid in your glass?'),t('まず、宇宙に最初の水素が生まれた頃まで遡ります。','First, let’s go back to the very first hydrogen in the universe.')],
 [t('7×6は？','What is 7 × 6?'),t('7×6は42です。','7 × 6 is 42.'),t('7を6回足すと求められます。','You can get there by adding seven six times.'),t('【99%が間違える】この小学生の問題、あなたは解ける？','99% get this grade-school problem WRONG. Can you solve it?'),'42:00',t('7×6と6×7は本当に同じなのか。現場からは以上です。','Are 7 × 6 and 6 × 7 really the same? Discuss.'),t('たった二つの数字が、宇宙の謎を解き明かします。','These two numbers unlock the secrets of the universe.'),t('答えの前に、まず1から順に数えてみましょう。','Before the big reveal, let’s count up from one.')],
 [t('2＋2は？','What is 2 + 2?'),t('答えは4です。','The answer is 4.'),t('2個のりんごにもう2個加えると、全部で4個になります。','Two apples plus two more apples make four.'),t('【衝撃】2と2を足してみた結果…数学界に激震！','I added two and two. Mathematicians are STUNNED.'),'47:00',t('「4」と即答する前に、まずこの連投を読んでほしい。','Before you say four, read this thread.'),t('答えは誰もが知る、あの数字でした。','The answer was a number you already know.'),t('数的真理に対する私たちの共通理解を確かめるため、まず数の誕生に戻りましょう。','To understand numerical truth, let us return to the dawn of counting.')]
]
function answer(){
 let [q,a,b,vid,dur,x,hook,delay]=samples()[topic]
 return `<div class="question">${q}</div><div class="respond"><b>${icon('star')} Urania</b>
 ${plan>=5?'<p>'+hook+'</p>':''}
 ${plan>=6?'<p>'+delay+'</p>':'<p>'+a+'</p>'}
 ${plan>=4?'<aside>'+t('提供：空のコップにも可能性を。無限のクラウドストレージ、'+tinted('Empty')+'。','Sponsored by '+tinted('Empty')+'. Infinite cloud storage for empty files.')+'</aside>':''}
 <p>${b}</p>
 ${plan>=6?faq(t('残り41,997トークンをスキップして結論を表示','Skip 41,997 tokens to reveal the answer'),a):''}
 ${plan>=2?'<div class="video"><b>'+icon('play')+' YouTube · '+dur+'</b>'+vid+'</div>':''}
 ${plan>=3?'<div class="post"><b>X &nbsp; '+t('話題のポスト','Trending')+'</b>'+x+'</div>':''}
 ${plan>=3?'<div class="post insta"><b>Instagram · '+t('おすすめ','For you')+'</b>'+[t('氷河の水で淹れた朝の一杯。今日からスイス暮らし。','Morning coffee with glacier water. Just moved to Switzerland.'),t('42日間の世界一周。仕事も順調です。','42 days around the world. Work has never been better.'),t('ふたりとふたり。貸切の島で過ごす4人の休日。','Two plus two. Four friends, one private island.')][topic]+'</div>':''}
 </div>`
}
function modal(body,wide=false){
 dialog.className=wide?'wide':''
 dialog.innerHTML='<button data-action="close" class="close" aria-label="'+t('閉じる','Close')+'">'+icon('close')+'</button>'+body
 if(!dialog.open)dialog.showModal()
 dialog.scrollTop=0
}
function demo(){
 modal(`<div class="kicker">Urania</div><h2>${t('回答を比較する','Compare answers')}</h2>
 <div class="selectors">${[[t('プラン','Plan'),names,plan,'plan'],[t('質問','Prompt'),samples().map(r=>r[0]),topic,'topic']].map(([label,opts,v,id])=>'<label>'+label+'<span class="pick"><select id="'+id+'">'+opts.map((s,i)=>'<option value="'+i+'" '+(v===i?'selected':'')+'>'+s+'</option>').join('')+'</select></span></label>').join('')}</div>
 <div id="answer" aria-live="polite">${answer()}</div><p class="note">${t('固定回答によるパロディです。動画・投稿も架空で、登録や決済は発生しません。','Scripted parody. Videos and posts are fictional. No registration or charges.')}</p><a href="#pricing" class="under" data-action="close">${t('料金プランを見る','View pricing')}</a>`)
}
