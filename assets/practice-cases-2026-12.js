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
  "detective": []
};
