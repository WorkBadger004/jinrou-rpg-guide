window.JINROU_ROLES = [
  // === 村人陣営（15役職） ===
  {
    name: "村人",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "自動割当",
    startDisplay: "村人",
    divination: "村人",
    description: "特殊能力はありませんが、議論とエメラルドで購入したアイテムで人狼・第三陣営を追い詰めます。",
    win: "第三陣営が生存しておらず、本物の人狼系が全滅する。",
    details: "余った人数枠が自動で村人になります。"
  },
  {
    name: "狼憑き",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "村人（自覚なし）",
    divination: "人狼",
    description: "村人陣営ですが、占い結果では「人狼」と判定されてしまいます。本人にも終了まで「村人」と表示されます。",
    win: "村人陣営の勝利。",
    details: "占い結果が黒でも狼憑きの可能性があります。"
  },
  {
    name: "双子",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠・2人1組（確率出現）",
    startDisplay: "双子",
    divination: "村人",
    description: "2人1組で選出され、お互いが誰かを知っています。片方が死亡するともう1人も後を追って死亡します。",
    win: "村人陣営の勝利。",
    details: "後追い死亡は夜の騎士の加護を貫通します。視線を向けると画面下に相方ヒントが出ます。"
  },
  {
    name: "屈強な村人",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "村人（発動前は自覚なし）",
    divination: "村人",
    description: "致命傷を受けると所持品をすべて失う代わりに30秒だけ生き延びます（再被弾または30秒経過で死亡）。",
    win: "村人陣営の勝利。",
    details: "騎士の加護が付いている場合は加護が優先消費されます。発動後に正体が判明します。"
  },
  {
    name: "パン屋",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "パン屋",
    divination: "村人",
    description: "2日目以降の朝、生存していれば生存者全員に自動でパンを1個配ります。",
    win: "村人陣営の勝利。",
    details: "エメラルド消費は不要。配給メッセージが出ればパン屋が生きています。"
  },
  {
    name: "投資家",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "投資家",
    divination: "村人",
    description: "夜になると自動で配当金のエメラルドを獲得できます（デフォルト2個、設定で1〜5個）。",
    win: "村人陣営の勝利。",
    details: "安定した経済力で占い師の心や十字架などを確保しやすい役職です。"
  },
  {
    name: "見習い預言者",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "見習い預言者",
    divination: "村人",
    description: "試合開始時から占い可能回数が追加されています（デフォルト1回、設定で1〜5回）。",
    win: "村人陣営の勝利。",
    details: "夜に円形看板（または携帯水晶）から占えます。占いは1日1回まで。"
  },
  {
    name: "ミュージシャン",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "村人（自覚なし）",
    divination: "村人",
    description: "死亡した瞬間、死亡地点から2倍速の「溶岩チキン」（レコード音源）が1回だけ再生されます。",
    win: "村人陣営の勝利。",
    details: "試合終了時以外で音楽は中断されず、リピートもされません。"
  },
  {
    name: "騎士",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "騎士",
    divination: "村人",
    description: "毎晩、他者ガード用の「騎士の加護（金の馬の鎧）」を1個自動でもらえます。",
    win: "村人陣営の勝利。",
    details: "使わず貯蓄することも可能。夜に円形看板を右クリックして自分以外を守れます。"
  },
  {
    name: "探偵",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "探偵",
    divination: "村人",
    description: "誰かが死亡したときに「探偵コンパス」を入手し、コンパスの針自体が最新の死亡地点を指します（右クリックで方角・距離も確認可）。",
    win: "村人陣営の勝利。",
    details: "次の死亡者が出るとコンパスの方角が最新死体の位置へ上書きされます。"
  },
  {
    name: "虚言癖",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "村人（自覚なし）",
    divination: "ランダム（村人 / 人狼 / 存在する第三陣営）",
    description: "占われるたびにランダムな役職判定が表示されます。終了まで本人にも「村人」と表示されます。",
    win: "村人陣営の勝利。",
    details: "狼少年で偽装された夜は「人狼」判定が優先されます。"
  },
  {
    name: "自認人狼",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "人狼（偽装表示）",
    divination: "人狼",
    description: "本人には「人狼」と表示され、人狼の斧・人狼チャット・仲間認識が使えますが、所属と勝利条件は村人陣営です。",
    win: "村人陣営の勝利（村人・第三陣営と勘違いして襲撃しないよう注意）。",
    details: "人狼設定が1人の場合は味方を表示せず、2人以上の場合は本当の人狼からランダムに1人を引いた人数が味方として表示されます。人狼側からは味方に見えません。"
  },
  {
    name: "検死官",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "検死官",
    divination: "村人",
    description: "誰かの死亡地点に残された血痕を検死官のみ半径8m以内で視認でき、半径3.5m以内へ近づくと自動で「死亡者名＋死因」が判明します。",
    win: "村人陣営の勝利。",
    details: "ジャマーで音源やコンパスが偽装されても、血痕は実際の死亡地点に残ります。[役職確認]で鑑定済みリストを見られます。"
  },
  {
    name: "新聞記者",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "新聞記者",
    divination: "村人",
    description: "夜に1回だけ[役職確認]から半径10m以内の生存者1人を取材できます。翌朝、全員へ匿名で有益なヒント速報が流れます。",
    win: "村人陣営の勝利。",
    details: "ヒント優先順：殺気（対人キル）／武器・投擲使用／占い・能力・特殊アイテム使用／ショップ購入（装備 or 補助＋消費エメ）／温存エメラルド量。"
  },
  {
    name: "ボンバーマン",
    faction: "villager",
    factionLabel: "村人陣営",
    slot: "村人枠（確率出現）",
    startDisplay: "ボンバーマン",
    divination: "村人",
    description: "他プレイヤーに殺された瞬間、死亡地点で2秒カウント後に半径8m（設定で3〜15m変更可）の爆発（地形破壊なし）を起こし、逃げ遅れた相手を道連れにします。",
    win: "村人陣営の勝利。",
    details: "騎士の加護・夜の吸血鬼無敵・屈強な村人は有効。警告・爆発ログは周囲のプレイヤーと観戦者のみに表示されます。"
  },

  // === 人狼陣営（11役職） ===
  {
    name: "人狼",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "人狼枠（デフォルト2人）",
    startDisplay: "人狼",
    divination: "人狼",
    description: "仲間と協力して村人陣営の全滅を目指します。人狼の斧を扱えます。",
    win: "村人陣営が全滅し、かつ吸血鬼が生存していない。",
    details: "[役職確認] の紙から人狼同士のチャットが使えます（人狼1人設定時は不可・お互いの特殊役職名は非公開）。騎士の加護は発動しません。"
  },
  {
    name: "呪詛師",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "人狼枠（確率置換）",
    startDisplay: "呪詛師",
    divination: "人狼",
    description: "人狼の能力に加え、[役職確認]メニューから1日1回、対象を呪えます。呪われた相手はその夜、占いと騎士の加護が不発になります。",
    win: "人狼陣営の勝利。",
    details: "呪われたことは本人に通知されず、使用した瞬間に不発（アイテム/回数消費）になります。翌朝解呪。"
  },
  {
    name: "マジシャン",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "人狼枠（確率置換）",
    startDisplay: "マジシャン",
    divination: "人狼",
    description: "人狼の能力に加え、プレイヤーを殺害（聖なる十字架以外）した後3秒間透明になります。",
    win: "人狼陣営の勝利。",
    details: "能力透明化中はキルに使用したスロットへ「透明解除」の羽が配られ、右クリックでいつでも解除可能。"
  },
  {
    name: "パチンカス",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "人狼枠（確率置換）",
    startDisplay: "パチンカス",
    divination: "人狼",
    description: "人狼の能力に加え、人狼の斧でプレイヤーを殺害したとき一定確率（デフォルト30%、設定可）で斧が壊れず残ります。",
    win: "人狼陣営の勝利。",
    details: "スケルトンを殴った場合は通常通り壊れます。"
  },
  {
    name: "白人女性",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "人狼枠（確率置換）",
    startDisplay: "白人女性",
    divination: "人狼",
    description: "人狼の能力に加え、生存勝利時は専用勝利音、敗北時（人狼以外が勝利）は専用敗北音が全員に再生されます。",
    win: "人狼陣営の勝利（専用勝利音を鳴らすには生存が必要）。",
    details: "死亡していても人狼陣営が勝利した場合は通常の勝敗音になります。"
  },
  {
    name: "バウンティハンター",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "人狼枠（確率置換）",
    startDisplay: "バウンティハンター",
    divination: "人狼",
    description: "毎晩、人狼本体以外から1人がターゲットに選ばれます。夜にターゲットを倒すと+5エメ、他人を倒すと-3エメ（不足分は借金）。",
    win: "人狼陣営の勝利。",
    details: "昼はボーナス・ペナルティなし。ターゲットへの警告通知ON/OFFは設定変更可。借金は以後の獲得エメから自動返済。"
  },
  {
    name: "共犯者",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "共犯者枠（デフォルト1人）",
    startDisplay: "共犯者",
    divination: "村人",
    description: "人狼陣営の味方です。最初は人狼が誰か分かりませんが、「共犯者の目」を購入するとランダムな人狼を1人知れます。",
    win: "人狼陣営の勝利。",
    details: "人狼チャットは不可。村人勝利のカウントでは「人狼」に含まれません。"
  },
  {
    name: "狼少年",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "共犯者枠（確率置換）",
    startDisplay: "狼少年",
    divination: "村人",
    description: "共犯者の能力に加え、[役職確認]メニューから1日1回プレイヤーを選び、その夜だけ占い結果を強制的に「人狼」にします。",
    win: "人狼陣営の勝利。",
    details: "吸血鬼や虚言癖に対しても「人狼」結果を強制上書きできます。翌朝リセット。"
  },
  {
    name: "バーサーカー",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "共犯者枠（確率置換）",
    startDisplay: "バーサーカー",
    divination: "村人",
    description: "共犯者の能力に加え、プレイヤーを倒すと5秒間俊敏IIになり「怨念の槍（トライデント）」を1本獲得します。",
    win: "人狼陣営の勝利。",
    details: "怨念の槍の保有上限なし。ショップでも購入可能です。"
  },
  {
    name: "共有者",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "共犯者枠（確率置換）",
    startDisplay: "共有者",
    divination: "村人",
    description: "共犯者系ですが、ゲーム開始時から誰が人狼かを一方的に知っています。",
    win: "人狼陣営の勝利。",
    details: "人狼側からは認識されず、人狼チャット不可・「共犯者の目」も購入不可。"
  },
  {
    name: "停電屋",
    faction: "wolf",
    factionLabel: "人狼陣営",
    slot: "人狼枠（確率置換）",
    startDisplay: "停電屋",
    divination: "人狼",
    description: "人狼の能力に加え、1試合1回[役職確認]からエメラルド3個消費で「停電」を発動。15秒間、人狼と自認人狼以外の視界を奪いショップを停止させます。",
    win: "人狼陣営の勝利。",
    details: "共犯者系にも停電の影響が及びます。昼・夜どちらでも発動可能。"
  },

  // === 第三陣営（4役職・1試合最大1種） ===
  {
    name: "吸血鬼",
    faction: "third",
    factionLabel: "第三陣営",
    slot: "第三陣営枠（確率出現）",
    startDisplay: "吸血鬼",
    divination: "吸血鬼",
    description: "夜は「人狼の斧」と「弓（矢）」に対して無敵です（聖なる十字架・落下・スケルトン等は有効）。",
    win: "村人全滅または人狼全滅の時点で生存していれば単独勝利。",
    details: "第三陣営は1試合に最大1種のみ抽選されます（金田・バイセクシャルとは同時出現なし）。"
  },
  {
    name: "金田",
    faction: "third",
    factionLabel: "第三陣営",
    slot: "第三陣営枠（確率出現）",
    startDisplay: "金田",
    divination: "金田",
    description: "増え鬼型の第三陣営。[役職確認]の紙から10エメで「金田の肉棒」（メイス）を購入し、殴った相手を金田に変化させます。",
    win: "生存者全員が「金田」になれば勝利。",
    details: "殴ってもダメージなし・1回で破損。夜の騎士の加護で1回だけ金田化を防げます。"
  },
  {
    name: "バイセクシャル",
    faction: "third",
    factionLabel: "第三陣営",
    slot: "第三陣営枠（確率出現）",
    startDisplay: "バイセクシャル",
    divination: "村人",
    description: "[役職確認]の紙からエメラルド20個を使用して、村人陣営か人狼陣営（共犯者扱い）につくかを選べます。",
    win: "選んだ陣営が勝利すれば勝利（未選択のまま終了した場合は敗北）。",
    details: "選択後は取り消し不可。決着まで第三陣営として扱われます。"
  },
  {
    name: "てるてる坊主",
    faction: "third",
    factionLabel: "第三陣営",
    slot: "第三陣営枠（確率出現）",
    startDisplay: "てるてる坊主",
    divination: "村人",
    description: "3日目以降に他プレイヤーに殺された瞬間に即座に試合が終了し、単独勝利となります。",
    win: "3日目以降に他プレイヤーに殺害される（1〜2日目の死亡・落下死・スケルトン死・環境死、騎士の加護で防いだ場合は対象外）。",
    details: "第三陣営は1試合に最大1種のみ抽選されます（吸血鬼・金田・バイセクシャルと排他）。"
  }
];

