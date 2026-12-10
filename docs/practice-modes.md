# Новые форматы Дуэльного клуба / Dueling Club practice modes

**Scope:** internal EvenBetter Customer Success training only, not public AM Academy.
**Updated:** 2026-12-10.

## Start of the call / Разминка (5 min)

At the start of the group call, select a pack in the Warm-up tab and ask participants to answer out loud. Draw 1-3 cards; show the reference only after responses. Cards don't repeat until their pack resets.

Five bilingual warm-up packs with additional December cases (the older cases are preserved):
- «Исправь фразу CS» / Rewrite a CS reply
- «Ответ за 15 секунд» / 15-second response
- «Факт или интерпретация?» / Fact or interpretation?
- «Ловушка или хороший ход?» / Trap or good move? - participants choose a classification and get a short explanation.
- «Поймай опасное обещание» / Spot the risky promise - assess whether CS is exceeding its authority.

In **15-second response / Ответ за 15 секунд**, press Start on the standalone countdown (Pause/Reset available). It does not change the page's main scenario timer. Other packs provide contextual instructions. Avoid personal scoring, unverified launch dates, commercial promises or fabricated production states.

## Breakout rooms / Игровые режимы (23-minute structured session or free practice)

Each room has a client, CS and observer. **Игровые режимы / Game modes** offers Interest Detective and Chat Duel, along with Negotiation Quest (see `docs/quest-promise-hub.md`). Interest Detective now contains 24 fictional RU/EN cases and Chat Duel contains 12. Select **Start 3-round session** for a guided 23-minute flow, or use **New situation** for a free exercise. The observer guides the practice in the breakout room.

**23-minute suggested flow** (not a mandatory company-wide requirement):

| Stage | Minutes | Actions |
| --- | ---: | --- |
| Preparation | 3 | Assign roles, explain the rules and open the mode-specific instructions. |
| Round 1 | 5 | Draw a random case and practise. |
| Round 2 | 5 | Draw a second different case and practise. |
| Round 3 | 5 | Draw a third different case and practise. |
| In-room debrief | 3 | Use the three observer questions specifically for the selected mode. |
| Group debrief | 2 | Share key applied techniques on the main call - never publicly rank people. |

Use **Next stage** to advance through these steps. The header timer is preset to the stage's minutes **only when it is not already running**; press Start manually for each stage. The page never automatically sends Teams messages, moves breakout rooms or starts the timer. Do not advance to the next round until the current discussion has finished. The guided session uses three distinct cards from the 12-card deck; other cards remain available in free practice.

### Детектив интересов / Interest Detective
1. The team receives a client situation.
2. Choose **two** questions that reveal the actual interest, not just the client's position.
3. Click Review choices. Discuss why the questions clarify business decisions and why the alternatives don't.
4. Return to the group call and share the insight - not individual rankings.

### Чат-дуэль / Chat Duel
1. Read a provocative Teams-style customer message and verified facts.
2. Write a short CS response in the built-in text box. **It is not sent to a server**.
3. Reveal the observer checklist and a possible sample reply (not the only correct reply).
4. Discuss which technique worked, how obligations were handled and what to improve. No automated scoring.

## Debrief banks / Вопросы для разбора

Each game mode now has two separate RU/EN banks of three questions each. **In-room** questions are visible near the drawn case and focus on exactly how the chosen questions or written reply were used. **Main-call** questions appear in the existing debrief block and focus on transferable lessons, with no individual scoring. The eight original roleplay scenarios keep their own original per-scenario questions unchanged.

## Discussion after returning / Обсуждение после возвращения

Scenario mini-quizzes «Trap or good move?» are deliberately removed from the 8 scenarios; their observer checklists and common debrief questions remain. The main call focuses on:
- Which technique was tried and how it helped.
- Which assumption or interest changed after asking a question.
- What the group would try differently next time.

## Implementation / Технически

- `assets/warmup-deck.js`: independent packs, no-repeat draw, interactive Trap/Good buttons, answer references, instructions and separate 15-second countdown in the 15-second pack.
- `assets/game-modes.js`: Interest Detective and Chat Duel, session-only state (no network requests), mode-specific instructions, six-stage guided sessions and two question banks per mode.
- `assets/game-cases-extra.js`: previously added RU/EN cases for Detective and Chat Duel.
- `assets/practice-cases-2026-12.js`: +30 bilingual warm-up cards and +12 Interest Detective cases, loaded ahead of both decks. Total warm-up: 62 (12/12/12/12/14); Detective: 24; Chat Duel: 12. New cases mix with existing ones without repeats until reset.
- `assets/practice-modes.css`: scoped responsive layout.
- `index.html`: group warm-up replacement, new tab/panel, remove eight scenario mini-quizzes while retaining group debriefs; the **whole footer archive is collapsed by default** in one native details panel.
- Existing scenarios `s9` to `s16`, Theory, generator, timer, participant pairing, archives and Unexpected Twist remain in place.
- Default timer selection: Warm-up 5 minutes; Game modes 7 minutes; existing scenario timer phases preserved.

## Review checklist

- [ ] RU/EN toggle affects warm-up, Detective and Chat Duel.
- [ ] Warm-up has five packs with 12/12/12/12/14 cards, no repeats per pack until reset.
- [ ] Starting, pausing, completing and resetting the 15-second warm-up timer works without affecting the header timer; switching away or drawing the next question stops it.
- [ ] Trap/Good selection reveals an explanation and the controls reset on next card.
- [ ] Detective requires exactly two questions before revealing feedback.
- [ ] Chat Duel accepts text, shows a rubric after reveal, and never uploads responses.
- [ ] Interest Detective has 24 cases, Chat Duel 12; ensure no repeats until reset and all RU/EN feedback works.
- [ ] Guided session advances 3 min preparation, three 5 min rounds, 3 min room debrief and 2 min plenary; no repeated cases within the session; header timer never resets while running.
- [ ] Both game modes have separate mode-specific RU/EN observer prompts inside the room and on the main-call screen; original scenario-specific questions are unchanged.
- [ ] Entire footer archive is initially collapsed; opening it reveals all 12 historical scenarios, with individual entries still expandable.
- [ ] Existing 8 scenario panels, observer checklists, group discussions and Unexpected Twist still work.
- [ ] Warm-up 5min and Game modes 7min timer presets do not break 20min scenario phases.
- [ ] Browser visual smoke-test on desktop and mobile.

## Theory updates (10 Dec 2026)

The Theory tab includes two new collapsible guides: **CS authority boundaries** (engineering ETA and severity vs BD commercial terms, what CS can promise, safe follow-up) and **Negotiation Quest decisions** (position vs interest, LAER, objective criteria, approved concessions and recorded next step). The existing six primer cards and previous two workshop summary modules remain unchanged.

## Training sources

- `Карта CS.docx` (28.10.2026)
- `Переговоры в работе CS.pptx` (17.11.2026)
- `Чек-лист переговоров CS.docx` (27.10.2026)
- `Пассивная агрессия в работе.pptx` (version date not confirmed)

All roleplay examples are fictional training material; no production status or commercial terms are asserted.
