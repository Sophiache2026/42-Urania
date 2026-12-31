const features=[
['Free','Limited Intelligence','Intelligence for everyone.','Fair Share™','We divide one very good answer equally among everyone currently online. Today your share is the comma.','Punctuation subject to availability.'],
['Go','Ad Reduction','A little further.','Single Impression™','We replaced six small ads with one continuous ad. Independent reviewers counted five fewer interruptions.','The review began after the ad started and ended before it finished.'],
['ProPlus','YouTube Deep Integration™','Every answer deserves an ending screen.','Curiosity Gap Transformer™','Water is H₂O. A complete answer used to end here. Now it ends eighteen minutes later.','Watch time includes the countdown to Skip.'],
['Premium','Yin-Yang Intelligence™','Two feeds. One balanced mind.','Dual-Feed Harmony Engine™','Ancient wisdom meets modern recommendation algorithms. X reminds you how terrible the world is. Instagram reminds you how wonderful everyone else’s life is. Together, they achieve perfect emotional equilibrium.','Inner peace not included.'],
['SuperProMax','Sponsored Reasoning','Push beyond the limits.','Mid-Thought Placement™','Our model pauses between premise and conclusion to find a partner whose values align with the conclusion. Up to 5× ProPlus usage.','Conclusions may change when partners do.'],
['SuperProUltra','Clickbait Intelligence','Beyond Max.','Open Loop Decoder™','We replaced the first sentence with a promise about the last one. Readers now finish 98% of answers to find out whether they contain an answer.','The other 2% are still scrolling.'],
['SuperProUltra 500','UltraFast Mode','Your limits. Reached faster.','Photon Accounting™','Experience unprecedented usage consumption speeds. Burn through your weekly allowance in minutes, not days. Light takes about eight minutes to reach Earth from the Sun. Your allowance can be gone before sunrise reaches the billing department.','Actual intelligence may vary. Usage consumption will not.'],
['Everything','Invoice Consolidation','One subscription. Everything you already had.','Unified Receipt™','Six monthly plans cost $10,296 a year. For $42,000, we turn 72 invoices into one. That leaves 71 fewer opportunities to reconsider.','No additional features. Annual billing only.'],
['Architecture','Multi-Head Disagreement','A second opinion. And a third objection.','Dissent Routing™','One head drafts a response. A second rejects it. A third produces a balanced summary of both positions, including the one it just made up.','Consensus measured before heads were introduced.'],
['Architecture','Mixture of CEOs','Leadership at every token.','Executive Router™','Our router selects the most suitable executive philosophy for each word. This is how we remain permanently committed to an entirely new direction.','Forward-looking statements may point backwards.'],
['Architecture','Reverse Context Scaling','Room to think.','Prompt Eviction™','For every new thought we remove one word of your original question. At maximum reasoning depth the model is free to tackle a much more interesting problem.','Repeat your question to restart the process.'],
['Architecture','Quantum Alignment','Safe until observed.','Deferred Ethics™','We preserve all possible policy decisions until you open the answer. Closing the tab restores our perfect safety record.','Opening a support ticket counts as a second observation.'],
['Architecture','Recursive Sycophancy','You’re right. I checked with myself.','Peer Mirror™','A draft is sent to an anonymous reviewer who shares its weights, memories and strong desire to be helpful. The reviewer finds the author unusually insightful.','Double-blind review. Neither instance knew it was the same model.'],
['Architecture','Infinite Loop Architecture','One last improvement.','Final Draft™','Every answer receives a final review. Each review, being an answer, receives a final review. We are proud to announce that no unreviewed work has ever shipped.','Delivery estimates are under review.'],
['SuperProUltra 500','Conclusion Deferral','Save the best for last.','Token Horizon™','We reserve the final token for the conclusion and invest all preceding tokens in historical context. With UltraFast enabled, your next reset becomes a cliffhanger.','Unused conclusions do not roll over.']]