window.JINROU_ITEMS = [
  // === 装備ショップ ===
  {
    name: "弓",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "2エメ",
    vanilla: "弓",
    who: "全員",
    timing: "昼・夜",
    description: "プレイヤー・スケルトンを一撃で倒す弓。1発撃つと壊れる。",
    detail: "自分の放った矢（真上撃ちの落下含む）では死亡・加護消費しません。夜の吸血鬼には無効。"
  },
  {
    name: "矢",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "2エメ / 1本",
    vanilla: "矢",
    who: "全員",
    timing: "昼・夜",
    description: "弓用の矢1本。地面や壁に刺さった矢は回収不可。",
    detail: "弓と組み合わせて使用します。"
  },
  {
    name: "ステーキ",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "1エメ / 5個",
    vanilla: "焼き牛肉",
    who: "全員",
    timing: "昼・夜",
    description: "体力回復用の食料5個セット。",
    detail: "ゲーム開始時にも全員に5個配布されます。"
  },
  {
    name: "スケ狩り剣",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "4エメ",
    vanilla: "木の剣",
    who: "全員",
    timing: "昼・夜",
    description: "スケルトン／ウィザースケルトンを一撃で倒せる剣（20回で破損）。",
    detail: "武器外PvP無効設定時はプレイヤーへの攻撃ダメージはありません。"
  },
  {
    name: "俊敏のポーション",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "1エメ",
    vanilla: "俊敏のポーション",
    who: "全員",
    timing: "昼・夜",
    description: "飲み終えると設定秒数（デフォルト30秒）移動速度が上昇。",
    detail: "飲むモーションが終わったタイミングで効果が付与されます。"
  },
  {
    name: "怨念の槍",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "3エメ",
    vanilla: "トライデント（忠誠）",
    who: "全員",
    timing: "昼・夜",
    description: "2回当てると即死（1回目は音＋黒煙の怨念付与・永続）。近接・遠距離両対応。",
    detail: "攻撃成功で破損（遠距離成功時は地面に回収不可の飾りとして残る）。外れた遠距離投擲は忠誠で戻ります。スケルトンに当てた場合も壊れます。"
  },

  // === 補助ショップ ===
  {
    name: "占い師の心",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "5エメ（設定可）",
    vanilla: "海洋の心",
    who: "全員",
    timing: "入手時即加算",
    description: "持った瞬間に消滅し、占い可能回数が +1 される。",
    detail: "実際の占いは夜にマップ中央の円形看板（または携帯水晶）で使用。1日1回まで。死亡者も占えるため生存判別不可。"
  },
  {
    name: "携帯水晶",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "3エメ",
    vanilla: "ダイヤモンド",
    who: "全員",
    timing: "夜のみ",
    description: "1回使い切り。看板まで行かずに手元で占い画面を開ける。",
    detail: "占い回数を1消費・1日1回制限。一覧には死亡者も含め全参加者が表示され、そのまま占えます（生存判定防止）。"
  },
  {
    name: "霊媒師の遺灰",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "4エメ",
    vanilla: "火薬",
    who: "全員（設定で蝋燭と排他）",
    timing: "昼・夜",
    description: "使うと現時点で死亡しているプレイヤーを全員確認できる。",
    detail: "設定画面で「遺灰」を選んだときにショップに並びます。"
  },
  {
    name: "霊媒師の蝋燭",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "4エメ",
    vanilla: "ろうそく",
    who: "全員（設定で遺灰と排他）",
    timing: "昼・夜",
    description: "選んだ1人の生死を確認でき、死亡していた場合は陣営（＋役職）も判明する。",
    detail: "デフォルト設定でショップに並びます。"
  },
  {
    name: "騎士の加護（自己）",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "4エメ",
    vanilla: "防具立て",
    who: "人狼・自認人狼・金田は発動不可",
    timing: "夜のみ",
    description: "自分をその夜1度だけ致死攻撃・金田化から守る。",
    detail: "設定で他者ガードと切替。1度発動すると次の夜まで再使用不可。呪われていると不発＆消費。"
  },
  {
    name: "騎士の加護（他者）",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "4エメ",
    vanilla: "金の馬の鎧",
    who: "誰でも購入・付与可（人狼系には発動せず）",
    timing: "夜のみ（円形看板）",
    description: "円形看板を右クリックして自分以外の相手をその夜1度だけ守る。",
    detail: "デフォルト設定。人狼系にも加護を「かけること自体は可」だが効果は発動しない。使用時に金床音（本人のみ）。"
  },
  {
    name: "聖なる十字架",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "2エメ",
    vanilla: "ネザースター",
    who: "全員",
    timing: "昼・夜",
    description: "吸血鬼を殴ると夜無敵を貫通して即死させる。非吸血鬼はノーダメージ＋ノックバックのみ。",
    detail: "どちらの場合も1回で破損。専用音は半径10マス以内の全員に聞こえます。"
  },
  {
    name: "プロビデンス・アイ",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "3エメ",
    vanilla: "エンダーアイ",
    who: "全員（設定で眼光と排他）",
    timing: "昼・夜",
    description: "選んだプレイヤー1人を全員に見える形で発光させる（デフォルト15秒）。",
    detail: "生死判別防止のため死亡済みも一覧に表示され、選んでも通常どおり告知されます（発光のみ発生せず）。試合全体で1日合計2回まで（設定可）。"
  },
  {
    name: "プロビデンスの眼光",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "4エメ",
    vanilla: "ヒマワリ",
    who: "全員（設定でアイと排他）",
    timing: "昼・夜",
    description: "使用者以外の全生存者を全員に見える形で発光させる（デフォルト15秒）。",
    detail: "試合全体で1日合計2回まで（設定可）。透明化中の相手も発光します。"
  },
  {
    name: "天啓の呪符",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "2エメ",
    vanilla: "名札",
    who: "全員",
    timing: "昼・夜（その夜有効）",
    description: "使用した夜に占われるたび、「天啓：あなたは占われた」と画面＆チャットに通知が届く。",
    detail: "翌朝まで有効。呪いによる占い不発時は届きません。"
  },
  {
    name: "魂のランタン",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "5エメ",
    vanilla: "魂のランタン（カスタム）",
    who: "村人陣営かつ生存残り1人以下（設定可）",
    timing: "昼・夜（10秒長押し）",
    description: "10秒間長押しすると、死亡した村人陣営からランダム1人を自分の位置に「村人」として復活させる。",
    detail: "全員に通知が入り、リザルトは元の役職＋（復活）表記。VCも昼なら解除・夜ならメインVCミュートで復帰。"
  },
  {
    name: "共犯者の目",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "5エメ",
    vanilla: "エンドクリスタル",
    who: "共犯者・狼少年・バーサーカーのみ",
    timing: "昼・夜",
    description: "ランダムな人狼を1人だけ知ることができる（未判明の人狼を優先）。",
    detail: "共有者は購入不可。使用音は本人のみ再生されます。"
  },

  // === 人狼・役職専用 ===
  {
    name: "人狼の斧",
    category: "wolf",
    categoryLabel: "人狼・役職専用",
    price: "3エメ",
    vanilla: "石の斧（封印時は木の斧）",
    who: "人狼系・自認人狼のみ",
    timing: "昼（回数制限）/ 夜（無制限）",
    description: "殴った相手を一撃で倒し1発で壊れる（スケルトンを殴った場合も壊れる）。",
    detail: "昼はデフォルト2回まで。上限に達すると木の斧に変化し夜まで封印されます。ヒット音（random.totem）は半径20m（設定可）に響きます。"
  },
  {
    name: "透明化のポーション",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "4エメ",
    vanilla: "透明化のポーション",
    who: "全員",
    timing: "昼・夜",
    description: "飲み終えると設定秒数（デフォルト30秒）の間、透明化する。",
    detail: "全役職が購入・使用可能。プロビデンス系の発光対象になった場合は透明中でも発光します。"
  },
  {
    name: "スタングレネード",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "2エメ",
    vanilla: "雪玉",
    who: "全員",
    timing: "昼・夜",
    description: "直進し、床・壁・プレイヤー・スケルトンに当たるか約8マスで炸裂。周囲約1マスの相手を盲目＆移動不可にする（デフォルト3秒）。",
    detail: "全役職が購入・使用可能。投げた本人には当たらず、元々の雪玉ダメージ・ノックバックは無効。命中時は通知が届きます。"
  },
  {
    name: "煙幕弾",
    category: "equipment",
    categoryLabel: "装備ショップ",
    price: "2エメ",
    vanilla: "灰色の染料",
    who: "全員",
    timing: "昼・夜",
    description: "投げた場所（最大10m）に5秒間濃い煙を発生させ、半径4m以内のプレイヤーの視界を遮る。",
    detail: "全役職が購入・使用可能。逃走や陽動に最適です。"
  },
  {
    name: "ジャマー",
    category: "ability",
    categoryLabel: "補助ショップ",
    price: "3エメ",
    vanilla: "リピーター",
    who: "村人陣営以外（自認人狼含む）",
    timing: "所持してキル時に自動消費",
    description: "所持した状態で他プレイヤーを殺害すると自動で1個消費し、探偵コンパスとミュージシャン溶岩チキン音源をマップ内の別地点へ偽装する。",
    detail: "検死官の血痕だけは実際の死亡地点に残ります。"
  },
  {
    name: "金田の肉棒",
    category: "wolf",
    categoryLabel: "人狼・役職専用",
    price: "10エメ（役職確認の紙経由）",
    vanilla: "メイス",
    who: "金田のみ（ショップ非掲載）",
    timing: "昼・夜",
    description: "殴った相手（ノーダメージ）を金田に変化させ、1回で破損する。",
    detail: "夜の騎士の加護が付いている相手は1回だけ金田化を防ぎます。金田になった相手は元役職の専用アイテムが回収されます。"
  }
];

