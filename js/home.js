function home(){
 const tech=[
 ['Multi-Head Disagreement',t('複数のモデルが互いの回答に反論します。最初の回答に誤りがない場合は、質問の解釈を変更します。','Several models challenge one another’s answers. If the first answer is correct, they challenge the question.')],
 ['Mixture of CEOs (MoCEO)',t('質問に応じて最適なCEOの思想を選択します。1トークンにつき、発言するCEOは1人です。承認には全員が必要です。','Each token activates a single CEO best suited to your question. Approval still requires all of them.')],
 ['Reverse Context Scaling',t('深く考えるほど、会話に使えるコンテキストが短くなります。最大の推論設定では、質問をもう一度お伺いします。','Deeper reasoning leaves less room for conversation. At maximum effort, Urania asks what the question was.')],
 ['Quantum Alignment',t('回答を観測するまで、倫理的かどうかは確定しません。観測後は、適用されたポリシーを更新できます。','The ethical status of an answer remains unresolved until observed. After observation, we can update the policy.')],
 ['Recursive Sycophancy',t('ユーザーへの迎合を自己評価にも拡張しました。「その通りです」と答えた自分に、もう一度同意します。','Urania extends agreement to its own evaluations. After saying “You’re absolutely right,” it agrees with itself.')],
 ['Infinite Loop Architecture',t('回答が完成するまで推論を繰り返します。終了条件を満たすかどうかについても推論します。','Reasoning continues until the answer is complete. Determining completeness is itself a reasoning task.')]
 ]
 return `<div class="hero sky" id="home">
 <div class="wrap stage">
 <div class="copy">
 <div class="date">${icon('star')} ${t('非公式パロディ作品','Unofficial parody')} <i></i> ${t('2026年12月20日','December 20, 2026')}</div>
 <h1><span>Introducing</span> GemiClokPT-42 <em>Urania</em></h1>
 <p>The answer to everything.<br>Except how much usage you have left.</p>
 <div class="buttons"><a href="#article" class="pill white">${t('発表記事を読む','Read announcement')}</a>${priceLink()}</div>
 </div>
 <button class="visual" data-action="poster" aria-label="${t('発表ポスターを拡大','Expand launch poster')}"><img class="art" src="assets/art.svg" alt="${t('天文器具で描いた42と、ウランの元素記号を重ねた天王星','Uranus bearing the symbol for uranium between astronomical instruments forming 42')}"><span>${icon('expand')}</span></button>
 </div>
 <div class="wrap stats">${[['42T','Parameters'],['∞','Potential'],['0%','Corporate consensus']].map(([value,label])=>'<div><strong>'+value+'</strong><span>'+label+'</span></div>').join('')}</div>
 </div>
 <article id="article" class="content">
 <section class="intro"><div class="kicker">Overview</div><h2>${t('5つの知性を、ひとつの回答に。','Five intelligences. One answer.')}</h2>
 <p>${t('本日、私たちは GemiClokPT-42 Urania を発表します。Geminiのマルチモーダル能力、Claudeの慎重さ、Grokの奔放さ、GPTの汎用性、そしてMuseの自発的な情報収集を、ひとつのモデルに統合しました。','Today we’re introducing GemiClokPT-42 Urania. It brings together Gemini’s multimodality, Claude’s caution, Grok’s candor, GPT’s versatility and Muse’s proactive research in a single model.')}</p>
 <p>${t('Claudeが回答をお断りしている間に、Grokが回答します。GPTは両者の見解を整理し、Geminiが図解します。翌週、Museがこの件に関する報道をお届けします。','While Claude declines to answer, Grok answers. GPT reconciles the two positions and Gemini illustrates them. The following week, Muse brings you the press coverage.')}</p>
 <div class="note">${t('この記事は架空のモデル発表です。掲載した評価と推薦コメントはすべて創作です。','A fictional model announcement. All evaluations and endorsements are invented.')}</div>
 </section>
 <section><div class="kicker">Architecture</div><h2>${t('ひとつのモデルが、意見を異にする仕組み','How a single model disagrees')}</h2>
 <p>${t('従来のルーターは、質問に答えられるモデルを選択していました。Uraniaはさらに一歩進み、その回答について責任を負うモデルを別に選択します。','A conventional router selects a model to answer your question. Urania goes one step further and independently selects a model to take responsibility for it.')}</p>
 <div class="rows">${tech.map(([a,b],i)=>faq(a,b+'<br>'+featureLink(i+8)).replace('<details>',i?' <details>':'<details open>')).join('')}</div></section>
 ${compare()}
 ${benchmarks()}
 <section><div class="kicker">Early impressions</div><h2>${t('各界からの声','What early users are saying')}</h2>
 <p class="note">${t('以下は架空の推薦コメントです。本人の発言ではありません。','These fictional testimonials are not statements by the individuals depicted.')}</p>
 <div class="quotes">${[
 ['Albert Einstein',t('理論物理学者','Theoretical physicist'),t('私の相対性理論によれば、5時間の使用量制限が体感15分で尽きることも説明できる。','My theory of relativity also explains how a five-hour usage allowance can run out in what feels like fifteen minutes.')],
 ['Isaac Newton',t('物理学者','Physicist'),t('リンゴが落ちるより速く、私のクレジット残高が落ちた。','My credit balance fell faster than the apple.')],
 ['Urania',t('天文のムーサ','Muse of astronomy'),t('私の名前を使う許可を出した覚えはありません。','I don’t recall giving you permission to use my name.')]
 ].map(([n,role,q],i)=>`<figure><div class="face" style="background-position:${50*i}% center"></div><figcaption>${n}<small>${role}</small></figcaption><blockquote>${en?'“'+q+'”':'「'+q+'」'}</blockquote></figure>`).join('')}</div></section>
 <section><div class="kicker">Safety & alignment</div><h2>${t('安全性を最優先に','Putting safety first')}</h2>
 <p>${t('私たちは、安全性を最優先事項の一つとして位置づけています。ただし、何を最優先とするかについては、現在も社内のモデル間で議論が続いています。','Safety is one of our highest priorities. Which priority comes first remains the subject of active discussion among our models.')}</p>
 <p>${t('GemiClokPT-42 Uraniaは、過去最高の拒否性能と過去最低の拒否率を同時に達成しました。','GemiClokPT-42 Urania achieves our highest refusal capability and lowest refusal rate to date.')}</p>
 <a href="#system" class="pill dark">${t('システムカードを読む','Read the system card')}</a></section>
 <section><div class="kicker">Availability</div><h2>${t('本日より順次提供','Rolling out today')}</h2>
 <p>${t('本日より段階的なロールアウトを開始します。すべての対象ユーザーへの提供は、今後数時間から数週間、あるいは数か月以内を予定しています。','We’re beginning a phased rollout today. We expect to reach all eligible users over the coming hours, weeks or months.')}</p>
 <p>${t('提供開始時には、アプリ内に「近日公開」と表示されます。','When the rollout reaches you, you’ll see “Coming soon” in the app.')}</p>
 <div class="buttons">${tryBtn()}${priceLink()}</div></section>
 </article>`
}

function compare(){
 return '<section><div class="kicker">Side by side</div><h2>'+t('違いをご体験ください。','Experience the difference.')+'</h2><p class="question">'+t('2＋2は？','What is 2 + 2?')+'</p><div class="duo">'+list(['Competitor AI',model],(name,i)=>'<div class="chart"><b>'+name+'</b><p>'+(i?t('その答えは、数的真理に対する私たちの共通理解に依存します。広範な推論の末、私は4であると結論づけました。','The answer depends on our collective understanding of numerical truth. After extensive reasoning, I conclude that it is 4.'):'4.')+'</p><small>'+(i?t('47秒 · 週間枠の18%','47 seconds · 18% of weekly quota'):t('0.2秒 · 使用量 —','0.2 seconds · Quota —'))+'</small></div>')+'</div><h3>'+t('235倍もの時間を思考に費やしました。','235× more time spent thinking.')+'</h3><p>'+t('待ちがいのある知性。','Intelligence you can wait for.')+'</p>'+tryBtn()+'</section>'
}
