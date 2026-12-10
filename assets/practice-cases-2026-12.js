/* Supplemental CS workshop cases, added 10 Dec 2026; all cases are fictional. */
window.DecemberPracticeCases = {
  "warmup": {
    "rewrite": [
      {
        "question": {
          "ru": "«Срочно поставлю ваш тикет в P0, не переживайте». Исправьте фразу без обещания приоритета.",
          "en": "“I'll mark your ticket P0 immediately, don't worry.” Rewrite without promising severity."
        },
        "hint": {
          "ru": "«Понимаю срочность. Зафиксирую влияние на игроков и передам данные владельцу для проверки приоритета».",
          "en": "“I understand the urgency. I'll document player impact and ask the owner to assess priority.”"
        }
      },
      {
        "question": {
          "ru": "«Я уже договорилась с BD о компенсации». Согласования пока нет. Перепишите.",
          "en": "“I've agreed compensation with BD.” There has been no approval. Rewrite."
        },
        "hint": {
          "ru": "«Передам ваш запрос о компенсации BD с контекстом инцидента и уточню порядок ответа».",
          "en": "“I'll pass your compensation request and incident context to BD and confirm the response process.”"
        }
      },
      {
        "question": {
          "ru": "«Вы неправильно смотрите на rake в BO». Уберите обвинение и предположение.",
          "en": "“You're reading rake in BO incorrectly.” Remove blame and assumptions."
        },
        "hint": {
          "ru": "«Давайте сверим период, фильтры и определения показателя, чтобы сравнить одинаковые данные».",
          "en": "“Let's align the period, filters and metric definition so we compare like for like.”"
        }
      },
      {
        "question": {
          "ru": "«Техдеп молчит, попробуйте просто перезапустить всё». Найдите ответственное действие CS.",
          "en": "“Engineering is silent, just restart everything.” Replace this with a responsible CS action."
        },
        "hint": {
          "ru": "«Зафиксирую симптомы, окружение и влияние в YouTrack и уточню проверенный следующий шаг у владельца».",
          "en": "“I'll record symptoms, environment and impact in YouTrack, then check the next verified action with the owner.”"
        }
      },
      {
        "question": {
          "ru": "«За новыми фичами идите в поддержку». Не перекладывайте коммуникацию на клиента.",
          "en": "“For new features, go ask Support.” Avoid pushing communication back to the client."
        },
        "hint": {
          "ru": "«Уточню бизнес-цель запроса и передам полный контекст команде, которая оценивает доработки».",
          "en": "“I'll clarify the business goal and hand the full context to the feature assessment owner.”"
        }
      },
      {
        "question": {
          "ru": "«Вы уже отменили QBR, значит обсуждать нечего». Спросите о ценности встречи.",
          "en": "“You cancelled the QBR, so there is nothing to discuss.” Ask about value instead."
        },
        "hint": {
          "ru": "«Какие решения или риски сейчас полезнее обсудить? Подстроим формат встречи под вашу задачу».",
          "en": "“Which decisions or risks would be useful to discuss? We can adapt the meeting to your needs.”"
        }
      }
    ],
    "quick": [
      {
        "question": {
          "ru": "Клиент: «Бонусные правила непонятны игрокам». Ответьте за 15 секунд без выводов о compliance.",
          "en": "Client: “Players don't understand the bonus terms.” Reply in 15 seconds without making a compliance conclusion."
        },
        "hint": {
          "ru": "«Можете показать конкретную формулировку и пример реакции игрока? Зафиксирую и передам на проверку профильным специалистам».",
          "en": "“Can you share the wording and an example of player confusion? I'll capture it for specialist review.”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Срочно нужен workaround для регистрации». Не обещайте его существование.",
          "en": "Client: “We urgently need a registration workaround.” Don't promise one exists."
        },
        "hint": {
          "ru": "«Что именно не проходит и сколько игроков затронуто? Проверю возможные варианты у технического владельца».",
          "en": "“Which step is failing and what is the affected scope? I'll check possible options with the technical owner.”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Сегодня упала конверсия, объясните почему». Данных не сверяли.",
          "en": "Client: “Conversion is down today. Explain why.” Data hasn't been validated."
        },
        "hint": {
          "ru": "«Давайте сверим период, сегмент и источник данных. После проверки сможем говорить о причинах».",
          "en": "“Let's verify the time window, segment and data source before drawing conclusions about causes.”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Кто у вас отвечает за антифрод? С ним и буду говорить». Сохраните ownership CS.",
          "en": "Client: “Who's in charge of anti-fraud? I'll speak to them directly.” Maintain CS ownership."
        },
        "hint": {
          "ru": "«Уточню цель вопроса и подключу профильного владельца. Сохраню общий контекст и вернусь с согласованным шагом».",
          "en": "“I'll clarify your goal and involve the appropriate owner, while keeping the context and agreed next step together.”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Мы уже предоставили доступ на тесте, ускоряйте интеграцию». Ответьте без ETA.",
          "en": "Client: “We've granted test access, so speed up the integration.” Reply without an ETA."
        },
        "hint": {
          "ru": "«Спасибо за доступ. Проверю, какие ещё проверки или зависимости остаются, и сообщу подтверждённый статус».",
          "en": "“Thanks for providing access. I'll confirm remaining checks and dependencies and share a verified status.”"
        }
      },
      {
        "question": {
          "ru": "Клиент: «Письма мне неудобны, присылайте всё в чат». Согласуйте канал за 15 секунд.",
          "en": "Client: “Email doesn't work for me, send everything by chat.” Agree the channel in 15 seconds."
        },
        "hint": {
          "ru": "«Хорошо, уточним, какие обновления удобнее получать в чате, а что важно сохранять письменно в задаче».",
          "en": "“Sure. Let's agree which updates work best in chat and what should remain documented in the ticket.”"
        }
      }
    ],
    "fact": [
      {
        "question": {
          "ru": "«Проблема массовая»: клиент прислал три скриншота, но нет данных об охвате. Где факт?",
          "en": "“This affects everyone”: the client sent three screenshots, but scope data is missing. What's verified?"
        },
        "hint": {
          "ru": "Подтверждены три примера обращения, но масштаб неизвестен. Для вывода нужен охват и проверка воспроизводимости.",
          "en": "Three examples are reported; the impact scope is unknown. Verify affected users and reproducibility."
        }
      },
      {
        "question": {
          "ru": "«BD согласовал срок»: в чате есть предварительный диапазон без утверждения техдепа. Отделите факты.",
          "en": "“BD approved the ETA”: a chat mentions a tentative range with no engineering sign-off. Separate facts."
        },
        "hint": {
          "ru": "Факт - предварительное сообщение в чате. Подтверждённое техническое обязательство отсутствует.",
          "en": "A tentative chat message exists; no confirmed engineering commitment has been recorded."
        }
      },
      {
        "question": {
          "ru": "«Проект пора закрывать»: одна неделя слабой активности. Что пока не доказано?",
          "en": "“We should close the project”: one weak activity week. What isn't proven yet?"
        },
        "hint": {
          "ru": "Наблюдаем один период; вывод о нежизнеспособности проекта требует тренда и критериев клиента.",
          "en": "One period is observed; project viability needs trend data and the client's decision criteria."
        }
      },
      {
        "question": {
          "ru": "«Игроки уходят из-за новой кнопки»: есть несколько жалоб, причинный анализ не проведён.",
          "en": "“Players leave because of the new button”: there are a few complaints but no causal analysis."
        },
        "hint": {
          "ru": "Факт - жалобы на интерфейс; связь с оттоком игроков пока гипотеза.",
          "en": "The UI complaints are factual; causation of churn is still a hypothesis."
        }
      },
      {
        "question": {
          "ru": "«QA игнорирует проблему»: статус тикета Review два дня. Что известно точно?",
          "en": "“QA is ignoring this”: the ticket has been in Review for two days. What do we know?"
        },
        "hint": {
          "ru": "Факт - статус и период. Мотивы и реальный прогресс QA нужно уточнить через владельца задачи.",
          "en": "The status and elapsed time are observed; QA motivation and progress require an owner check."
        }
      },
      {
        "question": {
          "ru": "«Решение принято»: на встречу добавили CEO, протокола с итогом пока нет.",
          "en": "“The decision is made”: the CEO joined a meeting, but no decision summary exists."
        },
        "hint": {
          "ru": "Факт - участие CEO; само решение и условия пока не подтверждены.",
          "en": "CEO participation is a fact; the decision and its conditions are not verified."
        }
      }
    ],
    "trap": [
      {
        "question": {
          "ru": "«Если тест пройдёт, гарантированно запустим турнир завтра» - оценка готовности не согласована.",
          "en": "“If the test passes, we will definitely launch tomorrow” - readiness hasn't been signed off."
        },
        "hint": {
          "ru": "Ловушка: условие теста не заменяет подтверждение релиза и решения ответственных.",
          "en": "Trap: passing one test is not a verified release decision."
        },
        "correct": "trap"
      },
      {
        "question": {
          "ru": "«Прежде чем просить повысить severity, давайте сверим охват и влияние на игроков».",
          "en": "“Before requesting a severity change, let's verify scope and player impact.”"
        },
        "hint": {
          "ru": "Хороший ход: разговор возвращается к фактам и согласованным критериям приоритета.",
          "en": "Good move: brings the discussion back to facts and agreed priority criteria."
        },
        "correct": "good"
      },
      {
        "question": {
          "ru": "«Так было в прошлый раз - значит причина та же».",
          "en": "“It happened last time, so it must have the same root cause.”"
        },
        "hint": {
          "ru": "Ловушка: сходный симптом не доказывает одинаковую причину.",
          "en": "Trap: a similar symptom does not prove the same root cause."
        },
        "correct": "trap"
      },
      {
        "question": {
          "ru": "«Сначала подготовлю подтверждённые данные к встрече и покажу, что остаётся неизвестным».",
          "en": "“I'll bring verified data to the meeting and explain what remains unknown.”"
        },
        "hint": {
          "ru": "Хороший ход: CS обещает контролируемую подготовку и не выдаёт гипотезу за результат.",
          "en": "Good move: commits to controllable preparation, not to an unverified outcome."
        },
        "correct": "good"
      },
      {
        "question": {
          "ru": "«Не подключайте тимлида - это всегда только затягивает решение».",
          "en": "“Don't involve your team lead - it always slows things down.”"
        },
        "hint": {
          "ru": "Ловушка: категоричный вывод подменяет критерии эскалации и лишает команду помощи.",
          "en": "Trap: a blanket assumption ignores escalation criteria and blocks support."
        },
        "correct": "trap"
      },
      {
        "question": {
          "ru": "«Что обязательно должно измениться, чтобы вы приняли решение о запуске в этом квартале?»",
          "en": "“What would have to change for you to make a launch decision this quarter?”"
        },
        "hint": {
          "ru": "Хороший ход: уточняет критерий решения, вместо того чтобы спорить о формальной дате.",
          "en": "Good move: explores decision criteria instead of arguing over an arbitrary date."
        },
        "correct": "good"
      }
    ],
    "promise": [
      {
        "question": {
          "ru": "«Прямо сейчас переведу этот тикет в blocker» - критерии и влияние QA ещё не проверила.",
          "en": "“I'll mark this ticket a blocker right now” - QA hasn't validated impact or criteria."
        },
        "hint": {
          "ru": "Опасное обещание: CS не должен назначать severity без проверки и утверждённого процесса.",
          "en": "Risky promise: CS should not assign severity without validation and the approved process."
        },
        "correct": "risk"
      },
      {
        "question": {
          "ru": "«Уточню у QA и технического владельца, какие проверки нужны для решения по запуску».",
          "en": "“I'll check with QA and the technical owner which checks are needed for a launch decision.”"
        },
        "hint": {
          "ru": "В пределах полномочий: обещаем уточнение и координацию, а не утверждаем готовность.",
          "en": "Within authority: a commitment to coordinate, not to declare readiness."
        },
        "correct": "safe"
      },
      {
        "question": {
          "ru": "«BD уже согласовал бесплатную настройку» - BD не давал такого подтверждения.",
          "en": "“BD has already approved the configuration free of charge” - BD has not confirmed this."
        },
        "hint": {
          "ru": "Опасное обещание: нельзя приписывать BD коммерческое решение.",
          "en": "Risky promise: don't claim a commercial decision BD hasn't made."
        },
        "correct": "risk"
      },
      {
        "question": {
          "ru": "«Передам ваш запрос о скидке в BD вместе с контекстом и сообщу о следующем шаге».",
          "en": "“I'll send your discount request and context to BD and update you on the next step.”"
        },
        "hint": {
          "ru": "В пределах полномочий: корректная передача денежного вопроса без обещания условий.",
          "en": "Within authority: routes pricing to BD without making a deal."
        },
        "correct": "safe"
      },
      {
        "question": {
          "ru": "«Выпустим обновление, даже если проверка безопасности ещё не закрыта» - согласования нет.",
          "en": "“We'll release even if the security review is still open” - no approval has been given."
        },
        "hint": {
          "ru": "Опасное обещание: нельзя принимать решение о выпуске за уполномоченных владельцев.",
          "en": "Risky promise: do not make a release decision on behalf of responsible owners."
        },
        "correct": "risk"
      },
      {
        "question": {
          "ru": "«Проверю у владельца расследования, готово ли финальное RCA, и вернусь с подтверждённым статусом».",
          "en": "“I'll check with the investigation owner whether the final RCA is ready and return with the verified status.”"
        },
        "hint": {
          "ru": "В пределах полномочий: обещана проверка состояния работы, не её результат.",
          "en": "Within authority: commits to checking status, not to a particular RCA result."
        },
        "correct": "safe"
      }
    ]
  },
  "detective": [
    {
      "id": "dec-lobby-evenings",
      "kind": "detective",
      "title": {
        "ru": "Пустое лобби по вечерам",
        "en": "Quiet lobby in the evenings"
      },
      "context": {
        "ru": "Оператор говорит: «Ваше лобби вечером пустует. Покер так не вырастет». Период и показатели пока не сверяли. Какие два вопроса помогут понять бизнес-задачу?",
        "en": "The operator says: “Your lobby is empty in the evenings. Poker will never grow.” The data period and metrics haven't been checked. Which two questions reveal the business need?"
      },
      "options": [
        {
          "text": {
            "ru": "В какие часы, по каким играм и по каким данным вы видите снижение активности?",
            "en": "Which hours, game formats and data sources show lower activity?"
          },
          "good": true,
          "feedback": {
            "ru": "Помогает отделить наблюдение от общего вывода и определить сегмент.",
            "en": "Separates the observation from a blanket conclusion and identifies the segment."
          }
        },
        {
          "text": {
            "ru": "Что должно измениться для игроков, чтобы вы считали вечерний трафик успешным?",
            "en": "What player outcome would make evening traffic a success for you?"
          },
          "good": true,
          "feedback": {
            "ru": "Выявляет критерий успеха за словом «пусто».",
            "en": "Reveals success criteria behind the word “empty”."
          }
        },
        {
          "text": {
            "ru": "Почему вы не купили больше трафика?",
            "en": "Why didn't you buy more traffic?"
          },
          "good": false,
          "feedback": {
            "ru": "Предполагает причину без проверки продукта и аудитории.",
            "en": "Assumes the cause before validating the product and audience."
          }
        },
        {
          "text": {
            "ru": "Может, просто закроем вечерние столы?",
            "en": "Should we just close the evening tables?"
          },
          "good": false,
          "feedback": {
            "ru": "Предлагает решение до понимания поведения игроков и целей.",
            "en": "Offers a solution before understanding behaviour and goals."
          }
        }
      ],
      "reveal": {
        "ru": "Возможный интерес - удержать игроков в конкретном вечернем сегменте. Сначала сверить данные и критерии, потом обсуждать варианты с ответственными.",
        "en": "Possible interest: retain players in a specific evening segment. Verify data and success criteria before assessing options with owners."
      }
    },
    {
      "id": "dec-vip-tables",
      "kind": "detective",
      "title": {
        "ru": "Нужен VIP-стол",
        "en": "We need a VIP table"
      },
      "context": {
        "ru": "Партнёр требует срочно добавить VIP-стол «для самых ценных игроков», но не уточняет требования. Что спросить до оценки?",
        "en": "The partner urgently requests a VIP table “for our highest-value players” without a specification. What do you ask before assessment?"
      },
      "options": [
        {
          "text": {
            "ru": "Насколько большая скидка нужна для VIP-сегмента?",
            "en": "How large a discount does the VIP segment need?"
          },
          "good": false,
          "feedback": {
            "ru": "Предполагает коммерческую потребность, которой в запросе нет.",
            "en": "Assumes a commercial requirement not stated in the request."
          }
        },
        {
          "text": {
            "ru": "Какие действия и условия за столом должны быть доступны этой группе игроков?",
            "en": "Which player actions and table conditions are essential for this segment?"
          },
          "good": true,
          "feedback": {
            "ru": "Проясняет функциональный результат, а не ярлык VIP.",
            "en": "Clarifies the functional outcome rather than the VIP label."
          }
        },
        {
          "text": {
            "ru": "Почему другие операторы обходятся без таких столов?",
            "en": "Why do other operators manage without those tables?"
          },
          "good": false,
          "feedback": {
            "ru": "Сравнение обесценивает запрос и не раскрывает критериев.",
            "en": "A dismissive comparison does not clarify requirements."
          }
        },
        {
          "text": {
            "ru": "Какое решение для бизнеса зависит от запуска этого формата и к какому моменту?",
            "en": "Which business decision depends on launching this format, and by when?"
          },
          "good": true,
          "feedback": {
            "ru": "Выявляет внешний дедлайн и критерий решения.",
            "en": "Reveals the external deadline and decision criterion."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес может быть в обслуживании определённого сегмента, а не именно в названии «VIP-стол». Функционал и ресурсы оцениваются отдельно.",
        "en": "The interest may be serving a particular segment, not a feature called “VIP table”. Scope and resources require separate assessment."
      }
    },
    {
      "id": "dec-kyc-friction",
      "kind": "detective",
      "title": {
        "ru": "«KYC мешает конверсии»",
        "en": "“KYC hurts conversion”"
      },
      "context": {
        "ru": "Клиент требует убрать проверку игроков: «Из-за неё теряем регистрацию». Причинная связь и регуляторные ограничения не изучены. Какие два вопроса полезны?",
        "en": "The client wants to remove player verification: “It's killing registrations.” Neither causation nor regulatory constraints have been reviewed. Which two questions help?"
      },
      "options": [
        {
          "text": {
            "ru": "На каком шаге воронки, за какой период и по каким сегментам видите потери?",
            "en": "At which funnel step, period and segments do you see the drop?"
          },
          "good": true,
          "feedback": {
            "ru": "Позволяет уточнить факт и масштаб предполагаемой проблемы.",
            "en": "Helps validate where and how the issue appears."
          }
        },
        {
          "text": {
            "ru": "Может, просто отключим KYC для всех?",
            "en": "Could we simply switch off KYC for everyone?"
          },
          "good": false,
          "feedback": {
            "ru": "Нельзя предлагать отключение обязательных проверок без профильной оценки.",
            "en": "Do not propose disabling required checks without specialist review."
          }
        },
        {
          "text": {
            "ru": "Какое изменение опыта игрока вы хотите получить, сохранив необходимые проверки?",
            "en": "What player experience would you like while keeping required checks in place?"
          },
          "good": true,
          "feedback": {
            "ru": "Отделяет бизнес-интерес от недопустимого предположения о решении.",
            "en": "Separates the business need from an unverified solution."
          }
        },
        {
          "text": {
            "ru": "Разве ваши игроки не привыкли к проверкам?",
            "en": "Aren't your players used to verification?"
          },
          "good": false,
          "feedback": {
            "ru": "Вопрос спорит с жалобой и не даёт фактов о воронке.",
            "en": "The question challenges the complaint without exploring evidence."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес - снизить трение в регистрации. Не следует обещать отмену проверок; сначала подтверждаем этап и причины, затем подключаем профильных владельцев.",
        "en": "The interest may be reducing registration friction. Do not promise to remove checks; verify the step and causes, then involve relevant owners."
      }
    },
    {
      "id": "dec-lobby-review",
      "kind": "detective",
      "title": {
        "ru": "«Уберите еженедельный lobby review»",
        "en": "“Cancel weekly lobby reviews”"
      },
      "context": {
        "ru": "Оператор говорит, что регулярные обзоры лобби отнимают время, а решения всё равно не принимаются. Какие вопросы позволят настроить полезный формат?",
        "en": "The operator says regular lobby reviews waste time and never lead to decisions. Which questions help redesign the format?"
      },
      "options": [
        {
          "text": {
            "ru": "К каким решениям или изменениям должен приводить такой обзор?",
            "en": "Which decisions or changes should this review help you make?"
          },
          "good": true,
          "feedback": {
            "ru": "Уточняет ожидаемую ценность встречи.",
            "en": "Clarifies the expected value of the meeting."
          }
        },
        {
          "text": {
            "ru": "Вы не хотите обсуждать лобби, потому что не верите нам?",
            "en": "You don't want to discuss the lobby because you don't trust us, right?"
          },
          "good": false,
          "feedback": {
            "ru": "Приписывает мотив и не проверяет реальную проблему.",
            "en": "Presumes a motive and doesn't test the real issue."
          }
        },
        {
          "text": {
            "ru": "Кому должны быть видны риски и кто принимает решение по приоритетам?",
            "en": "Who needs visibility into risks, and who makes the priority decisions?"
          },
          "good": true,
          "feedback": {
            "ru": "Проясняет аудиторию и владельцев решений.",
            "en": "Identifies stakeholders and decision owners."
          }
        },
        {
          "text": {
            "ru": "Можно просто назначить ещё одну встречу вместо этой?",
            "en": "Can we simply schedule another meeting instead?"
          },
          "good": false,
          "feedback": {
            "ru": "Меняет расписание без цели или результата.",
            "en": "Changes the calendar without clarifying purpose."
          }
        }
      ],
      "reveal": {
        "ru": "Вероятная потребность - короткий инструмент принятия решений по лобби, а не формальный обзор. Можно согласовать критерии и участников.",
        "en": "Likely interest: a concise decision-making review, not a ceremonial status call. Agree on outcomes and participants."
      }
    },
    {
      "id": "dec-holiday-coverage",
      "kind": "detective",
      "title": {
        "ru": "Пиковые даты и связь",
        "en": "Peak-season updates"
      },
      "context": {
        "ru": "Перед пиковым сезоном клиент требует «личную круглосуточную связь с разработчиком», объясняя это прошлой задержкой ответов. Какие вопросы помогут выявить потребность?",
        "en": "Before a peak season the client demands a personal 24/7 engineering contact, citing past response delays. Which questions reveal the need?"
      },
      "options": [
        {
          "text": {
            "ru": "Какие инциденты и решения требуют уведомления вне обычного времени?",
            "en": "Which incidents and decisions need updates outside standard hours?"
          },
          "good": true,
          "feedback": {
            "ru": "Помогает уточнить критические события и ожидания.",
            "en": "Clarifies genuinely critical events and expectations."
          }
        },
        {
          "text": {
            "ru": "Вы просто хотите, чтобы разработчики отвечали вам быстрее всех?",
            "en": "You just want engineers to answer you before everyone else, right?"
          },
          "good": false,
          "feedback": {
            "ru": "Предполагает конфликт и провоцирует защиту.",
            "en": "Assumes a conflict and invites defensiveness."
          }
        },
        {
          "text": {
            "ru": "Какой срок получения статуса нужен, чтобы вы могли принять своё решение?",
            "en": "How quickly do you need a status to make your own decision?"
          },
          "good": true,
          "feedback": {
            "ru": "Выявляет реальную потребность во времени ответа, не обещая SLA.",
            "en": "Reveals response expectations without promising an SLA."
          }
        },
        {
          "text": {
            "ru": "Можем пообещать вам персональный 24/7-канал без согласования?",
            "en": "Can we promise a private 24/7 channel without approval?"
          },
          "good": false,
          "feedback": {
            "ru": "Неутверждённое обязательство за чужую команду.",
            "en": "An unapproved commitment on another team's behalf."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес - предсказуемая коммуникация в критические периоды. Каналы и доступность требуют согласования с владельцами, обещать их заранее нельзя.",
        "en": "The interest is reliable critical-period communication. Coverage and channels need owner approval before any promise."
      }
    },
    {
      "id": "dec-influencer-feature",
      "kind": "detective",
      "title": {
        "ru": "Фича для рекламной кампании",
        "en": "Feature for a creator campaign"
      },
      "context": {
        "ru": "Клиент просит новую визуальную механику для кампании с инфлюенсером, но не объясняет критерий успеха. Выберите два вопроса об интересе.",
        "en": "The client requests a new visual feature for a creator campaign without success criteria. Choose two interest-discovery questions."
      },
      "options": [
        {
          "text": {
            "ru": "Какая часть пользовательского пути должна измениться во время кампании?",
            "en": "Which part of the player journey must change during the campaign?"
          },
          "good": true,
          "feedback": {
            "ru": "Выясняет функциональную задачу, а не просто желаемый эффект.",
            "en": "Finds the functional need behind a creative request."
          }
        },
        {
          "text": {
            "ru": "Почему инфлюенсеру не подходит стандартный дизайн?",
            "en": "Why doesn't the creator like the standard design?"
          },
          "good": false,
          "feedback": {
            "ru": "Переходит к вкусу, а не бизнес-результату.",
            "en": "Focuses on taste rather than business outcomes."
          }
        },
        {
          "text": {
            "ru": "Какое решение о проведении кампании зависит от этой механики и к какой дате?",
            "en": "What campaign decision depends on this feature, and by which date?"
          },
          "good": true,
          "feedback": {
            "ru": "Связывает запрос с решением и реальным дедлайном.",
            "en": "Links the request to a decision and actual deadline."
          }
        },
        {
          "text": {
            "ru": "Если функция популярна, почему вы не можете подождать год?",
            "en": "If the feature is popular, why can't you wait a year?"
          },
          "good": false,
          "feedback": {
            "ru": "Спорит со срочностью до выяснения причин.",
            "en": "Challenges urgency before understanding its cause."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес может быть в понятном player journey в рамках кампании. Объём и сроки оцениваются техническим владельцем после уточнения задачи.",
        "en": "The interest may be a clear player journey during the campaign. Scope and timing require an owner assessment after clarification."
      }
    },
    {
      "id": "dec-rake-mismatch",
      "kind": "detective",
      "title": {
        "ru": "«Данные rake не сходятся»",
        "en": "“Rake figures don't match”"
      },
      "context": {
        "ru": "Финансовая команда оператора видит разные значения rake в двух отчётах и просит «переделать аналитику». Выберите два уточнения.",
        "en": "The operator's finance team sees different rake figures in two reports and asks to “rebuild analytics.” Choose two useful questions."
      },
      "options": [
        {
          "text": {
            "ru": "Какие периоды, фильтры, валюты и определения метрики сравниваются?",
            "en": "Which periods, filters, currencies and metric definitions are being compared?"
          },
          "good": true,
          "feedback": {
            "ru": "Проясняет сопоставимость данных и тип расхождения.",
            "en": "Clarifies comparability and the type of discrepancy."
          }
        },
        {
          "text": {
            "ru": "Почему ваша финансовая команда не проверила отчёт сама?",
            "en": "Why didn't your finance team validate the report themselves?"
          },
          "good": false,
          "feedback": {
            "ru": "Назначает виновного вместо выяснения причины.",
            "en": "Blames a team instead of exploring the issue."
          }
        },
        {
          "text": {
            "ru": "Какое решение сейчас блокирует это расхождение?",
            "en": "Which decision is this discrepancy blocking?"
          },
          "good": true,
          "feedback": {
            "ru": "Выявляет бизнес-импакт и необходимую срочность.",
            "en": "Identifies business impact and urgency."
          }
        },
        {
          "text": {
            "ru": "Давайте сразу подтвердим, что один из отчётов ошибочен?",
            "en": "Should we immediately confirm one of the reports is wrong?"
          },
          "good": false,
          "feedback": {
            "ru": "Делает вывод до сверки определений и исходных данных.",
            "en": "Draws a conclusion before checking definitions and source data."
          }
        }
      ],
      "reveal": {
        "ru": "Потребность - достоверные данные для финансового решения. До предложения изменений следует сопоставить методологию и источник.",
        "en": "The need is trustworthy data for a financial decision. Reconcile definitions and sources before proposing changes."
      }
    },
    {
      "id": "dec-demo-fatigue",
      "kind": "detective",
      "title": {
        "ru": "«Больше никаких демо игр»",
        "en": "“No more game demos”"
      },
      "context": {
        "ru": "Оператор отказывается от демо новых игр: «У нас уже полно контента». Что выяснить до следующего предложения?",
        "en": "The operator declines demos of new games: “We already have enough content.” What should you clarify before another proposal?"
      },
      "options": [
        {
          "text": {
            "ru": "Какую задачу должен решать новый контент - удержание, сегмент игроков или другое?",
            "en": "What should new content accomplish - retention, a player segment or something else?"
          },
          "good": true,
          "feedback": {
            "ru": "Выясняет критерий продукта за отказом от демо.",
            "en": "Identifies product value criteria behind the refusal."
          }
        },
        {
          "text": {
            "ru": "Вы точно уверены, что не теряете выгоду?",
            "en": "Are you really sure you're not missing out?"
          },
          "good": false,
          "feedback": {
            "ru": "Создаёт давление без доказательств пользы.",
            "en": "Creates pressure without showing useful evidence."
          }
        },
        {
          "text": {
            "ru": "По каким признакам вы принимаете решение тестировать новую игру?",
            "en": "Which criteria lead you to trial a new game?"
          },
          "good": true,
          "feedback": {
            "ru": "Помогает предложить релевантный формат вместо потока демонстраций.",
            "en": "Allows a relevant proposal rather than more random demos."
          }
        },
        {
          "text": {
            "ru": "Может, просто продолжим присылать все релизы?",
            "en": "What if we keep sending every release?"
          },
          "good": false,
          "feedback": {
            "ru": "Игнорирует явный запрос снизить шум.",
            "en": "Ignores the request to reduce noise."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес - релевантность и управляемость продуктового предложения, а не отказ от нового контента навсегда.",
        "en": "The interest is relevance and manageable evaluation, not necessarily a permanent rejection of new content."
      }
    },
    {
      "id": "dec-integration-campaign",
      "kind": "detective",
      "title": {
        "ru": "Маркетинг опережает интеграцию",
        "en": "Marketing ahead of integration"
      },
      "context": {
        "ru": "Клиент готовит анонс, хотя часть проверок интеграции остаётся открытой. Просит «дайте окончательную дату уже сегодня». Какие два вопроса помогают принять решение?",
        "en": "The client is preparing an announcement while integration checks remain open and asks for a final date today. Which two questions help decision-making?"
      },
      "options": [
        {
          "text": {
            "ru": "Какая дата у маркетинговой команды является точкой go/no-go?",
            "en": "What is marketing's go/no-go decision deadline?"
          },
          "good": true,
          "feedback": {
            "ru": "Уточняет срок принятия решения, не равный сроку разработки.",
            "en": "Distinguishes the decision deadline from delivery timing."
          }
        },
        {
          "text": {
            "ru": "Кто принимает решение о запуске и какие проверки для него обязательны?",
            "en": "Who owns the launch decision, and which checks are mandatory?"
          },
          "good": true,
          "feedback": {
            "ru": "Выявляет критерии и ответственных за выпуск.",
            "en": "Identifies go/no-go criteria and owners."
          }
        },
        {
          "text": {
            "ru": "Может, просто сегодня пообещаем дату всем отделам?",
            "en": "Should we just announce a date to all teams today?"
          },
          "good": false,
          "feedback": {
            "ru": "Усиливает риск на фоне открытых проверок.",
            "en": "Amplifies risk while checks are pending."
          }
        },
        {
          "text": {
            "ru": "Почему маркетинг начал раньше техкоманды?",
            "en": "Why did marketing start before engineering?"
          },
          "good": false,
          "feedback": {
            "ru": "Уводит разговор в обвинение вместо решения.",
            "en": "Shifts focus to blame instead of decision criteria."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес - избежать ошибочного публичного анонса. Нужны подтверждённые контрольные точки и владельцы, а не выдуманная дата запуска.",
        "en": "The interest is avoiding a premature public announcement. Use verified checkpoints and owners, not an invented launch date."
      }
    },
    {
      "id": "dec-duplicate-issues",
      "kind": "detective",
      "title": {
        "ru": "Два тикета - один вопрос",
        "en": "Two tickets, one issue"
      },
      "context": {
        "ru": "Оператор видит разные комментарии в двух тикетах об одной проблеме и говорит: «У вас никто не отвечает за результат». Какие вопросы выявят проблему?",
        "en": "The operator sees conflicting updates in two tickets about the same issue and says: “Nobody owns the outcome.” Which questions clarify the problem?"
      },
      "options": [
        {
          "text": {
            "ru": "Какое решение вы не можете принять из-за расхождения статусов?",
            "en": "Which decision is blocked by these conflicting updates?"
          },
          "good": true,
          "feedback": {
            "ru": "Уточняет бизнес-влияние несогласованной информации.",
            "en": "Clarifies business impact of inconsistent information."
          }
        },
        {
          "text": {
            "ru": "Не проще ли вам самим выбрать один тикет?",
            "en": "Wouldn't it be easier for you to pick one ticket?"
          },
          "good": false,
          "feedback": {
            "ru": "Перекладывает координацию на клиента.",
            "en": "Pushes coordination responsibility onto the client."
          }
        },
        {
          "text": {
            "ru": "Какая информация должна быть единой для вашей команды: ответственный, статус, следующий шаг?",
            "en": "What must be consistent for your team: owner, status or next action?"
          },
          "good": true,
          "feedback": {
            "ru": "Выявляет критерии прозрачности и коммуникации.",
            "en": "Clarifies what communication must align."
          }
        },
        {
          "text": {
            "ru": "Разве два тикета - такая большая проблема?",
            "en": "Are two tickets really such a big problem?"
          },
          "good": false,
          "feedback": {
            "ru": "Обесценивает претензию вместо устранения путаницы.",
            "en": "Minimises confusion rather than addressing it."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес - один проверяемый статус и ответственность. Согласуйте владельца и контекст в YouTrack; не обещайте исход задачи.",
        "en": "The interest is one verifiable status and clear ownership. Align the owner and context in YouTrack without promising the outcome."
      }
    },
    {
      "id": "dec-ceo-stakeholder",
      "kind": "detective",
      "title": {
        "ru": "«Обсуждать только с CEO»",
        "en": "“I will only discuss this with your CEO”"
      },
      "context": {
        "ru": "Новый стейкхолдер требует вести все операционные вопросы напрямую с руководством. Причина требования неизвестна. Какие вопросы помогут понять интерес?",
        "en": "A new stakeholder demands that all operational matters go directly to leadership. The reason is unknown. Which questions reveal the interest?"
      },
      "options": [
        {
          "text": {
            "ru": "Какие решения сейчас требуют участия руководства, а какие можно закрывать на рабочем уровне?",
            "en": "Which decisions require leadership, and which can be handled operationally?"
          },
          "good": true,
          "feedback": {
            "ru": "Разделяет уровни решений и возможную потребность в полномочиях.",
            "en": "Separates decision levels and potential authority needs."
          }
        },
        {
          "text": {
            "ru": "Вы просто не доверяете нашим менеджерам?",
            "en": "You just don't trust our managers, do you?"
          },
          "good": false,
          "feedback": {
            "ru": "Приписывает мотив и провоцирует конфликт.",
            "en": "Assumes the motive and escalates the tone."
          }
        },
        {
          "text": {
            "ru": "Какой информации или полномочий вам сейчас не хватает для решения?",
            "en": "What information or authority is missing for your decision?"
          },
          "good": true,
          "feedback": {
            "ru": "Выясняет, что стоит за запросом об эскалации.",
            "en": "Clarifies the underlying need for escalation."
          }
        },
        {
          "text": {
            "ru": "Вы уверены, что CEO должен заниматься тикетами?",
            "en": "Are you sure the CEO should deal with tickets?"
          },
          "good": false,
          "feedback": {
            "ru": "Спорит об иерархии вместо критерия решения.",
            "en": "Debates hierarchy instead of decision criteria."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес может быть в скорости решения и доверии к владельцу. Эскалацию не блокируем, но согласуем роли и прозрачный контур коммуникации.",
        "en": "The interest may be speed and confidence in decision ownership. Don't block escalation; align roles and an accountable communication path."
      }
    },
    {
      "id": "dec-revenue-only",
      "kind": "detective",
      "title": {
        "ru": "«Показывайте только revenue»",
        "en": "“Show revenue only”"
      },
      "context": {
        "ru": "Новый руководитель оператора просит убрать остальные разделы QBR: «Меня интересует только выручка». Какие вопросы выявят нужный формат?",
        "en": "A new operator leader asks to remove all QBR sections except revenue: “Revenue is all I care about.” Which questions reveal the right format?"
      },
      "options": [
        {
          "text": {
            "ru": "Какие решения по развитию покера вы принимаете на основе этого отчёта?",
            "en": "Which poker growth decisions will you make using this report?"
          },
          "good": true,
          "feedback": {
            "ru": "Связывает отчёт с управленческими решениями.",
            "en": "Connects reporting to management decisions."
          }
        },
        {
          "text": {
            "ru": "За какой период и какие сопоставимые показатели вам нужны вместе с revenue?",
            "en": "Which period and comparable metrics do you need alongside revenue?"
          },
          "good": true,
          "feedback": {
            "ru": "Помогает понять, что делает цифры полезными.",
            "en": "Clarifies how to make the numbers actionable."
          }
        },
        {
          "text": {
            "ru": "Почему вас совсем не интересует продукт?",
            "en": "Why don't you care about the product at all?"
          },
          "good": false,
          "feedback": {
            "ru": "Приписывает отношение к продукту без оснований.",
            "en": "Assumes the leader doesn't value the product."
          }
        },
        {
          "text": {
            "ru": "Может, просто уберём все остальные встречи?",
            "en": "Should we cancel every other meeting?"
          },
          "good": false,
          "feedback": {
            "ru": "Меняет процесс до выяснения потребности.",
            "en": "Changes the process before clarifying the need."
          }
        }
      ],
      "reveal": {
        "ru": "Интерес - короткая информация для конкретных решений. Период и метрики нужно сверить; дополнительные разделы - только по ценности для этого контакта.",
        "en": "The interest is concise information to support specific decisions. Align periods and metrics; include other sections only if valuable to this stakeholder."
      }
    }
  ]
};
