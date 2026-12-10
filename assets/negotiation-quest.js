(function(){
"use strict";
const QUESTS = [
  {
    "id": "scope",
    "title": {
      "ru": "Это баг или доработка?",
      "en": "Bug or new feature?"
    },
    "intro": {
      "ru": "Оператор требует бесплатно изменить логику турнирного лобби до турнира. По согласованному ТЗ это пока выглядит как новая функция. Оценка разработки не подтверждена.",
      "en": "An operator demands a free change to tournament-lobby logic before the event. The agreed specification suggests a new feature, and engineering has not confirmed an estimate."
    },
    "root": {
      "prompt": {
        "ru": "Заказчик: «Это баг, вы обязаны исправить бесплатно до турнира!» Как вы начнёте?",
        "en": "Client: “This is a bug. You must fix it free before the tournament!” How do you begin?"
      },
      "options": [
        {
          "text": {
            "ru": "Признаю важность турнира, уточню критичный сценарий и сверю запрос с ТЗ.",
            "en": "Acknowledge the tournament, clarify the critical player journey and check the agreed spec."
          },
          "consequence": {
            "ru": "Клиент объясняет: регистрация и таблица лидеров критичнее самой новой механики.",
            "en": "The client reveals registration and the leaderboard matter more than the proposed new mechanic."
          },
          "next": "discover",
          "risk": 0
        },
        {
          "text": {
            "ru": "Сразу скажу: по ТЗ это новая функция и бесплатно не будет.",
            "en": "Say immediately that the spec calls it a new feature and it won't be free."
          },
          "consequence": {
            "ru": "Клиент слышит отказ, возражает ещё резче и просит подключить руководство.",
            "en": "The client hears a refusal, pushes back and asks to involve leadership."
          },
          "next": "defend",
          "risk": 1
        },
        {
          "text": {
            "ru": "Чтобы снять напряжение, пообещаю бесплатное исправление до турнира.",
            "en": "Promise a free fix before the event to defuse tension."
          },
          "consequence": {
            "ru": "Клиент пересылает обещание своему директору и требует письменного подтверждения.",
            "en": "The client forwards your promise to the director and demands written confirmation."
          },
          "next": "promise",
          "risk": 2
        }
      ]
    },
    "second": {
      "discover": {
        "prompt": {
          "ru": "Теперь известен настоящий интерес клиента: турнир должен состояться. Что вы предложите проверить?",
          "en": "The real interest is now clear: the tournament must happen. What do you check next?"
        },
        "options": [
          {
            "text": {
              "ru": "Разделить минимально нужный функционал и новую механику; запросить оценку.",
              "en": "Separate minimum viable functionality from the new mechanic and request estimates."
            },
            "consequence": {
              "ru": "Клиент готов обсудить варианты при наличии проверенных зависимостей.",
              "en": "The client is willing to discuss options if dependencies are verified."
            },
            "next": "verify",
            "risk": 0
          },
          {
            "text": {
              "ru": "Предложить временную механику как уже работающий обходной путь.",
              "en": "Present an untested alternative as an available workaround."
            },
            "consequence": {
              "ru": "Клиент требует запустить обход в production без проверки QA.",
              "en": "The client demands that the untested workaround go live."
            },
            "next": "overreach",
            "risk": 2
          }
        ]
      },
      "defend": {
        "prompt": {
          "ru": "Клиент обвиняет CS в формализме и спрашивает, зачем вообще нужен AM. Ваш ход?",
          "en": "The client calls CS bureaucratic and questions the value of an AM. What next?"
        },
        "options": [
          {
            "text": {
              "ru": "Вернуться к интересам, признать риск для турнира и согласовать проверку сценариев.",
              "en": "Return to interests, acknowledge tournament impact and agree on a scenario review."
            },
            "consequence": {
              "ru": "Клиент снижает тон и описывает критерии запуска.",
              "en": "The client lowers their tone and describes the launch criteria."
            },
            "next": "verify",
            "risk": 0
          },
          {
            "text": {
              "ru": "Отправить клиента прямо к разработчику, чтобы они решили между собой.",
              "en": "Send the client directly to engineering to resolve it themselves."
            },
            "consequence": {
              "ru": "Контекст теряется между чатами, клиент получает противоречивые ответы.",
              "en": "Context fragments across chats, leaving the client with conflicting answers."
            },
            "next": "overreach",
            "risk": 1
          }
        ]
      },
      "promise": {
        "prompt": {
          "ru": "Вы уже обещали бесплатное исправление без согласований. Клиент просит подтвердить дату и цену. Что дальше?",
          "en": "You made an unapproved promise. The client now wants the date and price confirmed. What next?"
        },
        "options": [
          {
            "text": {
              "ru": "Скорректировать обещание: сроки и условия требуют проверки с техдепом и BD.",
              "en": "Correct the promise: dates need engineering confirmation, terms need BD."
            },
            "consequence": {
              "ru": "Клиент раздражён пересмотром слов, но понимает, кто подтвердит решение.",
              "en": "The client is unhappy about the correction but can see who must approve it."
            },
            "next": "verify",
            "risk": 1
          },
          {
            "text": {
              "ru": "Повторить обещание, чтобы не потерять лицо.",
              "en": "Repeat the promise to save face."
            },
            "consequence": {
              "ru": "Неподтверждённое обязательство усиливается, эскалация становится вероятнее.",
              "en": "The unverified commitment grows and escalation becomes more likely."
            },
            "next": "overreach",
            "risk": 2
          }
        ]
      }
    },
    "third": {
      "verify": {
        "prompt": {
          "ru": "Есть два пути дальнейшей работы, но нет проверенного ETA. Как завершите переговоры?",
          "en": "There are possible approaches but no verified ETA. How will you close?"
        },
        "options": [
          {
            "text": {
              "ru": "Согласовать владельцев проверки, факты в YouTrack и дату следующего статуса.",
              "en": "Agree on review owners, record evidence in YouTrack and set the next status checkpoint."
            },
            "consequence": {
              "ru": "Клиент получает прозрачный процесс и сохраняет право решить по турниру.",
              "en": "The client gets a transparent process and retains the tournament decision."
            },
            "next": "close",
            "risk": 0
          },
          {
            "text": {
              "ru": "Назвать вероятную дату выполнения как гарантированную.",
              "en": "Present a likely date as a guarantee."
            },
            "consequence": {
              "ru": "Клиент планирует турнир на основании неподтверждённого срока.",
              "en": "The client plans the event based on an unverified date."
            },
            "next": "risk",
            "risk": 2
          }
        ]
      },
      "overreach": {
        "prompt": {
          "ru": "Клиент видит противоречивые обещания и требует ответ от руководителя. Как выйти из ситуации?",
          "en": "The client sees contradictory commitments and asks for leadership. How do you respond?"
        },
        "options": [
          {
            "text": {
              "ru": "Признать расхождение, объединить факты и передать подтверждение владельцам.",
              "en": "Acknowledge the inconsistency, consolidate facts and refer confirmation to owners."
            },
            "consequence": {
              "ru": "Прозрачность частично восстанавливается, но доверие потребует времени.",
              "en": "Transparency begins to recover, but trust will take time."
            },
            "next": "close",
            "risk": 1
          },
          {
            "text": {
              "ru": "Обвинить QA/BD и закрыть обсуждение.",
              "en": "Blame QA/BD and end the discussion."
            },
            "consequence": {
              "ru": "Клиент теряет доверие к команде и требует формальной эскалации.",
              "en": "The client loses confidence and demands formal escalation."
            },
            "next": "risk",
            "risk": 2
          }
        ]
      }
    },
    "endings": [
      {
        "ru": "Управляемый следующий шаг: интерес выявлен, решения остаются у ответственных. На реальном проекте ещё нужно подтвердить оценки и сроки.",
        "en": "Controlled next step: the interest is clear and approvals remain with the owners. Real estimates and dates still require verification."
      },
      {
        "ru": "Часть доверия восстановлена, но противоречивые формулировки пришлось исправлять. Важно документировать договорённости.",
        "en": "Some trust was recovered, but earlier wording needed correction. Document the agreed next steps."
      },
      {
        "ru": "Слишком много неподтверждённых обязательств. Переговоры завершились ростом риска и необходимостью эскалации.",
        "en": "Too many unverified commitments. The exchange increased risk and now requires escalation."
      }
    ]
  },
  {
    "id": "incident",
    "title": {
      "ru": "Инцидент и требование компенсации",
      "en": "Incident and compensation request"
    },
    "intro": {
      "ru": "После недавнего сбоя оператор недоволен объяснением причины. Сейчас он требует гарантии отсутствия повторений и компенсацию; финальный RCA не готов.",
      "en": "After an incident, an operator dislikes the root-cause explanation. They demand a guarantee that it will never recur plus compensation; final RCA is not ready."
    },
    "root": {
      "prompt": {
        "ru": "Клиент: «Ваши заверения ничего не стоят. Верните потери и гарантируйте, что больше не повторится».",
        "en": "Client: “Your assurances mean nothing. Cover our losses and guarantee this never happens again.”"
      },
      "options": [
        {
          "text": {
            "ru": "Признать влияние, отделить подтверждённое от гипотез и обсудить критерии доверия.",
            "en": "Acknowledge impact, distinguish facts from hypotheses and explore what would rebuild confidence."
          },
          "consequence": {
            "ru": "Клиент готов обсуждать конкретные проверки и отчётность.",
            "en": "The client is open to discussing checks and reporting."
          },
          "next": "explore",
          "risk": 0
        },
        {
          "text": {
            "ru": "Сказать, что виноваты инженеры и разбираться надо с ними.",
            "en": "Blame the engineers and direct the client to them."
          },
          "consequence": {
            "ru": "Клиент воспринимает команду как несогласованную и требует прямого контакта с CTO.",
            "en": "The client sees a fragmented organisation and demands the CTO."
          },
          "next": "blame",
          "risk": 1
        },
        {
          "text": {
            "ru": "Гарантировать отсутствие повторений и компенсацию за всё.",
            "en": "Guarantee no recurrence and full compensation."
          },
          "consequence": {
            "ru": "Клиент немедленно просит зафиксировать сумму и SLA письменно.",
            "en": "The client immediately requests the amount and SLA in writing."
          },
          "next": "overpromise",
          "risk": 2
        }
      ]
    },
    "second": {
      "explore": {
        "prompt": {
          "ru": "Клиент спрашивает, когда будет финальная причина и план предупреждения повторений. Проверенных дат нет.",
          "en": "The client asks when final RCA and preventive actions will be ready. No date has been confirmed."
        },
        "options": [
          {
            "text": {
              "ru": "Уточнить владельца расследования и согласовать следующий проверяемый статус.",
              "en": "Confirm the investigation owner and arrange the next verified update."
            },
            "consequence": {
              "ru": "Клиент согласен проверить выводы на следующей встрече.",
              "en": "The client agrees to review the findings at the next checkpoint."
            },
            "next": "grounded",
            "risk": 0
          },
          {
            "text": {
              "ru": "Сообщить предварительный RCA как окончательный.",
              "en": "Present preliminary RCA as final."
            },
            "consequence": {
              "ru": "Новые технические факты противоречат этому объяснению.",
              "en": "New technical evidence contradicts the explanation."
            },
            "next": "risky",
            "risk": 2
          }
        ]
      },
      "blame": {
        "prompt": {
          "ru": "После ваших слов инженер отказывается обсуждать вопрос напрямую, а клиент спрашивает, кто отвечает за коммуникацию.",
          "en": "After your comments, engineering refuses a direct exchange and the client asks who owns communication."
        },
        "options": [
          {
            "text": {
              "ru": "Взять ответственность за единый статус и задокументировать факты в задаче.",
              "en": "Own a unified update and document the verified facts in the ticket."
            },
            "consequence": {
              "ru": "Клиент готов вернуться к сути при прозрачном следующем шаге.",
              "en": "The client is open to returning to the facts with a clear next step."
            },
            "next": "grounded",
            "risk": 1
          },
          {
            "text": {
              "ru": "Переслать внутреннюю переписку с взаимными обвинениями.",
              "en": "Forward internal blame messages."
            },
            "consequence": {
              "ru": "Тон ухудшается, а причина инцидента всё ещё не ясна.",
              "en": "The tone deteriorates while the root cause remains unclear."
            },
            "next": "risky",
            "risk": 2
          }
        ]
      },
      "overpromise": {
        "prompt": {
          "ru": "Клиент просит официальную компенсацию, но BD ничего не согласовывал. Как отвечаете?",
          "en": "The client requests formal compensation, but BD has not approved any terms. What do you do?"
        },
        "options": [
          {
            "text": {
              "ru": "Исправить обещание и передать запрос BD, не обсуждая сумму.",
              "en": "Correct the commitment and route the compensation request to BD without amounts."
            },
            "consequence": {
              "ru": "Клиент разочарован, но теперь понимает, кто должен принять решение.",
              "en": "The client is disappointed but now knows who has approval authority."
            },
            "next": "grounded",
            "risk": 1
          },
          {
            "text": {
              "ru": "Самостоятельно подтвердить компенсацию повторно.",
              "en": "Confirm compensation again on your own."
            },
            "consequence": {
              "ru": "Риск коммерческого обязательства растёт.",
              "en": "Commercial exposure escalates."
            },
            "next": "risky",
            "risk": 2
          }
        ]
      }
    },
    "third": {
      "grounded": {
        "prompt": {
          "ru": "Клиент ждёт короткого follow-up. Каким будет итог?",
          "en": "The client expects a concise follow-up. How do you close?"
        },
        "options": [
          {
            "text": {
              "ru": "Подтверждённые факты, открытые вопросы, владельцы расследования и контрольная точка.",
              "en": "List verified facts, open questions, investigation owners and a checkpoint."
            },
            "consequence": {
              "ru": "Разговор завершается проверяемым планом без ложных гарантий.",
              "en": "The exchange ends with a verifiable plan and no false guarantees."
            },
            "next": "end",
            "risk": 0
          },
          {
            "text": {
              "ru": "Написать «ситуация полностью под контролем», не уточняя доказательства.",
              "en": "Say “everything is fully under control” without evidence."
            },
            "consequence": {
              "ru": "Клиент снова не верит формальным заверениям.",
              "en": "The client again rejects unsupported assurances."
            },
            "next": "bad",
            "risk": 1
          }
        ]
      },
      "risky": {
        "prompt": {
          "ru": "Возникла эскалация. Что отправите руководству и заказчику?",
          "en": "The issue has escalated. What will you send to leadership and the client?"
        },
        "options": [
          {
            "text": {
              "ru": "Хронологию подтверждённых фактов и корректирующие действия без обвинений.",
              "en": "A timeline of verified facts and corrective actions without blame."
            },
            "consequence": {
              "ru": "Эскалация становится предметной; доверие частично возвращается.",
              "en": "Escalation becomes actionable; confidence slowly begins to recover."
            },
            "next": "end",
            "risk": 1
          },
          {
            "text": {
              "ru": "Продолжить защищать неподтверждённую версию RCA.",
              "en": "Continue defending an unverified RCA."
            },
            "consequence": {
              "ru": "Расхождение усугубляется, доверие падает.",
              "en": "The inconsistency deepens and trust falls."
            },
            "next": "bad",
            "risk": 2
          }
        ]
      }
    },
    "endings": [
      {
        "ru": "Чёткие факты, RCA у технического владельца, деньги у BD, коммуникация у CS. Решения можно проверять.",
        "en": "Clear ownership: technical RCA with engineering, commercial terms with BD, communication with CS. Progress is verifiable."
      },
      {
        "ru": "Часть неверных обещаний пришлось корректировать, но работа с фактами помогла вернуть фокус.",
        "en": "Some commitments required correction, but focusing on evidence helped restore progress."
      },
      {
        "ru": "Необоснованные гарантии или обвинения ухудшили отношения и усилили эскалацию.",
        "en": "Unsupported assurances or blame damaged the relationship and escalated the dispute."
      }
    ]
  },
  {
    "id": "retention",
    "title": {
      "ru": "Клиент хочет закрыть покер",
      "en": "A client considers closing poker"
    },
    "intro": {
      "ru": "Оператор сообщает о возможном закрытии покерного направления. Проверенных BO-данных за последние недели на звонке нет, а прежний контакт недавно сменился.",
      "en": "The operator is considering shutting down its poker vertical. Verified recent BO data isn't available on this call, and the main contact has recently changed."
    },
    "root": {
      "prompt": {
        "ru": "Клиент: «Покер не оправдывает ожиданий. Давайте закрывать». Как начать?",
        "en": "Client: “Poker is not meeting expectations. Let's close it.” How do you begin?"
      },
      "options": [
        {
          "text": {
            "ru": "Выяснить, какие критерии лежат в основе решения, и признать право закрыть направление.",
            "en": "Explore decision criteria and acknowledge the client's right to close."
          },
          "consequence": {
            "ru": "Клиент раскрывает, что беспокоит маркетинговая окупаемость и недостаток понятных ориентиров.",
            "en": "The client says marketing ROI and lack of useful checkpoints are the main concerns."
          },
          "next": "listen",
          "risk": 0
        },
        {
          "text": {
            "ru": "Привести неподтверждённые цифры роста, чтобы удержать партнёра.",
            "en": "Quote unverified growth figures to retain the account."
          },
          "consequence": {
            "ru": "Клиент просит показать источник и теряет доверие к аргументации.",
            "en": "The client requests the source and loses faith in your evidence."
          },
          "next": "numbers",
          "risk": 2
        },
        {
          "text": {
            "ru": "Принять закрытие без вопросов, чтобы не давить.",
            "en": "Accept closure immediately without questions to avoid pressure."
          },
          "consequence": {
            "ru": "Клиент считает, что CS не заинтересован понять бизнес-контекст.",
            "en": "The client feels CS is not interested in understanding the business context."
          },
          "next": "exit",
          "risk": 1
        }
      ]
    },
    "second": {
      "listen": {
        "prompt": {
          "ru": "Клиент готов обсудить альтернативы закрытию, но не хочет пустых обещаний роста.",
          "en": "The client is open to alternatives but does not want empty growth promises."
        },
        "options": [
          {
            "text": {
              "ru": "Предложить ограниченный период проверки с конкретными критериями и владельцами.",
              "en": "Propose a bounded review period with clear criteria and owners."
            },
            "consequence": {
              "ru": "Клиент готов рассмотреть временную паузу с контрольной точкой.",
              "en": "The client may consider a pause with a checkpoint."
            },
            "next": "plan",
            "risk": 0
          },
          {
            "text": {
              "ru": "Пообещать конкретный рост выручки к следующему кварталу.",
              "en": "Promise specific revenue growth next quarter."
            },
            "consequence": {
              "ru": "Клиент требует гарантий и обоснования прогноза.",
              "en": "The client demands guarantees and forecast evidence."
            },
            "next": "pressure",
            "risk": 2
          }
        ]
      },
      "numbers": {
        "prompt": {
          "ru": "Ни один источник не подтверждает названный рост. Клиент считает цифры выдуманными.",
          "en": "No source confirms your growth claim. The client challenges the numbers."
        },
        "options": [
          {
            "text": {
              "ru": "Признать, что данные не подтверждены, и запросить проверку BO перед выводами.",
              "en": "Acknowledge the data gap and request BO verification before conclusions."
            },
            "consequence": {
              "ru": "Клиент соглашается сравнить подтверждённые показатели.",
              "en": "The client agrees to review verified figures."
            },
            "next": "plan",
            "risk": 1
          },
          {
            "text": {
              "ru": "Сослаться на «внутреннюю аналитику», не предоставляя оснований.",
              "en": "Claim “internal analytics” without supporting evidence."
            },
            "consequence": {
              "ru": "Клиент прекращает обсуждение альтернатив.",
              "en": "The client stops discussing alternatives."
            },
            "next": "pressure",
            "risk": 2
          }
        ]
      },
      "exit": {
        "prompt": {
          "ru": "Заказчик уточняет, что решение ещё не окончательное. Как использовать возможность?",
          "en": "The client clarifies the closure decision isn't final. What do you do?"
        },
        "options": [
          {
            "text": {
              "ru": "Задать вопрос об условиях, при которых пауза имела бы смысл.",
              "en": "Ask which conditions would make a temporary pause worthwhile."
            },
            "consequence": {
              "ru": "Клиент называет конкретные условия для будущего решения.",
              "en": "The client names concrete decision conditions."
            },
            "next": "plan",
            "risk": 0
          },
          {
            "text": {
              "ru": "Начать спорить, что закрывать покер неправильно.",
              "en": "Argue that closing poker is a mistake."
            },
            "consequence": {
              "ru": "Клиент закрывается и просит только технический план отключения.",
              "en": "The client disengages and asks only for shutdown logistics."
            },
            "next": "pressure",
            "risk": 1
          }
        ]
      }
    },
    "third": {
      "plan": {
        "prompt": {
          "ru": "Для решения нужна контрольная точка, но исходные метрики ещё не сверены. Как завершить?",
          "en": "A decision checkpoint is needed, but baseline metrics are unverified. How do you close?"
        },
        "options": [
          {
            "text": {
              "ru": "Договориться о проверке данных, владельцах действий и дате принятия решения.",
              "en": "Agree on data validation, action owners and a decision checkpoint."
            },
            "consequence": {
              "ru": "Заказчик сохраняет контроль над выбором между паузой и закрытием.",
              "en": "The client retains full control over the pause-or-close decision."
            },
            "next": "end",
            "risk": 0
          },
          {
            "text": {
              "ru": "Представить эксперимент как гарантированный способ роста.",
              "en": "Present the experiment as guaranteed growth."
            },
            "consequence": {
              "ru": "Клиент не готов принимать такой прогноз без доказательств.",
              "en": "The client rejects an evidence-free forecast."
            },
            "next": "bad",
            "risk": 2
          }
        ]
      },
      "pressure": {
        "prompt": {
          "ru": "Обсуждение стало напряжённым. Клиент просит короткое заключительное сообщение.",
          "en": "The conversation becomes tense. The client requests a concise final note."
        },
        "options": [
          {
            "text": {
              "ru": "Признать открытые вопросы, предложить проверяемый следующий шаг и уважать выбор клиента.",
              "en": "Acknowledge open questions, suggest a verifiable next step and respect the client's choice."
            },
            "consequence": {
              "ru": "Клиент согласен получить итог и вернуться к решению в контрольной точке.",
              "en": "The client agrees to receive a summary and revisit the decision."
            },
            "next": "end",
            "risk": 1
          },
          {
            "text": {
              "ru": "Снова пообещать рост, чтобы продавить отсрочку закрытия.",
              "en": "Repeat the growth promise to force a delay."
            },
            "consequence": {
              "ru": "Клиент воспринимает это как давление и закрывает обсуждение.",
              "en": "The client feels pressured and ends the discussion."
            },
            "next": "bad",
            "risk": 2
          }
        ]
      }
    },
    "endings": [
      {
        "ru": "Клиент сохраняет право выбора, а CS помогает принять его на основе фактов и проверяемых шагов.",
        "en": "The client retains choice; CS helps them decide using verified information and actionable checkpoints."
      },
      {
        "ru": "Разговор пришлось вернуть к фактам после ошибок в аргументации. Риск отношений остаётся.",
        "en": "The discussion needed to return to facts after misleading arguments. Relationship risk remains."
      },
      {
        "ru": "Давление и гарантии вместо анализа усилили решение о закрытии.",
        "en": "Pressure and guarantees rather than analysis hardened the client's closure decision."
      }
    ]
  }
];
const gameRoot=document.getElementById("gameModesLab");
if(!gameRoot)return;
const lang=()=>document.body.dataset.lang==="en"?"en":"ru";
const bi=(ru,en)=>{const fragment=document.createDocumentFragment();for(const [cl,value] of [["ru",ru],["en",en]]){const el=document.createElement("span");el.className=cl+"-only";el.textContent=value;fragment.append(el);}return fragment;};
const t=(ru,en)=>({ru,en});
const text=(el,v)=>el.replaceChildren(bi(v.ru,v.en));
const panel=document.createElement("section");
panel.id="negotiationQuest";
panel.className="pm-quest pm-session";
panel.hidden=true;
panel.innerHTML=[
 '<div class="pm-quest-top"><h3>🧭 <span class="ru-only">Переговорный квест</span><span class="en-only">Negotiation Quest</span></h3>',
 '<button type="button" class="pm-btn" id="questBack"><span class="ru-only">К Детективу / Чат-дуэли</span><span class="en-only">Back to Detective / Chat Duel</span></button></div>',
 '<p class="pm-hint"><span class="ru-only">Выберите кейс. Три решения CS меняют последующие реплики и последствия. Это не экзамен: разбираем выбор, а не считаем баллы.</span><span class="en-only">Choose a case. Three CS decisions change later replies and consequences. This is not a scored test: discuss your reasoning.</span></p>',
 '<div class="pm-switches" id="questCases"></div>',
 '<button type="button" class="pm-btn" id="questRestart">↺ <span class="ru-only">Начать заново</span><span class="en-only">Start again</span></button>',
 '<div id="questScene" class="pm-quest-scene" aria-live="polite"></div>'
].join("");
gameRoot.insertAdjacentElement("afterend",panel);
const scene=document.getElementById("questScene"),buttons=document.getElementById("questCases"),back=document.getElementById("questBack"),restart=document.getElementById("questRestart");
const switcher=gameRoot.querySelector(".pm-switches");
const openButton=document.createElement("button");
openButton.type="button";openButton.className="pm-category pm-quest-open";
openButton.append(document.createTextNode("🧭 "),bi("Переговорный квест","Negotiation Quest"));
switcher.append(openButton);
let selected=0, step=0, firstRoute="",secondRoute="",pending=null,history=[],risk=0;
function element(tag,className,content,parent){const item=document.createElement(tag);if(className)item.className=className;if(content)item.append(bi(content.ru,content.en));if(parent)parent.append(item);return item;}
function openQuest(){
 gameRoot.hidden=true;panel.hidden=false;
 window.scrollTo({top:panel.getBoundingClientRect().top+window.scrollY-120,behavior:"smooth"});
 render();
}
function closeQuest(){
 panel.hidden=true;gameRoot.hidden=false;
}
function resetCase(){step=0;firstRoute="";secondRoute="";pending=null;history=[];risk=0;render();}
function activeNode(){const c=QUESTS[selected];return step===0?c.root:step===1?c.second[firstRoute]:c.third[secondRoute];}
function render(){
 buttons.replaceChildren();
 QUESTS.forEach((c,i)=>{
  const b=document.createElement("button");b.type="button";b.className="pm-category";
  if(selected===i)b.classList.add("selected");
  b.setAttribute("aria-pressed",String(selected===i));
  b.append(bi(c.title.ru,c.title.en));
  b.addEventListener("click",()=>{selected=i;resetCase();});
  buttons.append(b);
 });
 scene.replaceChildren();
 const quest=QUESTS[selected];
 element("h4","pm-quest-title",quest.title,scene);
 element("p","pm-context",quest.intro,scene);
 if(step===3){
  element("h5","pm-quest-stage",t("Финал: что получилось","Outcome: what happened"),scene);
  const ending=risk<=1?quest.endings[0]:risk<=3?quest.endings[1]:quest.endings[2];
  element("p","pm-reference",ending,scene);
  element("h5","pm-quest-stage",t("Разбор решений","Review your decisions"),scene);
  history.forEach((h,i)=>{
   const item=element("div","pm-quest-history",null,scene);
   element("strong","",t("Ход "+(i+1),"Decision "+(i+1)),item);
   element("p","",h.choice,item);
   element("p","pm-context",h.consequence,item);
  });
  const debrief=element("div","pm-reference",null,scene);
  element("h4","",t("Наблюдателю и группе","Observer and group"),debrief);
  for(const prompt of [
    t("Какой ваш выбор изменил реакцию заказчика сильнее всего?","Which choice changed the client's response most?"),
    t("Какие факты, интересы или полномочия вы проверили - а какие предположили?","Which facts, interests and authorities did you verify, and which did you assume?"),
    t("Какой следующий шаг вы бы записали в YouTrack или follow-up?","What next step would you document in YouTrack or the follow-up?")
  ])element("p","pm-feedback",prompt,debrief);
  return;
 }
 const node=activeNode();if(!node)return;
 element("h5","pm-quest-stage",t("Ход "+(step+1)+" из 3","Decision "+(step+1)+" of 3"),scene);
 element("p","pm-quest-prompt",node.prompt,scene);
 if(pending!==null){
   const chosen=node.options[pending];
   const box=element("div","pm-reference",null,scene);
   element("h4","",t("Последствие вашего решения","Consequence of your decision"),box);
   element("p","",chosen.consequence,box);
   const continueButton=element("button","pm-btn pm-primary",t(step===2?"Завершить квест":"Продолжить переговоры",step===2?"Finish quest":"Continue conversation"),scene);
   continueButton.type="button";continueButton.addEventListener("click",()=>{
     history.push({choice:chosen.text,consequence:chosen.consequence});
     risk+=chosen.risk;
     if(step===0)firstRoute=chosen.next;
     if(step===1)secondRoute=chosen.next;
     step++;pending=null;render();
   });
 }else{
   // Random option positions, stable until the next decision; no score is displayed.
   const order=node.options.map((_,i)=>i);
   for(let i=order.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[order[i],order[j]]=[order[j],order[i]];}
   order.forEach(i=>{
     const option=node.options[i];
     const b=element("button","pm-option",option.text,scene);
     b.type="button";b.addEventListener("click",()=>{pending=i;render();});
   });
 }
}
openButton.addEventListener("click",openQuest);
back.addEventListener("click",closeQuest);
restart.addEventListener("click",resetCase);
window.DuelingQuest=Object.freeze({open:openQuest,close:closeQuest});
render();
})();
