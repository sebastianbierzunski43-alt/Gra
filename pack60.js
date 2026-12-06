(function(){
if(window.__p60)return;window.__p60=1;
const KL='brawlLang1';
let LANG=localStorage.getItem(KL);
if(['pl','en','zh'].indexOf(LANG)<0)LANG='pl';
const LBL={pl:'PL',en:'EN',zh:'中文'};

const D=[
/* menu */
['GRAJ!','PLAY!','开始！'],['GRAJ','PLAY','开始'],['WYBIERZ BOHATERA','CHOOSE BRAWLER','选择英雄'],
['WERSJA OG','OG VERSION','经典版本'],['ALEJA PUCHARÓW','TROPHY ROAD','奖杯之路'],['SKINY I EMOTKI','SKINS & PINS','皮肤与表情'],
['PROFIL I KLUB','PROFILE & CLUB','资料与俱乐部'],['WYDARZENIE','EVENT','活动'],['ŚWIĘTA za','HOLIDAYS in','节日倒计时'],
['ULEPSZENIA','UPGRADES','升级'],['SKRZYNKI','BOXES','宝箱'],['MAP MAKER','MAP MAKER','地图编辑器'],
['KARNET','PASS','通行证'],['RANKING','LEADERBOARD','排行榜'],['RANGI POSTACI','BRAWLER RANKS','英雄段位'],['RANGI','RANKS','段位'],
['TRYBY GRY','GAME MODES','游戏模式'],['TRYBY','MODES','模式'],['ZNAJOMI','FRIENDS','好友'],['USTAWIENIA','SETTINGS','设置'],
['SKINY+','SKINS+','皮肤+'],['PAUZA','PAUSE','暂停'],['WZNÓW','RESUME','继续'],['MENU','MENU','菜单'],
['JESZCZE RAZ','PLAY AGAIN','再来一局'],['ZWYCIĘSTWO!','VICTORY!','胜利！'],['PORAŻKA','DEFEAT','失败'],
['REMIS W RUNDZIE','ROUND DRAW','回合平局'],['REMIS','DRAW','平局'],['WALKA!','FIGHT!','战斗！'],
['WALKA O DIAMENTY','GEM GRAB','宝石争夺'],['Obróć telefon poziomo','Rotate your phone to landscape','请横屏'],
['Instaluj','Install','安装'],['Tło','BG','背景'],['TŁO','BG','背景'],
['Tryby','Modes','模式'],['Puchary','Trophies','奖杯'],['Ulepszenia','Upgrades','升级'],['Skiny+','Skins+','皮肤+'],
['Sklep','Shop','商店'],['Skrzynki','Boxes','宝箱'],['Mapy','Maps','地图'],['Karnet','Pass','通行证'],['Święta','Holiday','节日'],
['Profil','Profile','资料'],['Znajomi','Friends','好友'],['Konto','Account','账号'],['Rangi','Ranks','段位'],
/* tryby */
['Zbiór klejnotów','Gem Grab','宝石争夺'],['ZBIÓR KLEJNOTÓW','GEM GRAB','宝石争夺'],
['Showdown Solo','Showdown Solo','单人大逃杀'],['Showdown Duo','Showdown Duo','双人大逃杀'],['Showdown Trio','Showdown Trio','三人大逃杀'],
['SHOWDOWN','SHOWDOWN','大逃杀'],['Brawl Ball','Brawl Ball','荒野足球'],['Strefa','Zone','区域争夺'],['STREFA','ZONE','区域'],
['Nokaut','Knockout','淘汰赛'],['NOKAUT','KNOCKOUT','淘汰赛'],['Arena treningowa','Training Arena','训练场'],
['Tutorial','Tutorial','新手教程'],['Kukirin Showdown','Kukirin Showdown','滑板车大逃杀'],['Skiny kukirina','Kukirin skins','滑板车皮肤'],
['Zbierz 10 klejnotów w kopalni i utrzymaj je 15 s.','Collect 10 gems from the mine and hold them for 15 s.','在矿井收集10颗宝石并坚持15秒。'],
['Każdy sam. Ostatni żywy wygrywa, gaz zawęża mapę.','Every man for himself. Last one alive wins, gas shrinks the map.','各自为战，最后存活者获胜，毒气不断缩圈。'],
['5 par. Przetrwajcie razem z partnerem.','5 pairs. Survive together with your partner.','5组双人，与队友一起存活。'],
['4 trzyosobowe drużyny, ostatnia stoi.','4 teams of three, the last one standing wins.','4支三人小队，最后的队伍获胜。'],
['Wepchnij piłkę do bramy rywala. Do 3 goli.','Score the ball in the enemy goal. First to 3 goals.','把球打进对方球门，先进3球者胜。'],
['Utrzymaj strefę na środku przez 60 s.','Hold the center zone for 60 s.','占领中央区域60秒。'],
['Bez odradzania. Wygraj 2 rundy.','No respawns. Win 2 rounds.','无复活，赢得2个回合。'],
['6 graczy','6 players','6名玩家'],['10 graczy','10 players','10名玩家'],['12 graczy','12 players','12名玩家'],
[' • tylko z botami',' • bots only',' • 仅限机器人'],['koniec za','ends in','还剩'],[' dni',' days','天'],['Tryb limitowany','Limited-time mode','限时模式'],
/* mecz */
['ŻYWI:','ALIVE:','存活:'],['Odrodzenie za','Respawn in','复活倒计时'],['Wyeliminowany','Eliminated','已淘汰'],
['WEJDŹ DO STREFY!','GET INSIDE THE ZONE!','快进入安全区！'],['DOGRYWKA!','OVERTIME!','加时赛！'],['DOGRYWKA','OVERTIME','加时赛'],
['RUNDA','ROUND','回合'],['GOL!','GOAL!','进球！'],['Niebiescy','Blue','蓝队'],['Czerwoni','Red','红队'],
['Runda dla:','Round goes to:','本回合获胜:'],['CZAS! ','TIME! ','时间到！'],
['Twoje diamenty:','Your gems:','你的宝石:'],['Eliminacje:','Kills:','击败:'],['Miejsce:','Place:','名次:'],['Rundy:','Rounds:','回合:'],
['Wynik:','Score:','比分:'],['Strefa:','Zone:','区域:'],
['Masz piłkę • ATAK = podanie lub strzał','You have the ball • ATTACK = pass or shoot','你持球 • 攻击键 = 传球或射门'],
['Złap piłkę, podawaj atakiem i wbij ją do bramy rywala','Grab the ball, pass with attack and score in the enemy goal','抓住球，用攻击键传球并射入对方球门'],
['Wepchnij piłkę do bramy rywala (do 3 goli)','Get the ball into the enemy goal (to 3 goals)','把球射入对方球门（先得3分）'],
['Utrzymaj strefę przez 60 s','Hold the zone for 60 s','占领区域60秒'],['Nokaut: wygraj 2 rundy','Knockout: win 2 rounds','淘汰赛：赢得2个回合'],
['Znajdź hulajnogę 🛴 i taranuj rywali!','Find a scooter 🛴 and ram your rivals!','找到滑板车🛴并撞击对手！'],
['BATERIA','BATTERY','电量'],['SUPER = WHEELIE','SUPER = WHEELIE','超级 = 单轮特技'],['ZEJDŹ','GET OFF','下车'],
['F: zejdź z kukirina','F: get off the scooter','F：下车'],['WHEELIE','WHEELIE','单轮特技'],
['SUPER GOTOWY [E]','SUPER READY [E]','超级技能就绪 [E]'],['SUPER GOTOWY','SUPER READY','超级技能就绪'],
['Q: gadżet','Q: gadget','Q：道具'],['X: emotki','X: pins','X：表情'],['EMOTKI','PINS','表情'],
['Nowa postać','New brawler','新英雄'],['razem','total','总计'],['monet','coins','金币'],['pkt karnetu','pass pts','通行证点数'],
/* trening */
['TRENING','TRAINING','训练'],['Pauza: manekiny, boty, zmiana postaci','Pause: dummies, bots, change brawler','暂停：假人、机器人、换英雄'],
['KROK','STEP','步骤'],['RUCH','MOVE','移动'],['CELOWANIE','AIMING','瞄准'],['KRZAKI','BUSHES','草丛'],['KLEJNOTY','GEMS','宝石'],
['Przesuń lewy kciuk po ekranie, żeby biegać. (PC: WASD)','Drag your left thumb on the screen to run. (PC: WASD)','用左手拇指滑动屏幕来移动。（电脑：WASD）'],
['Dotknij czerwony przycisk. Gra sama celuje w najbliższego wroga. (PC: lewy przycisk myszy)','Tap the red button. The game aims at the nearest enemy for you. (PC: left mouse button)','点击红色按钮，游戏会自动瞄准最近的敌人。（电脑：鼠标左键）'],
['Trafij manekina 3 razy. Możesz też przeciągnąć czerwony przycisk, żeby celować samemu.','Hit the dummy 3 times. You can also drag the red button to aim yourself.','击中假人3次。你也可以拖动红色按钮手动瞄准。'],
['Wejdź w krzak i zostań w nim chwilę. Wrogowie nie widzą Cię w krzakach.','Walk into a bush and stay for a moment. Enemies cannot see you in bushes.','走进草丛并停留片刻，敌人看不到草丛里的你。'],
['Zbierz 3 klejnoty. W trybie Zbiór klejnotów wygrywa drużyna, która zbierze 10 i utrzyma je 15 s.','Collect 3 gems. In Gem Grab the team that collects 10 and holds them for 15 s wins.','收集3颗宝石。在宝石争夺中，收集10颗并坚持15秒的队伍获胜。'],
['Super jest naładowany! Dotknij żółtej gwiazdki. (PC: E lub prawy przycisk myszy)','Your Super is charged! Tap the yellow star. (PC: E or right mouse button)','超级技能已充能！点击黄色星星。（电脑：E或鼠标右键）'],
['Tutorial ukończony!','Tutorial complete!','教程完成！'],['ODNÓW MANEKINY','RESET DUMMIES','重置假人'],['BOTY:','BOTS:','机器人:'],['ZMIEŃ POSTAĆ','CHANGE BRAWLER','更换英雄'],
/* wybór bohatera */
['ATAK:','ATTACK:','攻击:'],['SUPER:','SUPER:','超级技能:'],['ATAK','ATTACK','攻击'],
['STRZELEC','SHARPSHOOTER','神枪手'],['STRZELBA','SHOTGUNNER','霰弹手'],['CZOŁG','TANK','坦克'],['ARTYLERZYSTA','ARTILLERY','炮手'],
['WSPARCIE','SUPPORT','辅助'],['ZABÓJCA','ASSASSIN','刺客'],['TRUCICIEL','POISONER','毒师'],['KAKTUS','CACTUS','仙人掌'],
['SAPER','DEMOLITION','爆破手'],['SNAJPER','SNIPER','狙击手'],['ZAPAŚNIK','WRESTLER','摔跤手'],['ROBOT','ROBOT','机器人'],
['BUDOWNICZY','BUILDER','建造者'],['KILOF','PICKAXE','镐子'],['MŁOT','HAMMER','大锤'],['KASKADER','STUNTMAN','特技演员'],['FALA','WAVE','冲击波'],
['ZIELONA ŁĄKA','GREEN MEADOW','绿色草原'],['PUSTYNIA','DESERT','沙漠'],['LODOWA KRAINA','ICE LAND','冰雪王国'],
/* online */
['ZAŁÓŻ POKÓJ','CREATE ROOM','创建房间'],['DOŁĄCZ','JOIN','加入'],['KOD POKOJU:','ROOM CODE:','房间代码:'],['Gracze:','Players:','玩家:'],
['Z tobą:','With you:','与你同队:'],['Osobno:','Separate:','单独:'],['Przeciw:','Against:','对手:'],['Tryb:','Mode:','模式:'],
['reszta to boty','the rest are bots','其余为机器人'],['Łączenie z serwerem...','Connecting to server...','正在连接服务器...'],['Łączenie...','Connecting...','连接中...'],
['Połączono! Czekam na start hosta...','Connected! Waiting for the host to start...','已连接！等待房主开始...'],
['W DRUŻYNIE HOSTA','ON HOST TEAM','与房主同队'],['PRZECIWKO HOSTOWI','AGAINST HOST','对战房主'],['Nie wygaszaj ekranu!','Keep your screen on!','请勿熄屏！'],
['Online tylko 3 vs 3','Online is 3 vs 3 only','在线仅支持3对3'],
/* sklep i ulepszenia */
['KOD TWÓRCY','CREATOR CODE','创作者代码'],['SKINY','SKINS','皮肤'],['Klasyczny','Classic','经典'],['WYBRANY','SELECTED','已选'],['WYBIERZ','SELECT','选择'],
['Złoty','Golden','金色'],['Neon','Neon','霓虹'],['Mroczny','Dark','暗黑'],['Cukierkowy','Candy','糖果'],['Lodowy','Icy','冰霜'],
['Robot','Robot','机器人'],['Duch','Ghost','幽灵'],['Kotek','Kitty','小猫'],['Mikołaj','Santa','圣诞老人'],['Wydarzenie','Event','活动'],['MASZ','OWNED','已拥有'],
['Twoje sloty:','Your slots:','你的栏位:'],['Wybierz slot, potem kliknij emotkę, którą chcesz w nim mieć.','Pick a slot, then tap the pin you want in it.','选择一个栏位，然后点击你想放入的表情。'],
['Poziom','Level','等级'],['ULEPSZ','UPGRADE','升级'],['KUP','BUY','购买'],['GADŻET:','GADGET:','道具:'],['STAR POWER:','STAR POWER:','星之力量:'],
['Posiadany','Owned','已拥有'],['Wymaga poziomu','Requires level','需要等级'],['Niedostępny','Unavailable','不可用'],['MAKSYMALNY POZIOM','MAX LEVEL','满级'],
['obrażenia','damage','伤害'],['Postać zablokowana. Odblokuj ją w Alei Pucharów.','Brawler locked. Unlock it on Trophy Road.','英雄未解锁，请在奖杯之路解锁。'],
['Za mało monet! Masz','Not enough coins! You have','金币不足！你有'],['Ranga','Rank','段位'],['do rangi','to rank','距离段位'],
['MAKS. RANGA','MAX RANK','最高段位'],['puchary rosną dalej','trophies keep growing','奖杯继续增长'],
/* aleja, karnet, skrzynki */
['ODBIERZ WSZYSTKO','CLAIM ALL','全部领取'],['ODBIERZ','CLAIM','领取'],['ODEBRANO','CLAIMED','已领取'],['ODBLOKOWANA','UNLOCKED','已解锁'],['POSTAĆ','BRAWLER','英雄'],
['Następna nagroda za','Next reward in','下个奖励还需'],['Następna:','Next:','下一个:'],['Zdobyłeś wszystkie nagrody drogi!','You got all the road rewards!','你已获得奖杯之路的所有奖励！'],
['Wszystkie postacie odblokowane!','All brawlers unlocked!','所有英雄已解锁！'],['Mecze:','Matches:','比赛:'],['Wygrane:','Wins:','胜场:'],
['RESET POSTĘPU','RESET PROGRESS','重置进度'],['Odebrano:','Claimed:','已领取:'],['Karnet ukończony!','Pass completed!','通行证已完成！'],['Do poziomu','To level','距离等级'],
['OTWÓRZ','OPEN','打开'],['Masz:','You have:','拥有:'],['otwarta!','opened!','已打开！'],['Kupiono:','Bought:','已购买:'],
['Skrzynki dostajesz za mecze. Możesz też je kupić za monety.','You get boxes from matches. You can also buy them with coins.','比赛可获得宝箱，也可用金币购买。'],
['Nowy skin:','New skin:','新皮肤:'],['Skrzynki:','Boxes:','宝箱:'],['ZIMOWE WYDARZENIE','WINTER EVENT','冬季活动'],['PREZENT DNIA','DAILY GIFT','每日礼物'],
/* profil, znajomi, klub, ranking */
['GRACZ','PLAYER','玩家'],['KLUB','CLUB','俱乐部'],['ZAŁÓŻ','CREATE','创建'],['ODEJDŹ','LEAVE','退出'],['ODŚWIEŻ','REFRESH','刷新'],
['ROZWIĄŻ KLUB','DISBAND CLUB','解散俱乐部'],['CZAT KLUBU','CLUB CHAT','俱乐部聊天'],['WYŚLIJ','SEND','发送'],['Napisz wiadomość...','Type a message...','输入消息...'],
['KOPIUJ','COPY','复制'],['ZMIEŃ','CHANGE','修改'],['DODAJ','ADD','添加'],['ZAPROŚ','INVITE','邀请'],['DO POKOJU','TO ROOM','进入房间'],
['Twoje ID:','Your ID:','你的ID:'],['Nick:','Nick:','昵称:'],['Nie jesteś w żadnym klubie.','You are not in any club.','你不在任何俱乐部。'],
['NAZWA KLUBU','CLUB NAME','俱乐部名称'],['KOD KLUBU','CLUB CODE','俱乐部代码'],['ID ZNAJOMEGO','FRIEND ID','好友ID'],
['Brak znajomych. Wpisz ID kolegi i kliknij DODAJ.','No friends yet. Enter a friend ID and tap ADD.','还没有好友，输入好友ID并点击添加。'],
['zaprasza Cię do gry!','invites you to play!','邀请你一起玩！'],['ODRZUĆ','DECLINE','拒绝'],
['PUCHARY','TROPHIES','奖杯'],['ZABÓJSTWA','KILLS','击败'],['Ładowanie...','Loading...','加载中...'],['Graczy:','Players:','玩家数:'],
/* ustawienia */
['PRZYCISKI','BUTTONS','按钮'],['Przyciski','Buttons','按钮'],['Rozmiar','Size','大小'],['Przezroczystość','Opacity','透明度'],['Przezr.','Opac.','透明'],
['PRZESUŃ PRZYCISKI','MOVE BUTTONS','移动按钮'],['RESET UKŁADU','RESET LAYOUT','重置布局'],
['Gadżet i emotki podążają za przyciskami ataku i supera.','The gadget and pins follow the attack and super buttons.','道具和表情会跟随攻击和超级技能按钮。'],
['GRAFIKA','GRAPHICS','画质'],['NISKA','LOW','低'],['ŚREDNIA','MEDIUM','中'],['WYSOKA','HIGH','高'],['Postacie 3D','3D characters','3D角色'],
['Liczby obrażeń','Damage numbers','伤害数字'],
['Gdy gra zwalnia na starszym telefonie, wybierz NISKA albo włącz limit 30 FPS.','If the game lags on an older phone, choose LOW or enable the 30 FPS limit.','如果旧手机卡顿，请选择低画质或开启30帧限制。'],
['WYDAJNOŚĆ I EKRAN','PERFORMANCE & SCREEN','性能与屏幕'],['Licznik FPS','FPS counter','帧数显示'],['Limit 30 FPS','30 FPS limit','30帧限制'],
['Nie wygaszaj ekranu w meczu','Keep screen on during match','比赛中保持亮屏'],['DŹWIĘK','SOUND','声音'],['Muzyka','Music','音乐'],['ZMIEŃ UTWÓR','CHANGE TRACK','切换曲目'],
[': WŁ',': ON',': 开'],[': WYŁ',': OFF',': 关'],[': niedostępne',': unavailable',': 不可用'],
['WIDOK GRACZA','PLAYER VIEW','玩家视角'],['Środek','Center','居中'],['Za postacią','Behind','身后'],['Przed postacią','In front','身前'],
['Postać na dole','Character low','角色偏下'],['Postać u góry','Character high','角色偏上'],
['Postać stoi w środku ekranu.','The character stays in the center of the screen.','角色位于屏幕中央。'],
['Kamera wyprzedza postać: widzisz więcej przed sobą.','The camera leads the character: you see more ahead.','镜头领先角色：能看到更多前方。'],
['Kamera jest z przodu: widzisz więcej za sobą.','The camera is in front: you see more behind.','镜头在前方：能看到更多后方。'],
['Widzisz więcej mapy w górę.','You see more of the map upward.','能看到更多上方地图。'],['Widzisz więcej mapy w dół.','You see more of the map downward.','能看到更多下方地图。'],
['Podgląd celowania','Aim preview','瞄准预览'],['Wstrząsy kamery','Camera shake','镜头震动'],['RESET WIDOKU','RESET VIEW','重置视角'],['GOTOWE','DONE','完成'],
['Przeciągnij przyciski w wybrane miejsce','Drag the buttons to where you want them','把按钮拖到想要的位置'],['JOYSTICK','JOYSTICK','摇杆'],
['JĘZYK','LANGUAGE','语言'],
/* map maker */
['NOWA MAPA','NEW MAP','新地图'],['ZATWIERDŹ','CONFIRM','确认'],['COFNIJ','UNDO','撤销'],['PONÓW','REDO','重做'],['TRAWA','GRASS','草地'],['ŚCIANA','WALL','墙'],
['KRZAK','BUSH','草丛'],['WODA','WATER','水'],['SKRZYNIA','CRATE','木箱'],['BECZKA','BARREL','木桶'],['KAMIEŃ','ROCK','石头'],['LAWA','LAVA','岩浆'],
['DRZEWO','TREE','树'],['ŚCIEŻKA','PATH','小路'],['KWIATY','FLOWERS','花'],['LÓD','ICE','冰'],['PĘDZEL','BRUSH','画笔'],['SYMETRIA','SYMMETRY','对称'],
['MOTYW','THEME','主题'],['LOSUJ','RANDOM','随机'],['WYCZYŚĆ','CLEAR','清空'],['WRÓĆ','BACK','返回'],['TRYB:','MODE:','模式:']
];

const LIST={en:[],zh:[]};
['en','zh'].forEach((l,i)=>{
 LIST[l]=D.filter(x=>x[i+1]&&x[i+1]!==x[0]).map(x=>[x[0],x[i+1]]).sort((a,b)=>b[0].length-a[0].length);
});
const cache={en:new Map(),zh:new Map()};
function tr(s){
 if(LANG==='pl'||typeof s!=='string'||s.length<2)return s;
 if(!/[A-Za-z\u00C0-\u017F]/.test(s))return s;
 const c=cache[LANG];let r=c.get(s);
 if(r!==undefined)return r;
 r=s;
 for(const e of LIST[LANG])if(r.indexOf(e[0])>=0)r=r.split(e[0]).join(e[1]);
 if(c.size>3000)c.clear();
 c.set(s,r);return r;
}

/* ---------- DOM ---------- */
const NT=Object.getOwnPropertyDescriptor(Node.prototype,'textContent');
const REC=new WeakMap();
const skip=n=>{const p=n.parentNode;return !p||p.nodeName==='SCRIPT'||p.nodeName==='STYLE'||p.nodeName==='TEXTAREA';};
function doText(n){
 if(skip(n))return;
 const v=n.nodeValue;let rec=REC.get(n);
 if(!rec||v!==rec.t){rec={o:v,t:v};REC.set(n,rec);}
 const t=tr(rec.o);
 if(t!==v)n.nodeValue=t;
 rec.t=t;
}
function doAttr(el,a){
 const v=el.getAttribute(a);if(v===null)return;
 const k='__o_'+a;
 if(el[k]===undefined||el['__t_'+a]!==v){el[k]=v;}
 const t=tr(el[k]);
 if(t!==v)el.setAttribute(a,t);
 el['__t_'+a]=t;
}
function walk(root){
 if(!root)return;
 if(root.nodeType===3){doText(root);return;}
 if(root.nodeType!==1)return;
 const w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT);let n;
 while((n=w.nextNode()))doText(n);
 const els=[root].concat([...root.querySelectorAll('[placeholder],[title]')]);
 for(const e of els){if(e.hasAttribute&&e.hasAttribute('placeholder'))doAttr(e,'placeholder');if(e.hasAttribute&&e.hasAttribute('title'))doAttr(e,'title');}
}
/* gra nadal widzi oryginalne polskie teksty */
Object.defineProperty(Node.prototype,'textContent',{
 configurable:true,enumerable:NT.enumerable,
 get(){
  if(LANG==='pl')return NT.get.call(this);
  if(this.nodeType===3){const r=REC.get(this);return r&&this.nodeValue===r.t?r.o:this.nodeValue;}
  if(this.nodeType!==1)return NT.get.call(this);
  let s='';const w=document.createTreeWalker(this,NodeFilter.SHOW_TEXT);let n;
  while((n=w.nextNode())){const r=REC.get(n);s+=(r&&n.nodeValue===r.t)?r.o:n.nodeValue;}
  return s;
 },
 set(v){NT.set.call(this,v);}
});
new MutationObserver(ms=>{
 for(const m of ms){
  if(m.type==='characterData')doText(m.target);
  else m.addedNodes.forEach(walk);
 }
}).observe(document.body,{childList:true,subtree:true,characterData:true});

/* ---------- canvas i okna ---------- */
const P=CanvasRenderingContext2D.prototype,fT=P.fillText,sT=P.strokeText,mT=P.measureText;
P.fillText=function(t,x,y,w){return fT.call(this,typeof t==='string'?tr(t):t,x,y,w);};
P.strokeText=function(t,x,y,w){return sT.call(this,typeof t==='string'?tr(t):t,x,y,w);};
P.measureText=function(t){return mT.call(this,typeof t==='string'?tr(t):t);};
const _al=window.alert,_cf=window.confirm,_pr=window.prompt;
window.alert=m=>_al.call(window,tr(String(m)));
window.confirm=m=>_cf.call(window,tr(String(m)));
window.prompt=(m,d)=>_pr.call(window,tr(String(m)),d);

/* ---------- zmiana języka ---------- */
function apply(l){
 LANG=l;try{localStorage.setItem(KL,l);}catch(e){}
 document.documentElement.lang=l;
 cache.en.clear();cache.zh.clear();
 walk(document.body);
 try{buildSelect();}catch(e){}
 const b=document.getElementById('langbtn');if(b)b.textContent='🌐 '+LBL[l];
}
const el=(t,css,txt,par)=>{const x=document.createElement(t);if(css)x.style.cssText=css;if(txt)x.textContent=txt;if(par)par.appendChild(x);return x;};
const NAMES=[['pl','Polski'],['en','English'],['zh','中文']];

const ov=el('div','position:fixed;inset:0;z-index:300;background:rgba(10,5,30,.9);display:none;flex-direction:column;align-items:center;justify-content:center;gap:12px;font-family:"Arial Black",Impact,sans-serif;color:#fff','',document.body);
function openPicker(){
 ov.innerHTML='';ov.style.display='flex';
 el('div','font-size:24px;color:#ffd93b','🌐 LANGUAGE / JĘZYK / 语言',ov);
 NAMES.forEach(n=>{
  const b=el('button','font-size:22px;min-width:200px','',ov);b.className='btn '+(LANG===n[0]?'green':'blue');b.textContent=n[1];
  b.onclick=()=>{apply(n[0]);ov.style.display='none';};
 });
 const x=el('button','font-size:16px','✕',ov);x.className='btn red small';x.onclick=()=>{ov.style.display='none';};
}
const gb=el('div','position:fixed;top:6px;right:146px;z-index:60;font:900 12px "Arial Black",Impact,sans-serif;min-width:38px;height:38px;padding:0 8px;border-radius:19px;background:rgba(0,0,0,.45);display:none;align-items:center;justify-content:center;cursor:pointer;color:#fff','',document.body);
gb.id='langbtn';gb.textContent='🌐 '+LBL[LANG];
gb.addEventListener('pointerdown',e=>e.stopPropagation());
gb.onclick=e=>{e.stopPropagation();openPicker();};
const menu=document.getElementById('menu');
setInterval(()=>{gb.style.display=menu&&menu.classList.contains('on')?'flex':'none';},300);

/* karta w ustawieniach */
const stb=document.getElementById('stb');
function langCard(){
 if(!stb||stb.querySelector('#langcard'))return;
 const c=el('div','flex:1 1 300px;min-width:260px;background:rgba(0,0,0,.38);border:3px solid #14102b;border-radius:12px;padding:10px;display:flex;flex-direction:column;gap:8px','',stb);
 c.id='langcard';
 el('div','font:900 min(4.4vh,17px) "Arial Black",Impact,sans-serif;color:#ffd93b','🌐 JĘZYK / LANGUAGE / 语言',c);
 const row=el('div','display:flex;gap:6px;flex-wrap:wrap',null,c);
 NAMES.forEach(n=>{
  const b=el('button','font-size:min(3.8vh,14px);padding:.25em .6em;border-bottom-width:5px',n[1],row);
  b.className='btn small '+(LANG===n[0]?'green':'blue');
  b.onclick=()=>{apply(n[0]);setTimeout(()=>{const o=stb.querySelector('#langcard');if(o)o.remove();langCard();},60);};
 });
}
if(stb){new MutationObserver(langCard).observe(stb,{childList:true});langCard();}

document.documentElement.lang=LANG;
if(LANG!=='pl')walk(document.body);
})();