window.JINROU_PATCH_NOTES = [
  {
    version: "BP v0.7.4 / RP v0.5.3",
    date: "2027-01-03",
    status: "live",
    statusLabel: "公開済み",
    title: "不在中のモード切替復帰の完全同期修正＆MCXboxBroadcast安定化",
    changes: [
      { kind: "fix", label: "修正", text: "抜けている間に建築/ゲームモードが切り替わったプレイヤーが再参加した際、ゲームモード・飛行権限（mayfly）・持ち物・スポーン位置を即座に最新モードへ同期するよう修正。" },
      { kind: "fix", label: "修正", text: "建築モード中に抜けてゲームモードへ切り替わった後で参加しても、建築アイテムを自動退避してからクリア・ロビー移動するよう保護強化。" },
      { kind: "fix", label: "安定", text: "試合外でモードとゲームモードが食い違っていた場合、2秒周期で自動補正する安全ガードを追加。" }
    ]
  },
  {
    version: "BP v0.7.3 / RP v0.5.3",
    date: "2027-01-02",
    status: "live",
    statusLabel: "公開済み",
    title: "CO白確上限・自認人狼の味方表示調整・レアモブ音/強化・プロビデンスアイ生死対策",
    changes: [
      { kind: "add", label: "設定", text: "COすることで白確しやすい村人役職（双子・パン屋・騎士・探偵・検死官・新聞記者・ボンバーマン・見習い預言者）の割り当て上限設定を追加（0=無制限）。" },
      { kind: "change", label: "調整", text: "自認人狼がいるとき、人狼設定1人時は味方非表示、2人以上時は本当の人狼からランダムに1人を引いた人数を味方として表示するよう変更（人狼側からは自認人狼を味方に表示しない）。" },
      { kind: "fix", label: "修正", text: "ウィザースケルトンと黄金スケルトンの効果音（被弾・死亡・足音等）がスケルトン音になるよう修正。" },
      { kind: "change", label: "調整", text: "ウィザースケルトンと黄金スケルトンの攻撃力・移動速度を約1.5倍へ強化。" },
      { kind: "fix", label: "修正", text: "プロビデンス・アイの選択画面で死亡済みも選べるようにし、選んでも生きているかのように告知されるよう変更（生死判別防止）。" }
    ]
  },
  {
    version: "BP v0.7.2 / RP v0.5.2",
    date: "2027-01-01",
    status: "live",
    statusLabel: "公開済み",
    title: "濃霧の夜の表示整理＆ウィザースケルトン耐久調整",
    changes: [
      { kind: "change", label: "調整", text: "ウィザースケルトンを素手4発で倒せるように耐久を変更。" },
      { kind: "change", label: "整理", text: "統合版（RenderDragon）の仕様上、発光エンティティが霧を貫通しないため、濃霧の夜の告知文・マテリアル定義・ガイド表記を整理。" }
    ]
  },
  {
    version: "BP v0.7.1 / RP v0.5.1",
    date: "2027-01-01",
    status: "live",
    statusLabel: "公開済み",
    title: "停電屋の斧修正・濃霧の夜を固定視界化・てるてる/記者/ボンバーマン調整",
    changes: [
      { kind: "fix", label: "修正", text: "停電屋が人狼の斧を購入・使用できない問題を修正。" },
      { kind: "change", label: "調整", text: "てるてる坊主の勝利条件を「3日目以降に他プレイヤーに殺害されること」に変更（1〜2日目の死亡は勝利ならず）。" },
      { kind: "change", label: "改善", text: "濃霧の夜をチカチカする Darkness から固定距離のカスタム霧（デフォルト半径20m・10〜40mで設定可）へ刷新。" },
      { kind: "change", label: "改善", text: "新聞記者の翌朝速報を全面刷新し、「殺気（対人キル）／武器・投擲使用／能力使用／ショップ種別＋消費エメ／温存エメ量」などの有益な推理情報のみ流れるよう変更。" },
      { kind: "change", label: "調整", text: "ボンバーマンの爆発範囲をデフォルト半径8m（設定で3〜15m変更可）に変更し、警告・爆発ログを全員ではなく「観戦者と周囲のプレイヤーのみ」へ限定。" }
    ]
  },
  {
    version: "BP v0.7.0 / RP v0.5.0",
    date: "2027-01-01",
    status: "live",
    statusLabel: "公開済み",
    title: "大型アップデート：新役職5種・新アイテム2種・レアモブ・特殊ナイト・プリセット・詳細スタッツ＆称号・Discordダイジェスト",
    changes: [
      { kind: "add", label: "役職", text: "新役職5種を追加（全30役職）：検死官（血痕＆自動死因鑑定）・新聞記者（夜取材＆翌朝匿名速報）・ボンバーマン（2秒後爆弾道連れ）・停電屋（3エメで15秒停電＆ショップ停止）・てるてる坊主（殺害されたら即単独勝利）。" },
      { kind: "add", label: "アイテム", text: "新アイテム2種を追加（全24アイテム）：煙幕弾（2エメ／5秒間濃い煙＆視界遮断）・ジャマー（3エメ／キル時自動消費で探偵コンパス＆溶岩チキン音源を別地点へ偽装）。" },
      { kind: "add", label: "モブ", text: "黄金スケルトン（夜中盤に1〜2体出現・壁越し発光＆全員通知・素手6発設定可・5エメ報酬）とウィザースケルトン（置換5%設定可・通常ショップアイテムランダム1個報酬）を追加。" },
      { kind: "add", label: "イベント", text: "2日目以降の夜に発生するランダム特殊ナイト（ON/OFF・確率設定可）を追加：ブラッドムーン（スケのエメ100%）・闇市セール（全品1エメ引き／最低1）・濃霧の夜（視界悪化）。" },
      { kind: "add", label: "機能", text: "/jr:game 内に「ルール＆役職プリセット切替／保存」（少人数4〜6人・標準7〜10人・オリジナル全盛りカオス＋カスタム3枠）を追加。" },
      { kind: "add", label: "戦績", text: "ロビー戦績を拡張し、部門別ランキング（勝率・弓キル・斧キル・累計エメ・生存率）と自動獲得称号を追加。" },
      { kind: "add", label: "連携", text: "Discord連携（YONE-BOT）で試合終了時に時系列ハイライト「試合ダイジェスト」を自動投稿する機能を追加（VM反映後に有効）。" }
    ]
  },
  {
    version: "BP v0.6.36 / RP v0.4.25",
    date: "2026-12-31",
    status: "live",
    statusLabel: "公開済み",
    title: "建築モードのコピペ機能に左右反転ペーストを追加",
    changes: [
      { kind: "add", label: "追加", text: "簡易WorldEditのペーストに「左右反転して貼り付け（プレイヤーの現在の向きに応じてX軸・東西／Z軸・南北を自動判定）」を追加。" },
      { kind: "add", label: "追加", text: "「詳細設定（回転 × 反転を自由に組み合わせ）」を追加。0/90/180/270度回転と反転なし・左右反転・X軸・Z軸・X+Z反転を自在に指定可能（Undo対応）。" }
    ]
  },
  {
    version: "BP v0.6.35 / RP v0.4.25",
    date: "2026-12-31",
    status: "live",
    statusLabel: "公開済み",
    title: "新マップ「洞窟（大）」「最前線（大）」＆公式サムネイル追加",
    changes: [
      { kind: "add", label: "追加", text: "バトルミニゲーム（LCE）より「洞窟（大 / 131×46×116）」と「最前線（大 / 137×55×151）」を配布マップカタログへ追加（/jr:importmap から配置可能）。" },
      { kind: "add", label: "追加", text: "両マップの公式キーアートをマップ投票サムネイル（384×216）として組み込み。" },
      { kind: "change", label: "調整", text: "チェスト・設置TNT・ディスペンサー中身・不要エンティティを完全クリーンアップし、底面石床＋外周/天井バリアを付与。" }
    ]
  },
  {
    version: "BP v0.6.34 / RP v0.4.24",
    date: "2026-12-31",
    status: "live",
    statusLabel: "公開済み",
    title: "人狼チャット・特殊役職非公開・バーサーカー＆ドロップ修正",
    changes: [
      { kind: "change", label: "調整", text: "人狼が1人設定のときは人狼チャットを利用できないよう変更。" },
      { kind: "change", label: "調整", text: "人狼同士でもお互いの特殊役職名（呪詛師・マジシャン等）を確認できないよう非公開化。" },
      { kind: "fix", label: "修正", text: "試合終了間際に外したトライデントが次回試合時に忠誠で手元へ戻る問題を修正。" },
      { kind: "fix", label: "修正", text: "試合中に落としたアイテムを次回試合で拾えてしまう問題を修正（開始・終了・廃村時に徹底掃除）。" },
      { kind: "change", label: "調整", text: "バーサーカーのトライデント保有上限を削除し、ショップでも購入可能に変更。" },
      { kind: "fix", label: "修正", text: "アドミンメニュー／Discord設定内の一部アイコンが紫黒の縞々になっていた問題を修正。" },
      { kind: "add", label: "サイト", text: "公式ガイドで透明化のポーション・スタングレネードが全役職使用可能であることを修正＆パッチノート欄を新設。" }
    ]
  },
  {
    version: "BP v0.6.33 / RP v0.4.24",
    date: "2026-12-30",
    status: "live",
    statusLabel: "公開済み",
    title: "白人女性の勝敗音修正＆探偵コンパスの針追従",
    changes: [
      { kind: "fix", label: "修正", text: "白人女性の勝利音が鳴らない原因（Opus形式）を修正し、Bedrock互換のOgg Vorbisへ変換。" },
      { kind: "add", label: "追加", text: "白人女性の専用敗北音を追加。生存勝利時は全員に勝利音、人狼陣営以外が勝利時は全員に敗北音を再生。" },
      { kind: "add", label: "追加", text: "探偵のコンパスの針自体が最新死亡地点の方向を指すように対応（試合終了・建築戻し時はロビーへ復元）。" }
    ]
  },
  {
    version: "BP v0.6.32 / RP v0.4.23",
    date: "2026-12-30",
    status: "live",
    statusLabel: "公開済み",
    title: "副管理者権限システム＆公式ガイドサイト公開",
    changes: [
      { kind: "add", label: "追加", text: "主管理者（TaNuKi0048）不在時に副管理者が /jr:mode・/jr:game・/jr:day・/jr:night・/jr:end・/jr:discord を操作できる仕組みを実装。" },
      { kind: "add", label: "追加", text: "/jr:admin →「副管理者設定」からメンバー登録／解除と「管理者がいる時も副管理者を許可」ON/OFF切替が可能に。" },
      { kind: "add", label: "追加", text: "本サイト（ルール・全25役職・全22アイテム・副管理者マニュアル）をGitHub Pagesで公開。" }
    ]
  },
  {
    version: "BP v0.6.31 / RP v0.4.23",
    date: "2026-12-30",
    status: "live",
    statusLabel: "公開済み",
    title: "Discordダミー移動音の本物音源への差し替え",
    changes: [
      { kind: "change", label: "更新", text: "ダミー移動音（jinrou.discord_join / jinrou.discord_leave）を実際のDiscord入退室音へ差し替え。" }
    ]
  },
  {
    version: "BP v0.6.30 / RP v0.4.22",
    date: "2026-12-30",
    status: "live",
    statusLabel: "公開済み",
    title: "生存判定対策・畑保護・弓自爆防止・墓場チャット・VC移動音対策",
    changes: [
      { kind: "fix", label: "修正", text: "携帯水晶・看板占いで死亡済みプレイヤーも一覧表示・占い可能にし、生存判定できてしまう問題を解消。" },
      { kind: "fix", label: "修正", text: "ゲームモード中に畑や作物が踏み荒らされた際、即座に元の耕地＋作物へ復元＆ドロップ種を消去。" },
      { kind: "fix", label: "修正", text: "自分が放った弓（落下含む）で死亡しないよう射撃者本人を完全除外。" },
      { kind: "add", label: "追加", text: "観戦者同士で生存者に絶対見えないゲーム内墓場チャット（/jr:grave・観戦メニュー）を追加。" },
      { kind: "add", label: "追加", text: "/jr:discord にVC移動方式切替（移動なしミュートのみ推奨／墓場VC＋ダミー音／従来方式）とテスト再生を追加。" }
    ]
  },
  {
    version: "BP v0.6.29 / RP v0.4.21",
    date: "2026-12-29",
    status: "live",
    statusLabel: "公開済み",
    title: "オリジナル13役職を一挙実装",
    changes: [
      { kind: "add", label: "追加", text: "ミュージシャン・金田・マジシャン・パチンカス・バーサーカー・白人女性・騎士・共有者・探偵・虚言癖・バウンティハンター・自認人狼・バイセクシャルを実装。" },
      { kind: "add", label: "追加", text: "第3陣営は1試合に最大1種のみ抽選される共通仕様を実装。" }
    ]
  }
];