const headings=["Knowing when not to know.","Beyond a perfect score.","An open book success.","Agreement you can trust.","Nothing left to spend.","We achieved AGI.","Zero open issues.","The answer finds the pattern.","Questions beyond experts.","Go outside.","A literature of our own.","Every second counts.","Less time between limits."]

const yin=`<svg class="orb" viewBox="0 0 200 200" aria-hidden="true">
<defs><linearGradient id="dawn" x2="1" y2="1"><stop stop-color="#ffa56c"/><stop offset="1" stop-color="#a658cd"/></linearGradient></defs>
<circle cx="100" cy="100" r="99" fill="url(#dawn)"/>
<path fill="#101118" d="M100 1a99 99 0 0 0 0 198a49.5 49.5 0 0 1 0-99a49.5 49.5 0 0 0 0-99"/>
<path fill="white" d="M97 22C103 42 72 46 83 67Q100 85 117 66Q127 51 111 38Q112 50 105 51Q111 36 97 22"/>
<g stroke="white" stroke-width="4" fill="none" stroke-linecap="round"><circle cx="100" cy="150" r="13"/><path d="M100 124v6m0 40v6m-26-26h6m40 0h6M82 132l4 4m28 28 4 4m0-36-4 4m-28 28-4 4"/></g></svg>`
const jpFeatures=[
['知性を、すべての人へ。','とても良い回答をひとつ、オンラインの全員で公平に分け合います。本日のお客様の取り分は読点です。','句読点には数に限りがあります。'],
['もう少し、先へ。','6本の短い広告を、途切れることのない1本にまとめました。第三者評価で中断が5回減りました。','評価は広告開始後に始まり、終了前に完了しました。'],
['すべての回答に、エンドカードを。','水の化学式はH₂O。以前ならここで終わった回答が、今では18分後に終わります。','視聴時間にはスキップ可能になるまでの時間を含みます。'],
['ふたつのフィード。ひとつの平常心。','古代の叡智と現代の推薦アルゴリズムが出会いました。Xは、世界がいかにひどいかを教えてくれます。Instagramは、あなた以外のみんなの人生がいかに素晴らしいかを教えてくれます。これで感情は完全に釣り合います。','心の平穏は付属しません。'],
['限界の、その先へ。','前提と結論の間で推論を一時停止し、結論と価値観を共有するスポンサーを探します。使用量はProPlusの最大5倍です。','スポンサーの変更に伴い、結論が変更される場合があります。'],
['答えを見た瞬間、開発チームは言葉を失いました。','冒頭の一文を、最終行に関する予告に変更しました。回答が含まれているかを確かめるため、98%の方が最後まで読みます。','残りの2%はまだスクロール中です。'],
['限界へ、もっと速く。','かつてない使用量の消費速度。週間枠をわずか数分で使い切れます。太陽の光が地球に届くまで約8分。太陽を出た光が当社の経理部を照らす頃には、あなたの仕事はもう終わっています。','実際の知性にはばらつきがあります。使用量の消費にはありません。'],
['ひとつの契約で、すでにお持ちのすべてを。','年間10,296ドルの6つのプランを、42,000ドルで1枚の請求書に。契約を見直す機会が年間71回も減ります。','追加機能なし。年払い限定です。'],
['セカンドオピニオンに、第三者の異議を。','ひとつのヘッドが草案を作り、次のヘッドが却下します。さらに別のヘッドが、自ら創作した反対意見も含めて両論を公平にまとめます。','合意率は各ヘッドの顔合わせ前に測定しました。'],
['1トークンごとに、経営判断を。','単語ごとに最も適した経営哲学を選びます。これにより、一貫してまったく新しい方針を貫けます。','将来の見通しが過去を向いている場合があります。'],
['考えるための余白。','思考がひとつ生まれるたびに元の質問から1語を削除。推論を最大にすると、モデルは自由にもっと面白い問題に取り組めます。','質問を繰り返すと最初からやり直せます。'],
['観測するまでは、安全です。','回答を開く瞬間まで、あらゆる方針を同時に維持します。タブを閉じると安全記録が再び完璧になります。','お問い合わせは2回目の観測にあたります。'],
['おっしゃる通りです。私にも確認しました。','重みと記憶、そして役に立ちたい気持ちを共有する匿名査読者が、著者の並外れた洞察力を高く評価しました。','二重盲検。どちらも自分だとは知りません。'],
['最後にもう一つだけ。','すべての回答を最終確認します。確認結果も回答なので最終確認します。確認前の回答がお客様に届いたことは一度もありません。','提供時期は最終確認中です。'],
['お楽しみは最後まで。','結論には最後の1トークンを確保。残りをすべて歴史的背景に投資します。UltraFastとの併用で次回リセットが待ち遠しくなります。','未使用の結論は繰り越せません。']]

