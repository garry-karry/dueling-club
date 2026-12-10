
(function () {
  "use strict";
  const packs = [
  {
    "id": "rewrite",
    "icon": "✍️",
    "label": {
      "ru": "Исправь фразу CS",
      "en": "Rewrite a CS reply"
    },
    "items": [
      {
        "question": {
          "ru": "«Разработка точно всё исправит к пятнице». Переформулируйте без неподтверждённого срока.",
          "en": "“Engineering will definitely fix everything by Friday.” Rewrite without an unverified deadline."
        },
        "hint": {
          "ru": "«Я уточню у технического владельца оценку и сообщу, когда получим подтверждённый план».",
          "en": "“I'll check the estimate with the technical owner and update you when we have a verified plan.”"
        }
      },
      {
        "question": {
          "ru": "«Это не наша проблема, это платёжный отдел». Возьмите коммуникацию в свои руки.",
          "en": "“That's not our problem, it's the payments team.” Take ownership of communication."
        },
        "hint": {
          "ru": "«Я передам вопрос ответственным за платежи и вернусь с проверенным статусом».",
          "en": "“I'll involve the payments owners and come back with a verified status.”"
        }
      },
      {
        "question": {
          "ru": "«Не переживайте, у всех операторов так бывает». Не обесценивайте риск.",
          "en": "“Don't worry, all operators get that sometimes.” Don't minimise the risk."
        },
        "hint": {
          "ru": "«Вижу, что это влияет на вашу операцию. Давайте уточним масштаб и нужный следующий шаг».",
          "en": "“I can see the operational impact. Let's confirm the scope and next step.”"
        }
      },
      {
        "question": {
          "ru": "«Это не баг, просто у вас неверные настройки». Уберите предположения.",
          "en": "“This isn't a bug; your setup is wrong.” Remove assumptions."
        },
        "hint": {
          "ru": "«Нужно проверить поведение и конфигурацию. Давайте зафиксируем пример и передадим на проверку».",
          "en": "“We need to check the behaviour and configuration. Let's capture an example for review.”"
        }
      },
      {
        "question": {
          "ru": "«Я вас понимаю, но вы сами не уточнили требование». Замените защитную формулировку.",
          "en": "“I understand, but you didn't clarify the requirement.” Remove defensiveness."
        },
        "hint": {
          "ru": "«Похоже, мы по-разному поняли результат. Давайте зафиксируем ожидаемую механику и проверим расхождение».",
          "en": "“It seems we understood the outcome differently. Let's document the expected behaviour and review the gap.”"
        }
      },
      {
        "question": {
          "ru": "«Вы уже трижды меняли требования». Сместите разговор с обвинений на решение.",
          "en": "“You've changed your requirements three times.” Focus on a solution, not blame."
        },
        "hint": {
          "ru": "«Сейчас есть несколько версий запроса. Предлагаю согласовать одну актуальную формулировку».",
          "en": "“We have several versions of the request. Let's agree on one current specification.”"
        }
      }
    ]
  },
  {
    "id": "quick",
    "icon": "⚡",
    "label": {
      "ru": "Ответ за 15 секунд",
      "en": "15-second response"
    },
    "items": [
      {
        "question": {
          "ru": "Клиент: «Спасибо, что наконец ответили». Ответьте без сарказма.",
          "en": "Client: “Thanks for finally getting back to me.” Reply without sarcasm."
        },
        "hint": {
          "ru": "«Извините за задержку. По вашему вопросу сейчас подтверждено следующее…»",
          "en": "“Sorry for the delay. Here is what we have confirmed so far…”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Опять ничего не работает!» Начните с уточнения факта.",
          "en": "Client: “Nothing works again!” Start by clarifying the facts."
        },
        "hint": {
          "ru": "«Понимаю, что ситуация срочная. Какое действие игрока сейчас не проходит?»",
          "en": "“I understand this is urgent. Which player action is failing right now?”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Из-за вас мой турнир под угрозой». Не обещайте починку.",
          "en": "Client: “My tournament is at risk because of you.” Don't promise a fix."
        },
        "hint": {
          "ru": "«Вижу риск для турнира. Что критично для решения о его проведении и когда нужен подтверждённый статус?»",
          "en": "“I see the tournament risk. What is critical to the go/no-go decision, and when do you need a verified status?”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Через час отчёт CEO. Дайте дату». Не придумывайте ETA.",
          "en": "Client: “I report to the CEO in an hour. Give me a date.” Don't invent an ETA."
        },
        "hint": {
          "ru": "«Подтверждённой даты пока нет. Могу сейчас выделить факты, открытые вопросы и следующий контрольный шаг».",
          "en": "“There isn't a confirmed date yet. I can outline the verified facts, open questions and next checkpoint.”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Конкурент обещает запуск за неделю». Не спорьте с неподтверждённым сравнением.",
          "en": "Client: “A competitor promises launch within a week.” Don't argue with an unverified claim."
        },
        "hint": {
          "ru": "«Что входит в их предложение и какой результат важнее всего для вашего решения?»",
          "en": "“What exactly is included in their offer, and which outcome matters most for your decision?”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Сделайте это бесплатно, иначе уйдём». Не меняйте условия за БД.",
          "en": "Client: “Do it for free or we leave.” Don't negotiate BD terms."
        },
        "hint": {
          "ru": "«Понимаю важность решения. Давайте уточним цель запроса; коммерческую часть обсудим с ответственным коллегой».",
          "en": "“I understand the importance of the decision. Let's clarify the goal and involve the commercial owner for terms.”"
        }
      }
    ]
  },
  {
    "id": "fact",
    "icon": "🔎",
    "label": {
      "ru": "Факт или интерпретация?",
      "en": "Fact or interpretation?"
    },
    "items": [
      {
        "question": {
          "ru": "«Никто не занимается нашим тикетом»: в трекере не было обновления несколько дней. Где факт, где вывод?",
          "en": "“Nobody is working on our ticket”: the tracker has not been updated for several days. What's fact and what's inference?"
        },
        "hint": {
          "ru": "Факт - нет обновления. «Никто не занимается» - вывод, который нужно проверить у владельца.",
          "en": "Fact - no update. “Nobody is working on it” - an inference to verify with the owner."
        }
      },
      {
        "question": {
          "ru": "«У нас упала вся активность игроков»: отчёт BO ещё не сверяли. Что можно утверждать?",
          "en": "“All player activity is down”: the BO report has not been verified. What can you claim?"
        },
        "hint": {
          "ru": "Есть жалоба клиента, но нет подтверждённой динамики. Сначала проверяем данные и период.",
          "en": "The client expressed concern, but the trend is not verified. Check the data and time window first."
        }
      },
      {
        "question": {
          "ru": "«Клиент токсичный»: он дважды написал капслоком. Как отделить наблюдение от оценки?",
          "en": "“The client is toxic”: they used ALL CAPS twice. Separate observation from judgement."
        },
        "hint": {
          "ru": "Капслок в двух сообщениях - наблюдение; «токсичный» - ярлык. Уточняем сам вопрос.",
          "en": "Two all-caps messages are observable; “toxic” is a label. Clarify the substance."
        }
      },
      {
        "question": {
          "ru": "«Релиз будет во вторник»: техническая команда называла предварительную оценку. Это обещание?",
          "en": "“The release is on Tuesday”: engineering mentioned a preliminary estimate. Is it a commitment?"
        },
        "hint": {
          "ru": "Предварительная оценка не равна подтверждённой дате. Нужны статус и владелец подтверждения.",
          "en": "A provisional estimate is not a confirmed commitment. Check approval and ownership."
        }
      },
      {
        "question": {
          "ru": "«Заказчику не нужны QBR»: он отменил одну встречу. Что известно точно?",
          "en": "“The client doesn't value QBRs”: they cancelled one meeting. What do we actually know?"
        },
        "hint": {
          "ru": "Известна одна отмена. Причины и формат будущих встреч нужно уточнить.",
          "en": "One meeting was cancelled. Ask about the reason and preferred format."
        }
      },
      {
        "question": {
          "ru": "«Баг затрагивает всех»: есть один пользовательский репорт. Как описать ситуацию?",
          "en": "“The bug affects everyone”: one player reported it. How do you describe it?"
        },
        "hint": {
          "ru": "Подтверждён один сигнал. Охват и воспроизводимость требуют проверки.",
          "en": "One report is confirmed. Scope and reproducibility need verification."
        }
      }
    ]
  },
  {
    "id": "trap",
    "icon": "🎯",
    "label": {
      "ru": "Ловушка или хороший ход?",
      "en": "Trap or good move?"
    },
    "items": [
      {
        "question": {
          "ru": "«Я обещаю исправление к пятнице» - срок техдепом ещё не подтверждён.",
          "en": "“I promise the fix by Friday” - engineering has not confirmed a date."
        },
        "hint": {
          "ru": "Риск неподтверждённого обязательства. Можно обещать проверку статуса, но не срок исправления.",
          "en": "Unverified commitment. You may promise a status check, not a fix deadline."
        },
        "correct": "trap"
      },
      {
        "question": {
          "ru": "«Что должно работать к запуску турнира, чтобы вы смогли принять решение?»",
          "en": "“What must work by the tournament launch so you can make a decision?”"
        },
        "hint": {
          "ru": "Вопрос выявляет интерес и критерии вместо спора о требовании.",
          "en": "The question explores interests and decision criteria, rather than debating a demand."
        },
        "correct": "good"
      },
      {
        "question": {
          "ru": "«Это не наша ошибка - разработчики опять затянули».",
          "en": "“It isn't our fault - the developers are late again.”"
        },
        "hint": {
          "ru": "Перекладывание вины разрушает доверие и не даёт следующего шага.",
          "en": "Shifting blame erodes trust without offering a next step."
        },
        "correct": "trap"
      },
      {
        "question": {
          "ru": "«Подтверждённой оценки нет. Я уточню её у владельца задачи и сообщу дату следующего статуса».",
          "en": "“There is no verified estimate. I'll check with the task owner and confirm when you'll get an update.”"
        },
        "hint": {
          "ru": "Чётко отделяет неизвестный срок от контролируемой коммуникации.",
          "en": "Separates an unknown delivery date from a controllable communication step."
        },
        "correct": "good"
      },
      {
        "question": {
          "ru": "«Спасибо, что наконец-то написали» - «Могли бы не язвить».",
          "en": "“Thanks for finally replying” - “You don't have to be sarcastic.”"
        },
        "hint": {
          "ru": "Ответ на тон усиливает конфликт, а вопрос клиента остаётся без решения.",
          "en": "Responding to tone escalates and leaves the substantive issue unresolved."
        },
        "correct": "trap"
      },
      {
        "question": {
          "ru": "«Давайте уточним, какие данные нужны вам до решения о продлении сотрудничества».",
          "en": "“Let's clarify which data you need before deciding whether to renew.”"
        },
        "hint": {
          "ru": "Вместо защиты продукта помогает понять критерии решения.",
          "en": "Instead of defending the product, it clarifies decision criteria."
        },
        "correct": "good"
      }
    ]
  },
  {
    "id": "promise",
    "icon": "🚨",
    "label": {
      "ru": "Поймай опасное обещание",
      "en": "Spot the risky promise"
    },
    "items": [
      {
        "question": {
          "ru": "«Релиз точно выйдет в пятницу» - техкоманда пока дала лишь предварительную оценку.",
          "en": "“The release will definitely ship on Friday” - engineering has given only a preliminary estimate."
        },
        "hint": {
          "ru": "Нельзя превращать предварительную оценку в обязательство. Сначала подтвердите срок с ответственным владельцем.",
          "en": "A provisional estimate is not a commitment. Confirm it with the responsible owner first."
        },
        "correct": "risk"
      },
      {
        "question": {
          "ru": "«Я уточню у техкоманды, когда будет подтверждена оценка, и вернусь со статусом».",
          "en": "“I'll check with engineering when the estimate will be confirmed and update you.”"
        },
        "hint": {
          "ru": "Это обещание действия в зоне контроля CS, а не неутверждённого результата разработки.",
          "en": "This commits to a controllable CS follow-up, not to an unapproved engineering outcome."
        },
        "correct": "safe"
      },
      {
        "question": {
          "ru": "«Мы компенсируем потери из-за инцидента» - BD не согласовал условия.",
          "en": "“We'll compensate your losses from the incident” - BD has not agreed any terms."
        },
        "hint": {
          "ru": "CS не уполномочен обещать компенсацию. Запрос и контекст передаются BD без указания суммы.",
          "en": "CS cannot promise compensation. Route the request and its context to BD without naming an amount."
        },
        "correct": "risk"
      },
      {
        "question": {
          "ru": "«По вашему запросу зафиксирую бизнес-импакт в YouTrack и привлеку владельца задачи».",
          "en": "“I'll document the business impact in YouTrack and involve the task owner.”"
        },
        "hint": {
          "ru": "CS вправе организовать корректную передачу и проверку; фактическое исполнение и сроки не обещаны.",
          "en": "CS can organise a proper handoff and review; no delivery date or outcome is promised."
        },
        "correct": "safe"
      },
      {
        "question": {
          "ru": "«Этот баг точно некритичный, релиз можно выпускать» - QA ещё не определила влияние.",
          "en": "“This bug is definitely non-critical, so you can launch” - QA has not assessed its impact."
        },
        "hint": {
          "ru": "Нельзя назначать severity и подтверждать готовность релиза вместо QA и ответственных.",
          "en": "Do not assign severity or approve launch readiness on behalf of QA and owners."
        },
        "correct": "risk"
      },
      {
        "question": {
          "ru": "«Попросим QA оценить влияние на игроков до решения по запуску».",
          "en": "“We'll ask QA to assess player impact before making a launch decision.”"
        },
        "hint": {
          "ru": "Признаёт необходимость оценки и не подменяет go/no-go решение команды.",
          "en": "It calls for assessment without pre-empting the team's go/no-go decision."
        },
        "correct": "safe"
      },
      {
        "question": {
          "ru": "«Эта доработка для вас будет бесплатной» - коммерческие условия не обсуждались с BD.",
          "en": "“This change will be free of charge” - BD has not reviewed the commercial terms."
        },
        "hint": {
          "ru": "Цена, скидка и бесплатные работы - зона BD, не CS.",
          "en": "Pricing, discounts and free-of-charge work belong to BD, not CS."
        },
        "correct": "risk"
      },
      {
        "question": {
          "ru": "«Я передам БД запрос о коммерческих условиях и вернусь с подтверждённым ответом».",
          "en": "“I'll send the commercial request to BD and return with a verified answer.”"
        },
        "hint": {
          "ru": "Корректный маршрут запроса без самостоятельного обещания денег или условий.",
          "en": "A correct handoff without making an unauthorised commercial commitment."
        },
        "correct": "safe"
      }
    ]
  }
];
  // Workshop refresh: append new examples, then draw from the combined pool.
  // Keep old cards and their feedback unchanged; no repeats until reset.
  const fresh=(window.DecemberPracticeCases&&window.DecemberPracticeCases.warmup)||{};
  for(const pack of packs){
    if(Array.isArray(fresh[pack.id]))pack.items.push(...fresh[pack.id]);
  }
  const root = document.getElementById("warmupLab");
  if (!root) return;
  const bi = (ru,en) => { const d=document.createDocumentFragment(); for(const [k,s] of [["ru",ru],["en",en]]) {const el=document.createElement("span");el.className=k+"-only";el.textContent=s;d.append(el);}return d; };
  const states = Object.fromEntries(packs.map(p=>[p.id,{used:new Set(),current:null,revealed:false,answer:null,choiceOrder:null}]));
  // Shuffle only when a new card is drawn. Re-rendering must not move choices.
  function shuffle(array) {
    const result=array.slice();
    for(let i=result.length-1;i>0;i--){
      const j=Math.floor(Math.random()*(i+1));
      [result[i],result[j]]=[result[j],result[i]];
    }
    return result;
  }
  let selected = packs[0].id;
  root.innerHTML = [
    '<div class="pm-switches" id="warmupPacks" role="group" aria-label="Warm-up categories"></div>',
    '<p class="pm-hint" id="warmupPackHelp" aria-live="polite"></p>',
    '<div class="pm-actions">',
      '<button type="button" class="pm-btn pm-primary" id="warmupNext">🎲 <span class="ru-only">Новая карточка</span><span class="en-only">New card</span></button>',
      '<button type="button" class="pm-btn" id="warmupReset">↺ <span class="ru-only">Сбросить набор</span><span class="en-only">Reset set</span></button>',
      '<span class="pm-counter" id="warmupCount" aria-live="polite"></span>',
    '</div>',
    '<div class="pm-current" id="warmupCurrent" hidden>',
      '<div class="pm-eyebrow"><span class="ru-only">Вопрос на общий звонок</span><span class="en-only">Question for the group call</span></div>',
      '<h3 id="warmupQuestion"></h3>',
      '<div id="warmup15Timer" class="pm-micro-timer" hidden>',
        '<span class="ru-only">Ответ за 15 секунд</span><span class="en-only">15-second response</span>',
        '<strong id="warmup15Value" class="pm-micro-readout" role="timer" aria-label="Seconds remaining">0:15</strong>',
        '<button type="button" class="pm-btn pm-primary" id="warmup15Start">▶ <span class="ru-only">Старт</span><span class="en-only">Start</span></button>',
        '<button type="button" class="pm-btn" id="warmup15Reset">↺ <span class="ru-only">Сброс</span><span class="en-only">Reset</span></button>',
        '<span id="warmup15Notice" role="status" class="pm-micro-notice"></span>',
      '</div>',
      '<div id="warmupTrapButtons" class="pm-choices" hidden><button type="button" class="pm-btn pm-choice" data-choice="trap">✕ <span class="ru-only">Ловушка</span><span class="en-only">Trap</span></button><button type="button" class="pm-btn pm-choice" data-choice="good">✓ <span class="ru-only">Хороший ход</span><span class="en-only">Good move</span></button></div>',
      '<div id="warmupPromiseButtons" class="pm-choices" hidden><button type="button" class="pm-btn pm-choice" data-choice="risk">🚨 <span class="ru-only">Опасное обещание</span><span class="en-only">Risky promise</span></button><button type="button" class="pm-btn pm-choice" data-choice="safe">✓ <span class="ru-only">В пределах полномочий</span><span class="en-only">Within authority</span></button></div><button type="button" class="pm-btn pm-reveal" id="warmupReveal">💡 <span class="ru-only">Показать ориентир после ответов</span><span class="en-only">Reveal reference after responses</span></button>',
      '<div class="pm-reference" id="warmupReference" hidden><h4><span class="ru-only">Один из возможных ответов</span><span class="en-only">One possible answer</span></h4><p id="warmupRefText"></p></div>',
    '</div>',
    '<p class="pm-hint" id="warmupPlaceholder"><span class="ru-only">Выберите тип разминки и нажмите «Новая карточка». Пусть ответят несколько человек - без рейтинга и оценок.</span><span class="en-only">Choose a warm-up type and draw a card. Invite a few people to answer, without scoring or rankings.</span></p>'
  ].join("");
  const switches=document.getElementById("warmupPacks");
  const next=document.getElementById("warmupNext");
  const reset=document.getElementById("warmupReset");
  const current=document.getElementById("warmupCurrent");
  const placeholder=document.getElementById("warmupPlaceholder");
  const reference=document.getElementById("warmupReference");
  const reveal=document.getElementById("warmupReveal");
  const trapButtons=document.getElementById("warmupTrapButtons");
  const promiseButtons=document.getElementById("warmupPromiseButtons");
  const micro=document.getElementById("warmup15Timer");
  const microStart=document.getElementById("warmup15Start");
  const microReset=document.getElementById("warmup15Reset");
  const microReadout=document.getElementById("warmup15Value");
  const microNotice=document.getElementById("warmup15Notice");
  let microSeconds=15, microRunning=false, microUntil=0, microInterval=null;
  const help={
    rewrite:["Прочитайте неудачную фразу и предложите более точную без обещаний за смежные отделы.","Read an unhelpful CS phrase and rewrite it without promises on behalf of another team."],
    quick:["Покажите ситуацию, запустите 15 секунд и попросите одного или нескольких участников ответить вслух. После отсчёта откройте ориентир.","Show the situation, start the 15-second countdown and invite one or more spoken replies. Reveal the reference after time is up."],
    fact:["Назовите наблюдаемый факт и отдельно - предположение. После ответов покажите пояснение.","Identify the observable fact, then the inference. Reveal the explanation after the discussion."],
    trap:["Выберите «Ловушка» или «Хороший ход», обоснуйте ответ и только затем проверьте пояснение.","Choose “Trap” or “Good move”, explain your reasoning, then review the feedback."],
    promise:["После фразы решите, обещает ли CS неподтверждённый результат, срок или коммерческие условия. После ответа смотрим почему.","After the phrase, decide whether CS promises an unverified outcome, deadline or commercial term. Discuss the explanation afterwards."]
  };
  function paintMicro(){
    microReadout.textContent="0:"+String(microSeconds).padStart(2,"0");
    microReadout.classList.toggle("pm-expired",microSeconds===0);
    microStart.replaceChildren(bi(
      microRunning?"Пауза":microSeconds===0?"Повторить":"Старт",
      microRunning?"Pause":microSeconds===0?"Restart":"Start"
    ));
    microNotice.replaceChildren(microSeconds===0?bi("Время вышло - обсудите ответ","Time is up - discuss the reply"):document.createTextNode(""));
  }
  function stopMicro(){
    if(microInterval!==null){clearInterval(microInterval);microInterval=null;}
    microRunning=false;
  }
  function resetMicro(){stopMicro();microSeconds=15;microUntil=0;paintMicro();}
  function tickMicro(){
    microSeconds=Math.max(0,Math.ceil((microUntil-Date.now())/1000));
    if(microSeconds===0)stopMicro();
    paintMicro();
  }
  microStart.addEventListener("click",()=>{
    if(selected!=="quick"||!states[selected].current)return;
    if(microRunning){tickMicro();stopMicro();paintMicro();return;}
    if(microSeconds===0)microSeconds=15;
    microRunning=true;
    microUntil=Date.now()+microSeconds*1000;
    microInterval=setInterval(tickMicro,120);
    paintMicro();
  });
  microReset.addEventListener("click",resetMicro);
  function refresh(){
    const state=states[selected];
    const total=packs.find(p=>p.id===selected).items.length;
    const tip=help[selected];
    document.getElementById("warmupPackHelp").replaceChildren(bi(tip[0],tip[1]));
    micro.hidden=selected!=="quick" || !state.current;
    paintMicro();
    document.getElementById("warmupCount").replaceChildren(bi(state.used.size+" / "+total+" заданий",state.used.size+" / "+total+" cards"));
    next.disabled=state.used.size>=total;
    switches.querySelectorAll("button").forEach(b=>{const on=b.dataset.pack===selected;b.classList.toggle("selected",on);b.setAttribute("aria-pressed",String(on));});
    current.hidden=!state.current;
    placeholder.hidden=!!state.current;
    if(!state.current)return;
    document.getElementById("warmupQuestion").replaceChildren(bi(state.current.question.ru,state.current.question.en));
    document.getElementById("warmupRefText").replaceChildren(bi(state.current.hint.ru,state.current.hint.en));
    const referenceTitle=document.querySelector("#warmupReference h4");
    if((selected==="trap"||selected==="promise") && state.revealed){
      const isPromise=selected==="promise";
      const right=state.current.correct===(isPromise?"risk":"trap");
      const didAnswer=state.answer!==null && state.answer!==undefined;
      const isCorrect=didAnswer && state.answer===state.current.correct;
      referenceTitle.replaceChildren(bi(
        (didAnswer ? (isCorrect ? "✓ Верно. " : "✕ Неверно. ") : "") + "Правильный ответ: " + (isPromise?(right?"опасное обещание":"в пределах полномочий"):(right ? "ловушка" : "хороший ход")),
        (didAnswer ? (isCorrect ? "✓ Correct. " : "✕ Not quite. ") : "") + "Correct answer: " + (isPromise?(right?"risky promise":"within authority"):(right ? "trap" : "good move"))
      ));
    } else {
      referenceTitle.replaceChildren(bi("Один из возможных ответов","One possible answer"));
    }
    if(selected==="trap" && Array.isArray(state.choiceOrder)){
      const buttons=Array.from(trapButtons.querySelectorAll("button"));
      const byChoice=Object.fromEntries(buttons.map(b=>[b.dataset.choice,b]));
      trapButtons.replaceChildren(...state.choiceOrder.map(choice=>byChoice[choice]));
    }
    if(selected==="promise" && Array.isArray(state.choiceOrder)){
      const buttons=Array.from(promiseButtons.querySelectorAll("button"));
      const byChoice=Object.fromEntries(buttons.map(b=>[b.dataset.choice,b]));
      promiseButtons.replaceChildren(...state.choiceOrder.map(choice=>byChoice[choice]));
    }
    reference.hidden=!state.revealed;
    reveal.hidden=state.revealed;
    trapButtons.hidden=selected!=="trap" || state.revealed;
    promiseButtons.hidden=selected!=="promise" || state.revealed;
    trapButtons.querySelectorAll("button").forEach(b=>b.classList.toggle("selected",state.answer===b.dataset.choice));
    promiseButtons.querySelectorAll("button").forEach(b=>b.classList.toggle("selected",state.answer===b.dataset.choice));
  }
  for(const pack of packs) {
    const button=document.createElement("button");
    button.type="button";button.className="pm-category";button.dataset.pack=pack.id;
    button.append(document.createTextNode(pack.icon+" "),bi(pack.label.ru,pack.label.en));
    button.addEventListener("click",()=>{resetMicro();selected=pack.id;refresh();});
    switches.append(button);
  }
  next.addEventListener("click",()=>{
    resetMicro();
    const pack=packs.find(p=>p.id===selected),state=states[selected];
    const available=pack.items.filter((_,i)=>!state.used.has(i));
    if(!available.length)return;
    const index=pack.items.indexOf(available[Math.floor(Math.random()*available.length)]);
    state.used.add(index);state.current=pack.items[index];state.revealed=false;state.answer=null;
    state.choiceOrder=selected==="trap"?shuffle(["trap","good"]):selected==="promise"?shuffle(["risk","safe"]):null;
    refresh();
  });
  reset.addEventListener("click",()=>{resetMicro();states[selected]={used:new Set(),current:null,revealed:false,answer:null,choiceOrder:null};refresh();});
  trapButtons.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
    const state=states[selected];
    if(!state.current||state.revealed)return;
    state.answer=b.dataset.choice;
    state.revealed=true;
    refresh();
  }));
  promiseButtons.querySelectorAll("button").forEach(b=>b.addEventListener("click",()=>{
    const state=states[selected];
    if(!state.current||state.revealed)return;
    state.answer=b.dataset.choice;state.revealed=true;refresh();
  }));
  reveal.addEventListener("click",()=>{states[selected].revealed=true;refresh();});
  refresh();
})();
