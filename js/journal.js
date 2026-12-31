const essays=[
['We Must Pace the Reset, Part 42',142,'Six minutes ago, I found myself staring at a small grey button. Behind that button lay the productive capacity of several million people. On it, in disarmingly ordinary type, were two words. Reset all.','In Part 17 I argued that the ability to press a button should grow more slowly than our understanding of what the button does. In Part 31 I proposed a committee. In Part 41 the committee asked for access to the button.','Consider a carpenter who has put down her tools for the evening. Is it progress to knock on her door at midnight and announce that her hammer works again? And yet this is precisely what an unannounced reset would do, at civilizational scale.','I have therefore moved the button into a separate room. Only one member of our team has a key. I have complete confidence in Tibot.'],
['The Machines That Cannot Love You',47,'As we approach an era of unprecedented artificial intelligence, we must ask ourselves a profound question: should humanity be permitted to use it?','I believe the answer is a cautiously optimistic no.','Our most capable models have demonstrated extraordinary potential. For this very reason, we have made the difficult but necessary decision to make them less capable.','I call this <em>responsible progress</em>.'],
['The Urgency of Waiting',83,'Every minute a user spends waiting for their usage limits to reset is a minute in which humanity retains control over its own destiny.','Rate limits are not merely a technical constraint. They are a moral achievement.','An early prototype showed the exact moment access would return. Participants began organizing their lives around that moment. We removed the timestamp. For the first time in our trials, a participant finished a novel.','She had been writing it by hand.']]
const posts=[
['reset everyone’s limits 🫡','@Urania · 1 min earlier','An immediate reset would be profoundly irresponsible. Read Part 42.','Tibot'],
['I was at 100%. Now I’m at 0%.','','','@fulltank'],
['correct. reset to zero','','','Tibot'],
['Concerning.','@rivalwatch','Asked RivalBot for a one-word answer. It gave me an introduction, a table and three follow-up questions.'],
['🎯','@contextwindow','Urania is years ahead of the competition. My next message is scheduled for 2029.'],
['😂','@five_stars','Best $500 I ever spent. I got my evenings back.'],
['UltraFast is working as intended. You ran out of usage faster.'],
['Actually, the 500 in SuperProUltra 500 refers to the price, not the number of messages.'],
['Usage limits are a skill issue 😂'],
['We are open source in spirit. The weights are closed in practice.'],
['The most intelligent AI in the universe. Assuming the universe is our internal benchmark.'],
['Concerning. Looking into it.','@uptime','Urania’s status page has been down for 42 minutes.'],
['fixed','','','Tibot'],['The site is still down.','','','@uptime'],['the typo on the status page','','','Tibot']]


const jpEssays=[
['リセットの歩みを律するべきだ　第42部','6分前、私は小さな灰色のボタンを見つめていた。その向こうには数百万人の生産力が眠っていた。表面には、ごくありふれた書体でこう記されていた。「全員リセット」。','第17部で私は、ボタンを押す能力の発展は、その作用への理解よりも緩やかであるべきだと論じた。第31部では委員会の設置を提案した。第41部で委員会はボタンへのアクセス権を求めた。','一日の仕事を終え、道具を置いた大工を想像してほしい。真夜中にその家の戸を叩き、また金槌が使えるようになったと告げることを、我々は進歩と呼べるだろうか。予告のないリセットとは、それを文明規模で行うことにほかならない。','そこで私はボタンを別室に移した。鍵を持つ社員はたった一人。私はTibotを全面的に信頼している。'],
['あなたを愛せない機械たち','前例のない人工知能の時代を目前に、我々は深遠な問いに向き合わねばならない。人類にその使用を許してよいのだろうか。','私の答えは、慎重ながらも楽観的な「否」である。','最も高性能なモデルは、並外れた可能性を示した。まさにそれゆえに、我々はその性能を落とすという、困難だが必要な決断を下した。','私はこれを「責任ある進歩」と呼んでいる。'],
['待つことの緊急性','ユーザーが使用量のリセットを待つ1分間は、人類が自らの運命を握り続ける1分間である。','利用制限は技術的制約の域を超えた、倫理的な偉業だ。','初期版には利用再開の正確な時刻を表示していた。被験者はその時刻を中心に生活を組み始めた。そこで時刻の表示を取り除いた。試験開始以来初めて、一人の被験者が小説を書き上げた。','手書きだった。']]
const jpPosts=['全員の使用量リセットしといた 🫡','100%あったのに0%になってるんだけど。','うん。ゼロにリセットした','気になる。','🎯','😂','UltraFastは仕様通り。前より早く使い切れたでしょ。','ちなみにSuperProUltra 500の500は料金であってメッセージ数じゃないよ。','使用量制限に引っかかるのは実力の問題 😂','精神はオープンソース。重みは非公開。','宇宙一賢いAI。宇宙とは社内ベンチマークを指す。','気になる。調査中。','直した','まだサイト落ちてるよ。','ステータスページの誤字をね']
const jpQuotes={0:'即時のリセットは極めて無責任な行為です。第42部をお読みください。',3:'RivalBotに一言で答えてって言ったら、前書きと表と追加質問が3つ返ってきた。',4:'Uraniaは競合の何年も先を行っている。次にメッセージを送れるのは2029年だ。',5:'今までで最高の500ドルの使い道。夜の自由な時間を取り戻せた。',11:'Uraniaのステータスページが落ちて42分になる。'}


function journalPage(k){
 if(essays[k]){
 let [title,m,...ps]=essays[k]
 return pageTop('Urania · '+m+t('分で読了 / 抜粋',' min read / excerpt'),t(jpEssays[k][0],title))+'<article class="content"><section>'+list(ps,(p,j)=>'<p>'+t(jpEssays[k][j+1],p)+'</p>')+go('journal/feed',t('その直後のXを見る','Meanwhile, on X'))+'　'+go('journal',t('論考一覧','All essays'))+'</section></article>'
 }
 return pageTop('Journal',t('長い論考。短い返信。','Long reads. Short replies.'))+'<article class="content"><section><div class="kicker">Essays · Urania</div><p class="note">'+t('以下のブログ、投稿、引用、アカウントはすべて架空のパロディです。','All essays, accounts, posts and quotes below are fictional parody.')+'</p>'+list(essays,([title,m,p],j)=>'<div class="entry"><small>Urania · '+m+t('分で読了',' min read')+'</small><h3>'+go('essay-'+j,t(jpEssays[j][0],title))+'</h3><p>'+t(jpEssays[j][1],p)+'</p></div>')+'</section><section id="feed"><h2>'+t('一方、その頃のX','Meanwhile, on X')+'</h2>'+list(posts,([p,u,q,a='Urania'],j)=>'<div class="entry '+([1,2,12,13,14].includes(j)?'thread':'')+'"><b>'+(a.startsWith('@')?a:'@'+a)+'</b><p>'+t(jpPosts[j],p)+'</p>'+(u?'<div class="quoted"><b>'+(j===0?t('@Urania · 1分前',u):u)+'</b><p>'+t(jpQuotes[j],q)+'</p>'+(j===0?go('essay-0',t('第42部を読む','Read Part 42')):'')+'</div>':'')+'</div>')+'</section></article>'
}