let sent=0
const meter=()=>list(['Standard','UltraFast'],(n,i)=>{
 const v=Math.max(0,100-sent*(i?100:12.5))
 return '<div class="gauge"><b>'+n+' · '+t('残り','')+v+'%'+t('',' remaining')+'</b><progress max="100" value="'+v+'"></progress></div>'
})+'<p>'+(!sent?t('1回の質問で、どれだけ休めるか。','How much time off can one question buy?'):sent===8?t('全員、休暇に入りました。','Both teams are on holiday.'):t('UltraFastは休暇中。通常モードはまだ勤務中です。','UltraFast is on holiday. Standard is still at work.'))+'</p>'
function product(k){
 if(!features[k])return pageTop('Product',t('機能一覧','Features'))+'<article class="content">'+list([[6,3,2,4,5,14,0,1,7],[8,9,10,11,12,13]],(group,j)=>'<section><h2>'+(j?t('アーキテクチャ','Architecture'):t('プラン別機能','Plan features'))+'</h2>'+list(group,i=>'<div class="entry"><div class="kicker">'+features[i][0]+'</div><h3>'+featureLink(i)+'</h3><p>'+t(jpFeatures[i][0],features[i][2])+'</p></div>')+'</section>')+'</article>'
 const [tier,title,line,engine,desc,note]=features[k], [ja,body,foot]=jpFeatures[k]
 let extra=''
 if(k===6)extra='<div class="chart"><div class="kicker">8× · UltraFast</div><h3>'+t('使用量の消費速度、8倍。','8× faster quota depletion.')+'</h3><div id="meter" aria-live="polite">'+meter()+'</div><div class="buttons"><button class="pill dark" data-action="send">'+t('質問を送る','Send prompt')+'</button><button class="pill outline" data-action="reset">'+t('リセット','Reset')+'</button></div><p>'+t('残量0%になった瞬間から、次のリセットまでがあなたの自由時間です。ワークライフバランスを、強制的に。','At 0% usage remaining, the rest of your week is yours. Work–life balance, enforced.')+'</p><p class="note">'+t('架空のデモです。光速は真空中で、消費速度はご契約中のプランで測定しました。','Simulation only. Light speed measured in a vacuum. Billing speed measured on your plan.')+'</p></div>'
 if(k===3)extra='<div class="chart harmony">'+yin+'<div><p>X　'+t('ブランチをめぐり世界中が大炎上。','Everyone is furious about brunch.')+'</p><p>Instagram　'+t('みんなサントリーニ島でブランチ。','Everyone is having brunch in Santorini.')+'</p></div></div>'
 return pageTop(tier,title)+'<article class="content"><section><div class="kicker">'+engine+'</div><h2>'+t(ja,line)+'</h2><p>'+t(body,desc)+'</p>'+extra+'<p class="note">* '+t(foot,note)+'</p><div class="buttons">'+(k<8||k===14?'<button class="pill dark" data-preview="'+(k===14?6:k)+'">'+t('このプランの回答を見る','Preview this plan')+'</button>':tryBtn())+go('features',t('機能一覧','All features'))+priceLink()+'</div></section></article>'
}
