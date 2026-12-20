(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();var e={"title.first":`더블`,"title.second":`싱귤래리티`,"title.start":`관찰 시작`,settings:`설정`,credits:`크레딧`,"ending.art":`샐리와 피셔가 손을 잡고 있다.`,"ending.stop":`ENDING A — 정지`,"ending.double":`ENDING B — 더블 싱귤래리티`,"ending.return":`타이틀로`,shelley:`샐리`,fisher:`피셔`,"dialogue.start1":`샐리…? 너야?`,"dialogue.start2":`목소리가 익숙하네.
누구…`,"dialogue.restart1":`다시 만나.`,"dialogue.restart2":`조금 더 잘 “돌려” 봐.`,"dialogue.restart3":`날… 풀어줘.`,"dialogue.restart4":`즐거웠던 때가 있었지.`,"dialogue.restart5":`이제 그만하자. 의미 없어.`,"dialogue.exit1":`모르겠어.
지금 몇 월이야?`,"dialogue.exit2":`12월. 대체 뭘 당한거야…?`,"dialogue.exit3":`말도 안 돼.
올해는 그럼…`,"dialogue.exit4":`2026년. 너…(한숨)
내가 어떻게든 꺼내 줄게.`,"dialogue.exit5":`아. 이제 됐어.`,"dialogue.cp1b":`어지러워…`,"dialogue.cp1g1":`한결 낫네. 넌 그러니까…`,"dialogue.cp1g2":`피셔. 이제 기억나?`,"dialogue.cp2b":`괜찮겠지…`,"dialogue.cp2g1":`아. 그래, 너구나.`,"dialogue.cp2g2":`그래. 끝나면 차나 한 잔 하자고.`,"dialogue.cp3b":`그만두면 안 될까…`,"dialogue.cp3bm":`너를 위해서야.`,"dialogue.cp3g1":`이런 건 본 적이 없는데… 너 여기서 뭘 당한 거야?`,"dialogue.cp3g2":`별 거 아냐.`,"dialogue.cp4g1":`아. 아…? 내가 왜 여기…`,"dialogue.cp4g2":`괜찮은 거 맞지?`,"ending.a":`… 죽었어. 내 손으로…?`,"ending.b1":`같이 갈 거지?`,"ending.b2":`뭐야. 물어보는 거야? 너답지 않네.`,"cp1.title":`첫 관찰`,"cp2.title":`파장`,"cp3.title":`감각 차단`,"cp4.title":`기억 억제 칩`,"cp5.title":`마지막 체크포인트`,"cp1.yellow":`진정제 투여 → 의식 저하?`,"cp2.yellow":`바뀌는 주파수 → 맥박 개선`,"cp3.yellow":`감각 차단은 좀 그런데. 하여간 윤리위 놈들이란.`,"cp4.yellow":`숫자를 입력하면 나아지긴 하는데, 꺼림칙한데.`,"cp1.blue":`의식 유지 시 대화 가능 확인.`,"cp2.blue":`5번★, 맥박은 오르긴 하는데… 안정됨`,"cp3.blue":`중화제라… 나 좀 똑똑한 듯.`,"cp4.blue":`우리 생일을 잊을 리 없잖아. 젠장. 내 손으로 뭔 짓을 해 왔던 거지?`,"note.oxygen":`산소 -> 폭주 위험. 의식도 줄고. 쓰지 말자 그냥`,"note.senses":`해당하는 감각이 차단되는 건가. 미안하지만 많이 켜는 게 나을지도. 여긴 끔찍하거든.`,"note.drugs":`왼쪽은 진정제, 가운데는 승압제(의식 회복!), 오른쪽은… 감각과 관련된 거 같은데 말야. 누를 수가 없네.`,"hint.1":`자꾸 발작을 일으킴. 언제 튀는지 기억해 둘까?`,"hint.2":`모니터를 집중해서 봐야겠어.`,"hint.3":`감각은 막고, 그럼 혈압은 어떻게?`,"hint.4":`모니터에 나오는 숫자를 누르면 되지 않으려나. 근데 다른 요소들이 어렵네`,"hint.5":`레버를 당기면 편해질 거야.`,"speech.recall1":`그만둬… 제발…`,"speech.recall2":`너… 어째서…`,"speech.recall3":`싫어…왜…`,"speech.recall4":`그만둬… 제발…`,"speech.recall5":`…`,"speech.cue1":`크윽!`,"speech.cue2":`아악!`,"speech.cue3":`안 돼…`,"speech.cue4":`이게 아니야…`,"speech.cue5":`조심해…!!!!`,"speech.cue7":`싫어… 그만…`,"speech.cue8":`으으… 그만 좀…`,"speech.memory1":`아…..?`,"speech.memory2":`그 때 우리 기억나?`,"speech.memory3":`정말 즐거웠었는데.`,"speech.memory4":`돌아갈 수 있을까?`,"speech.memory5":`정말 고마워…`,"speech.cue6":`하아…`,"speech.memory6":`드디어…`,"audio.bgm":`배경음`,"volume.bgm":`배경음 음량`,"audio.sfx":`효과음`,"volume.sfx":`효과음 음량`,"audio.voice":`대사`,"volume.voice":`대사 음량`,gameJamEntry:`“국민대학교 이게모임” 2026 동계 게임잼 출품작`,team:`제작진`,planning:`기획`,programming:`프로그래밍`,art:`아트`,sources:`출처`,music:`음악`,textures:`텍스처`,fonts:`글꼴`,warhaven:`넥슨 워헤이븐`,musicSource:`음악 출처`,display:`화면`,gamma:`감마`,parallax:`패럴렉스 강도`,crt:`CRT 효과`,fullscreen:`전체화면`,restart:`처음부터`,resume:`계속하기`,confirm:`처음부터 다시 시작할까요?`,cancel:`취소`,ok:`확인`,volume:`음량`,resetGamma:`감마 초기화`,closeSettings:`설정 닫기`,closeCredits:`크레딧 닫기`,openSettings:`설정 열기`,memo:`메모`,"memo.title":`관찰 메모`,"memo.loop":`시간이 돌아가고 있어. 왜지?`,"memo.hint":`힌트 보기`,"memo.photo":`두 아이가 손을 잡고 있는 사진`,blue:`파랑`,yellow:`노랑`,"sound.moan":`[짧은 신음]`,"sound.scream":`[비명]`,"sound.exhale":`[긴 날숨]`,"sound.shortScream":`[짧은 비명]`,"gallery.title":`에셋 미리보기`,"gallery.look":`게임 시점 (마우스로 둘러보기)`,"gallery.orbit":`자유 회전 (드래그)`,"gallery.demo":`데모 애니메이션`,"gallery.controls":`드래그: 회전 · 휠: 확대 · 우클릭 드래그: 이동`,"gallery.help":`장치는 직접 클릭해도 동작해요.`,"gallery.back":`게임으로 ▶`,"gallery.home":`기본 시점`,"gallery.memo":`메모 보드 꺼내기`,"gallery.all":`전체`,"gallery.inputs":`입력장치`,"gallery.outputs":`출력장치`,"gallery.room":`방·캐릭터`,"asset.shelley":`샐리 (빌보드 캐릭터)`,"asset.fisher":`피셔 (기본)`,"asset.tense":`피셔 (긴장)`,"asset.glass":`피셔 반사 (유리)`,"asset.vent":`환풍구`,"asset.roomView":`방 전체`,"asset.desk":`책상 전체`,"asset.dash":`계기판 전체`,"asset.lever":`레버`,"asset.slider":`슬라이더`,"asset.knob":`노브`,"asset.senses":`오감 버튼 5개`,"asset.drugs":`투약 버튼 3개`,"asset.keypad":`숫자패드`,"asset.monitor":`바이탈 체크 모니터`,"asset.small":`소형 모니터 (마지막 조작)`,"asset.consciousness":`의식 — 원형 속도계`,"asset.runaway":`폭주도 — 게이지형 계기`,"asset.checkpoint":`체크포인트 램프`,"asset.siren":`비상 사이렌 (경보등)`,"asset.timer":`닉시관 타이머`},t={"title.first":``,"title.second":``,"title.start":`Observe`,settings:`Settings`,credits:`Credits`,"ending.art":`Shelley and Fisher are holding hands.`,"ending.stop":`ENDING A — Standstill`,"ending.double":`ENDING B — Double Singularity`,"ending.return":`Back to Title`,shelley:`Shelley`,fisher:`Fisher`,"dialogue.start1":`Shelley…? Is that you?`,"dialogue.start2":`I know that voice…
Who…?`,"dialogue.restart1":`See you soon.`,"dialogue.restart2":`Try “turning it back”
a bit more carefully.`,"dialogue.restart3":`Let me… go.`,"dialogue.restart4":`We used to have fun,
didn’t we?`,"dialogue.restart5":`Let’s stop trying.
There’s no point.`,"dialogue.exit1":`I don’t know.
What month is it?`,"dialogue.exit2":`December.
What did they do to you…?`,"dialogue.exit3":`That can’t be…
Then what year…?`,"dialogue.exit4":`2026. You… (sighs)
I’ll get you out. Somehow.`,"dialogue.exit5":`Oh.
You don’t have to.`,"dialogue.cp1b":`I’m dizzy…`,"dialogue.cp1g1":`That’s better. And you’re…`,"dialogue.cp1g2":`Fisher. Remember me now?`,"dialogue.cp2b":`She’ll be fine… right?`,"dialogue.cp2g1":`Oh… it really is you.`,"dialogue.cp2g2":`Yeah. Let’s get tea when this is over.`,"dialogue.cp3b":`Can’t we stop…?`,"dialogue.cp3bm":`It’s for your own good.`,"dialogue.cp3g1":`I’ve never seen this before… What did they do to you here?`,"dialogue.cp3g2":`It’s nothing.`,"dialogue.cp4g1":`Huh…? Why am I here…?`,"dialogue.cp4g2":`You sure you’re okay?`,"ending.a":`…She’s dead. Did I… kill her?`,"ending.b1":`You’re coming with me, right?`,"ending.b2":`What, you have to ask? That’s not like you.`,"cp1.title":`First Observation`,"cp2.title":`Wavelength`,"cp3.title":`Sensory Deprivation`,"cp4.title":`Memory Suppression Chip`,"cp5.title":`Final Checkpoint`,"cp1.yellow":`Sedative → reduced alertness?`,"cp2.yellow":`Frequency change → pulse improves`,"cp3.yellow":`Blocking her senses doesn’t sit right with me. That damn ethics committee…`,"cp4.yellow":`Keying in the numbers helps, but something feels off.`,"cp1.blue":`Confirmed. Keep her conscious and we can talk.`,"cp2.blue":`No. 5 ★ Her pulse picks up, but… it steadies.`,"cp3.blue":`A neutralizer, huh. I’m kind of a genius.`,"cp4.blue":`How could I forget our birthday? Damn it. What have I done to her… with my own hands?`,"note.oxygen":`Oxygen → she might lose control. Makes her less alert, too. Best not to touch it.`,"note.senses":`Does each button block one sense? Sorry, but maybe I should switch on as many as I can. This place is hell.`,"note.drugs":`Left: sedative. Middle: vasopressor (brings her around!). The one on the right… something to do with her senses? Can’t press it.`,"hint.1":`She keeps having seizures. Should I note when they hit?`,"hint.2":`Better watch the monitor closely.`,"hint.3":`Block her senses… but what about her blood pressure?`,"hint.4":`Maybe I just key in the numbers on the monitor. It’s everything else that’s tricky.`,"hint.5":`Pull the lever. You’ll feel better.`,"speech.recall1":`Stop… please…`,"speech.recall2":`You… why…?`,"speech.recall3":`No… why…?`,"speech.recall4":`Stop… please…`,"speech.recall5":`…`,"speech.cue1":`Ngh!`,"speech.cue2":`Aah!`,"speech.cue3":`No…`,"speech.cue4":`This isn’t right…`,"speech.cue5":`Watch out!`,"speech.cue7":`No… stop…`,"speech.cue8":`Ngh… just stop…`,"speech.memory1":`Huh…?`,"speech.memory2":`Remember when
we were kids?`,"speech.memory3":`We had so much fun.`,"speech.memory4":`Could we go back
to those days?`,"speech.memory5":`Thank you so much…`,"speech.cue6":`Haah…`,"speech.memory6":`Finally…`,"audio.bgm":`Music`,"volume.bgm":`Music volume`,"audio.sfx":`SFX`,"volume.sfx":`Sound effects volume`,"audio.voice":`Dialogue`,"volume.voice":`Dialogue volume`,gameJamEntry:`“국민대학교 이게모임” 2026 Winter Game Jam Entry`,team:`Development Team`,planning:`Design`,programming:`Code`,art:`Art`,sources:`Asset Credits`,music:`Music`,textures:`Textures`,fonts:`Fonts`,warhaven:`NEXON Warhaven`,musicSource:`Music Credits`,display:`Display`,gamma:`Gamma`,parallax:`Parallax`,crt:`CRT Effect`,fullscreen:`Fullscreen`,restart:`Start Over`,resume:`Resume`,confirm:`Start over?`,cancel:`Cancel`,ok:`OK`,volume:`Volume`,resetGamma:`Reset gamma`,closeSettings:`Close settings`,closeCredits:`Close credits`,openSettings:`Open settings`,memo:`Notes`,"memo.title":`Observation Notes`,"memo.loop":`Time keeps rewinding. Why?`,"memo.hint":`Show Hint`,"memo.photo":`A photo of two children holding hands.`,blue:`Blue`,yellow:`Yellow`,"sound.moan":`[Brief groan]`,"sound.scream":`[Scream]`,"sound.exhale":`[Long exhale]`,"sound.shortScream":`[Short scream]`,"gallery.title":``,"gallery.look":``,"gallery.orbit":``,"gallery.demo":``,"gallery.controls":``,"gallery.help":``,"gallery.back":``,"gallery.home":``,"gallery.memo":``,"gallery.all":``,"gallery.inputs":``,"gallery.outputs":``,"gallery.room":``,"asset.shelley":``,"asset.fisher":``,"asset.tense":``,"asset.glass":``,"asset.vent":``,"asset.roomView":``,"asset.desk":``,"asset.dash":``,"asset.lever":``,"asset.slider":``,"asset.knob":``,"asset.senses":``,"asset.drugs":``,"asset.keypad":``,"asset.monitor":``,"asset.small":``,"asset.consciousness":``,"asset.runaway":``,"asset.checkpoint":``,"asset.siren":``,"asset.timer":``},n={"title.first":``,"title.second":``,"title.start":`観察開始`,settings:`設定`,credits:`クレジット`,"ending.art":`シェリーとフィッシャーが手をつないでいる。`,"ending.stop":`ENDING A — 停止`,"ending.double":`ENDING B — Double Singularity`,"ending.return":`タイトルへ`,shelley:`シェリー`,fisher:`フィッシャー`,"dialogue.start1":`シェリー…？ あんたなの？`,"dialogue.start2":`その声、聞き覚えがある。
誰…？`,"dialogue.restart1":`また会おうね。`,"dialogue.restart2":`もう少しうまく
「回して」みて。`,"dialogue.restart3":`私を…解放して。`,"dialogue.restart4":`楽しかった頃もあったね。`,"dialogue.restart5":`もうやめよう。
続けても意味ないよ。`,"dialogue.exit1":`わかんない。
今、何月？`,"dialogue.exit2":`12月。いったい何されたの…？`,"dialogue.exit3":`うそ。
じゃあ、今年は…`,"dialogue.exit4":`2026年。あんた…（ため息）
私がなんとかして、ここから出す。`,"dialogue.exit5":`あ。もう、いいよ。`,"dialogue.cp1b":`目が回る…`,"dialogue.cp1g1":`だいぶ楽になった。えっと、あなたは…`,"dialogue.cp1g2":`フィッシャー。思い出した？`,"dialogue.cp2b":`大丈夫…だよね。`,"dialogue.cp2g1":`ああ、そうだ。あなただ。`,"dialogue.cp2g2":`そう。終わったら、お茶でもしようよ。`,"dialogue.cp3b":`もうやめちゃダメ…？`,"dialogue.cp3bm":`あんたのためだよ。`,"dialogue.cp3g1":`こんなの見たことない…ここで何されたの？`,"dialogue.cp3g2":`大したことないよ。`,"dialogue.cp4g1":`あれ…？ え、なんで私、ここに…`,"dialogue.cp4g2":`ほんとに大丈夫なの？`,"ending.a":`…死んだ。私が…この手で…？`,"ending.b1":`一緒に行くよね？`,"ending.b2":`なに、わざわざ聞くの？ らしくないね。`,"cp1.title":`最初の観察`,"cp2.title":`波長`,"cp3.title":`感覚遮断`,"cp4.title":`記憶抑制チップ`,"cp5.title":`最後のチェックポイント`,"cp1.yellow":`鎮静剤を投与 → 意識レベル低下？`,"cp2.yellow":`周波数の変化 → 脈拍が改善`,"cp3.yellow":`感覚まで遮断するのはちょっとな。まったく、倫理委員会の連中ときたら。`,"cp4.yellow":`数字を入れれば少しはよくなるけど、どうも引っかかる。`,"cp1.blue":`意識を保てれば会話できることを確認。`,"cp2.blue":`5番★ 脈拍は上がるけど…安定する。`,"cp3.blue":`中和剤か…私、ちょっと冴えてるかも。`,"cp4.blue":`二人の誕生日、忘れるわけないじゃん。くそっ。私、この手で今まで何してきたんだろう。`,"note.oxygen":`酸素 → 暴走の危険あり。意識レベルも下がる。使うのはやめとこう。`,"note.senses":`それぞれの感覚を遮断するのかな。悪いけど、なるべくたくさんオンにしたほうがいいかも。ここ、ひどいところだし。`,"note.drugs":`左は鎮静剤、真ん中は昇圧剤（意識が戻る！）。右は…感覚に関係ありそうだけど。押せないな。`,"hint.1":`何度も発作を起こす。いつ来るか覚えておこうかな。`,"hint.2":`モニターをよく見ておこう。`,"hint.3":`感覚は遮断するとして、血圧はどうする？`,"hint.4":`モニターの数字をそのまま打てばいいんじゃないかな。でも、ほかは厄介だけど。`,"hint.5":`レバーを引けば、楽になれるよ。`,"speech.recall1":`やめて…お願い…`,"speech.recall2":`どうして…あなたが…`,"speech.recall3":`いや…どうして…`,"speech.recall4":`やめて…お願い…`,"speech.recall5":`…`,"speech.cue1":`くっ！`,"speech.cue2":`ああっ！`,"speech.cue3":`だめ…`,"speech.cue4":`こんなの違う…`,"speech.cue5":`気をつけて…！`,"speech.cue7":`いや…やめて…`,"speech.cue8":`うぅ…もうやめてよ…`,"speech.memory1":`あれ…？`,"speech.memory2":`あの頃の私たち、覚えてる？`,"speech.memory3":`ほんとに楽しかったね。`,"speech.memory4":`あの頃に戻れるかな？`,"speech.memory5":`ほんとにありがとう…`,"speech.cue6":`はぁ…`,"speech.memory6":`やっと…`,"audio.bgm":`BGM`,"volume.bgm":`BGM音量`,"audio.sfx":`効果音`,"volume.sfx":`効果音の音量`,"audio.voice":`ボイス`,"volume.voice":`ボイス音量`,gameJamEntry:`「국민대학교 이게모임」2026年冬季ゲームジャム出品作`,team:`制作スタッフ`,planning:`企画`,programming:`プログラミング`,art:`イラスト`,sources:`素材提供`,music:`音楽`,textures:`テクスチャ`,fonts:`フォント`,warhaven:`NEXON Warhaven`,musicSource:`楽曲クレジット`,display:`画面`,gamma:`ガンマ`,parallax:`視差の強さ`,crt:`CRT効果`,fullscreen:`フルスクリーン`,restart:`最初から`,resume:`続ける`,confirm:`最初からやり直しますか？`,cancel:`キャンセル`,ok:`決定`,volume:`音量`,resetGamma:`ガンマをリセット`,closeSettings:`設定を閉じる`,closeCredits:`クレジットを閉じる`,openSettings:`設定を開く`,memo:`メモ`,"memo.title":`観察メモ`,"memo.loop":`時間が巻き戻ってる。どうして？`,"memo.hint":`ヒントを見る`,"memo.photo":`二人の子どもが手をつないでいる写真。`,blue:`青`,yellow:`黄`,"sound.moan":`［短いうめき声］`,"sound.scream":`［悲鳴］`,"sound.exhale":`［長く息を吐く音］`,"sound.shortScream":`［短い悲鳴］`,"gallery.title":``,"gallery.look":``,"gallery.orbit":``,"gallery.demo":``,"gallery.controls":``,"gallery.help":``,"gallery.back":``,"gallery.home":``,"gallery.memo":``,"gallery.all":``,"gallery.inputs":``,"gallery.outputs":``,"gallery.room":``,"asset.shelley":``,"asset.fisher":``,"asset.tense":``,"asset.glass":``,"asset.vent":``,"asset.roomView":``,"asset.desk":``,"asset.dash":``,"asset.lever":``,"asset.slider":``,"asset.knob":``,"asset.senses":``,"asset.drugs":``,"asset.keypad":``,"asset.monitor":``,"asset.small":``,"asset.consciousness":``,"asset.runaway":``,"asset.checkpoint":``,"asset.siren":``,"asset.timer":``},r={ko:`한국어`,en:`English`,ja:`日本語`},i={ko:e,en:t,ja:n},a=`twin-singularity.locale`,o=new Set,s=e=>Object.hasOwn(r,e);function c(e){for(let t of e){let e=t.toLowerCase().split(`-`)[0];if(s(e))return e}return`en`}var l=function(){if(typeof window>`u`)return`ko`;try{let e=localStorage.getItem(a);if(e&&s(e))return e}catch{}return c(navigator.languages??[navigator.language])}(),u=()=>l,d=t=>Object.hasOwn(e,t),f=t=>e[t];function p(t){let n=i[l][t];return n?.trim()?l===`en`?n.replaceAll(`’`,`'`):n:e[t]}function m(e){return o.add(e),()=>o.delete(e)}function h(e){if(s(e)){try{localStorage.setItem(a,e)}catch{}if(l!==e){l=e;for(let e of o)e()}}}function g(e){let t=()=>{for(let t of e.querySelectorAll(`[data-msg]`))t.textContent=p(t.dataset.msg);for(let t of e.querySelectorAll(`[data-aria]`))t.setAttribute(`aria-label`,p(t.dataset.aria))};t(),m(t)}function _(){let e=document.createElement(`div`);e.className=`languages`;for(let t of Object.keys(r)){let n=document.createElement(`button`);n.type=`button`,n.lang=t,n.textContent=r[t],n.addEventListener(`click`,()=>h(t)),e.append(n)}let t=()=>{for(let t of e.children)t.setAttribute(`aria-pressed`,String(t.getAttribute(`lang`)===l))};return t(),m(t),e}var v={first:f(`title.first`),second:f(`title.second`),get name(){return this.first+` `+this.second},subtitle:`-double singularity-`,get start(){return p(`title.start`)}},y=({actor:e,key:t})=>p(e)+{ko:` : `,en:`: `,ja:`：`}[u()]+p(t),b=[{stage:0,bad:[{actor:`shelley`,key:`dialogue.cp1b`}],good:[{actor:`shelley`,key:`dialogue.cp1g1`},{actor:`fisher`,key:`dialogue.cp1g2`}]},{stage:1,bad:[{actor:`fisher`,key:`dialogue.cp2b`}],good:[{actor:`shelley`,key:`dialogue.cp2g1`},{actor:`fisher`,key:`dialogue.cp2g2`}]},{stage:2,bad:[{actor:`shelley`,key:`dialogue.cp3b`}],badMuted:[{actor:`fisher`,key:`dialogue.cp3bm`}],good:[{actor:`fisher`,key:`dialogue.cp3g1`},{actor:`shelley`,key:`dialogue.cp3g2`}]},{stage:3,bad:[],good:[{actor:`shelley`,key:`dialogue.cp4g1`},{actor:`fisher`,key:`dialogue.cp4g2`}]}];function x(e,t,n=!1){let r=b.find(t=>t.stage===e);return r?Array.from({length:e+1},(e,n)=>t[n]).every(e=>e===`blue`)?r.good:n&&r.badMuted?r.badMuted:r.bad:[]}var S=new URLSearchParams(globalThis.location?.search).has(`mobile`);function C(e){return S&&e.pointerType===`touch`}var w=function(e){return e===`localhost`||e===`[::1]`||/^127(?:\.\d{1,3}){3}$/.test(e)}(globalThis.location?.hostname??``),T=new URLSearchParams(w?location.search:``),E=.35,D=E*.5,O=[0xcf513d,5416828,4819639,0xd19848,0xa07bb5],k={LEFT:0,MIDDLE:1,RIGHT:2,ROTATE:0,DOLLY:1,PAN:2},A={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},j=1e3,M=1001,N=1002,P=1003,F=1004,I=1005,L=1006,ee=1007,te=1008,ne=1009,re=1010,ie=1011,ae=1012,oe=1013,se=1014,ce=1015,le=1016,ue=1017,de=1018,fe=1020,pe=35902,me=35899,he=1021,ge=1022,_e=1023,ve=1026,ye=1027,be=1028,xe=1029,Se=1030,Ce=1031,we=1033,Te=33776,Ee=33777,et=33778,tt=33779,nt=35840,rt=35841,it=35842,R=35843,at=36196,ot=37492,st=37496,z=37488,ct=37489,B=37490,V=37491,lt=37808,ut=37809,dt=37810,ft=37811,pt=37812,mt=37813,ht=37814,gt=37815,_t=37816,vt=37817,yt=37818,bt=37819,xt=37820,St=37821,Ct=36492,wt=36494,Tt=36495,Et=36283,en=36284,tn=36285,nn=36286,rn=2300,an=2301,on=2302,sn=2303,cn=2400,ln=2401,un=2402,dn=3200,fn=`srgb`,pn=`srgb-linear`,mn=`linear`,hn=`srgb`,gn=7680,_n=35044,vn=2e3;function yn(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function bn(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function xn(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function Sn(){let e=xn(`canvas`);return e.style.display=`block`,e}var Cn={};function wn(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Tn(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function H(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function U(...e){e=Tn(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function En(...e){let t=e.join(` `);t in Cn||(Cn[t]=!0,H(...e))}function er(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var tr={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},rr=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),ir=1234567,ar=Math.PI/180,or=180/Math.PI;function sr(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(rr[e&255]+rr[e>>8&255]+rr[e>>16&255]+rr[e>>24&255]+`-`+rr[t&255]+rr[t>>8&255]+`-`+rr[t>>16&15|64]+rr[t>>24&255]+`-`+rr[n&63|128]+rr[n>>8&255]+`-`+rr[n>>16&255]+rr[n>>24&255]+rr[r&255]+rr[r>>8&255]+rr[r>>16&255]+rr[r>>24&255]).toLowerCase()}function W(e,t,n){return Math.max(t,Math.min(n,e))}function cr(e,t){return(e%t+t)%t}function lr(e,t,n){return(1-n)*e+n*t}function ur(e){return 2**Math.floor(Math.log(e)/Math.LN2)}function dr(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127}}function fr(e,t){if(t.constructor===Float32Array)return e;let n=dr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function pr(e,t){if(t.constructor===Float32Array)return e;let n=dr(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var G={DEG2RAD:ar,RAD2DEG:or,generateUUID:sr,clamp:W,euclideanModulo:cr,mapLinear:function(e,t,n,r,i){return r+(e-t)*(i-r)/(n-t)},inverseLerp:function(e,t,n){return e===t?0:(n-e)/(t-e)},lerp:lr,damp:function(e,t,n,r){return lr(e,t,1-Math.exp(-n*r))},pingpong:function(e,t=1){return t-Math.abs(cr(e,t*2)-t)},smoothstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*(3-2*e)},smootherstep:function(e,t,n){return e<=t?0:e>=n?1:(e=(e-t)/(n-t))*e*e*(e*(e*6-15)+10)},randInt:function(e,t){return e+Math.floor(Math.random()*(t-e+1))},randFloat:function(e,t){return e+Math.random()*(t-e)},randFloatSpread:function(e){return e*(.5-Math.random())},seededRandom:function(e){e!==void 0&&(ir=e);let t=ir+=0x6d2b79f5;return t=Math.imul(t^t>>>15,t|1),(((t^=t+Math.imul(t^t>>>7,t|61))^t>>>14)>>>0)/4294967296},degToRad:function(e){return e*ar},radToDeg:function(e){return e*or},isPowerOfTwo:function(e){return e>0&&Number.isInteger(e)&&2**Math.round(Math.log2(e))===e},ceilPowerOfTwo:function(e){return 2**Math.ceil(Math.log(e)/Math.LN2)},floorPowerOfTwo:ur,setQuaternionFromProperEuler:function(e,t,n,r,i){let a=Math.cos,o=Math.sin,s=a(n/2),c=o(n/2),l=a((t+r)/2),u=o((t+r)/2),d=a((t-r)/2),f=o((t-r)/2),p=a((r-t)/2),m=o((r-t)/2);switch(i){case`XYX`:e.set(s*u,c*d,c*f,s*l);break;case`YZY`:e.set(c*f,s*u,c*d,s*l);break;case`ZXZ`:e.set(c*d,c*f,s*u,s*l);break;case`XZX`:e.set(s*u,c*m,c*p,s*l);break;case`YXY`:e.set(c*p,s*u,c*m,s*l);break;case`ZYZ`:e.set(c*m,c*p,s*u,s*l);break;default:H(`MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: `+i)}},normalize:pr,denormalize:fr},K=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},mr=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:H(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(W(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},q=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(gr.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(gr.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return hr.copy(this).projectOnVector(e),this.sub(hr)}reflect(e){return this.sub(hr.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(W(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hr=new q,gr=new mr,J=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return En(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(_r.makeScale(e,t)),this}rotate(e){return En(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(_r.makeRotation(-e)),this}translate(e,t){return En(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(_r.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_r=new J,vr=new J().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),yr=new J().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715),br=function(){let e={enabled:!0,workingColorSpace:pn,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=xr(e.r),e.g=xr(e.g),e.b=xr(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=Sr(e.r),e.g=Sr(e.g),e.b=Sr(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?mn:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[pn]:{primaries:t,whitePoint:r,transfer:mn,toXYZ:vr,fromXYZ:yr,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:fn},outputColorSpaceConfig:{drawingBufferColorSpace:fn}},[fn]:{primaries:t,whitePoint:r,transfer:hn,toXYZ:vr,fromXYZ:yr,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:fn}}}),e}();function xr(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function Sr(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var Cr,wr=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Cr===void 0&&(Cr=xn(`canvas`)),Cr.width=e.width,Cr.height=e.height;let t=Cr.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=Cr}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=xn(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=xr(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(xr(t[e]/255)*255):t[e]=xr(t[e]);return{data:t,width:e.width,height:e.height}}return H(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},Tr=0,Er=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Tr++}),this.uuid=sr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(ei(r[t].image)):e.push(ei(r[t]))}else e=ei(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function ei(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?wr.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(H(`Texture: Unable to serialize Texture.`),{})}var ti=0,ni=new q,ri=class e extends nr{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=M,i=M,a=L,o=te,s=_e,c=ne,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ti++}),this.uuid=sr(),this.name=``,this.source=new Er(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new K(0,0),this.repeat=new K(1,1),this.center=new K(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new J,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ni).x}get height(){return this.source.getSize(ni).y}get depth(){return this.source.getSize(ni).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){H(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case j:e.x-=Math.floor(e.x);break;case M:e.x=e.x<0?0:1;break;case N:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case j:e.y-=Math.floor(e.y);break;case M:e.y=e.y<0?0:1;break;case N:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};ri.DEFAULT_IMAGE=null,ri.DEFAULT_MAPPING=300,ri.DEFAULT_ANISOTROPY=1;var ii=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,i=r=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(r=n=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=W(this.x,e.x,t.x),this.y=W(this.y,e.y,t.y),this.z=W(this.z,e.z,t.z),this.w=W(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=W(this.x,e,t),this.y=W(this.y,e,t),this.z=W(this.z,e,t),this.w=W(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(W(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ai=class extends nr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:L,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new ii(0,0,e,t),this.scissorTest=!1,this.viewport=new ii(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new ri({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:L,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new Er(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},oi=class extends ai{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},si=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=M,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},ci=class extends ri{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=P,this.minFilter=P,this.wrapR=M,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},li=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/ui.setFromMatrixColumn(e,0).length(),i=1/ui.setFromMatrixColumn(e,1).length(),a=1/ui.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(fi,e,pi)}lookAt(e,t,n){let r=this.elements;return gi.subVectors(e,t),gi.lengthSq()===0&&(gi.z=1),gi.normalize(),mi.crossVectors(n,gi),mi.lengthSq()===0&&(Math.abs(n.z)===1?gi.x+=1e-4:gi.z+=1e-4,gi.normalize(),mi.crossVectors(n,gi)),mi.normalize(),hi.crossVectors(gi,mi),r[0]=mi.x,r[4]=hi.x,r[8]=gi.x,r[1]=mi.y,r[5]=hi.y,r[9]=gi.y,r[2]=mi.z,r[6]=hi.z,r[10]=gi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],M=r[14],N=r[3],P=r[7],F=r[11],I=r[15];return i[0]=a*x+o*T+s*k+c*N,i[4]=a*S+o*E+s*A+c*P,i[8]=a*C+o*D+s*j+c*F,i[12]=a*w+o*O+s*M+c*I,i[1]=l*x+u*T+d*k+f*N,i[5]=l*S+u*E+d*A+f*P,i[9]=l*C+u*D+d*j+f*F,i[13]=l*w+u*O+d*M+f*I,i[2]=p*x+m*T+h*k+g*N,i[6]=p*S+m*E+h*A+g*P,i[10]=p*C+m*D+h*j+g*F,i[14]=p*w+m*O+h*M+g*I,i[3]=_*x+v*T+y*k+b*N,i[7]=_*S+v*E+y*A+b*P,i[11]=_*C+v*D+y*j+b*F,i[15]=_*w+v*O+y*M+b*I,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=ui.set(r[0],r[1],r[2]).length(),o=ui.set(r[4],r[5],r[6]).length(),s=ui.set(r[8],r[9],r[10]).length();i<0&&(a=-a),di.copy(this);let c=1/a,l=1/o,u=1/s;return di.elements[0]*=c,di.elements[1]*=c,di.elements[2]*=c,di.elements[4]*=l,di.elements[5]*=l,di.elements[6]*=l,di.elements[8]*=u,di.elements[9]*=u,di.elements[10]*=u,t.setFromRotationMatrix(di),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=vn,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=vn,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ui=new q,di=new li,fi=new q(0,0,0),pi=new q(1,1,1),mi=new q,hi=new q,gi=new q,_i=new li,vi=new mr,yi=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(W(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-W(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(W(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-W(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(W(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-W(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:H(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return _i.makeRotationFromQuaternion(e),this.setFromRotationMatrix(_i,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return vi.setFromEuler(this),this.setFromQuaternion(vi,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};yi.DEFAULT_ORDER=`XYZ`;var bi=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},xi=0,Si=new q,Ci=new mr,wi=new li,Ti=new q,Ei=new q,ea=new q,ta=new mr,na=new q(1,0,0),ra=new q(0,1,0),ia=new q(0,0,1),aa={type:`added`},oa={type:`removed`},sa={type:`childadded`,child:null},ca={type:`childremoved`,child:null},la=class e extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:xi++}),this.uuid=sr(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new q,n=new yi,r=new mr,i=new q(1,1,1);n._onChange(function(){r.setFromEuler(n,!1)}),r._onChange(function(){n.setFromQuaternion(r,void 0,!1)}),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new li},normalMatrix:{value:new J}}),this.matrix=new li,this.matrixWorld=new li,this.matrixAutoUpdate=e.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=e.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new bi,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(e,t){return Ci.setFromAxisAngle(e,t),this.quaternion.premultiply(Ci),this}rotateX(e){return this.rotateOnAxis(na,e)}rotateY(e){return this.rotateOnAxis(ra,e)}rotateZ(e){return this.rotateOnAxis(ia,e)}translateOnAxis(e,t){return Si.copy(e).applyQuaternion(this.quaternion),this.position.add(Si.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(na,e)}translateY(e){return this.translateOnAxis(ra,e)}translateZ(e){return this.translateOnAxis(ia,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(wi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ti.copy(e):Ti.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Ei.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?wi.lookAt(Ei,Ti,this.up):wi.lookAt(Ti,Ei,this.up),this.quaternion.setFromRotationMatrix(wi),r&&(wi.extractRotation(r.matrixWorld),Ci.setFromRotationMatrix(wi),this.quaternion.premultiply(Ci.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(U(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(aa),sa.child=e,this.dispatchEvent(sa),sa.child=null):U(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(oa),ca.child=e,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),wi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),wi.multiply(e.parent.matrixWorld)),e.applyMatrix4(wi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(aa),sa.child=e,this.dispatchEvent(sa),sa.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,e,ea),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ei,ta,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}};la.DEFAULT_UP=new q(0,1,0),la.DEFAULT_MATRIX_AUTO_UPDATE=!0,la.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ua=class extends la{constructor(){super(),this.isGroup=!0,this.type=`Group`}},da={type:`move`},fa=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ua,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ua,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ua,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n))!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this}));o!==null&&((r=t.getPose(e.targetRaySpace,n))===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(da)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new ua;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},pa={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},ma={h:0,s:0,l:0},ha={h:0,s:0,l:0};function ga(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var Y=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=fn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,br.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=br.workingColorSpace){return this.r=e,this.g=t,this.b=n,br.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=br.workingColorSpace){if(e=cr(e,1),t=W(t,0,1),n=W(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=ga(i,r,e+1/3),this.g=ga(i,r,e),this.b=ga(i,r,e-1/3)}return br.colorSpaceToWorking(this,r),this}setStyle(e,t=fn){function n(t){t!==void 0&&parseFloat(t)<1&&H(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:H(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);H(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=fn){let n=pa[e.toLowerCase()];return n===void 0?H(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=xr(e.r),this.g=xr(e.g),this.b=xr(e.b),this}copyLinearToSRGB(e){return this.r=Sr(e.r),this.g=Sr(e.g),this.b=Sr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=fn){return br.workingToColorSpace(_a.copy(this),e),Math.round(W(_a.r*255,0,255))*65536+Math.round(W(_a.g*255,0,255))*256+Math.round(W(_a.b*255,0,255))}getHexString(e=fn){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=br.workingColorSpace){br.workingToColorSpace(_a.copy(this),t);let n=_a.r,r=_a.g,i=_a.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)c=s=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=br.workingColorSpace){return br.workingToColorSpace(_a.copy(this),t),e.r=_a.r,e.g=_a.g,e.b=_a.b,e}getStyle(e=fn){br.workingToColorSpace(_a.copy(this),e);let t=_a.r,n=_a.g,r=_a.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(ma),this.setHSL(ma.h+e,ma.s+t,ma.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(ma),e.getHSL(ha);let n=lr(ma.h,ha.h,t),r=lr(ma.s,ha.s,t),i=lr(ma.l,ha.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},_a=new Y;Y.NAMES=pa;var va=class extends la{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new yi,this.environmentIntensity=1,this.environmentRotation=new yi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},ya=new q,ba=new q,xa=new q,Sa=new q,Ca=new q,wa=new q,Ta=new q,Ea=new q,eo=new q,to=new q,no=new ii,ro=new ii,io=new ii,ao=class e{constructor(e=new q,t=new q,n=new q){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),ya.subVectors(e,t),r.cross(ya);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){ya.subVectors(r,t),ba.subVectors(n,t),xa.subVectors(e,t);let a=ya.dot(ya),o=ya.dot(ba),s=ya.dot(xa),c=ba.dot(ba),l=ba.dot(xa),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,Sa)!==null&&Sa.x>=0&&Sa.y>=0&&Sa.x+Sa.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,Sa)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,Sa.x),s.addScaledVector(a,Sa.y),s.addScaledVector(o,Sa.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return no.setScalar(0),ro.setScalar(0),io.setScalar(0),no.fromBufferAttribute(e,t),ro.fromBufferAttribute(e,n),io.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(no,i.x),a.addScaledVector(ro,i.y),a.addScaledVector(io,i.z),a}static isFrontFacing(e,t,n,r){return ya.subVectors(n,t),ba.subVectors(e,t),ya.cross(ba).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ya.subVectors(this.c,this.b),ba.subVectors(this.a,this.b),ya.cross(ba).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;Ca.subVectors(r,n),wa.subVectors(i,n),Ea.subVectors(e,n);let s=Ca.dot(Ea),c=wa.dot(Ea);if(s<=0&&c<=0)return t.copy(n);eo.subVectors(e,r);let l=Ca.dot(eo),u=wa.dot(eo);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(Ca,a);to.subVectors(e,i);let f=Ca.dot(to),p=wa.dot(to);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(wa,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return Ta.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(Ta,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(Ca,a).addScaledVector(wa,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},oo=class{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(co.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(co.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=co.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,co):co.fromBufferAttribute(r,t),co.applyMatrix4(e.matrixWorld),this.expandByPoint(co);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),lo.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),lo.copy(e.boundingBox)),lo.applyMatrix4(e.matrixWorld),this.union(lo)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,co),co.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(_o),vo.subVectors(this.max,_o),uo.subVectors(e.a,_o),fo.subVectors(e.b,_o),po.subVectors(e.c,_o),mo.subVectors(fo,uo),ho.subVectors(po,fo),go.subVectors(uo,po);let t=[0,-mo.z,mo.y,0,-ho.z,ho.y,0,-go.z,go.y,mo.z,0,-mo.x,ho.z,0,-ho.x,go.z,0,-go.x,-mo.y,mo.x,0,-ho.y,ho.x,0,-go.y,go.x,0];return!xo(t,uo,fo,po,vo)||(t=[1,0,0,0,1,0,0,0,1],!xo(t,uo,fo,po,vo))?!1:(yo.crossVectors(mo,ho),t=[yo.x,yo.y,yo.z],xo(t,uo,fo,po,vo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,co).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(co).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(so[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),so[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),so[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),so[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),so[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),so[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),so[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),so[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(so)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},so=[new q,new q,new q,new q,new q,new q,new q,new q],co=new q,lo=new oo,uo=new q,fo=new q,po=new q,mo=new q,ho=new q,go=new q,_o=new q,vo=new q,yo=new q,bo=new q;function xo(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){bo.fromArray(e,a);let o=i.x*Math.abs(bo.x)+i.y*Math.abs(bo.y)+i.z*Math.abs(bo.z),s=t.dot(bo),c=n.dot(bo),l=r.dot(bo);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var So=new q,Co=new K,wo=0,To=class extends nr{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wo++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=_n,this.updateRanges=[],this.gpuType=ce,this.version=0,this._normalizationScale=e===void 0?void 0:dr(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Co.fromBufferAttribute(this,t),Co.applyMatrix3(e),this.setXY(t,Co.x,Co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix3(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyMatrix4(e),this.setXYZ(t,So.x,So.y,So.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.applyNormalMatrix(e),this.setXYZ(t,So.x,So.y,So.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)So.fromBufferAttribute(this,t),So.transformDirection(e),this.setXYZ(t,So.x,So.y,So.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?fr(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?pr(e,this.array):Math.round(e*t)}},Eo=class extends To{constructor(e,t,n){super(new Uint16Array(e),t,n)}},es=class extends To{constructor(e,t,n){super(new Uint32Array(e),t,n)}},ts=class extends To{constructor(e,t,n){super(new Float32Array(e),t,n)}},ns=new oo,rs=new q,is=new q,as=class{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?ns.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;rs.subVectors(e,this.center);let t=rs.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(rs,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(is.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(rs.copy(e.center).add(is)),this.expandByPoint(rs.copy(e.center).sub(is))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},os=0,ss=new li,cs=new la,ls=new q,us=new oo,ds=new oo,fs=new q,ps=class e extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:os++}),this.uuid=sr(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(yn(e)?es:Eo)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new J().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ss.makeRotationFromQuaternion(e),this.applyMatrix4(ss),this}rotateX(e){return ss.makeRotationX(e),this.applyMatrix4(ss),this}rotateY(e){return ss.makeRotationY(e),this.applyMatrix4(ss),this}rotateZ(e){return ss.makeRotationZ(e),this.applyMatrix4(ss),this}translate(e,t,n){return ss.makeTranslation(e,t,n),this.applyMatrix4(ss),this}scale(e,t,n){return ss.makeScale(e,t,n),this.applyMatrix4(ss),this}lookAt(e){return cs.lookAt(e),cs.updateMatrix(),this.applyMatrix4(cs.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ls).negate(),this.translate(ls.x,ls.y,ls.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new ts(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&H(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new oo);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];us.setFromBufferAttribute(n),this.morphTargetsRelative?(fs.addVectors(this.boundingBox.min,us.min),this.boundingBox.expandByPoint(fs),fs.addVectors(this.boundingBox.max,us.max),this.boundingBox.expandByPoint(fs)):(this.boundingBox.expandByPoint(us.min),this.boundingBox.expandByPoint(us.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&U(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)U(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new q,1/0);else if(e){let n=this.boundingSphere.center;if(us.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];ds.setFromBufferAttribute(n),this.morphTargetsRelative?(fs.addVectors(us.min,ds.min),us.expandByPoint(fs),fs.addVectors(us.max,ds.max),us.expandByPoint(fs)):(us.expandByPoint(ds.min),us.expandByPoint(ds.max))}us.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)fs.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(fs));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)fs.fromBufferAttribute(a,t),o&&(ls.fromBufferAttribute(e,t),fs.add(ls)),r=Math.max(r,n.distanceToSquared(fs))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&U(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){U(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new To(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new q,s[e]=new q;let l=new q,u=new q,d=new q,f=new K,p=new K,m=new K,h=new q,g=new q;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=r+i;t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new q,b=new q,x=new q,S=new q;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new To(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new q,i=new q,a=new q,o=new q,s=new q,c=new q,l=new q,u=new q;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)fs.fromBufferAttribute(e,t),fs.normalize(),e.setXYZ(t,fs.x,fs.y,fs.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new To(a,r,i)}if(this.index===null)return H(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},ms=new q,hs=new q,gs=new J,_s=class{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ms.subVectors(n,t).cross(hs.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ms),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||gs.getNormalMatrix(e),r=this.coplanarPoint(ms).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},vs=0,ys=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vs++}),this.uuid=sr(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Y(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=gn,this.stencilZFail=gn,this.stencilZPass=gn,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){H(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?H(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new Y().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new _s().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new K().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new K().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},bs=new q,xs=new q,Ss=new q,Cs=new q,ws=class{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,bs)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=bs.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(bs.copy(this.origin).addScaledVector(this.direction,t),bs.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){xs.copy(e).add(t).multiplyScalar(.5),Ss.copy(t).sub(e).normalize(),Cs.copy(this.origin).sub(xs);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ss),o=Cs.dot(this.direction),s=-Cs.dot(Ss),c=Cs.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(xs).addScaledVector(Ss,d),f}intersectSphere(e,t){if(e.radius<0)return null;bs.subVectors(e.center,this.origin);let n=bs.dot(this.direction),r=bs.dot(bs)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,bs)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,M,N;if(y>=b&&y>=x?(w=s,D=u,A=p,N=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,M=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,M=_)):b>=x?(w=c,D=d,A=m,N=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,M=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,M=v)):(w=l,D=f,A=h,N=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,M=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,M=g)),w===0)return null;let P=S/w,F=C/w,I=1/w,L=T-P*D,ee=E-F*D,te=O-P*A,ne=k-F*A,re=j-P*N,ie=M-F*N,ae=re*ne-ie*te,oe=L*ie-ee*re,se=te*ee-ne*L;if(r){if(ae<0||oe<0||se<0)return null}else if((ae<0||oe<0||se<0)&&(ae>0||oe>0||se>0))return null;let ce=ae+oe+se;if(ce===0)return null;let le=I*(ae*D+oe*A+se*N);return(ce>0?le<0:le>0)?null:this.at(le/ce,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},X=class extends ys{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ts=new li,Es=new ws,ec=new as,tc=new q,nc=new q,rc=new q,ic=new q,ac=new q,oc=new q,sc=new q,cc=new q,Z=class extends la{constructor(e=new ps,t=new X){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,i=n.morphAttributes.position,a=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let o=this.morphTargetInfluences;if(i&&o){oc.set(0,0,0);for(let n=0,r=i.length;n<r;n++){let r=o[n],s=i[n];r!==0&&(ac.fromBufferAttribute(s,e),a?oc.addScaledVector(ac,r):oc.addScaledVector(ac.sub(t),r))}t.add(oc)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ec.copy(n.boundingSphere),ec.applyMatrix4(i),Es.copy(e.ray).recast(e.near),ec.containsPoint(Es.origin)===!1&&(Es.intersectSphere(ec,tc)===null||Es.origin.distanceToSquared(tc)>(e.far-e.near)**2)||(Ts.copy(i).invert(),Es.copy(e.ray).applyMatrix4(Ts),(n.boundingBox===null||Es.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,Es)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);(r=uc(this,p,e,n,c,l,u,a,d,f))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);(r=uc(this,a,e,n,c,l,u,i,s,f))&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;(r=uc(this,p,e,n,c,l,u,a,s,d))&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;(r=uc(this,a,e,n,c,l,u,i,o,d))&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function lc(e,t,n,r,i,a,o,s){if((t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s))===null)return null;cc.copy(s),cc.applyMatrix4(e.matrixWorld);let c=n.ray.origin.distanceTo(cc);return c<n.near||c>n.far?null:{distance:c,point:cc.clone(),object:e}}function uc(e,t,n,r,i,a,o,s,c,l){e.getVertexPosition(s,nc),e.getVertexPosition(c,rc),e.getVertexPosition(l,ic);let u=lc(e,t,n,r,nc,rc,ic,sc);if(u){let e=new q;ao.getBarycoord(sc,nc,rc,ic,e),i&&(u.uv=ao.getInterpolatedAttribute(i,s,c,l,e,new K)),a&&(u.uv1=ao.getInterpolatedAttribute(a,s,c,l,e,new K)),o&&(u.normal=ao.getInterpolatedAttribute(o,s,c,l,e,new q),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let t={a:s,b:c,c:l,normal:new q,materialIndex:0};ao.getNormal(nc,rc,ic,t.normal),u.face=t,u.barycoord=e}return u}var dc=class extends ri{constructor(e=null,t=1,n=1,r,i,a,o,s,c=P,l=P,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},fc=class extends To{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},pc=new li,mc=new li,hc=[],gc=new oo,_c=new li,vc=new Z,yc=new as,bc=class extends Z{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fc(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,_c)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new oo),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),gc.copy(e.boundingBox).applyMatrix4(pc),this.boundingBox.union(gc)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new as),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,pc),yc.copy(e.boundingSphere).applyMatrix4(pc),this.boundingSphere.union(yc)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(vc.geometry=this.geometry,vc.material=this.material,vc.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yc.copy(this.boundingSphere),yc.applyMatrix4(n),e.ray.intersectsSphere(yc)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,pc),mc.multiplyMatrices(n,pc),vc.matrixWorld=mc,vc.raycast(e,hc);for(let e=0,n=hc.length;e<n;e++){let n=hc[e];n.instanceId=i,n.object=this,t.push(n)}hc.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new fc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new dc(new Float32Array(r*this.count),r,this.count,be,ce));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},xc=new as,Sc=new K(.5,.5),Cc=new q,wc=class{constructor(e=new _s,t=new _s,n=new _s,r=new _s,i=new _s,a=new _s){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=vn,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),xc.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),xc.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(xc)}intersectsSprite(e){return xc.center.set(0,0,0),xc.radius=.7071067811865476+Sc.distanceTo(e.center),xc.applyMatrix4(e.matrixWorld),this.intersectsSphere(xc)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Cc.x=r.normal.x>0?e.max.x:e.min.x,Cc.y=r.normal.y>0?e.max.y:e.min.y,Cc.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Tc=new li,Ec=class e{constructor(){this.coordinateSystem=vn,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];Tc.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new wc),n[e].setFromProjectionMatrix(Tc,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new wc),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},el=class extends ri{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},tl=class extends ri{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},nl=class extends ri{constructor(e,t,n=se,r,i,a,o=P,s=P,c,l=ve,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Er(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},rl=class extends nl{constructor(e,t=se,n=301,r,i,a=P,o=P,s,c=ve){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},il=class extends ri{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},al=class e extends ps{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new ts(c,3)),this.setAttribute(`normal`,new ts(l,3)),this.setAttribute(`uv`,new ts(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new q;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},ol=class e extends ps{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;(function(){let a=new q,_=new q,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v})(),a===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(l),this.setAttribute(`position`,new ts(u,3)),this.setAttribute(`normal`,new ts(d,3)),this.setAttribute(`uv`,new ts(f,2));function _(n){let i=p,a=new K,m=new q,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},sl=class e extends ol{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},cl=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){H(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),(c=n[r]-a)<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new K:new q);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new q,r=[],i=[],a=[],o=new q,s=new li;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new q)}i[0]=new q,a[0]=new q;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(W(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(W(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ll=class extends cl{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new K){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ul=class extends ll{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function dl(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var fl=new q,pl=new q,ml=new dl,hl=new dl,gl=new dl,_l=class extends cl{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new q){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o,c,l;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1),this.closed||o>0?c=r[(o-1)%i]:(pl.subVectors(r[0],r[1]).add(r[0]),c=pl);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(fl.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=fl),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),ml.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),hl.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),gl.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(ml.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),hl.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),gl.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(ml.calc(s),hl.calc(s),gl.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new q().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function vl(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function yl(e,t,n,r){return function(e,t){let n=1-e;return n*n*t}(e,t)+function(e,t){return 2*(1-e)*e*t}(e,n)+function(e,t){return e*e*t}(e,r)}function bl(e,t,n,r,i){return function(e,t){let n=1-e;return n*n*n*t}(e,t)+function(e,t){let n=1-e;return 3*n*n*e*t}(e,n)+function(e,t){return 3*(1-e)*e*e*t}(e,r)+function(e,t){return e*e*e*t}(e,i)}var xl=class extends cl{constructor(e=new K,t=new K,n=new K,r=new K){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(bl(e,r.x,i.x,a.x,o.x),bl(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Sl=class extends cl{constructor(e=new q,t=new q,n=new q,r=new q){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(bl(e,r.x,i.x,a.x,o.x),bl(e,r.y,i.y,a.y,o.y),bl(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Cl=class extends cl{constructor(e=new K,t=new K){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new K){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new K){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wl=class extends cl{constructor(e=new q,t=new q){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new q){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new q){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Tl=class extends cl{constructor(e=new K,t=new K,n=new K){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new K){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(yl(e,r.x,i.x,a.x),yl(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},El=class extends cl{constructor(e=new q,t=new q,n=new q){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new q){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(yl(e,r.x,i.x,a.x),yl(e,r.y,i.y,a.y),yl(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eu=class extends cl{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new K){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(vl(o,s.x,c.x,l.x,u.x),vl(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new K().fromArray(n))}return this}},tu=Object.freeze({__proto__:null,ArcCurve:ul,CatmullRomCurve3:_l,CubicBezierCurve:xl,CubicBezierCurve3:Sl,EllipseCurve:ll,LineCurve:Cl,LineCurve3:wl,QuadraticBezierCurve:Tl,QuadraticBezierCurve3:El,SplineCurve:eu}),nu=class extends cl{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new tu[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new tu[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ru=class extends nu{constructor(e){super(),this.type=`Path`,this.currentPoint=new K,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Cl(this.currentPoint.clone(),new K(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new Tl(this.currentPoint.clone(),new K(e,t),new K(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new xl(this.currentPoint.clone(),new K(e,t),new K(n,r),new K(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new eu([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ll(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},iu=class extends ru{constructor(e){super(e),this.uuid=sr(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ru().fromJSON(n))}return this}};function au(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=ou(e,0,i,n,!0),o=[],s,c,l;if(!a||a.next===a.prev)return o;if(r&&(a=pu(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return cu(a,o,n,s,c,l,0),o}function ou(e,t,n,r,i){let a;if(i===ud(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=sd(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=sd(i/r|0,e[i],e[i+1],a);return a&&Eu(a,a.next)&&(cd(a),a=a.next),a}function su(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(Eu(n,n.next)||Tu(n.prev,n,n.next)===0)){if(cd(n),(n=t=n.prev)===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function cu(e,t,n,r,i,a,o){if(!e)return;!o&&a&&vu(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?uu(e,r,i,a):lu(e))t.push(c.i,e.i,l.i),cd(e),e=l.next,s=l.next;else if((e=l)===s){o?o===1?(e=du(su(e),t),cu(e,t,n,r,i,a,2)):o===2&&fu(e,t,n,r,i,a):cu(su(e),t,n,r,i,a,1);break}}}function lu(e){let t=e.prev,n=e,r=e.next;if(Tu(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Cu(i,s,a,c,o,l,m.x,m.y)&&Tu(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function uu(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Tu(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=bu(p,m,t,n,r),v=bu(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Cu(s,u,c,d,l,f,y.x,y.y)&&Tu(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Cu(s,u,c,d,l,f,b.x,b.y)&&Tu(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Cu(s,u,c,d,l,f,y.x,y.y)&&Tu(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Cu(s,u,c,d,l,f,b.x,b.y)&&Tu(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function du(e,t){let n=e;do{let r=n.prev,i=n.next.next;!Eu(r,i)&&ed(r,n,n.next,i)&&id(r,i)&&id(i,r)&&(t.push(r.i,n.i,i.i),cd(n),cd(n.next),n=e=i),n=n.next}while(n!==e);return su(n)}function fu(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&wu(o,e)){let s=od(o,e);o=su(o,o.next),s=su(s,s.next),cu(o,t,n,r,i,a,0),cu(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function pu(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=ou(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(xu(o))}i.sort(mu);for(let e=0;e<i.length;e++)n=hu(i[e],n);return n}function mu(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y)===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x)),n}function hu(e,t){let n=gu(e,t);if(!n)return t;let r=od(n,e);return su(r,r.next),su(n,n.next)}function gu(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(Eu(e,n))return n;do{if(Eu(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&Su(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);id(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&_u(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function _u(e,t){return Tu(e.prev,e,t.prev)<0&&Tu(t.next,e,e.next)<0}function vu(e,t,n,r){let i=e;do i.z===0&&(i.z=bu(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,yu(i)}function yu(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function bu(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function xu(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function Su(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Cu(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&Su(e,t,n,r,i,a,o,s)}function wu(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!rd(e,t)&&(id(e,t)&&id(t,e)&&ad(e,t)&&(Tu(e.prev,e,t.prev)||Tu(e,t.prev,t))||Eu(e,t)&&Tu(e.prev,e,e.next)>0&&Tu(t.prev,t,t.next)>0)}function Tu(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function Eu(e,t){return e.x===t.x&&e.y===t.y}function ed(e,t,n,r){let i=nd(Tu(e,t,n)),a=nd(Tu(e,t,r)),o=nd(Tu(n,r,e)),s=nd(Tu(n,r,t));return!!(i!==a&&o!==s||i===0&&td(e,n,t)||a===0&&td(e,r,t)||o===0&&td(n,e,r)||s===0&&td(n,t,r))}function td(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function nd(e){return e>0?1:e<0?-1:0}function rd(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&ed(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function id(e,t){return Tu(e.prev,e,e.next)<0?Tu(e,t,e.next)>=0&&Tu(e,e.prev,t)>=0:Tu(e,t,e.prev)<0||Tu(e,e.next,t)<0}function ad(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function od(e,t){let n=ld(e.i,e.x,e.y),r=ld(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function sd(e,t,n,r){let i=ld(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function cd(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function ld(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function ud(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var dd=class{static triangulate(e,t,n=2){return au(e,t,n)}},fd=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];pd(e),md(n,e);let a=e.length;t.forEach(pd);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,md(n,t[e]);let o=dd.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function pd(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function md(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var hd=class e extends ps{constructor(e=new iu([new K(.5,.5),new K(-.5,.5),new K(-.5,-.5),new K(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new ts(r,3)),this.setAttribute(`uv`,new ts(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?gd:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new q,b=new q,x=new q}l||(f=d=u=p=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;if(!fd.isClockWise(C)){C=C.reverse();for(let e=0,t=w.length;e<t;e++){let t=w[e];fd.isClockWise(t)&&(w[e]=t.reverse())}}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||U(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new K(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new K(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let M=[],N,P=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];N=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),N[e]=A(t[e],t[r],t[i]);M.push(N),P=P.concat(N)}let F;if(p===0)F=fd.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);te(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];N=M[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],N[e],a);te(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}F=fd.triangulateShape(e,t)}let I=F.length,L=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],P[e],L):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),te(x.x,x.y,x.z)):te(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],P[t],L):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),te(x.x,x.y,x.z)):te(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);te(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];N=M[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],N[e],r);_?te(i.x,i.y+g[s-1].y,g[s-1].x+n):te(i.x,i.y,c+n)}}}(function(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<I;e++){let n=F[e];ne(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<I;e++){let t=F[e];ne(t[2],t[1],t[0])}for(let e=0;e<I;e++){let t=F[e];ne(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)})(),function(){let e=r.length/3,t=0;ee(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ee(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}();function ee(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);re(t+r+n,t+i+n,t+i+a,t+r+a)}}}function te(e,t,n){a.push(e),a.push(t),a.push(n)}function ne(e,t,i){ie(e),ie(t),ie(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);ae(o[0]),ae(o[1]),ae(o[2])}function re(e,t,i,a){ie(e),ie(t),ie(a),ie(t),ie(i),ie(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);ae(s[0]),ae(s[1]),ae(s[3]),ae(s[1]),ae(s[2]),ae(s[3])}function ie(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function ae(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return _d(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new tu[i.type]().fromJSON(i)),new e(r,t.options)}},gd={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new K(a,o),new K(s,c),new K(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new K(o,1-c),new K(l,1-d),new K(f,1-m),new K(h,1-_)]:[new K(s,1-c),new K(u,1-d),new K(p,1-m),new K(g,1-_)]}};function _d(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var vd=class e extends ps{constructor(e=[new K(0,-.5),new K(.5,0),new K(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type=`LatheGeometry`,this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=W(r,0,Math.PI*2);let i=[],a=[],o=[],s=[],c=[],l=1/t,u=new q,d=new K,f=new q,p=new q,m=new q,h=0,g=0;for(let t=0;t<=e.length-1;t++)switch(t){case 0:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,m.copy(f),f.normalize(),s.push(f.x,f.y,f.z);break;case e.length-1:m.normalize(),s.push(m.x,m.y,m.z);break;default:h=e[t+1].x-e[t].x,g=e[t+1].y-e[t].y,f.x=+g,f.y=-h,f.z=g*0,p.copy(f),f.x+=m.x,f.y+=m.y,f.z+=m.z,f.normalize(),s.push(f.x,f.y,f.z),m.copy(p)}for(let i=0;i<=t;i++){let f=n+i*l*r,p=Math.sin(f),m=Math.cos(f);for(let n=0;n<=e.length-1;n++){u.x=e[n].x*p,u.y=e[n].y,u.z=e[n].x*m,a.push(u.x,u.y,u.z),d.x=i/t,d.y=n/(e.length-1),o.push(d.x,d.y);let r=s[3*n+0]*p,l=s[3*n+1],f=s[3*n+0]*m;c.push(r,l,f)}}for(let n=0;n<t;n++)for(let t=0;t<e.length-1;t++){let r=t+n*e.length,a=r,o=r+e.length,s=r+e.length+1,c=r+1;i.push(a,o,c),i.push(s,c,o)}this.setIndex(i),this.setAttribute(`position`,new ts(a,3)),this.setAttribute(`uv`,new ts(o,2)),this.setAttribute(`normal`,new ts(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.points,t.segments,t.phiStart,t.phiLength)}},yd=class e extends ps{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new ts(p,3)),this.setAttribute(`normal`,new ts(m,3)),this.setAttribute(`uv`,new ts(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},bd=class e extends ps{constructor(e=new iu([new K(0,.5),new K(-.5,-.5),new K(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new ts(r,3)),this.setAttribute(`normal`,new ts(i,3)),this.setAttribute(`uv`,new ts(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;fd.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];fd.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=fd.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return xd(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function xd(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var Sd=class e extends ps{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new q,d=new q,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new ts(p,3)),this.setAttribute(`normal`,new ts(m,3)),this.setAttribute(`uv`,new ts(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},Cd=class e extends ps{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new q,f=new q,p=new q;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new ts(c,3)),this.setAttribute(`normal`,new ts(l,3)),this.setAttribute(`uv`,new ts(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}},wd=class e extends ps{constructor(e=new El(new q(-1,-1,0),new q(-1,1,0),new q(1,1,0)),t=64,n=1,r=8,i=!1){super(),this.type=`TubeGeometry`,this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:i};let a=e.computeFrenetFrames(t,i);this.tangents=a.tangents,this.normals=a.normals,this.binormals=a.binormals;let o=new q,s=new q,c=new K,l=new q,u=[],d=[],f=[],p=[];(function(){for(let e=0;e<t;e++)m(e);m(i===!1?t:0),function(){for(let e=0;e<=t;e++)for(let n=0;n<=r;n++)c.x=e/t,c.y=n/r,f.push(c.x,c.y)}(),h()})(),this.setIndex(p),this.setAttribute(`position`,new ts(u,3)),this.setAttribute(`normal`,new ts(d,3)),this.setAttribute(`uv`,new ts(f,2));function m(i){l=e.getPointAt(i/t,l);let c=a.normals[i],f=a.binormals[i];for(let e=0;e<=r;e++){let t=e/r*Math.PI*2,i=Math.sin(t),a=-Math.cos(t);s.x=a*c.x+i*f.x,s.y=a*c.y+i*f.y,s.z=a*c.z+i*f.z,s.normalize(),d.push(s.x,s.y,s.z),o.x=l.x+n*s.x,o.y=l.y+n*s.y,o.z=l.z+n*s.z,u.push(o.x,o.y,o.z)}}function h(){for(let e=1;e<=t;e++)for(let t=1;t<=r;t++){let n=(r+1)*(e-1)+(t-1),i=(r+1)*e+(t-1),a=(r+1)*e+t,o=(r+1)*(e-1)+t;p.push(n,i,o),p.push(i,a,o)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(t){return new e(new tu[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};function Td(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(ef(i))i.isRenderTargetTexture?(H(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(ef(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function Ed(e){let t={};for(let n=0;n<e.length;n++){let r=Td(e[n]);for(let e in r)t[e]=r[e]}return t}function ef(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function tf(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function nf(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:br.workingColorSpace}var rf={clone:Td,merge:Ed},af=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,of=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,sf=class extends ys{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=af,this.fragmentShader=of,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Td(e.uniforms),this.uniformsGroups=tf(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new Y().setHex(r.value);break;case`v2`:this.uniforms[n].value=new K().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new q().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new ii().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new J().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new li().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},cf=class extends sf{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},lf=class extends ys{constructor(e){super(),this.isMeshPhongMaterial=!0,this.type=`MeshPhongMaterial`,this.color=new Y(0xffffff),this.specular=new Y(1118481),this.shininess=30,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.specular.copy(e.specular),this.shininess=e.shininess,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uf=class extends ys{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new Y(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Y(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new K(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new yi,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},df=class extends ys{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=dn,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ff=class extends ys{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function pf(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function mf(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var hf=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],(i=t[n-1])===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},gf=class extends hf{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:cn,endingEnd:cn}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ln:i=e,o=2*t-n;break;case un:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ln:a=e,s=2*n-t;break;case un:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},_f=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},vf=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},yf=class extends hf{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=Sf(n,t,g,y,r);i[p]=bf(x,o,_,b,m)}return i}};function bf(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function xf(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function Sf(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=bf(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=xf(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Cf=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=pf(t,this.TimeBufferType),this.values=pf(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:pf(e.times,Array),values:pf(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),mf(e.settings)&&(n.settings={inTangents:pf(e.settings.inTangents,Array),outTangents:pf(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new vf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new _f(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gf(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new yf(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case rn:t=this.InterpolantFactoryMethodDiscrete;break;case an:t=this.InterpolantFactoryMethodLinear;break;case on:t=this.InterpolantFactoryMethodSmooth;break;case sn:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return H(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rn;case this.InterpolantFactoryMethodLinear:return an;case this.InterpolantFactoryMethodSmooth:return on;case this.InterpolantFactoryMethodBezier:return sn}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;mf(this.settings)&&(wf(this.settings.inTangents,e),wf(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;mf(this.settings)&&(Tf(this.settings.inTangents,e),Tf(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(U(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(U(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){U(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){U(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&bn(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){U(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===on,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,mf(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function wf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Tf(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Cf.prototype.ValueTypeName=``,Cf.prototype.TimeBufferType=Float32Array,Cf.prototype.ValueBufferType=Float32Array,Cf.prototype.DefaultInterpolation=an;var Ef=class extends Cf{constructor(e,t,n){super(e,t,n)}};Ef.prototype.ValueTypeName=`bool`,Ef.prototype.ValueBufferType=Array,Ef.prototype.DefaultInterpolation=rn,Ef.prototype.InterpolantFactoryMethodLinear=void 0,Ef.prototype.InterpolantFactoryMethodSmooth=void 0;var ep=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}};ep.prototype.ValueTypeName=`color`;var tp=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}};tp.prototype.ValueTypeName=`number`;var np=class extends hf{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)mr.slerpFlat(i,0,a,c-o,a,c,s);return i}},rp=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new np(this.times,this.values,this.getValueSize(),e)}};rp.prototype.ValueTypeName=`quaternion`,rp.prototype.InterpolantFactoryMethodSmooth=void 0;var ip=class extends Cf{constructor(e,t,n){super(e,t,n)}};ip.prototype.ValueTypeName=`string`,ip.prototype.ValueBufferType=Array,ip.prototype.DefaultInterpolation=rn,ip.prototype.InterpolantFactoryMethodLinear=void 0,ip.prototype.InterpolantFactoryMethodSmooth=void 0;var ap=class extends Cf{constructor(e,t,n,r){super(e,t,n,r)}};ap.prototype.ValueTypeName=`vector`;var op={enabled:!1,files:{},add:function(e,t){this.enabled!==!1&&(sp(e)||(this.files[e]=t))},get:function(e){if(this.enabled!==!1&&!sp(e))return this.files[e]},remove:function(e){delete this.files[e]},clear:function(){this.files={}}};function sp(e){try{let t=e.slice(e.indexOf(`:`)+1);return new URL(t).protocol===`blob:`}catch{return!1}}var cp=new class{constructor(e,t,n){let r=this,i=!1,a=0,o=0,s,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this._abortController=null,this.itemStart=function(e){o++,i===!1&&r.onStart!==void 0&&r.onStart(e,a,o),i=!0},this.itemEnd=function(e){a++,r.onProgress!==void 0&&r.onProgress(e,a,o),a===o&&(i=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(e){r.onError!==void 0&&r.onError(e)},this.resolveURL=function(e){return e=e.normalize(`NFC`),s?s(e):e},this.setURLModifier=function(e){return s=e,this},this.addHandler=function(e,t){return c.push(e,t),this},this.removeHandler=function(e){let t=c.indexOf(e);return t!==-1&&c.splice(t,2),this},this.getHandler=function(e){for(let t=0,n=c.length;t<n;t+=2){let n=c[t],r=c[t+1];if(n.global&&(n.lastIndex=0),n.test(e))return r}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||=new AbortController,this._abortController}},lp=class{constructor(e){this.manager=e===void 0?cp:e,this.crossOrigin=`anonymous`,this.withCredentials=!1,this.path=``,this.resourcePath=``,this.requestHeader={},this.priority=`auto`,this.cache=`default`,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,i){n.load(e,r,t,i)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}setPriority(e){return this.priority=e,this}setCache(e){return this.cache=e,this}abort(){return this}};lp.DEFAULT_MATERIAL_NAME=`__DEFAULT`;var up=new WeakMap,dp=class extends lp{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let i=this,a=op.get(`image:${e}`);if(a!==void 0){if(a.complete===!0)i.manager.itemStart(e),setTimeout(function(){t&&t(a),i.manager.itemEnd(e)},0);else{let e=up.get(a);e===void 0&&(e=[],up.set(a,e)),e.push({onLoad:t,onError:r})}return a}let o=xn(`img`);function s(){l(),t&&t(this);let n=up.get(this)||[];for(let e=0;e<n.length;e++){let t=n[e];t.onLoad&&t.onLoad(this)}up.delete(this),i.manager.itemEnd(e)}function c(t){l(),r&&r(t),op.remove(`image:${e}`);let n=up.get(this)||[];for(let e=0;e<n.length;e++){let r=n[e];r.onError&&r.onError(t)}up.delete(this),i.manager.itemError(e),i.manager.itemEnd(e)}function l(){o.removeEventListener(`load`,s,!1),o.removeEventListener(`error`,c,!1)}return o.addEventListener(`load`,s,!1),o.addEventListener(`error`,c,!1),e.slice(0,5)!==`data:`&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),op.add(`image:${e}`,o),i.manager.itemStart(e),o.fetchPriority=this.priority,o.src=e,o}},fp=class extends lp{constructor(e){super(e)}load(e,t,n,r){let i=new ri,a=new dp(this.manager);return a.setPriority(this.priority),a.setCache(this.cache),a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(e){i.image=e,i.needsUpdate=!0,t!==void 0&&t(i)},n,r),i}},pp=class extends la{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new Y(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},mp=new li,hp=new q,gp=new q,_p=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new K(512,512),this.mapType=ne,this.map=null,this.mapPass=null,this.matrix=new li,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new wc,this._frameExtents=new K(1,1),this._viewportCount=1,this._viewports=[new ii(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;hp.setFromMatrixPosition(e.matrixWorld),t.position.copy(hp),gp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(gp),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){mp.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(mp,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(mp)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},vp=new q,yp=new mr,bp=new q,xp=class extends la{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new li,this.projectionMatrix=new li,this.projectionMatrixInverse=new li,this.coordinateSystem=vn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){super.updateWorldMatrix(e,t,n),this.matrixWorld.decompose(vp,yp,bp),bp.x===1&&bp.y===1&&bp.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(vp,yp,bp.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}},Sp=new q,Cp=new K,wp=new K,Tp=class extends xp{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Sp.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z),Sp.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Sp.x,Sp.y).multiplyScalar(-e/Sp.z)}getViewSize(e,t){return this.getViewBounds(e,Cp,wp),t.subVectors(wp,Cp)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(ar*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ep=class extends _p{constructor(){super(new Tp(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1,this.aspect=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,r=this.mapSize.width/this.mapSize.height*this.aspect,i=e.distance||t.far;(n!==t.fov||r!==t.aspect||i!==t.far)&&(t.fov=n,t.aspect=r,t.far=i,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this.aspect=e.aspect,this}toJSON(){let e=super.toJSON();return e.focus=this.focus,e.aspect=this.aspect,e}},em=class extends pp{constructor(e,t,n=0,r=Math.PI/3,i=0,a=2){super(e,t),this.isSpotLight=!0,this.type=`SpotLight`,this.position.copy(la.DEFAULT_UP),this.updateMatrix(),this.target=new la,this.distance=n,this.angle=r,this.penumbra=i,this.decay=a,this.map=null,this.shadow=new Ep}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.map=e.map,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.angle=this.angle,t.object.decay=this.decay,t.object.penumbra=this.penumbra,t.object.target=this.target.uuid,this.map&&this.map.isTexture&&(t.object.map=this.map.toJSON(e).uuid),t.object.shadow=this.shadow.toJSON(),t}},tm=class extends _p{constructor(){super(new Tp(90,1,.5,500)),this.isPointLightShadow=!0}},nm=class extends pp{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new tm}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},rm=class extends xp{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},im=class extends _p{constructor(){super(new rm(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},am=class extends pp{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(la.DEFAULT_UP),this.updateMatrix(),this.target=new la,this.shadow=new im}dispose(){super.dispose(),this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},om=class extends pp{constructor(e,t){super(e,t),this.isAmbientLight=!0,this.type=`AmbientLight`}},sm=-90,cm=1,lm=class extends la{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Tp(sm,cm,e,t);r.layers=this.layers,this.add(r);let i=new Tp(sm,cm,e,t);i.layers=this.layers,this.add(i);let a=new Tp(sm,cm,e,t);a.layers=this.layers,this.add(a);let o=new Tp(sm,cm,e,t);o.layers=this.layers,this.add(o);let s=new Tp(sm,cm,e,t);s.layers=this.layers,this.add(s);let c=new Tp(sm,cm,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},um=class extends Tp{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},dm=RegExp(`[\\[\\]\\.:\\/]`,`g`),fm=`[^\\[\\]\\.:\\/]`,pm=`((?:WC+[\\/:])*)`.replace(`WC`,fm),mm=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,fm),hm=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,fm),gm=RegExp(`^`+pm+`([^\\[\\]:\\/]+)?`+mm+hm+`$`),_m=[`material`,`materials`,`bones`,`map`],vm=class{constructor(e,t,n){let r=n||ym.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},ym=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(dm,``)}static parseTrackName(e){let t=gm.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);_m.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){H(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){U(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){U(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){U(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){U(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){U(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){U(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){U(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){U(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ym.Composite=vm,ym.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},ym.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},ym.prototype.GetterByBindingType=[ym.prototype._getValue_direct,ym.prototype._getValue_array,ym.prototype._getValue_arrayElement,ym.prototype._getValue_toArray],ym.prototype.SetterByBindingTypeAndVersioning=[[ym.prototype._setValue_direct,ym.prototype._setValue_direct_setNeedsUpdate,ym.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ym.prototype._setValue_array,ym.prototype._setValue_array_setNeedsUpdate,ym.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ym.prototype._setValue_arrayElement,ym.prototype._setValue_arrayElement_setNeedsUpdate,ym.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ym.prototype._setValue_fromArray,ym.prototype._setValue_fromArray_setNeedsUpdate,ym.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var bm=new li,xm=class{constructor(e,t,n=0,r=1/0){this.ray=new ws(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new bi,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):U(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return bm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(bm),this}intersectObject(e,t=!0,n=[]){return Cm(e,this,n,t),n.sort(Sm),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)Cm(e[r],this,n,t);return n.sort(Sm),n}};function Sm(e,t){return e.distance-t.distance}function Cm(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)Cm(r[e],t,n,!0)}}var wm=class{constructor(e=1,t=0,n=0){this.radius=e,this.phi=t,this.theta=n}set(e,t,n){return this.radius=e,this.phi=t,this.theta=n,this}copy(e){return this.radius=e.radius,this.phi=e.phi,this.theta=e.theta,this}makeSafe(){let e=1e-6;return this.phi=W(this.phi,e,Math.PI-e),this}setFromVector3(e){return this.setFromCartesianCoords(e.x,e.y,e.z)}setFromCartesianCoords(e,t,n){return this.radius=Math.sqrt(e*e+t*t+n*n),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(e,n),this.phi=Math.acos(W(t/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}};(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var Tm=class extends nr{constructor(e,t=null){super(),this.object=e,this.domElement=t,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(e){this.domElement!==null&&this.disconnect(),this.domElement=e}disconnect(){}dispose(){}update(){}};function Em(e,t,n,r){let i=eh(r);switch(n){case he:return e*t;case be:case xe:return e*t/i.components*i.byteLength;case Se:case Ce:return e*t*2/i.components*i.byteLength;case ge:return e*t*3/i.components*i.byteLength;case _e:case we:return e*t*4/i.components*i.byteLength;case Te:case Ee:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case et:case tt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case rt:case R:return Math.max(e,16)*Math.max(t,8)/4;case nt:case it:return Math.max(e,8)*Math.max(t,8)/2;case at:case ot:case z:case ct:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case st:case B:case V:case lt:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case ut:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case dt:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case ft:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case pt:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case mt:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case ht:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case gt:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case _t:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case vt:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case yt:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case bt:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case xt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case St:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case Ct:case wt:case Tt:return Math.ceil(e/4)*Math.ceil(t/4)*16;case Et:case en:return Math.ceil(e/4)*Math.ceil(t/4)*8;case tn:case nn:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function eh(e){switch(e){case ne:case re:return{byteLength:1,components:1};case ae:case ie:case le:return{byteLength:2,components:1};case ue:case de:return{byteLength:2,components:4};case se:case oe:case ce:return{byteLength:4,components:1};case pe:case me:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`187`}})),typeof window<`u`&&(window.__THREE__?H(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`187`);function th(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function nh(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer(),s;if(e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback(),r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=t.isFloat16BufferAttribute?e.HALF_FLOAT:e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let i=n.array,a=n.updateRanges;if(e.bindBuffer(r,t),a.length===0)e.bufferSubData(r,0,i);else{a.sort((e,t)=>e.start-t.start);let t=0;for(let e=1;e<a.length;e++){let n=a[t],r=a[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,a[t]=r)}a.length=t+1;for(let t=0,n=a.length;t<n;t++){let n=a[t];e.bufferSubData(r,n.start*i.BYTES_PER_ELEMENT,i,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}return{get:function(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)},remove:function(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))},update:function(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}}}var Q={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},$={common:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new J}},envmap:{envMap:{value:null},envMapRotation:{value:new J},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new J}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new J}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new J},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new J},normalScale:{value:new K(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new J},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new J}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new J}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new J}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Y(0xffffff)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0},uvTransform:{value:new J}},sprite:{diffuse:{value:new Y(0xffffff)},opacity:{value:1},center:{value:new K(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new J},alphaMap:{value:null},alphaMapTransform:{value:new J},alphaTest:{value:0}}},rh={basic:{uniforms:Ed([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.fog]),vertexShader:Q.meshbasic_vert,fragmentShader:Q.meshbasic_frag},lambert:{uniforms:Ed([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},envMapIntensity:{value:1}}]),vertexShader:Q.meshlambert_vert,fragmentShader:Q.meshlambert_frag},phong:{uniforms:Ed([$.common,$.specularmap,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.fog,$.lights,{emissive:{value:new Y(0)},specular:{value:new Y(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Q.meshphong_vert,fragmentShader:Q.meshphong_frag},standard:{uniforms:Ed([$.common,$.envmap,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.roughnessmap,$.metalnessmap,$.fog,$.lights,{emissive:{value:new Y(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag},toon:{uniforms:Ed([$.common,$.aomap,$.lightmap,$.emissivemap,$.bumpmap,$.normalmap,$.displacementmap,$.gradientmap,$.fog,$.lights,{emissive:{value:new Y(0)}}]),vertexShader:Q.meshtoon_vert,fragmentShader:Q.meshtoon_frag},matcap:{uniforms:Ed([$.common,$.bumpmap,$.normalmap,$.displacementmap,$.fog,{matcap:{value:null}}]),vertexShader:Q.meshmatcap_vert,fragmentShader:Q.meshmatcap_frag},points:{uniforms:Ed([$.points,$.fog]),vertexShader:Q.points_vert,fragmentShader:Q.points_frag},dashed:{uniforms:Ed([$.common,$.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Q.linedashed_vert,fragmentShader:Q.linedashed_frag},depth:{uniforms:Ed([$.common,$.displacementmap]),vertexShader:Q.depth_vert,fragmentShader:Q.depth_frag},normal:{uniforms:Ed([$.common,$.bumpmap,$.normalmap,$.displacementmap,{opacity:{value:1}}]),vertexShader:Q.meshnormal_vert,fragmentShader:Q.meshnormal_frag},sprite:{uniforms:Ed([$.sprite,$.fog]),vertexShader:Q.sprite_vert,fragmentShader:Q.sprite_frag},background:{uniforms:{uvTransform:{value:new J},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Q.background_vert,fragmentShader:Q.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new J}},vertexShader:Q.backgroundCube_vert,fragmentShader:Q.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Q.cube_vert,fragmentShader:Q.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Q.equirect_vert,fragmentShader:Q.equirect_frag},distance:{uniforms:Ed([$.common,$.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Q.distance_vert,fragmentShader:Q.distance_frag},shadow:{uniforms:Ed([$.lights,$.fog,{color:{value:new Y(0)},opacity:{value:1}}]),vertexShader:Q.shadow_vert,fragmentShader:Q.shadow_frag}};rh.physical={uniforms:Ed([rh.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new J},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new J},clearcoatNormalScale:{value:new K(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new J},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new J},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new J},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new J},sheen:{value:0},sheenColor:{value:new Y(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new J},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new J},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new J},transmissionSamplerSize:{value:new K},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new J},attenuationDistance:{value:0},attenuationColor:{value:new Y(0)},specularColor:{value:new Y(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new J},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new J},anisotropyVector:{value:new K},anisotropyMap:{value:null},anisotropyMapTransform:{value:new J}}]),vertexShader:Q.meshphysical_vert,fragmentShader:Q.meshphysical_frag};var ih={r:0,b:0,g:0},ah=new li,oh=new J;oh.set(-1,0,0,0,1,0,0,0,1);function sh(e,t,n,r,i,a){let o=new Y(0),s=i===!0?0:1,c,l,u=null,d=0,f=null;function p(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=e.backgroundBlurriness>0;n=t.get(n,r)}return n}function m(t,r){t.getRGB(ih,nf(e)),n.buffers.color.setClear(ih.r,ih.g,ih.b,r,a)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,m(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,m(o,s)},render:function(t){let r=!1,i=p(t);i===null?m(o,s):i&&i.isColor&&(m(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))},addToRenderList:function(t,n){let i=p(n);i&&i.isCubeTexture?(l===void 0&&(l=new Z(new al(1,1,1),new sf({name:`BackgroundCubeMaterial`,uniforms:Td(rh.backgroundCube.uniforms),vertexShader:rh.backgroundCube.vertexShader,fragmentShader:rh.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(ah.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(oh),l.material.toneMapped=br.getTransfer(i.colorSpace)!==hn,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new Z(new yd(2,2),new sf({name:`BackgroundMaterial`,uniforms:Td(rh.background.uniforms),vertexShader:rh.background.vertexShader,fragmentShader:rh.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=br.getTransfer(i.colorSpace)!==hn,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))},dispose:function(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}}}function ch(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=u(null),a=i,o=!1;function s(t){return e.bindVertexArray(t)}function c(t){return e.deleteVertexArray(t)}function l(t,n,i,a){let o=a.wireframe===!0,s=r[n.id];s===void 0&&(s={},r[n.id]=s);let c=t.isInstancedMesh===!0?t.id:0,l=s[c];l===void 0&&(l={},s[c]=l);let d=l[i.id];d===void 0&&(d={},l[i.id]=d);let f=d[o];return f===void 0&&(f=u(e.createVertexArray()),d[o]=f),f}function u(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function d(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function f(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function p(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function m(e){h(e,0)}function h(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function g(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function _(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function v(n,r,i,a){p();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)h(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)m(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)_(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}g()}function y(){b(),o=!0,a!==i&&(a=i,s(a.object))}function b(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:function(n,r,i,c,u){let p=!1,m=l(n,c,i,r);a!==m&&(a=m,s(a.object)),(p=d(n,c,i,u))&&f(n,c,i,u),u!==null&&t.update(u,e.ELEMENT_ARRAY_BUFFER),(p||o)&&(o=!1,v(n,r,i,c),u!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(u).buffer))},reset:y,resetDefaultState:b,dispose:function(){y();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e]}},releaseStatesOfGeometry:function(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)c(t[e].object),delete t[e];delete n[e]}}delete r[e.id]},releaseStatesOfObject:function(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)c(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}},releaseStatesOfProgram:function(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)c(i[e].object),delete i[e];delete r[e.id]}}},initAttributes:p,enableAttribute:m,disableUnusedAttributes:g}}function lh(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function uh(e,t,n,r){let i;function a(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let o=n.precision===void 0?`highp`:n.precision,s=a(o);s!==o&&(H(`WebGLRenderer:`,o,`not supported, using`,s,`instead.`),o=s);let c=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),l=n.logarithmicDepthBuffer===!0&&c===!1;n.reversedDepthBuffer===!0&&c===!1&&H(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&c===!0&&H(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let u=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),d=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=e.getParameter(e.MAX_TEXTURE_SIZE),p=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),m=e.getParameter(e.MAX_VERTEX_ATTRIBS),h=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),g=e.getParameter(e.MAX_VARYING_VECTORS),_=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),v=e.getParameter(e.MAX_SAMPLES),y=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:function(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i},getMaxPrecision:a,textureFormatReadable:function(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)},textureTypeReadable:function(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))},precision:o,logarithmicDepthBuffer:l,reversedDepthBuffer:c,maxTextures:u,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:h,maxVaryings:g,maxFragmentUniforms:_,maxSamples:v,samples:y}}function dh(e){let t=this,n=null,r=0,i=!1,a=!1,o=new _s,s=new J,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,l(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=l(e,t,0)},this.setState=function(o,s,u){let d=o.clippingPlanes,f=o.clipIntersection,p=o.clipShadows,m=e.get(o);if(!i||d===null||d.length===0||a&&!p)a?l(null):(c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0);else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=l(d,s,t,u);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var fh=class extends oi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new el(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new al(5,5,5),i=new sf({name:`CubemapFromEquirect`,uniforms:Td(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new Z(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=L),new lm(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},ph=256,mh=3,hh=20,gh=256,_h=16,vh=3,yh=new q,bh=new Y,xh=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new lm(1,10,null),this._boxMesh=new Z(new al(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=yh}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(bh));let h=new lm(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=tg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=eg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max(ph,ur(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?ph:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._textureToCubemap(e),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Sh(e,!1,!1),n=Math.log2(e)-mh;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Sh(t,!0,e)),this._sourceTarget}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}_textureToCubemap(e){let t;e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=tg()),t=this._cubemapMaterial,t.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=eg()),t=this._equirectMaterial),t.uniforms.envMap.value=e,this._renderCube(this._getSourceTarget(),0,t)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=wh(),this._integrationMaterial=Th());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/_h);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-vh)a.roughness.value=s,this._renderCube(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(gh*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._renderCube(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=Eh());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._renderCube(e,0,n),r.envMap.value=e.texture,this._renderCube(i,0,n)}};function Sh(e,t,n){return new fh(e,{minFilter:te,generateMipmaps:t,type:le,colorSpace:pn,depthBuffer:n})}function Ch(e,t,n){return new sf({name:e,uniforms:t,vertexShader:Q.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function wh(){return Ch(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${gh}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Th(){return Ch(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:_h}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function Eh(){return Ch(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${hh}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function eg(){return Ch(`PMREMEquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function tg(){return Ch(`PMREMCubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function ng(e){let t=new WeakMap,n=new WeakMap,r=null;function i(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return o(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new fh(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,c),o(i.texture,n.mapping)}return null}}}return n}function a(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),c=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==c)return r===null&&(r=new xh(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let c=t.image;return a&&c&&c.height>0||o&&c&&s(c)?(r===null&&(r=new xh(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,l),i.texture):null}}}return t}function o(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function s(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function c(e){let n=e.target;n.removeEventListener(`dispose`,c);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function l(e){let t=e.target;t.removeEventListener(`dispose`,l);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}return{get:function(e,t=!1){return e==null?null:t?a(e):i(e)},dispose:function(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}}}function rg(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&En(`WebGLRenderer: `+e+` extension not supported.`),t}}}function ig(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.array.length/3-1:n.array.length,s=new(r.count>=65535?es:Eo)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}return{get:function(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t},update:function(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)},getWireframeAttribute:function(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&l(e)}else l(e);return a.get(e)},dispose:function(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}}}function ag(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function og(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};return{memory:t,render:n,programs:null,autoReset:!0,reset:function(){n.calls=0,n.triangles=0,n.points=0,n.lines=0},update:function(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:U(`WebGLInfo: Unknown draw mode:`,r)}}}}function sg(e,t,n){let r=new WeakMap,i=new ii;return{update:function(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new si(h,p,m,u);g.type=ce,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new K(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}}}function cg(e,t,n,r,i){let a=new WeakMap;function o(e){let t=e.target;t.removeEventListener(`dispose`,o),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:function(r){let s=i.render.frame,c=r.geometry,l=t.get(r,c);if(a.get(l)!==s&&(t.update(l),a.set(l,s)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,o)===!1&&r.addEventListener(`dispose`,o),a.get(r)!==s&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,s))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==s&&(e.update(),a.set(e,s))}return l},dispose:function(){a=new WeakMap}}}var lg={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function ug(e,t,n,r,i,a){let o=new oi(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new ps;u.setAttribute(`position`,new ts([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new ts([0,2,0,0,2,0],2));let d=new cf({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new Z(u,d),p=new rm(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1;this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new oi(t,n,{type:le,depthBuffer:!1,stencilBuffer:!1}),c=new oi(t,n,{type:le,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new nl(t,n),a===!0&&(l.format=ye,l.type=fe)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e,t){e.toneMapping=_,g=!0;let n=o,r=s;for(let i=0;i<y.length;i++){let a=y[i];a.enabled!==!1&&(a.render(e,r,n,t),a.needsSwap!==!1&&(n=r,r=r===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},br.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=lg[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=n.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),u.dispose(),d.dispose()}}var dg=new ri,fg=new nl(1,1),pg=new rl(1),mg=new si,hg=new ci,gg=new el,_g=[],vg=[],yg=new Float32Array(16),bg=new Float32Array(9),xg=new Float32Array(4);function Sg(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=_g[i];if(a===void 0&&(a=new Float32Array(i),_g[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Cg(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function wg(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Tg(e,t){let n=vg[t];n===void 0&&(n=new Int32Array(t),vg[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Eg(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function e_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2fv(this.addr,t),wg(n,t)}}function t_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Cg(n,t))return;e.uniform3fv(this.addr,t),wg(n,t)}}function n_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4fv(this.addr,t),wg(n,t)}}function r_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;xg.set(r),e.uniformMatrix2fv(this.addr,!1,xg),wg(n,r)}}function i_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;bg.set(r),e.uniformMatrix3fv(this.addr,!1,bg),wg(n,r)}}function a_(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Cg(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),wg(n,t)}else{if(Cg(n,r))return;yg.set(r),e.uniformMatrix4fv(this.addr,!1,yg),wg(n,r)}}function o_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function s_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2iv(this.addr,t),wg(n,t)}}function c_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cg(n,t))return;e.uniform3iv(this.addr,t),wg(n,t)}}function l_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4iv(this.addr,t),wg(n,t)}}function u_(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function d_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Cg(n,t))return;e.uniform2uiv(this.addr,t),wg(n,t)}}function f_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Cg(n,t))return;e.uniform3uiv(this.addr,t),wg(n,t)}}function p_(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Cg(n,t))return;e.uniform4uiv(this.addr,t),wg(n,t)}}function m_(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function h_(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_2D_SHADOW?m_(fg):dg,n.setTexture2D(t||a,i)}function g_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||hg,i)}function __(e,t,n){let r=this.cache,i=n.allocateTextureUnit(),a;r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),a=this.type===e.SAMPLER_CUBE_SHADOW?m_(pg):gg,n.setTextureCube(t||a,i)}function v_(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||mg,i)}function y_(e){switch(e){case 5126:return Eg;case 35664:return e_;case 35665:return t_;case 35666:return n_;case 35674:return r_;case 35675:return i_;case 35676:return a_;case 5124:case 35670:return o_;case 35667:case 35671:return s_;case 35668:case 35672:return c_;case 35669:case 35673:return l_;case 5125:return u_;case 36294:return d_;case 36295:return f_;case 36296:return p_;case 35678:case 36198:case 36298:case 36306:case 35682:return h_;case 35679:case 36299:case 36307:return g_;case 35680:case 36300:case 36308:case 36293:return __;case 36289:case 36303:case 36311:case 36292:return v_}}function b_(e,t){e.uniform1fv(this.addr,t)}function x_(e,t){let n=Sg(t,this.size,2);e.uniform2fv(this.addr,n)}function S_(e,t){let n=Sg(t,this.size,3);e.uniform3fv(this.addr,n)}function C_(e,t){let n=Sg(t,this.size,4);e.uniform4fv(this.addr,n)}function w_(e,t){let n=Sg(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function T_(e,t){let n=Sg(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function E_(e,t){let n=Sg(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function e1(e,t){e.uniform1iv(this.addr,t)}function t1(e,t){e.uniform2iv(this.addr,t)}function n1(e,t){e.uniform3iv(this.addr,t)}function r1(e,t){e.uniform4iv(this.addr,t)}function i1(e,t){e.uniform1uiv(this.addr,t)}function a1(e,t){e.uniform2uiv(this.addr,t)}function o1(e,t){e.uniform3uiv(this.addr,t)}function s1(e,t){e.uniform4uiv(this.addr,t)}function c1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i),o;Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a)),o=this.type===e.SAMPLER_2D_SHADOW?m_(fg):dg;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function l1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i);Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||hg,a[e])}function u1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i),o;Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a)),o=this.type===e.SAMPLER_CUBE_SHADOW?m_(pg):gg;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function d1(e,t,n){let r=this.cache,i=t.length,a=Tg(n,i);Cg(r,a)||(e.uniform1iv(this.addr,a),wg(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||mg,a[e])}function f1(e){switch(e){case 5126:return b_;case 35664:return x_;case 35665:return S_;case 35666:return C_;case 35674:return w_;case 35675:return T_;case 35676:return E_;case 5124:case 35670:return e1;case 35667:case 35671:return t1;case 35668:case 35672:return n1;case 35669:case 35673:return r1;case 5125:return i1;case 36294:return a1;case 36295:return o1;case 36296:return s1;case 35678:case 36198:case 36298:case 36306:case 35682:return c1;case 35679:case 36299:case 36307:return l1;case 35680:case 36300:case 36308:case 36293:return u1;case 36289:case 36303:case 36311:case 36292:return d1}}var p1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=y_(t.type)}},m1=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=f1(t.type)}},h1=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},g1=/(\w+)(\])?(\[|\.)?/g;function _1(e,t){e.seq.push(t),e.map[t.id]=t}function v1(e,t,n){let r=e.name,i=r.length;for(g1.lastIndex=0;;){let a=g1.exec(r),o=g1.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){_1(n,l===void 0?new p1(s,e,t):new m1(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new h1(s),_1(n,e)),n=e}}}var y1=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);v1(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function b1(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var x1=37297,S1=0;function C1(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var w1=new J;function T1(e){br._getMatrix(w1,br.workingColorSpace,e);let t=`mat3( ${w1.elements.map(e=>e.toFixed(4))} )`;switch(br.getTransfer(e)){case mn:return[t,`LinearTransferOETF`];case hn:return[t,`sRGBTransferOETF`];default:return H(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function E1(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+C1(e.getShaderSource(t),r)}return i}var e0={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`},t0=new q;function n0(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function r0(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function i0(e){return e!==``}function a0(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function o0(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var s0=/^[ \t]*#include +<([\w\d./]+)>/gm;function c0(e){return e.replace(s0,l0)}function l0(e,t){let n=Q[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return c0(n)}var u0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(e){return e.replace(u0,f0)}function f0(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function p0(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var m0={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`},h0={302:`ENVMAP_MODE_REFRACTION`},g0={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function _0(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=function(e){return m0[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=n.envMap===!1?`ENVMAP_MODE_REFLECTION`:h0[n.envMapMode]||`ENVMAP_MODE_REFLECTION`,d=n.envMap===!1?`ENVMAP_BLENDING_NONE`:g0[n.combine]||`ENVMAP_BLENDING_NONE`,f=[n.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,n.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(i0).join(`
`),p=n0(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?((h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i0).join(`
`)).length>0&&(h+=`
`),(g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(i0).join(`
`)).length>0&&(g+=`
`)):(h=[p0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(i0).join(`
`),g=[p0(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.numLightProbes>0?`#define USE_LIGHT_PROBES`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Q.tonemapping_pars_fragment,n.toneMapping===0?``:function(e,t){let n=e0[t];return n===void 0?(H(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 toneMapping( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 toneMapping( vec3 color ) { return `+n+`ToneMapping( color ); }`}(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Q.colorspace_pars_fragment,function(e,t){let n=T1(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}(`linearToOutputTexel`,n.outputColorSpace),(br.getLuminanceCoefficients(t0),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${t0.x.toFixed(4)}, ${t0.y.toFixed(4)}, ${t0.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(i0).join(`
`)),o=c0(o),o=a0(o,n),o=o0(o,n),s=c0(s),s=a0(s,n),s=o0(s,n),o=d0(o),s=d0(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=b1(i,i.VERTEX_SHADER,v),x=b1(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=E1(i,b,`vertex`),n=E1(i,x,`fragment`);U(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):H(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new y1(i,m),w=r0(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,x1)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=S1++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var v0=0,y0=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new b0(e),t.set(e,n)),n}},b0=class{constructor(e){this.id=v0++,this.code=e,this.usedTimes=0}};function x0(e,t,n,r,i,a){let o=new bi,s=new y0,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbes),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function h(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}return{getParameters:function(i,o,l,u,m,h){var g;let _=u.fog,v=m.geometry,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,b=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,x=t.get(i.envMap||y,b),S=f[i.type],C=r.precision;i.precision!==null&&(C=r.getMaxPrecision(i.precision))!==i.precision&&H(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,C,`instead.`);let w=v.morphAttributes.position||v.morphAttributes.normal||v.morphAttributes.color,T=w===void 0?0:w.length,E=0,D,O,k,A;if(v.morphAttributes.position!==void 0&&(E=1),v.morphAttributes.normal!==void 0&&(E=2),v.morphAttributes.color!==void 0&&(E=3),S){let e=rh[S];D=e.vertexShader,O=e.fragmentShader}else{D=i.vertexShader,O=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),k=e.id,A=t.id}let j=e.getRenderTarget(),M=e.state.buffers.depth.getReversed(),N=m.isInstancedMesh===!0,P=m.isBatchedMesh===!0,F=!!i.map,I=!!i.matcap,L=!!x,ee=L&&x.isPMREMTexture===!0,te=!!i.aoMap,ne=!!i.lightMap,re=!!i.bumpMap&&i.wireframe===!1,ie=!!i.normalMap,ae=!!i.displacementMap,oe=!!i.emissiveMap,se=!!i.metalnessMap,ce=!!i.roughnessMap,le=i.anisotropy>0,ue=i.clearcoat>0,de=i.diffuseRoughness>0,fe=i.dispersion>0,pe=i.retroreflectivity>0,me=i.iridescence>0,he=i.sheen>0,ge=i.transmission>0,_e=le&&!!i.anisotropyMap,ve=ue&&!!i.clearcoatMap,ye=ue&&!!i.clearcoatNormalMap,be=ue&&!!i.clearcoatRoughnessMap,xe=de&&!!i.diffuseRoughnessMap,Se=me&&!!i.iridescenceMap,Ce=me&&!!i.iridescenceThicknessMap,we=he&&!!i.sheenColorMap,Te=he&&!!i.sheenRoughnessMap,Ee=!!i.specularMap,et=!!i.specularColorMap,tt=!!i.specularIntensityMap,nt=ge&&!!i.transmissionMap,rt=ge&&!!i.thicknessMap,it=!!i.gradientMap,R=!!i.alphaMap,at=i.alphaTest>0,ot=!!i.alphaHash,st=!!i.extensions,z=0;i.toneMapped&&(j===null||j.isXRRenderTarget===!0)&&(z=e.toneMapping);let ct=ee?x.isCompressedCubeTexture?x.image[0].mipmaps:x.mipmaps:null,B={shaderID:S,shaderType:i.type,shaderName:i.name,vertexShader:D,fragmentShader:O,defines:i.defines,customVertexShaderID:k,customFragmentShaderID:A,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:C,batching:P,batchingColor:P&&m._colorsTexture!==null,instancing:N,instancingColor:N&&m.instanceColor!==null,instancingMorph:N&&m.morphTexture!==null,outputColorSpace:j===null?e.outputColorSpace:j.isXRRenderTarget===!0?j.texture.colorSpace:br.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:F,matcap:I,envMap:L,envMapMode:L&&x.mapping,envMapPMREM:ee,envMapMaxLod:ee?ct.length-1:null,envMapSize:ee?ct[0].width:null,aoMap:te,lightMap:ne,bumpMap:re,normalMap:ie,displacementMap:ae,emissiveMap:oe,normalMapObjectSpace:ie&&i.normalMapType===1,normalMapTangentSpace:ie&&i.normalMapType===0,packedNormalMap:ie&&i.normalMapType===0&&((g=i.normalMap.format)===1030||g===37490||g===36285),metalnessMap:se,roughnessMap:ce,anisotropy:le,anisotropyMap:_e,clearcoat:ue,clearcoatMap:ve,clearcoatNormalMap:ye,clearcoatRoughnessMap:be,diffuseRoughness:de,diffuseRoughnessMap:xe,dispersion:fe,retroreflection:pe,iridescence:me,iridescenceMap:Se,iridescenceThicknessMap:Ce,sheen:he,sheenColorMap:we,sheenRoughnessMap:Te,specularMap:Ee,specularColorMap:et,specularIntensityMap:tt,transmission:ge,transmissionMap:nt,thicknessMap:rt,gradientMap:it,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:R,alphaTest:at,alphaHash:ot,combine:i.combine,mapUv:F&&p(i.map.channel),aoMapUv:te&&p(i.aoMap.channel),lightMapUv:ne&&p(i.lightMap.channel),bumpMapUv:re&&p(i.bumpMap.channel),normalMapUv:ie&&p(i.normalMap.channel),displacementMapUv:ae&&p(i.displacementMap.channel),emissiveMapUv:oe&&p(i.emissiveMap.channel),metalnessMapUv:se&&p(i.metalnessMap.channel),roughnessMapUv:ce&&p(i.roughnessMap.channel),anisotropyMapUv:_e&&p(i.anisotropyMap.channel),clearcoatMapUv:ve&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:ye&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:be&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:xe&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Se&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:Ce&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:we&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Te&&p(i.sheenRoughnessMap.channel),specularMapUv:Ee&&p(i.specularMap.channel),specularColorMapUv:et&&p(i.specularColorMap.channel),specularIntensityMapUv:tt&&p(i.specularIntensityMap.channel),transmissionMapUv:nt&&p(i.transmissionMap.channel),thicknessMapUv:rt&&p(i.thicknessMap.channel),alphaMapUv:R&&p(i.alphaMap.channel),vertexTangents:!!v.attributes.tangent&&(ie||le),vertexNormals:!!v.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!v.attributes.color&&v.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!v.attributes.uv&&(F||R),fog:!!_,useFog:i.fog===!0,fogExp2:!!_&&_.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||v.attributes.normal===void 0&&ie===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:M,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:v.attributes.position!==void 0,morphTargets:v.morphAttributes.position!==void 0,morphNormals:v.morphAttributes.normal!==void 0,morphColors:v.morphAttributes.color!==void 0,morphTargetsCount:T,morphTextureStride:E,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbes:o.numLightProbes,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:z,decodeVideoTexture:F&&i.map.isVideoTexture===!0&&br.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:oe&&i.emissiveMap.isVideoTexture===!0&&br.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:st&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(st&&i.extensions.multiDraw===!0||P)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return B.vertexUv1s=c.has(1),B.vertexUv2s=c.has(2),B.vertexUv3s=c.has(3),c.clear(),B},getProgramCacheKey:function(t){let n=[];if(t.shaderID?n.push(t.shaderID):(n.push(t.customVertexShaderID),n.push(t.customFragmentShaderID)),t.defines!==void 0)for(let e in t.defines)n.push(e),n.push(t.defines[e]);return t.isRawShaderMaterial===!1&&(m(n,t),h(n,t),n.push(e.outputColorSpace)),n.push(t.customProgramCacheKey),n.join()},getUniforms:function(e){let t=f[e.type],n;if(t){let e=rh[t];n=rf.clone(e.uniforms)}else n=e.uniforms;return n},acquireProgram:function(t,n){let r=u.get(n);return r===void 0?(r=new _0(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r},releaseProgram:function(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}},releaseShaderCache:function(e){s.remove(e)},programs:l,dispose:function(){s.dispose()}}}function S0(){let e=new WeakMap;return{has:function(t){return e.has(t)},get:function(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n},remove:function(t){e.delete(t)},update:function(t,n,r){e.get(t)[n]=r},dispose:function(){e=new WeakMap}}}function C0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function w0(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function T0(){let e=[],t=0,n=[],r=[],i=[];function a(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function o(n,r,i,o,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:a(n),groupOrder:o,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=a(n),l.groupOrder=o,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}return{opaque:n,transmissive:r,transparent:i,init:function(){t=0,n.length=0,r.length=0,i.length=0},push:function(e,t,a,s,c,l,u){u.reversedDepth===!0&&(c=-c);let d=o(e,t,a,s,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)},unshift:function(e,t,a,s,c,l){let u=o(e,t,a,s,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)},finish:function(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}},sort:function(e,t){n.length>1&&n.sort(e||C0),r.length>1&&r.sort(t||w0),i.length>1&&i.sort(t||w0)}}}function E0(){let e=new WeakMap;return{get:function(t,n){let r=e.get(t),i;return r===void 0?(i=new T0,e.set(t,[i])):n>=r.length?(i=new T0,r.push(i)):i=r[n],i},dispose:function(){e=new WeakMap}}}function ev(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new q,color:new Y};break;case`SpotLight`:n={position:new q,direction:new q,color:new Y,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new q,color:new Y,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new q,skyColor:new Y,groundColor:new Y};break;case`RectAreaLight`:n={color:new Y,position:new q,halfWidth:new q,halfHeight:new q}}return e[t.id]=n,n}}}function tv(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new K,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var nv=0;function rv(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function iv(e){let t=new ev,n=tv(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let e=0;e<9;e++)r.probe.push(new q);let i=new q,a=new li,o=new li;return{setup:function(i){let a=0,o=0,s=0;for(let e=0;e<9;e++)r.probe[e].set(0,0,0);let c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0,x=0;i.sort(rv);for(let e=0,S=i.length;e<S;e++){let S=i[e],C=S.color,w=S.intensity,T=S.distance,E=null;if(S.shadow&&S.shadow.map&&(E=S.shadow.map.texture.format===1030?S.shadow.map.texture:S.shadow.map.depthTexture||S.shadow.map.texture),S.isAmbientLight)a+=C.r*w,o+=C.g*w,s+=C.b*w;else if(S.isLightProbe){for(let e=0;e<9;e++)r.probe[e].addScaledVector(S.sh.coefficients[e],w);x++}else if(S.isSunLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=E;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(S.isDirectionalLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=E,r.directionalShadowMatrix[d]=S.shadow.matrix,g++}r.directional[d]=e,d++}else if(S.isSpotLight){let e=t.get(S);e.position.setFromMatrixPosition(S.matrixWorld),e.color.copy(C).multiplyScalar(w),e.distance=T,e.coneCos=Math.cos(S.angle),e.penumbraCos=Math.cos(S.angle*(1-S.penumbra)),e.decay=S.decay,r.spot[p]=e;let i=S.shadow;if(S.map&&(r.spotLightMap[y]=S.map,y++,i.updateMatrices(S),S.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,S.castShadow){let e=n.get(S);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=E,v++}p++}else if(S.isRectAreaLight){let e=t.get(S);e.color.copy(C).multiplyScalar(w),e.halfWidth.set(S.width*.5,0,0),e.halfHeight.set(0,S.height*.5,0),r.rectArea[m]=e,m++}else if(S.isPointLight){let e=t.get(S);if(e.color.copy(S.color).multiplyScalar(S.intensity),e.distance=S.distance,e.decay=S.decay,S.castShadow){let e=S.shadow,t=n.get(S);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=E,r.pointShadowMatrix[f]=S.shadow.matrix,_++}r.point[f]=e,f++}else if(S.isHemisphereLight){let e=t.get(S);e.skyColor.copy(S.color).multiplyScalar(w),e.groundColor.copy(S.groundColor).multiplyScalar(w),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=$.LTC_FLOAT_1,r.rectAreaLTC2=$.LTC_FLOAT_2):(r.rectAreaLTC1=$.LTC_HALF_1,r.rectAreaLTC2=$.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let S=r.hash;(S.sunLength!==c||S.directionalLength!==d||S.pointLength!==f||S.spotLength!==p||S.rectAreaLength!==m||S.hemiLength!==h||S.numSunShadows!==l||S.numDirectionalShadows!==g||S.numPointShadows!==_||S.numSpotShadows!==v||S.numSpotMaps!==y||S.numLightProbes!==x)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,r.numLightProbes=x,S.sunLength=c,S.directionalLength=d,S.pointLength=f,S.spotLength=p,S.rectAreaLength=m,S.hemiLength=h,S.numSunShadows=l,S.numDirectionalShadows=g,S.numPointShadows=_,S.numSpotShadows=v,S.numSpotMaps=y,S.numLightProbes=x,r.version=nv++)},setupView:function(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}},state:r}}function av(e){let t=new iv(e),n=[],r=[],i=[],a={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:function(e){a.camera=e,n.length=0,r.length=0,i.length=0},state:a,setupLights:function(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)},setupLightsView:function(e){t.setupView(n,e)},pushLight:function(e){e.isLightProbeGrid?i.push(e):n.push(e)},pushShadow:function(e){r.push(e)}}}function ov(e){let t=new WeakMap;return{get:function(n,r=0){let i=t.get(n),a;return i===void 0?(a=new av(e),t.set(n,[a])):r>=i.length?(a=new av(e),i.push(a)):a=i[r],a},dispose:function(){t=new WeakMap}}}var sv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,lv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],uv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],dv=new li,fv=new q,pv=new q;function mv(e,t,n){let r=new wc,i=new K,a=new K,o=new ii,s=new df,c=new ff,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new sf({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new K},radius:{value:4}},vertexShader:sv,fragmentShader:cv}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new ps;m.setAttribute(`position`,new To(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new Z(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(H(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){H(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){H(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new oi(i.x,i.y,{format:Se,type:le,minFilter:L,magFilter:L,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new nl(i.x,i.y,ce),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=ve,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P}else l.isPointLight?(d.map=new fh(i.x),d.map.depthTexture=new rl(i.x,se)):(d.map=new oi(i.x,i.y),d.map.depthTexture=new nl(i.x,i.y,se)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=ve,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=L,d.map.depthTexture.magFilter=L):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=P,d.map.depthTexture.magFilter=P);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),fv.setFromMatrixPosition(l.matrixWorld),e.position.copy(fv),pv.copy(e.position),pv.add(lv[t]),e.up.copy(uv[t]),e.lookAt(pv),e.updateMatrixWorld(),n.makeTranslation(-fv.x,-fv.y,-fv.z),dv.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(dv,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new oi(i.x,i.y,{format:Se,type:le}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function hv(e,t){let n=new function(){let t=!1,n=new ii,r=null,i=new ii(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}},r=new function(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?re(e.DEPTH_TEST):ie(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=tr[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}},i=new function(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?re(e.STENCIL_TEST):ie(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}},a={},o=new WeakMap,s={},c={},l={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,k=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),A=!1,j=0,M=e.getParameter(e.VERSION);M.indexOf(`WebGL`)===-1?M.indexOf(`OpenGL ES`)!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(M)[1]),A=j>=2):(j=parseFloat(/^WebGL (\d)/.exec(M)[1]),A=j>=1);let N=null,P={},F=e.getParameter(e.SCISSOR_BOX),I=e.getParameter(e.VIEWPORT),L=new ii().fromArray(F),ee=new ii().fromArray(I);function te(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ne={};ne[e.TEXTURE_2D]=te(e.TEXTURE_2D,e.TEXTURE_2D,1),ne[e.TEXTURE_CUBE_MAP]=te(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ne[e.TEXTURE_2D_ARRAY]=te(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ne[e.TEXTURE_3D]=te(e.TEXTURE_3D,e.TEXTURE_3D,1,1),n.setClear(0,0,0,1),r.setClear(1),i.setClear(0),re(e.DEPTH_TEST),r.setFunc(3),ce(!1),le(1),re(e.CULL_FACE),se(0);function re(t){s[t]!==!0&&(e.enable(t),s[t]=!0)}function ie(t){s[t]!==!1&&(e.disable(t),s[t]=!1)}let ae={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};ae[103]=e.MIN,ae[104]=e.MAX;let oe={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function se(t,n,r,i,a,o,s,c,l,u){if(t===0)p===!0&&(ie(e.BLEND),p=!1);else if(p===!1&&(re(e.BLEND),p=!0),t!==5){if(t!==m||u!==C){if((h!==100||v!==100)&&(e.blendEquation(e.FUNC_ADD),h=100,v=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:U(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:U(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:U(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:U(`WebGLState: Invalid blending: `,t)}g=null,_=null,y=null,b=null,x.set(0,0,0),S=0,m=t,C=u}}else a||=n,o||=r,s||=i,(n!==h||a!==v)&&(e.blendEquationSeparate(ae[n],ae[a]),h=n,v=a),(r!==g||i!==_||o!==y||s!==b)&&(e.blendFuncSeparate(oe[r],oe[i],oe[o],oe[s]),g=r,_=i,y=o,b=s),(c.equals(x)===!1||l!==S)&&(e.blendColor(c.r,c.g,c.b,l),x.copy(c),S=l),m=t,C=!1}function ce(t){w!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),w=t)}function le(t){t===0?ie(e.CULL_FACE):(re(e.CULL_FACE),t!==T&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),T=t}function ue(t,n,i){t?(re(e.POLYGON_OFFSET_FILL),(D!==n||O!==i)&&(D=n,O=i,r.getReversed()&&(n=-n,i=-i),e.polygonOffset(n,i))):ie(e.POLYGON_OFFSET_FILL)}return{buffers:{color:n,depth:r,stencil:i},enable:re,disable:ie,bindFramebuffer:function(t,n){return l[t]!==n&&(e.bindFramebuffer(t,n),l[t]=n,t===e.DRAW_FRAMEBUFFER&&(l[e.FRAMEBUFFER]=n),t===e.FRAMEBUFFER&&(l[e.DRAW_FRAMEBUFFER]=n),!0)},drawBuffers:function(t,n){let r=d,i=!1;if(t){(r=u.get(n))===void 0&&(r=[],u.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)},useProgram:function(t){return f!==t&&(e.useProgram(t),f=t,!0)},setBlending:se,setMaterial:function(t,a){t.side===2?ie(e.CULL_FACE):re(e.CULL_FACE);let o=t.side===1;a&&(o=!o),ce(o),t.blending===1&&t.transparent===!1?se(0):se(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),r.setFunc(t.depthFunc),r.setTest(t.depthTest),r.setMask(t.depthWrite),n.setMask(t.colorWrite);let s=t.stencilWrite;i.setTest(s),s&&(i.setMask(t.stencilWriteMask),i.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),i.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),ue(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?re(e.SAMPLE_ALPHA_TO_COVERAGE):ie(e.SAMPLE_ALPHA_TO_COVERAGE)},setFlipSided:ce,setCullFace:le,setLineWidth:function(t){t!==E&&(A&&e.lineWidth(t),E=t)},setPolygonOffset:ue,setScissorTest:function(t){t?re(e.SCISSOR_TEST):ie(e.SCISSOR_TEST)},activeTexture:function(t){t===void 0&&(t=e.TEXTURE0+k-1),N!==t&&(e.activeTexture(t),N=t)},bindTexture:function(t,n,r){r===void 0&&(r=N===null?e.TEXTURE0+k-1:N);let i=P[r];i===void 0&&(i={type:void 0,texture:void 0},P[r]=i),(i.type!==t||i.texture!==n)&&(N!==r&&(e.activeTexture(r),N=r),e.bindTexture(t,n||ne[t]),i.type=t,i.texture=n)},unbindTexture:function(){let t=P[N];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)},compressedTexImage2D:function(){try{e.compressedTexImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexImage3D:function(){try{e.compressedTexImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage2D:function(){try{e.texImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texImage3D:function(){try{e.texImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},pixelStorei:function(t,n){c[t]!==n&&(e.pixelStorei(t,n),c[t]=n)},getParameter:function(t){return c[t]===void 0?e.getParameter(t):c[t]},updateUBOMapping:function(t,n){let r=o.get(n);r===void 0&&(r=new WeakMap,o.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))},uniformBlockBinding:function(t,n,r){let i=o.get(n).get(t);a[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),a[i]=r)},texStorage2D:function(){try{e.texStorage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texStorage3D:function(){try{e.texStorage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage2D:function(){try{e.texSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},texSubImage3D:function(){try{e.texSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage2D:function(){try{e.compressedTexSubImage2D(...arguments)}catch(e){U(`WebGLState:`,e)}},compressedTexSubImage3D:function(){try{e.compressedTexSubImage3D(...arguments)}catch(e){U(`WebGLState:`,e)}},scissor:function(t){L.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),L.copy(t))},viewport:function(t){ee.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),ee.copy(t))},reset:function(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),r.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),s={},c={},N=null,P={},l={},a={},u=new WeakMap,d=[],f=null,p=!1,m=null,h=null,g=null,_=null,v=null,y=null,b=null,x=new Y(0,0,0),S=0,C=!1,w=null,T=null,E=null,D=null,O=null,L.set(0,0,e.canvas.width,e.canvas.height),ee.set(0,0,e.canvas.width,e.canvas.height),n.reset(),r.reset(),i.reset()}}}function gv(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new K,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):xn(`canvas`)}function v(e,t,n){let r=1,i=et(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),H(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&H(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];H(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&((c=t.get(`EXT_texture_norm16`))||H(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?mn:br.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,H(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),ne(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),ie(e)}function ne(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&re(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function re(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function ie(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let ae=0;function oe(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function se(t,i){let a=r.get(t);if(t.isVideoTexture&&function(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)H(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)H(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ge(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ce(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?_e(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let le={[j]:e.REPEAT,[M]:e.CLAMP_TO_EDGE,[N]:e.MIRRORED_REPEAT},ue={[P]:e.NEAREST,[F]:e.NEAREST_MIPMAP_NEAREST,[I]:e.NEAREST_MIPMAP_LINEAR,[L]:e.LINEAR,[ee]:e.LINEAR_MIPMAP_NEAREST,[te]:e.LINEAR_MIPMAP_LINEAR},de={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function fe(n,a){if(a.type===1015&&t.has(`OES_texture_float_linear`)===!1&&(a.magFilter===1006||a.magFilter===1007||a.magFilter===1005||a.magFilter===1008||a.minFilter===1006||a.minFilter===1007||a.minFilter===1005||a.minFilter===1008)&&H(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device.`),e.texParameteri(n,e.TEXTURE_WRAP_S,le[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,le[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,le[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,ue[a.magFilter]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,ue[a.minFilter]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,de[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function pe(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=oe(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&re(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function me(e,t,n){return Math.floor(Math.floor(e/n)/t)}function he(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=me(n.start,r.width,4),c=me(t.start,r.width,4);n.start<=i+1&&a===c&&me(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ge(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=pe(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=br.getPrimaries(br.workingColorSpace),r=o.colorSpace===``?null:br.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let t=v(o.image,!1,i.maxTextureSize);t=Ee(o,t);let r=a.convert(o.format,o.colorSpace),p=a.convert(o.type),m=S(o.internalFormat,r,p,o.normalized,o.colorSpace,o.isVideoTexture);fe(c,o);let h,g=o.mipmaps,_=o.isVideoTexture!==!0,x=f.__version===void 0||l===!0,T=u.dataReady,E=w(o,t);if(o.isDepthTexture)m=C(o.format===ye,o.type),x&&(_?n.texStorage2D(e.TEXTURE_2D,1,m,t.width,t.height):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,null));else if(o.isDataTexture){if(g.length>0){_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data);o.generateMipmaps=!1}else _?(x&&n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height),T&&he(o,t,r,p)):n.texImage2D(e.TEXTURE_2D,0,m,t.width,t.height,0,r,p,t.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){_&&x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,g[0].width,g[0].height,t.depth);for(let i=0,a=g.length;i<a;i++)if(h=g[i],o.format!==1023){if(r!==null){if(_){if(T){if(o.layerUpdates.size>0){let t=Em(h.width,h.height,o.format,o.type);for(let a of o.layerUpdates){let o=h.data.subarray(a*t/h.data.BYTES_PER_ELEMENT,(a+1)*t/h.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,a,h.width,h.height,1,r,o)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,h.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,h.data,0,0)}else H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else _?T&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,i,0,0,0,h.width,h.height,t.depth,r,p,h.data):n.texImage3D(e.TEXTURE_2D_ARRAY,i,m,h.width,h.height,t.depth,0,r,p,h.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{_&&x&&n.texStorage2D(e.TEXTURE_2D,E,m,g[0].width,g[0].height);for(let t=0,i=g.length;t<i;t++)h=g[t],o.format===1023?_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,p,h.data):n.texImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,r,p,h.data):r===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):_?T&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,h.width,h.height,r,h.data):n.compressedTexImage2D(e.TEXTURE_2D,t,m,h.width,h.height,0,h.data)}}else if(o.isDataArrayTexture){if(_){if(x&&n.texStorage3D(e.TEXTURE_2D_ARRAY,E,m,t.width,t.height,t.depth),T){if(o.layerUpdates.size>0){let i=Em(t.width,t.height,o.format,o.type);for(let a of o.layerUpdates){let o=t.data.subarray(a*i/t.data.BYTES_PER_ELEMENT,(a+1)*i/t.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,a,t.width,t.height,1,r,p,o)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,m,t.width,t.height,t.depth,0,r,p,t.data)}else if(o.isData3DTexture)_?(x&&n.texStorage3D(e.TEXTURE_3D,E,m,t.width,t.height,t.depth),T&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,t.width,t.height,t.depth,r,p,t.data)):n.texImage3D(e.TEXTURE_3D,0,m,t.width,t.height,t.depth,0,r,p,t.data);else if(o.isFramebufferTexture){if(x){if(_)n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height);else{let i=t.width,a=t.height;for(let t=0;t<E;t++)n.texImage2D(e.TEXTURE_2D,t,m,i,a,0,r,p,null),i>>=1,a>>=1}}}else if(o.isHTMLTexture){if(`texElementImage2D`in e){let n=e.canvas;if(n.hasAttribute(`layoutsubtree`)||n.setAttribute(`layoutsubtree`,`true`),t.parentNode!==n){n.appendChild(t),d.add(o),n.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},n.requestPaint();return}if(e.texElementImage2D.length===3)e.texElementImage2D(e.TEXTURE_2D,e.RGBA8,t);else{let n=e.RGBA,r=e.RGBA,i=e.UNSIGNED_BYTE;e.texElementImage2D(e.TEXTURE_2D,0,n,r,i,t)}e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(g.length>0){if(_&&x){let t=et(g[0]);n.texStorage2D(e.TEXTURE_2D,E,m,t.width,t.height)}for(let t=0,i=g.length;t<i;t++)h=g[t],_?T&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,r,p,h):n.texImage2D(e.TEXTURE_2D,t,m,r,p,h);o.generateMipmaps=!1}else if(_){if(x){let r=et(t);n.texStorage2D(e.TEXTURE_2D,E,m,r.width,r.height)}T&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,r,p,t)}else n.texImage2D(e.TEXTURE_2D,0,m,r,p,t);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function _e(t,o,s){if(o.image.length!==6)return;let c=pe(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=br.getPrimaries(br.workingColorSpace),r=o.colorSpace===``?null:br.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=Ee(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h),k;if(fe(e.TEXTURE_CUBE_MAP,o),o.isDepthTexture){if(x=C(o.format===ye,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?H(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=et(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ve(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,we(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function be(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);Te(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,we(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,we(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function xe(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ce(i.depthTexture,0):se(i.depthTexture,0);let u=c.__webglTexture,d=we(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)Te(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Se(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)xe(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?xe(i.__webglFramebuffer[0],t,0):xe(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),be(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),be(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let Ce=[];function we(e){return Math.min(i.maxSamples,e.samples)}function Te(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Ee(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(br.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&H(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):U(`WebGLTextures: Unsupported texture color space:`,n)),t}function et(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=ae;return e>=i.maxTextures&&H(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),ae+=1,e},this.resetTextureUnits=function(){ae=0},this.getTextureUnits=function(){return ae},this.setTextureUnits=function(e){ae=e},this.setTexture2D=se,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ge(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ce,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&ve(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Se(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&Te(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=we(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),be(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),fe(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)ve(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),fe(c,a),ve(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),fe(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)ve(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else ve(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Se(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(Te(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(Ce.length=0,Ce.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&Ce.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,Ce))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Se,this.setupFrameBufferTexture=ve,this.useMultisampledRTT=Te,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function _v(e,t){return{convert:function(n,r=``){let i,a=br.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if((i=t.get(`WEBGL_compressed_texture_s3tc_srgb`))!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if((i=t.get(`WEBGL_compressed_texture_s3tc`))!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if((i=t.get(`WEBGL_compressed_texture_pvrtc`))!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if((i=t.get(`WEBGL_compressed_texture_etc`))!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if((i=t.get(`WEBGL_compressed_texture_astc`))!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if((i=t.get(`EXT_texture_compression_bptc`))!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if((i=t.get(`EXT_texture_compression_rgtc`))!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}}}var vv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,yv=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,bv=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new il(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new sf({vertexShader:vv,fragmentShader:yv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Z(new yd(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},xv=class extends nr{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new bv,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new K,C=null,w=null,T=new Tp;T.viewport=new ii;let E=new Tp;E.viewport=new ii;let D=[T,E],O=new um,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new fa,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new fa,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new fa,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function M(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,M),r.removeEventListener(`inputsourceschange`,N);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,L.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&H(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if((r=l)!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,M),r.addEventListener(`inputsourceschange`,N),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?ye:ve,a=_.stencil?fe:se);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new oi(d.textureWidth,d.textureHeight,{format:_e,type:ne,depthTexture:new nl(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new oi(f.framebufferWidth,f.framebufferHeight,{format:_e,type:ne,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),L.setContext(r),L.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function N(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function P(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;P(O,i);for(let e=0;e<a.length;e++)P(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),F(e,O,i)};function F(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=or*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let I=null,L=new th;L.setAnimationLoop(function(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Tp,o.layers.enable(n),o.viewport=new ii,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new il,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}I&&I(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}),this.setAnimationLoop=function(e){I=e},this.dispose=function(){}}},Sv=new li,Cv=new J;Cv.set(-1,0,0,0,1,0,0,0,1);function wv(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(Sv.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Cv),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function i(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function a(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function o(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function s(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}return{refreshFogUniforms:function(t,n){n.color.getRGB(t.fogColor.value,nf(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)},refreshMaterialUniforms:function(e,c,l,u,d){c.isNodeMaterial?c.uniformsNeedUpdate=!1:c.isMeshBasicMaterial?r(e,c):c.isMeshLambertMaterial?(r(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshToonMaterial?(r(e,c),function(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}(e,c)):c.isMeshPhongMaterial?(r(e,c),function(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}(e,c),c.envMap&&(e.envMapIntensity.value=c.envMapIntensity)):c.isMeshStandardMaterial?(r(e,c),o(e,c),c.isMeshPhysicalMaterial&&s(e,c,d)):c.isMeshMatcapMaterial?(r(e,c),function(e,t){t.matcap&&(e.matcap.value=t.matcap)}(e,c)):c.isMeshDepthMaterial?r(e,c):c.isMeshDistanceMaterial?(r(e,c),function(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}(e,c)):c.isMeshNormalMaterial?r(e,c):c.isLineBasicMaterial?(function(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}(e,c),c.isLineDashedMaterial&&function(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}(e,c)):c.isPointsMaterial?i(e,c,l,u):c.isSpriteMaterial?a(e,c):c.isShadowMaterial?(e.color.value.copy(c.color),e.opacity.value=c.opacity):c.isShaderMaterial&&(c.uniformsNeedUpdate=!1)}}}function Tv(e,t,n,r){let i={},a={};function o(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)s(t[n],e,n,a);else s(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function s(t,n,r,i){if(l(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=f(i,!0);c(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else c(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function c(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function l(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)u(i[n],e,n)===!0&&(t=!0);return t}return u(i,r,a)}function u(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function d(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=f(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function f(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?H(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):H(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function p(t){let n=t.target;n.removeEventListener(`dispose`,p),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}return{bind:function(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])},update:function(n,s){let c=i[n.id];c===void 0&&(d(n),c=function(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}(n),i[n.id]=c,n.addEventListener(`dispose`,p));let l=s.program;r.updateUBOMapping(n,l);let u=t.render.frame;a[n.id]!==u&&(o(n),a[n.id]=u)},dispose:function(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}}}var Ev=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),ey=null;function ty(){return ey===null&&(ey=new dc(Ev,16,16,Se,le),ey.name=`DFG_LUT`,ey.minFilter=L,ey.magFilter=L,ey.wrapS=M,ey.wrapT=M,ey.generateMipmaps=!1,ey.needsUpdate=!0),ey}var ny=class{constructor(e={}){let{canvas:t=Sn(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=ne}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([we,Ce,xe]),g=new Set([ne,se,ae,fe,ue,de]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=fn;let j=0,M=0,N=null,P=-1,F=null,I=new ii,L=new ii,ee=null,re=new Y(0),ie=0,oe=t.width,ce=t.height,pe=1,me=null,he=null,ge=new ii(0,0,oe,ce),_e=new ii(0,0,oe,ce),ve=!1,ye=new wc,be=new Ec,Se=!1,Te=!1,Ee=new li,et=new q,tt=new ii,nt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},rt=!1;function it(){return N===null?pe:1}let R=n;function at(e,n){return t.getContext(e,n)}let ot,st,z,ct,B,V,lt,ut,dt,ft,pt,mt,ht,gt,_t,vt,yt,bt,xt,St,Ct,wt,Tt;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r187`),t.addEventListener(`webglcontextlost`,tn,!1),t.addEventListener(`webglcontextrestored`,nn,!1),t.addEventListener(`webglcontextcreationerror`,rn,!1),R===null){let t=`webgl2`;if((R=at(t,e))===null)throw at(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}Et()}catch(e){throw t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),U(`WebGLRenderer: `+e.message),e}function Et(){ot=new rg(R),ot.init(),Ct=new _v(R,ot),st=new uh(R,ot,e,Ct),z=new hv(R,ot),st.reversedDepthBuffer&&d&&z.buffers.depth.setReversed(!0),O=R.createFramebuffer(),k=R.createFramebuffer(),A=R.createFramebuffer(),ct=new og(R),B=new S0,V=new gv(R,ot,z,B,st,Ct,ct),lt=new ng(T),ut=new nh(R),wt=new ch(R,ut),dt=new ig(R,ut,ct,wt),ft=new cg(R,dt,ut,wt,ct),bt=new sg(R,st,V),_t=new dh(B),pt=new x0(T,lt,ot,st,wt,_t),mt=new wv(T,B),ht=new E0,gt=new ov(ot),yt=new sh(T,lt,z,ft,p,s),vt=new mv(T,ft,st),Tt=new Tv(R,ct,st,z),xt=new lh(R,ot,ct),St=new ag(R,ot,ct),ct.programs=pt.programs,T.capabilities=st,T.extensions=ot,T.properties=B,T.renderLists=ht,T.shadowMap=vt,T.state=z,T.info=ct}m!==1009&&(w=new ug(m,t.width,t.height,o,r,i));let en=new xv(T,R);this.xr=en,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=ot.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return pe},this.setPixelRatio=function(e){e!==void 0&&(pe=e,this.setSize(oe,ce,!1))},this.getSize=function(e){return e.set(oe,ce)},this.setSize=function(e,n,r=!0){en.isPresenting?H(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,ce=n,t.width=Math.floor(e*pe),t.height=Math.floor(n*pe),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*pe,ce*pe).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,ce=n,pe=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)U(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){H(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(I)},this.getViewport=function(e){return e.copy(ge)},this.setViewport=function(e,t,n,r){e.isVector4?ge.set(e.x,e.y,e.z,e.w):ge.set(e,t,n,r),z.viewport(I.copy(ge).multiplyScalar(it()).round())},this.getScissor=function(e){return e.copy(_e)},this.setScissor=function(e,t,n,r){e.isVector4?_e.set(e.x,e.y,e.z,e.w):_e.set(e,t,n,r),z.scissor(L.copy(_e).multiplyScalar(it()).round())},this.getScissorTest=function(){return ve},this.setScissorTest=function(e){z.setScissorTest(ve=e)},this.setOpaqueSort=function(e){me=e},this.setTransparentSort=function(e){he=e},this.getClearColor=function(e){return e.copy(yt.getClearColor())},this.setClearColor=function(){yt.setClearColor(...arguments)},this.getClearAlpha=function(){return yt.getClearAlpha()},this.setClearAlpha=function(){yt.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(N!==null){let t=N.texture.format;e=h.has(t)}if(e){let e=N.texture.type,t=g.has(e),n=yt.getClearColor(),r=yt.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,R.clearBufferuiv(R.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,R.clearBufferiv(R.COLOR,0,v))}else r|=R.COLOR_BUFFER_BIT}t&&(r|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&R.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,tn,!1),t.removeEventListener(`webglcontextrestored`,nn,!1),t.removeEventListener(`webglcontextcreationerror`,rn,!1),yt.dispose(),ht.dispose(),gt.dispose(),V.dispose(),B.dispose(),lt.dispose(),ft.dispose(),dt.dispose(),wt.dispose(),Tt.dispose(),pt.dispose(),en.dispose(),en.removeEventListener(`sessionstart`,cn),en.removeEventListener(`sessionend`,ln),un.stop()};function tn(e){e.preventDefault(),wn(`WebGLRenderer: Context Lost.`),E=!0}function nn(){wn(`WebGLRenderer: Context Restored.`),E=!1;let e=ct.autoReset,t=vt.enabled,n=vt.autoUpdate,r=vt.needsUpdate,i=vt.type;Et(),ct.autoReset=e,vt.enabled=t,vt.autoUpdate=n,vt.needsUpdate=r,vt.type=i}function rn(e){U(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function an(e){let t=e.target;t.removeEventListener(`dispose`,an),function(e){(function(e){let t=B.get(e).programs;t!==void 0&&(t.forEach(function(e){pt.releaseProgram(e)}),e.isShaderMaterial&&pt.releaseShaderCache(e))})(e),B.remove(e)}(t)}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=nt);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Tn(e,t,n,r,i);z.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if((c=dt.getWireframeAttribute(n))===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;wt.setup(i,r,s,n,c);let h,g=xt;if(c!==null&&(h=ut.get(c),(g=St).setIndex(h)),i.isMesh)r.wireframe===!0?(z.setLineWidth(r.wireframeLinewidth*it()),g.setMode(R.LINES)):g.setMode(R.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),z.setLineWidth(e*it()),i.isLineSegments?g.setMode(R.LINES):i.isLineLoop?g.setMode(R.LINE_LOOP):g.setMode(R.LINE_STRIP)}else i.isPoints?g.setMode(R.POINTS):i.isSprite&&g.setMode(R.TRIANGLES);if(i.isBatchedMesh){if(ot.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ut.get(c).bytesPerElement:1,o=B.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(R,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function on(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Se===!0&&_t.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,yn(e,t,r),e.side=0,e.needsUpdate=!0,yn(e,t,r),e.side=2):yn(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=gt.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),Te=this.localClippingEnabled,(Se=_t.init(this.clippingPlanes,Te))===!0&&_t.setGlobalState(this.clippingPlanes,t),D!==null&&vt.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];on(o,n,t,e),r.add(o)}else on(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=B.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}ot.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let sn=null;function cn(){un.stop()}function ln(){un.start()}let un=new th;un.setAnimationLoop(function(e){sn&&sn(e)}),typeof self<`u`&&un.setContext(self),this.setAnimationLoop=function(e){sn=e,en.setAnimationLoop(e),e===null?un.stop():un.start()},en.addEventListener(`sessionstart`,cn),en.addEventListener(`sessionend`,ln),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){U(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=en.enabled===!0&&en.isPresenting===!0,r=w!==null&&(N===null||n)&&w.begin(T,N);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),en.enabled===!0&&en.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(en.cameraAutoUpdate===!0&&en.updateCamera(t),t=en.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,N),x=gt.get(e,C.length),x.init(t),x.state.textureUnits=V.getTextureUnits(),C.push(x),Ee.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?be.setFromArrayCamera(t):ye.setFromProjectionMatrix(Ee,vn,t.reversedDepth),Te=this.localClippingEnabled,Se=_t.init(this.clippingPlanes,Te),b=ht.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,en.enabled===!0&&en.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&dn(e,t,-1/0,T.sortObjects)}dn(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(me,he),(rt=en.enabled===!1||en.isPresenting===!1||en.hasDepthSensing()===!1)&&yt.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Se===!0&&_t.beginShadows();let i=x.state.shadowsArray;if(vt.render(i,e,t),Se===!0&&_t.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)mn(n,r,e,i[t]);rt&&yt.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];pn(b,e,n,n.viewport)}}else r.length>0&&mn(n,r,e,t),rt&&yt.render(e),pn(b,e,t)}N!==null&&M===0&&(V.updateMultisampleRenderTarget(N),V.updateRenderTargetMipmap(N)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),wt.resetDefaultState(),P=-1,F=null,C.pop(),C.length>0?(x=C[C.length-1],V.setTextureUnits(x.state.textureUnits),Se===!0&&_t.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function dn(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&tt.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Ee);let i=ft.update(e),a=e.material;a.visible&&b.push(e,i,a,n,tt.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?be:ye;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=ft.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),tt.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),tt.copy(e.boundingSphere.center)),tt.applyMatrix4(e.matrixWorld).applyMatrix4(Ee)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,tt.z,s,t)}}else a.visible&&b.push(e,i,a,n,tt.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)dn(i[e],t,n,r)}function pn(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Se===!0&&_t.setGlobalState(T.clippingPlanes,n),r&&z.viewport(I.copy(r)),i.length>0&&hn(i,t,n),a.length>0&&hn(a,t,n),o.length>0&&hn(o,t,n),z.buffers.depth.setTest(!0),z.buffers.depth.setMask(!0),z.buffers.color.setMask(!0),z.setPolygonOffset(!1)}function mn(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=ot.has(`EXT_color_buffer_half_float`)||ot.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new oi(1,1,{generateMipmaps:!0,type:e?le:ne,minFilter:te,samples:Math.max(4,st.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:br.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||I;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(re),(ie=T.getClearAlpha())<1&&T.setClearColor(0xffffff,.5),T.clear(),rt&&yt.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Se===!0&&_t.setGlobalState(T.clippingPlanes,r),hn(e,n,r),V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a),ot.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,gn(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(V.updateMultisampleRenderTarget(a),V.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(re,ie),d!==void 0&&(r.viewport=d),T.toneMapping=u}function hn(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&gn(o,t,n,s,l,c)}}function gn(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function _n(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function yn(e,t,n){t.isScene!==!0&&(t=nt);let r=B.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=pt.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=pt.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=lt.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,an),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Cn(e,s),d}else s.uniforms=pt.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=pt.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=_t.uniform),Cn(e,s),r.needsLights=e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0,r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.lightProbe.value=i.state.probe,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=_n(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function bn(e,t,n,r,i){let a=B.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=yn(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function xn(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=y1.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Cn(e,t){let n=B.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Tn(e,t,n,r,i){t.isScene!==!0&&(t=nt),V.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=N===null?T.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:br.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=lt.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=B.get(r),b=x.state.lights;if(Se===!0&&(Te===!0||e!==F)){let t=e===F&&r.id===P;_t.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==_t.numPlanes||v.numIntersection!==_t.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===_n(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?bn(r,t,i,s,h):yn(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(z.useProgram(w.program)&&(k=O=E=!0),r.id!==P&&(P=r.id,O=!0),E||F!==e){z.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(R,`projectionMatrix`,e.projectionMatrix),A.setValue(R,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(R,et.setFromMatrixPosition(e.matrixWorld)),st.logarithmicDepthBuffer&&A.setValue(R,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(R,`isOrthographic`,e.isOrthographicCamera===!0),F!==e&&(F=e,k=O=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(R,`sunShadowMap`,b.state.sunShadowMap,V),b.state.directionalShadowMap.length>0&&A.setValue(R,`directionalShadowMap`,b.state.directionalShadowMap,V),b.state.spotShadowMap.length>0&&A.setValue(R,`spotShadowMap`,b.state.spotShadowMap,V),b.state.pointShadowMap.length>0&&A.setValue(R,`pointShadowMap`,b.state.pointShadowMap,V)),i.isSkinnedMesh){A.setOptional(R,i,`bindMatrix`),A.setOptional(R,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(R,`boneTexture`,e.boneTexture,V))}i.isBatchedMesh&&(A.setOptional(R,i,`batchingTexture`),A.setValue(R,`batchingTexture`,i._matricesTexture,V),A.setOptional(R,i,`batchingIdTexture`),A.setValue(R,`batchingIdTexture`,i._indirectTexture,V),A.setOptional(R,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(R,`batchingColorTexture`,i._colorsTexture,V));let M=n.morphAttributes;if((M.position!==void 0||M.normal!==void 0||M.color!==void 0)&&bt.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(R,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=ty()),O){if(A.setValue(R,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&En(j,k),a&&r.fog===!0&&mt.refreshFogUniforms(j,a),mt.refreshMaterialUniforms(j,r,pe,ce,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution}y1.upload(R,xn(v),j,V)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(y1.upload(R,xn(v),j,V),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(R,`center`,i.center),A.setValue(R,`modelViewMatrix`,i.modelViewMatrix),A.setValue(R,`normalMatrix`,i.normalMatrix),A.setValue(R,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];Tt.update(n,w),Tt.bind(n,w)}}return w}function En(e,t){e.ambientLightColor.needsUpdate=t,e.lightProbe.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return M},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(e,t,n){let r=B.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),B.get(e.texture).__webglTexture=t,B.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=B.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){N=e,j=t,M=n;let r=null,i=!1,a=!1;if(e){let o=B.get(e);if(o.__useDefaultFramebuffer!==void 0){z.bindFramebuffer(R.FRAMEBUFFER,o.__webglFramebuffer),I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest,z.viewport(I),z.scissor(L),z.setScissorTest(ee),P=-1;return}if(o.__webglFramebuffer===void 0)V.setupRenderTarget(e);else if(o.__hasExternalTextures)V.rebindTextures(e,B.get(e.texture).__webglTexture,B.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&B.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);V.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=B.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&V.useMultisampledRTT(e)===!1?B.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,I.copy(e.viewport),L.copy(e.scissor),ee=e.scissorTest}else I.copy(ge).multiplyScalar(pe).floor(),L.copy(_e).multiplyScalar(pe).floor(),ee=ve;if(n!==0&&(r=O),z.bindFramebuffer(R.FRAMEBUFFER,r)&&z.drawBuffers(e,r),z.viewport(I),z.scissor(L),z.setScissorTest(ee),i){let r=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=B.get(e.textures[t]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=B.get(e.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,t.__webglTexture,n)}P=-1};function tr(e){let t=B.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=st.textureFormatReadable(e.format),t.__typeReadable=st.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){z.bindFramebuffer(R.FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let u=tr(o);if(u.__formatReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){U(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&R.readPixels(t,n,r,i,Ct.convert(c),Ct.convert(l),a)}finally{let e=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,e)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=B.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o],Array.isArray(c)&&(c=c[0])),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){z.bindFramebuffer(R.FRAMEBUFFER,c);let o=e.textures[s],l=o.format,u=o.type;e.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+s);let d=tr(o);if(d.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(d.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let f=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.bufferData(R.PIXEL_PACK_BUFFER,a.byteLength,R.STREAM_READ),R.readPixels(t,n,r,i,Ct.convert(l),Ct.convert(u),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);let p=N===null?null:B.get(N).__webglFramebuffer;z.bindFramebuffer(R.FRAMEBUFFER,p);let m=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await er(R,m,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,f),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,a),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(f),R.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;V.setTexture2D(e,0),R.copyTexSubImage2D(R.TEXTURE_2D,n,0,0,o,s,i,a),z.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(h.width*t),s=Math.floor(h.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,d=u=l=0}r===null?m=p=f=0:(f=r.x,p=r.y,m=r.z);let g=Ct.convert(t.format),_=Ct.convert(t.type),v;t.isData3DTexture?(V.setTexture3D(t,0),v=R.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(V.setTexture2DArray(t,0),v=R.TEXTURE_2D_ARRAY):(V.setTexture2D(t,0),v=R.TEXTURE_2D),z.activeTexture(R.TEXTURE0),z.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,t.flipY),z.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),z.pixelStorei(R.UNPACK_ALIGNMENT,t.unpackAlignment);let y=z.getParameter(R.UNPACK_ROW_LENGTH),b=z.getParameter(R.UNPACK_IMAGE_HEIGHT),x=z.getParameter(R.UNPACK_SKIP_PIXELS),S=z.getParameter(R.UNPACK_SKIP_ROWS),C=z.getParameter(R.UNPACK_SKIP_IMAGES);z.pixelStorei(R.UNPACK_ROW_LENGTH,h.width),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,h.height),z.pixelStorei(R.UNPACK_SKIP_PIXELS,l),z.pixelStorei(R.UNPACK_SKIP_ROWS,u),z.pixelStorei(R.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=B.get(e),r=B.get(t),h=B.get(n.__renderTarget),g=B.get(r.__renderTarget);z.bindFramebuffer(R.READ_FRAMEBUFFER,h.__webglFramebuffer),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(e).__webglTexture,i,d+n),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,B.get(t).__webglTexture,a,m+n)),R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.DEPTH_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||B.has(e)){let n=B.get(e),r=B.get(t);z.bindFramebuffer(R.READ_FRAMEBUFFER,k),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,n.__webglTexture,i),T?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,r.__webglTexture,a),i===0?T?R.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):R.copyTexSubImage2D(v,a,f,p,l,u,o,s):R.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,R.COLOR_BUFFER_BIT,R.NEAREST);z.bindFramebuffer(R.READ_FRAMEBUFFER,null),z.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?R.compressedTexSubImage3D(v,a,f,p,m,o,s,c,g,h.data):R.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):R.texSubImage2D(R.TEXTURE_2D,a,f,p,o,s,g,_,h);z.pixelStorei(R.UNPACK_ROW_LENGTH,y),z.pixelStorei(R.UNPACK_IMAGE_HEIGHT,b),z.pixelStorei(R.UNPACK_SKIP_PIXELS,x),z.pixelStorei(R.UNPACK_SKIP_ROWS,S),z.pixelStorei(R.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&R.generateMipmap(v),z.unbindTexture()},this.initRenderTarget=function(e){B.get(e).__webglFramebuffer===void 0&&V.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?V.setTextureCube(e,0):e.isData3DTexture?V.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?V.setTexture2DArray(e,0):V.setTexture2D(e,0),z.unbindTexture()},this.resetState=function(){j=0,M=0,N=null,z.reset(),wt.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return vn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=br._getDrawingBufferColorSpace(e),t.unpackColorSpace=br._getUnpackColorSpace()}},ry=1920,iy=1247,ay=1,oy=0,sy=0;function cy(e,t){return{x:(e-oy)/ay,y:(t-sy)/ay}}var ly=`#f2f1df`,uy=`#101e29`,dy=`#9ce6d9`,fy=`M2 2V21L7 16L11 24L15 22L11 14H20Z`;function py(e,t,n,r=``,i=ly,a=1){let o=`<svg xmlns="http://www.w3.org/2000/svg" width="26" height="26" shape-rendering="crispEdges">
    <g opacity="${a}" stroke="${uy}" stroke-width="2" stroke-linejoin="round" fill="${i}">
      <path d="${e}"/>${r}
    </g></svg>`;return`url("data:image/svg+xml,${encodeURIComponent(o)}") ${t} ${t}, ${n}`}var my=`<rect x="1" y="1" width="7" height="7" fill="${dy}"/>`,hy=`<rect x="11" y="11" width="4" height="4" fill="${dy}"/>`,gy={arrow:py(fy,2,`default`),button:py(`M6 6V22L10 18L14 25L18 23L14 16H22Z`,4,`pointer`,my),disabled:py(fy,2,`not-allowed`,`<path d="M14 21L22 13" stroke-width="5"/><path d="M14 21L22 13" stroke="#b3bec0"/>`,`#87969c`),slider:py(`M1 13L9 5V11H17V5L25 13L17 21V15H9V21Z`,13,`ew-resize`),lever:py(`M13 1L21 9H15V17H21L13 25L5 17H11V9H5Z`,13,`ns-resize`),knob:py(`M2 15A11 11 0 0 1 21 6L24 3V13H14L18 9A7 7 0 0 0 6 15Q7 21 15 20L16 24Q4 26 2 15Z`,13,`grab`,hy)},_y=16,vy=Array.from({length:17},(e,t)=>t===_y?`none`:t===0?gy.arrow:py(fy,2,`default`,``,ly,1-t/_y));function yy(e,t,n){if(e!==`standing`&&e!==`nosebleed`&&e!==`bitter1`&&e!==`bitter2`)return!1;let r=e===`bitter2`,i=(t-(r?.47:.575))/.117,a=(n-(r?.74:.765))/.083;return i*i+a*a<=1}function by(e){let t=e.room.heroine.mesh,n=e.renderer.domElement,r=xy(n,e.camera,t,()=>e.introAmount>0?void 0:t.material.map?.userData.shelleyPortrait),i={left:410,x:474,y:165,wrist:720},a={left:1090,x:1200,y:300,wrist:640},o={button:i,knob:a,slider:a,lever:{left:1570,x:1717,y:245,wrist:565}},s=new Image;s.src=`./sprites/Hand.webp`;let c=document.createElement(`canvas`);c.width=500,c.height=920,c.style.cssText=`pointer-events:none;left:0;top:0;transform-origin:0 0;z-index:4;filter:drop-shadow(5px 9px 10px #02091580)`;let l=c.cloneNode();l.style.filter=`blur(7px)`,c.hidden=l.hidden=!0,n.after(l,c);let u=c.getContext(`2d`),d=l.getContext(`2d`),f=e.room.root.getObjectByProperty(`type`,`AmbientLight`),p=new Y,m=new Y,h,g=``;function _(t,n){h??=e.scene.getObjectByName(`desk-light`),p.copy(f.color).multiplyScalar(f.intensity),h&&p.add(m.copy(h.color).multiplyScalar(h.intensity*.28)),p.add(m.copy(e.alarmLight).multiplyScalar(.45)).multiplyScalar(1-.8*e.outage);let r=p.getStyle();if(!n&&g===r)return;g=r,u.clearRect(0,0,c.width,c.height),u.drawImage(s,t.left,0,c.width,c.height,0,0,c.width,c.height),u.globalCompositeOperation=`source-atop`,u.fillStyle=r,u.globalAlpha=.52,u.fillRect(0,0,c.width,c.height),u.globalAlpha=1;let i=u.createLinearGradient(80,t.y,360,t.wrist);i.addColorStop(0,`#10172900`),i.addColorStop(.55,`#10172922`),i.addColorStop(1,`#10172970`),u.fillStyle=i,u.fillRect(0,0,c.width,c.height),u.globalCompositeOperation=`source-over`,d.clearRect(0,0,c.width,c.height),d.drawImage(c,0,0)}let v=new q,y;return(t,n,i,a,u=0)=>{if(!a||!i||i.pointerId!==a.pointerId||!s.naturalWidth){c.hidden=l.hidden=!0,y=void 0,r(t,n,i);return}let d=o[a.kind];if(_(d,y!==a),y!==a){y=a;let e=d.wrist;c.style.maskImage=`linear-gradient(black ${e}px, transparent ${e+106}px)`,l.style.maskImage=`linear-gradient(transparent ${e+12}px, #0009 ${e+88}px, transparent ${e+158}px)`;for(let e of[c,l])e.hidden=!1,e.getAnimations().forEach(e=>e.cancel()),a.kind===`button`&&e.animate([{translate:`0 -12px`},{translate:`0 0`}],{duration:85,easing:`ease-out`})}a.anchor.localToWorld(v.set(0,0,a.z)).project(e.camera);let f=(1+v.x)*ry/2,p=(1-v.y)*iy/2,m=a.kind===`knob`?10-24*u:0;c.style.transform=l.style.transform=`translate(${f}px, ${p}px) rotate(${m}deg) scale(0.336) translate(${d.left-d.x}px, ${-d.y}px)`,r(t,`hand`)}}function xy(e,t,n,r){let i=new xm,a=new K,o=0,s=``;function c(e){let o=r();if(!n.visible||!o)return!1;let{x:s,y:c}=cy(e.clientX,e.clientY);a.set(2*s/ry-1,1-2*c/iy),i.setFromCamera(a,t);let l=i.intersectObject(n,!1)[0]?.uv;return l&&yy(o,l.x,l.y)}return(t,n,r)=>{o=n!==`arrow`||!r?0:c(r)?Math.min(1,o+t/.48):Math.max(0,o-t/.12);let i=n?n===`hand`?`none`:n===`arrow`?vy[Math.round(o*_y)]:gy[n]:``;s!==i&&(e.style.cursor=s=i)}}var Sy=new X({color:1320992,side:1});function Cy(e,t){let n=e.geometry;n.computeBoundingBox();let r=n.boundingBox.getSize(new q),i=new Z(n,Sy);return i.scale.set(1+2*t/r.x,1+2*t/r.y,1+2*t/r.z),e.add(i),e}var wy=1.6;function Ty(e){return Math.min(.25,Math.max(0,e-6)*.05)}var Ey={lever:`레버`,slider:`슬라이더`,knob:`노브`,buttons:`감각 차단 버튼`,drugs:`투약 버튼`,numpad:`숫자패드`};function e2(e){switch(e.kind){case`lever`:return`lever`;case`slider`:case`slider2`:return`slider`;case`drug`:return`drugs`;case`knob`:return`knob`;case`button`:return`buttons`;default:return`numpad`}}function t2(e=0){return{psi:n2.start.runaway,consciousness:e?n2.start.consciousness:1,hr:n2.start.hr,bpSys:n2.start.bp,ecgPhase:0,ecgNoise:n2.start.ecgNoise,condition:`stable`,alarm:`normal`}}var n2={start:{runaway:.2,consciousness:.8,hr:80,bp:110,ecgNoise:.2},always:{runaway:2,consciousness:.1},hr:{warn:[60,110],severe:[40,140],warnRunaway:[0,5,5,5,5],severeConsciousness:[0,10,10,10,10]},bp:{warn:[90,120],severe:[70,140],warnRunaway:[0,0,5,5,5],severeConsciousness:[0,0,10,10,10]},jitter:{amp:2,period:1}},r2={sedativeSlider:{runaway:-20,consciousness:-4},oxygenSlider:{runaway:6,consciousness:-3},dial:{calmPool:[0,1,2,3,5],stepSeconds:.25,calmEcg:.5,raceIndex:4,raceRate:10,raceCap:125,restRate:0},unmatchedDial:[0,11,0,2,9],senses:{on:{runaway:-1.5,bp:-1},off:{runaway:1,bp:.6}},drugs:{sedative:{runaway:-30,bp:-15},vasopressor:{consciousness:17,bp:18},ecg:.05,neutral:{minRunaway:50,rise:10,peak:99,holdSeconds:.5,fall:10,bpTarget:105,bpRate:5,doneRunaway:-7.5}},numpad:{pendingRunaway:18,codeRunaway:10,digitConsciousness:-6,code:`0625`,fixedAfterCode:50}};function i2(e,t){return e<t.severe[0]||e>=t.severe[1]?`severe`:e<t.warn[0]||e>=t.warn[1]?`warn`:`ok`}var a2={stable:`멀쩡`,distress:`괴로움`,coma:`혼수`},o2=[{left:26,name:`1차 회상`,voiceId:`recall1`,line:f(`speech.recall1`),memoryLine:f(`speech.memory1`)},{left:21,name:`2차 회상`,voiceId:`recall2`,line:f(`speech.recall2`),memoryLine:f(`speech.memory2`)},{left:16,name:`3차 회상`,voiceId:`recall3`,line:f(`speech.recall3`),memoryLine:f(`speech.memory3`)},{left:11,name:`4차 회상`,voiceId:`recall4`,line:f(`speech.recall4`),memoryLine:f(`speech.memory4`)},{left:6,name:`최종 회상`,ramp:5,kick:{psi:10},line:f(`speech.recall5`),memoryLine:f(`speech.memory5`)}],s2=[[{left:25,name:`1차 발작`,ramp:6,kick:{psi:60,hr:20},pose:`pain`,voiceId:`cue1`,line:f(`speech.cue1`)},{left:15,name:`환경 저하`,ramp:6,kick:{psi:-50,bp:-15,consciousness:-4},fx:[`blackout`,`machine`]},{left:7,name:`2차 발작`,ramp:6,kick:{psi:42,hr:25},surge:6,pose:`pain`,voiceId:`cue2`,line:f(`speech.cue2`)}],[{left:26,name:`1차 능력 폭주`,contraction:1.5,jitter:38,pose:`startled`,fx:[`power-medium`,`resonance-up`],voiceId:`cue3`,line:f(`speech.cue3`)},{left:17,name:`2차 능력 폭주`,contraction:2.2,reassign:!0,pose:`startled`,fx:[`power-medium`],voiceId:`cue4`,line:f(`speech.cue4`)},{left:9,name:`임계 능력 폭주`,contraction:3,reassign:!0,ramp:6,kick:{psi:20},pose:`startled`,fx:[`power-strong`,`lift`,`nosebleed`],voiceId:`cue5`,line:f(`speech.cue5`),raceLine:f(`speech.cue6`)}],[{left:20,name:`1차 자극`,ramp:4,perOff:!0,kick:{psi:1},neutral:{hr:15},fx:[`color-flicker`,`tick`],pose:`pain`,voiceId:`cue7`,line:f(`speech.cue7`)},{left:15,name:`2차 자극`,ramp:6,kick:{bp:-10,hr:24},neutral:{bp:-10,hr:10},fx:[`brighten`,`hum`],pose:`pain`,voiceId:`cue8`,line:f(`speech.cue8`)},{left:6,name:`자극 과부하`,ramp:5,kick:{bp:-10,hr:10},neutral:{bp:10},fx:[`darken`,`glitch`,`scrape`],pose:`pain`,distressFx:[`nosebleed`,`scream`,`power-weak`]}],[o2[0],{left:24,name:`맥박 흔들림`,jitter:30},o2[1],o2[2],{left:14.5,name:`맥박 흔들림`,reassign:!0},o2[3],o2[4]],[{left:27,name:`맥박 흔들림`,jitter:35},{left:24,name:`복합 파동 1차`,ramp:3,kick:{psi:20,bp:-10}},{left:20,name:`회상`,prompt:!0},{left:15,name:`복합 파동 2차`,ramp:3,kick:{hr:22,bp:-10}},{left:11,name:`맥박 흔들림`,reassign:!0},{left:7,name:`최후의 폭주`,surge:4,fx:[`lever-blink`]}]],c2=f(`speech.memory6`),l2=[e=>e.loop.readouts.consciousness>=.6,e=>e.loop.panel.knob===r2.dial.raceIndex,e=>e.loop.neutral.used,e=>e.loop.chip.disabled],u2=e=>l2.every((t,n)=>e.memory.routes[n]===`blue`),d2=e=>e.conversation?void 0:s2[e.memory.stage]?.[e.loop.script.cursor];function f2(e,t,n,r=!1){e.loop.panel.senses[4]||(console.info(`[speech]`,t),e.events.emit(`speech`,{text:t,voiceId:n,tone:r?`pain`:`calm`}))}function p2(e,t){let{script:n,panel:r,neutral:i,chip:a,base:o,readouts:s}=e.loop;if(a.disabled){if(t.memoryLine){let t=n.memoryIndex++;f2(e,o2[t].memoryLine,`memory${t+1}`)}return}let c=!!t.neutral&&i.used,l=c?t.neutral:t.kick,u=t.perOff&&!c?r.senses.filter(e=>!e).length:1;if(t.perOff&&!c&&(n.stimulus={elapsed:0,duration:t.ramp??0,value:0}),l){let r=u*(l.psi??0),i=u*(l.hr??0),a=u*(l.bp??0),c=u*(l.consciousness??0);t.ramp&&t.ramp>0?(r||i||a||c)&&n.ramps.push({remaining:t.ramp,psi:r/t.ramp,hr:i/t.ramp,bp:a/t.ramp,consciousness:c/t.ramp}):(o.hr+=i,o.bp+=a,e.neutralizing||(s.psi=Math.min(1,Math.max(0,s.psi+r/100))),s.consciousness=Math.min(1,Math.max(0,s.consciousness+c/100)))}if(t.jitter&&(n.jitter=t.jitter),t.jitter||t.reassign){let i=r2.dial.calmPool.filter(e=>e!==n.calm&&e!==r.knob);n.calm=i[Math.floor(Math.random()*i.length)],(e.memory.stage!==3||r.knob!==r2.dial.raceIndex)&&(n.brokenUntil=30-t.left+1.5,t.reassign&&e.events.emit(`fx`,{key:`resonance-down`}))}if(t.surge&&(n.surge=t.surge),t.memoryLine||t.prompt){let r=+(e.memory.stage===3),i=String(r+Math.floor(Math.random()*(10-r))),o=t.line?{text:t.line,voiceId:t.voiceId}:void 0;a.prompt?a.queue.push({digit:i,reply:o}):(a.prompt=i,n.reply=o);return}let d=c?void 0:t.pose,f=[...t.fx??[],...c?[]:t.distressFx??[]];d&&f.push(d);for(let n of f)console.info(`[fx]`,t.name,n),e.events.emit(`fx`,{key:n});let p=e.memory.stage===1&&r.knob===r2.dial.raceIndex,m=p?t.raceLine:t.line;m&&!c&&f2(e,m,p?`cue6`:t.voiceId,!!d)}function m2(e,t){for(let n=d2(e);n&&t<=n.left;n=d2(e))e.loop.script.cursor++,p2(e,n)}function h2(e){let{loop:t}=e;if(e.memory.stage!==0||e.intro||t.openingElapsed!==void 0||t.ended||t.time<0)return 1/0;let n=s2[0].find(e=>e.voiceId===`cue1`);return n?t.time-(30-n.left):1/0}var g2=G.smoothstep;function _2(e,t){return e<0||e>=.9?0:Math.exp(-6*e)*Math.sin(e*t*2*Math.PI)}function v2(e){if(e.memory.stage!==1||e.loop.ended)return 1/0;let t=30-e.loop.time,n=s2[1].find(e=>e.contraction&&t>e.left);return n?t-n.left:1/0}var y2={dark:0,surprised:!1,dose:1/0,code:1/0,lever:0,lead:1/0,spasm:1/0,final:!1};function b2(e){let t=-1/0,n=-1/0,r=-1/0,i=-1/0,a=1/0,o=-1/0,s=1/0,c=()=>{t=n=r=i=o=-1/0,a=s=1/0};return e.events.on(`loopStart`,c),e.events.on(`stageClear`,c),e.events.on(`fx`,({key:t})=>{t===`blackout`&&(r=e.loop.time),[`blackout`,`pain`,`startled`,`nosebleed`].includes(t)&&(i=e.loop.time)}),e.events.on(`panel`,r=>{r.kind===`drug`&&r.index===0&&(t=e.loop.time),r.kind===`digit`&&e.memory.stage===3&&e.loop.chip.disabled&&n<0&&(n=e.loop.time)}),(c,l)=>{let{time:u,readouts:d,ended:f}=e.loop;if(l||f||e.conversation||u<0)return y2;let p=d.alarm!==`normal`||d.psi>=.7||d.consciousness<=.3;p?(a=Math.min(a,u),u-a>=.2&&(o=u+1)):a=1/0;let m=u-r,h=m<0?0:m<.128?m/.128*.65:m<.256?.65-(m-.128)/.128*.5:m<.4?.15+(m-.256)/.144*.85:m<1.4?1:Math.max(0,(1.6-m)/.2);s=c&&e.memory.stage===4?Math.min(s,u):1/0;let g=u>=n?u-n:1/0;return{dark:h,surprised:(g>=.25&&g<1.15||u<o||u-i>=.2&&u-i<1.5)&&!(g>=1.15&&g<2.3&&!p),dose:u>=t?u-t:1/0,code:g,lever:Math.max(0,u-s),lead:v2(e),spasm:h2(e),final:e.leverBlink}}}var x2={window:{x0:111,x1:1758,y0:0,y1:675},dialogue:{x0:111,x1:1758,y0:675,y1:801},vitals:{x:404,y:535,w:403,h:219,depth:1.7,lamp:{x:590,y:629}},heroine:{x:1170,top:54,bottom:1035},alarm:{x:1564,y:848,scale:1.02},nixie:{x:283,y:849,scale:.89},smallMonitor:{x:591,y:846,w:238,h:186},consciousness:{x:835,y:846,r:89},runaway:{x:1092,y:837,w:330,h:179},checkpoints:{x0:1281,x1:1461,y:849,h:40},numpad:{x:590,y:1121,w:228,h:212},dial:{x:329,y:1121,r:94},slider:{x:925,y:1121,length:308},buttons:{xs:[1184,1254,1324,1394,1464],y:1094,labelY:1043},drugs:{x:1324,y:1186,h:92},lever:{x:1662,y:1066,w:137,h:353},memo:{x:1833,y0:115,y1:1135}},S2=G.smoothstep,C2=G.damp;function w2(e){return e.startsWith(`surge`)||e.startsWith(`shiver`)||e===`smile2`}function T2(){let e=new K,t=0,n=0,r=0,i=1,a=0,o=0,s=0,c=0,l=0,u=0;return{gaze:e,get focus(){return i},get chestOffset(){return u},get lift(){return r},glanceAt(e){o=G.clamp((e-x2.heroine.x)/730,-1,1),a=.58},update(d,f,p,m,h,g,_,v=y2,y=1/0){t+=d;let b=v.lead<=.4||v.spasm>=-.8&&v.spasm<0,x=1-S2(v.dose,.4,2.8),S=S2(v.spasm,-.4,0)*(1-S2(v.spasm,0,.62)),C=Math.max(S,1-S2(v.lead,0,.8)),w=Math.min(1,g/3+.26*C)*_;r=C2(r,w,w>r?5:2.8,d);let T=S2(v.spasm,0,.5)*(1-S2(v.spasm,.5,2.3));!b&&v.dose>.28&&(n+=d*(1+.65*T)*(1-.5*x)*(1.55+.16*Math.sin(t*.74)+r*.8)),u=_*(1+.55*T)*(1-.55*x)*.0022*Math.sin(n),c=C2(c,_*.002*Math.sin(t*1.41)+r*(.043+.004*Math.sin(t*4)),6,d),l=C2(l,_*.0016*Math.sin(t*1.18+.8)+r*(.035+.004*Math.sin(t*3.2)),4,d);let E=S2(h,.25,.65)*S2(y,.76,1.95);if(i=C2(i,E,5,d),p&&m&&s<.22&&s+d>=.22&&this.glanceAt(x2.drugs.x),s=p?s+d:0,!m||!_){e.set(0,0),a=0;return}if(b)return;let D=S2(a,0,.24);a=Math.max(0,a-d);let O=Math.sin(t*2.4)*S2(Math.sin(t*1.63),.55,1)*(.1+.22*r),k=G.lerp(f.x*.84+O,o,D),A=G.lerp(f.y*.75,-1,D);if(y<4.8){let e=S2(y,3.8,4.8);k*=e,A*=e}else if(v.code<2.1||v.lever>0){let e=v.code<2.1,t=e?v.code:v.lever,n=e?x2.numpad:x2.lever,r=1-S2(t,.45,.65);k=r*(n.x-x2.heroine.x)/730,A=-r}else p&&s>=.8&&s<1.25&&x===0?k=A=0:x>0&&(k*=1-.7*x,A=G.lerp(A,-.92,x));let j=(4+6*i)*(1-.5*x)*(v.final&&v.lever?1.6:1);e.x=C2(e.x,G.clamp(k,-1,1)*i*_,j,d),e.y=C2(e.y,(A*i-.6*(1-i))*_,j,d)},deform(e,t,n=!1){let{position:r,uv:i}=e.attributes,a=n?.78125:1,o=n?288/352:1,s=t&&!w2(t),d=t===`standing`||t===`nosebleed`;for(let e=0;e<i.count;e++){let t=(i.getX(e)-.5)/a+.5,f=(i.getY(e)-.5)/o+.5,p=S2(f,.34,.45)*(1-S2(f,.62,.7)),m=(1-S2(t,.09,.32))*p,h=S2(t,.8,.98)*p,g=(m*c+h*l)*(d?1:.52),_=S2(f,.45,.54)*(1-S2(f,.58,.66))*(1-S2(Math.abs(t-.56),.1,.24)),v=s?g+_*u:0;r.setY(e,i.getY(e)-(n?.5:0)+v*o)}r.needsUpdate=!0}}}function E2(e,t){e.events.on(`panel`,e=>{let n=e.kind===`knob`?x2.dial.x:e.kind===`digit`?x2.numpad.x:e.kind===`drug`?x2.drugs.x:e.kind===`lever`?x2.lever.x:e.kind===`button`?x2.buttons.xs[e.index]:x2.slider.x;t.glanceAt(n)})}var e4=new URL(`Shelley_standing-DcS36dRD.webp`,import.meta.url).href;function t4(e=`standing`,t=1){let n=document.createElement(`canvas`);n.width=1088,n.height=1532;let r=n.getContext(`2d`);if(r.translate(-4,-128),e.startsWith(`surge`)||e.startsWith(`shiver`)){let t=[`surge3`,`surge4`,`surge5`].includes(e),n=t?.94:e.startsWith(`surge`)?.99:1;r.canvas.width=t?1536:1312,r.setTransform(n,0,0,n,r.canvas.width/2-548*n,1532-1660*n),r.imageSmoothingQuality=`high`}if(t!==1){let e=r.getTransform();n.width*=t,n.height*=t,r.scale(t,t),r.transform(e.a,0,0,e.d,e.e,e.f)}return r}function n4(e,t,n=e4,r=`standing`){let i=t4(r),a=new tl(i.canvas);return new dp(e.manager).load(n,e=>{i.drawImage(e,0,0),a.needsUpdate=!0,t(a)}),a}var r4=new URL(`Shelley_nosebleed-udqT-tpr.webp`,import.meta.url).href,i4=new URL(`Shelley_bittersmile_1-Bxvr1tJ1.webp`,import.meta.url).href,a4=new URL(`Shelley_smile-DHYE5lhR.webp`,import.meta.url).href;function o4(e){let t=document.createElement(`canvas`);t.width=t.height=64;let n=t.getContext(`2d`),r=n.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,`#000c`),r.addColorStop(1,`#0000`),n.fillStyle=r,n.fillRect(0,0,64,64);let i=new Z(new yd(.95,.44),new X({map:new tl(t),transparent:!0,depthWrite:!1}));return i.rotation.x=-Math.PI/2,i.position.set(e.x,.522,e.z-.24),i}var s4={nosebleed:r4,bitter1:i4,bitter2:new URL(`Shelley_bittersmile_2-D_K8aBc8.webp`,import.meta.url).href,smile:a4,shiver1:new URL(`Shelley_shiver_1-UlKxOMI8.webp`,import.meta.url).href,shiver2:new URL(`Shelley_shiver_2-CDAUPfcE.webp`,import.meta.url).href,smile2:new URL(`Shelley_smile_2-2A-w1OHg.webp`,import.meta.url).href,surge1:new URL(`Shelley_surge_1-BJQnQTtg.webp`,import.meta.url).href,surge2:new URL(`Shelley_surge_2-BaQ1pbyK.webp`,import.meta.url).href,surge3:new URL(`Shelley_surge_3-BAYTbwqC.webp`,import.meta.url).href,surge4:new URL(`Shelley_surge_4-BYVAUX0y.webp`,import.meta.url).href,surge5:new URL(`Shelley_surge_5-B0qCn2wl.webp`,import.meta.url).href},c4=[`idle`,`pain`,`faint`,`sedated`,`stimulated`,`startled`,`calm`];function l4(e){let t=1.1,n=new X({alphaTest:.5}),r=new Z(new yd(1,1,32,40).translate(0,.5,0),n);r.name=`heroine`,r.position.copy(e),r.visible=!1,r.scale.set(t*.75,t,1);let i={},a=new fp;function o(e,t){[].includes(t)&&a.load(`./sprites/`+t,t=>{var n;i[e]=(n=t,n.colorSpace=fn,n.magFilter=n.minFilter=P,n.generateMipmaps=!1,n)},void 0,()=>{})}o(`base`,`heroine.png`);for(let e of c4)o(e,`heroine-${e}.png`);let s={};function c(e,t){n4(a,t=>{t.colorSpace=fn,t.userData.shelleyPortrait=e,s[e]=t},t,e)}if(![].includes(`heroine.png`)){c(`standing`);for(let e of Object.keys(s4))c(e,s4[e])}let l=!1;return{mesh:r,motion:T2(),drugHover:!1,leverHover:!1,shadow:o4(e),get tracking(){return l},setExpression(e,t=0,a=`standing`,o=!1){l=!o&&e!==`faint`&&!w2(a);let c=i[e]??i.idle??i.base??s[a]??s.standing;c&&(n.map||(n.needsUpdate=!0),r.visible=!0,n.map=c,r.scale.x=r.scale.y*c.image.width/c.image.height)},faceCamera(e){r.rotation.y=Math.atan2(e.position.x-r.position.x,e.position.z-r.position.z)}}}var u4={w:3.2,h:2.24,d:3.7,frontZ:2},d4=1.08;function f4(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new tl(r);return i.colorSpace=fn,i.wrapS=M,i.wrapT=M,i.minFilter=te,i.magFilter=L,i.anisotropy=4,i}function p4(e=!1){return f4(128,64,(t,n,r)=>{t.fillStyle=e?`#eae4d0`:`#f1efe4`,t.fillRect(0,0,n,r);for(let i of[r*.3,r*.7]){let r=t.createLinearGradient(0,i-16,0,i+16);r.addColorStop(0,`rgba(255, 253, 244, 0)`),r.addColorStop(.5,e?`rgba(255, 250, 230, 0.55)`:`rgba(255, 254, 246, 0.65)`),r.addColorStop(1,`rgba(255, 253, 244, 0)`),t.fillStyle=r,t.fillRect(4,i-16,n-8,32)}if(e){let e=t.createLinearGradient(0,0,n,0);e.addColorStop(0,`#1d292db0`),e.addColorStop(.18,`#1d292d00`),e.addColorStop(.88,`#1d292d00`),e.addColorStop(1,`#1d292d73`),t.fillStyle=e,t.fillRect(0,0,n,r)}t.strokeStyle=`rgba(136, 132, 118, 0.28)`,t.lineWidth=3,t.strokeRect(1.5,1.5,n-3,r-3)})}var m4=(e,t,n=0)=>new uf({color:e,map:t??null,flatShading:!0,side:n});function h4(e,t,n=0,r=0,i=0,a,o=0){let s=new Z(e,m4(t,a,o));return s.position.set(n,r,i),s}function g4(e,t,n,r,i,a,o,s){return h4(new al(e,t,n),r,i,a,o,s)}function _4(e,t,n,r,i,a,o,s=10,c){return h4(new ol(e,t,n,s),r,i,a,o,c)}function v4(e,t,n,r=.01){let i=e/2-r,a=t/2-r,o=new iu;o.moveTo(-i,-a-r),o.lineTo(i,-a-r),o.lineTo(i+r,-a),o.lineTo(i+r,a),o.lineTo(i,a+r),o.lineTo(-i,a+r),o.lineTo(-i-r,a),o.lineTo(-i-r,-a),o.closePath();let s=new hd(o,{depth:Math.max(.004,n-r*2),bevelEnabled:!0,bevelThickness:r,bevelSize:r*.6,bevelSegments:1});return s.center(),s}function y4(e){let t=new ua;t.name=`lab-wall-camera`,t.position.copy(e),t.rotation.y=Math.PI/2,t.add(g4(.115,.115,.018,`#d5d2c8`,0,0,0),_4(.013,.015,.13,`#bdb9af`,0,-.008,.072,8).rotateX(Math.PI/2),_4(.022,.022,.038,`#aeaaa0`,0,-.014,.14,8));let n=new ua;n.position.set(0,-.015,.16),t.add(n),n.lookAt(.65,1.25,u4.frontZ-.55),n.add(h4(v4(.115,.095,.21,.01),`#b3c9d0`,0,0,.025),g4(.125,.014,.24,`#80959c`,0,.052,.038),Cy(g4(.105,.084,.014,`#43535a`,0,0,.13),.007));let r=_4(.028,.032,.042,`#2d3033`,0,-.004,.148,10);r.rotation.x=Math.PI/2;let i=_4(.022,.022,.008,`#1c2830`,0,-.004,.17,10);i.rotation.x=Math.PI/2;let a=new Z(new al(.012,.012,.01),new X({color:`#e03a3a`}));return a.name=`room-led-cam`,a.position.set(.036,.026,.138),n.add(r,i,a),t}function b4(){let e=new ua;e.name=`lab-vent`,e.add(Cy(g4(.58,.3,.024,`#a5bbc3`,0,0,0),.009),g4(.5,.22,.014,`#253438`,0,0,.01));for(let t=-2;t<=2;t++){let n=g4(.49,.018,.024,`#c9dde1`,0,t*.04,.015);n.rotation.x=.36,e.add(n)}return e}function x4(){let e=new ua;e.name=`ceiling-fluorescent-grid`;let t=p4(!1),n=p4(!0),r=.44;for(let[i,a]of[-u4.w/4,u4.w/4].entries()){let o=new ua;o.position.set(a,u4.h-.004,u4.frontZ-u4.d/2),o.add(g4(1.096,.01,.018,`#55676b`,0,0,-.229),g4(1.096,.01,.018,`#55676b`,0,0,.229),g4(.018,.01,r,`#55676b`,-.539,0,0),g4(.018,.01,r,`#55676b`,.539,0,0));let s=i===1,c=new uf({color:0,emissive:s?`#deeef1`:`#daf4ff`,emissiveMap:s?n:t,emissiveIntensity:s?.56:.82,flatShading:!0}),l=new Z(new yd(1.06,r),c);l.name=`room-panel-${i}`,l.rotation.x=Math.PI/2,l.position.y=-.002,o.add(l);let u=new nm(s?`#c3ded3`:`#cde6f4`,s?2.12:2.55,4.2,1.25);u.name=a<0?`room-fluor-left`:`room-fluor-right`,u.position.y=l.position.y-.174,o.add(u),e.add(o)}return e}function S4(){let e=new ua;e.name=`room`;let{w:t,h:n,d:r,frontZ:i}=u4,a=i-r,o=i-r/2,s=.1,c=g4(t,s,r,`#aebdc1`,0,-.05,o);c.receiveShadow=!0;let l=g4(t,s,r,`#bdcdd1`,0,n+s/2,o),u=g4(t,n,s,`#d1dcdc`,0,n/2,a-s/2);u.receiveShadow=!0;let d=g4(s,n,r,`#778c99`,-t/2-s/2,n/2,o);d.receiveShadow=!0;let f=g4(s,n,r,`#778c99`,t/2+s/2,n/2,o);f.receiveShadow=!0;let p=[c,l,u,d,f];for(let e of p)e.material instanceof uf&&(e.material.defines={...e.material.defines,LAB_SHELL:1},e===l&&(e.material.defines.LAB_CEILING=1));e.add(...p);let m=.012,h=new X({color:2505532}),g=(t,n,r,i,a,o)=>{let s=new Z(new al(t,n,r),h);s.position.set(i,a,o),e.add(s)},_=a+m/2;for(let e of[m/2,n-m/2])g(t,m,m,0,e,_);for(let e of[-(t-m)/2,(t-m)/2]){g(m,n-2*m,m,e,n/2,_);for(let t of[m/2,n-m/2])g(m,m,r-m,e,t,o+m/2)}e.add(x4());let v=b4();v.rotation.y=-Math.PI/2,v.position.set(t/2-.012,n-.47,.46),e.add(v);let y=y4(new q(-t/2+.009,n-.45,.54));e.add(y);let b=new q(.2,.18,-.78),x=l4(b);e.add(x.mesh,x.shadow),e.add(new om(`#55517d`,1.18));let S=new am(`#929bbb`,.58);S.position.set(-3,3,-1),S.target.position.set(.5,0,.5),e.add(S,S.target);let C=new nm(`#ff3d7f`,0,3.1,1.5);C.position.set(b.x,b.y+1.6,b.z+.3),e.add(C);let w=new nm(`#9bb7be`,.65,3.6,1.3);w.name=`room-floor-bounce`,w.position.set(0,.45,-.35),e.add(w);let T=new em(`#c6e1e5`,1.42,3.6,.86,.8,1.2);return T.name=`room-front-fill`,T.position.set(.65,u4.h-.12,.35),T.target.position.set(.65,0,1.4),e.add(T,T.target),{root:e,characterAnchor:b,heroine:x,hotspots:{shelf:v,photo:y},singularityLight:C}}function C4(e,t){let{renderer:n,scene:r,camera:i}=e,a=Math.round(t.width*.75),o=Math.round(t.height*.75),s=new oi(a,o,{type:t.texture.type,samples:t.samples,minFilter:P,magFilter:P});s.depthTexture=new nl(a,o);let c=new va,l=new rm;c.add(new Z(new yd(2,2),new sf({uniforms:{frame:{value:s.texture},zMap:{value:s.depthTexture}},vertexShader:`varying vec2 v; void main(){ v = uv; gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:`
      varying vec2 v;
      uniform sampler2D frame, zMap;
      void main(){
        gl_FragColor = texture2D(frame, v);
        gl_FragDepth = texture2D(zMap, v).x;
      }`,depthFunc:1})));let u=[e.room.heroine.mesh,r.getObjectByName(`player-reflection`)];return()=>{let e=r.background,a=n.shadowMap.autoUpdate,o=n.autoClear,d=i.layers.mask,f=u.map(e=>e?.layers.mask);try{u.forEach(e=>e?.layers.set(2)),n.setRenderTarget(s),n.render(r,i),n.setRenderTarget(t),n.render(c,l),n.autoClear=!1,n.shadowMap.autoUpdate=!1,r.background=null,i.layers.set(2),n.render(r,i)}finally{u.forEach((e,t)=>{e&&(e.layers.mask=f[t])}),i.layers.mask=d,r.background=e,n.shadowMap.autoUpdate=a,n.autoClear=o}}}var w4={standing:`M100 100 Q107 68 143 69 Q174 77 149 125 Q136 145 113 124Z M269 99 Q286 82 333 124 Q340 139 319 163 Q289 187 272 145Z`,nosebleed:`M102 91 Q116 74 166 87 Q164 115 146 130 Q112 146 102 91Z M260 117 Q274 101 332 134 Q325 172 302 173 Q268 169 260 117Z`,bitter1:`M99 99 Q118 84 155 96 L150 122 Q104 119 99 99Z M263 125 Q280 110 329 148 L325 163 Q267 160 263 125Z`,bitter2:`M2 134 Q20 123 46 128 L49 153 Q5 162 2 134Z M158 126 Q178 114 229 141 L226 154 Q167 155 158 126Z`,smile:`M44 159 Q53 135 91 120 L95 146 L50 165Z M194 101 Q206 73 266 102 L263 108 Q237 118 197 113Z`},T4={standing:new URL(`standing-Cv45FX5_.webp`,import.meta.url).href,nosebleed:new URL(`nosebleed-BOpW9VjR.webp`,import.meta.url).href,bitter1:new URL(`bittersmile_1-DDk9AjAe.webp`,import.meta.url).href,bitter2:new URL(`bittersmile_2-C88BfbvA.webp`,import.meta.url).href,smile:new URL(`smile-Cj965Dtv.webp`,import.meta.url).href,smile2:new URL(`smile_2-DkRABXkf.webp`,import.meta.url).href,shiver1:new URL(`shiver_1-BaaHCbPR.webp`,import.meta.url).href,shiver2:new URL(`shiver_2-DLVooWa4.webp`,import.meta.url).href,surge1:new URL(`surge_1-C_HNwedr.webp`,import.meta.url).href,surge2:new URL(`surge_2-tI94RAbm.webp`,import.meta.url).href,surge3:new URL(`surge_3-ADHiYvhD.webp`,import.meta.url).href,surge4:new URL(`surge_4-BNLb3bAz.webp`,import.meta.url).href,surge5:new URL(`surge_5-B0s2jzxm.webp`,import.meta.url).href};function E4(){let e=new dc(new Uint8Array([178,178,178,255]),1,1);e.needsUpdate=!0;let t=new Map,n=new dp,r=!1;for(let e of Object.keys(T4))n.load(T4[e],n=>{if(r)return;let i=t4(e,.5);i.drawImage(n,0,0,1361,1737),t.set(e,new tl(i.canvas))});return{neutral:e,get:n=>t.get(n)??e,dispose(){r=!0,e.dispose();for(let e of t.values())e.dispose();t.clear()}}}function e3(e,t){let n=e.room.heroine.mesh,r=new Map;function i(e){let t=r.get(e);if(t)return t;let n=document.createElement(`canvas`);n.width=256,n.height=352;let i=n.getContext(`2d`);i.filter=`blur(9px)`,i.drawImage(e.image,28,32,200,288),i.filter=`none`,i.globalCompositeOperation=`destination-in`;let a=i.createLinearGradient(0,212,0,321);a.addColorStop(0,`#000`),a.addColorStop(1,`#0000`),i.fillStyle=a,i.fillRect(0,0,256,352);let o=new tl(n);return r.set(e,o),o}let a=u4.frontZ-u4.d,o=new yd(1,1,32,40),s=t.map(t=>{function n(){let t=new Z(o,new X({color:396316,transparent:!0,depthWrite:!1}));return t.visible=!1,t.renderOrder=-1,e.room.root.add(t),t}let r=n(),i=n();return i.rotation.x=-Math.PI/2,{lamp:t,wall:r,floor:i}});return()=>{let t=n.material.map;e.room.heroine.motion.deform(o,t?.userData.shelleyPortrait,!0);let{position:r,scale:c,rotation:l}=n;for(let{lamp:o,wall:u,floor:d}of s){if(u.visible=d.visible=!!t&&n.visible&&o.intensity>0,!t||!u.visible)continue;let s=i(t);u.material.map=d.material.map=s;let f=o.parent.position.x,p=l.z,m=Math.min(1,o.intensity/2.5)*(1-e.introAmount);u.material.opacity=(f<0?.27:.17)*m,d.material.opacity=.43*m,u.position.set(r.x-f*.26-p*.56,r.y+c.y*.32,a+.009),u.scale.set(c.x*1.72,c.y*1.58,1),u.rotation.z=p-f*.08,d.position.set(r.x-f*.29-p*.4,.007,-.22),d.scale.set(c.x*1.64,c.y*2.5,1),d.rotation.z=p+f*.36}}}var t3=[`M0 0 H265 L212 206 L168 239 L147 214 L137 200 L169 167 L189 130 L162 142 L146 137 L130 149 L142 122 L91 111 L82 143 L63 132 L0 171Z`,`M97 176 L139 201 L148 196 L151 211 L127 217 L114 206 L101 227Z`,`M0 177 L92 182 L99 215 L55 244 L34 241 L64 298 L28 274 L12 321 H0Z`,`M158 212 L237 242 L243 319 L204 309 L220 280 L192 253 L211 259Z`,`M316 316 L337 319 L308 404 L273 385Z M179 432 L206 454 L264 455 L255 494 L152 482Z`];function n3(){let e=document.createElement(`canvas`);e.width=356,e.height=640;let t=e.getContext(`2d`);for(let e of t3)t.fill(new Path2D(e));return new tl(e)}function r3(e,t){let{room:n,scene:r}=e,i=n.root.getObjectByName(`room-fluor-left`),a=n.root.getObjectByName(`room-fluor-right`),o=r.getObjectByName(`player-reflection`);if(!(i instanceof nm&&a instanceof nm))return;let s=e3(e,[i,a]),c=[i,a,n.singularityLight],l=c.map(()=>new q),u=c.map(()=>new Y),d=new Y,f=e.gravity,p={lampPos:{value:l},lampColor:{value:u},deskColor:{value:d},roomVisible:{value:1},alarmLight:{value:e.alarmLight},glassEcho:f?.echo??{value:0}},m=E4(),h={value:m.neutral},g=new Map,_={value:new q},v={value:n.heroine.motion.gaze},y={value:1},b={value:null};n.heroine.mesh.material.addEventListener(`dispose`,()=>{m.dispose();for(let e of g.values())e.dispose()});let x={value:0};function S(e,t){let n=t?{value:n3()}:h;t&&e.addEventListener(`dispose`,()=>n.value.dispose()),e.customProgramCacheKey=()=>t?`fisher-light`:`shelley-light`,e.onBeforeCompile=e=>{Object.assign(e.uniforms,p,{shadowPaint:n,portraitActive:x}),t||Object.assign(e.uniforms,{gaze:v,eyeMask:b,eyeFocus:y,poseLight:_}),e.vertexShader=`varying vec3 paintedWorld;
`+e.vertexShader.replace(`#include <project_vertex>`,`#include <project_vertex>
 paintedWorld = (modelMatrix * vec4(transformed, 1.)).xyz;`),e.fragmentShader=`
        ${t?``:`uniform vec3 poseLight; uniform float eyeFocus; uniform vec2 gaze; uniform sampler2D eyeMask;`}
        varying vec3 paintedWorld;
        uniform vec3 lampPos[3], lampColor[3], deskColor;
        uniform float glassEcho, portraitActive, roomVisible;
        uniform sampler2D shadowPaint;
        uniform vec3 alarmLight;
      `+e.fragmentShader.replace(`#include <opaque_fragment>`,`
        #ifdef USE_MAP
          vec2 st = vMapUv;
          ${t?i3:a3}
        #endif
        #include <opaque_fragment>
      `)}}return S(n.heroine.mesh.material,!1),o instanceof Z&&S(o.material,!0),()=>{p.roomVisible.value=1-e.introAmount;let r=n.heroine.mesh.material.map?.userData.shelleyPortrait;h.value=r?m.get(r):m.neutral,r&&!w2(r)&&!g.has(r)&&g.set(r,function(e){let t=document.createElement(`canvas`);return t.width=440,t.height=220,t.getContext(`2d`).fill(new Path2D(w4[e]??``)),new tl(t)}(r)),b.value=r?g.get(r)??null:null,y.value=n.heroine.motion.focus,x.value=r?w2(r)?3:r===`standing`||r===`nosebleed`?1:2:0;let i=n.heroine.motion;_.value.set(x.value===3?0:i.chestOffset,i.lift,e.outage),s(),c.forEach((e,t)=>{e.getWorldPosition(l[t]),u[t].copy(e.color).multiplyScalar(e.intensity)}),d.copy(t.color).multiplyScalar(t.intensity*(1-e.introAmount))}}var i3=`
  float shade = texture2D(shadowPaint, st).a;
  float bounce = 1. - smoothstep(.18, .78, distance(st, vec2(.60, .22)));
  vec3 fill = vec3(.46, .51, .59) + deskColor * (.28 + .94 * bounce);
  // The console bounces light up across the lenses, fading before the fringe.
  // Work in portrait space so the highlight follows all four expressions.
  float lensY = st.y + .042 * (st.x - .4);
  float glasses = smoothstep(.68, .79, lensY) * (1. - smoothstep(.81, .89, lensY));
  float face = smoothstep(.64, .73, st.y) * (1. - smoothstep(.85, .92, st.y));
  fill *= 1. - .23 * roomVisible * (1. - smoothstep(.47, .69, st.y));
  fill += deskColor * (.52 * face + .48 * glasses);
  outgoingLight *= fill * mix(vec3(1.), vec3(.32,.41,.55), shade);
  // A faint glint follows the reflection without changing its opacity.
  float glint = exp(-abs(lensY - .79) * 64.) * glasses;
  outgoingLight += vec3(.009, .032, .055) * glassEcho * glint;
  float head = smoothstep(.59, .75, st.y);
  float ink = 1. - smoothstep(.025, .14, dot(outgoingLight, vec3(.21,.72,.07)));
  // Keep contrast in the glasses and hair without turning the coat opaque.
  diffuseColor.a *= 1. + roomVisible * roomVisible * head * (.57 + .36 * ink + .26 * glasses);
  outgoingLight *= mix(vec3(1.), vec3(.87, 1., 1.09), roomVisible);
`,a3=`
  vec3 incident = vec3(0.);
  for (int i = 0; i < 2; i++) {
    vec3 delta = lampPos[i] - paintedWorld;
    incident += lampColor[i] / (1. + dot(delta, delta));
  }
  vec3 back = lampPos[2] - paintedWorld;
  float upper = smoothstep(.43, .76, st.y + .22 * (st.x - .5));
  vec3 light = vec3(.16, .20, .29) + incident * (.26 + .62 * upper);

  float shade = texture2D(shadowPaint, st).r;
  // Move the light boundary within each painted fold. Sample toward the
  // source for expanding light, and toward the floor as the tubes fail.
  float chest = smoothstep(.39, .54, st.y) * (1. - smoothstep(.57, .71, st.y));
  float flank = smoothstep(.09, .37, abs(st.x - .55));
  float rise = poseLight.x * chest;
  float lift = poseLight.y * flank;
  float dark = poseLight.z;
  float sweep = smoothstep(.94 - .65 * alarmLight.r, 1.14 - .65 * alarmLight.r,
                           st.x + .12 * (st.y - .6)) * alarmLight.r;
  float halo = clamp(length(lampColor[2]), 0., 1.) / (1. + 3. * dot(back, back));
  float wrap = halo * (.24 + .76 * flank);
  float balance = lampColor[1].g - lampColor[0].g;
  vec2 offset = vec2(.002 * balance + .015 * sweep + (st.x - .55) * .04 * wrap,
                     -1.6 * rise - .009 * lift - .019 * dark + .008 * wrap);
  float nearby = texture2D(shadowPaint, st + offset).r;
  float spread = textureLod(shadowPaint, st + offset * .5, 3.).r;
  // Expand highlights into shadow from the lit side, without dragging
  // the opposite edge of a stripe across the drawing.
  float boundary = mix(nearby, max(shade, nearby), max(sweep, wrap));
  float relief = mix(shade, mix(boundary, min(shade, nearby), dark), .68);
  relief = mix(relief, spread, .19);
  float drive = 19. * rise + .055 * lift + .12 * sweep + .12 * wrap
              - dark * (.17 + .18 * (1. - st.y)) + .035 * balance * (st.x - .5);
  // Retain deep occlusion and the brightest painted accents.
  shade = relief + drive * smoothstep(.18, .53, relief) * (1. - smoothstep(.69, .95, relief));
  
  vec2 eyeUV = (st * vec2(1088.,1532.) - vec2(406.,1110.)) / vec2(440.,220.);
  vec2 travel = gaze * (portraitActive > 1.5 ? vec2(4.,1.5) : vec2(8.,3.));
  vec2 dxEye = dFdx(st), dyEye = dFdy(st);
  vec2 maskDx = dFdx(eyeUV), maskDy = dFdy(eyeUV);
  if (portraitActive < 2.5 && any(notEqual(travel, vec2(0.))) && all(lessThan(abs(eyeUV - .5), vec2(.5)))) {
    float opening = textureGrad(eyeMask, eyeUV, maskDx, maskDy).a;
    vec2 src = st - travel / vec2(1088.,1532.);
    float inside = textureGrad(eyeMask, eyeUV - travel / vec2(440.,220.), maskDx, maskDy).a;
    vec3 shifted = textureGrad(map, src, dxEye, dyEye).rgb;
    vec3 sclera = vec3(.42,.62,.65);
    float weight = opening * smoothstep(0., 1.5, length(travel));
    outgoingLight = mix(outgoingLight, mix(sclera, shifted, inside), weight);
  }

  // Read the iris from the shifted original, never from the lighting pass.
  float iris = smoothstep(.15, .32, outgoingLight.b - max(outgoingLight.r, outgoingLight.g));
  if (portraitActive > .5) {
    vec3 tone = mix(vec3(.31, .38, .51), vec3(.65, .71, .83), smoothstep(.26, .45, shade));
    tone = mix(tone, vec3(1.16, 1.20, 1.24), smoothstep(.46, .69, shade));
    tone = mix(tone, vec3(1.86, 1.90, 1.96), smoothstep(.73, .92, shade));
    tone = mix(tone, vec3(1.30, 1.50, 1.85), iris);
    // Pick out the warm skin in the source paint before grading it cool.
    float skin = smoothstep(.02, .14, outgoingLight.r - outgoingLight.b);
    float cheekY = st.y + .17 * (st.x - .57);
    float face = skin * smoothstep(.51, .64, cheekY);
    float catchlight = iris * smoothstep(.18, .54, outgoingLight.g);
    float focus = .47 * face + .24 * iris + .63 * catchlight * eyeFocus;
    float cloth = 1. - smoothstep(.51, .73, st.y);
    light *= tone * (.70 + .34 * smoothstep(.2, .82, st.y));
    light *= 1. + roomVisible * (focus - .16 * cloth);
  }
  light += lampColor[2] * (.16 + .30 * wrap + .14 * shade) / (1. + 5. * dot(back, back));
  // Measure the actual silhouette in screen pixels, independent of texture size.
  vec2 dx = dFdx(st) * 2.3, dy = dFdy(st) * 2.3;
  float rim = 1. - min(min(texture2D(map, st + dx).a, texture2D(map, st - dx).a),
                       min(texture2D(map, st + dy).a, texture2D(map, st - dy).a));
  float sideLight = (.42 * smoothstep(.28, .82, st.x) + .83 * sweep) * (.18 + .94 * shade);
  light += alarmLight * sideLight * .95;
  // Preserve subpixel ink coverage after mip filtering, before the room tints the art.
  float paper = max(max(outgoingLight.r, outgoingLight.g), outgoingLight.b);
  float ink = 1. - smoothstep(.10, .72, paper);
  vec2 sx = dx * .65, sy = dy * .65;
  float contour = 1. - min(min(texture2D(map, st + sx).a, texture2D(map, st - sx).a),
                           min(texture2D(map, st + sy).a, texture2D(map, st - sy).a));
  outgoingLight *= light;
  // Compress painted whites.
  float luma = dot(outgoingLight, vec3(.2126, .7152, .0722));
  outgoingLight /= 1.16 + .94 * max(luma - .24, 0.);
  outgoingLight += rim * (alarmLight * sideLight * .46 + incident * (.06 + .16 * upper) + lampColor[2] * .14);
  // Grade only the portrait, before restoring the painted ink.
  float grey = dot(outgoingLight, vec3(.2126, .7152, .0722));
  outgoingLight = .84 * mix(outgoingLight, vec3(grey), .16);
  // Rim light belongs just inside the silhouette. Keep the original dark outer stroke.
  float stroke = max(contour, ink * (1. - iris)) * min(1., portraitActive);
  outgoingLight = mix(outgoingLight, vec3(.005, .010, .016), stroke);
`,o3=`#include <lights_fragment_begin>`,s3=`#include <lights_fragment_end>`,c3=`
  vec3 irradianceCel = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
  #ifdef LAB_CEILING
    // Recessed fixtures cast very little light back onto their own ceiling.
    vec3 direct = reflectedLight.directDiffuse;
    irradianceCel = reflectedLight.indirectDiffuse + .07 * direct / (.22 + direct);
  #endif
  const vec3 weightsCel = vec3(.2126, .7152, .0722);
  float valueCel = dot(irradianceCel, weightsCel);
  // The desk sits outside the fluorescent lights. Expose its lower range
  // separately so the keys and lever do not all land in deep shadow.
  #ifdef PHONG
    const vec3 cutsCel = vec3(.075, .17, .52);
    const vec4 stepsCel = vec4(.07, .105, .19, .32);
  #else
    // Dim laboratory planes, leaving a midtone behind the glass reflection.
    const vec3 cutsCel = vec3(.098, .275, .62);
    const vec4 stepsCel = vec4(.017, .062, .125, .26);
  #endif
  // Narrow penumbras keep moving light boundaries stable during camera sway.
  #ifdef PHONG
    float edgeCel = clamp(fwidth(valueCel), .014, .035);
  #else
    float edgeCel = clamp(fwidth(valueCel), .024, .035);
  #endif
  vec3 bandsCel = smoothstep(cutsCel - edgeCel,
                             cutsCel + edgeCel, vec3(valueCel));
  float levelCel = dot(vec4(1., bandsCel), stepsCel);
  vec3 hueCel = irradianceCel / max(valueCel, .001);
  #ifdef LAB_SHELL
    vec3 lightCel = mix(vec3(.72, .82, 1.05), hueCel, .66);
    lightCel *= mix(vec3(.64, .76, 1.12), vec3(1.), smoothstep(.04, .42, valueCel));
  #elif defined(CONSOLE_PAINT)
    // Separate turned edges from the broad flat caps with a fixed ink palette.
    vec3 nDesk = normal * mat3(viewMatrix);
    float keyDesk = dot(nDesk, vec3(-.48, .78, .39));
    float faceDesk = smoothstep(.10, .16, keyDesk);
    float glintDesk = smoothstep(.94, .97, keyDesk);
    vec3 lightCel = mix(vec3(.49, .57, .75), vec3(1.01, 1.05, 1.12), faceDesk);
    lightCel *= mix(vec3(1.), hueCel, .35);
    lightCel += glintDesk * vec3(.37, .39, .42);
  #elif defined(PHONG)
    // Neutral desk light, retaining coloured reflections from the alarm.
    vec3 lightCel = mix(vec3(1.), hueCel, .55);
  #else
    vec3 tintCel = mix(vec3(.65, .78, 1.12), vec3(.88, 1., 1.08), bandsCel.y);
    vec3 lightCel = mix(tintCel, hueCel, .78);
    lightCel *= mix(vec3(.64, .76, 1.12), vec3(1.), bandsCel.y);
  #endif
  #ifdef LAB_SHELL
    // Continuous diffuse falloff keeps the moving fluorescent pools from
    // drawing circular contours across the room surfaces.
    float gainCel = .76 * valueCel;
    #ifndef LAB_CEILING
      // Broad spill along the right bank of fluorescents. Anchor it to the room
      // so the patch stays put as the camera moves and the portrait sways.
      vec3 labPos = cameraPosition - vViewPosition * mat3(viewMatrix);
      float bank = smoothstep(-.6, 1.25, labPos.x);
      float wash = bank * (1. - smoothstep(.35, 1.92, labPos.z));
      float heightMix = smoothstep(.02, 1.55, labPos.y);
      vec3 bounce = vec3(.40, .48, .76) * (.54 + .46 * heightMix);
      lightCel += wash * bounce;
      // A cool lower plane and a sloped break across the wall echo the portrait's
      // two shadow tones. Keep the actual lamp falloff continuous.
      float plane = smoothstep(.58, .74, labPos.y + .19 * labPos.x - .08 * labPos.z);
      lightCel *= mix(vec3(.73, .79, .94), vec3(1.03, 1., 1.02), plane);
    #endif
  #elif defined(CONSOLE_PAINT)
    float gainCel = (.085 + .086 * smoothstep(.082, .096, valueCel)
                      + .17 * smoothstep(.21, .23, valueCel)
                      + .23 * bandsCel.z) * smoothstep(0., .035, valueCel);
  #else
    float gainCel = mix(levelCel, valueCel, .08) * smoothstep(0., .035, valueCel);
  #endif
  if (artMode > 1.5) {
    #ifdef CONSOLE_PAINT
      // Fixed shadow, paint and light tones with a narrow reflected strip.
      float planeLight = smoothstep(.24, .29, keyDesk);
      float highlight = smoothstep(.85, .89, keyDesk);
      lightCel = mix(vec3(.39,.49,.73), vec3(.96,1.04,1.16), planeLight);
      lightCel *= mix(vec3(1.), hueCel, .24);
      gainCel = (.105 + .15 * smoothstep(.10,.12,valueCel) + .23 * highlight)
                * smoothstep(0.,.035,valueCel);
      float bevel = smoothstep(.71,.74,keyDesk) * (1. - smoothstep(.78,.81,keyDesk));
      totalEmissiveRadiance += vec3(.12,.16,.22) * bevel * smoothstep(.04,.12,valueCel);
    #elif defined(LAB_SHELL)
      gainCel = mix(gainCel, .033 + .055 * smoothstep(.085,.099,valueCel)
                + .12 * smoothstep(.22,.24,valueCel), .68);
    #else
      gainCel = .04 + .13 * smoothstep(.10,.12,valueCel) + .26 * smoothstep(.34,.37,valueCel);
    #endif
  }
  reflectedLight.directDiffuse = diffuseColor.rgb * lightCel * gainCel;
  reflectedLight.indirectDiffuse = vec3(0.);
  #ifdef CONSOLE_PAINT
    reflectedLight.directSpecular = vec3(0.);
    totalEmissiveRadiance *= mix(vec3(.57,.65,.82), vec3(1.), faceDesk);
  #elif defined(PHONG)
    vec3 shineCel = reflectedLight.directSpecular;
    float peakCel = max(max(shineCel.r, shineCel.g), shineCel.b);
    reflectedLight.directSpecular = shineCel / max(peakCel, .001)
      * (.066 * smoothstep(.035, .055, peakCel) + .18 * smoothstep(.19, .24, peakCel));
  #endif
`;function l3(e,t={value:0}){let n=new Set;e.traverse(e=>{if(e instanceof Z)for(let r of Array.isArray(e.material)?e.material:[e.material])!(r instanceof uf||r instanceof lf)||r.transparent||n.has(r)||(n.add(r),r.onBeforeCompile=e=>{e.uniforms.artMode=t,e.fragmentShader=`uniform float artMode;
`+e.fragmentShader.replace(o3,`material.diffuseColor = vec3(1.0);
`+o3).replace(s3,s3+c3)})})}var u3=[`bgm`,`sfx`,`voice`],d3=.6,f3=1.6,p3=`twin-singularity.settings`;function m3(e){return Number.isFinite(e)?Math.max(0,Math.min(100,Math.round(e))):80}function h3(e){return Number.isFinite(e)?Math.round(Math.max(d3,Math.min(f3,e))*100)/100:1}function g3(e){try{if(typeof localStorage>`u`)return;localStorage.setItem(p3,JSON.stringify(e))}catch{}}var _3=function(){let e={bgm:80,sfx:80,voice:80,parallax:100,gamma:1,crt:!0};try{if(typeof localStorage>`u`)return e;let t=localStorage.getItem(p3);if(!t)return e;let n=JSON.parse(t);if(!n||typeof n!=`object`)return e;for(let t of u3)typeof n[t]==`number`&&(e[t]=m3(n[t]));typeof n.parallax==`number`&&(e.parallax=E3(n.parallax)),typeof n.crt==`boolean`&&(e.crt=n.crt),typeof n.gamma==`number`&&(e.gamma=h3(n.gamma))}catch{}return e}(),v3=T.get(`fx`),y3=v3===null?_3.crt:v3.includes(`crt`);function b3(){return y3}function x3(e,t=!0){y3=e,t&&(_3.crt=e,g3(_3)),document.documentElement.classList.toggle(`crt-off`,!y3)}var S3=new Set;function C3(){return _3.gamma}function w3(e){let t=h3(e);_3.gamma=t,g3(_3);for(let e of S3)e(t);return t}function T3(){return w3(1)}function E3(e){return Number.isFinite(e)?Math.max(0,Math.min(100,Math.round(e))):100}function e6(){return _3.parallax}var t6=T.get(`fx`)??`cel,smooth`,n6=[``,`crt`,`toon`,`crt,toon`],r6=e=>({crt:!!e?.includes(`crt`),toon:!!e?.includes(`toon`)}),i6=t6.includes(`smooth`),a6=1;function o6(e){let{renderer:t,camera:n,scene:r}=e,i=e.gravity,a=t6.split(`,`).includes(`cel`),o=T.get(`look`),s={value:o===`A`?0:o===`B`?1:2};a&&l3(r,s),t.shadowMap.enabled=!0,t.shadowMap.type=0;let c=.68,l=new em(0xffffff,c,1.48,.68,.74);l.name=`desk-light`,l.position.set(-.13,1.6,n.position.z-.23),l.target.position.set(-.055,.86,n.position.z-.76),l.castShadow=!0,l.shadow.mapSize.set(1024,1024),l.shadow.camera.near=.15,l.shadow.bias=-4e-4,r.add(l,l.target);let u=r3(e,l);r.traverse(e=>{e instanceof pp&&e.layers.enable(a6)});let d=1280,f=Math.round(d*iy/ry),p=new oi(d,f,{minFilter:L,magFilter:L,type:le,samples:4});p.depthTexture=new nl(d,f);let m=T.get(`raster`)===`75`?C4(e,p):null,h={value:0},g={value:!1},_=new va;_.add(new Z(new yd(2,2),new sf({uniforms:{opacity:h,collapse:g,center:{value:i?.shoulders??new K(.5,.5)},aspect:{value:n.aspect}},vertexShader:`varying vec2 vUv;
          void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`,fragmentShader:`
          varying vec2 vUv;
          uniform float opacity, aspect;
          uniform vec2 center;
          uniform bool collapse;
          void main(){
            float fade = opacity;
            if (collapse) {
              // Let the last light close on Shelley. The instrument is drawn afterwards.
              float radius = length((vUv - center) * vec2(aspect, 1.));
              float delay = .62 * (1. - smoothstep(0., 1.05, radius));
              fade = smoothstep(delay, delay + .38, opacity);
            }
            gl_FragColor = vec4(0., 0., 0., 1. - pow(1. - fade, 2.2));
          }`,transparent:!0,depthTest:!1,depthWrite:!1})));let v=new va,y={value:0},b={value:0},x=window.matchMedia(`(prefers-reduced-motion: reduce)`),S={value:0},C={value:new q},E={value:0},D={value:0},O={value:-1},k={value:0},A={value:C3()},j=r6(t6),M={value:Number(b3())},N={value:6},P={value:+!!j.toon};w&&window.addEventListener(`keydown`,e=>{if(e.key!==`F8`)return;e.preventDefault();let t=n6.findIndex(e=>r6(e).crt===b3()&&r6(e).toon===!!P.value),n=r6(n6[(t+1)%n6.length]);x3(n.crt,!1),P.value=+!!n.toon,console.info(`[fx]`,n6[(t+1)%n6.length]||`default`)}),v.add(new Z(new yd(2,2),new sf({defines:a?{CLEAN_CEL:1}:{},uniforms:{frame:{value:p.texture},depth:{value:p.depthTexture},res:{value:new K(d,f)},near:{value:n.near},far:{value:n.far},intro:y,focus:C,clock:E,artMode:s,memoFocus:b,memoStreak:S,crt:M,scanPitch:N,toon:P,blackout:k,pull:O,leverWarp:D,dimAmount:h,gamma:A},vertexShader:`varying vec2 screenUv;
      void main(){ screenUv = uv; gl_Position = vec4(position.xy,0.,1.); }`,fragmentShader:`#include <packing>
      varying vec2 screenUv;
      uniform sampler2D frame;
      uniform sampler2D depth;
      uniform vec2 res;
      uniform vec3 focus;
      uniform float intro, artMode, memoFocus, memoStreak;
      uniform float near, far, clock, crt, scanPitch, toon, blackout, pull, gamma, leverWarp, dimAmount;
      float viewZ(vec2 uv){ return -perspectiveDepthToViewZ(texture2D(depth, uv).x, near, far); }
      void main(){
        vec2 vUv = screenUv;
        if (crt > .5) {
          vec2 p = screenUv * 2. - 1.;
          vUv -= .0025 * p * (2. - dot(p, p));
        }
        if (pull >= 0.) {
          // The ring precedes the room. Keep the desk readable through the rewind,
          // then draw both images down to one pixel-scale point.
          vec2 aspect = res / res.y;
          vec2 delta = (vUv - .5) * aspect;
          float r = max(length(delta), .0001);
          float stretch = smoothstep(.66, .875, pull);
          float crush = smoothstep(.875, .986, pull);
          float size = max(.002, 1. - crush);
          float grow = smoothstep(.14, .87, pull);
          float radius = (.026 + .11 * grow + .095 * stretch) * size;
          float lens = .043 + .155 * grow + .46 * stretch;
          float distanceUV = r / size;
          float ray = distanceUV - lens * lens / distanceUV;
          // A slight uneven tide on involuntary returns only.
          float tide = sin(29. * pull + 7. * delta.y) * sin(11. * delta.x - pull * 14.);
          ray *= 1. + .085 * tide * grow * (1. - leverWarp);
          if (ray < 0.) ray = .49 * tanh(ray / .49);
          vec2 uv = delta / r * ray / aspect;
          float bounds = 1. - smoothstep(.46, .5, max(abs(uv.x), abs(uv.y)));
          vec3 room = texture2D(frame, .5 + uv).rgb * bounds;
          float edge = abs(r - radius) / max(.001, radius * .012);
          float glow = .93 * exp(-edge * 1.6) + .115 * exp(-edge * .14);
          float horizon = smoothstep(radius * .97, radius, r);
          float reveal = smoothstep(.16, .41, pull);
          vec3 bent = room * horizon * vec3(.77, .85, .91) * reveal;
          float point = crush * exp(-r * 370.);
          gl_FragColor = vec4(bent + vec3(1., .62, .25) * (glow + point), 1.);
          #include <colorspace_fragment>
          gl_FragColor.rgb *= smoothstep(0., .13, pull) * (1. - smoothstep(.978, 1., pull));
          return;
        }
        if (blackout > .5) {
          gl_FragColor = vec4(0., 0., 0., 1.);
          return;
        }
        if (leverWarp > .5 && dimAmount > 0.) {
          vec2 center = focus.xy * .5 + .5;
          vec2 offset = vUv - center;
          float r = length(offset * res / res.y);
          float bend = dimAmount * .24 / (.12 + r);
          vec2 uv = center + offset * (1. + bend);
          vec2 mask = smoothstep(vec2(.46), vec2(.5), abs(uv - .5));
          gl_FragColor = vec4(texture2D(frame, uv).rgb * (1. - max(mask.x, mask.y)), 1.);
          #include <colorspace_fragment>
          return;
        }
        int bayer[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
        ivec2 p = ivec2(gl_FragCoord.xy) % 4;
        float d = float(bayer[p.y*4+p.x])/16.;
        float grain = fract(52.982 * fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))+clock));
        vec2 px = 1. / res;
        vec3 c;
        if (crt > .5) {
          // Beam spread: soft horizontal bleed, red/blue landing a little apart.
          c = texture2D(frame, vUv).rgb * .5
            + texture2D(frame, vUv + vec2(px.x * .8, 0.)).rgb * .25
            + texture2D(frame, vUv - vec2(px.x * .8, 0.)).rgb * .25;
          c.r = mix(c.r, texture2D(frame, vUv + vec2(px.x * .7, 0.)).r, .45);
          c.b = mix(c.b, texture2D(frame, vUv - vec2(px.x * .7, 0.)).b, .45);
        } else {
          c = texture2D(frame, (floor(vUv * res) + .5) * px).rgb; // crisp nearest upscale
        }
        if (toon > .5) {
          // Cel bands on luminance (in sqrt space so the dark room still gets several steps).
          float l = max(dot(c, vec3(.299, .587, .114)), 1e-4);
          float q = floor(sqrt(l) * 6. + .5) / 6.;
          c *= min(q * q / l, 4.);
          // Outlines where depth jumps (relative to distance).
          float z = viewZ(vUv);
          float e = abs(viewZ(vUv + vec2(px.x, 0.)) - viewZ(vUv - vec2(px.x, 0.)))
                  + abs(viewZ(vUv + vec2(0., px.y)) - viewZ(vUv - vec2(0., px.y)));
          c *= 1. - .85 * smoothstep(.035, .09, e / z);
        }
        #ifdef CLEAN_CEL
          // Depth follows camera sway. Keep the glass and portrait between
          // the neutral instrument plane and the colder fluorescent backdrop.
          float distanceZ = viewZ(vUv);
          float desk = 1. - smoothstep(1.28, 1.78, distanceZ);
          float lab = smoothstep(2.25, 3.4, distanceZ);
          // Trace geometry independently of printed legends and lamps.
          if (artMode > .5 && toon < .5) {
            // Compare opposite depth slopes to find changes in surface normal.
            // A constant incline cancels, so flat printed markings stay legible.
            vec2 dx = vec2(px.x, 0.), dy = vec2(0., px.y);
            vec2 center = (floor(vUv * res) + .5) * px;
            vec4 z = vec4(viewZ(center-dx), viewZ(center+dx), viewZ(center-dy), viewZ(center+dy));
            float mid = viewZ(center);
            vec2 bend = abs(z.xz + z.yw - 2. * mid) / mid;
            float crease = smoothstep(.00065, .0025, max(bend.x, bend.y));
            float front = min(min(z.x,z.y),min(z.z,z.w));
            // Extend silhouettes on the recessed side only. Opposing samples
            // cancel the perspective slope of the wall and the console deck.
            vec4 outer = vec4(viewZ(center-2.*dx), viewZ(center+2.*dx),
                              viewZ(center-2.*dy), viewZ(center+2.*dy));
            vec2 drop = (2. * mid - outer.xz - outer.yw) / mid;
            float rim = smoothstep(.0025, .011, max(drop.x, drop.y));
            float ink = max(rim * .64, crease * .94);
            float bright = smoothstep(.14, .35, max(c.r, max(c.g,c.b)));
            ink *= 1. - .82 * bright;
            // Leave the portrait planes and the wall behind their silhouettes alone.
            float outerFront = min(min(outer.x, outer.y), min(outer.z, outer.w));
            float roomInk = lab * smoothstep(2.4, 2.8, min(front, outerFront));
            float strength = max(desk, roomInk * .72);
            c = mix(c, min(c, vec3(.001, .002, .006)), ink * strength);
          } else if (desk > .5 && toon < .5) {
            vec2 stepInk = px * 1.35;
            float front = min(min(viewZ(vUv + vec2(stepInk.x, 0.)), viewZ(vUv - vec2(stepInk.x, 0.))),
                              min(viewZ(vUv + vec2(0., stepInk.y)), viewZ(vUv - vec2(0., stepInk.y))));
            float ink = smoothstep(.009, .023, (distanceZ - front) / distanceZ);
            c = mix(c, min(c, vec3(.005, .009, .014)), ink * desk * .94);
          }
          float luma = dot(c, vec3(.2126, .7152, .0722));
          float lit = smoothstep(.035, .43, luma);
          // Desaturate metal and keycaps, sparing saturated signal colours.
          float peak = max(c.r, max(c.g, c.b));
          float chroma = peak - min(c.r, min(c.g, c.b));
          float signalMask = smoothstep(.50, .86, chroma / max(peak, .035));
          c = mix(c, vec3(luma), .26 * lab + .26 * desk * (1. - signalMask));
          c *= mix(vec3(1.), vec3(.79, .97, .99), lab);
          float shadowTint = (1. - desk) * (1. - smoothstep(.006, .10, luma));
          c *= mix(vec3(1.), vec3(.82, .93, 1.04), shadowTint);
          vec2 radius = (vUv - vec2(.5,.54)) * vec2(1.18, .92);
          float edge = smoothstep(.04, .57, dot(radius, radius));
          c *= (1. - .54 * edge) * mix(.84, .97, lit);
        #else
          c *= 1. - .76 * dot(vUv-.5,vUv-.5);
        #endif
        // Dim self-lit displays and labels too, keeping the pool of light on the lever.
        if (dimAmount > 0. && dimAmount < 1.) {
          float edge = length((vUv - .5) * vec2(1.3, 1.));
          float loss = smoothstep(.06, .48, dimAmount + .48 * edge - .31);
          c = mix(c, vec3(dot(c, vec3(.299, .587, .114))), loss * (1. - smoothstep(.58, .96, dimAmount)));
        }
        if (intro > 0.) {
          vec2 delta = (vUv - (focus.xy * .5 + .5)) * res / res.y;
          float shade = smoothstep(.08, .17, length(delta * vec2(1.25, .78)));
          // Leave the glass reflection lit above the darkened desk.
          float glass = smoothstep(1.3, 1.65, viewZ(vUv));
          c *= mix(1., mix(.52, .90, glass), intro * shade);
        }
        if (memoFocus > 0.) {
          // Pull a short radial trail toward the paper, then leave the gauges readable.
          vec2 ray = vUv - vec2(.78, .55);
          if (memoStreak > 0.) {
            vec2 stepUV = ray * .011 * memoStreak;
            vec3 trail = vec3(0.);
            for (int i = 1; i <= 5; i++) trail += texture2D(frame, vUv - float(i) * stepUV).rgb;
            c = mix(c, trail * .2, .52 * memoStreak);
          }
          float shade = smoothstep(.1, .91, length(ray * vec2(1.15, 1.)));
          float grey = dot(c, vec3(.2126, .7152, .0722));
          vec3 cool = mix(c, grey * vec3(.68, .91, 1.14), .48);
          c = mix(c, cool * (.71 - .31 * shade), memoFocus);
        }
        gl_FragColor = vec4(c,1.);
        #include <colorspace_fragment>
        #ifdef CLEAN_CEL
          // Keep the same black point. Leave paper-like grain only in shadow.
          vec3 paint = max(vec3(0.), gl_FragColor.rgb - .023);
          float shadow = 1. - smoothstep(.08, .45, dot(paint, vec3(.299, .587, .114)));
          vec3 dots = floor(paint * 31. + d) / 31.;
          gl_FragColor.rgb = mix(paint, dots, .36 * shadow);
        #else
          gl_FragColor.rgb = floor(max(vec3(0.),gl_FragColor.rgb-.023+(grain-.5)*.049)*19.+d)/19.;
        #endif
        if (gamma != 1.) gl_FragColor.rgb = pow(gl_FragColor.rgb, vec3(1. / gamma));
        if (crt > .5) {
          float scan = cos(vUv.y * ${iy}.0 * 6.2831853 / scanPitch);
          // Short, irregular bands of interference, independent of frame rate.
          float tick = floor(clock * 12.);
          float seed = fract(sin(tick * 17.13) * 4375.23);
          float band = step(.966, seed) * (1. - smoothstep(0., .005, abs(vUv.y - fract(seed * 39.))));
          float snow = fract(52.982 * fract(dot(floor(gl_FragCoord.xy / 2.), vec2(.06711,.00584)) + tick * .37));
          gl_FragColor.rgb *= .985 + .04 * scan;
          gl_FragColor.rgb += (snow - .5) * .028 + band * snow * .085;
        }
      }`})));let F=new rm;return function(a){let{dim:o,isolate:s}=e.deathFade;if(e.deathFade.frozen){t.setRenderTarget(null),t.render(v,F);return}D.value=Number(e.deathFade.lever),O.value=e.deathFade.pull;let w=O.value>=0?0:G.clamp(o,0,1);if(y.value=e.introAmount,b.value=G.smoothstep(e.memoFocus,0,1),S.value=x.matches?0:4*b.value*(1-b.value),l.color.setRGB(1,1,1).lerp(e.room.singularityLight.color,e.deskSpill),l.intensity=c*(1-.28*y.value+1.25*e.deskSpill),h.value=w,(y.value||D.value)&&(n.updateMatrixWorld(),C.value.copy(e.leverFocus).project(n)),E.value=a,k.value=+(w>=1&&!s),A.value=C3(),M.value=Number(b3()),N.value=Math.max(6,3.5/ay),k.value>.5)t.setRenderTarget(null),t.render(v,F);else{if(i?.draw(a,d,f),u?.(),t.setRenderTarget(p),w>0){if(s&&s.traverse(e=>e.layers.set(a6)),t.autoClear=!0,n.layers.set(0),m?m():t.render(r,n),t.autoClear=!1,g.value=!!s,t.render(_,F),s){n.layers.set(a6);let e=t.shadowMap.autoUpdate,i=r.background;t.shadowMap.autoUpdate=!1,r.background=null,t.render(r,n),r.background=i,t.shadowMap.autoUpdate=e,n.layers.set(0),s.traverse(e=>e.layers.set(0))}t.autoClear=!0}else m?m():t.render(r,n);t.setRenderTarget(null),t.render(v,F)}}}var s6=!0;function c6(e){s6=e}var l6=(e,t,n)=>{let r=G.damp(e,t,6,n);return Math.abs(r-t)<1e-5?t:r};function u6(e,t,n=()=>0){let r=e.position.clone();e.rotation.reorder(`YXZ`);let i=e.rotation.clone(),a={x:0,y:0},o=0,s=0;return window.addEventListener(`pointermove`,e=>{if(C(e))return;let t=cy(e.clientX,e.clientY);o=G.clamp(2*t.x/ry-1,-1,1),s=G.clamp(2*t.y/iy-1,-1,1)}),(c,l)=>{if(!s6)return;let u=(1-n())*e6()/100,d=i.y-G.degToRad(6.5*o*u),f=i.x-G.degToRad(3.2*s*u);e.rotation.y=l6(e.rotation.y,d,c),e.rotation.x=l6(e.rotation.x,f,c),e.position.copy(r),e.position.x=l6(a.x,.037*o*u,c),e.position.y+=l6(a.y,-.015*s*u,c),a.x=e.position.x,a.y=e.position.y-r.y,t?.set(a.x/.037,a.y/.015)}}var d6={y:1.51,z:u4.frontZ+2.01,pitch:-.282,fov:49},f6=class{renderer;scene=new va;camera;room;gravity;introAmount=0;memoFocus=0;worldTime;outage=0;deskSpill=0;look=new K;alarmLight=new Y(0);leverFocus=new q;instruments={};deathFade={dim:0,frozen:!1,lever:!1,rewind:0,breath:0,isolate:null,pull:-1};callbacks=[];last=0;titleRender;constructor(e,t,n){this.renderer=new ny({canvas:e,antialias:!1}),this.renderer.setPixelRatio(1),this.renderer.setSize(t,n,!1),this.scene.background=new Y(`#0d0f1a`),this.room=S4(),this.scene.add(this.room.root),this.camera=new Tp(d6.fov,t/n,.1,50),this.camera.position.set(0,d6.y,d6.z),this.camera.rotation.x=d6.pitch,this.onFrame(u6(this.camera,this.look,()=>this.memoFocus))}onFrame(e){this.callbacks.push(e)}start(){let e=o6(this);this.renderer.setAnimationLoop(t=>{let n=this.last?Math.min((t-this.last)/1e3,.1):0;this.last=t;for(let e of this.callbacks)e(n,t/1e3);if(this.titleRender)return this.titleRender(n);this.room.heroine.faceCamera(this.camera);let r=this.camera.position.y;this.camera.position.y+=this.deathFade.breath,e(this.worldTime??t/1e3),this.camera.position.y=r})}};function p6(e,t){let n=new xm,r=new ws;return function(i,a=23){let{x:o,y:s}=cy(i.clientX,i.clientY);return n.setFromCamera(new K(2*o/ry-1,1-2*s/iy),e.camera),r.copy(n.ray).applyMatrix4(t.matrixWorld.clone().invert()),r.intersectPlane(new _s(new q(0,0,1),-a),new q)}}var m6=[];function h6(e,t,n,r){m6.push({name:e,group:n,object:t,onFocus:r})}function g6(e,t,n){let r=e.createBiquadFilter();r.type=`highpass`,r.frequency.value=n?210:140,r.Q.value=-3;let i=e.createBiquadFilter();i.type=`peaking`,i.frequency.value=1550,i.Q.value=.95,i.gain.value=n?2.4:1.2;let a=e.createWaveShaper(),o=n?3:1.85,s=new Float32Array(4097);for(let e=0;e<s.length;e++){let t=2*e/(s.length-1)-1;s[e]=(n?1.18:1.06)*(.35*t+.65*Math.tanh(o*t)/o)}a.curve=s,a.oversample=`2x`;let c=e.createBiquadFilter();return c.type=`lowpass`,c.frequency.value=n?3650:5600,c.Q.value=-3,r.connect(i),i.connect(a),a.connect(c),c.connect(t),r}var _6={bgm:_3.bgm,sfx:_3.sfx,voice:_3.voice},v6=new Set,y6=null;function b6(e,t,n){let r=e.createStereoPanner();return r.pan.value=n?.35:-.35,r.connect(t),{intercom:g6(e,r,n),dry:r}}var x6=null,S6=null,C6=null,w6=!1;function T6(){if(!x6||!C6)return;let e=w6&&_6.voice>0,t=x6.currentTime;for(let n of[`bgm`,`sfx`]){let r=C6[n].gain;r.cancelScheduledValues(t);let i=n===`bgm`?.63:.53;r.setTargetAtTime(e?i:1,t,e?.012:.2)}}function E6(){if(x6)return x6;if(typeof window>`u`||!window.AudioContext)return null;x6=new AudioContext;let e=x6.createGain();e.gain.value=1,e.connect(x6.destination),(C6={bgm:x6.createGain(),sfx:x6.createGain()}).bgm.connect(e),C6.sfx.connect(e);let t={};for(let n of u3){let r=x6.createGain();r.gain.value=_6[n]/100,r.connect(n===`voice`?e:C6[n]),t[n]=r}return y6={fisher:b6(x6,t.voice,!1),shelley:b6(x6,t.voice,!0)},S6=t,x6}var eb={setSpeaking(e){w6!==e&&(w6=e,T6())},getVoiceInput(e,t){if(!E6()||!y6)return null;let n=t?y6.shelley:y6.fisher;return e.startsWith(`ending_`)?n.dry:n.intercom},getVolume(e){return _6[e]},getVolumes(){return{..._6}},setVolume(e,t){let n=function(e,t){let n=m3(t);return _3[e]=n,g3(_3),n}(e,t);_6[e]=n,S6&&(S6[e].gain.value=n/100),e===`voice`&&w6&&T6(),function(){let e={..._6};for(let t of v6)t(e)}()},subscribe(e){return v6.add(e),()=>{v6.delete(e)}},getContext(){return x6},unlock(){let e=E6();return e&&e.state!==`running`&&e.resume().catch(()=>{}),e},getBus(e){return!E6()||!S6?null:S6[e]}},tb={start1:2.5,cp1b:2,cp2b:1.5,cp2g2:1,cp3g1:2,cp3g2:-1,cp4g2:1.5,cue1:-1.5,cue2:-2,cue3:1.5,cue6:-1,cue7:1,coma2:1,coma3:.5,distress4:1,hurt3:1,memory1:1,recall2:1.5,recall4:1.5,restart1:2,restart5:1,ending_a1:1,ending_b2:1.5,exit3:1,exit4:1},nb,rb=!1,ib;function ab(){let e=eb.getContext(),t=ib;if(ib=void 0,!e||e.state!==`running`||!t?.buffer)return;let n=eb.getVoiceInput(t.id,t.shelley);if(!n)return;let r=t.buffer,i=r.getChannelData(0),a=i.length;for(;a&&Math.abs(i[a-1])<.012;)a--;let o=Math.min(a,Math.round(.155*r.sampleRate));if(!o)return;let s=e.createBuffer(1,o,r.sampleRate),c=s.getChannelData(0);for(let e=0;e<o;e++){let t=e/o;c[e]=i[a-1-e]*.29*t*Math.min(1,(1-t)*10)}let l=e.createBufferSource();l.buffer=s,l.connect(n),l.onended=()=>l.disconnect(),l.start()}var ob=-1/0;function sb(e){let t=eb.getContext();if(!t||!e.buffer||rb||nb!==e||e.source)return;let n=eb.getVoiceInput(e.id,e.shelley);if(!n)return;let r=t.createBufferSource();r.buffer=e.buffer;let i=t.createGain();i.gain.value=10**((tb[e.id]??0)/20),r.connect(i),i.connect(n),r.onended=()=>{r.disconnect(),i.disconnect(),nb===e&&e.source===r&&(e.id.startsWith(`restart`)&&(ib=e),ob=t.currentTime,nb=void 0,eb.setSpeaking(!1))},e.source=r,e.started=t.currentTime,r.start(0,e.offset),eb.setSpeaking(!0)}function cb(e=!0){return!!nb&&eb.getContext()?.state===`running`&&(rb||!!nb.source||e&&!nb.buffer)}function lb(e=.2){let t=eb.getContext();return cb()||!!t&&t.state===`running`&&t.currentTime-ob<e}function ub(){return!!nb?.id.startsWith(`restart`)}function db(){ib=void 0,ob=-1/0,nb?.source?.stop(),eb.setSpeaking(!1),nb=void 0}function fb(e){rb=e,nb&&(rb?nb.source&&(nb.offset+=nb.source.context.currentTime-nb.started,nb.source.stop(),nb.source=void 0,eb.setSpeaking(!1)):sb(nb))}async function pb(e,t=!0,n){if(ub()&&!e?.startsWith(`restart`))return;db();let r=eb.getContext();if(!r||!e){n?.(0);return}let i={id:e,shelley:t,started:0,offset:0};nb=i;let a=new AbortController,o=()=>{nb===i&&(nb=void 0,n?.(0))},s=setTimeout(()=>{a.abort(),o()},5e3);try{let t=await fetch(`./audio/voice/${e}.mp3`,{signal:a.signal});if(nb!==i)return;if(!t.ok)return o();let s=await r.decodeAudioData(await t.arrayBuffer());if(nb!==i)return;if(n&&!n(s.duration))return db();i.buffer=s,sb(i)}catch{o()}finally{clearTimeout(s)}}function mb(){return{loop:1,stage:0,failures:[],heardIn:{},clues:new Set,notes:[],routes:[],neutralUsedAt:null}}function hb(e,t){let n=t2(e.stage),r=e.neutralUsedAt!==null&&e.neutralUsedAt<e.stage,i={lever:!0,slider:0,slider2:0,knob:0,numpad:``,held:[,,,,,].fill(!1),senses:[!0,!1,!0,!1,!1],drugHeld:-1};return r?i.senses.fill(!1):t&&(i.senses=[...t]),{time:0,script:{cursor:0,stimulus:null,ramps:[],dialGain:0,brokenUntil:0,calm:-1,jitter:0,surge:0,memoryIndex:0},heard:new Set,ended:!1,retried:!1,panel:i,readouts:n,log:[],base:{hr:n2.start.hr,bp:n2.start.bp},doses:[0,0],dialUntil:null,ecgBump:0,chip:{queue:[],prompt:null,wrong:0,disabled:!1,typed:``},neutral:{used:r,active:!1,falling:!1,holdUntil:-1,done:r,zeroEcg:!1}}}var gb=new URL(`observation-Dn0pN_fX.svg`,import.meta.url).href,_b=`
varying vec2 v;
void main(){
  v = vec2(uv.x, 1.-uv.y);
  gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.);
}`,vb=`
varying vec2 v;
uniform vec2 size, gaze, centre, mouse;
uniform float power, overlap, crt, gamma, phase, entry, warp;
uniform sampler2D art;
float grey(vec3 c){return dot(c,vec3(.25,.65,.10));}
vec4 sampleAt(vec2 uv){return texture2D(art,vec2(uv.x,1.-uv.y));}
vec2 lens(vec2 d,float radius){
  float k=max(0.,1.-dot(d,d)/(radius*radius));
  return d*k*k;
}
`,yb=`
  vec2 p = vec2(gl_FragCoord.x,size.y-gl_FragCoord.y);
  vec2 d = p-centre;
  vec2 uv = v - (.22+.12*overlap)*lens(d,480.)/size;
  float light = grey(sampleAt(uv).rgb);
  float window = smoothstep(690.,1130.,p.x)*(1.-smoothstep(1190.,1720.,p.x));
  float lit = window*(1.-smoothstep(550.,1140.,p.y));
  vec3 c = vec3(.102,.108,.116) + vec3(.54,.59,.62)*light*lit;
  c += vec3(.048,.057,.06)*exp(-dot(d,d)/115000.);
  gl_FragColor = vec4(c,1.);
`,bb=`
  vec4 tex = sampleAt(v);
  float a = tex.a*(1.-smoothstep(.42,.91,v.y));
  a *= 1.-smoothstep(.42,1.12,entry);
  gl_FragColor = vec4(vec3(.084,.092,.1)+grey(tex.rgb)*vec3(.13,.144,.15),a);
`,xb=`
  vec2 mirror=vec2(1.-v.x,v.y);
  vec4 face=sampleAt(mirror);
  vec4 echo=sampleAt(mirror+vec2(.012+.004*gaze.x,-.004));
  float fade=1.-smoothstep(.17,.55,v.y);
  float l=grey(face.rgb)*.45+.075+grey(echo.rgb)*.09;
  l *= 1.+.58*smoothstep(.4,1.12,entry);
  gl_FragColor=vec4(vec3(l),fade*(.81*face.a+.11*echo.a));
`,Sb=`
  vec2 p = v*size;
  // One continuous pane. Only broad reflections move across the portraits.
  float shine = p.x+.344*p.y-1550.+gaze.x*97.+gaze.y*36.;
  float glare = .14*exp(-pow(abs(shine)/155.,2.)) + .055*exp(-pow(abs(shine-195.)/64.,2.));
  glare += .033*exp(-pow(abs(shine+794.)/86.,2.));
  gl_FragColor=vec4(.72,.81,.86,glare);
`,Cb=`
  vec2 p=v*size;
  vec2 d=lens(p-mouse,178.)*power*(1.-.74*overlap);
  // Refract the completed scene so the letters and the space between them
  // slip along opposite sides of the same fissure.
  vec2 q = p-.205*d - .22*warp*lens(p-size*.5,760.);
  vec2 axis = normalize(vec2(180.,-267.));
  vec2 normal = vec2(-axis.y,axis.x);
  vec2 local = q-vec2(330.,413.)-gaze*vec2(3.,2.);
  float along = dot(local,axis);
  float across = dot(local,normal);
  vec3 c;
  if (abs(along)<224. && abs(across)<80.) {
    float taper = max(0.,1.-abs(along)/224.);
    float wave = sin(along*.047-phase*1.4)+.4*sin(along*.109+phase);
    float offset = across-taper*(wave*1.65+sin(phase*.8)*2.);
    float side = sign(offset);
    float width = taper*(10.+wave*1.2+sin(phase*1.6));
    float edge = abs(offset)-width;
    float bend = taper*exp(-abs(edge)/17.);
    vec2 uv = q + side*bend*(axis*24.-normal*6.);
    c = sampleAt(uv/size).rgb;
    vec3 ice = vec3(.69,.87,.96);
    // A recessed dark centre, with one sharp lip and a softer reflected lip.
    c = mix(c,vec3(.018,.026,.039),1.-smoothstep(-1.,.6,edge));
    float glint = .77+.23*sin(along*.037-phase*1.2);
    float rim = exp(-abs(edge)*.92)*(side>0. ? 1.1 : .59);
    float halo = .26*exp(-abs(edge)/8.)+.13*exp(-abs(edge-5.-wave)/1.6);
    c += ice*(rim+halo)*glint*smoothstep(0.,.27,taper);
  } else {
    c = sampleAt(q/size).rgb;
  }
  // Dissolve the title fissure with its lettering.
  c = mix(c,sampleAt(q/size).rgb,smoothstep(.16,.61,entry));
  float grain=fract(52.982*fract(dot(floor(p),vec2(.06711,.00584))))-.5;
  c *= 1.-.27*smoothstep(.35,.72,length(v-.5));
  c += grain*.019 + crt*.006*sin(p.y*1.047);
  gl_FragColor=vec4(pow(max(c,vec3(0.)),vec3(1./gamma)),1.);
`;function wb(e){let t=1600,n=new Tp(2*Math.atan(iy/(2*t))*180/Math.PI,ry/iy,10,4e3);n.position.z=t;let r=new va;r.background=new Y(.1,.11,.12);let i=new K,a=new K,o=new K,s={size:{value:new K(ry,iy)},gaze:{value:i},mouse:{value:a},centre:{value:o},entry:{value:0},warp:{value:0},phase:{value:0},power:{value:0},overlap:{value:0},crt:{value:0},gamma:{value:1}},c=(e,t)=>new sf({vertexShader:_b,fragmentShader:vb+`
void main(){
`+e+`
}`,uniforms:{...s,art:{value:t??null}},transparent:!0,depthWrite:!1}),l=new yd(1,1);function u(e,n,i,a,o,s){let c=new Z(l,e),u=n/t;return c.scale.set(o*u,s*u,1),c.position.set((i+o/2-ry/2)*u,(iy/2-a-s/2)*u,t-n),c.renderOrder=r.children.length,r.add(c),c}let d=new fp;u(c(yb,d.load(gb)),2600,-94,-44,ry+128,iy+88);let f=[`heroine-idle.png`,`heroine.png`].find(e=>[].includes(e)),p=u(c(bb,f?d.load(`./sprites/`+f):n4(d,()=>{p.visible=!0})),1940,898,444,492,693);f||(p.scale.x*=-1),p.visible=!!f,p.updateMatrixWorld();let m=u(c(xb,d.load(`./sprites/player.png`)),1080,880,81,1120,2013);m.geometry=l.clone().translate(0,-.3,0),m.position.y+=.3*m.scale.y,m.rotation.z=G.degToRad(10),u(c(Sb),t,0,0,ry,iy);let h=new oi(ry,iy,{depthBuffer:!1}),g=new va,_=new rm(-.5,.5,.5,-.5,0,2);_.position.z=1,g.add(new Z(l,c(Cb,h.texture)));let y=[[45,82,347,183],[373,183,862,188]].map(([e,t,n,r],i)=>{let a=document.createElement(`canvas`);a.width=1294,a.height=466;let o=a.getContext(`2d`),s=new tl(a);return u(c(`
      vec4 ink = sampleAt(v);
      float scan = .5+.5*cos(gl_FragCoord.y*1.047);
      ink.rgb *= 1.-crt*.105*scan;
      ink.a *= 1.-smoothstep(.16,.61,entry);
      gl_FragColor = ink;
    `,s),i?1660:1540,42,234,a.width*.75,a.height*.75),c=>{o.clearRect(0,0,a.width,a.height),o.save(),o.font=`700 200px "NEXON Warhaven", "KPTungkeun", sans-serif`,o.fillStyle=`#dbe3e6`,o.shadowColor=`#a4c3d347`,o.shadowBlur=16,o.filter=`blur(1.45px)`;let l=o.measureText(c);o.translate(e,t),o.scale(n/(l.actualBoundingBoxLeft+l.actualBoundingBoxRight),r/(l.actualBoundingBoxAscent+l.actualBoundingBoxDescent)),o.fillText(c,l.actualBoundingBoxLeft,l.actualBoundingBoxAscent),o.restore(),i===1&&(o.save(),o.font=`44px "KPTungkeun", sans-serif`,o.letterSpacing=`5px`,o.textAlign=`center`,o.fillStyle=`#bccbd2`,o.fillText(v.subtitle,668,438),o.restore()),s.needsUpdate=!0}}),b=matchMedia(`(prefers-reduced-motion: reduce)`),x=new K,S=new K,C=new q,w=()=>{y[0](v.first),y[1](v.second)};return(c,l)=>{w(),Promise.allSettled([document.fonts.load(`700 200px "NEXON Warhaven"`,v.name),document.fonts.load(`44px "KPTungkeun"`,v.subtitle)]).then(w),x.set(0,0),i.set(0,0);let u=xy(c,n,p,()=>f?void 0:`standing`),d,m=!1;return s.phase.value=0,s.power.value=0,c.addEventListener(`pointermove`,e=>{if(e.pointerType!==`mouse`||(d=e,b.matches))return;let t=cy(e.clientX,e.clientY);a.set(t.x,t.y),x.set(2*t.x/ry-1,2*t.y/iy-1),m=!0}),c.addEventListener(`pointerleave`,()=>{d=void 0,m=!1,x.set(0,0)}),c=>{let v=l();s.entry.value=v,s.warp.value=b.matches?0:G.smoothstep(v,.84,1.35),v>0&&(m=!1,x.set(0,0)),b.matches&&(m=!1,x.set(0,0),s.power.value=0,i.set(0,0)),b.matches||(s.phase.value+=c),S.copy(x).multiplyScalar(e6()/100),i.lerp(S,1-Math.exp(-c*10)),i.distanceToSquared(S)<1e-6&&i.copy(S),n.position.set(-80*i.x,44*i.y,t),n.setViewOffset(ry,iy,-n.position.x,n.position.y,ry,iy),n.updateMatrixWorld(),u(c,`arrow`,d),C.set(f?-.045:.065,.268,0).applyMatrix4(p.matrixWorld).project(n),o.set((1+C.x)*ry/2,(1-C.y)*iy/2),s.power.value=G.damp(s.power.value,Number(m),15,c),s.overlap.value=Math.exp(-a.distanceToSquared(o)/115e3)*s.power.value,s.gamma.value=C3(),s.crt.value=Number(b3()),e.setRenderTarget(h),e.render(r,n),e.setRenderTarget(null),e.render(g,_)}}}var Tb=[`surge1`,`surge2`,`surge3`,`surge4`,`surge5`],Eb=[617,417,217,117,17];async function e8(e,t,n){let r=performance.now(),i=document.createElement(`canvas`);i.width=2048,i.height=1024;let a=i.getContext(`2d`);a.translate(1408,512);let o=`M0 0 L-31 -17 -58 -52 -147 -84 -170 -116 -287 -150 -391 -217 -440 -220 -713 -389 -949 -453
    M0 0 L-9 -47 -42 -97 -39 -121 -109 -223 -118 -280 -254 -502
    M0 0 L15 -22 21 -77 59 -147 54 -183 136 -364 145 -510
    M0 0 L46 -25 86 -29 166 -95 210 -98 291 -153 398 -163 625 -310
    M0 0 L25 7 80 2 131 32 222 29 280 53 434 41 616 81
    M0 0 L38 49 85 78 112 146 168 194 188 263 367 509
    M0 0 L-7 31 6 81 -22 146 -14 173 -47 270 -39 314 -115 510
    M0 0 L-46 42 -73 94 -149 147 -181 205 -283 272 -294 300 -561 509
    M0 0 L-64 16 -83 9 -199 49 -253 44 -360 91 -479 96 -701 187 -789 183 -993 260 -1410 304`.split(/\s+(?=M)/).map(e=>new Path2D(e)),s=`M-31 -17 L-9 -47 15 -22 46 -25 25 7 38 49 -7 31 -46 42 -64 16 Z
    M-83 9 L-58 -52 -42 -97 21 -77 86 -29 80 2 85 78 6 81 -46 42
    M-199 49 L-147 -84 -39 -121 M59 -147 L166 -95 131 32 112 146 -22 146 -73 94 -199 49
    M-287 -150 L-375 -139 -469 -165 -541 -161 M-170 -116 L-204 -190 -258 -225 -339 -375
    M-479 96 L-565 71 -698 94 -804 71 M-253 44 L-327 124 -364 139 -459 253
    M-149 147 L-244 164 -359 235 M-22 146 L-84 236 -85 291 -122 372
    M188 263 L300 307 386 392 M222 29 L302 112 363 126 435 202
    M210 -98 L258 -181 354 -239 M54 -183 L6 -275 14 -354`.split(/\s+(?=M)/).map(e=>new Path2D(e)),c=new tl(i);c.generateMipmaps=!1,c.minFilter=L;let l=new Z(new yd(3.2,1.6),new X({map:c,transparent:!0,depthWrite:!1}));l.position.set(-.1,1.27,u4.frontZ),l.renderOrder=3,e.scene.add(l);let u=2e3,d=[...o,...s].map((e,t)=>({path:e,width:t<o.length?3.1:1.6,at:u+(t<o.length?t*7%30:22+(t-o.length)*3),length:0,duration:1})),f=(e,t,n,r)=>Object.assign(d.find(t=>t.path===e),{at:t,length:n,duration:r});f(o[8],0,860,205),f(o[0],68,500,160),f(s[5],160,245,70),f(s[4],303,245,62),f(o[1],900,320,55),f(o[5],916,340,60),f(s[3],930,205,45);let p=t8();p.mesh.position.copy(l.position),p.mesh.position.x+=.6,e.scene.add(p.mesh);let m=e=>Math.min(1,Math.max(0,e));function h(e){let n=m((e-u)/85);a.clearRect(-1408,-512,2048,1024),a.lineJoin=`bevel`;for(let{path:t,width:r,at:i,length:o,duration:s}of d){if(e<=i)continue;let c=o*m((e-i)/s),l=c+(1800-c)*m((e-Math.max(i,u))/105);a.setLineDash([l,5e3]),a.lineWidth=r*(.52+n*.48)+1.8,a.strokeStyle=`#071724bd`,a.stroke(t),a.save(),a.translate(-.8,-1),a.strokeStyle=`#e2faff`,a.lineWidth-=1.8,a.stroke(t),a.restore()}let r=Math.max(0,e-u)/1e3;p.update(r),l.material.opacity=1-m(r*6),c.needsUpdate=!0,t.style.backgroundColor=`rgba(255,255,255,${m(r/.25)**1.45})`}try{let e=-1,i=0;for(;performance.now()-r<2250;){let t=performance.now()-r;for(;i<Tb.length&&t>=u-Eb[i];)n(Tb[i++]);(t>=u||d.some(n=>t>=n.at&&e<n.at+n.duration))&&h(t),e=t,await new Promise(requestAnimationFrame)}t.classList.add(`white`)}finally{t.style.removeProperty(`background-color`);for(let e of[l,p.mesh])e.removeFromParent(),e.geometry.dispose(),e.material.dispose();p.mesh.dispose(),c.dispose()}await new Promise(e=>setTimeout(e,Math.max(0,2850-(performance.now()-r))))}function t8(){let e=G.randFloat,t=new ps;t.setAttribute(`position`,new ts([-.6,-.3,0,.45,-.23,0,.15,.53,0,-.6,-.3,0,.45,-.23,0,.43,-.18,0],3)),t.setAttribute(`color`,new ts([.12,.22,.3,.65,.65,.86,1,.23,.35,.65,.8,.08,1,1,1,1,1,1,1,1,.8,.96,1,.85],4));let n=new bc(t,new X({transparent:!0,vertexColors:!0,depthWrite:!1,side:2}),96);n.renderOrder=5,n.frustumCulled=!1;let r=new la,i=Array.from({length:n.count},()=>{let t=e(0,Math.PI*2),n=e(.5,4.5);return{x:Math.cos(t),y:Math.sin(t),radius:e(.02,.45),speed:n,forward:e(2,8),spin:e(-32,32),angle:t,size:.014+.16*Math.random()**4,aspect:e(.2,.9)}});return{mesh:n,update:function(e){n.visible=e>0,n.visible&&(i.forEach((t,i)=>{let a=t.radius+t.speed*e;r.position.set(t.x*a,t.y*a-4.9*e*e,t.forward*e),r.rotation.set(t.spin*e,t.angle+13*e,t.angle+t.spin*e*.4),r.scale.set(t.size,t.size*t.aspect,1),r.updateMatrix(),n.setMatrixAt(i,r.matrix)}),n.instanceMatrix.needsUpdate=!0)}}}var n8=new URL(`endingB-cw_LdNeu.webp`,import.meta.url).href,r8=`twin-singularity.clearedA`,i8=!1,a8=()=>{try{return i8||localStorage.getItem(`twin-singularity.clearedA`)===`1`}catch{return i8}};function o8(){i8=!0;try{localStorage.setItem(r8,`1`)}catch{}}function s8(e,t,n,r){let i=document.createElement(`div`);i.className=`flow`,e.appendChild(i);let a={blocking:!0},o=wb(n.renderer),s=(e,t=``)=>{n.titleRender=void 0,i.className=`flow show ${t}`,i.innerHTML=`<div class="flow-card">${e}</div>`,a.blocking=!0},c=()=>{n.titleRender=void 0,i.className=`flow`,i.innerHTML=``,a.blocking=!1},l=(e,t,n=!1)=>{let r=document.createElement(`button`);return r.className=`flow-btn`,r.textContent=e,r.disabled=n,r.addEventListener(`click`,t),i.querySelector(`.flow-actions`).appendChild(r),r},u=(e,t,n)=>{let r=i.querySelector(`.flow-lines`),a=0,o=()=>{if(lb()){setTimeout(o,20);return}if(a>=t.length)return n();let i=document.createElement(`p`);i.textContent=t[a++],r.appendChild(i),e===`B`&&pb(`ending_b${a}`,a===1),setTimeout(o,e===`A`?3350:a===1?1400:4500)};o()},d,f=()=>{if(d!==void 0)return;d=0;let e=i.querySelector(`.flow-card`);e.inert=!0,i.classList.add(`entering`);let r=document.createElement(`div`);r.className=`entry-lids`,r.innerHTML=`<div class="cpfx-lid top"></div><div class="cpfx-lid bottom"></div>`,i.appendChild(r),t.events.emit(`fx`,{key:`entryClick`}),h=a=>{let o=d,s=d=o+a;e.style.opacity=String(1-G.smoothstep(s,.16,.61));let l=G.smoothstep(s,1.04,1.28)-G.smoothstep(s,1.6,2.48);r.style.setProperty(`--closed`,String(1.04*l)),o<.5&&s>=.5&&t.events.emit(`fx`,{key:`entryHum`}),o<.9&&s>=.9&&t.events.emit(`fx`,{key:`entryBeat`}),o<1.35&&s>=1.35&&(n.titleRender=void 0,i.classList.remove(`title`),e.remove(),t.newGame()),o<2.32&&s>=2.32&&t.events.emit(`fx`,{key:`entryPulse`}),s>=2.8&&(h=void 0,d=void 0,c())}},h;n.onFrame(e=>{document.hidden||h?.(e)});let g=_(),b=()=>{let e=i.querySelector(`.flow-title`);if(!e)return;e.textContent=v.name+` `;let t=document.createElement(`span`);t.lang=`en`,t.textContent=v.subtitle,e.append(t);let n=[v.start,p(`settings`),p(`credits`)];i.querySelectorAll(`.flow-btn`).forEach((e,t)=>e.textContent=n[t])};m(b);let x=()=>{db(),s(`<h1 class="flow-title" lang="ko"></h1>
       <div class="title-copy"><div class="flow-actions"></div></div>`,`title`);let e=i.querySelector(`.flow-card`);e.append(g),n.titleRender=o(e,()=>d??0),l(v.start,()=>{let e=T;if(e.get(`ending`)!==`b`)return f();if(e.get(`cp`)===`5`)t.intro=!1,t.memory={...mb(),notes:t.memory.notes,stage:4,routes:[`blue`,`blue`,`blue`,`blue`],neutralUsedAt:2},t.loop=hb(t.memory),t.loop.panel.knob=r2.dial.raceIndex,t.events.emit(`loopStart`,{loop:t.memory.loop});else{t.events.emit(`escape`,void 0);return}c()}),l(p(`settings`),()=>r(`settings`)).classList.add(`title-settings`),l(p(`credits`),()=>r(`credits`)).classList.add(`title-credits`),b();let a=i.querySelector(`.flow-actions`);a.addEventListener(`pointermove`,e=>{let t=e.target;t instanceof HTMLButtonElement&&a.matches(`:focus-within`)&&t!==document.activeElement&&t.focus({preventScroll:!0})})},S=async e=>{if(s(`<div class="flow-lines"></div><div class="flow-actions"></div>`,`ending ending-${e}`),e===`A`)db(),await new Promise(e=>setTimeout(e,600));else{let e=new Image;e.className=`ending-art`,e.alt=p(`ending.art`),e.src=n8,t.events.emit(`fx`,{key:`glassBreak`}),await e8(n,i,e=>t.events.emit(`fx`,{key:e})),i.prepend(e)}u(e,e===`A`?[p(`ending.a`)]:[y({actor:`shelley`,key:`ending.b1`}),y({actor:`fisher`,key:`ending.b2`})],()=>{let t=document.createElement(`div`);t.className=`flow-end`,t.textContent=p(e===`A`?`ending.stop`:`ending.double`),i.querySelector(`.flow-card`).insertBefore(t,i.querySelector(`.flow-actions`)),l(p(`ending.return`),x)})};return t.events.on(`escape`,()=>S(`B`)),t.events.on(`subjectDeath`,()=>S(`A`)),x(),{get entry(){return d},get atTitle(){return d===void 0&&i.classList.contains(`title`)},get blocking(){return a.blocking}}}var c8=[{id:`cp1`,get title(){return p(`cp1.title`)},unlock:[`lever`,`slider`],notes:{get yellow(){return p(`cp1.yellow`)},get blue(){return p(`cp1.blue`)}}},{id:`cp2`,get title(){return p(`cp2.title`)},unlock:[`knob`],notes:{get yellow(){return p(`cp2.yellow`)},get blue(){return p(`cp2.blue`)}}},{id:`cp3`,get title(){return p(`cp3.title`)},unlock:[`buttons`,`drugs`],notes:{get yellow(){return p(`cp3.yellow`)},get blue(){return p(`cp3.blue`)}}},{id:`cp4`,get title(){return p(`cp4.title`)},unlock:[`numpad`],notes:{get yellow(){return p(`cp4.yellow`)},get blue(){return p(`cp4.blue`)}}},{id:`cp5`,get title(){return p(`cp5.title`)},unlock:[]}],l8=c8.map((e,t)=>new Set(c8.slice(0,t+1).flatMap(e=>e.unlock)));function u8(e){return l8[Math.min(e,l8.length-1)]}function d8(e,t=`yellow`){let n=e.memory.stage,r=c8[n];r&&(e.memory.routes[n]=t,r.notes&&!e.memory.notes.some(e=>e.checkpoint===n&&e.route===t)&&(e.memory.notes.push({checkpoint:n,route:t}),e.events.emit(`note`,void 0)),e.clearStage())}function f8(e){let t=e.memory.stage;if(e.loop.ended||t>=c8.length)return;if(t===4){if(e.conversation){e.memory.routes[4]=`blue`,e.loop.ended=!0,e.events.emit(`escape`,void 0);return}e.rollback(`timeout`);return}let n=e.loop.panel.senses[4];d8(e,l2[t](e)?`blue`:`yellow`),t===3&&u2(e)&&!n&&f2(e,c2,`memory6`)}var p8={get oxygen(){return p(`note.oxygen`)},get senses(){return p(`note.senses`)},get drugs(){return p(`note.drugs`)}};function m8(e){if(e.kind===`slider2`&&!e.continuing)return`oxygen`;if(e.kind===`button`)return`senses`;if(e.kind===`drug`)return`drugs`}var h8=[`hint.1`,`hint.2`,`hint.3`,`hint.4`,`hint.5`],g8=h8.map(p);m(()=>h8.forEach((e,t)=>{g8[t]=p(e)}));var _8=`twin-singularity.deviceUses`,v8=`twin-singularity.observations`;function y8(e,t,n=()=>0,r=()=>!1,i=()=>{}){let a=document.createElement(`div`);a.className=`memo`,a.innerHTML=`
    <button type="button" class="memo-grip" data-aria="memo" aria-expanded="false"><span data-msg="memo"></span><kbd>Tab</kbd></button>
    <div class="memo-paper">
      <h2 data-msg="memo.title"></h2>
      <div class="memo-scroll">
        <p class="memo-entry memo-loop" hidden data-msg="memo.loop"></p>
        <details class="memo-hint" hidden><summary data-msg="memo.hint"></summary><p></p></details>
        <div class="memo-notes"></div>
      </div>
    </div>
    <div class="memo-clip" aria-hidden="true"><span></span></div>`,g(a);let o=a.querySelector(`.memo-grip`);e.append(a);let s=a.querySelector(`.memo-notes`),c=a.querySelector(`.memo-scroll`),l=a.querySelector(`.memo-loop`),u=a.querySelector(`.memo-hint`),d=u.querySelector(`p`),f=()=>{let e=c.scrollHeight-c.clientHeight-c.scrollTop>1;c.classList.toggle(`more`,e)};if(c.addEventListener(`scroll`,f),typeof ResizeObserver<`u`){let e=new ResizeObserver(f);for(let t of[c,s,l,u])e.observe(t)}let h={oxygen:0,senses:0,drugs:0},_=Object.keys(h);try{let e=JSON.parse(localStorage.getItem(_8)??`{}`);for(let t of _){let n=e?.[t];Number.isInteger(n)&&n>0&&(h[t]=Math.min(n,3))}}catch{}let v=t.memory.notes;try{let e=JSON.parse(localStorage.getItem(v8)??`[]`);if(Array.isArray(e))for(let t of e)Number.isInteger(t?.checkpoint)&&c8[t.checkpoint]?.notes&&(t.route===`yellow`||t.route===`blue`)&&!v.some(e=>e.checkpoint===t.checkpoint&&e.route===t.route)&&v.push({checkpoint:t.checkpoint,route:t.route})}catch{}let y=()=>{s.innerHTML=a8()?`<figure class="memo-photo"><img src="./sprites/photo.webp" width="2360" height="1640" alt=""><figcaption>0625</figcaption></figure>`:``;let e=s.querySelector(`img`);e&&(e.alt=p(`memo.photo`));for(let e of _){if(h[e]<3)continue;let t=document.createElement(`p`);t.className=`memo-entry device`,t.textContent=p8[e],s.append(t)}c8.forEach((e,t)=>{if(!e.notes)return;let n=v.filter(e=>e.checkpoint===t);if(!n.length)return;let r=document.createElement(`div`);r.className=`memo-checkpoint`;for(let i of n){let n=document.createElement(`p`);n.className=`memo-entry `+i.route,n.setAttribute(`aria-label`,`CP`+(t+1)+(i.route===`blue`?` `+p(`blue`)+` `:` `+p(`yellow`)+` `)+e.notes[i.route]),n.textContent=e.notes[i.route],r.append(n)}s.append(r)})};t.events.on(`subjectDeath`,y);let b=()=>{a.classList.contains(`open`)||a.classList.add(`new`),c.scrollTop=0};t.events.on(`panel`,e=>{let t=m8(e);if(!(!t||h[t]>=3)){h[t]++;try{localStorage.setItem(_8,JSON.stringify(h))}catch{}h[t]===3&&(y(),b())}});let x=()=>{let{stage:e,failures:n,loop:r}=t.memory;r>1&&l.hidden&&b(),l.hidden=r<=1;let i=n[e]>=3&&!t.conversation&&!!g8[e];i&&(u.hidden||d.textContent!==g8[e])&&b(),u.hidden=!i,u.open=!1,d.textContent=i?g8[e]:``,y()};m(()=>{u.hidden||(d.textContent=g8[t.memory.stage]),y()}),t.events.on(`loopStart`,x),t.events.on(`note`,()=>{try{localStorage.setItem(v8,JSON.stringify(v))}catch{}a.classList.add(`new`)}),x();let S=(e=!t.reading)=>{t.reading===e||e&&(t.intro||r())||(t.reading=e,i(e),t.events.emit(`fx`,{key:e?`paperOpen`:`paperClose`}),a.classList.toggle(`open`,e),o.setAttribute(`aria-expanded`,String(e)),a.classList.remove(`new`),e&&(y(),f()))},C=()=>S(!1);return t.events.on(`loopStart`,C),t.events.on(`escape`,C),t.events.on(`subjectDeath`,C),o.addEventListener(`click`,()=>S()),window.addEventListener(`keydown`,e=>{t.intro||r()&&!t.reading||(e.key===`Tab`?(e.preventDefault(),e.repeat||S()):e.key===`Escape`&&t.reading&&(e.preventDefault(),S(!1)))}),{update:()=>{if(a.hidden=t.intro,t.intro){C();return}let e=Math.max(-40,Math.min(24,n()*.25));a.style.setProperty(`--follow`,`${e}px`)},isOpen:()=>t.reading,open:()=>S(!0),close:C}}function b8(){let e=document.activeElement;return e instanceof HTMLTextAreaElement||e instanceof HTMLInputElement&&e.type!==`range`||e instanceof HTMLElement&&e.isContentEditable}var x8=[`1`,`2`,`3`,`4`,`5`,`6`,`7`,`8`,`9`,`0`],S8=[`eye`,`ear`,`nose`,`hand`,`tongue`],C8=[`시각`,`청각`,`후각`,`촉각`,`미각`];function w8(e,t,n,r){if(e.clearRect(0,0,n,r),e.fillStyle=`#efe6cc`,e.strokeStyle=`#efe6cc`,e.lineWidth=n*.06,e.lineCap=e.lineJoin=`round`,t===`syringe`){e.save(),e.translate(n/2,r/2),e.rotate(-Math.PI/4);let t=n*.62,i=n*.12;e.strokeRect(-t/2,-i,t*.7,i*2),e.fillRect(-t/2+t*.08,-i*.55,t*.32,i*1.1),e.beginPath(),e.moveTo(-t/2-t*.12,0),e.lineTo(-t/2,0),e.moveTo(-t/2-t*.12,-i*1.1),e.lineTo(-t/2-t*.12,i*1.1),e.moveTo(-t/2+t*.7,-i*.45),e.lineTo(-t/2+t*.78,0),e.lineTo(-t/2+t*.7,i*.45),e.moveTo(-t/2+t*.78,0),e.lineTo(t/2+t*.1,0),e.stroke(),e.restore()}else for(let[t,i,a]of[[.32,.66,.16],[.62,.5,.11],[.45,.28,.08],[.74,.22,.06]])e.beginPath(),e.arc(n*t,r*i,n*a,0,Math.PI*2),e.stroke(),e.beginPath(),e.arc(n*t-n*a*.35,r*i-n*a*.35,n*a*.22,0,Math.PI*2),e.fill()}function T8(e,t,n,r){let i=n/2,a=r/2,o=Math.min(n,r)*.32;switch(e.strokeStyle=e.fillStyle=`#191c1a`,e.lineWidth=o*.22,e.lineCap=e.lineJoin=`round`,e.beginPath(),t){case`eye`:e.arc(i,a,o*.62,0,Math.PI*2),e.stroke(),e.beginPath(),e.moveTo(i-o*1.15,a),e.lineTo(i+o*1.15,a),e.stroke();return;case`ear`:for(let t=0;t<=60;t++){let n=t/60*Math.PI*3.2,r=o*(.12+n/Math.PI*.3);e.lineTo(i+Math.cos(n)*r*.95,a+Math.sin(n)*r*.95)}e.stroke();return;case`nose`:e.moveTo(i,a-o*.95),e.lineTo(i+o*.75,a+o*.45),e.lineTo(i-o*.75,a+o*.45),e.closePath(),e.stroke();for(let t of[-.32,.32])e.beginPath(),e.arc(i+o*t,a+o*.88,o*.11,0,Math.PI*2),e.fill();return;case`hand`:e.moveTo(i-o*.85,a+o*.6),e.lineTo(i+o*.85,a+o*.6);for(let t=0;t<5;t++){let n=i+(t-2)*o*.42;e.moveTo(n,a+o*.6),e.lineTo(n,a-o*(.55+(t%2?.25:.05)))}e.stroke();return;case`tongue`:e.arc(i,a-o*.25,o*.85,Math.PI*.08,Math.PI*.92),e.stroke(),e.beginPath(),e.moveTo(i-o*.45,a+o*.15),e.quadraticCurveTo(i,a+o*.45,i+o*.45,a+o*.15),e.stroke()}}var E8=232,ex=18,tx=2*Math.PI/6;function nx(e,t){let{panel:n,script:r,time:i,ended:a}=e.loop;if(e.intro||t||a||i<0||r.calm<0||n.knob===r.calm)return!1;let o=r.brokenUntil-i;return o>.15?Math.max(0,1.5-o)%.45<.28:!0}function rx(e){let{group:t,box:n,disc:r,mats:i,game:a,canvas:o,pick:s}=e,{iron:c,steel:l,black:u,ink:d,ivory:f}=i,m=(t,n)=>{let r=e.locate(e.desk,t,n);return[r.x,r.y]},h=(t,n,r,i,a,o,s)=>{let c=e.locate(e.desk,n+o/2,r).x-e.locate(e.desk,n-o/2,r).x,l=e.locate(e.desk,n,r+s/2).y-e.locate(e.desk,n,r-s/2).y,u=c/i,d=l/a;t.scale.set(u,d,u)},g=(t,n)=>n?t.worldToLocal(e.desk.localToWorld(n.clone())):null,{chamfer:_}=e;function v(n,r,i,a){let o=t(n,r,0);return e.frame(o,i,a,!0),o}function y(t,n,r,i,a,o,s,c,l=``){let u=document.createElement(`canvas`);u.width=a*2,u.height=o*2;let d=u.getContext(`2d`);d.scale(2,2),d.textAlign=`center`,d.textBaseline=`middle`,d.font=`bold `+s+`px Arial, sans-serif`;let f=new tl(u);f.flipY=!1,f.colorSpace=fn;let p=new X({map:f,alphaTest:.5}),m=e.part(t,new yd(a,o),p,n,r,i);return m.castShadow=!1,e=>{d.clearRect(0,0,a,o),l&&(d.fillStyle=l,d.fillRect(0,0,a,o)),d.fillStyle=c,d.fillText(e,a/2,o/2+2,a-6),f.needsUpdate=!0}}let b=new X({color:0xffedbc}),x=new X({color:0xfffce6}),S=v(...m(x2.numpad.x,x2.numpad.y),306,354);h(S,x2.numpad.x,x2.numpad.y,306,354,x2.numpad.w,x2.numpad.h);let w=new lf({color:2501161,emissive:1118994,specular:3619900}),T=new lf({color:9083030,emissive:3423291,specular:4211522}),E=new lf({color:5331800,emissive:1975589,specular:2304038});_(S,u,0,-132,15,256,64,8);let D=Array.from({length:4},(e,t)=>y(S,(t-1.5)*60,-132,20,56,54,44,`#acf5b6`,`#092018`)),k=new lf({color:0xb7b1a3,emissive:7827557,flatShading:!0}),A=new lf({color:0xd4cdb9,emissive:9801342,specular:2631203}),j=(e,t)=>3.5*(e/t)**2;function M(t,n,r,i,a,o,s){let c=new ua;c.position.set(n,r,48),t.add(c);let l=i/2-9,u=new al(i,a,31,12,8,3),d=u.getAttribute(`position`);for(let e=0;e<d.count;e++){let t=d.getZ(e)/31+.5,n=d.getX(e)*2/i,r=d.getY(e)*2/a,o=Math.abs(n)===1&&Math.abs(r)===1?2:0,s=n*(i/2-t*9-o);d.setXYZ(e,s,r*(a/2-t*8-o),31*(t-1)+t*j(s,l))}u.computeVertexNormals();let f=u.groups[4];u.clearGroups(),u.addGroup(0,f.start,0),u.addGroup(f.start,f.count,1),u.addGroup(f.start+f.count,u.index.count-f.start-f.count,0);let p=new Z(u,[k,A]);p.castShadow=p.receiveShadow=!0,c.add(p);let m=document.createElement(`canvas`);m.width=m.height=96;let h=m.getContext(`2d`);s?T8(h,s,96,96):(h.font=`bold 82px Arial, sans-serif`,h.textAlign=`center`,h.textBaseline=`middle`,h.fillStyle=`#191c1a`,h.fillText(o,48,52));let g=new tl(m);g.flipY=!1,g.colorSpace=fn;let _=new yd(40,40,12,1),v=_.getAttribute(`position`);for(let e=0;e<v.count;e++)v.setZ(e,j(v.getX(e),l));return e.part(c,_,new X({map:g,alphaTest:.35}),0,0,.6).castShadow=!1,c}_(S,w,0,35,12,276,264,5);let N=x8.map((e,t)=>{let n=e===`0`?0:(t%3-1)*90,r=e===`0`?268:88,i=Math.floor(t/3)*64-62,a=_(S,d,n,i,16,r,62,4);return{cap:M(S,n,i,r-6,58,e),trim:a,width:r,until:0}}),P=x2.buttons,F=S8.length,I=(P.xs[F-1]-P.xs[0])/(F-1)*F+16,L=(P.xs[0]+P.xs[F-1])/2,ee=P.labelY+32,te=v(...m(L,ee),I,116);h(te,L,ee,I,116,I,116);let ne=P.y-ee,re=new lf({color:9738643,emissive:3159349,specular:4539717}),ie=document.createElement(`canvas`);ie.width=ie.height=96;let ae=ie.getContext(`2d`),oe=ae.createRadialGradient(48,48,0,48,48,48);oe.addColorStop(0,`#ffffffa0`),oe.addColorStop(.5,`#ffffff60`),oe.addColorStop(1,`#ffffff00`),ae.fillStyle=oe,ae.fillRect(0,0,96,96);let se=new tl(ie),ce=new lf({color:4343620,emissive:1645852,specular:1644824}),le=new lf({color:0xb7b9b1,emissive:5330259,specular:7303276}),ue=S8.map((t,r)=>{let i=P.xs[r]-L,a=_(te,d,i,ne,14,67,65,6),o=M(te,i,ne,61,59,``,t),s=new lf({color:3423030,emissive:O[r],emissiveIntensity:0}),c=ne-53;n(te,u,i,c,14,46,17,6),n(te,s,i,c,18,38,10,4);let l=e.part(te,new yd(74,42),new X({map:se,color:O[r],opacity:.34,transparent:!0,depthWrite:!1,blending:2}),i,c,21);return l.castShadow=!1,{cap:o,trim:a,m:s,x:i,halo:l}}),de=x2.drugs,fe=v(...m(de.x,de.y),I,de.h);h(fe,de.x,de.y,I,de.h,346,de.h);let pe=new vd([[38,12],[38,18],[35,22],[31,22],[29,19],[29,12]].map(([e,t])=>new K(e,t)),48).rotateX(Math.PI/2),me=new vd([[26,-26],[26,-4],[24,-1],[22,0],[0,0]].map(([e,t])=>new K(e,t)),48).rotateX(Math.PI/2),he=[`∴`,`◆`,`◊`].map((t,n)=>{let i=(n-1)*110;r(fe,u,i,0,12,40,6,40);let a=e.part(fe,pe,le,i,0,0);r(fe,w,i,0,17,29,7,48);let o=new lf({color:O[n],emissive:O[n],shininess:30}),s=new lf({color:O[n],shininess:26}),c=e.part(fe,me,s,i,0,46);return r(c,o,0,0,0,22,1,48),y(c,0,0,1,42,42,34,`#f3efda`)(t),{x:i,cap:c,trim:a,paint:o,skirt:s,until:0}}),ge=he[2].x,_e=new ua;_e.position.set(ge,-9,22),fe.add(_e);let ve=new iu;ve.moveTo(-44,-9),ve.lineTo(-24,-9),ve.bezierCurveTo(-14,-9,-16,-20,0,-20),ve.bezierCurveTo(16,-20,14,-9,24,-9),ve.lineTo(44,-9),ve.lineTo(44,9),ve.lineTo(24,9),ve.bezierCurveTo(14,9,16,20,0,20),ve.bezierCurveTo(-16,20,-14,9,-24,9),ve.lineTo(-44,9),ve.closePath();let ye=new ru;ye.absarc(-2,0,14,0,Math.PI*2,!0),ve.holes.push(ye),e.part(_e,new hd(ve,{depth:5,bevelSize:1,bevelThickness:1,bevelSegments:2}),le,0,10,29);for(let e of[-1,1]){let t=e*44;_(fe,ce,ge+t,-9,17,14,24,12),r(fe,l,ge+t,-9,22,8,18,24).rotation.y=Math.PI/2,n(_e,T,t,5.5,15,7,16,34).rotation.x=-.34}let be=v(...m(x2.dial.x,x2.dial.y),200,200);h(be,x2.dial.x,x2.dial.y,200,200,x2.dial.r*2+20,x2.dial.r*2+20),_(be,new lf({color:0xc9c6b6,emissive:8421237,specular:2631974}),0,0,14,178,178,6);for(let e of[-1,1])for(let t of[-1,1])r(be,T,e*77,t*77,18,5,2,12),n(be,d,e*77,t*77,19,8,1.6,1).rotation.z=e*.65;for(let e=0;e<6;e++){let t=Math.sin(e*tx),r=-Math.cos(e*tx);n(be,d,57*t,57*r,18,3,11,1).rotation.z=e*tx,y(be,75*t,73*r,19,32,29,26,`#141b1b`)(String(e+1))}r(be,T,0,0,20,51,6,8);let xe=new lf({color:0xbab8a9,emissive:4211261}),Se=r(be,xe,0,0,24,46,5,48),Ce=e.part(be,new yd(185,185),new X({map:se,color:0xff2210,transparent:!0,opacity:.75,depthWrite:!1,blending:2}),0,0,23);Ce.castShadow=!1,Ce.visible=!1;let we=new ua;be.add(we),r(we,u,0,0,29,41,9,48),r(we,E,0,0,34,37,4,48);let Te=w.clone(),Ee=new lf({color:0xa6bbc8,emissive:4608356});_(we,ce,0,-4,38,37,77,10),_(we,Te,0,-4,47,31,74,13),_(we,Ee,-11,-16,53.9,3,35,.6).castShadow=!1;let et=new X({color:0xe6e3d5});n(we,et,0,-27,54,6,28,2),n(we,et,0,-41,47,6,2,14),r(we,T,0,0,54,6,2,16),n(we,d,0,0,55,10,2,1).rotation.z=-.6;let tt=x2.lever,nt={x:tt.x,y:tt.y+50},rt=t(...m(nt.x,nt.y),0);{let t=e.locate(e.desk,nt.x+50,nt.y).x-e.locate(e.desk,nt.x-50,nt.y).x;rt.scale.setScalar(tt.w/130*(t/100))}let it=new em(0xffffff,0,0,.25,.55,0);it.position.set(-100,220,900),it.target.position.set(0,0,120),rt.add(it,it.target),_(rt,ce,0,0,3,142,108,12),_(rt,c,0,0,10,138,104,9);for(let e of[-1,1]){for(let t of[-1,1])r(rt,T,e*55,t*39,16,6,4,6);_(rt,T,e*47,0,25,21,46,22),r(rt,T,e*47,0,36,23,21,32).rotation.y=Math.PI/2}r(rt,w,0,0,36,12,120,32).rotation.y=Math.PI/2;let R=new ua;rt.add(R),R.position.z=36,r(R,ce,0,0,0,20,71,32).rotation.y=Math.PI/2,r(R,new lf({color:0xc2cacc,emissive:5331045,specular:6711396,shininess:32}),0,0,66,10,110,24);let at=new lf({color:0xa54634,emissive:5381653,specular:4796971,shininess:20}),ot=new iu;ot.moveTo(-12,103),ot.lineTo(-14,118),ot.quadraticCurveTo(-15,132,-33,132),ot.lineTo(-57,130),ot.quadraticCurveTo(-64,130,-64,137),ot.lineTo(-64,150),ot.quadraticCurveTo(-64,157,-56,157),ot.lineTo(56,157),ot.quadraticCurveTo(64,157,64,150),ot.lineTo(64,137),ot.quadraticCurveTo(64,130,57,130),ot.lineTo(33,132),ot.quadraticCurveTo(15,132,14,118),ot.lineTo(12,103),ot.closePath();let st=new hd(ot,{depth:17,bevelSize:4,bevelThickness:5,bevelSegments:4,curveSegments:8}).translate(0,0,-8.5).rotateX(Math.PI/2);e.part(R,st,at,0,0,0);let z=new iu;z.moveTo(-55,-5),z.lineTo(17,-5),z.lineTo(9,-2),z.lineTo(-34,-1),z.lineTo(-50,1),z.closePath();let ct=new lf({color:0xf8b598,emissive:0x9f5141,side:2});e.part(R,new bd(z),ct,0,0,161.3).castShadow=!1;let B=new lf({color:9651253,emissive:6303013,shininess:28}),V=x2.slider,lt=v(...m(V.x,V.y),324,206);h(lt,V.x,V.y,324,206,V.length+60,206);let ut=[`slider`,`slider2`].map((t,r)=>{let i=r?62:-34,a=i-35;for(let e=0;e<=20;e++){let t=e%5==0,r=t?15:7;n(lt,f,ex+(e/20-.5)*E8,a-r/2,16,t?3:1.5,r,2)}n(lt,f,ex,a,16,E8,2,2);let o=r?new lf({color:5211037,emissive:2441813}):B;_(lt,u,ex,i,13,257,29,5);for(let e of[-1,1])n(lt,T,ex,i+e*11,18,251,4,7),n(lt,E,ex+e*125,i,19,5,21,9);let s=document.createElement(`canvas`);s.width=s.height=96,w8(s.getContext(`2d`),r?`bubbles`:`syringe`,96,96);let c=new tl(s);c.flipY=!1,c.colorSpace=fn,e.part(lt,new yd(36,36),new X({map:c,transparent:!0,alphaTest:.2}),ex-E8/2-36,i,19).castShadow=!1;let l=_(lt,re,ex,i,24,36,48,8),d=new iu;d.moveTo(-17,3),d.lineTo(-17,20),d.quadraticCurveTo(0,10,17,20),d.lineTo(17,3),d.closePath();let p=new hd(d,{depth:45,bevelSize:1,bevelThickness:1,bevelSegments:1}).rotateX(Math.PI/2);e.part(l,p,w,0,22.5,0);for(let e of[-1,1])n(l,o,e*14,0,20,5,43,3),n(l,T,e*8,0,17,2,39,2);return n(l,f,0,0,16,3,46,2),{kind:t,handle:l}});function dt(e){N[e].until=performance.now()+130;let t=x8[e];a.panelInput({kind:`digit`,digit:t})}let ft={key:`numpad`,button:`buttons`,drug:`drugs`,knob:`knob`,slider:`slider`,lever:`lever`},pt=by(e.view);function mt(t){let n=_t(t);if(n||!(`pointerType`in t)||!C(t)||t.type!==`pointerdown`||e.flow.blocking||a.controlsLocked)return ht(n);for(let e of[2,4,6,8])for(let n=0;n<8;n++){let r=n*Math.PI/4,i=_t({clientX:t.clientX+e*Math.cos(r),clientY:t.clientY+e*Math.sin(r)});if(i)return ht(i)}}function ht(t){if(!(a.controlsLocked||e.flow.blocking)&&!(t?.kind===`lever`&&(!a.loop.panel.lever||St>0))&&(t?.kind!==`drug`||t.index!==2||a.neutralizerReady())&&!(t?.kind===`button`&&a.loop.neutral.used))return t&&a.deviceUnlocked(ft[t.kind])?t:void 0}let gt=new xm;function _t(t){if(e.flow.blocking)return;let n=g(S,s(t,S.scale.z*48));if(n){let e=N.findIndex(({cap:e,width:t})=>Math.abs(n.x-e.position.x)<=t/2&&Math.abs(n.y-e.position.y)<=31);if(e>=0)return{kind:`key`,index:e}}let r=g(te,s(t,te.scale.z*44));if(r&&r.y>=ne-38&&r.y<=ne+32){let e=ue.findIndex(({x:e})=>Math.abs(r.x-e)<=33);if(e>=0)return{kind:`button`,index:e}}let i=g(fe,s(t,fe.scale.z*46));if(i){let e=he.findIndex(({x:e})=>Math.hypot(i.x-e,i.y)<=36);if(e>=0)return{kind:`drug`,index:e}}let a=g(be,s(t,be.scale.z*40));if(a&&Math.hypot(a.x,a.y)<=91)return{kind:`knob`};let o=g(lt,s(t,lt.scale.z*38));if(o&&Math.abs(o.y)<=94&&Math.abs(o.x-ex)<=138)return{kind:`slider`,rail:ut[o.y<0?0:1].kind,x:o.x-ex};if(rt.visible){let{x:n,y:r}=cy(t.clientX,t.clientY);if(gt.setFromCamera(new K(2*n/ry-1,1-2*r/iy),e.view.camera),gt.intersectObject(R).length)return{kind:`lever`}}}function vt(e,t,n=!1){if((t=G.clamp(t,0,1))!==a.loop.panel[e]){if(e===`slider2`){let r=!n&&xt?.kind===e?xt:void 0,i=performance.now(),o=n?i-bt<250:r?.moved;n&&(bt=i),r&&(r.moved=!0),a.panelInput({kind:e,value:t,continuing:o})}else a.panelInput({kind:e,value:t})}}let yt=a.loop.panel,bt=-1/0,xt,St=0,Ct=new Map,wt,Tt,Et;function en(e){C(e)&&Tt?.pointerId===e.pointerId&&(Tt=void 0),Et?.pointerId===e.pointerId&&(Et=void 0),xt?.id===e.pointerId&&(xt=void 0),wt===e.pointerId&&(wt=void 0,yt.drugHeld=-1);let t=Ct.get(e.pointerId);Ct.delete(e.pointerId),t!==void 0&&!Array.from(Ct.values()).includes(t)&&(yt.held[t]=!1)}function tn(){(yt!==a.loop.panel||e.flow.blocking||!Tt||Et?.kind!==`knob`||a.loop.dialUntil===null)&&(Et=void 0);for(let e of Ct.values())yt.held[e]=!1;Ct.clear(),wt=void 0,yt.drugHeld=-1,xt=void 0,e.flow.blocking&&(Tt=void 0),yt=a.loop.panel}window.addEventListener(`blur`,()=>{Tt=void 0,tn()}),o.addEventListener(`pointerup`,e=>{xt?.kind===`lever`&&nn(e),en(e)}),o.addEventListener(`pointercancel`,en),o.addEventListener(`lostpointercapture`,en),o.addEventListener(`pointerenter`,e=>{Tt=e}),o.addEventListener(`pointerleave`,()=>{Tt=void 0}),o.addEventListener(`pointermove`,e=>{Tt=e,nn(e)});function nn(t){if(xt?.id!==t.pointerId||e.flow.blocking||a.controlsLocked||yt!==a.loop.panel)return;if(xt.kind===`lever`){xt.pull=G.clamp((cy(t.clientX,t.clientY).y-xt.startY)/40,0,1),xt.pull>=1&&(xt=void 0,St=.45,a.panelInput({kind:`lever`,up:!1}));return}let n=g(lt,s(t,lt.scale.z*38));n&&vt(xt.kind,.5+(n.x-ex-xt.offset)/E8)}o.addEventListener(`pointerdown`,e=>{yt!==a.loop.panel&&tn(),Tt=e;let t=mt(e);if(t&&(e.button===0||t.kind===`knob`&&e.button===2)&&(e.preventDefault(),!(t.kind===`lever`&&(xt||St>0)||t.kind===`slider`&&xt||t.kind===`drug`&&wt!==void 0))){if(o.setPointerCapture(e.pointerId),e.pointerType!==`touch`){let n=e.pointerId;switch(t.kind){case`lever`:Et={pointerId:n,kind:`lever`,anchor:R,z:144};break;case`knob`:Et={pointerId:n,kind:`knob`,anchor:we,z:47};break;case`slider`:Et={pointerId:n,kind:`slider`,anchor:ut.find(e=>e.kind===t.rail).handle,z:15};break;default:Et={pointerId:n,kind:`button`,anchor:(t.kind===`key`?N:t.kind===`drug`?he:ue)[t.index].cap,z:0}}}switch(t.kind){case`lever`:xt={id:e.pointerId,kind:`lever`,startY:cy(e.clientX,e.clientY).y,pull:0},a.events.emit(`fx`,{key:`leverGrip`});break;case`key`:dt(t.index);break;case`knob`:a.panelInput({kind:`knob`,value:(yt.knob+1)%6});break;case`drug`:wt=e.pointerId,yt.drugHeld=t.index,he[t.index].until=performance.now()+110,a.panelInput({kind:`drug`,index:t.index});break;case`button`:Ct.set(e.pointerId,t.index),yt.held[t.index]=!0,a.panelInput({kind:`button`,index:t.index});break;case`slider`:{let{rail:n,x:r}=t,i=r-(yt[n]-.5)*E8,a=Math.abs(i)<=(C(e)?36:22);xt={id:e.pointerId,kind:n,offset:a?i:0},a||vt(n,.5+r/E8)}}}}),o.addEventListener(`contextmenu`,e=>{(a.loop.dialUntil!==null||mt(e)?.kind===`knob`)&&e.preventDefault()}),o.addEventListener(`wheel`,e=>{let t=mt(e);t?.kind===`slider`&&(e.preventDefault(),vt(t.rail,a.loop.panel[t.rail]-Math.sign(e.deltaY)*.01,!0))},{passive:!1}),window.addEventListener(`keydown`,t=>{if(a.intro||e.flow.blocking||a.controlsLocked||t.ctrlKey||t.altKey||t.metaKey||t.isComposing||b8())return;let n=x8.indexOf(t.key);n<0||(t.preventDefault(),t.repeat||dt(n))}),e.register(p(`asset.lever`),rt,`입력장치`),e.register(p(`asset.slider`),lt,`입력장치`),e.register(p(`asset.knob`),be,`입력장치`),e.register(p(`asset.senses`),te,`입력장치`),e.register(p(`asset.drugs`),fe,`입력장치`),e.register(p(`asset.keypad`),S,`입력장치`);let rn=1.6,an=e=>Math.min(1,Math.max(0,e)),on=e=>e*e*(3-2*e),sn=e=>1+2.2*(e-1)**3+1.2*(e-1)**2,cn=Object.entries({numpad:[S,306,354],buttons:[te,I,116],drugs:[fe,I,de.h],knob:[be,200,200],lever:[rt,150,114],slider:[lt,324,206]}).map(([n,[r,i,o]])=>{let s=r.position.z,l=t(r.position.x,r.position.y,s);r.parent.add(l),l.rotation.copy(r.rotation),l.scale.copy(r.scale);let u=()=>{let e=new ua;return l.add(e),e},f=u();_(f,d,0,0,-3,i,o,2);let p=[-1,1].map(e=>{let t=u(),n=(i-9)/2;return _(t,c,0,0,-1,n,o-6,4),{leaf:t,side:e,home:e*(n+3)/2,travel:i/2+4}}),m=()=>a.deviceUnlocked(n),h=+!!m();return t=>{let i=+!!m();if(a.intro&&(h=i),i>h&&e.flow.blocking)return;i>h?h=Math.min(1,h+t/rn):i<h&&(h=Math.max(0,h-t/(rn*.6)));let o=on(an(h/.45)),c=h>=1?1:sn(an((h-.35)/.65));for(let e of p)e.leaf.position.x=e.home+e.side*o*e.travel,e.leaf.position.z=-o*o*32,e.leaf.visible=o<.999;f.visible=c<.999,r.visible=c>.01,r.position.z=s-(1-c)*(n===`lever`?340:120)*r.scale.z}}),ln,un=.8;R.rotation.x=un;let dn=0;return a.events.on(`panel`,e=>{e.kind===`knob`&&(dn=.15)}),a.events.on(`loopStart`,()=>{dn=0,a.intro&&(St=0,R.rotation.x=un)}),(t,n)=>{for(let e of cn)e(t);(yt!==a.loop.panel||e.flow.blocking||a.controlsLocked)&&tn(),it.intensity=5*e.view.introAmount,(e.view.introAmount||e.view.deathFade.lever)&&it.target.getWorldPosition(e.view.leverFocus);let r=!xt&&Tt?_t(Tt):void 0,i=ht(r);e.view.room.heroine.drugHover=i?.kind===`drug`,e.view.room.heroine.leverHover=i?.kind===`lever`||xt?.kind===`lever`;let o=xt?xt.kind:i?.kind===`slider`?i.rail:void 0;Se.material=i?.kind===`knob`?b:xe,_e.rotation.x=G.damp(_e.rotation.x,a.neutralizerReady()?1.56:0,22,t);let s=a.loop.panel;if(s.numpad!==ln){let e=s.numpad.padStart(4,`_`);D.forEach((t,n)=>t(e[n])),ln=s.numpad}let c=performance.now();N.forEach(({cap:e,trim:t,until:n},r)=>{e.position.z=48-14*(1-G.smoothstep(c,n-72,n+40)),t.material=i?.kind===`key`&&i.index===r?b:d}),he.forEach(({cap:e,trim:t,paint:n,skirt:r,until:o},l)=>{t.material=o-c>35?x:i?.kind===`drug`&&i.index===l?b:le;let u=s.drugHeld===l||c<o;e.position.z=u?29:46;let d=l===2?a.neutralLight:a.drugStrength(l)/100;n.emissiveIntensity=d*.33,d?n.color.setHex(O[l]).multiplyScalar(d):n.color.setHex(2764856),r.color.copy(n.color).multiplyScalar(.65),r.emissive.copy(n.emissive).multiplyScalar(d*.08)}),ue.forEach(({cap:e,trim:t,m:n,halo:r},a)=>{t.material=i?.kind===`button`&&i.index===a?b:d;let o=s.senses[a];e.position.z=48-(s.held[a]?16:o?8:0),r.visible=o,n.emissiveIntensity=o?1.1:0});let l=a.leverBlink&&!e.flow.blocking,u=a.intro?n:a.loop.time,f=l&&Math.sin(u*15)>0,p=i?.kind===`lever`||xt?.kind===`lever`;at.emissive.setHex(f?0xdf4123:p?9058596:5381653),at.emissive.r+=e.view.alarmLight.r*.12;let m=xt?.kind===`lever`?xt:void 0,h=m?un-m.pull*.55:s.lever&&St<=0?un:-.75;R.rotation.x=G.damp(R.rotation.x,h,m?45:14,t),St=Math.max(0,St-t);let{dialUntil:g,time:_}=a.loop,v=g===null?0:1-(g-_)/r2.dial.stepSeconds,y=nx(a,e.flow.blocking||e.view.deathFade.dim>0);xe.color.setHex(y?0xff2211:0xbab8a9),xe.emissive.setHex(y?0xff1600:4211261),Te.emissive.setHex(g===null?1118994:3428433),et.color.setHex(y||g!==null?0xffffff:0xe6e3d5),Ce.visible=y,g!==null&&(dn=0);let S=1-dn/.15;we.rotation.z=(s.knob+v)*tx+.055*Math.sin(2*Math.PI*S)*(1-S),dn=Math.max(0,dn-t);for(let{kind:e,handle:t}of ut)t.position.x=ex+(s[e]-.5)*E8,t.material=o===e?b:re;pt(t,e.flow.blocking?void 0:xt?.kind===`lever`?`lever`:o?`slider`:a.loop.dialUntil!==null||r&&!i?`disabled`:i?.kind===`lever`||i?.kind===`knob`?i.kind:i?`button`:`arrow`,Tt,Et,g===null?1:v)}}var ix=`M12 3a9 9 0 1 1 0 18a9 9 0 1 1 0-18Z`,ax=`M12 8a4 4 0 1 1 0 8a4 4 0 1 1 0-8Z`,ox={"○":ix,"◐":ix,"▵":`M12 6L20 19H4Z`,"◎":ix+ax,"⊖":ix+`M7 12h10`,"@":ax+`M16 8v6c0 6 6 3 6-2a10 10 0 1 0-6 9`,"△":`M12 3L22 20H2Z`,Ш:`M4 4V20H20V4M12 4V20`,"◡":`M3 9a9 9 0 0 0 18 0`,"⏻":`M12 2V11M6.5 5.5a9 9 0 1 0 11 0`,"↺":`M4 11A8.5 8.5 0 1 1 6 18M3 4V11H10`,"✱":`M12 2V22M2 12H22M5 5L19 19M5 19L19 5`,"▯":`M5 3H19V21H5Z`,"□":`M4 4H20V20H4Z`,"♡":`M12 21L4 13C-2 6 7 0 12 7C17 0 26 6 20 13Z`,"═":`M3 9H21M3 15H21`,"∿":`M2 12C5 1 9 1 12 12S19 23 22 12`,"≈":`M3 10C10 2 14 16 21 8M3 17C10 9 14 23 21 15`,"◊":`M12 2L20 12L12 22L4 12Z`,"⌜":`M5 18V5H18`,"⌟":`M6 19H19V6`,"✕":`M5 5L19 19M5 19L19 5`,"#":`M10 3L6 21M18 3L14 21M4 9H21M3 15H20`,_:`M5 19H19`,0:`M6 3H18V21H6Z`,1:`M7 8L12 3V21M7 21H17`,2:`M6 3H18V12H6V21H18`,3:`M6 3H18V21H6M8 12H18`,4:`M6 3V13H18M18 3V21`,5:`M18 3H6V12H18V21H6`,6:`M18 3H6V21H18V12H6`,7:`M6 3H18L10 21`,8:`M6 3H18V21H6ZM6 12H18`,9:`M18 12H6V3H18V21H6`},sx={"●":ix,"·":ax,"◐":`M12 3V21A9 9 0 0 1 12 3Z`,"■":`M3 3H21V21H3Z`,"▮":`M4 2H20V22H4Z`,"▲":`M12 3L23 21H1Z`,"▼":`M12 21L23 3H1Z`,"▶":`M4 2L21 12L4 22Z`,"◀":`M20 2L3 12L20 22Z`,"◆":`M12 1L23 12L12 23L1 12Z`,"∴":`M12 2a3 3 0 1 0 0 6a3 3 0 1 0 0-6M5 14a3 3 0 1 0 0 6a3 3 0 1 0 0-6M19 14a3 3 0 1 0 0 6a3 3 0 1 0 0-6`},cx=new Map;function lx(e){let t=cx.get(e);return t||(t=new Path2D(e),cx.set(e,t)),t}function ux(e,t,n,r,i){if(!t)return;let a=t.length*24-(t.match(/ /g)?.length??0)*14,o=Math.min(i/24,180/a);e.save(),e.translate(n-a*o/2,r-12*o),e.scale(o,o),e.strokeStyle=e.fillStyle,e.lineWidth=2.8,e.lineJoin=e.lineCap=`round`;for(let n of t)n===` `?e.translate(10,0):(sx[n]&&e.fill(lx(sx[n])),ox[n]&&e.stroke(lx(ox[n])),e.translate(24,0));e.restore()}var dx=[`⊖`,`@`,`△`,`Ш`,`◡`],fx=(e,t=6)=>`▮`.repeat(Math.round(e*t))+`▯`.repeat(t-Math.round(e*t));function px(e,t,n){let{chip:r,dialUntil:i,panel:a}=e.game.loop;return r.prompt?[`#`,`▶ `+r.prompt+` ◀`]:i===null?t&&(t.kind!==`drug`||n<2)?mx(t,e):[`_`,``]:mx({kind:`knob`,value:(a.knob+1)%6},e)}function mx(e,t){let n=t.game.loop,r=n.panel;switch(e.kind){case`lever`:return[`⏻`,e.up?`▲`:`▼ ↺`];case`slider`:return[e.value>.02?`✱⌟ ◐⌟`:`✱ ◐`,fx(e.value)];case`slider2`:return[e.value>.02?`✱⌜ ◐⌟`:`✱ ◐`,fx(e.value)];case`knob`:{let t=`●`.repeat(e.value+1)+`○`.repeat(5-e.value);return[e.value===n.script.calm?`♡═ ∿⌜`:e.value===r2.dial.raceIndex?`◎ ▵`:`◎ ·`,t]}case`button`:{let t=r.senses[e.index];return[`${dx[e.index]} ${t?`■`:`□`}`,``]}case`drug`:return e.index===0?[`∴`,`✱⌟ ≈⌟`]:e.index===1?[`◆`,`◐⌜ ≈⌜`]:n.neutral.used?[`◊ ✱⌟`,`······`]:[`◊`,`✕`];case`digit`:return[`#`,(r.numpad||`_`).padEnd(4,`_`)]}}var hx={psi:.2,consciousness:.8,hr:80,bpSys:110},gx={meters:2.2,vitals:1.6};function _x(e){let t,n={...hx};return e.events.on(`rollback`,({reason:r})=>{if(n={...hx},r===`overload`||r===`collapse`){let{psi:r,consciousness:i}=e.loop.readouts;t={psi:r,consciousness:i},Object.assign(n,t)}}),(r,i)=>{let{readouts:a,time:o}=e.loop;if(i!==void 0){for(let e of[`psi`,`consciousness`,`hr`,`bpSys`])hx[e]=G.lerp(n[e],a[e],i);return}let s=G.damp;hx.hr=s(hx.hr,a.hr,gx.vitals,r),hx.bpSys=s(hx.bpSys,a.bpSys,gx.vitals,r),t&&o<-.8?Object.assign(hx,t):(hx.psi=t||a.psi>=.9?a.psi:s(hx.psi,a.psi,gx.meters,r),hx.consciousness=t||a.consciousness<=.1?a.consciousness:s(hx.consciousness,a.consciousness,gx.meters,r),t=void 0)}}function vx(...e){return()=>{}}function yx(e,t,n,r,i=1){let a=document.createElement(`canvas`);a.width=t,a.height=n;let o=new tl(a);o.flipY=!1,o.colorSpace=fn,o.minFilter=L,o.generateMipmaps=!1;let s=new Z(new yd(t,n,i,i),new X({map:o,alphaTest:.5}));s.position.z=r,e.add(s);let c=a.getContext(`2d`);return{c,text:function(e,t,n,r,i){c.fillStyle=i,c.textAlign=`center`,c.font=`bold `+r+`px KPTungkeun, monospace`,c.fillText(e,t,n)},map:o,plane:s}}function bx(e){return e.intro?-1/0:e.loop.openingElapsed??1/0}var xx=G.smoothstep,Sx=[{id:`start1`,at:.5,stages:[0],maxLoop:1,actor:`fisher`,key:`dialogue.start1`},{id:`start2`,at:3.1,stages:[0],maxLoop:1,actor:`shelley`,key:`dialogue.start2`},{id:`restart1`,at:.3,stages:[0],afterRollback:!0,actor:`shelley`,key:`dialogue.restart1`},{id:`restart2`,at:.3,stages:[1],afterRollback:!0,actor:`shelley`,key:`dialogue.restart2`},{id:`restart3`,at:.3,stages:[2],afterRollback:!0,actor:`shelley`,key:`dialogue.restart3`},{id:`restart4`,at:.3,stages:[3],afterRollback:!0,actor:`shelley`,key:`dialogue.restart4`},{id:`restart5`,at:.3,stages:[4],afterRollback:!0,actor:`shelley`,key:`dialogue.restart5`},{id:`exit1`,at:2,stages:[4],conversation:!0,actor:`shelley`,key:`dialogue.exit1`},{id:`exit2`,at:7,stages:[4],conversation:!0,actor:`fisher`,key:`dialogue.exit2`},{id:`exit3`,at:12,stages:[4],conversation:!0,actor:`shelley`,key:`dialogue.exit3`},{id:`exit4`,at:17,stages:[4],conversation:!0,actor:`fisher`,key:`dialogue.exit4`},{id:`exit5`,at:23,stages:[4],conversation:!0,actor:`shelley`,key:`dialogue.exit5`}].map(e=>({...e,get speaker(){return p(e.actor)},get text(){return p(e.key).replaceAll(`
`,` `)}})),Cx=new WeakMap;function wx(e,t){let{loop:n,memory:r}=e;if(n.ended||e.reading)return;let i=Cx.get(e);i?.tick(t),n.openingElapsed!==void 0&&(n.openingElapsed+=t,n.heard.has(`start2`)&&n.openingElapsed>=7.1&&!i?.speaking?.()&&(n.openingElapsed=void 0));for(let t of Sx){if((n.openingElapsed??n.time)<t.at||n.heard.has(t.id))continue;if(i?.speaking?.())break;if(t.conversation&&!e.conversation||t.afterRollback||t.stages&&!t.stages.includes(r.stage)||r.loop<(t.minLoop??1)||t.maxLoop!==void 0&&r.loop>t.maxLoop||t.requiresClue&&!r.clues.has(t.requiresClue))continue;let a=Tx(e,t);i?.show(t,a.filter(e=>e<r.loop))}}function Tx({loop:e,memory:t},n){e.heard.add(n.id);let r=t.heardIn[n.id]??=[];return r.includes(t.loop)||r.push(t.loop),n.grantsClue&&t.clues.add(n.grantsClue),r}function Ex(e){if(!e.loop.retried)return;let t=Sx.find(t=>t.afterRollback&&t.stages?.includes(e.memory.stage));if(t&&!e.loop.heard.has(t.id))return Tx(e,t),t}var e5=e=>Math.max(0,Math.min(1,e));function t5(e,t){let{loop:n}=e,r=n.readouts;if(e.intro||n.ended||n.time<0)return;if(e.conversation){r.ecgPhase+=t*r.hr/60;return}let i=n.panel,a=e.memory.stage,o=Math.max(0,n.time),s=t>0,c=e=>e/100*t,l=n.neutral,u=r2.drugs.neutral,d=r2.senses,f=u8(e.memory.stage).has(`buttons`)&&!l.used,p=f?i.senses.filter(Boolean).length:0,m=f?i.senses.length-p:0;if(s&&l.active){let e=l.holdUntil>=0?l.holdUntil:o+(u.peak-r.psi*100)/u.rise+u.holdSeconds,i=Math.max(0,Math.min(t,e+u.peak/u.fall-o)),a=u.bpTarget-n.base.bp;n.base.bp+=Math.sign(a)*Math.min(Math.abs(a),u.bpRate*i)}else s&&f&&(n.base.bp+=(d.on.bp*p+d.off.bp*m)*t);let h=r2.dial,g=i.knob===n.script.calm,_=i.knob===h.raceIndex,v=n.script.stimulus;s&&v&&!l.used&&(v.elapsed=Math.min(v.duration,v.elapsed+t));let y=v&&!l.used?v.duration>0?v.elapsed/v.duration:1:0,b=m*19*y;if(v){if(l.used)v.value=0;else if(a===2&&_){let e=Math.max(0,h.raceCap-n.base.hr);v.value=b<=v.value?b:Math.min(b,Math.max(v.value,e))}else v.value=b}let x=v?v.value:0;if(s){if(_){let e=Math.max(0,Math.min(h.raceCap-(n.base.hr+x),h.raceRate*t));n.base.hr+=e,n.script.dialGain+=e}else{let e=n2.start.hr-n.base.hr;n.base.hr+=Math.sign(e)*Math.min(Math.abs(e),h.restRate*t)}}let S=0,C=0;if(s&&n.script.ramps.length)for(let e=n.script.ramps.length-1;e>=0;e--){let r=n.script.ramps[e],i=Math.min(t,r.remaining),o=r.hr*i;a===2&&_&&o>0?n.base.hr+=Math.max(0,Math.min(h.raceCap-(n.base.hr+x),o)):n.base.hr+=o,n.base.bp+=r.bp*i,S+=r.psi*i,C+=r.consciousness*i,r.remaining-=i,r.remaining<=1e-9&&n.script.ramps.splice(e,1)}let w=e=>n2.jitter.amp*Math.sin(o/n2.jitter.period*Math.PI*2+e),T=n.script.jitter?n.script.jitter*Math.sin(o*2*Math.PI+.7):w(.7);r.hr=Math.max(0,Math.min(300,Math.round(n.base.hr+x+(g||_?0:T)))),r.bpSys=Math.max(0,Math.min(300,Math.round(n.base.bp+w(2.1)))),r.ecgPhase+=t*Math.max(20,r.hr)/60,r.ecgNoise=l.zeroEcg?0:Math.min(1,n2.start.ecgNoise+(g?h.calmEcg:0)+n.ecgBump);let E=a<1?`ok`:i2(r.hr,n2.hr),D=a<2?`ok`:i2(r.bpSys,n2.bp);if(s){let s=r.psi,f=n2.always.runaway+n.script.surge,h=-n2.always.consciousness;n.script.jitter&&!g&&!_&&(f+=r2.unmatchedDial[a]),E!==`ok`&&(f+=n2.hr.warnRunaway[a]),E===`severe`&&(h-=n2.hr.severeConsciousness[a]),D!==`ok`&&(f+=n2.bp.warnRunaway[a]),D===`severe`&&(h-=n2.bp.severeConsciousness[a]),f+=r2.sedativeSlider.runaway*i.slider+r2.oxygenSlider.runaway*i.slider2,h+=r2.sedativeSlider.consciousness*i.slider+r2.oxygenSlider.consciousness*i.slider2,f+=d.on.runaway*p+d.off.runaway*m+(l.done?u.doneRunaway:0);let v=r2.numpad,y=n.chip;y.prompt&&(f+=v.pendingRunaway);let b=Ty(e.memory.loop),x=c(f)+S/100,w=c(h)+C/100;if(r.psi=e5(s+x*(x>0?1-b:1)),r.consciousness=e5(r.consciousness+w*(w<0?1-b:1)),l.active){let e=u.peak/100;if(l.holdUntil<0){let n=Math.max(0,e-s)*100/u.rise;r.psi=Math.min(e,s+u.rise*t/100),n<=t+1e-9&&(l.holdUntil=o+n+u.holdSeconds)}if(l.holdUntil>=0){let n=Math.max(0,o+t-l.holdUntil);l.falling=o+t>=l.holdUntil;let i=u.peak/u.fall;if(n>=i-1e-9){l.active=!1,l.falling=!1,l.done=!0,l.zeroEcg=!0;let e=Math.max(0,n-i);r.psi=e5((f+u.doneRunaway)/100*e*(1-b))}else r.psi=Math.max(0,e-u.fall*n/100)}}y.disabled&&(r.psi=v.fixedAfterCode/100),l.zeroEcg&&(r.ecgNoise=0)}r.alarm=E===`severe`||D===`severe`||r.psi>=.8||r.consciousness<=.2?`danger`:E!==`ok`||D!==`ok`?`warn`:`normal`,r.condition=r.consciousness<=.25?`coma`:r.alarm===`normal`?`stable`:`distress`}function n5(e,t){let n=e.loop;if(e.intro||n.ended||n.openingElapsed!==void 0)return;let r=Math.min(30,n.time+t);do{let t=d2(e),i=Math.min(r,n.dialUntil??r,t?30-t.left:r,n.time<0?0:r),a=Math.max(0,i-n.time);t5(e,a),r5(e,a)}while(e.loop===n&&!n.ended&&n.time<r-1e-9)}function r5(e,t){let n=e.loop;if(n.ended||e.intro||n.openingElapsed!==void 0)return;let r=Math.min(30,n.time+t);if(e.conversation)n.time=r;else{if(n.dialUntil!==null&&n.dialUntil<=r+1e-9&&(n.time=n.dialUntil,m2(e,i5(e)+1e-9),e.finishDial()),n.time=r,m2(e,i5(e)-1e-9),n.readouts.psi>=1)return e.rollback(`overload`);if(n.readouts.consciousness<=0)return e.rollback(`collapse`)}r>=30-1e-9&&(n.time=30,function(e){let t=Cx.get(e);return t?!!t.pending?.()||e.conversation&&Sx.some(t=>t.conversation&&!e.loop.heard.has(t.id)):!1}(e)||f8(e))}function i5(e){return Math.min(30,Math.max(0,30-e.loop.time))}var a5=31,o5=128,s5=76,c5=34,l5=1,u5=100,d5=160;function f5(e,t){switch(e.beginPath(),t){case`0`:e.ellipse(50,80,35,64,0,0,Math.PI*2);break;case`1`:e.moveTo(34,32),e.lineTo(52,14),e.lineTo(52,146);break;case`2`:e.arc(50,46,33,Math.PI*1.02,Math.PI*2.22),e.lineTo(15,146),e.lineTo(87,146);break;case`3`:e.moveTo(19,16),e.lineTo(83,16),e.lineTo(45,70),e.arc(50,106,37,-1.7,2.6);break;case`4`:e.moveTo(68,146),e.lineTo(68,14),e.lineTo(13,106),e.lineTo(90,106);break;case`5`:e.moveTo(84,16),e.lineTo(27,16),e.lineTo(22,74),e.arc(50,106,37,-2.3,2.6);break;case`6`:e.moveTo(75,15),e.quadraticCurveTo(22,46,15,108),e.moveTo(86,108),e.arc(51,108,35,0,Math.PI*2);break;case`7`:e.moveTo(13,16),e.lineTo(88,16),e.lineTo(40,146);break;case`8`:e.moveTo(78,45),e.arc(50,45,28,0,Math.PI*2),e.moveTo(86,110),e.arc(50,110,36,0,Math.PI*2);break;case`9`:e.moveTo(84,52),e.arc(50,52,34,0,Math.PI*2),e.moveTo(84,54),e.quadraticCurveTo(80,112,28,146)}}function p5(e,t){let n=document.createElement(`canvas`);n.width=e,n.height=t;let r=new tl(n);return r.flipY=!1,r.colorSpace=fn,{c:n.getContext(`2d`),map:r}}function m5(e,t,n,r,i){e.save();let a=Math.min(n/124,r/184);e.translate((n-u5*a)/2,(r-d5*a)/2),e.scale(a,a),e.lineCap=`round`,e.lineJoin=`round`,e.lineWidth=i/a,f5(e,t),e.stroke(),e.restore()}var h5=(()=>{let e=p5(128,192);{let{c:t}=e;t.fillStyle=`#100a06`,t.fillRect(0,0,128,192),t.strokeStyle=`rgba(120,104,88,0.55)`,t.lineWidth=1.2;for(let e=6;e<128;e+=7)t.beginPath(),t.moveTo(e,4),t.lineTo(e,188),t.stroke();for(let e=6;e<192;e+=7)t.beginPath(),t.moveTo(4,e),t.lineTo(124,e),t.stroke();t.strokeStyle=`rgba(150,130,110,0.8)`,t.lineWidth=3,t.strokeRect(3,3,122,186)}let t=p5(128,192);{let{c:e}=t;e.strokeStyle=`rgba(120,96,72,0.55)`;for(let t of[`8`,`0`,`3`,`6`])m5(e,t,128,192,2.2)}let n=p5(32,128);{let e=n.c.createLinearGradient(0,0,32,0);e.addColorStop(0,`rgba(255,255,255,0)`),e.addColorStop(.4,`rgba(255,246,226,0.75)`),e.addColorStop(.6,`rgba(255,246,226,0.2)`),e.addColorStop(1,`rgba(255,255,255,0)`),n.c.fillStyle=e,n.c.fillRect(0,4,32,120)}let r=p5(128,160);{let e=r.c.createRadialGradient(64,80,6,64,80,72);e.addColorStop(0,`rgba(255,130,40,0.5)`),e.addColorStop(.5,`rgba(255,80,10,0.16)`),e.addColorStop(1,`rgba(255,60,0,0)`),r.c.fillStyle=e,r.c.fillRect(0,0,128,160)}let i={transparent:!0,depthWrite:!1,blending:2};return{mesh:new X({map:e.map}),ghosts:new X({map:t.map,transparent:!0,depthWrite:!1}),streak:new X({map:n.map,...i,opacity:.35}),halo:new X({map:r.map,...i}),glass:new lf({color:0xe8c79a,transparent:!0,opacity:.17,shininess:140,specular:0xffffff,side:2,depthWrite:!1}),getter:new lf({color:3814704,shininess:200,specular:0xd8d0c0,transparent:!0,opacity:.85}),mica:new lf({color:0xd9d2c2,shininess:40,flatShading:!0}),rod:new lf({color:9077882,shininess:80,flatShading:!0}),brass:new lf({color:0xc29545,shininess:70,specular:8020024,flatShading:!0}),bakelite:new lf({color:1183243,shininess:30,flatShading:!0}),back:new lf({color:789e3,shininess:8}),neonCore:new X({color:0xffb36a})}})();function g5(e,t,n,r){let i=new ua;i.position.set(n,r,0),t.add(i);let a=e=>(e.rotation.x=Math.PI/2,e),o=(e,t,n,r,a,o)=>{let s=new Z(new yd(e,t),n);return s.position.set(r,a,o),i.add(s),s};a(e.disc(i,h5.bakelite,0,78,c5,37,22,20)),a(e.disc(i,h5.brass,0,66,c5,34,5,20)),a(e.disc(i,h5.bakelite,0,o5/2-3,c5,30,8,20)),o(a5*1.8,112,h5.mesh,0,0,22),o(a5*1.7,105.28,h5.ghosts,0,0,28);let s=p5(128,192),c=o(a5*1.7,105.28,new X({map:s.map,transparent:!0,depthWrite:!1}),0,0,c5),l=p5(128,192),u=new X({map:l.map,transparent:!0,depthWrite:!1,blending:2});o(a5*2.6,145.6,u,0,0,37);let d=h5.halo.clone();o(a5*4.4,o5*1.45,d,0,4,6);for(let t of[-58,58])a(e.disc(i,h5.mica,0,t,30,26,2,16));for(let t of[-24.18,a5*.78])e.box(i,h5.rod,t,0,28,2.5,118,2.5);let f=new Z(new ol(a5,a5,o5,24,1,!0),h5.glass);f.position.z=c5,i.add(f);let p=new Z(new Sd(a5,24,10,0,Math.PI*2,0,Math.PI/2),h5.glass);p.position.set(0,-64,c5),p.rotation.x=Math.PI,i.add(p);let m=new Z(new Sd(a5*.995,16,6,0,Math.PI*2,0,.55),h5.getter);m.position.set(0,-64,c5),m.rotation.x=Math.PI,i.add(m);let h=new Z(new sl(3.5,10,8),h5.glass);h.position.set(0,-98,c5),h.rotation.x=Math.PI,i.add(h),o(9,o5*.85,h5.streak,-19.22,-4,58.8);let g=p5(128,192),_=new X({map:g.map,transparent:!0,depthWrite:!1,blending:2}),v=o(a5*1.7,105.28,_,0,0,35),y=0,b=``,x=e=>{if(e===b)return;b&&(g.c.clearRect(0,0,128,192),g.c.drawImage(s.c.canvas,0,0),g.map.needsUpdate=!0,y=.08),b=e;let{c:t}=s;t.clearRect(0,0,128,192),t.strokeStyle=`rgba(255,92,18,0.9)`,m5(t,e,128,192,15),t.strokeStyle=`#ffa04a`,m5(t,e,128,192,9),t.strokeStyle=`#ffe9c8`,m5(t,e,128,192,3.6*l5),s.map.needsUpdate=!0;let n=l.c;n.clearRect(0,0,128,192),n.filter=`blur(9px)`,n.strokeStyle=`rgba(255,110,30,0.9)`,m5(n,e,128,192,26),n.filter=`none`,l.map.needsUpdate=!0},S=Math.random()*100;return{set:x,flicker:(e,t,n,r)=>{v.visible=y>0&&r>=1,_.opacity=.32*(y/.08)**2,y=Math.max(0,y-t),u.color.setScalar(n?1.34:1),S+=.013;let i=Math.sin(e*37+S*11)*Math.sin(e*13.1+S);d.opacity=h5.halo.opacity*r,u.opacity=(.82+.12*i)*r,c.material.opacity=(.93+.07*i)*(.13+.87*Math.min(1,r))}}}function _5(e,t,n,r=1){let i=new ua;i.position.set(t,n,0),i.scale.setScalar(r),e.dash.add(i),e.frame(i,384,210),e.chamfer(i,h5.back,0,20,2,364,180,6),e.box(i,e.mats.steel,0,94,8,368,4,22),e.chamfer(i,e.mats.iron,0,108,10,364,26,30);let a=[0,1,2,3].map(t=>{let n=-129+t*s5;return g5(e,i,t>=2?n+30:n,0)});for(let t of[-20,20]){let n=new Z(new Sd(9,14,10),h5.glass);n.position.set(0,t,26),i.add(n),e.disc(i,h5.neonCore,0,t,26,3.5,3,12);let r=new Z(new yd(48,48),h5.halo);r.position.set(0,t,7),i.add(r)}e.register(p(`asset.timer`),i,`출력장치`),e.view.instruments.nixie=i;let o=null,s=0;return e.game.events.on(`rollback`,({reason:t})=>{o=t===`timeout`?0:Math.ceil(i5(e.game)),s=o}),e.game.events.on(`loopStart`,()=>{e.game.intro&&(o=null)}),(t,n)=>{let r;e.game.intro?(o=null,r=0):e.view.deathFade.pull>=0?r=Math.round(s+(30-s)*e.view.deathFade.rewind):o!==null&&e.game.loop.time<-.8?r=o:(o=null,r=Math.ceil(i5(e.game)));let i=String(Math.floor(r/60)).padStart(2,`0`)+String(r%60).padStart(2,`0`),c=bx(e.game);a.forEach((a,s)=>{let l=function(e,t){let n=e-(.14+t*.088);return xx(n,0,.045)*(1+.26*(1-xx(n,.045,.16)))}(c,s);a.set(l>0?i[s]:`0`),a.flicker(n,t,r===1&&o===null&&!e.game.loop.ended,l)})}}function v5(e,t,n,r){let i=e.locate(t,n,r),a=e.locate(t,n+50,r),o=Math.hypot(a.x-i.x,a.y-i.y)/50,s=new ua;return s.position.set(i.x,i.y,1),s.scale.setScalar(o),t.add(s),s}var y5={stable:6946713,distress:0xffac2c,coma:0xff3322},b5=1,x5=2,S5=1.2,C5={yellow:45,red:70},w5=e=>e>=C5.red?`#df7056`:e>=C5.yellow?`#dbc16c`:`#92bb77`,T5={exponent:1.7,wander:7,wanderRate:4.6,jitter:7,timing:.105,timingRate:2.4,height:.38,heightRate:1.8};function E5(e){let t=x2.vitals,n=e.overhead(t.x,t.y,t.depth);e.register(p(`asset.monitor`),n,`출력장치`);let r=t.h/2+24,i=new ua;i.position.set(0,r,-18),n.add(i);let a=new ua;a.position.set(0,-r,18),i.add(a),e.box(a,e.mats.black,0,0,-14,t.w,t.h,26);let o=e.mats.iron.clone();e.box(a,o,0,0,-1,t.w-8,t.h-8,4),e.box(a,e.mats.black,0,t.h/2+8,-16,110,16,28),e.box(a,e.mats.iron,0,t.h/2+22,-18,48,16,24),e.box(a,e.mats.steel,0,t.h/2+100,-18,22,150,20);let{c:s,map:c}=yx(a,400,216,4);a.children[a.children.length-1].scale.set((t.w-20)/400,(t.h-20)/216,1),s.canvas.width=80,s.canvas.height=43,c.magFilter=c.minFilter=P;let l={x:t.lamp.x-t.x,y:t.lamp.y-t.y};e.box(a,e.mats.black,l.x,l.y,5,24,24,2);let u=new X;e.box(a,u,l.x,l.y,7,16,16,2);let d=`#9affac`,f=0,m=()=>f=performance.now()+1800,h=!e.game.intro&&e.game.memory.stage>=x5,g=+!!h,_=!e.game.intro&&e.game.memory.stage>=x5&&!e.flow.blocking,v=!1;e.game.events.on(`rollback`,({reason:t})=>{t===`lever`&&m(),e.game.memory.stage>=b5&&g>0&&(h=!0,g=1)}),e.game.events.on(`subjectDeath`,m);let y=[[`a`,1,0,6,2],[`b`,6,2,2,5],[`c`,6,9,2,5],[`d`,1,14,6,2],[`e`,0,9,2,5],[`f`,0,2,2,5],[`g`,1,7,6,2]],b=(e,t,n)=>{let r=e.length*10-2,i=Math.round((127-r)/2);for(let r of e){for(let[e,a,o,c,l]of y)s.fillStyle=r7[r].includes(e)?n:`#102e23`,s.fillRect(i+a,t+o,c,l);i+=10}},x=Array(47).fill(24),S=[],C=[];e.game.events.on(`rollback`,()=>{C=S.concat(x)});let w=e.game.loop.readouts.ecgPhase,T=0,E=(t,n,r)=>{let i=e.game.loop.readouts;if(r||i.hr<=0)return 24;let a=T5,o=i.ecgNoise**a.exponent,s=Math.floor(t),c=t-s-o*a.timing*Math.sin(s*a.timingRate),l=(e,t)=>Math.max(0,1-Math.abs(c-e)/t),u=10*l(.14,.07)-14*l(.27,.04)+76*l(.33,.04)-32*l(.39,.045)+19*l(.61,.12),d=a.wander*Math.sin(n*a.wanderRate),f=a.jitter*(Math.random()*2-1),p=(120-u*(1+o*a.height*Math.sin(s*a.heightRate)))/5+o*(d+f);return Math.max(0,Math.min(42,Math.round(p)))};e.game.events.on(`loopStart`,()=>{w=e.game.loop.readouts.ecgPhase,T=0,S.length=0,e.game.intro&&(C=[]),e.game.intro&&(f=0,h=!1,g=0,_=!1,v=!1)});let D=(e,t)=>{if(i.visible=!t,t)return;let n=1-(1-e)**3;i.position.y=r+260*(1-n),i.rotation.x=Math.PI*.36*(1-n)},O=e=>{s.fillStyle=`#0e1815`;for(let t=5;t<40;t+=6)for(let n=5;n<e;n+=6)s.fillRect(n,t,1,1)},k=()=>{s.fillStyle=`#050808`,s.fillRect(0,0,80,43),O(77),c.needsUpdate=!0,u.color.setHex(1448472)},A=e=>e===`severe`?`#ff5a44`:e===`warn`?`#ffc04a`:null;return(t,n)=>{let{intro:r}=e.game,i=e.game.memory.stage,a=e.game.loop.readouts,{pull:l,rewind:p}=e.view.deathFade,m=l<0&&performance.now()<f;if(o.emissiveIntensity=0,r||i<b5){h=!1,g=0,_=!1,D(0,!0),w=a.ecgPhase,v||=(k(),!0);return}if(i<x5){if(_=!1,h)D(1,!1);else{if(e.flow.blocking){D(0,!0),w=a.ecgPhase;return}if(g=Math.min(1,g+t/S5),D(g,!1),g<1){w=a.ecgPhase,v||=(k(),!0);return}h=!0}v=!1,w=a.ecgPhase,s.fillStyle=`#050808`,s.fillRect(0,0,80,43),O(45);let n=Math.round(hx.hr);b(m?`-`:String(n),3,m?`#ff5a44`:A(i2(n,n2.hr))??d),c.needsUpdate=!0,u.color.setHex(1448472);return}if(h=!0,g=1,D(1,!1),!_&&!e.flow.blocking&&(_=!0,w=a.ecgPhase,T=47),!_){v=!1,w=a.ecgPhase,s.fillStyle=`#050808`,s.fillRect(0,0,80,43),O(45);let e=Math.round(hx.hr);b(m?`-`:String(e),3,m?`#ff5a44`:A(i2(e,n2.hr))??d),c.needsUpdate=!0,u.color.setHex(1448472);return}if(v=!1,!m){let e=Math.max(0,1-(a.ecgPhase+.33)%1*5);o.emissive.setHex(7667646),o.emissiveIntensity=.024+.012*e}let y=a.ecgPhase-w;w=a.ecgPhase;let j=Math.max(20,a.hr),M=a.ecgPhase;y>0&&y<5&&(T+=y*60/j*24),m&&(T=Math.max(T,1));let N=Math.floor(T);T-=N,N=Math.min(N,47);for(let e=N-1;e>=0;e--){let t=(e+T)/24;x.push(E(M-t*j/60,n-t,m));let r=x.shift();m||(S.push(r),S.length>94&&S.shift())}s.fillStyle=`#041810`,s.fillRect(0,0,80,43),s.fillStyle=`#123728`;for(let e=0;e<47;e+=4)s.fillRect(e,0,1,43);for(let e=2;e<43;e+=4)s.fillRect(0,e,47,1);s.fillStyle=d;let P=l>=0&&C.length?C:x,F=Math.round((P.length-47)*(1-p));for(let e=0;e<47;e++){let t=P[F+e],n=e>0?P[F+e-1]:t;s.fillRect(e,Math.min(n,t),1,Math.abs(n-t)+1)}let I=Math.round(hx.hr),L=Math.round(hx.bpSys);b(m?`-`:String(I),3,m?`#ff5a44`:A(i2(I,n2.hr))??d),b(m?`-`:String(L),24,m?`#ff5a44`:A(i2(L,n2.bp))??`#f1cf84`),c.needsUpdate=!0;let ee=a.alarm,te=ee===`normal`||Math.sin(n*(ee===`warn`?6:12))>0;u.color.setHex(te?y5[a.condition]:2757904)}}function e7(e,t,n,r,i){let a=new Y(r),o=new sf({transparent:!0,depthWrite:!1,blending:2,uniforms:{tint:{value:a},power:{value:i}},vertexShader:`varying vec2 offset;
      void main() {
        offset = uv * 2. - 1.;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,fragmentShader:`varying vec2 offset;
      uniform vec3 tint;
      uniform float power;
      void main() {
        vec2 d = max(abs(offset) - vec2(.32, .23), 0.) / vec2(.68, .77);
        float falloff = 1. - smoothstep(0., 1., length(d));
        gl_FragColor = vec4(tint, power * falloff * falloff);
      }`}),s=new Z(new yd(t,n),o);return s.position.z=.6,e.add(s),a}function t7(e){let t=x2.smallMonitor,n=v5(e,e.dash,t.x,t.y);e.register(p(`asset.small`),n,`출력장치`),e.bezel(0,0,t.w-10,t.h-10,n);let r=e7(n,405,302,7667646,.062),{c:i,map:a,plane:o}=yx(n,200,150,6,24),s=o.geometry.getAttribute(`position`);for(let e=0;e<s.count;e++){let t=s.getX(e),n=s.getY(e),r=(2*t/200)**2,i=(2*n/150)**2;s.setXYZ(e,t*(1-.035*i),n*(1-.05*r),12*(1-.55*r-.45*i))}o.geometry.computeVertexNormals(),o.scale.set((t.w-18)/200,(t.h-18)/150,1);let c=[`_`,``],l=99,u=`none`,d=()=>{let e=l<.35;r.setHex(e&&u===`bad`?0xff5939:7667646);let t=e?(Math.random()-.5)*10*(1-l/.35):0;i.clearRect(0,0,200,150),i.save(),i.beginPath(),i.roundRect(0,0,200,150,20),i.clip();let n=i.createRadialGradient(100,70,15,100,70,120);n.addColorStop(0,e&&u===`bad`?`#4a1410`:e&&u===`ok`?`#1f6a3c`:`#163c2b`),n.addColorStop(1,e&&u===`bad`?`#160403`:`#030e0b`),i.fillStyle=n,i.fillRect(0,0,200,150),i.strokeStyle=`#486258`,i.lineWidth=3,i.stroke();let o=l<.15?`#ffffff`:e&&u===`bad`?`#ff9a7a`:`#bff5c8`;if(i.shadowBlur=6,i.shadowColor=`#55ff90`,i.fillStyle=o,ux(i,c[0],100+t,c[1]?48:70,66),i.fillStyle=`#bff5c8`,ux(i,c[1],100-t,114,32),i.shadowBlur=0,e)for(let e=0;e<(u===`bad`?14:5);e++)i.fillStyle=u===`bad`?`#ff6a4a66`:`#d8ffe044`,i.fillRect(0,Math.random()*150,200,1+Math.random()*3);i.fillStyle=`#0003`;for(let e=0;e<150;e+=4)i.fillRect(0,e,200,1);let s=i.createLinearGradient(25,2,32,52);s.addColorStop(0,`#c8e2e549`),s.addColorStop(1,`#a0b9c000`),i.fillStyle=s,i.beginPath(),i.roundRect(7,5,186,64,19),i.fill(),i.restore(),a.needsUpdate=!0};d();let f;return e.game.events.on(`panel`,e=>{f=e,u=e.answer??`none`,l=0}),e.game.events.on(`loopStart`,()=>{f=void 0,u=`none`,l=99,c=[`_`,``],d()}),t=>{let n=l;l+=t;let r=px(e,f,l);(n<.4||r[0]!==c[0]||r[1]!==c[1])&&(c=r,d())}}function n7(e){let t=x2.consciousness,n=v5(e,e.dash,t.x,t.y);n.scale.multiplyScalar(t.r/80),e.register(p(`asset.consciousness`),n,`출력장치`),e.view.instruments.consciousness=n,e.frame(n,168,168,!1,!0),e.disc(n,e.mats.steel,0,0,2,80,9,32),e.disc(n,e.mats.black,0,0,7,75,6,32);let{c:r,text:i}=yx(n,140,140,11);for(let[e,t,n]of[[70,69,`#50646a`],[74,65,`#ddd7c5`]])r.fillStyle=n,r.beginPath(),r.arc(70,e,t,0,Math.PI*2),r.fill();let a=e=>Math.PI*(1.5*e-.75);r.save(),r.translate(70,70),r.strokeStyle=`#b43021`,r.lineWidth=17,r.beginPath(),r.arc(0,0,57,a(0)-Math.PI/2,a(.2)-Math.PI/2),r.stroke();for(let e=0;e<=20;e++)r.save(),r.rotate(a(e/20)),r.fillStyle=`#1d1916`,r.fillRect(-2,-65,4,e%2?9:17),r.restore();r.restore(),i(`0`,39,88,17,`#201917`),i(`50`,70,40,17,`#201917`),i(`100`,101,88,15,`#201917`),i(`◐`,70,122,24,`#201917`);let o=e.box(n,new X({color:0xd32815}),0,0,14,4,74,3);o.geometry.translate(0,-24,0),e.disc(n,e.mats.ink,0,0,17,11,5),e.disc(n,e.mats.steel,0,0,20,6,3);let s=hx.consciousness,c=!1,l=0;return e.game.events.on(`loopStart`,()=>{c=e.game.loop.time<0,l=0}),(t,n)=>{s=e.view.deathFade.pull>=0||hx.consciousness<=.1?hx.consciousness:G.damp(s,hx.consciousness,10,t),c&&e.game.loop.time>=0&&!e.flow.blocking&&(c=!1,l=.38);let r=1-l/.38;o.rotation.z=a(s)+.01*Math.sin(n*29)+.105*_2(h2(e.game),8.5)+.085*Math.sin(2*Math.PI*r)*(1-r),l=Math.max(0,l-t)}}var r7={0:`abcdef`,1:`bc`,2:`abdeg`,3:`abcdg`,4:`bcfg`,5:`acdfg`,6:`acdefg`,7:`abc`,8:`abcdefg`,9:`abcdfg`,"-":`g`};function i7(e,t,n,r,i,a,o,s){let c=i*.2,l={a:[n+c*.6,r,i-c*1.2,c],b:[n+i-c,r+c*.6,c,a/2-c*.9],c:[n+i-c,r+a/2+c*.3,c,a/2-c*.9],d:[n+c*.6,r+a-c,i-c*1.2,c],e:[n,r+a/2+c*.3,c,a/2-c*.9],f:[n,r+c*.6,c,a/2-c*.9],g:[n+c*.6,r+a/2-c/2,i-c*1.2,c]};for(let[n,[r,i,a,c]]of Object.entries(l))e.fillStyle=r7[t]?.includes(n)?o:s,e.beginPath(),a>c?(e.moveTo(r,i+c/2),e.lineTo(r+c/2,i),e.lineTo(r+a-c/2,i),e.lineTo(r+a,i+c/2),e.lineTo(r+a-c/2,i+c),e.lineTo(r+c/2,i+c)):(e.moveTo(r+a/2,i),e.lineTo(r+a,i+a/2),e.lineTo(r+a,i+c-a/2),e.lineTo(r+a/2,i+c),e.lineTo(r,i+c-a/2),e.lineTo(r,i+a/2)),e.closePath(),e.fill()}function a7(e){let t=x2.runaway,n=v5(e,e.dash,t.x,t.y);e.register(p(`asset.runaway`),n,`출력장치`),e.view.instruments.runaway=n;let r=.5,{c:i,map:a}=yx(n,425,200,6),o=n.children[n.children.length-1];o.scale.set((t.w-36)/425,(t.h-14)/200,1);let s=o.material;s.transparent=!0,s.alphaTest=.05;let c=new Path2D;c.moveTo(215,385),c.lineTo(772,386),c.bezierCurveTo(800,386,790,350,740,300),c.bezierCurveTo(640,190,470,70,250,50),c.bezierCurveTo(120,40,55,130,62,230),c.bezierCurveTo(68,320,120,380,215,385),c.closePath();let l=new Path2D;l.moveTo(160,360),l.bezierCurveTo(115,330,120,190,235,165),l.bezierCurveTo(330,150,470,230,548,330),l.bezierCurveTo(560,350,555,362,530,362),l.closePath();let u={x:250,y:330},d=Math.PI*.98,f=Math.PI*2+.11,m=-1,h=e=>{let t=e/1e4;i.save(),i.clearRect(0,0,425,200),i.scale(r,r),i.save(),i.clip(c),i.fillStyle=`#475960`,i.fill(c);let n=Math.round(t*16);for(let e=0;e<16;e++){let t=d+(f-d)*e/16,r=d+(f-d)*(e+1)/16;e<n&&(i.fillStyle=w5((e+.5)/16*100),i.beginPath(),i.moveTo(u.x,u.y),i.arc(u.x,u.y,900,t,r),i.closePath(),i.fill())}i.strokeStyle=`#000`,i.lineWidth=9;for(let e=0;e<=16;e++){let t=d+(f-d)*e/16;i.beginPath(),i.moveTo(u.x,u.y),i.lineTo(u.x+Math.cos(t)*900,u.y+Math.sin(t)*900),i.stroke()}i.fillStyle=`#000`,i.fill(l),i.restore(),i.lineWidth=12,i.strokeStyle=`#000`,i.stroke(c);let o=String(Math.floor(e/100)).padStart(2,`0`),s=String(e%100).padStart(2,`0`),p=w5(e/100),m=`#0f1a0c`,h=o.length===3,g=h?62:76,_=g+(h?10:14),v=178+o.length*_+8;o.split(``).forEach((e,t)=>i7(i,e,178+t*_,210,g,128,p,m)),s.split(``).forEach((e,t)=>i7(i,e,v+t*50,270,40,68,p,m)),i.restore(),a.needsUpdate=!0};return()=>{var e=hx.psi;let t=e>=1?1e4:Math.min(9999,Math.round(e*1e4));t!==m&&(m=t,h(t))}}function o7(e){let t=x2.checkpoints,n=t.x1-t.x0,r=v5(e,e.dash,t.x0+n/2,t.y);e.register(p(`asset.checkpoint`),r,`출력장치`);let{black:i,ink:a}=e.mats,o=new lf({color:0xaaa9a0,emissive:3619383,specular:5592400}),s=new X({color:0xc2cec5,transparent:!0,opacity:.42}),c=t.h/2,l=new Sd(c*.68,24,16),u=l.getAttribute(`normal`),d=[];for(let e=0;e<u.count;e++){let t=.13+.87*Math.max(0,u.getZ(e)-.24*u.getY(e))**2;d.push(t,t,t)}l.setAttribute(`color`,new ts(d,3));let f=c8.map((t,u)=>{let d=c8.length===1?0:-n/2+n*u/(c8.length-1);e.disc(r,i,d,0,8,c+1,7,32),e.disc(r,o,d,0,13,c,7,8),e.disc(r,a,d,0,17,c*.8,5,32);let f=new X({vertexColors:!0}),p=e.part(r,l,f,d,0,19);p.scale.z=.8;let m=e.part(r,new Sd(2.4,10,8),s,d-4,-6,28);return m.scale.x=1.6,m.castShadow=!1,f});return()=>{let t=e.game.memory.routes;f.forEach((e,n)=>{let r=t[n];e.color.setHex(r===`blue`?7777751:r===`yellow`?0xf3be64:3555387)})}}function s7(e){let t=x2.alarm,n=v5(e,e.dash,t.x,t.y);n.scale.multiplyScalar(t.scale),e.register(p(`asset.siren`),n,`출력장치`);let{black:r,iron:i,steel:a}=e.mats,o=new lf({color:9212296,emissive:2237216,specular:5789784}),s=new ua;s.rotation.x=-Math.PI/2,s.position.z=59,e.disc(n,r,0,0,2,56,5,48),e.disc(n,i,0,0,6,54,5,48);for(let t=0;t<4;t++){let r=Math.PI/4+t*Math.PI/2;e.disc(n,a,49*Math.cos(r),49*Math.sin(r),9,3.5,3,6)}n.add(s);let c=(t,n,r,i)=>e.part(s,new ol(r,r,i,40),t,0,n,0);c(r,48,44,5),c(i,41,45,11),c(a,34,46,3),c(r,30,43,5);let l=new lf({transparent:!0,opacity:.52,depthWrite:!1,shininess:70,specular:0xdddddd}),u=new vd([[0,-54],[23,-54],[30,-52],[34,-47],[36,-40],[37,28]].map(([e,t])=>new K(e,t)),48);e.part(s,u,l,0,0,0).castShadow=!1;let d=new X;c(r,17,14,20),c(d,-12,12,44);let f=new ua;s.add(f);let m=new X({side:2});e.part(f,new ol(28,28,58,24,1,!0,Math.PI*.6,Math.PI*.8),m,0,-9,0);for(let t of[-43,14]){let n=new Cd(40,2,6,40).rotateX(Math.PI/2);e.part(s,n,o,0,t,0)}for(let t=0;t<6;t++){let n=(t+.5)*Math.PI/3,r=new wd(new _l([[41,32],[41,-42],[35,-54],[25,-60],[0,-60]].map(([e,t])=>new q(Math.sin(n)*e,t,Math.cos(n)*e))),18,1.9,6,!1);e.part(s,r,o,0,0,0)}let h=e.view.room,g={normal:new Y(4652937),warn:new Y(0xff9419),danger:new Y(0xff2311)},_=[];return h.root.traverse(e=>{e instanceof pp&&_.push({light:e,base:e.color.clone()})}),t=>{let n=e.game.loop.readouts.alarm,r=g[n],i=n===`normal`;f.rotation.y+=t*(i?0:n===`warn`?4:9);let a=.5+.5*Math.cos(f.rotation.y);e.view.alarmLight.copy(r).multiplyScalar(i?0:.25+a*.75),m.color.copy(r).multiplyScalar(i?.08:.36+a*.5),l.color.copy(r),l.emissive.copy(r).multiplyScalar(i?.075:.24+a*.42),d.color.copy(r).multiplyScalar(i?.16:.5+a);for(let{light:e,base:t}of _){let n=e===h.singularityLight?.95:.36+.23*a;e.color.copy(t).lerp(r,i?.055:n)}}}function c7(e){let t=_x(e.game),n=[E5(e),t7(e),n7(e),a7(e),function(e){let t=x2.nixie,n=e.locate(e.dash,t.x,t.y),r=_5(e,n.x,n.y,t.scale);return e7(e.view.instruments.nixie,535,295,0xff985e,.045),r}(e),o7(e),s7(e)];return(r,i)=>{let{pull:a,rewind:o}=e.view.deathFade;t(r,a>=0?o:void 0),n.forEach(e=>e(r,i))}}function l7(e){let t=document.createElement(`canvas`);t.width=384,t.height=80;let n=t.getContext(`2d`);n.fillStyle=`#c8b990`,n.fillRect(0,0,384,80),n.font=`bold 55px monospace`,n.textAlign=`center`,n.fillStyle=`#171914`,n.fillText(e,192,59);let r=new tl(t);return r.colorSpace=fn,i6?(r.minFilter=te,r.magFilter=L,r.anisotropy=8):r.magFilter=r.minFilter=P,r}function u7(e,t,n){let r=new ua;r.position.set(0,d6.y,d6.z),r.rotation.x=d6.pitch;let i=Math.tan(G.degToRad(e.camera.fov/2))/Math.tan(G.degToRad(26));r.scale.set(i,i,1),e.scene.add(r);let a=new ua;a.position.set(0,-.46,-1),a.rotation.x=-.6,a.scale.setScalar(815e-6),r.add(a);let o=new ua;o.position.set(-960,216,0),o.scale.y=-1,a.add(o);let s=vx(o,t,()=>null),c=(e,t=0)=>new lf({color:e,flatShading:!0,shininess:32,specular:t}),l=c(8688790),u=c(0xc8dce2,3420717),d=c(1649202),f=c(4610394),m=c(0xe8a648,3154451),h=new X({color:1055006}),g=new X({color:1057818}),_=new X({color:0xe5dfcb});function v(e,t,n){let r=new ua;return function(e,t,n,r){e.position.set(t,n,r)}(r,e,t,n),o.add(r),r}function y(e,t,n,r,i,a){let o=new Z(t,n);return o.position.set(r,i,a),o.castShadow=o.receiveShadow=!0,e.add(o),o}function b(e,t,n,r,i,a,o,s){return y(e,new al(a,o,s),t,n,r,i)}let x=(e,t,n,r,i,a,o,s)=>{let c=a/2,l=o/2,u=Math.min(5,c*.18,l*.18),d=new iu;return d.moveTo(-c+u,-l),d.lineTo(c-u,-l),d.lineTo(c,-l+u),d.lineTo(c,l-u),d.lineTo(c-u,l),d.lineTo(-c+u,l),d.lineTo(-c,l-u),d.lineTo(-c,-l+u),d.closePath(),y(e,new hd(d,{depth:s,bevelEnabled:!1}).translate(0,0,-s/2),t,n,r,i)},S=new lf({color:0xaeb5ae,emissive:3422263,specular:5592405});function C(e,t,n,r=!1,i=!1){let a=document.createElement(`canvas`);a.width=t+60,a.height=n+60;let o=a.getContext(`2d`),s=r?11:2;o.shadowBlur=1.5,o.shadowColor=`#0a101b`,o.shadowOffsetX=a.width+5,o.shadowOffsetY=5,o.translate(-a.width,0),o.beginPath(),i?o.arc(a.width/2,a.height/2,t/2-1,0,2*Math.PI):o.rect(31,31,t-2,n-2),o.fill();let c=new X({map:new tl(a),transparent:!0,depthWrite:!1,opacity:.72}),u=y(e,new yd(a.width,a.height),c,0,3,r?-3:.2);u.castShadow=u.receiveShadow=!1,r&&x(e,l,0,0,s-8,t,n,16);for(let r of[-1,1]){let i=r*(t/2-10),a=-n/2+10;w(e,S,i,a,s+1,4.5,2,12),b(e,h,i,a,s+2,8,1.7,1).rotation.z=r*.65}}function w(e,t,n,r,i,a,o,s=16){return y(e,new ol(a,a,o,s).rotateX(Math.PI/2),t,n,r,i)}function T(e){let t=document.createElement(`canvas`);t.width=2048,t.height=e?256:512;let n=t.getContext(`2d`);n.scale(2,t.height/256);let r=(e,t)=>{n.fillStyle=e,n.fill(new Path2D(t))};n.fillStyle=`#c7d1dd`,n.fillRect(0,0,1024,256),e?(r(`#939faf`,`M0 0H137L275 256H0Z M665 0H1024V256H913L849 167L825 164Z`),r(`#e5edf1`,`M300 0H452L563 211L461 186L477 203L390 183Z M468 0H480L537 117Z`),r(`#768298`,`M0 230L364 239L351 234L1024 226V256H0Z`)):(r(`#939faf`,`M0 0H1024V40L754 28L780 36L0 23Z M705 0H1024V256H990Z M0 0H95L364 256H0Z`),r(`#e4edf2`,`M374 26L514 32L604 157L577 139L601 179L487 156Z`));let i=c(9609125);return i.map=new tl(t),i}let E=2460,D=E*a.scale.x/2;b(o,T(!1),960,315,-47,E,650,76),b(o,d,960,10,-5,E,35,20),b(o,u,960,15,6,E,6,5);let O=new ua;o.add(O);let k=e=>{O.rotation.x=e;let t=new q(0,1,0).applyEuler(O.rotation);O.position.set(0,-t.y*300,-t.z*300),O.updateMatrixWorld(!0)};{e.scene.updateMatrixWorld(!0);let t=e.camera.getWorldPosition(new q),n=0,r=1/0;for(let e=-1.5;e<=1.5;e+=.005){k(e);let i=O.localToWorld(new q(960,150,0)),a=O.localToWorld(new q(960,150,1)).sub(i).normalize().angleTo(t.clone().sub(i).normalize());a<r&&([n,r]=[e,a])}k(n)}b(O,T(!0),960,150,-30,E,320,60),b(O,d,960,-6,0,E,18,34),b(O,u,960,296,4,E,6,6);let A=e.scene,j=D,M=c(5464938),N=2.215,P=d6.z+.65;for(let e of[-1,1]){let t=d4-j+.1;b(A,l,e*(j+t/2),1.35,2.1,t,4,.23);let n=e*j;b(A,M,n+e*.05,1.35,(N+P)/2,.1,4,P-N);for(let e of[2.42,2.87])b(A,f,n,1.35,e,.012,4,.018),b(A,l,n,1.35,e+.015,.014,4,.009);for(let e of[1.04,1.84])b(A,f,n,e,(N+P)/2,.016,.015,P-N);b(A,f,e*j,1.28,2.18,.096,1.58,.09),b(A,u,e*j,1.28,2.23,.07,1.58,.09),b(A,d,e*(j-.044),1.28,2.23,.025,1.58,.08);for(let t=-3;t<=3;t++)w(A,d,e*(j-.02),1.28+t*.23,2.277,.011,.008,8)}for(let e of[.49,2.07]){b(A,l,0,e+(e>1?1:-1),2.1,2*j,2,.23),b(A,u,0,e,2.22,2*j+.07,.065,.09),b(A,d,0,e+(e>1?.06:-.06),2.25,2*j+.18,.055,.12);for(let t=-3;t<=3;t++)w(A,d,t*.29,e,2.27,.016,.015,8)}e.camera.updateMatrixWorld(!0),e.scene.updateMatrixWorld(!0);let F=new xm,I=(t,n)=>(F.setFromCamera(new K(2*t/ry-1,1-2*n/iy),e.camera),F.ray.clone()),L=(e,t,n)=>{e.updateMatrixWorld(!0);let r=I(t,n).applyMatrix4(e.matrixWorld.clone().invert()).intersectPlane(new _s(new q(0,0,1),0),new q);return{x:r?.x??0,y:r?.y??0}},ee=(t,n,r)=>{let i=I(t,n),a=new ua;a.position.copy(i.origin).addScaledVector(i.direction,r),a.quaternion.copy(e.camera.quaternion);let o=2*(r*i.direction.dot(e.camera.getWorldDirection(new q)))*Math.tan(G.degToRad(e.camera.fov/2))/iy;return a.scale.set(o,-o,o),e.scene.add(a),a};{let t=x2.heroine,n=new _s(new q(0,0,1),-1.85),r=I(t.x,t.bottom).intersectPlane(n,new q),i=I(t.x,t.top).intersectPlane(n,new q);if(r&&i){let t=e.room.heroine.mesh,n=t.scale.x/t.scale.y,a=i.y-r.y;t.position.copy(r),t.scale.set(a*n,a,1),e.room.characterAnchor.copy(r),e.room.heroine.shadow.visible=!1}}let te={locate:L,overhead:ee,view:e,game:t,flow:n,desk:o,dash:O,dashHeight:300,bezel:function(e,t,n,r,i=o){let a=new ua;return a.position.set(e,t,0),i.add(a),C(a,n+18,r+18),x(a,h,0,0,2,n-4,r-4,2),b(a,g,0,0,3,n-14,r-14,2),a},register:h6,canvas:e.renderer.domElement,pick:p6(e,o),group:v,box:b,disc:w,chamfer:x,frame:C,part:y,lamp:function(e,t){let n=v(e,t,10);w(n,d,0,0,-4,14,10),w(n,u,0,0,1,11,3);let r=new X;return w(n,r,0,0,4,8,5,8),b(n,_,-2,-3,7,4,3,1),r.color},metal:c,label:l7,mats:{iron:l,steel:u,black:d,rubber:f,gold:m,ink:h,glass:g,ivory:_}};h6(p(`asset.desk`),o,`전체`),h6(p(`asset.dash`),O,`전체`);let ne=rx(te),re=c7(te);return o.traverse(e=>{if(e instanceof Z)for(let t of Array.isArray(e.material)?e.material:[e.material])t instanceof lf&&!t.transparent&&(t.defines={...t.defines,CONSOLE_PAINT:1})}),(e,t)=>{ne(e,t),re(e,t),s(e,t)}}function d7(e,t){let n=T,r=n.has(`debug`)||n.has(`test`);if(!w||!r)return null;window.__game=e,window.__audio=eb;let i=document.createElement(`pre`);return i.style.cssText=`position:absolute;right:12px;top:12px;margin:0;padding:10px 12px;z-index:999;font:16px/1.4 monospace;color:#9effa8;background:#000c;border:1px solid #2f6;pointer-events:none;display:none`,t.appendChild(i),window.addEventListener(`keydown`,t=>{if(!(e.intro||t.repeat||b8()))switch(t.key){case"`":i.style.display=i.style.display===`none`?`block`:`none`;break;case`r`:case`R`:e.rollback(`debug`);break;case`t`:case`T`:e.loop.time+=10;break;case`n`:case`N`:f8(e)}}),()=>{if(i.style.display===`none`)return;let{loop:t,memory:n}=e;i.textContent=[`loop ${n.loop}  stage ${n.stage}`,`time ${t.time.toFixed(1)}`,`lever ${t.panel.lever?`UP`:`down`} slider ${t.panel.slider.toFixed(2)} knob ${t.panel.knob} pad '${t.panel.numpad}'`,`runaway ${t.readouts.psi.toFixed(2)} conscious ${t.readouts.consciousness.toFixed(2)} sliders ${t.panel.slider.toFixed(2)}/${t.panel.slider2.toFixed(2)} hr ${t.readouts.hr.toFixed(0)} ${t.readouts.condition} ${t.readouts.alarm}`,`clues ${[...n.clues].join(`,`)||`-`}`,"[`] overlay  [R] rollback  [T] +10s  [N] clear"].join(`
`)}}var f7=class{handlers={};on(e,t){return(this.handlers[e]??=[]).push(t),()=>{this.handlers[e]=this.handlers[e]?.filter(e=>e!==t)}}emit(e,t){for(let n of this.handlers[e]??[])n(t)}},p7=class{unlockAllDevices;constructor(e=!1){this.unlockAllDevices=e}events=new f7;memory=mb();loop=hb(this.memory);intro=!1;reading=!1;get timeScale(){return this.reading?.1:1}get conversation(){return this.memory.stage===4&&u2(this)}get controlsLocked(){return this.reading||this.loop.openingElapsed!==void 0||this.loop.time>=30||this.loop.ended||this.conversation||this.loop.dialUntil!==null||this.loop.time<0}get leverBlink(){let{readouts:e,time:t}=this.loop;return this.intro||!this.loop.ended&&(this.memory.stage===4?!this.conversation&&t>=23:e.psi>=.9||e.consciousness<=.1)}deviceUnlocked(e){return this.intro||this.loop.openingElapsed!==void 0?e===`lever`:this.unlockAllDevices||u8(this.memory.stage).has(e)}rollback(e){if(!(this.loop.ended||this.conversation)){if(this.loop.ended=!0,e!==`debug`){let e=this.memory.stage;this.memory.failures[e]=(this.memory.failures[e]??0)+1}this.events.emit(`rollback`,{reason:e,loop:this.memory.loop}),this.memory.loop+=1,this.memory.neutralUsedAt!==null&&this.memory.neutralUsedAt>=this.memory.stage&&(this.memory.neutralUsedAt=null),this.loop=hb(this.memory,this.loop.panel.senses),this.loop.retried=e!==`timeout`,this.loop.time=-wy,this.events.emit(`loopStart`,{loop:this.memory.loop})}}panelInput(e){if(this.controlsLocked||!this.deviceUnlocked(e2(e)))return;if(this.intro){e.kind===`lever`&&!e.up&&(this.intro=!1,this.loop.openingElapsed=0,this.events.emit(`stroke`,`openingLever`));return}let t=this.loop.panel,n;switch(e.kind){case`lever`:t.lever=e.up,e.up||this.events.emit(`stroke`,`lever`);break;case`slider2`:t.slider2=Math.min(1,Math.max(0,e.value));break;case`drug`:if(e.index===2&&!this.neutralizerReady())return;this.applyDrug(e.index);break;case`slider`:t.slider=Math.min(1,Math.max(0,e.value));break;case`knob`:this.loop.dialUntil=this.loop.time+r2.dial.stepSeconds,this.events.emit(`stroke`,`knob`);return;case`digit`:{let{chip:r,readouts:i,script:a}=this.loop,o=r2.numpad;if(t.numpad=(t.numpad+e.digit).slice(-4),i.consciousness=Math.max(0,i.consciousness+o.digitConsciousness/100),this.memory.stage===3&&!r.disabled){let t=r.typed+e.digit;if(r.typed=o.code.startsWith(t)?t:e.digit===o.code[0]?e.digit:``,r.typed){this.neutralizing||(i.psi=Math.min(1,i.psi+o.codeRunaway/100)),r.typed===o.code&&(r.disabled=!0,r.prompt=null,r.queue.length=0,a.reply=void 0,a.jitter=0,a.calm=-1,a.brokenUntil=0,i.psi=o.fixedAfterCode/100);break}}if(r.prompt){if((n=e.digit===r.prompt?`ok`:`bad`)==`bad`){r.wrong++;break}t.numpad=``,a.reply&&f2(this,a.reply.text,a.reply.voiceId);let i=r.queue.shift();r.prompt=i?.digit??null,a.reply=i?.reply}break}case`button`:if(this.loop.neutral.used)return;t.senses[e.index]=!t.senses[e.index]}this.loop.log.push({t:this.loop.time,ev:e}),this.events.emit(`panel`,n?{...e,answer:n}:e),e.kind===`lever`&&!e.up?this.memory.stage===c8.length-1?(this.loop.ended=!0,this.events.emit(`subjectDeath`,void 0)):this.rollback(`lever`):this.loop.readouts.consciousness<=0?this.rollback(`collapse`):this.loop.readouts.psi>=1&&this.rollback(`overload`)}finishDial(){let{panel:e,dialUntil:t}=this.loop;if(t===null)return;e.knob===r2.dial.raceIndex&&(this.loop.base.hr-=this.loop.script.dialGain,this.loop.script.dialGain=0),e.knob=(e.knob+1)%6,this.loop.dialUntil=null;let n={kind:`knob`,value:e.knob};this.loop.log.push({t,ev:n}),this.events.emit(`panel`,n)}drugStrength(e,t=!1){return 100}applyDrug(e){let t=this.loop.readouts,n=r2.drugs;e===2?(this.loop.neutral.used=!0,this.loop.neutral.active=!0,this.loop.panel.senses.fill(!1),this.loop.panel.held.fill(!1)):(e===0||e===1)&&(this.loop.doses[e]++,this.loop.ecgBump+=n.ecg,e===0?(!this.loop.chip.disabled&&!this.neutralizing&&(t.psi=Math.max(0,t.psi+n.sedative.runaway/100)),this.loop.base.bp+=n.sedative.bp):(t.consciousness=Math.min(1,t.consciousness+n.vasopressor.consciousness/100),this.loop.base.bp+=n.vasopressor.bp))}get neutralizing(){return this.loop.neutral.active}get neutralLight(){if(this.loop.neutral.used||this.loop.panel.senses.some(Boolean))return 0;let e=r2.drugs.neutral.minRunaway,t=Math.max(0,e-n2.start.runaway*100),n=this.memory.stage===2?e-t*Ty(this.memory.loop):e;return this.loop.readouts.psi*100>=n?1:.2}neutralizerReady(){return this.neutralLight===1}clearStage(){let e=this.memory.stage;this.loop.neutral.used&&this.memory.neutralUsedAt===null&&(this.memory.neutralUsedAt=e),this.memory.stage+=1;let t=this.unlockAllDevices?[]:c8[this.memory.stage]?.unlock??[],n=this.loop.panel.knob,r=this.loop.panel.senses[4];this.loop=hb(this.memory,this.loop.panel.senses),this.loop.panel.knob=n,this.events.emit(`stageClear`,{stage:e,mouthBlocked:r}),this.events.emit(`loopStart`,{loop:this.memory.loop}),t.length&&this.events.emit(`unlock`,t)}newGame(){this.intro=!0,this.memory={...mb(),notes:this.memory.notes},this.loop=hb(this.memory),this.events.emit(`loopStart`,{loop:this.memory.loop})}};function m7(e,t){let n=[],r;function i(){if(e.reading||!n.length||lb(.3)||ub())return;let{text:r,id:i}=n.shift();pb(i),t(r,i)}return e.events.on(`speech`,({text:a,voiceId:o})=>{if(!o||e.loop.panel.senses[4]||ub())return;if(e.reading||o.startsWith(`memory`)){n.push({text:a,id:o}),i();return}if(n.length||cb())return;let s=e.loop;pb(o,!0,n=>e.loop!==s||s.panel.senses[4]||i5(e)<(n||1.8)+.3?!1:(e.reading?r=()=>t(a,o):t(a,o),!0))}),e.events.on(`loopStart`,()=>{n.length=0,r=void 0}),Object.assign(function(){e.reading||(e.loop.panel.senses[4]||r?.(),r=void 0,e.loop.panel.senses[4]?(n.length=0,nb?.shelley&&db()):i())},{pending:()=>n.length>0})}var h7={cue1:`sound.moan`,cue2:`sound.scream`,cue6:`sound.exhale`,hurt1:`sound.shortScream`,hurt2:`sound.moan`};function g7(e,t){let n=document.createElement(`div`);n.className=`subtitle`;let r=document.createElement(`strong`),i=document.createElement(`span`),a=document.createElement(`span`);a.className=`pending`;let o=document.createElement(`div`);o.className=`sound`,n.append(r,i,a,o),e.append(n);let s=``,c,l,u,h=``,g=0,_=0,v=0,y=0,b,x=.12,S=0,C=0,w=0;function T(e){let t=h?Math.ceil(e*s.length/h.length):0;i.textContent=s.slice(0,t),a.textContent=s.slice(t)}function E(){c=l=void 0,h=s=``,r.style.opacity=i.style.opacity=``,r.textContent=``,n.classList.remove(`shelley`),T(0),n.hidden=!v}function D(){y=0,b=void 0,v=0,o.textContent=``,E()}D(),t.events.on(`escape`,D),t.events.on(`rollback`,D),t.events.on(`stageClear`,D),t.events.on(`loopStart`,D),t.events.on(`loopStart`,db),t.events.on(`rollback`,db),m(()=>{c&&l&&(r.textContent=p(c),s=p(l),T(C)),v&&u&&(o.textContent=p(u))});function O(e,t,a){c=e,l=t,h=f(t),g=0,_=a+h.length/26,s=p(t),C=1,S=0,w=0,r.style.opacity=i.style.opacity=``,r.textContent=p(e),n.classList.toggle(`researcher`,e===`fisher`),n.classList.toggle(`shelley`,e===`shelley`),T(C),n.hidden=!1}function k(e){t.reading||(u=e,o.textContent=p(e),v=1.8,n.hidden=!1)}t.events.on(`fx`,({key:e})=>{e===`scream`&&!t.loop.panel.senses[4]&&k(`sound.scream`)});let A=m7(t,(e,t)=>{if(t&&h7[t])k(h7[t]);else if(t&&!/^…+$/.test(e)){let e=`speech.${t}`;d(e)&&O(`shelley`,e,1.8)}});{let e=t,a={speaking:lb,pending:()=>A.pending()||cb()||!!b||y>0,show(e){e.actor===`shelley`&&t.loop.panel.senses[4]||(pb(e.id,e.actor===`shelley`,()=>(e.id===`exit4`&&(b={key:`bitter1`,delay:3.9}),e.id===`exit5`&&(b={key:`bitter2`,delay:.55}),!0)),O(e.actor,e.key,4))},tick(e){let a=y;if(y=Math.max(0,y-e),a>.5&&y<=.5&&t.events.emit(`fx`,{key:`smile2`}),b&&(b.delay-=e)<=0){let{key:e}=b;(e!==`smile`||t.loop.time>=29&&!cb())&&(t.events.emit(`fx`,{key:e}),b=e===`bitter2`?{key:`smile`,delay:1.5}:void 0,e===`smile`&&(y=1))}if(A(),n.hidden||(t.loop.panel.senses[4]&&(c===`shelley`&&E(),v=0),o.textContent&&(o.style.opacity=String(Math.min(1,v/x))),o.textContent&&(v-=e)<=0&&(v=0,o.textContent=``,n.hidden=!s),!s))return;g+=e;let l=C;for(;C<h.length;){let e=h[C-1],t=e===`…`&&h[C]!==`…`?.13:e===`,`?.065:0;if(g<S+1/26+t)break;S+=1/26+t,C++}C!==l&&T(C),(w||g>=_&&!cb())&&((w+=e)>=x?E():r.style.opacity=i.style.opacity=String(1-w/x))}};Cx.set(e,a)}}function _7(){let e=document.createElement(`canvas`);e.width=e.height=64;let t=e.getContext(`2d`),n=t.createRadialGradient(32,32,0,32,32,32);return n.addColorStop(0,`#fff`),n.addColorStop(1,`#fff0`),t.fillStyle=n,t.fillRect(0,0,64,64),new tl(e)}function v7(e,t){let{room:n}=e,{mesh:r}=n.heroine,i=new Z(new yd,new X({map:_7(),transparent:!0,depthWrite:!1,blending:2}));r.add(i),i.scale.set(1.95,1.45,1);let a=new Z(new yd(12,6),new X({transparent:!0,depthWrite:!1}));a.position.set(0,1.5,r.position.z+.45),n.root.add(a);let o=0,s=0,c=0,l=new Y,u=0,d=0,f=0,p=t.loop.chip.prompt,m=()=>{s=u=d=f=0,t.loop.time>=0&&(c=0),p=t.loop.chip.prompt};t.events.on(`stageClear`,m),t.events.on(`loopStart`,m),t.events.on(`panel`,e=>{e.kind===`drug`&&(l.setHex(O[e.index]),s=1),e.kind===`lever`&&!e.up&&(c=1),e.kind===`digit`&&(d=+(e.answer===`bad`),f=+(e.answer===`ok`),p=t.loop.chip.prompt)});let h=new Y(5504943);return e=>{o+=e;let{chip:n}=t.loop;n.prompt&&n.prompt!==p&&(u=1),p=n.prompt;let r=f*.55;i.visible=r>0||s>0,f>0?i.material.color.setHex(2653439).lerp(h,r):i.material.color.copy(l),i.material.opacity=D*(f>0?.32*r:.1*s),i.position.set(.09*E*Math.sin(o*2),.4+.1*E*Math.cos(o),.01),a.material.color.setHex(c?0xff0900:d?0xcd126f:1239807),a.material.opacity=D*Math.max(.64*c,.17*d,.09*u),a.visible=a.material.opacity>0,s=Math.max(0,s-e/.8),c=Math.max(0,c-e/.4),u=Math.max(0,u-e/.32),d=Math.max(0,d-e/.18),f=Math.max(0,f-e/.58)}}var y7=G.smoothstep,b7=new q;function x7(e,t,n,r){if(n){e.updateMatrixWorld();let r=-b7.copy(t).applyMatrix4(e.matrixWorldInverse).z;e.translateZ(r*n),e.updateMatrixWorld()}let i=n?G.radToDeg(2*Math.atan(Math.tan(G.degToRad(r/2))/(1+n))):r;e.fov!==i&&(e.fov=i,e.updateProjectionMatrix())}var S7=[[.3,1,.05],[.5,.85,.3],[.7,.6,.65],[.85,.35,1],[.95,.1,1.5]];function C7(e){let[,t,n]=S7[0];for(let r=1;r<S7.length;r++){let[i,a,o]=S7[r],s=y7(e,S7[r-1][0],i);if(t=G.lerp(t,a,s),n=G.lerp(n,o,s),e<=i)break}return{tubes:t,source:n}}var w7=new WeakMap;function T7(e){let t=`standing`,n=0,r=0;e.events.on(`recallEnd`,()=>{t=`standing`});let i={key:`pain`,remaining:0};e.events.on(`fx`,({key:e})=>{(e===`nosebleed`||e===`bitter1`||e===`bitter2`||e===`smile`||e===`smile2`||e===`surge1`||e===`surge2`||e===`surge3`||e===`surge4`||e===`surge5`)&&(t=e),(e===`pain`||e===`startled`)&&(i.key=e,i.remaining=.5)});let a={key:`startled`,remaining:0};e.events.on(`panel`,e=>{e.kind!==`button`&&(a.key=`startled`,a.remaining=.6)}),e.events.on(`stageClear`,()=>{n=r=i.remaining=0,a.key=`calm`,a.remaining=1});let o=()=>{n=r=0,t=`standing`,a.remaining=i.remaining=0};return e.events.on(`rollback`,o),e.events.on(`loopStart`,o),{reaction:a,scripted:i,current:function(a){let{readouts:o,ended:s}=e.loop,c=e.memory.stage;if(s||e.conversation||t!==`standing`&&t!==`nosebleed`)return t;if(c>=1&&i2(o.hr,n2.hr)===`severe`||c>=2&&i2(o.bpSys,n2.bp)===`severe`?(n+=a,r=.45):(r-=a)<=0&&(n=0),i.remaining>0){if(c===1&&i.key===`startled`)return i.remaining>.3?`surge1`:`surge2`;if((c===0||c===2)&&i.key===`pain`)return i.remaining>.3?`shiver1`:`shiver2`}return n>=.15?n<.35||o.condition===`coma`?`shiver1`:`shiver2`:t}}}function E7(e,t,n,r=y2){let i=w7.get(t);i||(i=T7(t),w7.set(t,i));let{reaction:a,scripted:o}=i;o.remaining=Math.max(0,o.remaining-n);let{panel:s,readouts:c}=t.loop,l=`idle`;o.remaining>0?l=o.key:c.condition===`coma`?l=`faint`:c.condition===`distress`?l=`pain`:a.remaining>0?l=a.key:s.slider>=.7&&(l=`sedated`);let u=i.current(n);u===`standing`&&c.condition!==`coma`&&(r.dose<.16?u=`shiver1`:r.code>=.8&&r.code<2.1&&c.condition!==`distress`&&(u=`bitter1`)),e.room.heroine.setExpression(l,n,u,t.deviceUnlocked(`buttons`)&&s.senses[0]),a.remaining=Math.max(0,a.remaining-n)}var e9=new WeakMap,t9={left:1,right:1};function n9(e,t){let{room:n}=e,r=v7(e,t),i=[],a=[],o=[];n.root.traverse(e=>{e instanceof pp&&e.name.startsWith(`room-`)?i.push({light:e,base:e.intensity}):e instanceof Z&&e.name.startsWith(`room-panel`)&&e.material instanceof uf?a.push({material:e.material,base:e.material.emissiveIntensity,worn:e.name===`room-panel-1`}):e instanceof Z&&e.name.startsWith(`room-led`)&&e.material instanceof X&&o.push({material:e.material,base:e.material.color.clone()})});let s=0,{mesh:c,motion:l}=n.heroine;E2(t,l);let u=new q,d=e.camera.fov,f=0;return t.events.on(`stageClear`,()=>{f=1}),(p,m,h)=>{let g=function(e){let t=e.loop.openingElapsed??0,n=e.conversation?e.loop.time:0,r=y7(t,.5,3.1)-y7(t,4,7),i=y7(n,26,29.8);return{travel:.32*r-.23*i,dim:y7(n,24,26),flare:y7(n,24.6,28),spill:y7(n,28,29.7)}}(t);u.copy(n.characterAnchor),u.y+=c.scale.y*.78,x7(e.camera,u,g.travel,d);let{tubes:_,source:v}=C7(f>0?0:t.loop.readouts.psi),y=_*(1-.96*g.dim),b=G.lerp(v,1.65,g.flare);e.deskSpill=G.lerp(.33*(1-_),1,g.spill),n.singularityLight.distance=3.1+.9*b+2*g.spill,f=Math.max(0,f-p),n.singularityLight.position.copy(n.characterAnchor),n.singularityLight.position.y+=c.scale.y*.7,n.singularityLight.position.z-=.35,n.singularityLight.intensity=1.65*b+1.25*g.spill;let x=e.introAmount;t.intro?n.heroine.setExpression(`faint`,p):E7(e,t,p,m);let S=1-x;l.update(p,e.look,n.heroine.drugHover,n.heroine.tracking&&t.loop.readouts.condition!==`coma`,t.loop.readouts.consciousness,e.gravity?.level??0,S,m,t.loop.openingElapsed),l.deform(c.geometry,c.material.map?.userData.shelleyPortrait),n.singularityLight.intensity=(n.singularityLight.intensity+.46*l.lift)*S,t.loop.neutral.falling&&(n.singularityLight.intensity*=t.loop.readouts.psi),n.singularityLight.position.y-=c.scale.y*.13*l.lift,s+=p;let C=s,w=function(e){let t=g2(e,-.29,-.14)*(1-g2(e,-.14,-.04)),n=g2(e,-.035,.025)*(1-g2(e,.04,.28));return 1-.28*t+.55*n}(m.spasm),T=y*h.left*(.35+.65*w)*(.94+.045*Math.sin(.52*C)+.025*Math.sin(.91*C+.4)),E=G.smoothstep(Math.sin(.41*C-.8)+.32*Math.sin(.16*C),.15,1.13),D=y*h.right*w*(.94-.32*E+.045*Math.sin(.83*C+1.2)),O=(T+D)*.5;for(let{light:e,base:t}of i)e.intensity=t*(e.name===`room-fluor-right`?D:e.name===`room-fluor-left`?T:O)*(1-.12*l.lift);for(let{material:e,base:t,worn:n}of a)e.emissiveIntensity=t*(n?D:T)*(1-.12*l.lift);for(let{material:e,base:t}of o)e.color.copy(t).multiplyScalar(S);r(p)}}function r9(e,t,n,r=y2,i=t9){let a=e9.get(e);a||(a=n9(e,t),e9.set(e,a)),a(n,r,i)}var i9=u4.frontZ-.01,a9={top:1.67,bottom:.68},o9=.155,s9=1.55,c9=-.255,l9=1.71-(a9.top-a9.bottom)*s9/2;function u9({position:e}){return{position:{x:c9+e.x/2,y:l9+(e.y-d6.y)/2,z:i9},rotation:{x:0,y:0,z:0},height:(a9.top-a9.bottom)*s9}}function d9(){let e=document.createElement(`canvas`);e.width=1,e.height=64;let t=e.getContext(`2d`),n=t.createLinearGradient(0,0,0,64);return n.addColorStop(0,`#fff`),n.addColorStop(.36,`#fff`),n.addColorStop(.79,`#000`),t.fillStyle=n,t.fillRect(0,0,1,64),new tl(e)}function f9(e,t,n){e.load(`./sprites/`+t,e=>{e.colorSpace=fn,e.minFilter=te,e.magFilter=L,e.generateMipmaps=!0,e.anisotropy=4,n(e)},void 0,()=>{})}function p9(e){let t=new yd(1,1),n=new X({color:0xffffff,transparent:!0,opacity:o9,alphaMap:d9(),depthWrite:!1,blending:1}),r=new Z(t,n);r.name=`player-reflection`,r.visible=!1,r.renderOrder=2,r.rotation.order=`YXZ`,e.scene.add(r);let i=new fp,a=null,o=null;f9(i,`player.png`,e=>{a=e}),f9(i,`player_sup.png`,e=>{o=e});let s={};for(let e of[`smile1`,`smile2`])f9(i,`player_${e}.png`,t=>{s[e]=t});return Object.assign((t=!1,i=0,c=e.camera)=>{n.opacity=G.lerp(o9,.84,e.introAmount);let l=(typeof t==`string`?s[t]:t?o:a)??a;if(r.visible=!!l,!l)return;n.map!==l&&(n.map=l,n.needsUpdate=!0);let{position:u,rotation:d,height:f}=u9(c),p=l.image;r.scale.set(f*p.width/p.height,f,1),r.position.set(u.x,u.y,u.z),r.rotation.set(d.x,d.y,d.z)},{mesh:r})}function m9(e){let t=new fp().setPath(`./textures/`),n=t.load(`SurfaceImperfections013.webp`);n.wrapS=n.wrapT=j;let r=new sf({transparent:!0,depthWrite:!1,uniforms:{ring:{value:0},smears:{value:t.load(`SurfaceImperfections008.webp`)},residue:{value:n},aspect:{value:2*d4/1.58}},vertexShader:`
      varying vec2 pane;
      varying vec3 sight;
      void main() {
        pane = uv;
        vec4 world = modelMatrix * vec4(position, 1.);
        sight = world.xyz - cameraPosition;
        gl_Position = projectionMatrix * viewMatrix * world;
      }`,fragmentShader:`
      varying vec2 pane;
      varying vec3 sight;
      uniform sampler2D smears, residue;
      uniform float aspect, ring;
      float band(float x, float lo, float hi) {
        float aa = max(fwidth(x), .0005);
        return smoothstep(lo-aa, lo+aa, x) - smoothstep(hi-aa, hi+aa, x);
      }
      void main() {
        // Keep the marks anchored to the pane. Only the light moves with the eye.
        vec2 st = vec2(pane.x, (pane.y - .5) / aspect + .5);
        float film = texture2D(smears, st).r;
        float spots = texture2D(residue, mat2(1.65, .36, -.36, 1.65) * st).r;
        float rim = smoothstep(.31, .445, abs(pane.x - .5));
        float wear = rim * (.021 * max(film - .25, 0.) + .016 * max(spots - .14, 0.));
        // Parallel strips of reflected light, confined to the outer glass.
        float slope = (pane.y - .65) * .38;
        float x = pane.x + .012 * ring * sin(3.14159 * pane.y) - slope + .055 * sight.x / -sight.z;
        float glint = .036 * band(x, .006, .063) + .048 * band(x, .076, .082)
                    + .025 * band(x, .928, 1.015) + .039 * band(x, .912, .919);
        gl_FragColor = vec4(.34, .62, .90, wear + glint * rim * (1. + 2.8 * abs(ring)));
        #include <colorspace_fragment>
      }`}),i=new Z(new yd(2*d4,1.58),r);i.name=`glass-wear`,i.renderOrder=3,i.position.set(0,1.28,i9);let a=new Z(i.geometry,new X({color:132105,transparent:!0}));return a.position.copy(i.position),a.position.z-=.005,a.renderOrder=1,e.scene.add(a,i),(t=0,n=1/0)=>{r.uniforms.ring.value=_2(n,11);let i=Math.max(e.introAmount,t);a.visible=i>0,a.material.opacity=i,a.material.depthWrite=i===1}}var h9=2400;function g9(e,t,n){let r=Math.min(1,Math.max(0,(n-e)/(t-e)));return r*r*(3-2*r)}function _9(e){let t=e.sampleRate,n=e.createBuffer(2,Math.round(t*h9/1e3),t),r=Math.PI*2,i=Float32Array.from({length:n.length},()=>Math.random()*2-1);for(let e=0;e<2;e++){let a=n.getChannelData(e),o=0,s=0,c=0;for(let n=0;n<a.length;n++){let l=n/t,u=.035*g9(0,.018,l)*Math.exp(-.82*l)*(1-g9(.85,1.56,l))*Math.sin(r*(3070*l-5*Math.exp(-19*l))),d=1.36-l,f=Math.exp(-3.6*Math.max(0,d)),p=1-.85*f,m=i[n]*(1-p)+(Math.random()*2-1)*p;o+=(m-o)*(1-Math.exp(-r*(480+5400*f)/t)),s+=(o-s)*(1-Math.exp(-r*(90+620*f)/t));let h=.58*g9(.25,.6,l)*f*(1-g9(1.36,1.46,l))*(o-s),g=g9(1.36,2.31,l);c+=r*(79-27*g)/t;let _=.35*Math.sin(c)+.16*Math.sin(2*c+.3)+.1*Math.sin(3*c+(e?-1:1)*6*(l-1.36))+.06*Math.sin(4*c+.7),v=Math.sqrt(g)*_*(1-g9(2.35,2.358,l));a[n]=u+h+v}}return n}var v9;function y9(e){let t=eb.getContext(),n=eb.getBus(`sfx`);if(!t||!n||t.state!==`running`||document.hidden)return;let r=t.createBufferSource();r.buffer=v9??=_9(t),e!==2400&&(r.playbackRate.value=h9/e),r.connect(n),r.start()}var b9={freeze:150,fade:650,hold:300,black:120,quiet:280,pull:h9,open:1100},x9={freeze:0,fade:380,hold:0,black:80,quiet:200,pull:1300,open:540},S9={overload:`runaway`,collapse:`consciousness`,timeout:`nixie`,debug:`nixie`,lever:null};function C9(e,t,n){let r=document.createElement(`div`);r.className=`rbfx`,r.innerHTML=`<div class="cpfx-lid top"></div><div class="cpfx-lid bottom"></div><p></p>`;let i=r.querySelector(`p`);e.appendChild(r);let a=null,o=()=>{a=null,n.deathFade.frozen=n.deathFade.lever=!1,n.deathFade.breath=n.deathFade.rewind=0,n.deathFade.pull=-1,n.deathFade.dim=0,n.deathFade.isolate=null,r.className=`rbfx`,e.classList.remove(`rbfx-dim`),e.style.removeProperty(`--rbfx-ui`),t.loop.time<0&&(t.loop.time=0)},s=e=>{a&&(e.preventDefault(),e.stopImmediatePropagation())};for(let e of[`keydown`,`keypress`,`pointerdown`,`click`,`wheel`,`contextmenu`])window.addEventListener(e,s,!0);return t.events.on(`loopStart`,()=>{t.intro&&o()}),t.events.on(`rollback`,({reason:t})=>{document.activeElement instanceof HTMLElement&&document.activeElement.blur();let o=t===`lever`,s=S9[t],c=s?n.instruments[s]??null:null;a={start:performance.now(),timing:o?x9:b9,isolate:c,phase:`fade`,lineMs:0},n.deathFade.dim=0,n.deathFade.lever=o,n.deathFade.frozen=!o,r.style.setProperty(`--open-ms`,a.timing.open+`ms`),n.deathFade.isolate=c,i.textContent=``,r.className=`rbfx on`,e.classList.add(`rbfx-dim`),e.style.setProperty(`--rbfx-ui`,`1`)}),{get muteBackground(){return a?.phase===`silent`||a?.phase===`pull`},get playing(){return a!==null},update:()=>{if(!a)return;let s=performance.now()-a.start,{timing:c,isolate:l}=a;if(s<c.freeze&&a.phase===`fade`)return;if(n.deathFade.frozen=!1,a.phase===`open`){let e=Math.sin(Math.PI*Math.min(1,s/c.open));n.deathFade.breath=(n.deathFade.lever?.006:.018)*e**2,s>=c.open&&o();return}if(a.phase===`pull`){if(s<c.pull){let e=s/c.pull;n.deathFade.pull=e;let t=Math.max(0,Math.min(1,(e-1/2.4)/.25));n.deathFade.rewind=t*t*(3-2*t);return}n.deathFade.pull=-1,n.deathFade.rewind=0,a.phase=`open`,a.start=performance.now(),n.deathFade.dim=0,e.classList.remove(`rbfx-dim`),r.className=`rbfx on opening `+(n.deathFade.lever?`lever`:`death`);return}if(a.phase===`line`){if(s<a.lineMs||cb(s<a.lineMs+1e3))return;a.lineMs&&ab(),db(),i.textContent=``,a.phase=`silent`,a.start=performance.now();return}if(a.phase===`silent`){if(s<c.quiet)return;a.phase=`pull`,a.start=performance.now(),r.className=`rbfx on`,n.deathFade.pull=0,y9(c.pull);return}let u=s-c.freeze;if(u>=c.fade+c.hold){if(n.deathFade.dim=1,n.deathFade.isolate=null,e.style.setProperty(`--rbfx-ui`,`0`),r.className=`rbfx on closed`,t.loop.time<0&&(t.loop.time=0),u<c.fade+c.hold+c.black)return;let o=Ex(t);a.phase=`line`,a.start=performance.now(),o&&(i.textContent=p(o.key),a.lineMs=Math.max(1300+f(o.key).length*65,[1400,2700,2500,2250,3300][t.memory.stage]),pb(o.id));return}let d=Math.min(1,Math.max(0,u/c.fade)),m=.5-.5*Math.cos(Math.PI*d);n.deathFade.dim=m,n.deathFade.isolate=l,e.style.setProperty(`--rbfx-ui`,String(1-m))}}}function w9(e){return e<=.5?0:e<.7?(e-.5)/.2:e<.85?1+(e-.7)/.15:e<.95?2+(e-.85)*5:Math.min(3,2.5+(e-.95)*10)}function T9(e,t,n){let r=Math.max(0,Math.min(1,(n-e)/(t-e)));return r*r*(3-2*r)}function E9(e){let t=-1/0,n=0;return e.events.on(`loopStart`,()=>{n=0}),e.events.on(`fx`,({key:r})=>{if(r===`pain`&&e.memory.stage===0)n=.65;else if(r===`power-weak`)n=.9;else if(r===`lever-blink`)n=1;else return;t=e.loop.time}),()=>{let r=e.loop.time-t;return e.memory.stage===4?n*T9(0,6,r):n*T9(0,.3,r)*(1-T9(.45,2,r))}}function eS(e){let t=E9(e),n={level:0,cold:0,together:0,steady:!1},r=0,i=0;return e.events.on(`fx`,({key:t})=>{t===`power-strong`&&(n.steady=e.loop.panel.knob===r2.dial.raceIndex)}),e.events.on(`loopStart`,()=>{r=i=n.level=n.cold=n.together=0,n.steady=!1}),{state:n,update(a,o){if(n.level=n.cold=n.together=0,o||e.loop.ended)return;let{loop:s}=e;if(e.conversation)s.heard.has(`exit5`)&&(i+=a),n.together=T9(0,.85,i)*(1-T9(.95,3,i)),n.level=1.2*n.together;else if(r=function(e,t,n){let r=w9(t),i=r+(e-r)*Math.exp(-n/(r>e?.09:.38));return Math.abs(i-r)<.01?r:i}(r,s.readouts.psi,a),n.level=Math.max(r,t()),e.memory.stage===1)for(let e of s2[1]){if(!e.contraction)continue;let t=s.time-(30-e.left),i=e.fx?.includes(`power-strong`);if(t<(i?-.5:0)||t>3)continue;let a=T9(0,i&&n.steady?.62:.32,t),o=i?.12*T9(-.5,0,t):0,c=(o+(1-o)*a)*(1-T9(i?1:.45,i?3:2,t));n.level=Math.max(r,e.contraction*c),n.cold=c*e.contraction/3}}}}var tS=2,nS=.78;function rS(e,t){let{camera:n,room:r,renderer:i,scene:a}=e,o=r.heroine.mesh;r.root.traverse(e=>{e!==o&&e!==r.heroine.shadow&&e.layers.enable(tS)});let s=new Tp,c=new q,l=new K,u=new K;function d(e,t){o.localToWorld(c.set(0,e,0)).project(n),t.set(c.x*.5+.5,c.y*.5+.5)}let{state:f,update:p}=eS(t),m=a.getObjectByName(`player-reflection`),h=new K,g=0,_=0,v=0,y=0,b=null;t.events.on(`rollback`,()=>{_=g});let x,S={value:0},C={value:0},w={strength:S,cold:{value:0},steady:{value:0},together:{value:0},reflection:{value:h},clock:{value:0},aspectRatio:{value:n.aspect},head:{value:l},shoulders:{value:u},chamber:{value:null}},T=new Z(new yd(2,2),new sf({uniforms:w,transparent:!0,depthWrite:!1,vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        vec4 plane = projectionMatrix * vec4(0., 0., -2.48, 1.);
        gl_Position = vec4(position.xy, plane.z / plane.w, 1.);
      }`,fragmentShader:iS}));return T.frustumCulled=!1,T.renderOrder=-1,T.visible=!1,a.add(T),{echo:C,shoulders:u,update:p,get level(){return b??f.level},select(e){b=e},draw(t,r,p){let{dim:E,isolate:D}=e.deathFade,O=!!D&&E<1,k=O?G.lerp(_,3,G.smoothstep(E,0,.45)):b??f.level;g=k,T.visible=k>0&&o.visible&&!e.introAmount&&(!E||O);let A=b===null&&m?.visible?f.together:0,j=b===null?f.cold:0,M=G.clamp(t-y,0,.1);y=t,v+=M*(1+.85*Math.max(0,k-2.5)+j+(O?E*3:0));let N=.5+.5*Math.cos(v*2.4-10.08);if(C.value=T.visible?Math.max(A,G.smoothstep(k,2,3)*N*N):0,!T.visible)return;S.value=k<1?.08*k:.08+.23*(k-1)+.46*Math.max(k-2,0),w.clock.value=v,w.cold.value=j,w.steady.value=f.steady?j:0,w.together.value=A,x||(x=new oi(r,p,{type:le,samples:4}),w.chamber.value=x.texture),n.updateMatrixWorld(),d(.83,l),d(.63,u),A&&m&&(m.localToWorld(c.set(0,.27,0)).project(n),h.set(c.x*.5+.5,c.y*.5+.5)),s.copy(n,!1),s.zoom*=nS,s.updateProjectionMatrix(),s.layers.set(tS);let P=i.shadowMap.autoUpdate;try{i.shadowMap.autoUpdate=!1,i.setRenderTarget(x),i.render(a,s)}finally{i.shadowMap.autoUpdate=P}}}}var iS=`
  varying vec2 vUv;
  uniform float clock, aspectRatio, strength;
  uniform vec2 head, shoulders, reflection;
  uniform float cold, steady, together;
  uniform sampler2D chamber;

  vec3 roomLight(vec2 uv) {
    return texture2D(chamber, .5 + (uv - .5) * ${nS}).rgb;
  }

  void main() {
    vec2 aspect = vec2(aspectRatio, 1.);
    vec2 h = (vUv - head) * aspect;
    vec2 s = (vUv - shoulders) * aspect;
    float scale = max(.01, length((head - shoulders) * aspect) / .20);
    h /= scale;
    s /= scale;
    // Overlapping soft regions keep the refraction close to the hair and shoulders.
    float hair = 1. - smoothstep(.11, .38, length(h * vec2(1., 1.08)));
    float shoulder = 1. - smoothstep(.22, .49, length(s * vec2(1., 1.75)));
    float field = (hair + shoulder - hair * shoulder) * smoothstep(-.16, -.01, s.y);
    vec2 f = (vUv - reflection) * aspect / scale;
    float echoField = together * (1. - smoothstep(.06, .30, length(f)));
    if (field <= 0. && echoField <= 0.) discard;

    // Sample farther out to draw the room inward. Offset the timing across
    // directions so the light travels in separate streaks, never a full ring.
    vec2 p = mix(s, h, .65);
    float r = length(p);
    vec2 outward = p / max(.08, r);
    float angle = atan(p.y, p.x + .00001);
    // Each angular lane carries a short patch of reflected light. Its leading
    // edge accelerates inward and its diffuse tail stays on the wall side.
    float lane = angle * (32. / 6.2831853) + .32 * sin(6. * angle) + .55 * r;
    float seed = fract(sin(mod(floor(lane), 32.) * 78.233 + 2.1) * 4375.5453);
    float age = fract(clock * (.27 + .09 * seed) + seed);
    float front = .48 - .41 * age * (.6 + .4 * age);
    float behind = r - front;
    float width = mix(.105, .046, age);
    float tail = smoothstep(-.017, .003, behind) * (1. - smoothstep(.003, width, behind));
    float across = fract(lane) - .5;
    float strand = exp(-across * across * 32.);
    float fade = smoothstep(0., .09, age) * smoothstep(.12, .23, front) * smoothstep(.015, .32, field);
    float glint = strand * tail * fade;

    // A broader trough follows the same inward motion in the refraction.
    float wave = sin(22. * r + clock * 2.6 + 1.4 * sin(5. * angle));
    float pull = sqrt(strength) * field;
    vec2 direction = outward * scale / aspect;
    float bend = strength * (.052 + (1. - steady) * (.014 * wave + .009 * glint));
    vec2 uv = vUv + direction * field * (bend + .039 * cold + .012 * together)
      + f * scale / aspect * echoField * .065;
    vec3 ray = roomLight(uv);
    vec3 source = .5 * (roomLight(uv + direction * .045) + roomLight(uv + direction * .09));
    float absorb = smoothstep(.12, 1., field);
    ray *= 1. - pull * (.26 + .58 * absorb + .07 * wave);
    ray += source * vec3(.72, .9, 1.) * sqrt(strength) * glint * .38 * (1. - .85 * absorb);
    ray *= mix(vec3(1.), vec3(.57, .91, 1.46), cold * field);
    ray *= 1. - .075 * echoField;
    gl_FragColor = vec4(ray, smoothstep(0., .08, max(field, echoField)));
  }
`,aS=[`psi`,`hr`,`bp`,`consciousness`],oS=`twin-singularity.balance-patch.v1`;function sS(e){return structuredClone(e)}function cS(e){return typeof e==`object`&&!!e&&!Array.isArray(e)}var lS={cues:sS(s2),vitals:sS(n2),effects:sS(r2)};function uS(e){if(e)return e;try{return typeof localStorage<`u`?localStorage:null}catch{return null}}function dS(e){return typeof e==`number`&&Number.isFinite(e)}function fS(e,t){if(!cS(e))return;let n={};for(let r of aS){if(!(r in e))continue;let i=e[r],a=t?.[r];i===null?a!==void 0&&(n[r]=null):dS(i)&&i!==a&&(n[r]=i)}return Object.keys(n).length?n:void 0}function pS(e,t){if(Array.isArray(t)){let n={};if(Array.isArray(e))for(let r=0;r<Math.min(e.length,t.length);r++){let i=pS(e[r],t[r]);i!==void 0&&(n[String(r)]=i)}else if(cS(e))for(let[r,i]of Object.entries(e)){let e=Number(r);if(!Number.isInteger(e)||e<0||e>=t.length)continue;let a=pS(i,t[e]);a!==void 0&&(n[String(e)]=a)}return Object.keys(n).length?n:void 0}if(cS(t)){if(!cS(e))return;let n={};for(let[r,i]of Object.entries(e)){if(!Object.hasOwn(t,r))continue;let e=pS(i,t[r]);e!==void 0&&(n[r]=e)}return Object.keys(n).length?n:void 0}if(typeof t==`number`)return dS(e)&&e!==t?e:void 0;if(typeof t==`string`)return typeof e==`string`&&e!==t?e:void 0}function mS(e){let t={version:1};if(!cS(e))return t;if(cS(e.cues)){let n={};for(let[t,r]of Object.entries(e.cues)){let e=Number(t);if(!Number.isInteger(e)||e<0||e>=lS.cues.length||!cS(r))continue;let i={};for(let[t,n]of Object.entries(r)){let r=Number(t),a=lS.cues[e][r];if(!a||!cS(n))continue;let o={};`left`in n&&dS(n.left)&&n.left!==a.left&&(o.left=n.left),`ramp`in n&&(n.ramp===null&&a.ramp!==void 0?o.ramp=null:dS(n.ramp)&&n.ramp>=0&&n.ramp!==a.ramp&&(o.ramp=n.ramp));let s=fS(n.kick,a.kick);s&&(o.kick=s);let c=fS(n.neutral,a.neutral);c&&(o.neutral=c),`jitter`in n&&(n.jitter===null&&a.jitter!==void 0?o.jitter=null:dS(n.jitter)&&n.jitter!==a.jitter&&(o.jitter=n.jitter)),`surge`in n&&(n.surge===null&&a.surge!==void 0?o.surge=null:dS(n.surge)&&n.surge!==a.surge&&(o.surge=n.surge)),Object.keys(o).length&&(i[String(r)]=o)}Object.keys(i).length&&(n[String(e)]=i)}Object.keys(n).length&&(t.cues=n)}let n=pS(e.vitals,lS.vitals);cS(n)&&(t.vitals=n);let r=pS(e.effects,lS.effects);return cS(r)&&(t.effects=r),t}function hS(e){if(e===void 0)return 0;if(cS(e)){let t=0;for(let n of Object.values(e))t+=hS(n);return t}return 1}function gS(e){return e?hS(e.cues)+hS(e.vitals)+hS(e.effects):0}function _S(e){return gS(e)===0}function vS(e,t,n){if(Array.isArray(e)&&Array.isArray(t)){e.length=t.length;for(let r=0;r<t.length;r++){let i=Array.isArray(n)&&r<n.length&&n[r]!==void 0||cS(n)&&String(r)in n?Array.isArray(n)?n[r]:n[String(r)]:void 0;typeof t[r]==`object`&&t[r]!==null?((typeof e[r]!=`object`||e[r]===null)&&(e[r]=sS(t[r])),vS(e[r],t[r],i)):e[r]=i===void 0?t[r]:i}}else if(cS(e)&&cS(t)){let r=cS(n)?n:void 0;for(let n of Object.keys(t)){let i=t[n],a=r&&Object.hasOwn(r,n)?r[n]:void 0;typeof i==`object`&&i?((typeof e[n]!=`object`||e[n]===null)&&(e[n]=sS(i)),vS(e[n],i,a)):e[n]=a===void 0?i:a}}}function yS(e,t){if(!e&&!t)return;let n={};if(e)for(let[t,r]of Object.entries(e))typeof r==`number`&&(n[t]=r);if(t)for(let e of aS){if(!(e in t))continue;let r=t[e];r===null?delete n[e]:dS(r)&&(n[e]=r)}if(Object.keys(n).length!==0||e)return n}function bS(e){let t=e?mS(e):null;for(let e=0;e<lS.cues.length;e++){let n=lS.cues[e],r=t?.cues?.[String(e)],i=n.map((e,t)=>{let n=sS(e),i=r?.[String(t)];if(!i)return n;if(i.left!==void 0&&(n.left=i.left),`ramp`in i&&(i.ramp===null?delete n.ramp:i.ramp!==void 0&&(n.ramp=i.ramp)),i.kick){let t=yS(e.kick,i.kick);t?n.kick=t:delete n.kick}if(i.neutral){let t=yS(e.neutral,i.neutral);t?n.neutral=t:delete n.neutral}return`jitter`in i&&(i.jitter===null?delete n.jitter:i.jitter!==void 0&&(n.jitter=i.jitter)),`surge`in i&&(i.surge===null?delete n.surge:i.surge!==void 0&&(n.surge=i.surge)),n});r&&i.sort((e,t)=>t.left-e.left),s2[e].splice(0,s2[e].length,...i)}vS(n2,lS.vitals,t?.vitals),vS(r2,lS.effects,t?.effects)}function xS(e){let t=uS(e);if(!t)return null;let n=t.getItem(oS);if(!n)return null;try{let e=mS(JSON.parse(n));return _S(e)?null:e}catch{return null}}function SS(e,t){let n=uS(t),r=e?mS(e):null;return!r||_S(r)?(n?.removeItem(oS),null):(n?.setItem(oS,JSON.stringify(r)),r)}function CS(e){SS(null,e),bS(null)}function wS(e){let t=e.trim(),n;if(!t)return{patch:null,error:`JSON 내용이 비어 있습니다.`};try{n=JSON.parse(t)}catch{return{patch:null,error:`JSON 문법 오류가 있습니다. 괄호와 쉼표를 확인해 주세요.`}}return cS(n)?!(`cues`in n||`vitals`in n||`effects`in n||`version`in n)&&Object.keys(n).length>0?{patch:null,error:`인식할 수 있는 키(cues, vitals, effects)가 없습니다.`}:{patch:mS(n)}:{patch:null,error:`JSON 최상위는 객체({ ... })여야 합니다.`}}function TS(e,t){let n=e;for(let e of t){if(n==null)return;if(Array.isArray(n))n=n[Number(e)];else if(cS(n)&&Object.hasOwn(n,e))n=n[e];else return}return n}function ES(e,t,n,r){let i=sS(e);i[t]||(i[t]={});let a=i[t];for(let e=0;e<n.length-1;e++){let t=n[e];cS(a[t])||(a[t]={}),a=a[t]}return a[n[n.length-1]]=r,mS(i)}function eC(e,t,n){let r=TS(lS[t],n),i=TS(e[t],n);return i!==void 0&&i!==r?{value:i,def:r,changed:!0}:{value:r,def:r,changed:!1}}function tC(e,t,n,r){let i=sS(e);i.cues||={};let a=String(t);i.cues[a]||(i.cues[a]={});let o=String(n);return i.cues[a][o]||(i.cues[a][o]={}),r(i.cues[a][o]),mS(i)}function nC(e,t,n){let r=lS.cues[t][n],i=e.cues?.[String(t)]?.[String(n)],a=sS(r);if(i){if(i.left!==void 0&&(a.left=i.left),`ramp`in i&&(i.ramp===null?delete a.ramp:i.ramp!==void 0&&(a.ramp=i.ramp)),i.kick){let e=yS(r.kick,i.kick);e?a.kick=e:delete a.kick}if(i.neutral){let e=yS(r.neutral,i.neutral);e?a.neutral=e:delete a.neutral}`jitter`in i&&(i.jitter===null?delete a.jitter:i.jitter!==void 0&&(a.jitter=i.jitter)),`surge`in i&&(i.surge===null?delete a.surge:i.surge!==void 0&&(a.surge=i.surge))}return{cue:a,def:r,patch:i}}var rC=[`1 진정제`,`2 승압제`,`3 중화제`];function iC(e){switch(e.kind){case`lever`:return e.up?`레버 올림`:`레버 내림`;case`slider`:return`진정제 슬라이더 ${Math.round(e.value*100)}%`;case`slider2`:return`산소 슬라이더 ${Math.round(e.value*100)}%`;case`knob`:return`다이얼 → ${e.value+1}`;case`button`:return`감각 ${C8[e.index]} 토글`;case`drug`:return`투약 ${rC[e.index]??e.index}`;case`digit`:return`숫자 ${e.digit}`}}function aC(e,t,n,r){let i=gS(xS()),a=document.createElement(`div`);a.className=`tp`,a.innerHTML=`
    <div class="tp-head">
      <b>TEST</b> <span class="tp-hint">[F2] 접기</span>
      ${i?`<span class="tp-patch">밸런스 패치 ${i}개 적용 중</span>`:``}
      <button type="button" class="tp-bal-btn" data-act="balance">밸런스 조절</button>
    </div>
    <div class="tp-body">
      <div class="tp-row" role="group" aria-label="쉘리 공간 왜곡">
        쉘리 공간 왜곡
        ${[`자동`,`끄기`,`1단계`,`2단계`,`3단계`].map((e,t)=>`<button type="button" data-gravity="${t-1}" aria-pressed="${t===0}">${e}</button>`).join(``)}
      </div>
      <label class="tp-gravity">
        왜곡 강도
        <input type="range" min="1" max="3" step="0.01" value="1" aria-label="왜곡 강도">
        <output>자동</output>
      </label>
      <table class="tp-state"></table>
      <div class="tp-row tp-cps">${c8.map((e,t)=>`<button data-cp="${t}">CP${t+1}</button>`).join(``)}</div>
      <div class="tp-row">
        <button data-act="intro">ESC 처음부터</button>
        <button data-act="pause">⏸ 시간 정지</button>
        <button data-act="plus">+10초</button>
        <button data-act="clear">CP 통과</button>
        <button data-act="rollback">회귀</button>
      </div>
      <div class="tp-sets">
        <label>폭주도 <input type="range" min="0" max="100" data-set="psi"></label>
        <label>의식 <input type="range" min="0" max="100" data-set="consciousness"></label>
        <label>맥박 <input type="range" min="0" max="200" data-set="hr"></label>
        <label>혈압 <input type="range" min="0" max="200" data-set="bp"></label>
      </div>
      <ol class="tp-log"></ol>
    </div>`,e.appendChild(a);let o=a.querySelector(`.tp-state`),s=a.querySelector(`.tp-log`),c=a.querySelector(`[data-act="pause"]`),l=a.querySelector(`.tp-gravity input`),u=a.querySelector(`.tp-gravity output`),d=a.querySelectorAll(`[data-gravity]`),f=e=>{r(e<0?null:e),l.value=String(Math.max(1,e)),u.value=e<0?`자동`:e?e.toFixed(2):`꺼짐`,d.forEach(t=>t.setAttribute(`aria-pressed`,String(Number(t.dataset.gravity)===e)))};l.addEventListener(`input`,()=>f(l.valueAsNumber)),l.addEventListener(`click`,()=>f(l.valueAsNumber));let p=(e,n=``)=>{let r=document.createElement(`li`);for(r.className=n,r.textContent=`${t.loop.time.toFixed(1).padStart(5)}s  ${e}`,s.prepend(r);s.children.length>12;)s.lastElementChild.remove()};t.events.on(`panel`,e=>p(`${iC(e)}  [${Ey[e2(e)]}]`)),t.events.on(`rollback`,({reason:e})=>p(`회귀: ${e}`,`bad`)),t.events.on(`stageClear`,({stage:e})=>p(`CP${e+1} 통과 (${t.memory.routes[e]===`blue`?`파랑`:`노랑`})`,`good`)),t.events.on(`fx`,({key:e})=>p(`FX `+e)),t.events.on(`escape`,()=>p(`함께 탈출 (엔딩 B)`,`good`)),t.events.on(`subjectDeath`,()=>p(`피험자 사망 (엔딩 A 조건) — CP 버튼으로 다시 시작`,`bad`));let m=e=>{let n=t.loop.panel.knob;t.memory.stage=e,t.loop=hb(t.memory),t.loop.panel.knob=n,t.events.emit(`loopStart`,{loop:t.memory.loop}),p(`CP${e+1}로 이동 (상태 초기화)`,`good`)};a.addEventListener(`click`,e=>{let r=e.target.closest(`button`);if(r){if(r.dataset.gravity!==void 0)f(Number(r.dataset.gravity));else if(r.dataset.act===`balance`)location.href=`?balance`;else if(!t.intro){if(r.dataset.act===`intro`)n.paused=!1,t.newGame();else switch(r.dataset.cp&&m(Number(r.dataset.cp)),r.dataset.act){case`pause`:n.paused=!n.paused;break;case`plus`:t.loop.time+=10;break;case`clear`:f8(t);break;case`rollback`:t.rollback(`debug`)}}}}),a.querySelectorAll(`[data-set]`).forEach(e=>{e.addEventListener(`input`,()=>{if(t.intro)return;let n=Number(e.value),{loop:r}=t;switch(e.dataset.set){case`psi`:r.readouts.psi=n/100;break;case`consciousness`:r.readouts.consciousness=n/100;break;case`hr`:r.base.hr=n;break;case`bp`:r.base.bp=n}})}),window.addEventListener(`keydown`,e=>{e.key===`F2`&&(e.preventDefault(),a.classList.toggle(`folded`))});let h=0;return e=>{if(c.classList.toggle(`on`,n.paused),c.textContent=n.paused?`▶ 시간 재개`:`⏸ 시간 정지`,(h+=e)<.1)return;h=0;let{loop:r,memory:i}=t,a=r.readouts,s=r.panel,l=e=>`${(e*100).toFixed(1)}%`,u=d2(t),d=[[`CP / 루프`,`CP${Math.min(i.stage,c8.length-1)+1} · LOOP ${i.loop} · ${r.time.toFixed(1)}s${n.paused?` (정지)`:``}`],[`다음 이벤트`,u&&!r.ended?`${u.left}초 · ${u.name}`:`-`],[`폭주도`,l(a.psi),a.psi>=.8?`bad`:``],[`의식`,l(a.consciousness),a.consciousness<=.2?`bad`:``],[`맥박 / 혈압`,`${a.hr} / ${a.bpSys}`],[`심전도 흔들림`,a.ecgNoise.toFixed(2)],[`경보 / 상태`,`${a.alarm} / ${a2[a.condition]}`,a.alarm===`normal`?``:`bad`],[`다음 약효`,[0,1].map(e=>rC[e]+` `+t.drugStrength(e)+`%`).join(` · `)],[`억제 번호`,r.script.calm<0?`-`:String(r.script.calm+1)],[`루트`,i.stage<4?`-`:t.conversation?`진엔딩`:`일반`],[`다이얼 · 슬라이더`,`${s.knob+1} · 진정제 ${Math.round(s.slider*100)}% · 산소 ${Math.round(s.slider2*100)}%`],[`감각 (ON)`,C8.filter((e,t)=>s.senses[t]).join(` `)||`-`],[`칩 / 중화제`,`${r.chip.disabled?`해제(0625)`:r.chip.prompt?`요구: ${r.chip.prompt} (오답 ${r.chip.wrong})`:`대기`} / ${r.neutral.done?`완료(오감 버튼 정지)`:r.neutral.falling?`하강 중`:r.neutral.holdUntil>=0?`99% 정지`:r.neutral.used?`상승 중`:t.neutralizerReady()?`투입 가능`:`-`}`],[`파랑 조건`,[0,1,2,3].map(e=>`CP${e+1} ${i.routes[e]?i.routes[e]===`blue`?`성공`:`실패`:`-`}`).join(` `)]];o.innerHTML=d.map(([e,t,n])=>`<tr class="${n??``}"><th>${e}</th><td>${t}</td></tr>`).join(``)}}var oC=700,sC=1300,cC=1700,lC=[4e3,3100,5e3,4300],uC=[2850,2750,1800,1750],dC=2200;function fC(e,t,n){let r=document.createElement(`div`);r.className=`cpfx`,r.innerHTML=`
    <div class="cpfx-lid top"></div><div class="cpfx-lid bottom"></div>
    <div class="cpfx-recall"><div class="cpfx-grain"></div>
      <div class="cpfx-text"><h3 class="cpfx-title"></h3><div class="cpfx-lines"></div></div></div>`,e.appendChild(r);let i=r.querySelector(`.cpfx-title`),a=r.querySelector(`.cpfx-lines`),o=!1;t.events.on(`note`,()=>{o=!0});let s=null,c=null,l=null,u=[],d=(e,t)=>u.push(window.setTimeout(t,e)),f=()=>{l=null,u.forEach(clearTimeout),u=[]},p=()=>r.classList.contains(`reply`),m=(e,n)=>{let r=x(e,t.memory.routes,n);if(b.find(t=>t.stage===e)){let e=r.map(e=>e.key.slice(9));return{title:``,lines:r.map(y),actors:r.map(e=>e.actor),ids:e}}return{title:``,lines:[c8[e]?.title??``],actors:[],ids:[]}},h=()=>{f(),r.className=`cpfx`;let e=c;c=null,e!==null&&t.events.emit(`recallEnd`,{stage:e})},g=()=>{c===null||r.classList.contains(`opening`)||(f(),r.className=`cpfx on opening`,d(dC,h))},_=(e,n)=>{f(),c=e;let s=m(e,n);i.textContent=s.title,a.innerHTML=``,r.className=`cpfx on closing`,o&&t.events.emit(`fx`,{key:`pencil`}),o=!1;let u=e===3&&s.ids[0]===`cp4g1`&&!n?1750:oC;d(u,()=>r.classList.replace(`closing`,`closed`)),s.title&&(d(u,()=>i.classList.add(`show`)),u+=sC);let _=n=>{if(lb()){d(20,()=>_(n));return}if(n===s.lines.length){p()?(a.replaceChildren(),d(1e3,h)):g();return}let i=s.ids[n];(i===`cp2g2`||i===`cp3g2`)&&(r.className=`cpfx on reply`,a.replaceChildren(),i===`cp3g2`?t.events.emit(`fx`,{key:`bitter1`}):(l=`smile1`,d(600,()=>{l=`smile2`})));let o=document.createElement(`p`);o.textContent=s.lines[n],a.appendChild(o),i&&pb(i,s.actors[n]===`shelley`);let c=n===s.lines.length-1,u=s.lines.length===1?cC:c?uC[e]:lC[e];d(u+(c&&!p()?400:0),()=>_(n+1))};d(u+(s.lines.length?0:400),()=>_(0)),i.classList.remove(`show`)};t.events.on(`loopStart`,()=>{t.intro&&(f(),s=c=null,o=!1,r.className=`cpfx`)}),t.events.on(`stageClear`,({stage:e,mouthBlocked:t})=>{s={stage:e,mouthBlocked:!!t}});let v=e=>{c!==null&&(p()||r.classList.contains(`closed`))&&(e instanceof KeyboardEvent&&e.code!==`Space`||(e.preventDefault(),e.stopPropagation(),db(),p()?h():g()))};return window.addEventListener(`pointerdown`,v),window.addEventListener(`keydown`,v,!0),{update(){if(s===null||n())return;let{stage:e,mouthBlocked:t}=s;s=null,_(e,t)},get smile(){return l},get playing(){return c!==null||s!==null}}}var pC={type:`change`},mC={type:`start`},hC={type:`end`},gC=new ws,_C=new _s,vC=Math.cos(70*G.DEG2RAD),yC=new q,bC=2*Math.PI,xC={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},SC=1e-6,CC=class extends Tm{constructor(e,t=null){super(e,t),this.state=xC.NONE,this.target=new q,this.cursor=new q,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:`ArrowLeft`,UP:`ArrowUp`,RIGHT:`ArrowRight`,BOTTOM:`ArrowDown`},this.mouseButtons={LEFT:k.ROTATE,MIDDLE:k.DOLLY,RIGHT:k.PAN},this.touches={ONE:A.ROTATE,TWO:A.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._cursorStyle=`auto`,this._domElementKeyEvents=null,this._lastPosition=new q,this._lastQuaternion=new mr,this._lastTargetPosition=new q,this._quat=new mr().setFromUnitVectors(e.up,new q(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new wm,this._sphericalDelta=new wm,this._scale=1,this._panOffset=new q,this._rotateStart=new K,this._rotateEnd=new K,this._rotateDelta=new K,this._panStart=new K,this._panEnd=new K,this._panDelta=new K,this._dollyStart=new K,this._dollyEnd=new K,this._dollyDelta=new K,this._dollyDirection=new q,this._mouse=new K,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=TC.bind(this),this._onPointerDown=wC.bind(this),this._onPointerUp=EC.bind(this),this._onContextMenu=ow.bind(this),this._onMouseWheel=nw.bind(this),this._onKeyDown=rw.bind(this),this._onTouchStart=iw.bind(this),this._onTouchMove=aw.bind(this),this._onMouseDown=ew.bind(this),this._onMouseMove=tw.bind(this),this._interceptControlDown=sw.bind(this),this._interceptControlUp=cw.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}set cursorStyle(e){this._cursorStyle=e,e===`grab`?this.domElement.style.cursor=`grab`:this.domElement.style.cursor=`auto`}get cursorStyle(){return this._cursorStyle}connect(e){super.connect(e),this.domElement.addEventListener(`pointerdown`,this._onPointerDown),this.domElement.addEventListener(`pointercancel`,this._onPointerUp),this.domElement.addEventListener(`contextmenu`,this._onContextMenu),this.domElement.addEventListener(`wheel`,this._onMouseWheel,{passive:!1}),this.domElement.ownerDocument.addEventListener(`keydown`,this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction=`none`}disconnect(){this.state=xC.NONE,this.domElement.removeEventListener(`pointerdown`,this._onPointerDown),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.domElement.removeEventListener(`pointercancel`,this._onPointerUp),this.domElement.removeEventListener(`wheel`,this._onMouseWheel),this.domElement.removeEventListener(`contextmenu`,this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.ownerDocument.removeEventListener(`keydown`,this._interceptControlDown,{capture:!0}),this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{capture:!0}),this._controlActive=!1,this._pointers.length=0,this._pointerPositions={},this.domElement.style.touchAction=``,this.domElement.style.cursor=`auto`}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(e){e.addEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=e}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener(`keydown`,this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(pC),this.update(),this.state=xC.NONE}pan(e,t){this._pan(e,t),this.update()}dollyIn(e){this._dollyIn(e),this.update()}dollyOut(e){this._dollyOut(e),this.update()}rotateLeft(e){this._rotateLeft(e),this.update()}rotateUp(e){this._rotateUp(e),this.update()}update(e=null){let t=this.object.position;yC.copy(t).sub(this.target),yC.applyQuaternion(this._quat),this._spherical.setFromVector3(yC),this.autoRotate&&this.state===xC.NONE&&this._rotateLeft(this._getAutoRotationAngle(e)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let n=this.minAzimuthAngle,r=this.maxAzimuthAngle;isFinite(n)&&isFinite(r)&&(n<-Math.PI?n+=bC:n>Math.PI&&(n-=bC),r<-Math.PI?r+=bC:r>Math.PI&&(r-=bC),n<=r?this._spherical.theta=Math.max(n,Math.min(r,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(n+r)/2?Math.max(n,this._spherical.theta):Math.min(r,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let i=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{let e=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),i=e!=this._spherical.radius}if(yC.setFromSpherical(this._spherical),yC.applyQuaternion(this._quatInverse),t.copy(this.target).add(yC),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let e=null;if(this.object.isPerspectiveCamera){let t=yC.length();e=this._clampDistance(t*this._scale);let n=t-e;this.object.position.addScaledVector(this._dollyDirection,n),this.object.updateMatrixWorld(),i=!!n}else if(this.object.isOrthographicCamera){let t=new q(this._mouse.x,this._mouse.y,0);t.unproject(this.object);let n=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),i=n!==this.object.zoom;let r=new q(this._mouse.x,this._mouse.y,0);r.unproject(this.object),this.object.position.sub(r).add(t),this.object.updateMatrixWorld(),e=yC.length()}else console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled.`),this.zoomToCursor=!1;e!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(e).add(this.object.position):(gC.origin.copy(this.object.position),gC.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(gC.direction))<vC?this.object.lookAt(this.target):(_C.setFromNormalAndCoplanarPoint(this.object.up,this.target),gC.intersectPlane(_C,this.target))))}else if(this.object.isOrthographicCamera){let e=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),e!==this.object.zoom&&(this.object.updateProjectionMatrix(),i=!0)}return this._scale=1,this._performCursorZoom=!1,i||this._lastPosition.distanceToSquared(this.object.position)>SC||8*(1-this._lastQuaternion.dot(this.object.quaternion))>SC||this._lastTargetPosition.distanceToSquared(this.target)>SC?(this.dispatchEvent(pC),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(e){return e===null?bC/60/60*this.autoRotateSpeed:bC/60*this.autoRotateSpeed*e}_getZoomScale(e){let t=Math.abs(e*.01);return .95**(this.zoomSpeed*t)}_rotateLeft(e){this._sphericalDelta.theta-=e}_rotateUp(e){this._sphericalDelta.phi-=e}_panLeft(e,t){yC.setFromMatrixColumn(t,0),yC.multiplyScalar(-e),this._panOffset.add(yC)}_panUp(e,t){this.screenSpacePanning===!0?yC.setFromMatrixColumn(t,1):(yC.setFromMatrixColumn(t,0),yC.crossVectors(this.object.up,yC)),yC.multiplyScalar(e),this._panOffset.add(yC)}_pan(e,t){let n=this.domElement;if(this.object.isPerspectiveCamera){let r=this.object.position;yC.copy(r).sub(this.target);let i=yC.length();i*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*e*i/n.clientHeight,this.object.matrix),this._panUp(2*t*i/n.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(e*(this.object.right-this.object.left)/this.object.zoom/n.clientWidth,this.object.matrix),this._panUp(t*(this.object.top-this.object.bottom)/this.object.zoom/n.clientHeight,this.object.matrix)):(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - pan disabled.`),this.enablePan=!1)}_dollyOut(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_dollyIn(e){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=e:(console.warn(`WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled.`),this.enableZoom=!1)}_updateZoomParameters(e,t){if(!this.zoomToCursor)return;this._performCursorZoom=!0;let n=this.domElement.getBoundingClientRect(),r=e-n.left,i=t-n.top,a=n.width,o=n.height;this._mouse.x=r/a*2-1,this._mouse.y=-(i/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(e){return Math.max(this.minDistance,Math.min(this.maxDistance,e))}_handleMouseDownRotate(e){this._rotateStart.set(e.clientX,e.clientY)}_handleMouseDownDolly(e){this._updateZoomParameters(e.clientX,e.clientY),this._dollyStart.set(e.clientX,e.clientY)}_handleMouseDownPan(e){this._panStart.set(e.clientX,e.clientY)}_handleMouseMoveRotate(e){this._rotateEnd.set(e.clientX,e.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bC*this._rotateDelta.x/t.clientHeight),this._rotateUp(bC*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(e){this._dollyEnd.set(e.clientX,e.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.zoomToCursor&&(this._performCursorZoom=!0,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()),this.update()}_handleMouseMovePan(e){this._panEnd.set(e.clientX,e.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(e){this._updateZoomParameters(e.clientX,e.clientY),e.deltaY<0?this._dollyIn(this._getZoomScale(e.deltaY)):e.deltaY>0&&this._dollyOut(this._getZoomScale(e.deltaY)),this.update()}_handleKeyDown(e){let t=!1;switch(e.code){case this.keys.UP:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(bC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),t=!0;break;case this.keys.BOTTOM:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateUp(-bC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),t=!0;break;case this.keys.LEFT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(bC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),t=!0;break;case this.keys.RIGHT:e.ctrlKey||e.metaKey||e.shiftKey?this.enableRotate&&this._rotateLeft(-bC*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),t=!0}t&&(e.preventDefault(),this.update())}_handleTouchStartRotate(e){if(this._pointers.length===1)this._rotateStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateStart.set(n,r)}}_handleTouchStartPan(e){if(this._pointers.length===1)this._panStart.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panStart.set(n,r)}}_handleTouchStartDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyStart.set(0,i)}_handleTouchStartDollyPan(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enablePan&&this._handleTouchStartPan(e)}_handleTouchStartDollyRotate(e){this.enableZoom&&this._handleTouchStartDolly(e),this.enableRotate&&this._handleTouchStartRotate(e)}_handleTouchMoveRotate(e){if(this._pointers.length==1)this._rotateEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._rotateEnd.set(n,r)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);let t=this.domElement;this._rotateLeft(bC*this._rotateDelta.x/t.clientHeight),this._rotateUp(bC*this._rotateDelta.y/t.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(e){if(this._pointers.length===1)this._panEnd.set(e.pageX,e.pageY);else{let t=this._getSecondPointerPosition(e),n=.5*(e.pageX+t.x),r=.5*(e.pageY+t.y);this._panEnd.set(n,r)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(e){let t=this._getSecondPointerPosition(e),n=e.pageX-t.x,r=e.pageY-t.y,i=Math.sqrt(n*n+r*r);this._dollyEnd.set(0,i),this._dollyDelta.set(0,(this._dollyEnd.y/this._dollyStart.y)**+this.zoomSpeed),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);let a=(e.pageX+t.x)*.5,o=(e.pageY+t.y)*.5;this._updateZoomParameters(a,o)}_handleTouchMoveDollyPan(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enablePan&&this._handleTouchMovePan(e)}_handleTouchMoveDollyRotate(e){this.enableZoom&&this._handleTouchMoveDolly(e),this.enableRotate&&this._handleTouchMoveRotate(e)}_addPointer(e){this._pointers.push(e.pointerId)}_removePointer(e){delete this._pointerPositions[e.pointerId];for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId){this._pointers.splice(t,1);return}}_isTrackingPointer(e){for(let t=0;t<this._pointers.length;t++)if(this._pointers[t]==e.pointerId)return!0;return!1}_trackPointer(e){let t=this._pointerPositions[e.pointerId];t===void 0&&(t=new K,this._pointerPositions[e.pointerId]=t),t.set(e.pageX,e.pageY)}_getSecondPointerPosition(e){let t=e.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[t]}_customWheelEvent(e){let t=e.deltaMode,n={clientX:e.clientX,clientY:e.clientY,deltaY:e.deltaY};switch(t){case 1:n.deltaY*=16;break;case 2:n.deltaY*=100}return e.ctrlKey&&!this._controlActive&&(n.deltaY*=10),n}};function wC(e){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(e.pointerId),this.domElement.ownerDocument.addEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.addEventListener(`pointerup`,this._onPointerUp)),this._isTrackingPointer(e)||(this._addPointer(e),e.pointerType===`touch`?this._onTouchStart(e):this._onMouseDown(e),this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grabbing`)))}function TC(e){this.enabled!==!1&&(e.pointerType===`touch`?this._onTouchMove(e):this._onMouseMove(e))}function EC(e){switch(this._removePointer(e),this._pointers.length){case 0:this.domElement.releasePointerCapture(e.pointerId),this.domElement.ownerDocument.removeEventListener(`pointermove`,this._onPointerMove),this.domElement.ownerDocument.removeEventListener(`pointerup`,this._onPointerUp),this.dispatchEvent(hC),this.state=xC.NONE,this._cursorStyle===`grab`&&(this.domElement.style.cursor=`grab`);break;case 1:let t=this._pointers[0],n=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:n.x,pageY:n.y})}}function ew(e){let t;switch(e.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case k.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(e),this.state=xC.DOLLY;break;case k.ROTATE:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=xC.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=xC.ROTATE}break;case k.PAN:if(e.ctrlKey||e.metaKey||e.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(e),this.state=xC.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(e),this.state=xC.PAN}break;default:this.state=xC.NONE}this.state!==xC.NONE&&this.dispatchEvent(mC)}function tw(e){switch(this.state){case xC.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(e);break;case xC.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(e);break;case xC.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(e)}}function nw(e){this.enabled!==!1&&this.enableZoom!==!1&&this.state===xC.NONE&&(e.preventDefault(),this.dispatchEvent(mC),this._handleMouseWheel(this._customWheelEvent(e)),this.dispatchEvent(hC))}function rw(e){this.enabled!==!1&&this._handleKeyDown(e)}function iw(e){switch(this._trackPointer(e),this._pointers.length){case 1:switch(this.touches.ONE){case A.ROTATE:if(this.enableRotate===!1){this.state=xC.NONE;break}this._handleTouchStartRotate(e),this.state=xC.TOUCH_ROTATE;break;case A.PAN:if(this.enablePan===!1){this.state=xC.NONE;break}this._handleTouchStartPan(e),this.state=xC.TOUCH_PAN;break;default:this.state=xC.NONE}break;case 2:switch(this.touches.TWO){case A.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(e),this.state=xC.TOUCH_DOLLY_PAN;break;case A.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(e),this.state=xC.TOUCH_DOLLY_ROTATE;break;default:this.state=xC.NONE}break;default:this.state=xC.NONE}this.state!==xC.NONE&&this.dispatchEvent(mC)}function aw(e){switch(this._trackPointer(e),this.state){case xC.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(e),this.update();break;case xC.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(e),this.update();break;case xC.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(e),this.update();break;case xC.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(e),this.update();break;default:this.state=xC.NONE}}function ow(e){this.enabled!==!1&&e.preventDefault()}function sw(e){e.key===`Control`&&(this._controlActive=!0,this.domElement.ownerDocument.addEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}function cw(e){e.key===`Control`&&(this._controlActive=!1,this.domElement.ownerDocument.removeEventListener(`keyup`,this._interceptControlUp,{passive:!0,capture:!0}))}var lw=e=>Math.min(1,Math.max(0,e)),uw={room:.45,hive:.14,harvest:.3,hands:.35*1.1604822};function dw(e,t,n,r){let i=e.memory.stage,a=Math.max(0,e.loop.time),o={room:1,hive:0,harvest:0,hands:0,cutoff:2e4};if(t)return{...o,hive:1};if(n)return{...o,room:0,hands:+(n===`B`)};if(i===0){let t=e.loop.openingElapsed,n=t===void 0?1:lw((t-.25)/.82);o.room=.18+.82*n,o.hive=.08+.92*n;let r=function(e){return g2(e,-.35,-.08)*(1-g2(e,.06,.72))}(h2(e));o.cutoff*=1-.95*r,o.hive*=1-.74*r,o.room*=1-.43*r}if(i===1){let t=a/30*Math.PI/2;o.hive=Math.cos(t),o.harvest=Math.sin(t);let n=lw((.2-v2(e))/.12);o.cutoff*=1-.94*n,o.hive*=1-.68*n,o.harvest*=1-.68*n}if(i===2&&(o.harvest=1),i===3){let t=s2[3].filter(e=>e.memoryLine).slice(0,4),n=t.reduce((e,t)=>e+lw((a-(30-t.left))/2.5)/4,0);o.harvest=1-n,o.cutoff*=.015**n;let i=e.memory.routes;if(e.loop.chip.disabled&&r!==void 0&&i[0]===`blue`&&i[1]===`blue`&&i[2]===`blue`){let e=Math.max(r,30-t[0].left),n=lw((a-e)/Math.max(.001,30-e));o.hands=n*n*(3-2*n)}}return e.conversation&&(o.hands=1),o}function fw(e,t,n,r=()=>void 0,i=()=>!1){let a=eb.getBus(`bgm`),o=eb.getContext();if(!o||!a)return()=>{};let s=o.createBiquadFilter();s.type=`lowpass`,s.Q.value=-3,s.frequency.value=2e4;let c=o.createBiquadFilter();c.frequency.value=2e4,c.Q.value=-3,c.connect(a),s.connect(c);let l=Object.keys(uw).map(e=>{let t=new Audio;t.preload=`metadata`,t.loop=!0,t.src=`./audio/bgm/`+e+`.mp3`;let n=o.createGain();return n.gain.value=0,o.createMediaElementSource(t).connect(n),n.connect(e===`harvest`||e===`hive`?s:c),{id:e,player:t,gain:n,target:0,silentSince:0,blocked:!1}}),u,d,f=e.memory,p=t(),m=2e4;function h(){for(let e of l)e.player.pause(),e.player.currentTime=0,e.gain.gain.cancelScheduledValues(o.currentTime),e.gain.gain.value=e.target=0}e.events.on(`escape`,()=>{u=`B`}),e.events.on(`subjectDeath`,()=>{u=`A`}),e.events.on(`loopStart`,()=>{d=void 0,u=void 0,f!==e.memory&&(f=e.memory,h())}),e.events.on(`panel`,()=>{e.memory.stage===3&&e.loop.chip.disabled&&(d??=e.loop.time)});let g=!1,_=!1,v,y=()=>{i()!==_&&(_=i(),window.clearTimeout(v),v=_?window.setTimeout(()=>{v=void 0,i()&&y()},160):void 0);let a=t();a&&!p&&(u=void 0,h()),p=a;let f=dw(e,a,u,d),b=r();if(b!==void 0){let e=lw((b-.14)/1.02);f.cutoff=2e4*.014**e,f.room=1-e+lw((b-1.6)/.8),f.hive=1-e+lw((b-2.34)/.46),b>1.6&&(f.cutoff=280*(2e4/280)**lw((b-1.6)/1.2))}let x=o.currentTime;g!==e.reading&&(g=e.reading,c.frequency.setTargetAtTime(g?480:2e4,x,g?.032:.09));let S=n()&&v===void 0||document.hidden;m!==f.cutoff&&(m=f.cutoff,s.frequency.setTargetAtTime(m,x,.04));for(let t of l){let{player:n,gain:r,id:i}=t,a=_?0:f[i]*uw[i]*(g?.52:1);a!==t.target&&(t.target=a,a||(t.silentSince=x),r.gain.setTargetAtTime(a,x,_?.028:e.loop.time<0?.18:.04)),S||!a&&x-t.silentSince>.35?n.paused||n.pause():a>0&&n.paused&&!t.blocked&&o.state===`running`&&(t.blocked=!0,n.play().then(()=>{t.blocked=!1},e=>{t.blocked=e.name!==`AbortError`,e.name!==`AbortError`&&e.name!==`NotAllowedError`&&console.warn(`BGM unavailable`,i,e)}))}},b=()=>{for(let e of l)e.blocked=!1;y()};return window.addEventListener(`pointerdown`,b,!0),window.addEventListener(`keydown`,b,!0),document.addEventListener(`visibilitychange`,y),y}var pw=[`h000`,`h001`,`h010`,`h011`,`h020`,`h021`,`k1`,`b0`,`m2`,`d5`,`s5`,`l4`,`ignition`,`glassBreak`,`lift`,`pencil`,`leverGrip`,`paperOpen`,`paperClose`,`railStop`,`paneRing`],mw={digit:`k1`,button:`b0`,drug:`m2`},hw=new Set([`glassBreak`,`pencil`,`leverGrip`,`paperOpen`,`paperClose`]);function gw(e,t){let n=eb.getBus(`sfx`),r=eb.getContext(),i=new Map,a=new Map,o=!1,s=0,c=0,l=!1;if(r)for(let e of pw)fetch(`./audio/sfx/${e}.wav`).then(async t=>{if(!t.ok)throw Error(String(t.status));i.set(e,await r.decodeAudioData(await t.arrayBuffer()))}).catch(t=>console.warn(`SFX unavailable`,e,t));function u(e,o=0,s=1,c=n,l=0){let u=i.get(e);if(!r||!u||!c||document.hidden||t()||r.state!==`running`&&(e!==`glassBreak`&&e!==`b0`||r.state!==`suspended`))return;let d=r.createBufferSource();return d.buffer=u,d.playbackRate.value=s,d.connect(c),a.set(d,e),d.onended=()=>a.delete(d),d.start(r.currentTime+o,l),d}let d;function f(e){for(let[t,n]of a)(e!==`heart`||n.startsWith(`h`))&&(e!==`transition`||n!==`l4`&&!hw.has(n))&&(t.stop(),a.delete(t));e!==`heart`&&(d=void 0)}window.addEventListener(`pointerdown`,()=>eb.unlock(),!0),e.events.on(`subjectDeath`,()=>f(`all`)),window.addEventListener(`keydown`,e=>{eb.unlock(),e.code===`KeyM`&&!e.repeat&&!e.ctrlKey&&!e.altKey&&!e.metaKey&&(o=!o)&&f(`heart`)},!0),document.addEventListener(`visibilitychange`,()=>{document.hidden&&f(`all`)});let p={slider:e.loop.panel.slider,slider2:e.loop.panel.slider2};return e.events.on(`unlock`,e=>{l=e.length>0}),e.events.on(`loopStart`,()=>{l=!1,p.slider=e.loop.panel.slider,p.slider2=e.loop.panel.slider2,s=0,f(e.intro?`all`:`transition`)}),e.events.on(`fx`,({key:i})=>{if(hw.has(i)&&u(i),i===`pain`&&Math.abs(h2(e))<.001&&u(`paneRing`),i===`entryClick`&&u(`b0`,0,.88),r&&n&&!document.hidden&&!t()){if(i===`entryHum`){let e=r.currentTime,t=r.createOscillator(),i=r.createGain();t.frequency.setValueAtTime(104,e),t.frequency.exponentialRampToValueAtTime(62,e+.7),i.gain.setValueAtTime(0,e),i.gain.linearRampToValueAtTime(.12,e+.36),i.gain.linearRampToValueAtTime(0,e+.7),t.connect(i).connect(n),t.start(e),t.stop(e+.71)}if(!o&&(i===`entryBeat`||i===`entryPulse`)){let e=r.createGain();e.gain.value=i===`entryBeat`?.8:.32,e.connect(n),u(`h000`,0,1,e),u(`h001`,.19,1,e)}}}),e.events.on(`stroke`,e=>{e===`knob`?u(`d5`,0,.25/Math.max(.05,r2.dial.stepSeconds)):(u(`l4`),e===`openingLever`&&u(`ignition`,.12))}),e.events.on(`panel`,i=>{let a=i.kind;if(a===`button`||a===`drug`||a===`digit`)u(mw[a],0,.98+Math.random()*.04);else if(r&&n&&(a===`slider`||a===`slider2`)){let i=e.loop.panel[a],o=Math.abs(i-p[a]);if(p[a]=i,!o||t()||document.hidden)return;(i===0||i===1)&&u(`railStop`);let s=r.currentTime,c=d?Math.max(.008,s-d.time):.04;if(!d||s-d.time>=.18){let e=r.createGain();e.gain.value=0,e.connect(n);let t=u(`s5`,0,1,e,.13);if(!t)return;t.loop=!0,t.loopStart=6251/48e3,t.loopEnd=18749/48e3,d={source:t,gain:e,time:s}}d.time=s;let l=d.gain.gain;l.cancelScheduledValues(s),l.setTargetAtTime(Math.min(1,.24+o/c*.42),s,.012),l.setTargetAtTime(0,s+.055,.024),d.source.stop(s+.18)}}),(n,r=!1)=>{let{ecgPhase:i,hr:a}=e.loop.readouts,d=Math.floor(i+.33),p=d>s;if(s=d,t()||document.hidden)return f(`all`);if(r)return;if(!n)return f(`transition`);if(l&&(l=!1,u(`lift`)),!p||o)return;let m=`h0`+c;c=(c+1)%3,u(m+`0`),u(m+`1`,Math.min(.31,.32*(60/Math.max(20,a))**.68))}}var _w=[{kind:`bgm`,label:`audio.bgm`},{kind:`sfx`,label:`audio.sfx`},{kind:`voice`,label:`audio.voice`}];function vw(e,t){let n=document.createElement(`div`);n.className=`settings-backdrop`,n.hidden=!0,n.innerHTML=`
    <div class="settings-panel" role="dialog" aria-modal="true" aria-labelledby="settings-title">
      <div class="settings-clip" aria-hidden="true"></div>
      <div class="settings-head">
        <h2 id="settings-title" data-msg="settings"></h2>
        <button type="button" class="settings-close" data-act="close" data-aria="closeSettings">
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4 20 20M20 4 4 20"/></svg>
        </button>
      </div>
      <div class="credits" hidden>
        <p data-msg="gameJamEntry"></p>
        <h3 data-msg="team"></h3>
        <div><span data-msg="planning"></span>서도화<a href="https://x.com/Douketouka" target="_blank" rel="noopener">X @Douketouka</a></div>
        <div><span data-msg="programming"></span>린민냥<a href="https://x.com/linminyamg1" target="_blank" rel="noopener">X @linminyamg1</a></div>
        <div><span data-msg="art"></span>쥐는마우스<a href="https://x.com/grab_themouse" target="_blank" rel="noopener">X @grab_themouse</a></div>
        <h3 data-msg="sources"></h3>
        <p><a href="./audio/bgm/CREDITS.txt" target="_blank" rel="noopener" data-msg="music"></a>Kevin MacLeod · Scott Buckley</p>
        <p><a href="./audio/sfx/glassBreak.txt" target="_blank" rel="noopener" data-msg="audio.sfx"></a>Mike Koenig · rubberduck</p>
        <p><a href="./textures/SOURCES.txt" target="_blank" rel="noopener" data-msg="textures"></a>ambientCG</p>
        <p><span data-msg="fonts"></span><span class="font-credits">KP-CR-Tungkeun · <a href="./KosugiMaru-LICENSE.txt" target="_blank" rel="noopener">Kosugi Maru</a><br><a href="./Warhaven-LICENSE.txt" target="_blank" rel="noopener" data-msg="warhaven"></a></span></p>
      </div>
      <div class="settings-controls">
      <h3><span data-msg="volume"></span> <a class="settings-music-credit" href="./audio/bgm/CREDITS.txt" target="_blank" rel="noopener" data-msg="musicSource"></a></h3>
      <div class="settings-sliders">
        ${_w.map(({kind:e,label:t})=>`
          <label class="settings-row">
            <span class="settings-label" data-msg="${t}"></span>
            <input
              type="range"
              class="settings-range"
              min="0"
              max="100"
              step="1"
              data-bus="${e}"
              data-aria="volume.${e}"
            />
            <span class="settings-val" data-val="${e}"></span>
          </label>`).join(``)}
      </div>
      <h3 data-msg="display"></h3>
      <div class="settings-sliders">
        <div class="settings-row">
          <div class="settings-gamma">
            <label for="settings-gamma" data-msg="gamma"></label>
            <button type="button" class="settings-reset" data-act="reset-gamma" data-aria="resetGamma">
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4v6h6M3.5 10A8.5 8.5 0 1 1 5 18"/></svg>
            </button>
          </div>
          <input id="settings-gamma"
            type="range"
            class="settings-range"
            min="${d3}"
            max="${f3}"
            step="0.02"
            data-setting="gamma"
            data-aria="gamma"
          />
          <span class="settings-val" data-val="gamma"></span>
        </div>
        <label class="settings-row">
          <span class="settings-label" data-msg="parallax"></span>
          <input type="range" class="settings-range" min="0" max="100" step="1"
            data-setting="parallax" data-aria="parallax" />
          <span class="settings-val" data-val="parallax"></span>
        </label>
        <label class="settings-row settings-switch">
          <span class="settings-label" data-msg="crt"></span>
          <input type="checkbox" role="switch" data-aria="crt" data-setting="crt" />
        </label>
        <label class="settings-row settings-switch">
          <span class="settings-label" data-msg="fullscreen"></span>
          <input type="checkbox" role="switch" data-aria="fullscreen" data-setting="fullscreen" />
        </label>
      </div>
      <div class="settings-footer">
        <div class="settings-actions">
          <button type="button" class="settings-action-btn danger-outline" data-act="restart" data-msg="restart"></button>
          <button type="button" class="settings-action-btn primary" data-act="close" data-msg="resume"></button>
        </div>
        <div class="settings-confirm" hidden>
          <span class="settings-confirm-text" data-msg="confirm"></span>
          <div class="settings-confirm-btns">
            <button type="button" class="settings-action-btn neutral" data-act="cancel-restart" data-msg="cancel"></button>
            <button type="button" class="settings-action-btn danger-solid" data-act="confirm-restart" data-msg="ok"></button>
          </div>
        </div>
      </div>
      </div>
    </div>`,n.querySelector(`.settings-head`).insertBefore(_(),n.querySelector(`.settings-close`)),g(n),e.append(n);let r=n.querySelector(`.settings-actions`),i=n.querySelector(`.settings-confirm`),a=n.querySelector(`.settings-close`),o=n.querySelector(`[data-setting="fullscreen"]`),s=()=>{o.checked=!!document.fullscreenElement};o.disabled=!document.fullscreenEnabled,document.addEventListener(`fullscreenchange`,s),o.addEventListener(`change`,async()=>{try{o.checked?await document.documentElement.requestFullscreen():await document.exitFullscreen()}catch{s()}});let c=n.querySelector(`[data-setting="crt"]`),l=()=>{c.checked=b3()};c.addEventListener(`change`,()=>{x3(c.checked),l()});let u=n.querySelector(`[data-setting="parallax"]`),d=n.querySelector(`[data-val="parallax"]`),f=()=>{let e=e6();u.value=String(e),u.style.setProperty(`--pct`,e+`%`),u.setAttribute(`aria-valuetext`,e+`%`),d.textContent=e+`%`};u.addEventListener(`input`,()=>{(function(e){_3.parallax=E3(e),g3(_3)})(Number(u.value)),f()});let h=n.querySelector(`input[data-setting="gamma"]`),v=n.querySelector(`[data-val="gamma"]`),y=n.querySelector(`[data-act="reset-gamma"]`),b=()=>{y.title=p(`resetGamma`)};b(),m(b);let x=new Map;for(let{kind:e}of _w){let t=n.querySelector(`input[data-bus="${e}"]`),r=n.querySelector(`[data-val="${e}"]`);x.set(e,{input:t,val:r}),t.addEventListener(`input`,()=>{eb.unlock();let n=Number(t.value);eb.setVolume(e,n)})}h.addEventListener(`input`,()=>{w3(Number(h.value))});let S=(e=C3())=>{let t=(e-d3)/(f3-d3)*100;h.value=e.toFixed(2),h.style.setProperty(`--pct`,`${t}%`),v.textContent=e.toFixed(2),y.disabled=Math.abs(e-1)<1e-4},C=()=>{let e=eb.getVolumes();for(let[t,{input:n,val:r}]of x){let i=e[t];n.value=String(i),n.style.setProperty(`--pct`,`${i}%`),r.textContent=String(i)}S(),f(),l()};C(),eb.subscribe(C),function(e){return S3.add(e),()=>{S3.delete(e)}}(S);let w=null,T=!1,E=[],D=e=>{r.hidden=e,i.hidden=!e},O=()=>{if(T){T=!1,D(!1),n.hidden=!0;for(let e of E)e.inert=!1;E=[],e.classList.remove(`paused`),t.onClose?.(),w?.focus({preventScroll:!0}),w=null}},k=(r=`settings`)=>{if(T||t.isBlocked())return!1;let i=p(r);n.querySelector(`.languages`).hidden=r===`credits`,n.querySelector(`h2`).textContent=i,a.setAttribute(`aria-label`,p(r===`credits`?`closeCredits`:`closeSettings`)),n.querySelector(`.credits`).hidden=r!==`credits`,n.querySelector(`.settings-controls`).hidden=r!==`settings`,w=document.activeElement instanceof HTMLButtonElement?document.activeElement:null,n.classList.toggle(`from-title`,t.atTitle()),document.activeElement instanceof HTMLElement&&document.activeElement.blur(),t.onOpen?.(),C(),s(),D(!1),E=Array.from(e.children).filter(e=>e instanceof HTMLElement&&e!==n&&!e.inert);for(let e of E)e.inert=!0;return T=!0,n.hidden=!1,e.classList.add(`paused`),a.focus({preventScroll:!0}),!0},A=()=>{T?O():k()},j=!1;return n.addEventListener(`pointerdown`,e=>{j=e.target===n,e.stopPropagation()}),n.addEventListener(`pointermove`,e=>e.stopPropagation()),n.addEventListener(`wheel`,e=>e.stopPropagation()),n.addEventListener(`click`,e=>{if(e.stopPropagation(),e.target===n&&j){j=!1,O();return}j=!1;let a=e.target.closest(`button[data-act]`);if(a)switch(eb.unlock(),a.dataset.act){case`close`:O();break;case`reset-gamma`:T3();break;case`restart`:D(!0),i.querySelector(`button`)?.focus();break;case`cancel-restart`:D(!1),r.querySelector(`button`)?.focus();break;case`confirm-restart`:O(),t.onRestart()}}),{isOpen:()=>T,open:k,close:O,toggle:A,update:()=>{T&&t.isBlocked()&&O()}}}function yw(e,t,n,r){let i=document.createElement(`button`);i.className=`settings-btn`,i.type=`button`,i.hidden=t();let a=()=>i.setAttribute(`aria-label`,p(`openSettings`));return a(),m(a),i.innerHTML=`
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="12" cy="12" r="3.2" />
      <path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 0 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 0 1-4 0v-.2a1.7 1.7 0 0 0-1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 0 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 0 1 0-4h.2a1.7 1.7 0 0 0 1.5-1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 0 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3h.1a1.7 1.7 0 0 0 1-1.5V3a2 2 0 0 1 4 0v.2a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 0 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8v.1a1.7 1.7 0 0 0 1.5 1H21a2 2 0 0 1 0 4h-.2a1.7 1.7 0 0 0-1.4 1Z" />
    </svg>
    <span data-msg="settings"></span>`,g(i),e.append(i),i.addEventListener(`pointerdown`,e=>e.stopPropagation()),i.addEventListener(`pointermove`,e=>e.stopPropagation()),i.addEventListener(`click`,e=>{e.stopPropagation(),n()||(eb.unlock(),r.toggle())}),{update:()=>{let e=t();i.hidden!==e&&(i.hidden=e)}}}var bw=[`CP1`,`CP2`,`CP3`,`CP4`,`CP5`],xw=[{section:`vitals`,title:`시작 초기값 & 상시 변화`,meta:`VITALS.start / always / jitter`,blocks:[{type:`subhead`,text:`체크포인트 시작 값`},{type:`field`,spec:{section:`vitals`,path:[`start`,`runaway`],label:`시작 폭주도`,unit:`0 ~ 1 (0.2 = 20%)`,step:`0.05`}},{type:`field`,spec:{section:`vitals`,path:[`start`,`consciousness`],label:`시작 의식 (CP2~5)`,unit:`0 ~ 1 (CP1은 항상 1)`,step:`0.05`}},{type:`field`,spec:{section:`vitals`,path:[`start`,`hr`],label:`시작 맥박`,unit:`bpm`,step:`1`}},{type:`field`,spec:{section:`vitals`,path:[`start`,`bp`],label:`시작 혈압 (수축기)`,unit:`mmHg`,step:`1`}},{type:`field`,spec:{section:`vitals`,path:[`start`,`ecgNoise`],label:`시작 심전도 흔들림`,unit:`0 ~ 1`,step:`0.05`}},{type:`subhead`,text:`상시 변화 & 기본 흔들림`},{type:`field`,spec:{section:`vitals`,path:[`always`,`runaway`],label:`상시 폭주도 증가`,unit:`% / 초`,step:`0.5`}},{type:`field`,spec:{section:`vitals`,path:[`always`,`consciousness`],label:`상시 의식 감소`,unit:`% / 초`,step:`0.1`}},{type:`field`,spec:{section:`vitals`,path:[`jitter`,`amp`],label:`기본 바이탈 미세 흔들림 진폭`,unit:`±값`,step:`0.5`}},{type:`field`,spec:{section:`vitals`,path:[`jitter`,`period`],label:`기본 바이탈 미세 흔들림 주기`,unit:`초`,step:`0.1`}}]},{section:`vitals`,title:`맥박 (HR) 임계값 & CP별 페널티`,meta:`VITALS.hr`,blocks:[{type:`subhead`,text:`경보 임계 범위 (하한 미만 / 상한 이상)`},{type:`array`,spec:{section:`vitals`,path:[`hr`,`warn`],label:`경고 범위 (warn)`,unit:`bpm`,itemLabels:[`하한`,`상한`],pair:!0,step:`1`}},{type:`array`,spec:{section:`vitals`,path:[`hr`,`severe`],label:`위험 범위 (severe)`,unit:`bpm`,itemLabels:[`하한`,`상한`],pair:!0,step:`1`}},{type:`subhead`,text:`CP별 페널티 속도`},{type:`array`,spec:{section:`vitals`,path:[`hr`,`warnRunaway`],label:`경고/위험 시 폭주도 증가`,unit:`% / 초`,itemLabels:bw,step:`1`}},{type:`array`,spec:{section:`vitals`,path:[`hr`,`severeConsciousness`],label:`위험 시 의식 감소`,unit:`% / 초`,itemLabels:bw,step:`1`}}]},{section:`vitals`,title:`혈압 (BP) 임계값 & CP별 페널티`,meta:`VITALS.bp`,blocks:[{type:`subhead`,text:`경보 임계 범위 (하한 미만 / 상한 이상)`},{type:`array`,spec:{section:`vitals`,path:[`bp`,`warn`],label:`경고 범위 (warn)`,unit:`mmHg`,itemLabels:[`하한`,`상한`],pair:!0,step:`1`}},{type:`array`,spec:{section:`vitals`,path:[`bp`,`severe`],label:`위험 범위 (severe)`,unit:`mmHg`,itemLabels:[`하한`,`상한`],pair:!0,step:`1`}},{type:`subhead`,text:`CP별 페널티 속도`},{type:`array`,spec:{section:`vitals`,path:[`bp`,`warnRunaway`],label:`경고/위험 시 폭주도 증가`,unit:`% / 초`,itemLabels:bw,step:`1`}},{type:`array`,spec:{section:`vitals`,path:[`bp`,`severeConsciousness`],label:`위험 시 의식 감소`,unit:`% / 초`,itemLabels:bw,step:`1`}}]}],Sw=[{section:`effects`,title:`슬라이더 (진정제 상 / 산소 하)`,meta:`EFFECTS.sedativeSlider / oxygenSlider`,blocks:[{type:`subhead`,text:`진정제 슬라이더 상 (sedativeSlider, 전 CP 공통)`},{type:`field`,spec:{section:`effects`,path:[`sedativeSlider`,`runaway`],label:`최대 시 폭주도 변화`,unit:`% / 초`,step:`0.5`}},{type:`field`,spec:{section:`effects`,path:[`sedativeSlider`,`consciousness`],label:`최대 시 의식 변화`,unit:`% / 초`,step:`0.1`}},{type:`subhead`,text:`산소 슬라이더 하 (oxygenSlider)`},{type:`field`,spec:{section:`effects`,path:[`oxygenSlider`,`runaway`],label:`최대 시 폭주도 변화`,unit:`% / 초`,step:`0.5`}},{type:`field`,spec:{section:`effects`,path:[`oxygenSlider`,`consciousness`],label:`최대 시 의식 변화`,unit:`% / 초`,step:`0.1`}}]},{section:`effects`,title:`다이얼 / 노브 & 억제번호 미일치`,meta:`EFFECTS.dial / unmatchedDial`,blocks:[{type:`subhead`,text:`다이얼 동작 (dial)`},{type:`field`,spec:{section:`effects`,path:[`dial`,`stepSeconds`],label:`칸 이동 잠금 시간`,unit:`초`,step:`0.05`}},{type:`field`,spec:{section:`effects`,path:[`dial`,`calmEcg`],label:`억제 번호 심전도 흔들림 가산`,unit:`0 ~ 1`,step:`0.05`}},{type:`field`,spec:{section:`effects`,path:[`dial`,`raceIndex`],label:`폭주 다이얼 인덱스`,unit:`0~5 (4 = 5번)`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`dial`,`raceRate`],label:`폭주 다이얼 맥박 상승`,unit:`bpm / 초`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`dial`,`raceCap`],label:`폭주 다이얼 맥박 상한`,unit:`bpm`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`dial`,`restRate`],label:`일반 다이얼 맥박 회복`,unit:`bpm / 초 (0 = 유지)`,step:`0.5`}},{type:`subhead`,text:`억제번호 미일치 폭주도 증가 (unmatchedDial)`},{type:`array`,spec:{section:`effects`,path:[`unmatchedDial`],label:`CP별 미일치 폭주도 증가`,unit:`% / 초`,itemLabels:bw,step:`1`}}]},{section:`effects`,title:`감각 차단 버튼 (눈·귀·코·손·입)`,meta:`EFFECTS.senses`,blocks:[{type:`subhead`,text:`차단 ON (버튼당)`},{type:`field`,spec:{section:`effects`,path:[`senses`,`on`,`runaway`],label:`폭주도 변화`,unit:`% / 초`,step:`0.1`}},{type:`field`,spec:{section:`effects`,path:[`senses`,`on`,`bp`],label:`혈압 변화`,unit:`mmHg / 초`,step:`0.1`}},{type:`subhead`,text:`차단 OFF (버튼당)`},{type:`field`,spec:{section:`effects`,path:[`senses`,`off`,`runaway`],label:`폭주도 변화`,unit:`% / 초`,step:`0.1`}},{type:`field`,spec:{section:`effects`,path:[`senses`,`off`,`bp`],label:`혈압 변화 (전 CP 공통)`,unit:`mmHg / 초`,step:`0.1`}}]},{section:`effects`,title:`투약 버튼 (진정제 / 승압제)`,meta:`EFFECTS.drugs`,blocks:[{type:`subhead`,text:`1번 진정제 (sedative)`},{type:`field`,spec:{section:`effects`,path:[`drugs`,`sedative`,`runaway`],label:`폭주도 변화`,unit:`%`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`sedative`,`bp`],label:`혈압 변화`,unit:`mmHg`,step:`1`}},{type:`subhead`,text:`2번 승압제 (vasopressor)`},{type:`field`,spec:{section:`effects`,path:[`drugs`,`vasopressor`,`consciousness`],label:`의식 변화`,unit:`%`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`vasopressor`,`bp`],label:`혈압 변화`,unit:`mmHg`,step:`1`}},{type:`subhead`,text:`공통`},{type:`field`,spec:{section:`effects`,path:[`drugs`,`ecg`],label:`투약당 심전도 흔들림 가산`,unit:`0 ~ 1`,step:`0.01`}}]},{section:`effects`,title:`3번 중화제 (neutral)`,meta:`EFFECTS.drugs.neutral`,blocks:[{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`minRunaway`],label:`사용 가능 최소 폭주도`,unit:`%`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`rise`],label:`폭주도 상승 속도`,unit:`% / 초`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`peak`],label:`정점 폭주도`,unit:`%`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`holdSeconds`],label:`정점 유지 시간`,unit:`초`,step:`0.1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`fall`],label:`폭주도 하강 속도`,unit:`% / 초`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`bpTarget`],label:`혈압 보정 목표치`,unit:`mmHg`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`bpRate`],label:`혈압 보정 속도`,unit:`mmHg / 초`,step:`0.5`}},{type:`field`,spec:{section:`effects`,path:[`drugs`,`neutral`,`doneRunaway`],label:`중화 완료 후 폭주도 변화`,unit:`% / 초`,step:`0.5`}}]},{section:`effects`,title:`숫자 패드 (기억 억제 칩)`,meta:`EFFECTS.numpad`,blocks:[{type:`field`,spec:{section:`effects`,path:[`numpad`,`pendingRunaway`],label:`지시 숫자 대기 시 폭주도 증가`,unit:`% / 초`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`numpad`,`codeRunaway`],label:`해제 코드 입력당 폭주도 증가`,unit:`%`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`numpad`,`digitConsciousness`],label:`숫자 입력당 의식 변화`,unit:`%`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`numpad`,`fixedAfterCode`],label:`해제 완료 후 고정 폭주도`,unit:`%`,step:`1`}},{type:`field`,spec:{section:`effects`,path:[`numpad`,`code`],label:`억제 칩 해제 코드`,unit:`문자열`,kind:`text`}}]}];function Cw(e){return e===void 0?`없음`:String(e)}var ww=document.getElementById(`stage`),Tw=document.getElementById(`scene`);function Ew(){document.documentElement.lang=u(),document.title=v.name}Ew(),m(Ew);var eT=T;if(eT.has(`reset`)){(function(){i8=!1;try{localStorage.removeItem(r8)}catch{}})(),eT.delete(`reset`);try{let e=eT.toString();history.replaceState(null,``,location.pathname+(e?`?`+e:``)+location.hash)}catch{}}if(eT.has(`balance`)){document.documentElement.classList.add(`bal-mode`),document.body.classList.add(`bal-mode`),document.title=`밸런스 조절 — 더블 싱귤래리티`;let e=xS()??{version:1},t=`all`,n=!1,r=document.createElement(`main`);r.className=`bal`,document.body.appendChild(r);let i=document.createElement(`header`);i.className=`bal-header`,i.innerHTML=`
    <div class="bal-header-row">
      <div class="bal-title-group">
        <h1 class="bal-title">밸런스 조절</h1>
        <span class="bal-sub">더블 싱귤래리티 · 이벤트 시점 및 수치 패치</span>
        <span class="bal-badge" data-role="badge">기본값 사용 중</span>
      </div>
      <div class="bal-actions">
        <button type="button" class="bal-btn primary" data-act="play">적용 후 테스트 플레이</button>
        <button type="button" class="bal-btn" data-act="export">JSON 내보내기</button>
        <button type="button" class="bal-btn" data-act="import">JSON 가져오기</button>
        <button type="button" class="bal-btn danger" data-act="reset">초기화</button>
      </div>
    </div>
    <div class="bal-nav-row">
      <div class="bal-tabs" role="tablist">
        <button type="button" class="bal-tab active" data-tab="all">전체 보기</button>
        <button type="button" class="bal-tab" data-tab="cues">CP 이벤트 (타임라인)</button>
        <button type="button" class="bal-tab" data-tab="vitals">상태 · 임계값 (VITALS)</button>
        <button type="button" class="bal-tab" data-tab="effects">입력 장치 (EFFECTS)</button>
      </div>
      <label class="bal-filter">
        <input type="checkbox" data-role="only-changed" />
        변경된 항목만 보기
      </label>
    </div>`,r.appendChild(i);let a=i.querySelector(`[data-role="badge"]`),o=i.querySelector(`[data-act="reset"]`),s=i.querySelector(`[data-role="only-changed"]`),c=document.createElement(`div`);c.className=`bal-empty-filter`,c.textContent=`현재 기본값과 다른 항목이 없습니다. 수치를 수정하면 변경 내역이 이곳에 표시됩니다.`,r.appendChild(c);let l=document.createElement(`div`);l.className=`bal-toast`,document.body.appendChild(l);let u,d=e=>{l.textContent=e,l.classList.add(`show`),window.clearTimeout(u),u=window.setTimeout(()=>l.classList.remove(`show`),2200)},f=[],p=(t,n=!1)=>{e=SS(t)??{version:1},k(),n||d(`패치가 자동 저장되었습니다.`)},m=document.createElement(`section`);m.className=`bal-section`,m.dataset.section=`cues`,m.innerHTML=`
    <div class="bal-section-head">
      <h2>CP별 이벤트 타임라인</h2>
      <span>남은 시간(초) 수정 시 플레이 중 시간 내림차순으로 자동 정렬됩니다. 램프(초)는 변화가 선형 적용되는 시간이며 빈 칸·0은 즉시 적용입니다.</span>
    </div>`;let h=document.createElement(`div`);h.className=`bal-cp-grid`,m.appendChild(h),r.appendChild(m);let g=[];lS.cues.forEach((t,r)=>{let i=c8[r],a=t.some(e=>e.neutral!==void 0),o=document.createElement(`div`);o.className=`bal-card bal-cp-card${a?` wide`:``}`;let s=document.createElement(`div`);s.className=`bal-card-head`,s.innerHTML=`
      <span class="bal-card-title">CP${r+1} · ${i?.title??``}</span>
      <span class="bal-card-meta">${t.length}개 이벤트${a?` · 중화제 분기 포함`:``}</span>`,o.appendChild(s);let c=document.createElement(`div`);c.className=`bal-table-wrap`;let l=document.createElement(`table`);l.className=`bal-table`;let u=document.createElement(`thead`);u.innerHTML=`<tr>
      <th class="num">시점(초)</th>
      <th>이벤트</th>
      <th class="num">램프(초)</th>
      <th class="num">폭주도</th>
      <th class="num">맥박</th>
      <th class="num">혈압</th>
      <th class="num">의식</th>
      <th class="num">흔들림</th>
      <th class="num">폭주가속</th>
      ${a?`<th class="num neutral-col">중화 폭주</th>
             <th class="num neutral-col">중화 맥박</th>
             <th class="num neutral-col">중화 혈압</th>
             <th class="num neutral-col">중화 의식</th>`:``}
      <th class="num">복원</th>
    </tr>`,l.appendChild(u);let d=document.createElement(`tbody`);l.appendChild(d),c.appendChild(l),o.appendChild(c),h.appendChild(o);let m=[];t.forEach((t,i)=>{let o=document.createElement(`tr`),s=(e,t,n={})=>{let r=document.createElement(`td`);r.className=`num`;let i=document.createElement(`div`);i.className=`bal-cell`;let a=document.createElement(`input`);a.type=`number`,a.step=n.step??`any`,n.min!==void 0&&(a.min=n.min),a.className=`bal-input`,a.placeholder=n.placeholder??`-`;let o=document.createElement(`button`);return o.type=`button`,o.className=`bal-def-chip`,o.title=`클릭하면 기본값으로 복원`,a.addEventListener(`input`,()=>{let e=a.value.trim();if(e===``){if(n.required)return;t(null);return}let r=Number(e);Number.isFinite(r)&&(n.min!==void 0&&r<Number(n.min)||t(r))}),a.addEventListener(`blur`,()=>{let{cur:t}=e();a.value=t===void 0?``:String(t)}),o.addEventListener(`click`,()=>{let{def:n}=e();t(n===void 0?null:n)}),i.append(a,o),r.appendChild(i),f.push(()=>{let{cur:t,def:n,changed:r}=e();document.activeElement!==a&&(a.value=t===void 0?``:String(t)),a.classList.toggle(`dirty`,r),i.classList.toggle(`dirty`,r),o.textContent=`기본 ${Cw(n)}`}),r};o.appendChild(s(()=>{let{cue:t,def:n}=nC(e,r,i);return{cur:t.left,def:n.left,changed:t.left!==n.left}},t=>{t!==null&&p(tC(e,r,i,e=>{e.left=t}),!0)},{required:!0,step:`0.5`,min:`0`}));let c=document.createElement(`td`),l=[];t.perOff&&l.push(`<span class="bal-tag">감각OFF당</span>`),t.reassign&&l.push(`<span class="bal-tag">억제번호 변경</span>`),(t.prompt||t.memoryLine)&&l.push(`<span class="bal-tag">숫자요구/회상</span>`),t.neutral!==void 0&&l.push(`<span class="bal-tag neutral">중화제 분기</span>`),t.line&&l.push(`<span class="bal-tag line" title="${t.line}">"${t.line}"</span>`),c.innerHTML=`
        <div class="bal-cue-name">${t.name}</div>
        ${l.length?`<div class="bal-cue-tags">${l.join(``)}</div>`:``}`,o.appendChild(c),o.appendChild(s(()=>{let{cue:t,def:n}=nC(e,r,i);return{cur:t.ramp,def:n.ramp,changed:t.ramp!==n.ramp}},t=>{p(tC(e,r,i,e=>{e.ramp=t}),!0)},{step:`0.5`,min:`0`,placeholder:`즉시`}));for(let t of aS)o.appendChild(s(()=>{let{cue:n,def:a}=nC(e,r,i),o=n.kick?.[t],s=a.kick?.[t];return{cur:o,def:s,changed:o!==s}},n=>{p(tC(e,r,i,e=>{e.kick={...e.kick??{},[t]:n}}),!0)},{step:`1`}));if(o.appendChild(s(()=>{let{cue:t,def:n}=nC(e,r,i);return{cur:t.jitter,def:n.jitter,changed:t.jitter!==n.jitter}},t=>{p(tC(e,r,i,e=>{e.jitter=t}),!0)},{step:`1`})),o.appendChild(s(()=>{let{cue:t,def:n}=nC(e,r,i);return{cur:t.surge,def:n.surge,changed:t.surge!==n.surge}},t=>{p(tC(e,r,i,e=>{e.surge=t}),!0)},{step:`1`})),a)for(let t of aS)o.appendChild(s(()=>{let{cue:n,def:a}=nC(e,r,i),o=n.neutral?.[t],s=a.neutral?.[t];return{cur:o,def:s,changed:o!==s}},n=>{p(tC(e,r,i,e=>{e.neutral={...e.neutral??{},[t]:n}}),!0)},{step:`1`}));let u=document.createElement(`td`);u.className=`num`;let h=document.createElement(`button`);h.type=`button`,h.className=`bal-reset-mini`,h.title=`이 이벤트 기본값 복원`,h.textContent=`↺`,h.addEventListener(`click`,()=>{let t=structuredClone(e);t.cues?.[String(r)]&&delete t.cues[String(r)][String(i)],p(t,!0)}),u.appendChild(h),o.appendChild(u);let g=()=>!!e.cues?.[String(r)]?.[String(i)];m.push(g),f.push(()=>{let e=g();o.classList.toggle(`row-dirty`,e),o.classList.toggle(`hidden`,n&&!e)}),d.appendChild(o)}),g.push({card:o,hasDirty:()=>m.some(e=>e())})});let _=(t,i,a,o)=>{let s=document.createElement(`section`);s.className=`bal-section`,s.dataset.section=t,s.innerHTML=`
      <div class="bal-section-head">
        <h2>${i}</h2>
        <span>${a}</span>
      </div>`;let c=document.createElement(`div`);c.className=`bal-cards-grid`,s.appendChild(c),r.appendChild(s);let l=[];for(let t of o){let r=document.createElement(`div`);r.className=`bal-card`,r.innerHTML=`
        <div class="bal-card-head">
          <span class="bal-card-title">${t.title}</span>
          <span class="bal-card-meta">${t.meta}</span>
        </div>`;let i=document.createElement(`div`);i.className=`bal-card-body`,r.appendChild(i),c.appendChild(r);let a=[];for(let r of t.blocks)if(r.type===`subhead`){let e=document.createElement(`div`);e.className=`bal-subhead`,e.textContent=r.text,i.appendChild(e)}else if(r.type===`field`){let t=r.spec,o=document.createElement(`div`);o.className=`bal-field`;let s=document.createElement(`div`);s.className=`bal-field-label`,s.innerHTML=`<span class="bal-field-name">${t.label}</span><span class="bal-field-unit">${t.unit}</span>`;let c=document.createElement(`div`);c.className=`bal-field-ctrl`;let l=document.createElement(`button`);l.type=`button`,l.className=`bal-def-chip`,l.title=`클릭하면 기본값으로 복원`;let u=document.createElement(`input`),d=t.kind===`text`;u.type=d?`text`:`number`,d||(u.step=t.step??`any`),u.className=`bal-input ${d?`text`:`wide`}`,u.addEventListener(`input`,()=>{if(d)p(ES(e,t.section,t.path,u.value),!0);else{let n=u.value.trim();if(n===``)return;let r=Number(n);if(!Number.isFinite(r))return;p(ES(e,t.section,t.path,r),!0)}}),u.addEventListener(`blur`,()=>{let{value:n}=eC(e,t.section,t.path);u.value=String(n)}),l.addEventListener(`click`,()=>{let{def:n}=eC(e,t.section,t.path);p(ES(e,t.section,t.path,n),!0)}),c.append(l,u),o.append(s,c),i.appendChild(o),a.push(()=>eC(e,t.section,t.path).changed),f.push(()=>{let{value:r,def:i,changed:a}=eC(e,t.section,t.path);document.activeElement!==u&&(u.value=String(r)),u.classList.toggle(`dirty`,a),o.classList.toggle(`dirty`,a),o.classList.toggle(`hidden`,n&&!a),l.textContent=`기본 ${Cw(i)}`})}else if(r.type===`array`){let t=r.spec,o=document.createElement(`div`);o.className=`bal-array-row`,o.innerHTML=`<div class="bal-array-title"><span>${t.label}</span><span class="bal-field-unit">${t.unit}</span></div>`;let s=document.createElement(`div`);s.className=`bal-array-cells${t.pair?` pair`:``}`,o.appendChild(s),i.appendChild(o);let c=[];t.itemLabels.forEach((n,r)=>{let i=[...t.path,String(r)],a=document.createElement(`div`);a.className=`bal-array-item bal-cell`;let o=document.createElement(`span`);o.textContent=n;let l=document.createElement(`input`);l.type=`number`,l.step=t.step??`any`,l.className=`bal-input`;let u=document.createElement(`button`);u.type=`button`,u.className=`bal-def-chip`,u.title=`클릭하면 기본값으로 복원`,l.addEventListener(`input`,()=>{let n=l.value.trim();if(n===``)return;let r=Number(n);Number.isFinite(r)&&p(ES(e,t.section,i,r),!0)}),l.addEventListener(`blur`,()=>{let{value:n}=eC(e,t.section,i);l.value=String(n)}),u.addEventListener(`click`,()=>{let{def:n}=eC(e,t.section,i);p(ES(e,t.section,i,n),!0)}),a.append(o,l,u),s.appendChild(a),c.push(()=>eC(e,t.section,i).changed),f.push(()=>{let{value:n,def:r,changed:o}=eC(e,t.section,i);document.activeElement!==l&&(l.value=String(n)),l.classList.toggle(`dirty`,o),a.classList.toggle(`dirty`,o),u.textContent=`기본 ${Cw(r)}`})});let l=()=>c.some(e=>e());a.push(l),f.push(()=>{let e=l();o.classList.toggle(`dirty`,e),o.classList.toggle(`hidden`,n&&!e)})}l.push({card:r,hasDirty:()=>a.some(e=>e())})}return{section:s,cardTrackers:l}},v=_(`vitals`,`상태 및 임계값 (VITALS)`,`시작값, 상시 변화, 맥박·혈압 경고/위험 범위 및 CP별 페널티 (src/game/panel.ts)`,xw),y=_(`effects`,`입력 장치 효과 (EFFECTS)`,`슬라이더, 다이얼, 감각 차단, 투약, 중화제, 숫자 패드 수치 (src/game/panel.ts)`,Sw),b=document.createElement(`div`);b.className=`bal-modal-backdrop`,b.innerHTML=`
    <div class="bal-modal" role="dialog" aria-modal="true">
      <div class="bal-modal-head">
        <h3 data-modal="title">JSON</h3>
        <button type="button" class="bal-btn" data-modal="close">닫기</button>
      </div>
      <div class="bal-modal-body">
        <p class="bal-modal-hint" data-modal="hint"></p>
        <textarea class="bal-textarea" data-modal="text" spellcheck="false"></textarea>
        <p class="bal-modal-error" data-modal="error"></p>
      </div>
      <div class="bal-modal-foot" data-modal="foot"></div>
    </div>`,document.body.appendChild(b);let x=b.querySelector(`[data-modal="title"]`),S=b.querySelector(`[data-modal="hint"]`),C=b.querySelector(`[data-modal="text"]`),w=b.querySelector(`[data-modal="error"]`),T=b.querySelector(`[data-modal="foot"]`),E=()=>b.classList.remove(`open`);b.querySelector(`[data-modal="close"]`).addEventListener(`click`,E),b.addEventListener(`click`,e=>{e.target===b&&E()}),window.addEventListener(`keydown`,e=>{e.key===`Escape`&&b.classList.contains(`open`)&&E()});let D=()=>{let t=function(e){let t=e?mS(e):{version:1};return JSON.stringify(t,null,2)}(e);x.textContent=`JSON 내보내기 (기본값 대비 패치)`,S.textContent=`기본값에서 변경된 항목만 포함됩니다. 복사하거나 .json 파일로 저장해 공유할 수 있습니다.`,C.readOnly=!0,C.value=t,w.textContent=``,T.innerHTML=`
      <button type="button" class="bal-btn" data-mact="download">파일 다운로드 (.json)</button>
      <button type="button" class="bal-btn primary" data-mact="copy">클립보드 복사</button>`,T.querySelector(`[data-mact="copy"]`).addEventListener(`click`,async()=>{try{await navigator.clipboard.writeText(t),d(`패치 JSON을 클립보드에 복사했습니다.`)}catch{C.select(),document.execCommand(`copy`),d(`패치 JSON을 복사했습니다.`)}}),T.querySelector(`[data-mact="download"]`).addEventListener(`click`,()=>{let e=new Blob([t],{type:`application/json;charset=utf-8`}),n=URL.createObjectURL(e),r=document.createElement(`a`);r.href=n,r.download=`twin-singularity-balance-patch.json`,r.click(),URL.revokeObjectURL(n),d(`balance-patch.json 파일을 다운로드했습니다.`)}),b.classList.add(`open`),C.focus(),C.select()},O=()=>{x.textContent=`JSON 가져오기`,S.textContent=`내보낸 밸런스 패치 JSON을 붙여넣은 뒤 적용을 누르세요.`,C.readOnly=!1,C.value=``,C.placeholder=`{
  "version": 1,
  "cues": { "0": { "0": { "left": 24, "ramp": 4, "kick": { "psi": 45 } } } }
}`,w.textContent=``,T.innerHTML=`
      <button type="button" class="bal-btn" data-mact="cancel">취소</button>
      <button type="button" class="bal-btn primary" data-mact="apply">패치 적용</button>`,T.querySelector(`[data-mact="cancel"]`).addEventListener(`click`,E),T.querySelector(`[data-mact="apply"]`).addEventListener(`click`,()=>{let{patch:e,error:t}=wS(C.value);if(t||!e){w.textContent=t??`패치를 불러올 수 없습니다.`;return}p(e,!0),E();let n=gS(e);d(n?`패치를 적용했습니다 (${n}개 항목 변경).`:`기본값과 동일한 패치입니다.`)}),b.classList.add(`open`),C.focus()},k=()=>{for(let e of f)e();let r=gS(e);a.textContent=r>0?`변경됨 · ${r}개 항목`:`기본값 사용 중`,a.classList.toggle(`dirty`,r>0),o.disabled=r===0;let i=t===`all`||t===`cues`,s=t===`all`||t===`vitals`,l=t===`all`||t===`effects`,u=0,d=(e,t,r)=>{let i=0;for(let e of r){let t=!n||e.hasDirty();e.card.classList.toggle(`hidden`,!t),t&&i++}let a=t&&i>0;e.classList.toggle(`hidden`,!a),a&&u++};d(m,i,g),d(v.section,s,v.cardTrackers),d(y.section,l,y.cardTrackers),c.classList.toggle(`show`,n&&u===0)};i.addEventListener(`click`,n=>{let r=n.target.closest(`button`);if(r){if(r.dataset.tab)t=r.dataset.tab,i.querySelectorAll(`.bal-tab`).forEach(e=>e.classList.toggle(`active`,e===r)),k();else switch(r.dataset.act){case`play`:SS(e),location.href=`?test`;break;case`reset`:CS(),e={version:1},k(),d(`모든 밸런스 수치를 기본값으로 초기화했습니다.`);break;case`export`:D();break;case`import`:O()}}}),s.addEventListener(`change`,()=>{n=s.checked,k()}),k()}else{if(w&&function(e){let t=xS(e);return t?(bS(t),t):null}(),S&&ww.classList.add(`mobile-sample`),S&&navigator.maxTouchPoints>0){let e=document.createElement(`div`);e.className=`rotation-guide`,e.setAttribute(`role`,`status`),e.textContent=`휴대폰을 가로로 돌려 주세요`,ww.after(e)}(function(e){let t=()=>{ay=Math.min(window.innerWidth/ry,window.innerHeight/iy),oy=(window.innerWidth-ry*ay)/2,sy=(window.innerHeight-iy*ay)/2,e.style.left=`${oy}px`,e.style.top=`${sy}px`,e.style.transform=`scale(${ay})`};t(),window.addEventListener(`resize`,t)})(ww),eT.has(`gallery`)?function(e,t){let n=new p7;n.memory.stage=4;let r={blocking:!1},i=new f6(t,ry,iy),a=u7(i,n,r),o=p9(i),s=1.15,c=new q(0,1.25,-.3),l=new fp,u=(e,t)=>{let n=new X({color:0xffffff,transparent:!0,opacity:1,alphaTest:.02,side:2}),r=new Z(new yd(1,1),n);return r.name=t,r.position.copy(c),r.scale.set(s*.55625,s,1),r.visible=!1,i.scene.add(r),f9(l,e,e=>{let t=e.image;n.map=e,n.needsUpdate=!0,r.scale.set(s*(t.width/t.height),s,1)}),r},d=u(`player.png`,`fisher-art-basic`),f=u(`player_sup.png`,`fisher-art-sup`),m=[d,f],h=e=>{for(let t of m)t.visible=t===e},_=i.room;h6(p(`asset.shelley`),_.heroine.mesh,`방·캐릭터`),h6(p(`asset.fisher`),d,`방·캐릭터`,()=>h(d)),h6(p(`asset.tense`),f,`방·캐릭터`,()=>h(f)),h6(p(`asset.glass`),o.mesh,`방·캐릭터`);let v={shelf:p(`asset.vent`),photo:`CCTV`};for(let[e,t]of Object.entries(_.hotspots))h6(v[e]??e,t,`방·캐릭터`);h6(p(`asset.roomView`),_.root,`전체`);let y=i.camera,b={pos:y.position.clone(),target:new q};y.getWorldDirection(b.target).multiplyScalar(4).add(y.position);let x={position:b.pos,quaternion:y.quaternion.clone()};o(!1,0,x);let S=new CC(y,t);S.target.copy(b.target),S.enableDamping=!0,S.update();let C=`look`,w=e=>{C=e,S.enabled=e===`orbit`,c6(e===`look`),e===`look`&&(h(null),y.position.copy(b.pos),S.target.copy(b.target)),N.forEach(t=>t.classList.toggle(`on`,t.dataset.mode===e))},T=null,E=e=>{h(null);let t,n;if(!e)t=b.pos.clone(),n=b.target.clone();else{e.onFocus?.(),e.object.updateWorldMatrix(!0,!0);let r=new oo().setFromObject(e.object).getBoundingSphere(new as);n=r.center.clone();let i=e.group===`입력장치`||e.group===`출력장치`?e.object.getWorldDirection(new q):b.pos.clone().sub(n).normalize();i.lengthSq()<1e-6&&i.set(0,0,1);let a=Math.max(.08,r.radius/Math.sin(G.degToRad(y.fov/2))*1.15);t=n.clone().add(i.normalize().multiplyScalar(a))}T={from:y.position.clone(),to:t,tFrom:S.target.clone(),tTo:n,k:0}},D=document.createElement(`div`);D.className=`gal`;let O={전체:`gallery.all`,입력장치:`gallery.inputs`,출력장치:`gallery.outputs`,방·캐릭터:`gallery.room`};D.innerHTML=`<h1><span data-msg="gallery.title"></span></h1>
    <div class="gal-modes"><button data-mode="look"><span data-msg="gallery.look"></span></button><button data-mode="orbit"><span data-msg="gallery.orbit"></span></button></div>
    <label class="gal-demo"><input type="checkbox" checked> <span data-msg="gallery.demo"></span></label>
    ${[`전체`,`입력장치`,`출력장치`,`방·캐릭터`].map(e=>`<h2 data-msg="${O[e]}"></h2><div class="gal-list" data-group="${e}"></div>`).join(``)}
    <p class="gal-help"><span data-msg="gallery.controls"></span><br><span data-msg="gallery.help"></span></p>
    <a class="gal-back" href="${location.pathname}"><span data-msg="gallery.back"></span></a>`,g(D),e.appendChild(D);let k=document.createElement(`button`);k.textContent=p(`gallery.home`),D.querySelector(`[data-group="전체"]`).appendChild(k),k.addEventListener(`click`,()=>{j(k),w(`look`)});let A=null,j=e=>{A?.classList.remove(`on`),A=e,e.classList.add(`on`)};for(let e of m6){let t=document.createElement(`button`);t.textContent=e.name,t.addEventListener(`click`,()=>{j(t),w(`orbit`),E(e)}),D.querySelector(`[data-group="${e.group}"]`).appendChild(t)}let M=D.querySelector(`.gal-demo input`),N=[...D.querySelectorAll(`.gal-modes button`)];N.forEach(e=>e.addEventListener(`click`,()=>w(e.dataset.mode))),w(`look`);let P=(()=>{let e=new xm;return y.updateMatrixWorld(!0),e.setFromCamera(new K(3752/ry-1,1-1240/iy),y),e.ray.at(.9,new q)})(),F=new q,I=y8(e,n,()=>(F.copy(P).project(y).x+1)/2*ry-1876),L=document.createElement(`button`);L.textContent=p(`gallery.memo`),L.addEventListener(`click`,()=>I.open()),D.querySelector(`[data-group="전체"]`).appendChild(L);let ee=0,te=e=>{ee+=e;let t=ee,{loop:r}=n,i=r.readouts,a=r.panel;r.time=t%30,i.psi=(Math.sin(t*.35)+1)/2,i.consciousness=(Math.cos(t*.27)+1)/2,i.condition=i.consciousness>.6?`stable`:i.consciousness>.25?`distress`:`coma`,i.alarm=i.psi>=.8?`danger`:i.psi>=.5?`warn`:`normal`,i.hr=i.condition===`coma`?44:66+i.psi*95,i.bpSys=Math.round(112+i.psi*48),i.ecgPhase+=e*i.hr/60,a.lever=Math.floor(t/3)%2==1,a.slider=(Math.sin(t*.8)+1)/2,a.knob=Math.floor(t/1.2)%6,a.numpad=String(Math.floor(t*2)).slice(-4);let o=Math.floor(t/.8)%6;for(let e=0;e<5;e++)a.held[e]=e===o};i.onFrame((e,t)=>{if(M.checked&&te(e),T){T.k=Math.min(1,T.k+e*2.2);let t=1-(1-T.k)**3;y.position.lerpVectors(T.from,T.to,t),S.target.lerpVectors(T.tFrom,T.tTo,t),T.k>=1&&(T=null)}C===`orbit`&&S.update(),r9(i,n,e);let r=n.loop.readouts,s=r.alarm!==`normal`||r.psi>=.7||r.consciousness<=.3;o(s,C===`orbit`?0:e,C===`orbit`?x:void 0),I.update(),a(e,t)}),i.start()}(ww,Tw):function(e=!1){{let e=ww;for(let[t,n]of Object.entries(gy))e.style.setProperty(`--cursor-${t}`,n)}let t=!1;window.addEventListener(`keydown`,e=>{t&&e.key!==`Escape`&&e.stopImmediatePropagation()},!0);let n={paused:!1},r=new p7(e);g7(ww,r);let i=e=>`brightness(`+(1+D*e)+`)`,a={"color-flicker":{filter:[`none`,`hue-rotate(`+90*D+`deg)`,`none`]},brighten:{filter:[`none`,i(.8),`none`]},darken:{filter:[`none`,i(-.65),`none`]},glitch:{filter:[`none`,`contrast(`+(1+D)+`)`,`none`]}},o=new Set;r.events.on(`fx`,({key:e})=>{if(!a[e])return;let t=Tw.animate(a[e],{duration:420,easing:`ease-in-out`});o.add(t),t.onfinish=()=>o.delete(t)}),r.events.on(`loopStart`,()=>{o.forEach(e=>e.cancel()),o.clear()});let s=new f6(Tw,ry,iy),c=d7(r,ww),l=C9(ww,r,s);r.events.on(`subjectDeath`,o8),document.documentElement.classList.toggle(`crt-off`,!b3());let u=e?{blocking:!1,atTitle:!1,entry:void 0}:s8(ww,r,s,e=>O.open(e)),d=fC(ww,r,()=>u.blocking||l.playing),f=()=>(!u.blocking||u.atTitle)&&!l.playing&&!d.playing,p={get blocking(){return u.blocking||d.playing||l.playing||t}},m=()=>p.blocking||r.intro,h=function(e){let t=document.createElement(`div`);return t.className=`alarm-glow`,e.append(t),e=>{t.dataset.alarm!==e&&(t.dataset.alarm=e)}}(ww),g=()=>t||n.paused||l.muteBackground,_=gw(r,g),v=fw(r,()=>u.atTitle,g,()=>u.entry,()=>t),y=u7(s,r,p),b=p9(s),x=b2(r),C=m9(s),w=(()=>{let e=new xm;return s.camera.updateMatrixWorld(!0),e.setFromCamera(new K(3752/ry-1,1-1240/iy),s.camera),e.ray.at(.9,new q)})(),T=new q,E=y8(ww,r,()=>(T.copy(w).project(s.camera).x+1)/2*ry-1876,m,e=>fb(t||e)),O=vw(ww,{isBlocked:()=>!f(),atTitle:()=>u.atTitle,onOpen:()=>{t=!0,fb(!0),E.close(),_(!1),v(),c6(!1),o.forEach(e=>e.pause())},onClose:()=>{t=!1,v(),fb(!1),c6(!0),o.forEach(e=>e.play())},onRestart:()=>{f()&&(n.paused=!1,r.newGame())}}),k=S||eT.has(`touch`)||matchMedia(`(pointer: coarse)`).matches||navigator.maxTouchPoints>0?yw(ww,()=>u.blocking,()=>!f(),O):null;window.addEventListener(`keydown`,e=>{e.key!==`Escape`||e.repeat||e.defaultPrevented||(O.isOpen()?(e.preventDefault(),O.close()):!b8()&&f()&&(e.preventDefault(),O.open()))}),s.gravity=rS(s,r);let A=e?aC(ww,r,n,s.gravity.select):null,j=0;s.onFrame(e=>{var i,a,o;if(O.update(),t)return;let f=e*r.timeScale;j+=f,A?.(e),l.update(),d.update(),!m()&&!n.paused&&(n5(r,f),wx(r,f)),s.memoFocus=G.clamp(s.memoFocus+e*(r.reading?4.5:-3.5),0,1),s.worldTime=j;let p=(i=bx(r),a=xx(i,.34,.49),o=.38*(xx(i,.58,.67)-xx(i,.67,.81))+xx(i,.86,1.04),{left:a,right:o,darkness:1-(.54*a+.46*o)});s.introAmount=p.darkness,s.gravity?.update(f,m());let g=x(s.room.heroine.leverHover,m());r9(s,r,f,g,p);let S=r.loop.readouts;s.outage=g.dark,C(s.outage,g.spasm),b(d.smile??g.surprised,f);let w=b.mesh.material;w.opacity=G.lerp(w.opacity,.45,g.dark),h(m()?`normal`:S.alarm),v(),_(!m()&&!r.loop.ended&&r.loop.time>=0,u.entry!==void 0),y(f,j),E.update(),k?.update(),c?.()}),s.start()}(eT.has(`test`))}