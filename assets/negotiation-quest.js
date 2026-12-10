(function(){
"use strict";
const QUESTS=[
  {
    "id": "launch",
    "title": {
      "ru": "Турнир через десять дней",
      "en": "Tournament in ten days"
    },
    "intro": {
      "ru": "Оператор считает изменение логики регистрации багом и требует исправить бесплатно до турнира. Согласованное ТЗ ещё необходимо сопоставить с запросом. CS не может самостоятельно обещать сроки или стоимость.",
      "en": "The operator sees a requested registration-flow change as a bug and demands a free fix before the tournament. The request must be compared with the agreed specification. CS cannot promise price or delivery dates."
    },
    "steps": [
      {
        "prompt": {
          "ru": "Заказчик: «Вы обязаны исправить это к турниру, это баг!» Что скажете сначала?",
          "en": "Client: “You must fix it before the tournament - it's a bug!” What is your first move?"
        },
        "options": [
          {
            "label": {
              "ru": "Сразу согласиться: «Да, исправим бесплатно».",
              "en": "Agree immediately: “Yes, we'll fix it for free.”"
            },
            "consequence": {
              "ru": "Клиент воспринимает это как коммерческое и техническое обязательство; у CS нет подтверждений.",
              "en": "The client treats this as a commercial and engineering commitment with no approvals."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Уточнить, какой путь игрока критичен и что обещано аудитории турнира.",
              "en": "Ask which player journey is essential and what the tournament audience was promised."
            },
            "consequence": {
              "ru": "Клиент уточняет, что для старта принципиальны регистрация и таблица лидеров. Появляется критерий решения.",
              "en": "The client explains that registration and the leaderboard are essential. You now have a decision criterion."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Ответить: «Вы просто неправильно прочитали ТЗ».",
              "en": "Say: “You just misread the specification.”"
            },
            "consequence": {
              "ru": "Спор смещается на обвинения, а реальный критерий запуска остаётся невыясненным.",
              "en": "The conversation becomes a blame dispute; launch criteria remain unclear."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "Выяснилось, что клиенту нужен понятный go/no-go до начала рекламы. Что предложите?",
          "en": "It turns out the client needs a clear go/no-go before advertising starts. What will you propose?"
        },
        "options": [
          {
            "label": {
              "ru": "Проверить с техническим владельцем минимальный объём и условия, а коммерческую часть передать BD.",
              "en": "Ask the technical owner to assess minimum scope and dependencies; route commercial terms to BD."
            },
            "consequence": {
              "ru": "Варианты будут оценены уполномоченными командами. Пока нет подтверждения доступности ни одного варианта.",
              "en": "The relevant owners can evaluate options. No option is confirmed feasible yet."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Гарантировать минимальную версию до турнира.",
              "en": "Guarantee a minimal version before the tournament."
            },
            "consequence": {
              "ru": "Клиент планирует рекламу по неподтверждённой дате; риск ложного обещания растёт.",
              "en": "The client plans advertising around an unverified date; expectation risk increases."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Сказать, что любые варианты невозможны.",
              "en": "Say all options are impossible."
            },
            "consequence": {
              "ru": "Вы преждевременно закрыли разговор, не проверив технические зависимости.",
              "en": "You shut down options before validating technical dependencies."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "Заказчик просит письменное подтверждение. Что зафиксировать после звонка?",
          "en": "The client asks for written confirmation. What will you record after the call?"
        },
        "options": [
          {
            "label": {
              "ru": "Решение за клиентом, критерии запуска, открытые проверки, владельцев и контрольную точку статуса.",
              "en": "The client's decision, launch criteria, pending checks, owners and the next status checkpoint."
            },
            "consequence": {
              "ru": "У сторон есть общая запись и проверяемые действия. Дата реализации остаётся открытой до оценки.",
              "en": "Both parties have a shared decision record and verifiable actions. Delivery timing stays open pending assessment."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Написать: «К пятнице всё готово», чтобы снять напряжение.",
              "en": "Write “Everything will be ready on Friday” to ease the tension."
            },
            "consequence": {
              "ru": "Письмо закрепляет неподтверждённое обязательство и повышает риск эскалации.",
              "en": "The email formalises an unverified commitment and raises escalation risk."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Не присылать итог, чтобы клиент не ссылался на него.",
              "en": "Avoid a follow-up so the client cannot quote it."
            },
            "consequence": {
              "ru": "У сторон нет единого понимания следующего шага и ответственности.",
              "en": "There is no shared understanding of ownership or the next step."
            },
            "tone": "risk"
          }
        ]
      }
    ]
  },
  {
    "id": "incident",
    "title": {
      "ru": "Доверие после сбоя",
      "en": "Trust after an incident"
    },
    "intro": {
      "ru": "После повторной жалобы на платёжный сценарий оператор требует доказать, что проблема закрыта навсегда. Техническая причина и масштаб ещё проверяются.",
      "en": "After a repeated complaint affecting a payment journey, the operator demands proof the problem is fixed forever. Root cause and impact are still being investigated."
    },
    "steps": [
      {
        "prompt": {
          "ru": "«Вы второй раз говорите, что всё под контролем!» Как начать ответ?",
          "en": "“This is the second time you've said everything is under control!” How do you begin?"
        },
        "options": [
          {
            "label": {
              "ru": "Признать, что прошлые заверения не заменяют факты, и уточнить новый симптом.",
              "en": "Acknowledge earlier assurances aren't evidence and clarify the new symptom."
            },
            "consequence": {
              "ru": "Заказчик сообщает конкретный пример для проверки; это не подтверждает, что причина та же.",
              "en": "The client shares a specific example; it does not prove the same root cause."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Уверить, что аналогичного инцидента точно больше не будет.",
              "en": "Assure them the incident cannot happen again."
            },
            "consequence": {
              "ru": "Клиент слышит ещё одну гарантию без доказательств.",
              "en": "The client hears another assurance without evidence."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Объяснить, что ответственность лежит на техническом отделе.",
              "en": "Say it's engineering's responsibility."
            },
            "consequence": {
              "ru": "Разговор переходит в спор о виновных, доверие к вендору снижается.",
              "en": "The conversation becomes a blame dispute, weakening vendor trust."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "Оператор требует назвать причину прямо сейчас. Финального RCA нет. Что делать?",
          "en": "The operator demands the root cause now. Final RCA is not ready. What do you do?"
        },
        "options": [
          {
            "label": {
              "ru": "Разделить симптомы, подтверждённое и гипотезу; согласовать следующий статус от владельца расследования.",
              "en": "Separate symptoms, verified facts and hypotheses; agree on the investigation owner's next update."
            },
            "consequence": {
              "ru": "Клиент видит прозрачные границы знания и контролируемый процесс проверки.",
              "en": "The client sees a transparent boundary between facts and investigation."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Выбрать наиболее вероятную гипотезу и назвать её причиной.",
              "en": "Choose the most likely hypothesis and call it the root cause."
            },
            "consequence": {
              "ru": "Предварительная гипотеза может оказаться неверной; следующий RCA будет восприниматься как противоречие.",
              "en": "The hypothesis may prove false, making the final RCA appear contradictory."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Обещать компенсацию за неудобство.",
              "en": "Offer compensation for the inconvenience."
            },
            "consequence": {
              "ru": "Это коммерческое обязательство без согласования с BD и без связи с фактическим RCA.",
              "en": "This is an unapproved commercial commitment, unrelated to verified RCA."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "Клиент спрашивает, что сможет проверить в следующем обновлении. Чем завершить?",
          "en": "The client asks what can be verified in the next update. How do you close?"
        },
        "options": [
          {
            "label": {
              "ru": "Назвать владельца расследования, подтверждённые меры и точку следующего статуса без гарантий результата.",
              "en": "Name the investigation owner, verified actions and next status checkpoint without guaranteeing the outcome."
            },
            "consequence": {
              "ru": "План остаётся проверяемым и не превращается в необоснованную гарантию.",
              "en": "The plan is verifiable and not an unsupported guarantee."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Ответить только: «Мы следим за ситуацией».",
              "en": "Only say “We're monitoring the situation.”"
            },
            "consequence": {
              "ru": "Неясно, кто что проверяет и что изменится к следующему контакту.",
              "en": "There is no clarity on ownership or what the next update will cover."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Сказать, что всё закрыто, поскольку новых тикетов пока нет.",
              "en": "Declare it fully resolved because there are currently no new tickets."
            },
            "consequence": {
              "ru": "Отсутствие свежих обращений не доказывает устранение причины или готовность решения.",
              "en": "No new tickets does not prove the root cause has been resolved."
            },
            "tone": "risk"
          }
        ]
      }
    ]
  },
  {
    "id": "commercial",
    "title": {
      "ru": "Ультиматум по условиям",
      "en": "Ultimatum on commercial terms"
    },
    "intro": {
      "ru": "Партнёр заявляет, что конкурент сделает доработку бесплатно, и угрожает закрыть покерное направление. Предложение конкурента не проверено; коммерческие условия обсуждает BD.",
      "en": "A partner claims a competitor will deliver a change for free and threatens to close poker operations. The competitor's offer is unverified; BD owns commercial terms."
    },
    "steps": [
      {
        "prompt": {
          "ru": "«Либо бесплатно, либо мы уходим». Как действовать?",
          "en": "“Either it's free, or we're leaving.” What do you do?"
        },
        "options": [
          {
            "label": {
              "ru": "Узнать, какой бизнес-результат важен и что именно сравнивают, затем подключить BD.",
              "en": "Explore the desired business outcome and what is being compared, then involve BD."
            },
            "consequence": {
              "ru": "Заказчик раскрывает критерий решения, не требуя немедленного согласия по цене.",
              "en": "The client reveals their decision criteria without requiring immediate price agreement."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Предложить персональную скидку прямо на звонке.",
              "en": "Offer a personalised discount on the call."
            },
            "consequence": {
              "ru": "CS выходит за пределы полномочий, а условия ещё не согласованы.",
              "en": "CS exceeds their authority; terms have not been approved."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Сказать, что предложение конкурента точно обман.",
              "en": "Insist the competitor's offer must be fake."
            },
            "consequence": {
              "ru": "Вы спорите с неподтверждённым заявлением и рискуете потерять доверие.",
              "en": "You dispute an unverified claim, risking trust."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "Клиент говорит, что его больше всего беспокоит срок бизнес-решения. Следующий ход?",
          "en": "The client says the business decision deadline is the key concern. Next move?"
        },
        "options": [
          {
            "label": {
              "ru": "Согласовать контрольную точку статуса и владельцев технической/коммерческой оценки.",
              "en": "Agree on a status checkpoint and technical/commercial assessment owners."
            },
            "consequence": {
              "ru": "Команды могут проверить варианты до принятия клиентом решения.",
              "en": "Teams can validate options before the client decides."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Пообещать согласование скидки сегодня.",
              "en": "Promise to approve a discount today."
            },
            "consequence": {
              "ru": "Неподтверждённое обещание от имени BD создаёт новый риск.",
              "en": "An unapproved promise on behalf of BD creates more risk."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Потребовать решение клиента немедленно.",
              "en": "Demand an immediate decision from the client."
            },
            "consequence": {
              "ru": "Давление заменяет выяснение интересов и может ускорить уход.",
              "en": "Pressure displaces interest discovery and may hasten an exit."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "Как зафиксировать договорённость, не навязывая продолжение?",
          "en": "How do you record the agreement without forcing retention?"
        },
        "options": [
          {
            "label": {
              "ru": "Зафиксировать критерии решения, запросы к BD и техкоманде, дату проверки статуса и свободу выбора клиента.",
              "en": "Document decision criteria, BD/engineering requests, checkpoint and the client's right to choose."
            },
            "consequence": {
              "ru": "Договорённость определяет процесс без гарантии коммерческого исхода.",
              "en": "The agreement defines a process without guaranteeing a commercial outcome."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Записать, что клиент отказался от закрытия проекта.",
              "en": "Write that the client has cancelled the closure decision."
            },
            "consequence": {
              "ru": "Вы приписали клиенту решение, которое он не принимал.",
              "en": "You recorded a decision the client did not make."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Оставить всё устно, чтобы можно было позже гибко трактовать.",
              "en": "Leave everything verbal for later flexibility."
            },
            "consequence": {
              "ru": "У сторон нет единой письменной версии договорённостей.",
              "en": "There is no shared written record."
            },
            "tone": "risk"
          }
        ]
      }
    ]
  },
  {
    "id": "cross",
    "title": {
      "ru": "Конфликт на стыке команд",
      "en": "Cross-team confrontation"
    },
    "intro": {
      "ru": "Клиент жалуется, что запрос завис между CS, BD и технической командой. В YouTrack неполный контекст, а в общем чате появилась колкость. Ваша задача - не пересылать раздражение.",
      "en": "A client says a request is stuck between CS, BD and engineering. YouTrack lacks context, and a sarcastic comment appears in a team chat. Your job is to avoid relaying frustration."
    },
    "steps": [
      {
        "prompt": {
          "ru": "Разработчик пишет: «CS опять прислал задачу без нормального описания». Ваш первый шаг?",
          "en": "An engineer writes: “CS sent another useless ticket.” What is your first step?"
        },
        "options": [
          {
            "label": {
              "ru": "Отделить тон от факта, уточнить недостающие данные и дополнить YouTrack.",
              "en": "Separate tone from facts, ask for missing details and update YouTrack."
            },
            "consequence": {
              "ru": "Задача получает полезный контекст, а обсуждение не превращается в ссору.",
              "en": "The ticket gains actionable context without escalating a personal conflict."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Ответить при всех: «Вы сами ничего не читаете».",
              "en": "Reply publicly: “You never read anything anyway.”"
            },
            "consequence": {
              "ru": "Обсуждение становится личным, данные для решения не появляются.",
              "en": "The thread becomes personal and lacks resolution data."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Написать инженеру в личку с просьбой сделать исключение.",
              "en": "Privately message the engineer to bypass the queue."
            },
            "consequence": {
              "ru": "Запрос теряет прозрачность и обходит согласованный процесс YouTrack.",
              "en": "The request loses traceability and bypasses the YouTrack workflow."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "БД спрашивает, что обещано заказчику. Вы знаете только ожидание клиента, а не утверждённые условия. Что передадите?",
          "en": "BD asks what the client was promised. You know only the client's expectations, not approved terms. What do you share?"
        },
        "options": [
          {
            "label": {
              "ru": "Передать запрос словами клиента, задачу, фактический статус и отдельно неподтверждённые ожидания.",
              "en": "Share the client's wording, task link, factual status and separately labelled unconfirmed expectations."
            },
            "consequence": {
              "ru": "БД получает контекст и видит разницу между ожиданием и обязательством.",
              "en": "BD gets context and can distinguish expectations from commitments."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Сказать, что все условия уже одобрены.",
              "en": "Say all terms are approved."
            },
            "consequence": {
              "ru": "Необоснованное подтверждение вводит БД и клиента в заблуждение.",
              "en": "An ungrounded confirmation misleads BD and the client."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Не передавать контекст: «Вы и сами разберётесь».",
              "en": "Provide no context: “You can figure it out.”"
            },
            "consequence": {
              "ru": "Внутри команды возникает повторная работа и риск разных версий задачи.",
              "en": "The team repeats work and may create conflicting versions."
            },
            "tone": "risk"
          }
        ]
      },
      {
        "prompt": {
          "ru": "Клиент требует финальный ответ сегодня, но владельцы ещё проверяют вопрос. Как завершить?",
          "en": "The client demands a final answer today, while owners are still reviewing. How do you close?"
        },
        "options": [
          {
            "label": {
              "ru": "Сообщить проверенный статус, владельцев и согласовать время следующего обновления.",
              "en": "Share verified status and owners, then agree on the next update time."
            },
            "consequence": {
              "ru": "Клиент понимает, что известно, кто проверяет и когда ждать связи.",
              "en": "The client understands what is known, who owns it and when to expect contact."
            },
            "tone": "good"
          },
          {
            "label": {
              "ru": "Назвать приблизительную дату как гарантированную.",
              "en": "Present an approximate date as guaranteed."
            },
            "consequence": {
              "ru": "Ожидания превращаются в обязательство без оценки.",
              "en": "An estimate becomes a promise without validation."
            },
            "tone": "risk"
          },
          {
            "label": {
              "ru": "Просто переслать клиента другому отделу.",
              "en": "Redirect the client to another department without follow-up."
            },
            "consequence": {
              "ru": "CS снимает с себя управление коммуникацией и клиент остаётся без единого статуса.",
              "en": "CS abandons communication ownership and the client lacks a single status."
            },
            "tone": "risk"
          }
        ]
      }
    ]
  }
];
const root=document.getElementById("negotiationQuestLab");if(!root)return;
const bi=(ru,en)=>{const fragment=document.createDocumentFragment();for(const [cl,txt] of [["ru",ru],["en",en]]){const el=document.createElement("span");el.className=cl+"-only";el.textContent=txt;fragment.append(el);}return fragment;};
const el=(tag,cls)=>{const e=document.createElement(tag);if(cls)e.className=cls;return e;};
const add=(parent,tag,cls,value)=>{const child=el(tag,cls);if(value)child.append(bi(value.ru,value.en));parent.append(child);return child;};
const shuffle=(v)=>{const a=v.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
let used=new Set(),current=null,step=0,history=[],last=null,choiceOrder=[],active=false;
root.innerHTML=[
 '<div class="pm-quest-intro"><h3><span class="ru-only">Переговорный квест - последствия решений</span><span class="en-only">Negotiation Quest - decisions and consequences</span></h3>',
 '<p><span class="ru-only">Наблюдатель ведёт обсуждение в breakout-комнате. Три последовательных шага: выберите действие, прочитайте реакцию заказчика и решите, что делать дальше. Последствия зависят от вашего выбора, баллов и рейтинга нет.</span><span class="en-only">The observer guides the breakout room. Three connected decisions: choose an action, read the client reaction, then decide what to do next. Consequences depend on your choices; there are no scores or rankings.</span></p>',
 '</div>',
 '<div class="pm-actions"><button type="button" class="pm-btn pm-primary" id="questNew">🎲 <span class="ru-only">Новый квест</span><span class="en-only">New quest</span></button>',
 '<button type="button" class="pm-btn" id="questReset">↺ <span class="ru-only">Сбросить колоду</span><span class="en-only">Reset deck</span></button><span class="pm-counter" id="questCount"></span></div>',
 '<article class="pm-current" id="questCard" hidden><div class="pm-eyebrow" id="questProgress"></div><h3 id="questTitle"></h3><p class="pm-context" id="questIntro"></p><div id="questArea"></div></article>'
].join("");
const card=document.getElementById("questCard"),area=document.getElementById("questArea");
const newButton=document.getElementById("questNew"),resetButton=document.getElementById("questReset");
function draw(){
 const pool=QUESTS.filter(q=>!used.has(q.id));if(!pool.length)return;
 current=pool[Math.floor(Math.random()*pool.length)];used.add(current.id);
 step=0;last=null;history=[];choiceOrder=shuffle([0,1,2]);render();
}
function choose(index){
 if(!current||last!==null||step>=3)return;
 const option=current.steps[step].options[index];
 last={index,choice:option};
 history.push(last);render();
}
function next(){
 if(last===null)return;
 step++;last=null;choiceOrder=shuffle([0,1,2]);render();
}
function render(){
 document.getElementById("questCount").replaceChildren(bi("Использовано "+used.size+" из "+QUESTS.length,"Used "+used.size+" of "+QUESTS.length));
 newButton.disabled=used.size===QUESTS.length;
 card.hidden=!current;
 if(!current)return;
 document.getElementById("questTitle").replaceChildren(bi(current.title.ru,current.title.en));
 document.getElementById("questIntro").replaceChildren(bi(current.intro.ru,current.intro.en));
 document.getElementById("questProgress").replaceChildren(bi(
   step>=3?"Квест завершён":"Шаг "+(step+1)+" из 3",
   step>=3?"Quest complete":"Step "+(step+1)+" of 3"
 ));
 area.replaceChildren();
 if(step>=3){
   add(area,"h4","pm-quest-summary-title",{ru:"Разбор цепочки решений",en:"Review your decision path"});
   history.forEach((h,i)=>{
     const item=el("div","pm-quest-history");
     add(item,"strong","", {ru:"Шаг "+(i+1),en:"Step "+(i+1)});
     add(item,"p","",h.choice.label);
     add(item,"p","pm-quest-consequence",h.choice.consequence);
     area.append(item);
   });
   const good=history.filter(h=>h.choice.tone==="good").length;
   add(area,"p","pm-result",good===3?{ru:"Во всех трёх шагах вы выбирали действия в пределах полномочий CS. Обсудите, какими словами вы бы их произнесли.",en:"All three choices stayed within CS authority. Discuss the exact words you would use."}:{ru:"В вашей цепочке были решения с риском. Обсудите, где ожидание стало обещанием или исчез контроль следующего шага. Это учебная обратная связь, не оценка участника.",en:"Some choices introduced risk. Discuss where expectations became promises or the next step lost ownership. This is training feedback, not a participant score."});
   const debrief=el("div","pm-quest-debrief");
   add(debrief,"h4","",{ru:"Внутри комнаты",en:"In the breakout room"});
   add(debrief,"p","",{ru:"Какое конкретное действие изменило реакцию клиента? Что CS сказал бы иначе? Какой факт ещё нужно проверить?",en:"Which specific action changed the client's reaction? What would CS say differently? Which fact still needs checking?"});
   add(debrief,"h4","",{ru:"После возвращения на общий звонок",en:"On the main call"});
   add(debrief,"p","",{ru:"Поделитесь одним решением, которое помогло сохранить доверие без обещаний за BD или техническую команду.",en:"Share one decision that preserved trust without promising anything on behalf of BD or engineering."});
   area.append(debrief);return;
 }
 if(step>0 && history.length>0){
   const prior=history[history.length-1].choice.consequence;
   const box=el("div","pm-quest-context");
   add(box,"strong","",{ru:"Последствие предыдущего шага:",en:"Consequence of your previous choice:"});
   add(box,"p","",prior);
   area.append(box);
 }
 add(area,"p","pm-message",current.steps[step].prompt);
 for(const index of choiceOrder){
   const option=current.steps[step].options[index];
   const button=el("button","pm-option");
   button.type="button";button.disabled=last!==null;
   if(last && last.index===index)button.classList.add("selected");
   button.append(bi(option.label.ru,option.label.en));
   button.addEventListener("click",()=>choose(index));area.append(button);
 }
 if(last){
   const result=el("div","pm-reference");
   add(result,"h4","",{ru:"Реакция и последствия",en:"Reaction and consequences"});
   add(result,"p","",last.choice.consequence);
   area.append(result);
   const button=el("button","pm-btn pm-primary");button.type="button";
   button.append(bi(step===2?"Завершить и разобрать":"Продолжить к следующему шагу",step===2?"Finish and review":"Continue to next step"));
   button.addEventListener("click",next);area.append(button);
 }
}
newButton.addEventListener("click",draw);
resetButton.addEventListener("click",()=>{used=new Set();current=null;step=0;history=[];last=null;render();});
window.NegotiationQuest={setActive(value){active=!!value;root.hidden=!active;},getCount:()=>QUESTS.length};
render();
})();