import type { LifeScenario } from "./types";

export const scenarios: LifeScenario[] = [
  {
    id: "marta-lisbon", name: { en: "Marta Silva", ru: "Марта Силва" }, age: 29,
    occupation: { en: "Hotel front-desk clerk", ru: "Администратор небольшого отеля" },
    location: { en: "Lisbon", ru: "Лиссабон" }, country: { en: "Portugal", ru: "Португалия" }, initials: "MS", currencySymbol: "€",
    introduction: {
      en: "A split shift, a rent payment due tomorrow, and a message she has not answered.",
      ru: "Разделённая смена, аренда завтра и сообщение, на которое она всё не отвечает."
    },
    context: [
      { en: "Shares a small apartment with her cousin", ru: "Снимает небольшую квартиру вместе с двоюродной сестрой" },
      { en: "Works at a family-run hotel near the old town", ru: "Работает в семейном отеле недалеко от старого города" },
      { en: "Sends a little money to her mother each month", ru: "Каждый месяц отправляет немного денег матери" }
    ],
    startEventId: "commute", moments: 5, initialState: { money: 64, energy: 78, timePressure: 22, trust: 50 },
    events: [
      { id: "commute", time: "07:18", title: { en: "The bus is already full", ru: "Автобус уже переполнен" },
        narrative: { en: "The morning bus pulls up with fogged windows. Marta can squeeze in, take the metro, or walk the steep final stretch.", ru: "Утренний автобус подъезжает с запотевшими окнами. Марта может втиснуться внутрь, поехать на метро или пройти последний крутой участок пешком." },
        detail: { en: "Her shift starts at 08:00. The manager has been strict about lateness this month.", ru: "Смена начинается в 08:00. В этом месяце управляющий особенно строго относится к опозданиям." },
        choices: [
          { id: "bus", label: { en: "Squeeze onto the bus", ru: "Попробовать втиснуться в автобус" }, consequence: { en: "She makes it aboard. It is crowded, but the ride is direct.", ru: "Она всё-таки заходит. Тесно, зато маршрут прямой." }, effects: { energy: -5, timePressure: -8 }, nextEventId: "reception" },
          { id: "metro", label: { en: "Take the metro", ru: "Поехать на метро" }, consequence: { en: "The metro costs more, but gives her a predictable arrival.", ru: "Метро обходится дороже, зато время прибытия предсказуемо." }, effects: { money: -2, energy: 2, timePressure: -12 }, nextEventId: "reception" },
          { id: "walk", label: { en: "Walk the last stretch", ru: "Пройти остаток пути пешком" }, consequence: { en: "She saves the fare, but reaches the hotel breathless and a few minutes late.", ru: "Она экономит на проезде, но приходит в отель запыхавшейся и на несколько минут позже." }, effects: { energy: -12, money: 1, timePressure: 12 }, nextEventId: "late-arrival" }
        ]
      },
      { id: "late-arrival", time: "08:07", title: { en: "A quiet note from the manager", ru: "Негромкое замечание управляющего" },
        narrative: { en: "The manager notices the time but says nothing in front of the guests. Later, he asks whether the commute has become a problem.", ru: "Управляющий замечает время, но не делает замечание при гостях. Позже он спрашивает, не стала ли дорога проблемой." },
        choices: [
          { id: "explain", label: { en: "Explain the bus route honestly", ru: "Честно объяснить ситуацию с автобусом" }, consequence: { en: "He listens, though he cannot promise to change the rota.", ru: "Он выслушивает её, хотя изменить расписание смен не обещает." }, effects: { trust: 4, timePressure: -2 }, nextEventId: "reception" },
          { id: "quiet", label: { en: "Apologise and get to work", ru: "Извиниться и вернуться к работе" }, consequence: { en: "The conversation ends quickly. The awkwardness stays with her.", ru: "Разговор быстро заканчивается. Неловкость остаётся с ней." }, effects: { energy: -2, trust: -2 }, nextEventId: "reception" }
        ]
      },
      { id: "reception", time: "09:42", title: { en: "A guest needs more than a room key", ru: "Гостю нужен не только ключ от номера" },
        narrative: { en: "A tired guest says their booking has disappeared. The lobby is filling up, and the phone will not stop ringing.", ru: "Уставший гость говорит, что его бронирование исчезло. Холл заполняется людьми, а телефон не умолкает." },
        detail: { en: "Marta can see the reservation in yesterday's email, but the hotel system is slow.", ru: "Марта видит подтверждение во вчерашней почте, но система отеля работает медленно." },
        choices: [
          { id: "help", label: { en: "Step aside and help them", ru: "Отойти в сторону и помочь гостю" }, consequence: { en: "She finds the email and gets the guest checked in. The queue grows, but the guest relaxes.", ru: "Она находит письмо и оформляет заселение. Очередь растёт, зато гость успокаивается." }, effects: { energy: -8, trust: 8, timePressure: 10 }, nextEventId: "lunch" },
          { id: "manager", label: { en: "Ask the manager to take over", ru: "Попросить управляющего вмешаться" }, consequence: { en: "The manager resolves it. Marta keeps the desk moving, but wonders how it looked.", ru: "Управляющий решает проблему. Марта продолжает обслуживать очередь, но думает, как это выглядело со стороны." }, effects: { energy: 1, trust: -2, timePressure: -5 }, nextEventId: "manager-followup" },
          { id: "temporary", label: { en: "Offer a temporary key", ru: "Выдать временный ключ" }, consequence: { en: "The guest can leave their bags. Marta promises to fix the booking after the rush.", ru: "Гость может оставить вещи. Марта обещает разобраться с бронированием после наплыва посетителей." }, effects: { energy: -3, trust: 3, timePressure: 3 }, nextEventId: "lunch" }
        ]
      },
      { id: "manager-followup", time: "11:26", title: { en: "A question behind the desk", ru: "Разговор за стойкой" },
        narrative: { en: "The manager asks Marta to walk him through what happened. He is not angry; he wants to know whether the booking system needs a better routine.", ru: "Управляющий просит Марту объяснить, что произошло. Он не злится — хочет понять, нужен ли новый порядок работы с бронированиями." },
        choices: [
          { id: "suggest", label: { en: "Suggest a shared booking checklist", ru: "Предложить общий чек-лист бронирований" }, consequence: { en: "He agrees to try a checklist on the next shift.", ru: "Он соглашается попробовать чек-лист на следующей смене." }, effects: { trust: 6, timePressure: -3 }, nextEventId: "lunch" },
          { id: "moveon", label: { en: "Keep it brief and return to the desk", ru: "Коротко ответить и вернуться к стойке" }, consequence: { en: "The moment passes. The old routine stays in place.", ru: "Разговор заканчивается. Прежний порядок остаётся без изменений." }, effects: { energy: 2 }, nextEventId: "lunch" }
        ]
      },
      { id: "lunch", time: "13:16", title: { en: "A short break and a long message", ru: "Короткий перерыв и длинное сообщение" },
        narrative: { en: "Marta sits outside with a sandwich. Her cousin says the electricity bill is higher than expected. Her mother has sent a voice note.", ru: "Марта садится с сэндвичем на улице. Двоюродная сестра пишет, что счёт за электричество оказался выше ожидаемого. Мать прислала голосовое сообщение." },
        detail: { en: "There is enough time to answer one properly before she goes back inside.", ru: "До возвращения на работу есть время полноценно ответить только на одно сообщение." },
        choices: [
          { id: "bill", label: { en: "Sort out the bill now", ru: "Сейчас разобраться со счётом" }, consequence: { en: "They agree to split the extra cost. It is not ideal, but there is no surprise later.", ru: "Они договариваются разделить дополнительные расходы. Не идеально, зато без сюрпризов позже." }, effects: { energy: -2, trust: 4, timePressure: -4 }, nextEventId: "evening" },
          { id: "mother", label: { en: "Listen to her mother's note", ru: "Послушать голосовое от матери" }, consequence: { en: "Her mother's voice lifts her mood. Marta promises to call tonight and sends a little money.", ru: "Голос матери поднимает ей настроение. Марта обещает позвонить вечером и отправляет немного денег." }, effects: { energy: 7, money: -4, trust: 4 }, nextEventId: "evening" },
          { id: "rest", label: { en: "Put the phone away and rest", ru: "Убрать телефон и отдохнуть" }, consequence: { en: "For fifteen minutes, nobody needs anything from her. The messages can wait.", ru: "Пятнадцать минут никому ничего от неё не нужно. Сообщения подождут." }, effects: { energy: 10, timePressure: 4 }, nextEventId: "evening" }
        ]
      },
      { id: "evening", time: "19:05", title: { en: "The day is not quite over", ru: "День ещё не совсем закончился" },
        narrative: { en: "Marta clocks out. A colleague asks if she can cover two hours tomorrow. Her feet hurt, and tomorrow was meant to be her day off.", ru: "Марта отмечает окончание смены. Коллега просит подменить его завтра на два часа. Ноги гудят, а завтра вообще-то должен был быть выходной." },
        detail: { en: "The extra hours would help with the bill, but she has been tired for weeks.", ru: "Дополнительные часы помогут со счётом, но она не высыпается уже несколько недель." },
        choices: [
          { id: "accept", label: { en: "Take the extra shift", ru: "Согласиться на дополнительную смену" }, consequence: { en: "She agrees. The money will help, though her next day off moves further away.", ru: "Она соглашается. Деньги пригодятся, но следующий выходной отодвигается." }, effects: { money: 24, energy: -12, timePressure: 8 }, nextEventId: null },
          { id: "decline", label: { en: "Protect her day off", ru: "Сохранить выходной" }, consequence: { en: "She says no politely. The colleague understands; the bill still needs planning.", ru: "Она вежливо отказывает. Коллега понимает, но со счётом всё равно придётся разбираться." }, effects: { energy: 8, trust: 2 }, nextEventId: null },
          { id: "negotiate", label: { en: "Offer a shorter shift", ru: "Предложить более короткую смену" }, consequence: { en: "They settle on one hour. It is a compromise, not a perfect solution.", ru: "Они договариваются на один час. Это компромисс, а не идеальное решение." }, effects: { money: 12, energy: -4, trust: 4 }, nextEventId: null }
        ]
      }
    ]
  },
  {
    id: "aarav-mumbai", name: { en: "Aarav Mehta", ru: "Аарав Мехта" }, age: 26,
    occupation: { en: "Junior quality analyst", ru: "Младший специалист по тестированию качества" },
    location: { en: "Mumbai", ru: "Мумбаи" }, country: { en: "India", ru: "Индия" }, initials: "AM", currencySymbol: "₹",
    introduction: { en: "A release is due today, his flatmate is moving out, and his family expects a call.", ru: "Сегодня релиз, сосед по квартире съезжает, а семья ждёт его звонка." },
    context: [
      { en: "Shares a rented flat with two colleagues", ru: "Снимает квартиру с двумя коллегами" },
      { en: "Works on a small software product team", ru: "Работает в небольшой команде разработки продукта" },
      { en: "Sends part of his salary home when he can", ru: "По возможности отправляет часть зарплаты семье" }
    ],
    startEventId: "train", moments: 5, initialState: { money: 118, energy: 72, timePressure: 34, trust: 48 },
    events: [
      { id: "train", time: "08:05", title: { en: "A platform full of people", ru: "Платформа, полная людей" },
        narrative: { en: "A local train arrives already crowded. Aarav has a review meeting at nine and a bug report he has not finished reading.", ru: "Приходит уже переполненная электричка. В девять у Аарава встреча по ревью, а отчёт об ошибке он ещё не дочитал." },
        choices: [
          { id: "board", label: { en: "Get on and read the report", ru: "Зайти и дочитать отчёт в пути" }, consequence: { en: "He gets a place near the door and spots one useful detail in the report.", ru: "Он встаёт у двери и замечает в отчёте одну важную деталь." }, effects: { energy: -6, timePressure: -8 }, nextEventId: "standup" },
          { id: "wait", label: { en: "Wait for the next train", ru: "Подождать следующую электричку" }, consequence: { en: "The ride is calmer, but the extra wait makes the morning tight.", ru: "Поездка проходит спокойнее, но ожидание делает утро напряжённым." }, effects: { energy: 3, timePressure: 10 }, nextEventId: "late-standup" },
          { id: "ride", label: { en: "Book a ride for the last stretch", ru: "Вызвать машину на последнюю часть пути" }, consequence: { en: "He reaches the office on time, spending money he had set aside for the week.", ru: "Он приезжает вовремя, потратив деньги, отложенные на неделю." }, effects: { money: -9, energy: 2, timePressure: -12 }, nextEventId: "standup" }
        ]
      },
      { id: "late-standup", time: "09:12", title: { en: "The meeting has started", ru: "Встреча уже началась" },
        narrative: { en: "Aarav joins the call a few minutes late. The team has already assigned the bug to someone else, but the product lead asks him to review the reproduction steps.", ru: "Аарав подключается на несколько минут позже. Ошибку уже поручили другому коллеге, но руководитель продукта просит его проверить шаги воспроизведения." },
        choices: [
          { id: "own", label: { en: "Own the delay and help", ru: "Признать опоздание и включиться в работу" }, consequence: { en: "The lead appreciates the directness and asks for a written update.", ru: "Руководитель ценит прямоту и просит прислать письменное обновление." }, effects: { trust: 5, timePressure: 2 }, nextEventId: "standup" },
          { id: "focus", label: { en: "Quietly investigate the bug", ru: "Молча заняться исследованием ошибки" }, consequence: { en: "He finds a useful clue before the meeting ends.", ru: "До конца встречи он находит полезную зацепку." }, effects: { energy: -3, trust: 1 }, nextEventId: "standup" }
        ]
      },
      { id: "standup", time: "10:35", title: { en: "One bug, two explanations", ru: "Одна ошибка и два объяснения" },
        narrative: { en: "The bug appears only for some users. A developer thinks it is a network issue; Aarav suspects an edge case in the new form.", ru: "Ошибка появляется только у части пользователей. Разработчик считает, что дело в сети; Аарав подозревает редкий сценарий в новой форме." },
        choices: [
          { id: "reproduce", label: { en: "Build a minimal reproduction", ru: "Собрать минимальный пример ошибки" }, consequence: { en: "The reproduction makes the issue clear, but costs him most of the morning.", ru: "Пример наглядно показывает проблему, но забирает почти всё утро." }, effects: { energy: -8, trust: 7, timePressure: 7 }, nextEventId: "lunch" },
          { id: "pair", label: { en: "Pair with the developer", ru: "Разобраться вместе с разработчиком" }, consequence: { en: "They find the issue together and agree on a small fix.", ru: "Они вместе находят проблему и договариваются о небольшом исправлении." }, effects: { energy: -4, trust: 5 }, nextEventId: "lunch" },
          { id: "document", label: { en: "Document both hypotheses", ru: "Зафиксировать обе гипотезы" }, consequence: { en: "The team can compare evidence later, but the release decision is delayed.", ru: "Команда сможет сравнить доказательства позже, но решение о релизе откладывается." }, effects: { energy: 1, timePressure: 8 }, nextEventId: "release-call" }
        ]
      },
      { id: "release-call", time: "12:10", title: { en: "A decision before lunch", ru: "Решение до обеда" },
        narrative: { en: "The product lead asks whether the release should go out. Aarav has enough evidence to explain the risk, not enough to be certain.", ru: "Руководитель продукта спрашивает, выпускать ли обновление. Данных хватает, чтобы объяснить риск, но не чтобы быть уверенным." },
        choices: [
          { id: "hold", label: { en: "Recommend a short hold", ru: "Предложить ненадолго задержать релиз" }, consequence: { en: "The team takes another hour to verify the issue.", ru: "Команда берёт ещё час на проверку." }, effects: { trust: 5, timePressure: 5 }, nextEventId: "lunch" },
          { id: "ship", label: { en: "Approve with monitoring", ru: "Одобрить релиз с наблюдением" }, consequence: { en: "The release goes out with a clear monitoring plan.", ru: "Релиз выходит с чётким планом мониторинга." }, effects: { trust: 2, timePressure: -5 }, nextEventId: "lunch" }
        ]
      },
      { id: "lunch", time: "14:05", title: { en: "A message from the flat", ru: "Сообщение из квартиры" },
        narrative: { en: "His flatmate says he has found a new place and will move out this weekend. The deposit and next month's rent need to be discussed.", ru: "Сосед пишет, что нашёл новое жильё и съедет в эти выходные. Нужно обсудить залог и оплату следующего месяца." },
        choices: [
          { id: "talk", label: { en: "Call and agree on the numbers", ru: "Позвонить и договориться о суммах" }, consequence: { en: "They make a clear plan. It is not cheap, but there are no surprises.", ru: "Они составляют понятный план. Недёшево, зато без неожиданностей." }, effects: { energy: -3, trust: 5, timePressure: -3 }, nextEventId: "family" },
          { id: "text", label: { en: "Ask for the details by message", ru: "Попросить прислать детали сообщением" }, consequence: { en: "He can return to work, though the conversation remains unfinished.", ru: "Он возвращается к работе, хотя разговор остаётся незавершённым." }, effects: { energy: 1, timePressure: 3 }, nextEventId: "family" },
          { id: "delay", label: { en: "Deal with it after the release", ru: "Вернуться к этому после релиза" }, consequence: { en: "The workday stays focused. The housing question waits in the background.", ru: "Рабочий день проходит собраннее. Вопрос жилья остаётся висеть в воздухе." }, effects: { energy: 3, timePressure: 5 }, nextEventId: "family" }
        ]
      },
      { id: "family", time: "20:20", title: { en: "The call he promised", ru: "Звонок, который он обещал" },
        narrative: { en: "His parents call after dinner. They ask how work is going and whether he can visit next month. Aarav is tired, but he has missed their calls twice this week.", ru: "Родители звонят после ужина. Спрашивают о работе и сможет ли он приехать в следующем месяце. Аарав устал, но уже дважды пропускал их звонки на этой неделе." },
        choices: [
          { id: "longcall", label: { en: "Stay on the phone and talk", ru: "Остаться на линии и поговорить" }, consequence: { en: "The call runs longer than planned. He feels closer to home.", ru: "Разговор затягивается. Он чувствует себя ближе к дому." }, effects: { energy: -4, trust: 8 }, nextEventId: null },
          { id: "schedule", label: { en: "Set a time for the weekend", ru: "Договориться о звонке на выходных" }, consequence: { en: "They understand. A proper conversation now has a place in the calendar.", ru: "Родители понимают. Для спокойного разговора теперь есть время в календаре." }, effects: { energy: 3, trust: 4 }, nextEventId: null }
        ]
      }
    ]
  },
  {
    id: "camila-recife", name: { en: "Camila Rocha", ru: "Камила Роша" }, age: 31,
    occupation: { en: "Freelance illustrator", ru: "Коммерческий иллюстратор на фрилансе" },
    location: { en: "Recife", ru: "Ресифи" }, country: { en: "Brazil", ru: "Бразилия" }, initials: "CR", currencySymbol: "R$",
    introduction: { en: "A client wants revisions, an invoice is overdue, and her younger brother needs a lift.", ru: "Клиент просит правки, оплата по счёту задерживается, а младшему брату нужна помощь с дорогой." },
    context: [
      { en: "Works from a small rented studio at home", ru: "Работает из небольшой домашней студии" },
      { en: "Balances several small client projects", ru: "Ведёт несколько небольших клиентских проектов" },
      { en: "Shares family responsibilities with her brother", ru: "Разделяет семейные обязанности с братом" }
    ],
    startEventId: "client", moments: 5, initialState: { money: 92, energy: 69, timePressure: 38, trust: 55 },
    events: [
      { id: "client", time: "08:40", title: { en: "The feedback arrived overnight", ru: "Отзыв пришёл ночью" },
        narrative: { en: "A client has sent a new list of revisions. Some are clear; others change the direction of the illustration. The invoice for the previous milestone is still unpaid.", ru: "Клиент прислал новый список правок. Часть понятна, но другие меняют направление иллюстрации. Счёт за предыдущий этап всё ещё не оплачен." },
        choices: [
          { id: "clarify", label: { en: "Ask which changes are essential", ru: "Уточнить, какие изменения обязательны" }, consequence: { en: "The client narrows the request. The scope is clearer, though the deadline stays.", ru: "Клиент сокращает список. Объём работы понятнее, но срок не меняется." }, effects: { trust: 5, timePressure: -3 }, nextEventId: "invoice" },
          { id: "start", label: { en: "Start with the obvious revisions", ru: "Начать с очевидных правок" }, consequence: { en: "She makes progress quickly, but may need to redo part of it.", ru: "Она быстро продвигается, но часть работы, возможно, придётся переделать." }, effects: { energy: -5, timePressure: -5 }, nextEventId: "invoice" },
          { id: "boundary", label: { en: "Pause until the old invoice is paid", ru: "Приостановить работу до оплаты старого счёта" }, consequence: { en: "She protects her time. The client is surprised but agrees to check with accounts.", ru: "Она защищает своё время. Клиент удивлён, но соглашается уточнить вопрос у бухгалтерии." }, effects: { trust: -2, energy: 3, timePressure: 2 }, nextEventId: "payment-followup" }
        ]
      },
      { id: "payment-followup", time: "10:15", title: { en: "A reply from accounts", ru: "Ответ от бухгалтерии" },
        narrative: { en: "The client says the payment is queued for processing. They ask whether Camila can still send a rough draft today.", ru: "Клиент сообщает, что платёж поставлен в очередь. Он спрашивает, сможет ли Камила всё же прислать черновик сегодня." },
        choices: [
          { id: "partial", label: { en: "Send a rough draft after lunch", ru: "Отправить черновик после обеда" }, consequence: { en: "They agree on a smaller checkpoint and a clear payment follow-up.", ru: "Они договариваются о промежуточной версии и конкретном сроке проверки оплаты." }, effects: { trust: 3, timePressure: 2 }, nextEventId: "invoice" },
          { id: "wait", label: { en: "Wait for payment confirmation", ru: "Дождаться подтверждения оплаты" }, consequence: { en: "She keeps the morning for another client. The relationship feels a little cooler.", ru: "Она посвящает утро другому клиенту. Общение становится немного прохладнее." }, effects: { money: 0, energy: 3, trust: -3 }, nextEventId: "invoice" }
        ]
      },
      { id: "invoice", time: "12:30", title: { en: "The money has not landed", ru: "Деньги так и не пришли" },
        narrative: { en: "Camila checks her account. The transfer is not there yet. A utility bill is due on Friday, and she has another small job waiting.", ru: "Камила проверяет счёт. Перевода всё ещё нет. В пятницу нужно оплатить коммунальные услуги, а в очереди уже стоит небольшой заказ." },
        choices: [
          { id: "follow", label: { en: "Send a polite payment reminder", ru: "Вежливо напомнить об оплате" }, consequence: { en: "The client confirms the transfer reference and gives her a date.", ru: "Клиент подтверждает платёжные реквизиты и называет дату." }, effects: { trust: 4, timePressure: -2 }, nextEventId: "brother" },
          { id: "otherwork", label: { en: "Switch to the smaller job", ru: "Переключиться на небольшой заказ" }, consequence: { en: "She protects the day's output, but the overdue invoice remains unresolved.", ru: "Она сохраняет продуктивность дня, но вопрос просроченного счёта остаётся открытым." }, effects: { energy: -4, money: 8, timePressure: -3 }, nextEventId: "brother" },
          { id: "budget", label: { en: "Rework the week's budget", ru: "Пересчитать бюджет на неделю" }, consequence: { en: "She knows what can wait and what cannot. The numbers are tight but manageable.", ru: "Теперь понятно, что можно отложить, а что нельзя. Денег впритык, но ситуация управляемая." }, effects: { energy: -2, timePressure: -5 }, nextEventId: "brother" }
        ]
      },
      { id: "brother", time: "16:10", title: { en: "A favour on a busy afternoon", ru: "Просьба посреди загруженного дня" },
        narrative: { en: "Her younger brother messages: his class finishes across town and the weather has turned. He asks if she can pick him up.", ru: "Младший брат пишет, что занятия заканчиваются на другом конце города, а погода испортилась. Он спрашивает, сможет ли она его забрать." },
        choices: [
          { id: "go", label: { en: "Go and pick him up", ru: "Поехать за ним" }, consequence: { en: "The trip breaks her work rhythm, but they get home together and talk.", ru: "Поездка сбивает рабочий ритм, зато они возвращаются домой вместе и успевают поговорить." }, effects: { energy: -7, trust: 7, timePressure: 8 }, nextEventId: "evening" },
          { id: "ride", label: { en: "Send money for a ride", ru: "Перевести деньги на поездку" }, consequence: { en: "He gets home safely. Camila keeps her work block intact, at a cost.", ru: "Он благополучно добирается домой. Камила сохраняет рабочее время, но тратит деньги." }, effects: { money: -7, timePressure: -2, trust: 3 }, nextEventId: "evening" },
          { id: "coordinate", label: { en: "Help him plan the route", ru: "Помочь ему построить маршрут" }, consequence: { en: "He manages the trip himself. Camila finishes the task, though she keeps checking her phone.", ru: "Он справляется самостоятельно. Камила заканчивает работу, но постоянно проверяет телефон." }, effects: { energy: -2, trust: 2, timePressure: 2 }, nextEventId: "evening" }
        ]
      },
      { id: "evening", time: "20:45", title: { en: "One last export", ru: "Последний экспорт" },
        narrative: { en: "The revised illustration is ready. Camila can send it now, check every detail once more, or stop and look at it with fresh eyes tomorrow.", ru: "Обновлённая иллюстрация готова. Камила может отправить её сейчас, ещё раз проверить каждую деталь или остановиться и посмотреть свежим взглядом завтра." },
        choices: [
          { id: "send", label: { en: "Send it now", ru: "Отправить сейчас" }, consequence: { en: "The file is delivered before the deadline. The day finally feels complete.", ru: "Файл отправлен до дедлайна. Кажется, день наконец завершён." }, effects: { trust: 5, energy: -5 }, nextEventId: null },
          { id: "check", label: { en: "Run one final quality check", ru: "Провести финальную проверку" }, consequence: { en: "She catches a small alignment issue and fixes it. The extra care takes time.", ru: "Она замечает небольшую ошибку выравнивания и исправляет её. Дополнительная проверка занимает время." }, effects: { trust: 7, energy: -8, timePressure: 4 }, nextEventId: null },
          { id: "tomorrow", label: { en: "Stop and review it tomorrow", ru: "Остановиться и проверить завтра" }, consequence: { en: "She closes the laptop. The work is almost done, and rest is part of the job too.", ru: "Она закрывает ноутбук. Работа почти завершена, а отдых — тоже часть профессии." }, effects: { energy: 10, timePressure: 3 }, nextEventId: null }
        ]
      }
    ]
  }
];
