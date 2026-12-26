const shop='https://yumonkiko.theshop.jp/';
const products={
lav:{name:'麻摛胡・ラベンダーローズブレスレット',id:'170320161',kind:'ブレスレット'},
pas:{name:'麻摛胡・パッションローズブレスレット',id:'170319998',kind:'ブレスレット'},
richB:{name:'麻摛胡・豊かさ幸運ブレスレット',id:'170319661',kind:'ブレスレット'},
richS:{name:'麻摛胡・豊かさ幸運ストラップ',id:'170319399',kind:'ストラップ'},
love:{name:'麻摛胡・恋愛運ストラップ',id:'170319164',kind:'ストラップ'},
work:{name:'麻摛胡・お仕事金運ストラップ',id:'170319029',kind:'ストラップ'},
action:{name:'麻摛胡・健康行動運モテ運ストラップ',id:'170310337',kind:'ストラップ'},
win:{name:'麻摛胡・勝負運開運お守り',id:'170309945',kind:'お守り'},
obs:{name:'熊捫ストーン下腹ヒーリングG001　黒曜石',id:'165971101',kind:'ヒーリングストーン'},
blue:{name:'熊捫ストーン喉ヒーリングB001　水晶クラスターブルー',id:'165869022',kind:'ヒーリングストーン'},
rose:{name:'熊捫ストーン上腹ヒーリングF001　ローズクオーツ',id:'165810607',kind:'ヒーリングストーン'},
red:{name:'熊捫ストーン中胸ヒーリングD001　レッドアメジスト',id:'165809834',kind:'ヒーリングストーン'},
fluor:{name:'熊捫ストーン上胸ヒーリングC001　グリーンフローライト',id:'165809224',kind:'ヒーリングストーン'},
cit:{name:'熊捫ストーン中腹ヒーリングE001　シトリン',id:'165808530',kind:'ヒーリングストーン'}
};
const data=[
{id:'lavender-amethyst',name:'ラベンダーアメジスト',color:'淡い紫色',hex:'#ded8ed',tags:['心の安らぎ','恋愛・良縁'],feature:'アメジストの中でも淡い紫色が特徴。やわらかな透明感と上品な色合いが魅力です。',meaning:'穏やかさ、調和、自分をいたわる気持ちを象徴する石として親しまれています。',wish:'心を落ち着けたいときや、自分らしさと良いご縁を大切にしたいときのお守りに。',products:['lav']},
{id:'garnet',name:'ガーネット',color:'深い赤色',hex:'#632934',tags:['行動・勝負','恋愛・良縁'],feature:'深いワインレッドや赤褐色の美しい輝きが特徴。濃い色の石は落ち着いた印象を持ちます。',meaning:'情熱、誠実さ、努力、実りを象徴する石として知られています。',wish:'目標に向けて努力を続けたいとき、自分から一歩踏み出したいときのお守りに。',products:['pas','action']},
{id:'carnelian',name:'カーネリアン',color:'橙色・赤橙色',hex:'#d58a60',tags:['行動・勝負','仕事・金運'],feature:'温かみのあるオレンジから赤の色彩を持つ石です。明るく親しみやすい印象が魅力です。',meaning:'勇気、情熱、新しい挑戦を象徴するといわれています。',wish:'新しい仕事や活動を始めるとき、前向きな気持ちを育てたいときのお守りに。',products:['pas']},
{id:'citrine',name:'シトリン',color:'黄色・黄金色',hex:'#e5bc61',tags:['仕事・金運','幸運・開運'],feature:'透明感のある淡黄色から黄金色の水晶。太陽のような温かい色合いが特徴です。',meaning:'豊かさ、繁栄、明るさを象徴する石として、商売や仕事のお守りに親しまれています。',area:'中腹',wish:'仕事での実りや、豊かさ、チャンスへの願いを込めるお守りに。',products:['richB','richS','work','cit']},
{id:'lapis-lazuli',name:'ラピスラズリ',color:'濃い青色',hex:'#47619d',tags:['幸運・開運','行動・勝負','仕事・金運'],feature:'深い瑠璃色の石。金色に見える粒や白い模様が入るものもあります。',meaning:'知恵、幸運、自分を見つめる力を象徴する石として伝えられています。',wish:'受験や目標達成、仕事での大切な判断、幸運を願うお守りに。',products:['richB','richS','win']},
{id:'amethyst',name:'アメジスト',color:'紫色',hex:'#8d72b2',tags:['心の安らぎ','幸運・開運','恋愛・良縁'],feature:'紫色をした水晶。透明感のある紫から深い紫までさまざまな色合いがあります。',meaning:'誠実さ、心の平穏、調和を象徴する石です。',wish:'落ち着いた気持ちで日々を過ごしたいとき、心の調和を大切にしたいときのお守りに。',products:['richB','richS','win']},
{id:'rose-quartz',name:'ローズクォーツ',alias:'ローズクオーツ 紅水晶',color:'淡いピンク色',hex:'#edc6cf',tags:['恋愛・良縁','心の安らぎ'],feature:'やわらかなピンク色の水晶。半透明の優しい色合いが魅力です。',meaning:'愛、思いやり、美、自分を大切にする心を象徴する石として人気があります。',area:'上腹',wish:'恋愛や人との良いご縁を願うとき、自分自身をいたわりたいときのお守りに。',products:['love','rose']},
{id:'quartz',name:'クォーツ（水晶）',alias:'クリアクォーツ クリスタル',color:'無色透明・白色',hex:'#dfe4e5',tags:['浄化・魔除け','幸運・開運'],feature:'透明感と澄んだ輝きが特徴の鉱物。自然の内包物や白い模様があることもあります。',meaning:'清らかさ、調和、新しい始まりを象徴するとされます。',wish:'気持ちを切り替えるとき、日々の調和や清らかさを願うお守りに。',products:['love']},
{id:'morganite',name:'モルガナイト',color:'淡い桃色・ピーチ色',hex:'#e9c6b7',tags:['恋愛・良縁','心の安らぎ'],feature:'淡いピンクや桃色の透明感が美しい石です。やわらかで上品な印象を持ちます。',meaning:'優しさ、慈愛、相手を思いやる心の象徴とされています。',wish:'大切な人との関係や穏やかな愛情を願うお守りに。',products:['love']},
{id:'chrysoprase',name:'クリソプレーズ',color:'明るい緑色',hex:'#a3c98f',tags:['行動・勝負','幸運・開運','心の安らぎ'],feature:'青みのある鮮やかな緑からりんごのような淡い緑が魅力の石です。',meaning:'希望、新しい可能性、前進を象徴する石として親しまれています。',wish:'受験や挑戦、新しい生活に向けた前向きな気持ちを大切にするお守りに。',products:['win']},
{id:'flash-blue-crystal',name:'フラッシュブルークリスタル',alias:'ブルークリスタル',color:'青色・虹色の輝き',hex:'#8db5df',tags:['行動・勝負','幸運・開運'],feature:'青い光沢が印象的なクリスタル。名称は公式ショップの表記に従っています。鉱物種・加工方法は未確認です。',meaning:'公式商品では勝負運や受験のお守りの石のひとつとして組み合わせられています。',wish:'受験や勝負など、大切な場面に向けて願いを込めるお守りに。',products:['win']},
{id:'obsidian',name:'黒曜石（オブシディアン）',alias:'オブシディアン ブラック',color:'黒色',hex:'#343735',tags:['浄化・魔除け','心の安らぎ'],feature:'火山活動によって生じる天然ガラス。黒く磨き上げられた面の深い光沢が特徴です。',meaning:'古くから魔除けや守護を象徴する石として親しまれています。',area:'下腹',wish:'自分を守りたい気持ちや、日々の安心を願うお守りに。',products:['obs']},
{id:'blue-quartz-cluster',name:'水晶クラスターブルー',alias:'青水晶 クラスター ブルー',color:'青色',hex:'#b7d3dd',tags:['浄化・魔除け','心の安らぎ'],feature:'青みを帯びた結晶が集まるクラスターの姿が魅力。公式ショップの名称で、色の由来や加工は未確認です。',meaning:'静けさや調和、澄んだ気持ちを象徴するクリスタルとして楽しめます。',area:'喉',wish:'落ち着いて自分の気持ちを伝えたいときや、空間の調和を願うお守りに。',products:['blue']},
{id:'red-amethyst',name:'レッドアメジスト',color:'赤紫色・赤褐色',hex:'#a97883',tags:['心の安らぎ','恋愛・良縁'],feature:'赤みの混じった紫色や赤褐色の色合いが魅力の石。色や模様には個体差があります。',meaning:'情熱と穏やかさ、愛情と調和をテーマに楽しめる石です。',area:'中胸',wish:'自分らしい気持ちや大切な人との調和を願うお守りに。',products:['red']},
{id:'green-fluorite',name:'グリーンフローライト',color:'透明感のある緑色',hex:'#a6c6b3',tags:['心の安らぎ','行動・勝負'],feature:'淡い緑から深い緑まで透明感を持つ蛍石。結晶や色の層が見えるものもあります。',meaning:'気持ちの整理、調和、学びを象徴する石として親しまれています。',area:'上胸',wish:'落ち着いて物事に向き合いたいときや、学びに取り組むときのお守りに。',products:['fluor']}
];
data.forEach((d,i)=>{d.x=(i%5)*25+'%'; d.y=Math.floor(i/5)*50+'%';});
const filters=['すべて','恋愛・良縁','仕事・金運','幸運・開運','行動・勝負','心の安らぎ','浄化・魔除け'];
let active='すべて',lastFocus=null;
const chips=document.getElementById('chips'),input=document.getElementById('search'),grid=document.getElementById('stones'),count=document.getElementById('count'),detail=document.getElementById('detail'),content=document.getElementById('detail-content');
function photo(d,classes=''){return '<div role="img" aria-label="'+d.name+'のイメージ" class="photo '+classes+'" style="--x:'+d.x+';--y:'+d.y+';--fallback:'+d.hex+'"></div>'}
function renderChips(){chips.innerHTML=filters.map(f=>'<button class="chip '+(f===active?'active':'')+'" type="button" aria-pressed="'+(f===active)+'" data-filter="'+f+'">'+f+'</button>').join('');}
function render(){const q=input.value.trim().toLowerCase();const list=data.filter(d=>(active==='すべて'||d.tags.includes(active))&&(!q||[d.name,d.alias,d.color,d.tags.join(' '),d.area,d.feature,d.meaning,d.wish,...d.products.map(p=>products[p].name)].filter(Boolean).join(' ').toLowerCase().includes(q)));count.textContent=list.length+'種類の石';grid.innerHTML=list.map(d=>'<button class="stone" type="button" data-id="'+d.id+'">'+photo(d)+'<div class="stone-copy"><span class="stone-name">'+d.name+'</span><span class="stone-color">'+d.color+'</span><div class="card-tags">'+d.tags.slice(0,2).map(t=>'<span class="tag">'+t+'</span>').join('')+'</div><span class="detail-label">詳しく見る</span></div></button>').join('');document.getElementById('empty').hidden=!!list.length;}
function show(d,updateHash=true){if(!d)return;lastFocus=document.activeElement;content.innerHTML='<div class="detail-hero">'+photo(d)+'<div class="detail-head"><div class="detail-color">'+d.color+'</div><h2 id="detail-title">'+d.name+'</h2><div class="card-tags">'+d.tags.map(t=>'<span class="tag">'+t+'</span>').join('')+'</div><p>'+d.feature+'</p></div></div><div class="detail-body"><section><h3>石に伝わる意味</h3><p>'+d.meaning+'</p></section><section><h3>熊捫気功での対応部位</h3><div class="area-box"><p class="area-name">'+(d.area||'対応部位：確認中')+'</p><p class="area-note">'+(d.area?'公式ショップの熊捫ヒーリングストーンの名称に基づく対応部位です。':'熊捫気功独自の対応部位は、公式の確認後に追記します。')+'</p></div></section><section><h3>こんな願いのお守りに</h3><p>'+d.wish+'</p></section><section><h3>この石を使った商品</h3><div class="products">'+d.products.map(k=>{const p=products[k];return '<a class="product" href="'+shop+'items/'+p.id+'" target="_blank" rel="noopener"><span class="product-name">'+p.name+'<span class="product-meta">'+p.kind+'・在庫は商品ページでご確認ください</span></span><span class="product-action">商品を見る</span></a>'}).join('')+'</div></section><p class="detail-footnote">写真はイメージです。石の意味やヒーリング対象は伝承・熊捫気功の考え方に基づくもので、医学的な効果や結果を保証するものではありません。</p></div>';if(!detail.open) detail.showModal();document.body.style.overflow='hidden';detail.scrollTop=0;if(updateHash)history.replaceState(null,'','#stone='+encodeURIComponent(d.id));}
function close(){if(detail.open)detail.close();}
detail.addEventListener('close',()=>{document.body.style.overflow='';if(location.hash.startsWith('#stone='))history.replaceState(null,'',location.pathname+location.search+'#catalog');if(lastFocus instanceof HTMLElement)lastFocus.focus({preventScroll:true});});
document.getElementById('close').addEventListener('click',close);detail.addEventListener('click',e=>{if(e.target===detail)close()});chips.addEventListener('click',e=>{const b=e.target.closest('[data-filter]');if(b){active=b.dataset.filter;renderChips();render();chips.querySelector('[aria-pressed=true]').focus();}});grid.addEventListener('click',e=>{const b=e.target.closest('[data-id]');if(b)show(data.find(d=>d.id===b.dataset.id));});input.addEventListener('input',render);document.getElementById('reset').addEventListener('click',()=>{input.value='';active='すべて';renderChips();render();input.focus()});
function openHash(){if(location.hash.startsWith('#stone=')){const d=data.find(d=>d.id===decodeURIComponent(location.hash.slice(7)));if(d)show(d,false);}}
window.addEventListener('hashchange',openHash);renderChips();render();openHash();
