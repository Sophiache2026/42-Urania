const names=['Free','Go','ProPlus','Premium','SuperProMax','SuperProUltra','SuperProUltra 500','Everything']
const prices=[0,8,20,30,100,200,500,42000]
const money=x=>'$'+x.toLocaleString('en-US',{maximumFractionDigits:2,minimumFractionDigits:Number.isInteger(x)?0:2})
const planInfo=()=>[
 ['Intelligence for everyone.',t('基本モデル|段階的な広告|限定的な知性','Base model|Phased advertising|Limited intelligence')],
 ['A little further.',t('Freeより多い使用量|より少ない広告|Go専用の使用量制限','More usage than Free|Fewer ads|Exclusive Go usage limits')],
 ['Professional. Plus.',t('ProレベルのPlus機能|高度な推論|優先的な段階的ロールアウト|Mandatory Viewing','Pro-level Plus features|Advanced reasoning|Priority phased rollout|Mandatory Viewing')],
 ['Stay connected.',t('Yin-Yang Intelligence · XとInstagramの統合|認証バッジ付きの知性|炎上中のポストも推薦','Yin-Yang Intelligence · X and Instagram|Verified intelligence|Recommendations from heated debates on X')],
 ['Push beyond the limits.',t('ProPlusの最大5倍の使用量|さらに高度な使用量制限|回答途中のスポンサー紹介','Up to 5× ProPlus usage|More advanced usage limits|Mid-answer sponsorships')],
 ['Beyond Max.',t('最先端モデルと最高レベルの推論|優先的な優先アクセス|回答そのものをクリックベイトに','Frontier models and top-tier reasoning|Priority access to priority access|Clickbait-native answers')],
 ['Beyond beyond Max.',t('UltraFast Mode · 8倍速消費|最大限の使用量|実験的機能への早期アクセス|未発表機能への期待|結論までのトークン数を最大化','UltraFast Mode · 8× depletion|Maximum usage|Early access to experiments|Anticipation of unannounced features|Maximum tokens before the answer')],
 ['The ultimate answer.',t('すべての有料プランの内容|追加機能なし|究極の価格・年間一括払いのみ','All paid plans combined|No additional features|The ultimate price, billed annually only')]
]
function pricing(){
 const items=[
 [t('Everythingを契約するメリットは何ですか？','Why subscribe to Everything?'),t('すべてのプランを個別に契約する場合と比較して、請求書の枚数を削減できます。','Compared with subscribing to every plan individually, you’ll receive fewer invoices.')],
 [t('無制限に利用できるプランはありますか？','Does any plan offer unlimited usage?'),t('はい。すべてのプランで無制限に使用量制限をご確認いただけます。','Yes. Every plan offers unlimited access to your usage limits.')],
 [t('なぜPremiumはSuperProMaxより下位なのですか？','Why is Premium below SuperProMax?'),t('各社の命名規則を統合した結果です。詳細は技術レポートをご参照ください。','This follows from unifying our naming conventions. See the technical report for details.')+' <a class="under" href="#naming">'+t('技術レポート','Technical report')+'</a>'],
 [t('Everythingの価格は誤植ですか？','Is the price of Everything a typo?'),'No.']
 ]
 return `<div class="pagehead sky"><div class="wrap"><div class="date">${icon('star')} ${t('料金プラン','Pricing')}</div><h1>Choose your intelligence.</h1><p>More possibilities. More power. More subscriptions.</p></div></div>
 <div class="wrap pricing"><div class="pre"><span>${t('個人向けプラン · 米ドル表記','Individual plans · USD')}</span><span>${t('全プランに使用量制限が適用されます。','Usage limits apply to all plans.')}</span></div>
 <div class="plans">${planInfo().map(([tag,list],i)=>`<div class="plan ${i===7?'sky':''}"><h2>${names[i]}</h2><p>${tag}</p><div class="price">${money(prices[i])}<small>${i===0?t('無料','Free'):i===7?t('/ 年','/ year'):t('/ 月','/ month')}</small></div><ul>${list.split('|').map(s=>'<li>'+icon('check')+'<span>'+s.replace(/Mandatory Viewing|Yin-Yang Intelligence/g,tinted)+'</span></li>').join('')}</ul><div class="planmore">${featureLink(i)}${i===6?"<br>"+featureLink(14):""}</div><button class="pill ${i===7?'white':'outline'}" data-plan="${i}">${i===7?'Contact Sales':t('このプランを試す','Try this plan')}</button></div>`).join('')}</div>
 <p class="note">${t('すべて架空のプランです。ボタンでデモを表示します。登録・決済・営業への送信はありません。','Fictional plans. Buttons open previews only. No sign-up, payment or sales inquiry.')}</p></div>
 <div class="content"><section><div class="kicker">${tinted('Mandatory Viewing')}</div><h2>${t('回答の、その先へ。','Beyond the answer.')}</h2><p>${t('ProPlusから、すべての回答の末尾にエンゲージメントを最大化する動画を推薦します。上位プランでは、それまでの統合機能をすべて引き継ぎます。','Starting with ProPlus, every answer ends with a video recommendation optimized for engagement. Higher tiers retain every previous integration.')}</p>${tryBtn()}</section>
 <section><div class="kicker">Everything</div><h2>One subscription. Everything you already had.</h2><p>Simplify your subscriptions, not your expenses.</p>
 <div class="bill"><div>${t('有料6プランの個別契約','Six separate paid plans')} <b>$858${t(' / 月',' / mo')}</b></div><div>${t('年間合計 · 請求書72枚','Annual total · 72 invoices')} <b>$10,296</b></div><div>Everything · ${t('請求書1枚','1 invoice')} <b>$42,000</b></div><div>${t('年間の追加負担','Additional annual cost')} <b>+$31,704</b></div></div>
 <p>${t('月換算$3,500。これまでの約4.08倍のお支払いで、年間71枚の請求書を削減できます。','That’s $3,500 a month. For about 4.08× the cost, eliminate 71 invoices per year.')}</p>
 ${faq(t('請求書を1枚減らすコストを計算する','Calculate cost per invoice eliminated'),t('各月額プランにつき毎月1枚と仮定。差額$31,704 ÷（6プラン × 12か月 − 1枚）＝ 1枚あたり約','Assuming one invoice per monthly plan per month, $31,704 ÷ (6 plans × 12 months − 1) = approximately ' )+'<strong>'+money((prices[7]-prices.slice(1,7).reduce((a,b)=>a+b)*12)/71)+'</strong>'+t('。紙の節約に、ぜひ。',' per invoice. Think of the paper.'))}
 <div class="buttons"><button class="pill dark" data-plan="7">Contact Sales</button><span>Usage limits apply.</span></div></section>
 <section><div class="kicker">FAQ</div><h2>${t('よくある質問','Frequently asked questions')}</h2>${items.map(a=>faq(...a)).join('')}</section></div>`
}
