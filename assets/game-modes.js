(function(){
"use strict";
const CASES=[
  {
    "kind": "detective",
    "title": {
      "ru": "Турнир под угрозой",
      "en": "Tournament at risk"
    },
    "context": {
      "ru": "Оператор требует новую бонусную механику перед турниром. Её объём не оценён, а клиент говорит: «Без этого мы не запускаемся». Выберите два вопроса для выяснения интереса.",
      "en": "An operator demands a new bonus mechanic before a tournament. Scope is unestimated; the client says: “We cannot launch without it.” Choose two questions to explore the interest."
    },
    "options": [
      {
        "text": {
          "ru": "Какое решение вам нужно принять до анонса?",
          "en": "Which decision do you need to make before the announcement?"
        },
        "good": true,
        "feedback": {
          "ru": "Нужно решить, можно ли проводить турнир с текущими возможностями.",
          "en": "They need to decide whether the tournament can go ahead with existing functionality."
        }
      },
      {
        "text": {
          "ru": "Что игроки должны понимать о бонусе?",
          "en": "What do players need to understand about the bonus?"
        },
        "good": true,
        "feedback": {
          "ru": "Проблема связана с понятностью условий для игроков.",
          "en": "The concern is about clarity of the offer to players."
        }
      },
      {
        "text": {
          "ru": "Почему вы поздно сообщили об этом?",
          "en": "Why did you raise this so late?"
        },
        "good": false,
        "feedback": {
          "ru": "Обвинение не раскрывает критерии запуска.",
          "en": "Blame does not reveal launch criteria."
        }
      },
      {
        "text": {
          "ru": "Подтвердите, что доплатите за функцию?",
          "en": "Can you confirm payment for the feature?"
        },
        "good": false,
        "feedback": {
          "ru": "Коммерческое обсуждение преждевременно и требует BD.",
          "en": "Commercial discussion is premature and belongs to BD."
        }
      }
    ],
    "reveal": {
      "ru": "Возможный интерес: провести турнир без путаницы в бонусных правилах. Сначала согласуйте критерии запуска, затем запросите оценку вариантов у владельцев.",
      "en": "Likely interest: launch without confusing bonus rules. Agree on criteria before asking owners to assess options."
    }
  },
  {
    "kind": "detective",
    "title": {
      "ru": "Где обещанная дата?",
      "en": "Where is the promised date?"
    },
    "context": {
      "ru": "Клиент требует точную дату исправления re-entry. Проверенной оценки пока нет. Заказчик говорит: «Решение мне нужно сегодня». Выберите два полезных вопроса.",
      "en": "A client demands an exact fix date for re-entry, but there is no verified estimate. The client says: “I need a decision today.” Select two useful questions."
    },
    "options": [
      {
        "text": {
          "ru": "К какому решению привязан ваш дедлайн?",
          "en": "What decision depends on your deadline?"
        },
        "good": true,
        "feedback": {
          "ru": "Руководство принимает решение по анонсу и рекламе.",
          "en": "Leadership must decide on announcements and marketing."
        }
      },
      {
        "text": {
          "ru": "Когда крайний срок для go/no-go по турниру?",
          "en": "When is the tournament go/no-go deadline?"
        },
        "good": true,
        "feedback": {
          "ru": "Клиенту может быть нужнее статус для решения, чем фиксация прямо сегодня.",
          "en": "A verified status for decision-making may matter more than a fix today."
        }
      },
      {
        "text": {
          "ru": "Может, назовём пятницу?",
          "en": "Should we say Friday?"
        },
        "good": false,
        "feedback": {
          "ru": "Срок не подтверждён технической командой.",
          "en": "Engineering has not confirmed any date."
        }
      },
      {
        "text": {
          "ru": "Почему вы так нервничаете?",
          "en": "Why are you so nervous?"
        },
        "good": false,
        "feedback": {
          "ru": "Оценка эмоций не проясняет интересы.",
          "en": "Judging emotion does not clarify interests."
        }
      }
    ],
    "reveal": {
      "ru": "Возможный интерес: принять решение по турниру до маркетингового дедлайна. Договоритесь о достоверном статусе и контрольной точке.",
      "en": "Likely interest: decide on the tournament before the marketing deadline. Agree on a verified status and checkpoint."
    }
  },
  {
    "kind": "detective",
    "title": {
      "ru": "Не нужен QBR",
      "en": "QBR not wanted"
    },
    "context": {
      "ru": "Новый Head of Product отменил QBR: «Мне не нужна презентация, пришлите тикеты». Выберите два вопроса, которые помогают выяснить, какой формат ему полезен.",
      "en": "A new Head of Product cancels QBR: “I don't need a presentation, just send tickets.” Choose two questions to explore what would be useful."
    },
    "options": [
      {
        "text": {
          "ru": "Какие решения должны поддерживать наши встречи?",
          "en": "Which decisions should our meetings support?"
        },
        "good": true,
        "feedback": {
          "ru": "Интерес - решения по приоритетам, а не список выполненных задач.",
          "en": "The interest is priority decisions, not a list of completed tasks."
        }
      },
      {
        "text": {
          "ru": "Кого стоит подключать к обсуждению рисков?",
          "en": "Who should be involved in risk discussions?"
        },
        "good": true,
        "feedback": {
          "ru": "Определяются роли и участники принятия решений.",
          "en": "Clarifies stakeholders and decision ownership."
        }
      },
      {
        "text": {
          "ru": "Почему вам не нравится QBR?",
          "en": "Why don't you like QBRs?"
        },
        "good": false,
        "feedback": {
          "ru": "Вопрос может звучать как защита привычного ритуала.",
          "en": "Can sound like defending the existing ritual."
        }
      },
      {
        "text": {
          "ru": "Давайте вообще отменим все встречи?",
          "en": "Shall we cancel all meetings?"
        },
        "good": false,
        "feedback": {
          "ru": "Не выясняет нужный формат взаимодействия.",
          "en": "Does not clarify the desired collaboration model."
        }
      }
    ],
    "reveal": {
      "ru": "Возможный интерес: короткое обсуждение рисков и решений вместо формального отчёта. Договоритесь о цели и повестке.",
      "en": "Likely interest: brief discussion of decisions and risks instead of ceremonial reporting. Agree on agenda and outcome."
    }
  },
  {
    "kind": "chat",
    "title": {
      "ru": "Колкость в чате",
      "en": "A jab in chat"
    },
    "context": {
      "ru": "Вы - CS. Напишите короткий ответ заказчику в Teams, без несуществующих дат и без ответного сарказма.",
      "en": "You are CS. Write a short Teams reply without inventing dates or mirroring sarcasm."
    },
    "incoming": {
      "ru": "«О, наконец-то ответили. Я думал, вы забыли, что у нас завтра турнир».",
      "en": "“Oh, you finally replied. I thought you'd forgotten our tournament is tomorrow.”"
    },
    "facts": {
      "ru": "Подтверждённой даты исправления пока нет. Техническая оценка запрошена.",
      "en": "There is no confirmed fix date. Engineering assessment has been requested."
    },
    "rubric": [
      {
        "ru": "Признал ожидание и бизнес-риски",
        "en": "Acknowledged the wait and business risk"
      },
      {
        "ru": "Ответил по сути, не на тон",
        "en": "Responded to substance, not tone"
      },
      {
        "ru": "Не обещал неутверждённую дату",
        "en": "Avoided unapproved deadline"
      }
    ],
    "sample": {
      "ru": "«Извините за задержку с ответом. Понимаю риск для завтрашнего турнира. Подтверждённой даты исправления пока нет. Уточню статус оценки и вернусь с проверенным обновлением».",
      "en": "“Sorry for the delayed response. I understand the risk to tomorrow's tournament. There is no confirmed fix date yet. I'll check the assessment status and come back with a verified update.”"
    }
  },
  {
    "kind": "chat",
    "title": {
      "ru": "Коммерческий ультиматум",
      "en": "Commercial ultimatum"
    },
    "context": {
      "ru": "Напишите ответ заказчику, не обещая скидок и бесплатных доработок за BD.",
      "en": "Write a reply without offering discounts or free development on BD's behalf."
    },
    "incoming": {
      "ru": "«Либо делаете эту настройку бесплатно, либо будем искать другую платформу».",
      "en": "“Either you provide this configuration free of charge, or we'll look for another platform.”"
    },
    "facts": {
      "ru": "Объём работ пока не оценён. Коммерческие решения принимает BD.",
      "en": "The effort is not estimated. Commercial decisions belong to BD."
    },
    "rubric": [
      {
        "ru": "Признал важность запроса",
        "en": "Acknowledged the importance of the request"
      },
      {
        "ru": "Уточнил результат и объём",
        "en": "Clarified outcome and scope"
      },
      {
        "ru": "Передал коммерческую часть владельцу",
        "en": "Routed commercial terms to the owner"
      }
    ],
    "sample": {
      "ru": "«Понимаю, что вопрос важен для решения о партнёрстве. Давайте уточним ожидаемый результат и объём изменений, чтобы оценить варианты. Коммерческие условия обсудим с ответственным коллегой из BD».",
      "en": "“I understand this affects your partnership decision. Let's clarify the expected outcome and scope so we can assess options. We'll involve the BD owner for commercial terms.”"
    }
  },
  {
    "kind": "chat",
    "title": {
      "ru": "Критика QA",
      "en": "QA criticised"
    },
    "context": {
      "ru": "Ответьте на критическое сообщение о бонусном тексте; статус проверки пока неизвестен.",
      "en": "Respond to criticism of bonus wording; the review status is still unknown."
    },
    "incoming": {
      "ru": "«QA вообще читает, что выкладывает? Бонусный текст может вводить игроков в заблуждение!»",
      "en": "“Does QA even read what they release? The bonus wording could mislead players!”"
    },
    "facts": {
      "ru": "Вопрос о формулировке требует оценки QA и профильных специалистов. Вывод о compliance не сделан.",
      "en": "The wording needs review by QA and relevant specialists. Compliance has not concluded."
    },
    "rubric": [
      {
        "ru": "Не перешёл на личности",
        "en": "Avoided personal attacks"
      },
      {
        "ru": "Не объявил отсутствие риска доказанным",
        "en": "Did not assume there is no risk"
      },
      {
        "ru": "Согласовал проверку и владельца",
        "en": "Agreed on an assessment and owner"
      }
    ],
    "sample": {
      "ru": "«Спасибо, что обратили внимание на формулировку. Согласен, влияние на игроков важно проверить. Передам вопрос QA и профильным специалистам, чтобы уточнить риск и дальнейшие действия».",
      "en": "“Thank you for flagging the wording. We need to assess its potential player impact. I'll refer it to QA and the relevant specialists to clarify the risk and next steps.”"
    }
  }
];
// Extend both modes without modifying the six existing scenarios.
const extras=Array.isArray(window.ExtraPracticeCases)?window.ExtraPracticeCases:[];
for(const item of extras){
 if(item&&["detective","chat"].includes(item.kind)) CASES.push(item);
}
const december=(window.DecemberPracticeCases&&window.DecemberPracticeCases.detective)||[];
for(const item of december){
 if(item&&item.kind==="detective")CASES.push(item);
}
const root=document.getElementById("gameModesLab");if(!root)return;
const L=()=>document.body.dataset.lang==="en"?"en":"ru";
const bi=(ru,en)=>{const f=document.createDocumentFragment();for(const [c,v] of [["ru",ru],["en",en]]){const el=document.createElement("span");el.className=c+"-only";el.textContent=v;f.append(el);}return f;};
const text=(el,obj)=>el.replaceChildren(bi(obj.ru,obj.en));
const detective=CASES.filter(x=>x.kind==="detective"),chat=CASES.filter(x=>x.kind==="chat");
const pools={detective:{used:new Set(),current:null,chosen:new Set(),revealed:false,optionOrder:null},chat:{used:new Set(),current:null,revealed:false,reply:""}};
// Fisher-Yates: a fresh randomized sequence for each new case, stable on re-renders.
function shuffleOptions(length){
 const order=Array.from({length},(_,i)=>i);
 for(let i=order.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1));
  [order[i],order[j]]=[order[j],order[i]];
 }
 return order;
}
let mode="detective";
const stages=[
 {minutes:3,label:{ru:"Подготовка и распределение ролей",en:"Preparation and role allocation"}},
 {minutes:5,label:{ru:"Раунд 1 - первая ситуация",en:"Round 1 - first case"},round:1},
 {minutes:5,label:{ru:"Раунд 2 - новая ситуация",en:"Round 2 - new case"},round:2},
 {minutes:5,label:{ru:"Раунд 3 - закрепление",en:"Round 3 - practice"},round:3},
 {minutes:3,label:{ru:"Разбор внутри комнаты",en:"In-room debrief"}},
 {minutes:2,label:{ru:"Общий разбор после возвращения",en:"Main-call debrief"}}
];
const session={detective:{active:false,stage:0,round:0},chat:{active:false,stage:0,round:0}};
const totalRounds=3; // 3+5+5+5+3+2 = 23 minutes.
const instructions={
 detective:{
  ru:"Наблюдатель показывает ситуацию. CS выбирает два вопроса и объясняет, какой интерес проверяет. Заказчик отвечает в роли клиента, опираясь только на вводную. После каждого раунда обсудите, как изменилось понимание запроса.",
  en:"The observer presents the case. CS picks two questions and explains which interest they test. The client responds in role using the scenario brief. After each round, discuss how your understanding of the request changed."
 },
 chat:{
  ru:"Наблюдатель показывает сообщение. CS пишет собственный ответ, заказчик отмечает, что убедило или насторожило. Затем откройте критерии, сравните формулировки и переходите к следующей ситуации.",
  en:"The observer shares the message. CS writes a reply; the client notes what built or weakened confidence. Reveal the checklist, compare the wording, then move to the next case."
 }
};
const banks={
 detective:{
  room:[
   ["Какие два вопроса вы задали и какой конкретный интерес проверяли?","Which two questions did you ask and which specific interest were you testing?"],
   ["Как ответ заказчика изменил первоначальную гипотезу? Какие факты ещё не подтверждены?","How did the client's answer change your original hypothesis? Which facts are still unverified?"],
   ["Что уточнили бы в следующем раунде, прежде чем предлагать решение?","What would you clarify in the next round before suggesting a solution?"]
  ],
  group:[
   ["Какой конкретный вопрос помог раскрыть интерес клиента? Почему именно он?","Which exact question revealed the client's interest, and why?"],
   ["Какой вывод вы пересмотрели после ответа заказчика?","Which assumption did you revise after the client's response?"],
   ["Как примените этот способ уточнения в реальном CS-разговоре?","How would you use this approach in a real CS conversation?"]
  ]
 },
 chat:{
  room:[
   ["Какие слова в вашем ответе признали запрос без оправданий или ответной колкости?","Which words acknowledged the client's issue without excuses or a sarcastic reply?"],
   ["Что в ответе было подтверждённым фактом, а что осталось под вопросом?","What in your reply was verified, and what still needed checking?"],
   ["Какой конкретный следующий шаг вы обозначили и как на него отреагировал заказчик?","Which specific next step did you offer and how did the client respond?"]
  ],
  group:[
   ["Какую формулировку вы использовали в ответе и как она повлияла на тон разговора?","What wording did you use and how did it affect the tone?"],
   ["Какое неподтверждённое обещание удалось избежать или исправить?","Which unverified promise did you avoid or revise?"],
   ["Что вы измените в следующем сообщении похожему клиенту?","What would you change in your next reply to a similar client?"]
  ]
 }
};
root.innerHTML=[
'<div class="pm-switches"><button type="button" class="pm-category selected" data-mode="detective">🔎 <span class="ru-only">Детектив интересов</span><span class="en-only">Interest Detective</span></button><button type="button" class="pm-category" data-mode="chat">💬 <span class="ru-only">Чат-дуэль</span><span class="en-only">Chat Duel</span></button><button type="button" class="pm-category" data-mode="quest">🧭 <span class="ru-only">Переговорный квест</span><span class="en-only">Negotiation Quest</span></button></div>',
'<p class="pm-hint" id="gameModesGeneralHint"><span class="ru-only">Для практики в breakout-комнате. Обсудите ответы втроём, после возвращения поделитесь приёмами, которые сработали.</span><span class="en-only">For breakout-room practice. Discuss as a trio, then share successful techniques on the main call.</span></p>',
'<section class="pm-session" id="gameModesSession" aria-label="23-minute session guide">',
  '<h3><span class="ru-only">Сессия на 23 минуты</span><span class="en-only">23-minute session</span></h3>',
  '<p class="pm-session-plan"><span class="ru-only">3 минуты - роли и подготовка · 3 раунда по 5 минут · 3 минуты - разбор в комнате · 2 минуты - выводы на общем звонке.</span><span class="en-only">3 minutes - roles and preparation · 3 rounds of 5 minutes · 3 minutes - in-room debrief · 2 minutes - main-call takeaways.</span></p>',
  '<p id="gameInstructions" class="pm-hint"></p>',
  '<div class="pm-actions"><button type="button" class="pm-btn pm-primary" id="gameSessionStart">▶ <span class="ru-only">Начать сессию из 3 раундов</span><span class="en-only">Start 3-round session</span></button>',
    '<button type="button" class="pm-btn" id="gameSessionStop" hidden><span class="ru-only">Завершить сессию</span><span class="en-only">End session</span></button>',
    '<button type="button" class="pm-btn pm-primary" id="gameSessionStep" hidden><span class="ru-only">Следующий этап</span><span class="en-only">Next stage</span></button>',
    '<span id="gameSessionProgress" class="pm-counter" role="status" aria-live="polite"></span></div>',
  '<p id="gameStageNote" class="pm-session-stage" hidden aria-live="polite"></p>',
  '<p class="pm-section-note"><span class="ru-only">При переходе на этап выставляется нужная длительность в таймере шапки. Нажмите «Старт» в шапке вручную. Если предыдущий таймер ещё идёт, сначала остановите его. Для свободной практики сессию запускать не нужно.</span><span class="en-only">Each stage presets the header timer. Press Start in the header manually. If the previous timer is running, pause or reset it first. You can also practice without a session.</span></p>',
'</section>',
'<div class="pm-actions" id="gameModesActions"><button type="button" class="pm-btn pm-primary" id="gameNext">🎲 <span class="ru-only">Новая ситуация</span><span class="en-only">New situation</span></button><button type="button" class="pm-btn" id="gameReset">↺ <span class="ru-only">Сбросить</span><span class="en-only">Reset</span></button><span class="pm-counter" id="gameCount"></span></div>',
'<article class="pm-current" id="gameCard" hidden><div class="pm-eyebrow" id="gameType"></div><h3 id="gameTitle"></h3><p class="pm-context" id="gameContext"></p><div id="gameArea"></div></article>',
'<div id="gameRoomDebrief" class="pm-session pm-room-questions" hidden><h3><span class="ru-only">Разбор внутри breakout-комнаты</span><span class="en-only">In-room debrief</span></h3><div id="gameRoomQuestions"></div></div>'
].join("");
const next=document.getElementById("gameNext"),reset=document.getElementById("gameReset"),card=document.getElementById("gameCard"),area=document.getElementById("gameArea");
const startSession=document.getElementById("gameSessionStart");
const stopSession=document.getElementById("gameSessionStop");
const nextStage=document.getElementById("gameSessionStep");
const stageNote=document.getElementById("gameStageNote");
const progress=document.getElementById("gameSessionProgress");
const roomDebrief=document.getElementById("gameRoomDebrief");
const roomQuestions=document.getElementById("gameRoomQuestions");
const groupDebrief=document.querySelector("#games .debrief-list");
const otherDebrief=groupDebrief?groupDebrief.closest(".block"):null;
const generalHint=document.getElementById("gameModesGeneralHint");
const sessionBox=document.getElementById("gameModesSession");
const actions=document.getElementById("gameModesActions");
function el(tag,className){const x=document.createElement(tag);if(className)x.className=className;return x;}
function add(tag,cls,obj,parent){const x=el(tag,cls);if(obj)text(x,obj);parent.append(x);return x;}
function renderDetective(c,state){
 add("p","pm-eyebrow",{ru:"Выберите два вопроса, которые проясняют интерес",en:"Pick two questions that clarify the interest"},area);
 // Store original option indices in state so selection and feedback refer to the right options.
 const order=state.optionOrder||Array.from(c.options.keys());
 for(const i of order){
  const o=c.options[i],b=el("button","pm-option");b.type="button";b.setAttribute("aria-pressed",String(state.chosen.has(i)));
  b.append(bi(o.text.ru,o.text.en));
  if(state.chosen.has(i))b.classList.add("selected");
  if(state.revealed){
   b.classList.toggle("pm-correct-option",o.good);
   b.classList.toggle("pm-wrong-option",!o.good&&state.chosen.has(i));
  }
  b.disabled=state.revealed||(!state.chosen.has(i)&&state.chosen.size>=2);
  b.addEventListener("click",()=>{if(state.chosen.has(i))state.chosen.delete(i);else if(state.chosen.size<2)state.chosen.add(i);render();});
  area.append(b);
 }
 const btn=el("button","pm-btn pm-primary");btn.type="button";btn.disabled=state.chosen.size!==2||state.revealed;btn.append(bi("Обсудить выбор","Review choices"));
 btn.addEventListener("click",()=>{state.revealed=true;render();});area.append(btn);
 if(state.revealed){
  const correctSelected=[...state.chosen].filter(i=>c.options[i].good).length;
  const tips=el("div","pm-reference");
  add("h4","",{
    ru:correctSelected===2?"✓ Оба вопроса подходят":"Выбрано подходящих вопросов: "+correctSelected+" из 2",
    en:correctSelected===2?"✓ Both questions work":"Suitable questions selected: "+correctSelected+" of 2"
  },tips);
  // Explain in exactly the same stable order as the visible choices.
  for(const i of order){
   const q=c.options[i],selected=state.chosen.has(i);
   const header=q.good
     ? (selected?{ru:"✓ Выбрали верно",en:"✓ Correct choice"}:{ru:"✓ Подходящий вопрос (не выбран)",en:"✓ Good question (not selected)"})
     : (selected?{ru:"✕ Выбран неверно",en:"✕ Incorrect selection"}:{ru:"Не подходит",en:"Not suitable"});
   const item=el("div","pm-option-feedback");
   add("h5","pm-feedback-heading",header,item);
   add("p","pm-feedback-question",q.text,item);
   add("p","pm-feedback",q.feedback,item);
   tips.append(item);
  }
  add("p","pm-result",c.reveal,tips);area.append(tips);
 }
}
function renderChat(c,state){
 add("p","pm-message",c.incoming,area);
 add("p","pm-context",c.facts,area);
 const label=add("label","pm-eyebrow",{ru:"Напишите ответ CS (не отправляется на сервер)",en:"Write a CS reply (saved only in this page)"},area);
 label.htmlFor="gameReply";const input=el("textarea","pm-textarea");input.id="gameReply";input.rows=4;input.value=state.reply;
 input.disabled=state.revealed;input.addEventListener("input",()=>{state.reply=input.value;});area.append(input);
 const btn=el("button","pm-btn pm-primary");btn.type="button";btn.disabled=state.revealed;btn.append(bi("Открыть критерии для разбора","Reveal debrief checklist"));
 btn.addEventListener("click",()=>{state.reply=input.value;state.revealed=true;render();});area.append(btn);
 if(state.revealed){
  const block=el("div","pm-reference");add("h4","",{ru:"Проверьте ответ вместе с наблюдателем",en:"Review with the observer"},block);
  for(const q of c.rubric){const row=el("label","pm-check");const ch=el("input");ch.type="checkbox";row.append(ch);row.append(bi(q.ru,q.en));block.append(row);}
  add("h4","",{ru:"Один из допустимых вариантов (не эталон)",en:"One possible reply (not the only right one)"},block);
  add("p","",c.sample,block);area.append(block);
 }
}
function renderQuestions(container,items,cls){
 if(!container)return;
 container.replaceChildren();
 items.forEach((question,i)=>{
  const div=el("div",cls);
  const number=el("span",cls==="dq"?"dq-n":"pm-ordinal");
  number.textContent=String(i+1);
  div.append(number,bi(question[0],question[1]));
  container.append(div);
 });
}
function presetStageTimer(stage){
 const sel=document.getElementById("htMinutesSelect");
 if(!sel||typeof window.setTimerMinutes!=="function")return;
 // Never alter the user's running header timer: stage navigation is manual.
 if(typeof timerRunning!=="undefined"&&timerRunning){
   stageNote.replaceChildren(bi("Таймер ещё идёт: остановите его вручную перед новым этапом.","Timer is still running: pause it before starting the next stage."));
   return;
 }
 sel.value=String(stage.minutes);
 window.setTimerMinutes(sel);
}
function renderSession(){
 const status=session[mode];
 text(document.getElementById("gameInstructions"),instructions[mode]);
 startSession.hidden=status.active;
 stopSession.hidden=!status.active;
 nextStage.hidden=!status.active || status.stage>=stages.length-1;
 progress.replaceChildren(status.active
  ? bi("Раунд "+status.round+" из "+totalRounds, "Round "+status.round+" of "+totalRounds)
  : bi("Свободный режим или сессия на 23 минуты","Free practice or a 23-minute session"));
 if(status.active){
   const stage=stages[status.stage];
   stageNote.hidden=false;
   stageNote.replaceChildren(bi(
     "Этап "+(status.stage+1)+"/6 · "+stage.minutes+" мин: "+stage.label.ru,
     "Stage "+(status.stage+1)+"/6 · "+stage.minutes+" min: "+stage.label.en
   ));
 } else stageNote.hidden=true;
 if(groupDebrief)renderQuestions(groupDebrief,banks[mode].group,"dq");
 roomDebrief.hidden=!pools[mode].current || (status.active && (status.stage===0||status.stage===5));
 renderQuestions(roomQuestions,banks[mode].room,"pm-room-question");
}

function drawCase(){
 const state=pools[mode],deck=mode==="detective"?detective:chat;
 if(session[mode].active && (session[mode].stage===0 || session[mode].stage>=4 || session[mode].round>=totalRounds))return;
 const possibilities=deck.filter((_,i)=>!state.used.has(i));if(!possibilities.length)return;
 const c=possibilities[Math.floor(Math.random()*possibilities.length)];
 state.used.add(deck.indexOf(c));state.current=c;state.revealed=false;state.chosen=new Set();
 state.optionOrder=mode==="detective"?shuffleOptions(c.options.length):null;state.reply="";
 if(session[mode].active)session[mode].round=stages[session[mode].stage].round;
 render();
}
function render(){
 const isQuest=mode==="quest";
 document.querySelectorAll("#gameModesLab [data-mode]").forEach(b=>{const on=b.dataset.mode===mode;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",String(on));});
 for(const section of [generalHint,sessionBox,actions,otherDebrief])if(section)section.hidden=isQuest;
 card.hidden=isQuest;
 roomDebrief.hidden=isQuest;
 if(window.NegotiationQuest)window.NegotiationQuest.setActive(isQuest);
 if(isQuest)return;
 const state=pools[mode],deck=mode==="detective"?detective:chat;
 document.getElementById("gameCount").replaceChildren(bi(state.used.size+" / "+deck.length+" ситуаций",state.used.size+" / "+deck.length+" situations"));
 next.hidden=session[mode].active;
 next.disabled=state.used.size>=deck.length;
 next.replaceChildren(bi(
   session[mode].active ? "Следующая ситуация" : "Новая ситуация",
   session[mode].active ? "Next round" : "New situation"
 ));
 renderSession();
 card.hidden=!state.current;if(!state.current)return;
 const c=state.current; text(document.getElementById("gameTitle"),c.title);
 text(document.getElementById("gameContext"),c.context);
 text(document.getElementById("gameType"),mode==="detective"?{ru:"Детектив интересов · раунд 5 минут",en:"Interest Detective · 5-minute round"}:{ru:"Чат-дуэль · раунд 5 минут",en:"Chat Duel · 5-minute round"});
 area.replaceChildren();if(mode==="detective")renderDetective(c,state);else renderChat(c,state);
}
root.querySelectorAll("[data-mode]").forEach(b=>b.addEventListener("click",()=>{mode=b.dataset.mode;render();}));
next.addEventListener("click",drawCase);
startSession.addEventListener("click",()=>{
 session[mode]={active:true,stage:0,round:0};
 // Three nonrepeating cases in a fresh session; no server or persistence.
 pools[mode]={used:new Set(),current:null,chosen:new Set(),revealed:false,optionOrder:null,reply:""};
 render();
 presetStageTimer(stages[0]);
});
nextStage.addEventListener("click",()=>{
 const status=session[mode];if(!status.active||status.stage>=stages.length-1)return;
 status.stage++;
 if(stages[status.stage].round){drawCase();}
 else render();
 presetStageTimer(stages[status.stage]);
});
stopSession.addEventListener("click",()=>{
 session[mode]={active:false,stage:0,round:0};
 render();
});
reset.addEventListener("click",()=>{
 pools[mode]={used:new Set(),current:null,chosen:new Set(),revealed:false,optionOrder:null,reply:""};
 session[mode]={active:false,stage:0,round:0};
 render();
});
render();
})();