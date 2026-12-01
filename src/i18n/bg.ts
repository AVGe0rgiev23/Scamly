// Every piece of Bulgarian text that a user can see lives in this one file.
// Screens never contain text directly: they import `bg` and use, for example, bg.app.tagline.
// This makes proofreading easy and lets us add another language later (e.g. tr.ts).

import { APP_NAME } from "@/config/app";

// `as const` makes every value read-only, like a frozen Python dict
// (TypeScript then also knows the exact text of each string).
export const bg = {
  practice: {
    // The small secondary button at the bottom of the phone's home screen (D35).
    entry: "Упражнение",
    title: "Тренировъчно обаждане",
    intro: "Ще прочетете измислен разговор и ще отговорите на няколко въпроса.",
    noAlert: "Близките ви няма да получат известие.",
    choose: "Изберете тренировъчен разговор",
    chooseAnother: "Избери друг разговор",
    start: "Започни тренировката",
    exit: "Изход от тренировката",
    nextActionQuestion: "Какво ще направите сега?",
    correctAction: "Това е правилният избор.",
    reviewAction: "Проверете по друг начин, преди да изпратите пари.",
    resultTitle: "Този разговор е измама",
    recognized: "Разпознахте всички признаци в примера.",
    review: "Прегледайте признаците от примера и опитайте отново, ако желаете.",
    scenarios: {
      police: {
        title: "Фалшив полицай",
        nextActions: {
          send: "Ще предам парите на посочения човек.",
          verify: "Ще затворя и ще се обадя на свой близък.",
          callback: "Ще се обадя обратно на номера, от който ми звъннаха.",
        },
        caller:
          "Обаждащият се твърди, че е полицай. Иска да предадете пари на непознат, веднага и тайно.",
        explanation:
          "Обаждащият се се представя за полицай, иска пари чрез непознат и настоява да побързате и да запазите тайна.",
        action:
          "При истинско обаждане затворете и се обадете на свой близък на номер, който познавате.",
      },
      relative: {
        title: "Близък в беда",
        nextActions: {
          send: "Ще преведа парите веднага.",
          verify: "Ще затворя и ще се обадя на близкия си на познат номер.",
          callback: "Ще се обадя обратно на номера, от който ми звъннаха.",
        },
        caller:
          "От непознат номер ви звъни човек, който се представя за ваш син. Казва, че е в беда, и иска веднага да преведете пари по банка, без да казвате на никого.",
        explanation:
          "Непознатият номер сам по себе си не доказва измама. В този пример обаждащият се иска пари и ви притиска да действате бързо и тайно.",
        action:
          "Затворете и се обадете на близкия си на номер, който вече познавате. Изчакайте да проверите какво се е случило, преди да изпратите пари.",
      },
    },
    retry: "Опитай отново",
  },
  accountData: {
    title: "Данни и поверителност",
    exportTitle: "Копие на данните",
    exportIntro:
      "Изтеглете данните от профила си във формат JSON. Файлът може да съдържа лични данни. Пазете го на сигурно място.",
    exportButton: "Изтегли данните",
    deleteTitle: "Изтриване на семейния профил",
    deleteIntro:
      "Ще изтрием профила ви и записите за хората, които сте добавили, включително проверките и свързаните устройства. Изтриването е окончателно.",
    deleteButton: "Изтрий профила",
    deleting: "Изтриване…",
    cancel: "Отказ",
    confirmWord: "ИЗТРИЙ",
    confirmHint: "Въведете „ИЗТРИЙ“, за да потвърдите.",
  },
  privacy: {
    title: "Поверителност",
    intro: `${APP_NAME} е ученически проект за проверка на съмнителни обаждания и връзка с близък човек.`,
    sections: [
      {
        title: "Профили и проверки",
        text: "Използваме имейл и име за вход. За добавения човек пазим име, област, списък с близки, свързани устройства и история на проверките. Обработваме отговорите и въведения текст, за да оценим риска. Преди да запазим текста, премахваме разпознатите лични данни.",
      },
      {
        title: "Известия и услуги",
        text: "Достъпът до проверките е ограничен до свързаното устройство и близките с достъп. Използваме Supabase за профилите и базата данни, Vercel за сайта и услугите за браузърни известия, когато известията са включени. Използваме технически данни, за да поддържаме сесията и да ограничаваме злоупотребите.",
      },
      {
        title: "Сигнали и карта",
        text: "Можете да подадете сигнал без профил. Въведеният номер на обаждащия се се пази като цифров отпечатък за сравнение с други сигнали. Модераторите преглеждат сигналите, а картата показва обобщени данни по области.",
      },
      {
        title: "Достъп и изтриване",
        text: "От семейния си профил можете да изтеглите копие на данните си или да изтриете профила. Изтриваме и записите за хората, които сте добавили. Ако друг близък ви е добавил като контакт, името и телефонът, които е въвел, могат да останат в неговия списък. Сигналите, подадени без профил, се пазят отделно.",
      },
    ],
  },
  app: {
    name: APP_NAME,
    // Shown in the browser tab and in search results.
    metaTitle: `${APP_NAME} – защита от телефонни измами`,
    // The hook of the home page (D34); the part after the dash glows on the page.
    tagline: "Гласът може да е фалшив. Близкият ти — не.",
    // D34: the product is for anyone whose „близък“ a scammer can pretend to be.
    description: `${APP_NAME} помага, когато някой се представя за ваш близък и иска пари: пита истинския човек на неговия телефон и предупреждава семейството.`,
  },
  common: {
    yes: "Да",
    no: "Не",
    loading: "Зареждане…",
    notFoundTitle: "Страницата не е намерена",
    notFoundText: "Няма страница на този адрес.",
    backHome: "Към началната страница",
  },
  // The frame around every page: header with menu, and footer (W2-13, src/components/layout/).
  layout: {
    skipToContent: "Към основното съдържание",
    // Read by screen readers after the logo text, so the logo link says where it leads.
    homeLink: "Начална страница",
    navLabel: "Основно меню",
    login: "Вход",
    register: "Регистрация",
    pair: "Свържи телефон",
    // The public education pages /kak-raboti (W3-05), in the footer.
    education: "Как работи измамата",
    // The header link to the three steps on the home page (D35).
    howItWorks: "Как работи",
    // When logged in, the menu shows the person's own links (by role, siteNav.ts),
    // the name („Влезли сте като …“) and „Изход“ (not on the older person's phone).
    accountFamily: "Семейство",
    // The family's live alert page /family/alerts (W2-03).
    accountFamilyAlerts: "Сигнали",
    accountModerator: "Модерация",
    accountModeratorReports: "Сигнали",
    accountAdmin: "Администрация",
    accountProtected: "Провери",
    // The help page of each area (/family/pomosht, /protected/pomosht, …).
    navHelp: "Помощ",
    // The small badge on „Сигнали“: open „Ти ли си?“ questions, read aloud after the word.
    navBadgeOne: "1 въпрос чака отговор",
    navBadgeMany: "{count} въпроса чакат отговор",
    signedInAs: "Влезли сте като",
    footerProject: `${APP_NAME} е училищен проект за ИТ турнира „Джон Атанасов“.`,
    footerPrinciples: "Свободен софтуер с лиценз GPL-3.0. Без реклами и без проследяване.",
    // Redesign v3, Phase 2: the floating header, the phone dock and the footer.
    // The one bright pill in the header: it opens the check (an unpaired phone is
    // sent to the pairing page first). One short word, so it fits a 360 px phone (D35).
    checkCta: "Провери",
    // The same link in the footer, where there is room for the full words.
    footerCheck: "Провери обаждане",
    // Short words under the icons of the bottom bar on a phone (about 80 px each).
    dockHome: "Начало",
    dockCheck: "Провери",
    dockLogin: "Вход",
    // The footer: two columns of links, the tournament and the authors.
    footerNavLabel: "Връзки в долната част на страницата",
    footerColumnApp: "Приложението",
    footerColumnTools: "Обществени инструменти",
    footerTournament: "ИТ турнир „Джон Атанасов“ 2026",
    footerAuthors: "Автори: Алекс Георгиев и Роберта Христова",
    footerLicence: "Лиценз GPL-3.0",
    // The preview page /dev/nav (browser tests and screenshots only).
    previewTitle: "Менюто според ролята",
    previewRoles: {
      guest: "Гост",
      protected: "Телефонът на близкия",
      family: "Член на семейството",
      moderator: "Модератор",
      admin: "Администратор",
    },
  },
  // The home page „/“ (src/app/page.tsx). Its main heading is app.tagline. The
  // rules are also on the offline card and the education list; `register` is also in
  // the footer.
  home: {
    startCheck: "Провери обаждане",
    setupLinks: "Свързване и вход",
    register: "Регистрация за близки",
    pair: "Свържи телефон",
    login: "Вход",
    pairNote: "Ако телефонът още не е свързан, ще ви трябва код от близък.",
    rulesTitle: "Какво да правите при съмнително обаждане",
    rules: [
      "Полицията никога не иска пари по телефона.",
      "Не давайте пари на непознати и не ги хвърляйте от балкона.",
      "Затворете и се обадете сами на близък на номера, който знаете.",
    ],
  },
  // The landing page v4 (P-03, D35, src/components/landing/): five sections, one story.
  // Every sentence describes a feature that works today; no numbers or quotes are
  // invented. The small eyebrows are written in normal case; CSS shows them in capitals.
  landing: {
    howLink: "Как работи",
    // 1. The hero and its two-phone scene (HeroScene.tsx). The names come from
    // src/content/placeholders.ts.
    hero: {
      eyebrow: "Провери истинския",
      lead: "Когато някой се представи за ваш близък и поиска пари, Scamly пита истинския човек. На неговия собствен телефон.",
      sceneLabel: "Пример: как Scamly пита истинския",
      incoming: "Входящо обаждане",
      unknownNumber: "Непознат номер",
      callerSays: "Мамо, катастрофирах, трябват ми пари.",
      // The time of the push on the son's lock screen.
      pushNow: "сега",
      hangUp: "Затворете.",
      // The step buttons under the phones and what each step shows, read aloud.
      stepsLabel: "Стъпки на примера",
      steps: [
        { label: "Обаждане", caption: "Звънят на мама от името на Иван и искат пари." },
        {
          label: "Въпрос",
          caption: "Мама докосва „Иван“. Scamly пита истинския Иван на неговия телефон.",
        },
        { label: "Отговор", caption: "Иван отговаря: „Не съм аз.“" },
        {
          label: "Резултат",
          caption: "На телефона на мама: „Това НЕ е Иван. Затворете.“ Иван ѝ се обажда веднага.",
        },
      ],
      replay: "Пусни отначало",
      keysHint: "Стрелките ← и → също сменят стъпките.",
    },
    // 2. How it works: three steps, each with a small live picture.
    how: {
      eyebrow: "Три стъпки",
      title: "Как работи",
      steps: [
        {
          title: "Звънят ви „от името“ на близък",
          text: "Гласът звучи познато. Номерът може да е подменен.",
        },
        {
          title: "Едно докосване пита истинския",
          text: "Докосвате името му. Въпросът отива на неговия телефон.",
        },
        {
          title: "Истинският отговаря за секунди",
          text: "Ако не отговори до 45 секунди, питаме следващия близък.",
        },
      ],
      // Words inside the small pictures.
      miniCaller: "Иван?",
      miniPush: "Ти ли си?",
      miniNotMe: "Не съм аз",
      miniItsMe: "Аз съм",
      miniSeconds: "45 с",
      miniNext: "Следващ",
    },
    // 3. The safety net: the real engine demo and the six hard rules.
    safety: {
      eyebrow: "Предпазна мрежа",
      title: "Дори никой да не отговори, проверката отговаря.",
      text: "Докато чакате, отговаряте на няколко въпроса. За около 30 секунди получавате ясен отговор. Шест твърди правила винаги дават червено.",
      rulesTitle: "Шестте твърди правила",
      rulesHint: "Светва правилото, което примерът нарушава.",
      // Read aloud after a lit rule.
      ruleFired: "нарушено в примера",
      tryTitle: "Опитайте да я заблудите",
    },
    // 4. For the family: „Ти си истинският“.
    family: {
      eyebrow: "За семейството",
      title: "Ти си истинският.",
      text: "Когато някой се представи за вас, Scamly пита вас. Отговорът ви стига до телефона на близкия ви веднага.",
      sees: [
        "Известие „Някой се представя за теб“ и екран с два бутона.",
        "„Не съм аз“ предупреждава и останалите от семейството.",
        "На телефона на мама: „Иван ви звъни сега“ и бутон за 112, ако някой идва за парите.",
      ],
      tryLabel: "Опитайте: вие сте Иван",
      warnedLabel: "Предупредени близки",
      again: "Отначало",
      setupTitle: "Настройвате веднъж",
      setup: [
        {
          title: "Създайте профил на близкия",
          text: "Добавете семейството в реда, в който да го търсим.",
        },
        { title: "Свържете телефона му", text: "С код от 6 цифри или QR код. Без парола." },
        {
          title: "Поканете роднините",
          text: "Изпратете им връзка. Който приеме, също може да бъде питан.",
        },
      ],
      codeLabel: "Код за свързване",
    },
    // 5. Questions (at most five) and the final call to action.
    faqEyebrow: "Въпроси",
    faqTitle: "Какво питат хората",
    faq: [
      {
        question: "Ами ако гласът звучи точно като неговия?",
        answer:
          "Точно затова питаме истинския. Глас може да се подправи с програма. Телефонът, в който близкият ви е влязъл в Scamly, не може.",
      },
      {
        question: "Ами ако близкият не отговори?",
        answer:
          "След 45 секунди питаме следващия от семейството. Екранът ви напомня да попитате нещо, което знае само истинският човек. А проверката с твърдите правила ви казва какво да правите.",
      },
      {
        question: "Защо не просто таен въпрос?",
        answer:
          "В паника хората забравят въпроса. Отговори като името на домашния любимец често са в социалните мрежи. Измамниците го заобикалят: „Не мога да мисля, полицаят ще ви обясни.“ И човекът остава сам. Scamly пита истинския на устройство, което измамникът не контролира, предупреждава семейството и пак ви напомня за въпроса.",
      },
      {
        question: "Записва ли Scamly разговора?",
        answer:
          "Не. Scamly не слуша и не записва обаждания. Пази само отговорите и текста, който напишете, след като премахне разпознатите лични данни.",
      },
      {
        question: "Безплатен ли е и трябва ли да се инсталира?",
        answer:
          "Да, безплатен е: свободен софтуер без реклами и без проследяване. Работи в браузъра на телефона. Можете да го добавите на началния екран.",
      },
    ],
    ctaEyebrow: "Започнете",
    ctaTitle: "Свържете семейството си",
    ctaText: "Създайте семеен профил, добавете близкия си и свържете телефона му с код от 6 цифри.",
    // The real-engine demo (CallDemo.tsx); also used by the style guide /dev/ui.
    demo: {
      scenarioLabel: "Примерни обаждания",
      textLabel: "Какво казва обаждащият се",
      textHint: "Променете текста и вижте как се променя оценката.",
      answersLabel: "Отговори на въпросите",
      riskLabel: "Риск",
      scoreOf: "{score} от 100",
      reasonsTitle: "Защо",
      noReasons: "Не са открити типични признаци на измама.",
      engineNote: "Примерът използва същата проверка, която работи в приложението.",
      notAnswered: "без отговор",
    },
  },
  theme: {
    label: "Изглед",
    system: "Според устройството",
    light: "Светъл изглед",
    dark: "Тъмен изглед",
  },
  verdict: {
    red: {
      title: "ТОВА Е ИЗМАМА.",
      description:
        "Затворете. Не давайте пари или лични данни. Обадете се на близък на номера, който знаете.",
    },
    yellow: {
      title: "Внимание!",
      description:
        "Има съмнителни признаци. Затворете и проверете, като се обадите сами на познат номер.",
    },
    green: {
      title: "Няма типични признаци на измама.",
      description:
        "Ако се съмнявате, затворете и се обадете сами на близкия си на номера, който знаете.",
    },
  },
  // Short verdict labels for lists, e.g. the family's check history (VerdictBadge).
  // Green never says "safe" (D9).
  verdictBadge: {
    red: "Признаци на измама",
    yellow: "Съмнително обаждане",
    green: "Без типични признаци",
    pending: "Незавършена проверка",
  },
  // Texts of the detection engine (src/engine). The headline and advice of a verdict
  // are bg.verdict above (one place for the D9 green wording).
  engine: {
    // Hard rules (D10, BUILD_PLAN 4.6): a short name and the explanation shown to the person.
    hardRules: {
      HR1_POLICE_ASKS_MONEY: {
        name: "Полиция иска пари",
        explanation: "Полицията никога не иска пари или ценности по телефона.",
      },
      HR2_HANDOVER_TO_STRANGER: {
        name: "Предаване на непознат",
        explanation: "Никой честен човек не иска да хвърляте пари или да ги давате на непознат.",
      },
      HR3_SECRECY_AND_MONEY: {
        name: "Тайна и пари",
        explanation: "Когато някой иска пари и ви казва да не казвате на никого, това е измама.",
      },
      HR4_ASKS_FOR_CODES: {
        name: "Искат кодове",
        explanation: "Банката никога не иска ПИН, пароли или кодове по телефона.",
      },
      HR5_SAFE_ACCOUNT: {
        name: "Сигурна сметка",
        explanation: "Няма „сигурна сметка“. Това е класическа измама.",
      },
      HR6_RELATIVE_IN_TROUBLE: {
        name: "Роднина в беда",
        explanation: "Затворете и се обадете сами на роднината на номера, който знаете.",
      },
    },
    // One reason per signal category (BUILD_PLAN 4.5), shown under the verdict.
    reasons: {
      identity_police: "Обаждащият се казва, че е от полицията.",
      identity_official: "Обаждащият се казва, че е от банка или от държавна институция.",
      identity_relative: "Обаждащият се казва, че е ваш близък.",
      identity_courier: "Обаждащият се казва, че е куриер.",
      identity_other: "Не е ясно кой всъщност се обажда.",
      money: "Искат пари или ценности.",
      urgency: "Карат ви да бързате.",
      secrecy: "Искат да пазите разговора в тайна.",
      scenario_police: "Разказват за полицейска акция или за фалшиви банкноти.",
      scenario_relative: "Разказват, че ваш близък е в беда: катастрофа, болница или арест.",
      scenario_official: "Говорят за надвзета сума, компенсация или неплатена сметка.",
      scenario_courier: "Искат доплащане, мито или такса за доставка.",
      bank_transfer: "Искат да преведете пари по банков път.",
      handover: "Искат да хвърлите парите или да ги дадете на непознат.",
      credentials: "Искат ПИН, парола или код.",
      safe_account: "Говорят за „сигурна сметка“.",
      move_money: "Искат да прехвърлите парите си.",
    },
  },
  ui: {
    title: "Компоненти и цветове",
    description: "Преглед на бутоните, въпросите и резултатите в двата изгледа.",
    typeSample: "Четлив текст, ясни действия и големи бутони.",
    cardTitle: "Проверете обаждането",
    cardText: "Отделете време. Можете да се посъветвате с близък.",
    primary: "Проверка",
    secondary: "Назад",
    disabled: "Недостъпно",
    clicked: "Избрано",
    question: "Поискаха ли ви пари?",
    // Extra samples of the redesigned gallery (/dev/ui).
    sectionButtons: "Бутони",
    sectionFields: "Полета",
    sectionStatus: "Състояния",
    sectionLoading: "Зареждане, празно и грешка",
    fieldLabel: "Телефон",
    fieldHint: "Например 0888 123 456",
    fieldError: "Въведете телефонен номер.",
    checkboxLabel: "Получавай известия",
    switchLabel: "Звук при нов сигнал",
    tabsLabel: "Примерни раздели",
    tabOne: "Чакащи",
    tabTwo: "Одобрени",
    openDialog: "Отвори прозорец",
    dialogText: "Примерен прозорец. Затваря се с „Отказ“ или с Esc.",
    showToast: "Покажи съобщение",
    toastText: "Промените са запазени.",
    tooltip: "Подсказка",
    // Samples of the v3 „Ореол“ gallery (/dev/ui).
    sectionSurfaces: "Повърхности и светлина",
    surfaceRaised: "Повдигната повърхност",
    surfaceGlass: "Стъкло със светлина",
    surfaceText: "Светлината идва отгоре: по-светъл горен ръб и мека дълга сянка.",
    displayLead: "Проверете",
    displayWord: "спокойно.",
    sectionVerdict: "Резултат и риск",
    sectionNew: "Нови елементи",
    segmentedLabel: "Размер на текста",
    segmentedNormal: "Обикновен",
    segmentedLarge: "Едър",
    segmentedHuge: "Много едър",
    islandLabel: "Проверка в момента",
    islandText: "Мария отговаря на въпросите. Ще ви известим веднага, ако има опасност.",
    avatarLabel: "Получават сигнала",
    avatarMore: "и още {count}",
    // The halo („Ореол“) samples of the gallery: the live WebGL field and the still rings.
    sectionHalo: "Ореол",
    haloStateLabel: "Състояние на ореола",
    haloIdle: "Покой",
    haloCalm: "Спокойно",
    haloCaution: "Внимание",
    haloDanger: "Опасност",
    haloHint:
      "Изберете състояние: пръстените преминават плавно от едното в другото за около секунда.",
    haloLive: "Жив ореол",
    haloStill: "Неподвижни пръстени",
  },
  // Error messages of our API ({ error: { code, messageBg } }), shown by the forms.
  errors: {
    validation: "Проверете въведените данни.",
    invalidJson: "Заявката не може да бъде прочетена. Опитайте отново.",
    unauthorized: "Моля, влезте в профила си.",
    forbidden: "Нямате достъп до тази страница.",
    notFound: "Не е намерено.",
    badOrigin: "Заявката е отказана от съображения за сигурност.",
    rateLimited: "Твърде много опити. Опитайте след малко.",
    internal: "Нещо се обърка. Опитайте отново.",
  },
  // Login, registration and logout (pages /vhod and /registratsia).
  auth: {
    loginIntro: "Влезте, за да се грижите за близките си и да следите техните сигнали.",
    registerIntro:
      "Създайте семеен профил. След това ще можете да свържете телефона на ваш близък.",
    toPair: "Свързване на телефон на близък",
    submitting: "Моля, изчакайте…",
    networkError: "Не успяхме да се свържем. Проверете връзката си и опитайте отново.",
    loginTitle: "Вход в профила",
    loginButton: "Вход",
    registerTitle: "Регистрация",
    registerButton: "Създай профил",
    logoutButton: "Изход",
    emailLabel: "Имейл",
    passwordLabel: "Парола",
    passwordHint: "Поне 10 знака.",
    displayNameLabel: "Вашето име",
    toRegister: "Нямате профил? Регистрирайте се.",
    toLogin: "Вече имате профил? Влезте.",
    // Same message for a wrong e-mail and a wrong password, so nobody can find out
    // which e-mails have an account.
    invalidCredentials: "Грешен имейл или парола.",
    emailTaken: "Вече има профил с този имейл.",
    emailInvalid: "Въведете валиден имейл адрес.",
    emailNotConfirmed: "Първо потвърдете имейла си чрез писмото, което ви изпратихме.",
    passwordRequired: "Въведете паролата си.",
    passwordTooShort: "Паролата трябва да е поне 10 знака.",
    passwordTooLong: "Паролата може да е най-много 72 знака.",
    passwordWeak: "Паролата е твърде лесна за отгатване. Изберете друга.",
    displayNameInvalid: "Въведете име от 1 до 60 знака.",
    checkEmail: "Изпратихме ви писмо. Отворете връзката в него, за да потвърдите профила си.",
    // After registering from an invite (/registratsia?next=/pokana?t=…).
    checkEmailThenInvite:
      "Изпратихме ви писмо. Отворете връзката в него, за да потвърдите профила си. След това влезте и отворете отново връзката за покана.",
  },
  // Pairing the older person's phone (page /svarzhi, BUILD_PLAN section 5).
  pairing: {
    codeHint: "Въведете всички цифри, включително нулите в началото.",
    retryHint: "Ако кодът не работи, помолете близкия си да създаде нов код.",
    submitting: "Свързване…",
    title: "Свързване на телефона",
    intro: "Въведете кода от 6 цифри, който вижда вашият близък.",
    codeLabel: "Код от 6 цифри",
    button: "Свържи",
    codeFormat: "Въведете точно 6 цифри.",
    // The same message for a wrong, expired or already used code: it reveals nothing.
    invalidCode: "Кодът е грешен или е изтекъл.",
    labelInvalid: "Името на телефона може да е най-много 60 знака.",
    deviceRevoked: "Този телефон вече не е свързан. Помолете близък да го свърже отново.",
  },
  // Protected persons (the older people a family member looks after).
  persons: {
    displayNameInvalid: "Въведете име от 1 до 60 знака.",
    districtInvalid: "Изберете област от списъка.",
    nothingToChange: "Променете поне името или областта.",
  },
  // The ordered list of people to call (trusted contacts) of a protected person.
  contacts: {
    listInvalid: "Списъкът трябва да съдържа от 1 до 5 близки.",
    displayNameInvalid: "Въведете име от 1 до 60 знака.",
    phoneInvalid: "Въведете телефонен номер, например 0888 123 456 или +359 888 123 456.",
    priorityInvalid: "Изберете място в списъка от 1 до 5.",
    priorityTaken: "Двама близки не може да са на едно и също място в списъка.",
    contactTwice: "Един и същ близък е въведен два пъти.",
    unknownContact:
      "Списъкът е бил променен междувременно. Презаредете страницата и опитайте отново.",
    ownerRequired: "Вие трябва да останете в списъка с близки.",
    phoneRequired: `Въведете телефонен номер за всеки близък, който няма профил в ${APP_NAME}.`,
  },
  // Invites for other relatives to become trusted contacts (link /pokana?t=…).
  invites: {
    displayNameInvalid: "Въведете име от 1 до 60 знака.",
    priorityInvalid: "Изберете място в списъка от 1 до 5.",
    // The same message for a wrong, expired or already used invite: it reveals nothing.
    invalidInvite: "Поканата е грешна, изтекла или вече е използвана.",
    ownInvite: "Това е ваша покана. Изпратете връзката на близкия, когото каните.",
    alreadyLinked: "Вече сте в списъка с близки на този човек.",
    noFreePlace:
      "В списъка с близки няма свободно място. Помолете човека, който ви е поканил, да освободи място, и отворете връзката отново.",
    tryAgain: "Списъкът с близки се промени в същия момент. Опитайте отново.",
  },
  // The invite page /pokana?t=… (W2-14, src/components/auth/InviteAccept.tsx).
  // {name} = the protected person's name, {n} = the place in the list (1–5).
  invitePage: {
    title: "Покана за близък",
    intro: `Поканени сте да пазите близък в ${APP_NAME}.`,
    guestText:
      "Влезте в профила си или създайте нов. След това ще ви върнем тук и поканата ще бъде приета.",
    loginButton: "Вход",
    registerButton: "Регистрация",
    registerHint:
      "Ако създадете нов профил, първо потвърдете имейла си. След това отворете връзката за покана отново.",
    redeeming: "Приемаме поканата…",
    success: "Вече сте близък на {name} на място {n}.",
    successNext: "Ще получавате сигнал, когато {name} проверява съмнително обаждане.",
    openPerson: "Към страницата на {name}",
    wrongRole: "Тази покана е за профил на близък.",
    wrongRoleHint: "Отворете връзката на устройство, на което сте влезли със семейния си профил.",
  },
  // Call checks: the answers of the older person and the family's „Обаждам ѝ се сега“.
  checks: {
    answerInvalid: "Изберете един от отговорите.",
    handoverOnlyWithMoney: "Начинът на предаване на парите се посочва само когато искат пари.",
    textTooLong: "Текстът може да е най-много 2000 знака.",
    alreadyAnswered: "На тази проверка вече е отговорено.",
    // Shown on the older person's phone after a family member presses „Обаждам ѝ се сега“.
    // {name} is replaced with the name of the family member, e.g. „Иван“.
    acknowledgedBy: "{name} ще ви се обади веднага.",
    // The same, when we don't know the name (the family member is no longer in the list).
    acknowledgedBySomeone: "Ваш близък ще ви се обади веднага.",
  },
  // „Провери истинския“ (D34, P-05, src/server/services/identityCheckService.ts).
  // {person} = the protected person's name (e.g. „Мария“), {name} = the family member
  // the caller pretends to be, as the family's contact list calls them (e.g. „Иван“).
  // Push titles are short: a phone shows about 40 characters.
  identityChecks: {
    // Web push to the family member the caller pretends to be.
    askTitle: "Някой се представя за теб",
    askBody: "Някой се представя за теб пред {person} и иска пари. Ти ли си?",
    // Web push to the NEXT family member when the claimed one did not answer in 45 s.
    // {claimed} = who the caller pretends to be. No „той“ / „тя“ (gender unknown).
    askOtherTitle: "Някой се представя за {claimed}",
    askOtherBody:
      "Някой се представя за {claimed} пред {person} и иска пари. Знаеш ли дали наистина е {claimed}?",
    // Web push (and the live warning) to the rest of the family after „Не съм аз“ (#38).
    warnTitle: "Внимание! Измамник се представя за {name}",
    warnBody: "Някой се представя за {name}. Ако ви звънне, затворете.",
    // Used for {person} / {name} when the name is unknown.
    someone: "ваш близък",
    // Errors of the API.
    answerInvalid: "Изберете „Не съм аз“ или „Аз съм“.",
    notFamily: "Този близък няма профил в Scamly и не може да получи въпроса.",
    alreadyAnswered: "На този въпрос вече е отговорено или времето за отговор е изтекло.",
    busy: "Въпросът вече се изпраща. Опитайте отново след малко.",
  },
  // „Scamly Пазител“ backend (IDEAS.md #22, BUILD_PLAN 5c, src/server/services/
  // pazitelService.ts). The native Android app (branch feature/pazitel-android)
  // shows its own on-screen banner in Kotlin; these three are only the web push
  // this server sends to the family when a call rings. {person} = the protected
  // person's name; {count} = how many times the number has been reported.
  pazitel: {
    hiddenTitle: "Внимание: скрит номер",
    hiddenBody: "{person} получава обаждане със скрит номер точно сега.",
    reportedTitle: "Внимание: докладван номер",
    reportedBody: "{person} получава обаждане от номер, докладван {count} пъти в Scamly.",
    unknownTitle: "Непознат номер звъни",
    unknownBody: "{person} получава обаждане с непознат номер точно сега.",
    // Used for {person} when the protected person's name is somehow unknown.
    someone: "Близкият ви",
  },
  // „Провери истинския“ on the older person's phone (P-06, IdentityAsk*.tsx).
  // Few words, big text. {name} = the family member as the contact list calls them.
  // The texts avoid „той“ / „тя“, because we do not know if {name} is a man or a woman.
  identityAsk: {
    // The first question after the big button (one-button flow, D34).
    question: "Казват ли, че са някой близък?",
    hint: "Например син, дъщеря, внук, майка, брат или съпруг.",
    // The family tiles.
    tilesTitle: "За кого се представят?",
    tilesHint: "Докоснете името. Ще попитаме истинския човек на собствения му телефон.",
    tilesLabel: "Вашите близки",
    // A contact without a Scamly account: shown, but it cannot get the question.
    noApp: "Няма Scamly — обадете се сами",
    noAppNoPhone: "Няма Scamly и няма записан номер.",
    noneOfThem: "Никой от тях",
    loading: "Зареждаме близките ви…",
    empty: "Още няма записани близки. Продължете с въпросите.",
    continueCheck: "Продължете с въпросите",
    // The waiting header (the halo ring counts down 45 seconds).
    sending: "Изпращаме въпроса на {name}…",
    waiting: "Питаме {name}…",
    waitingHint: "Докато чакаме, отговорете на въпросите отдолу.",
    seconds: "секунди",
    // No answer in 45 s: the next family member is asked.
    noAnswer: "{name} не отговори.",
    // The reminder line (P-07 became this line). Nothing is stored.
    askSomething: "Попитайте нещо, което знае само {name}.",
    nobody: "Никой не отговори. Довършете проверката — тя ще ви каже какво да правите.",
    failed: "Не успяхме да попитаме {name}.",
    retry: "Опитайте отново",
    // „Не съм аз“: the red screen.
    notMeTitle: "Това НЕ е {name}.",
    callsYou: "{name} ви звъни сега.",
    // #44: is someone coming to collect the money?
    comingQuestion: "Някой идва ли към вас за парите?",
    call112: "Обадете се на 112",
    notComing: "Не отваряйте на непознати и не давайте пари на никого.",
    // „Аз съм“: the calm screen. Green never says "safe" (D9): the hard rules still apply.
    itsMeTitle: "{name} потвърди: „Аз съм.“",
    // When another family member answered: {asked} = who answered, {name} = who the
    // caller pretends to be.
    itsMeOtherTitle: "{asked} потвърди, че наистина е {name}.",
    itsMeLead: "Дори и така — никога:",
    rules: [
      "Не давайте пари в брой на куриер или непознат.",
      "Не изпращайте пари по линк от съобщение.",
      "Не хвърляйте пари или ценности от балкона или през прозореца.",
    ],
    backToCheck: "Довършете проверката",
    toStart: "Към началото",
  },
  // „Провери истинския“ for the family member who is asked (/family/proveri, P-06).
  // {person} = the protected person's name. The "Other" texts are for a family member
  // who is asked about SOMEONE ELSE ({claimed}, who did not answer in 45 s).
  // „Изпратете анонимно на картата“ on the protected phone's red screens (P-11):
  // the red verdict of the check and the „Не съм аз“ screen. Goes to the moderated
  // public reports (POST /api/reports) with only the district and the kind of scam.
  sendToMap: {
    button: "Изпратете анонимно на картата",
    title: "Предупредете другите",
    intro:
      "Ще изпратим само областта и вида на измамата — без телефонни номера и без имена. Модератор проверява всеки сигнал, преди да се появи на картата.",
    // {district} = „Бургас“, the district saved for the person.
    districtKnown: "Област: {district}",
    districtLabel: "В коя област живеете?",
    districtPlaceholder: "Изберете област",
    districtMissing: "Изберете област.",
    send: "Изпрати",
    sending: "Изпращаме…",
    cancel: "Отказ",
    sent: "Благодарим! Сигналът е изпратен. Ще се появи на картата, след като го прегледа модератор.",
    retry: "Опитайте отново",
  },
  identityAnswer: {
    eyebrow: "Провери истинския",
    title: "Ти ли си?",
    question: "Някой се представя за теб пред {person} и иска пари.",
    notMe: "Не съм аз — обаждам ти се сега!",
    itsMe: "Аз съм",
    titleOther: "Наистина ли е {claimed}?",
    questionOther:
      "Някой се представя за {claimed} пред {person} и иска пари. Знаеш ли дали наистина е {claimed}?",
    notMeOther: "Не е {claimed} — обаждам се на {person}",
    itsMeOther: "Да, наистина е {claimed}",
    sending: "Изпращане…",
    // {time} = minutes and seconds left, e.g. „14:32“.
    timeLeft: "Можете да отговорите още {time} мин.",
    // The protected person's number is not stored in Scamly, so the family member calls
    // the number they know.
    callNow: "Обадете се веднага на {person} на номера, който знаете.",
    answeredNotMe:
      "Отговорихте „Не съм аз“. На телефона на {person} вече пише, че това не сте вие.",
    familyWarned: "Предупредихме и останалите близки.",
    answeredItsMe: "Отговорихте „Аз съм“. На телефона на {person} пише, че сте вие.",
    answeredNotMeOther:
      "Отговорихте „Не е {claimed}“. На телефона на {person} вече пише, че това не е {claimed}.",
    answeredItsMeOther:
      "Отговорихте „Да, наистина е {claimed}“. На телефона на {person} пише, че сте го потвърдили.",
    expired: "Времето за отговор изтече.",
    already: "Вече е отговорено.",
    loading: "Зареждаме въпроса…",
    missing: "Липсва номерът на въпроса. Отворете връзката от известието отново.",
    toAlerts: "Към сигналите",
    // On /family/alerts: open questions to me and the family's warnings (last 24 h).
    listLabel: "Въпроси „Ти ли си?“",
    // {person} = the protected person.
    pendingLine: "Някой се представя за теб пред {person}.",
    pendingLineOther: "Някой се представя за {claimed} пред {person}.",
    open: "Отговорете сега",
    warningsLabel: "Предупреждения от семейството",
  },
  // Alert e-mails to family members (W2-06, src/server/notifications/email/alertEmail.ts).
  // Proofread by Roberta (W2-06 wording, 6 Nov).
  // {name} = the protected person's name, {time} = e.g. „9 ноември в 12:05 ч.“,
  // {link} = the address of the alert page. No phone numbers or call details, ever.
  alertEmail: {
    startedSubject: `${APP_NAME}: {name} проверява съмнително обаждане`,
    redSubject: `Внимание! Проверката на {name} в ${APP_NAME} показва признаци на измама`,
    greeting: "Здравейте!",
    // No full stop at the end: {time} already ends with „ч.“
    startedText: `{name} получи съмнително обаждане. Проверката в ${APP_NAME} започна на {time}`,
    redText: "Проверката на {name} завърши на {time} и показва признаци на телефонна измама.",
    riskLabel: "Ниво на риска:",
    risk: {
      pending: "още не е известно – проверката продължава",
      red: "високо – има признаци на измама",
      yellow: "средно – има съмнителни признаци",
      green: "ниско – няма типични признаци на измама",
    },
    callNow: "Обадете се веднага на {name} на номера, който знаете.",
    openText: "Вижте подробностите тук: {link}",
    openButton: "Вижте сигнала",
    footer: `Получавате това писмо, защото сте в списъка с близки на {name} в ${APP_NAME}. Можете да спрете тези писма от настройките на профила си.`,
    // {date} = „9 ноември“, {time} = „12:05“ (Bulgarian time).
    timeFormat: "{date} в {time} ч.",
  },
  // Web push notifications to family members (W2-05, src/server/notifications/pushChannel.ts).
  // Proofread by Roberta (W2-05 wording, 6 Nov).
  // {name} = the protected person's name, always at the start of a phrase (so the
  // fallback `someone` fits too). Short: a phone shows about 40 characters of the title.
  // No phone numbers or call details, ever.
  push: {
    startedTitle: "{name}: съмнително обаждане",
    startedBody: `Започна проверка в ${APP_NAME}. Докоснете, за да видите подробностите.`,
    redTitle: "Внимание! {name}: признаци на измама",
    redBody:
      "Проверката показва признаци на телефонна измама. Обадете се веднага на близкия си на номера, който знаете.",
    // Used for {name} when the person's name is unknown (e.g. the person was deleted).
    someone: "Ваш близък",
    // Errors of POST /api/push/subscriptions.
    subscriptionInvalid: "Известията не могат да бъдат включени в този браузър. Опитайте отново.",
    endpointTaken: "Този браузър вече получава известия за друг профил. Опитайте отново.",
  },
  // Errors of the public reports API (POST /api/reports, GET /api/map/stats, W3-01).
  reports: {
    districtInvalid: "Изберете област от списъка.",
    scriptInvalid: "Изберете вида на измамата от списъка.",
    dateInvalid: "Въведете датата на обаждането.",
    dateInFuture: "Датата на обаждането не може да е в бъдещето.",
    dateTooOld: "Можете да подадете сигнал за обаждане от последните 90 дни.",
    descriptionTooLong: "Описанието може да е най-много 1000 знака.",
    callerNumberInvalid:
      "Въведете българския номер, от който ви се обадиха, например 0888 123 456 или +359 888 123 456.",
    weeksInvalid: "Изберете период от 1 до 12 седмици.",
  },
  // The public report form /signal „Подай сигнал за измама“ (W3-02), its links on the
  // home page and in the footer. Errors of single fields come from bg.reports.
  reportForm: {
    // The small label above the title (Ореол v3).
    eyebrow: "Анонимен сигнал",
    title: "Подай сигнал за измама",
    lead: "Обадиха ли ви се измамници? Разкажете ни накратко и предупредете другите.",
    privacyTitle: "Какво трябва да знаете",
    privacy: [
      "Сигналът е анонимен: не ви трябва профил и не пазим кой го е изпратил.",
      "На картата на измамите се вижда само областта и видът на измамата.",
      "Модератор проверява всеки сигнал, преди да се появи на картата.",
      "Моля, не пишете адреси и имена.",
    ],
    formLabel: "Сигнал за измама",
    district: "Област, в която живеете",
    districtPlaceholder: "Изберете област",
    scriptQuestion: "Каква беше измамата?",
    // The answers of the big choice, in this order.
    scriptOptions: {
      police: "Фалшив полицай",
      relative_in_trouble: "Роднина в беда",
      fake_official: "Фалшив служител",
      courier: "Колет или куриер",
      unknown: "Друго",
    },
    date: "Кога ви се обадиха?",
    dateHint: "Днес или до 90 дни назад.",
    description: "Какво ви казаха? (по желание)",
    descriptionHint: "Не пишете имена, телефони или адреси — ще бъдат премахнати автоматично.",
    descriptionCounter: "{count} от {max} знака",
    callerNumber: "От кой номер ви се обадиха? (по желание)",
    callerNumberHint:
      "Пазим само цифров отпечатък на номера. Така можем да разберем дали в няколко сигнала е посочен един и същ номер.",
    // The honeypot: hidden from people, only bots fill it in.
    honeypot: "Не попълвайте това поле",
    submit: "Изпрати сигнала",
    sending: "Изпращаме сигнала…",
    fixErrors: "Поправете отбелязаните полета.",
    rateLimited: "Твърде много сигнали от тази мрежа. Опитайте по-късно.",
    networkError: "Няма връзка със сървъра. Проверете интернета си и опитайте отново.",
    successTitle: "Благодарим!",
    successText: "Сигналът ви ще бъде проверен от модератор, преди да се появи на картата.",
    successEducation: "Как работи измамата",
    successHome: "Към началната страница",
    another: "Подай още един сигнал",
    // In the footer.
    footerLink: "Подай сигнал за измама",
  },
  // The scam-script library (W3-05): error messages of POST/PATCH /api/scripts, also
  // shown by the moderator's editor, and the short name of each kind of scam.
  scripts: {
    slugInvalid:
      "Адресът трябва да е до 60 малки латински букви, цифри и тирета, например rodnina-v-beda.",
    slugTaken: "Вече има схема с този адрес. Изберете друг.",
    scriptTypeInvalid: "Изберете вида на измамата от списъка.",
    titleInvalid: "Заглавието трябва да е от 1 до 80 знака.",
    textInvalid: "Всяко от трите описания трябва да е от 1 до 1500 знака.",
    keywordLength: "Ключовата дума трябва да е от 3 до 30 букви.",
    keywordLetters: "Ключовата дума може да съдържа само малки букви на кирилица, без интервали.",
    keywordsInvalid: "Ключовите думи трябва да са списък от думи.",
    keywordsTooMany: "Може да има най-много 30 ключови думи.",
    publishedInvalid: "Изберете дали схемата е публикувана.",
    nothingToChange: "Няма промени за запазване.",
    // The short name of each script type (the database enum public.script_type).
    typeNames: {
      police: "Полицай",
      relative_in_trouble: "Роднина в беда",
      fake_official: "Фалшив служител",
      courier: "Колет или куриер",
      unknown: "Друга схема",
    },
  },
  // The A5 reminder linked from the education page (W3-10), rewritten for the D34 story
  // („Провери истинския“), and the small phone sticker under it (IDEAS #24, P-04).
  fridgeCard: {
    link: "Карта за хладилник (A5)",
    // Next to the card on screen only (Ореол v3); never printed.
    screenHint:
      "Отпечатайте картата на лист A5 и я закачете на видно място, например на хладилника. Стикерът за телефона се отпечатва на втори лист.",
    title: "Близък иска пари по телефона?",
    // The D34 hook, under the title.
    hook: "Гласът може да е фалшив. Близкият ти — не.",
    steps: [
      "Натиснете големия бутон в Scamly.",
      "Изберете за кого се представят. Scamly ще попита истинския човек.",
      "Не давайте пари, лични данни или кодове.",
    ],
    check:
      "Без Scamly под ръка: затворете и се обадете сами на близкия си на номер, който вече знаете.",
    pairing: "За да свържете телефон, сканирайте кода и въведете кода за свързване от ваш близък.",
    qrLabel: "QR код към страницата за свързване на телефон със Scamly.",
    // The phone sticker (#24): written in the family member's own voice, so it speaks
    // to the protected person with „ти“ like the family does.
    stickerTitle: "Стикер за телефона",
    // On screen only, next to the sticker.
    stickerHint:
      "Изрежете стикера по пунктира и го залепете на гърба на телефона на близкия си или до него.",
    sticker: "Звънят ти, че съм в беда? Провери ме в Scamly.",
    stickerRule: "Ако някой се представи за близък и поиска пари — натисни големия бутон.",
  },
  // The public education pages /kak-raboti and /kak-raboti/<card> (W3-05).
  education: {
    // The small label above the title (Ореол v3).
    eyebrow: "Научете схемите",
    title: "Как работи измамата",
    lead: "Как работят телефонните измами и какво да правите",
    intro:
      "Кратки карти за най-честите схеми в България: как започва обаждането, какво казват измамниците и какво да направите. Покажете ги на близките си или ги отпечатайте.",
    listTitle: "Схеми на измамниците",
    readCard: "Прочетете картата",
    howItStarts: "Как започва",
    whatTheySay: "Какво казват",
    whatToDo: "Какво да направите",
    print: "Отпечатай картата",
    backToList: "Всички схеми",
    loadError: "Картите не могат да се заредят в момента. Опитайте отново след малко.",
    empty: "Все още няма публикувани карти.",
    // Shown when the cards can't be loaded, so the page still helps.
    rulesTitle: "Запомнете",
    printNote: `${APP_NAME} · Проверете съмнително обаждане за 30 секунди.`,
  },
  // The moderator's area (W3-05): the hub /moderator and the scam-script editor
  // /moderator/scripts. Error messages of the API come from bg.scripts.
  moderator: {
    hubTitle: "Панел на модератора",
    hubIntro: "Оттук поддържате картите „Как работи измамата“ и проверявате сигналите.",
    scriptsCardTitle: "Схеми на измамите",
    scriptsCardText:
      "Картите на страницата „Как работи измамата“ и ключовите думи, по които проверката разпознава всяка схема.",
    scriptsCardLink: "Отвори схемите",
    libraryTitle: "Схеми на измамите",
    libraryIntro:
      "Само публикуваните схеми се виждат на страницата „Как работи измамата“ и се използват в проверката на обаждания.",
    newScript: "Нова схема",
    edit: "Редактирай",
    statusPublished: "Публикувана",
    statusDraft: "Чернова",
    keywordCount: "Ключови думи: {count}",
    empty: "Все още няма схеми. Създайте първата.",
    loading: "Зареждане на схемите…",
    retry: "Опитай отново",
    backToHub: "Към панела на модератора",
    backToList: "Към всички схеми",
    newTitle: "Нова схема",
    editTitle: "Редактиране на схема",
    titleLabel: "Заглавие",
    titleHint: "До 80 знака, например „Фалшив полицай“.",
    typeLabel: "Вид измама",
    slugLabel: "Адрес на страницата",
    slugHint: "Малки латински букви, цифри и тирета. Картата ще е на /kak-raboti/{slug}.",
    howItStartsLabel: "Как започва",
    whatTheySayLabel: "Какво казват",
    whatTheySayHint: "Всяка фраза в кавички „…“ се показва на отделен ред.",
    whatToDoLabel: "Какво да направите",
    whatToDoHint: "Всяко изречение се показва като отделна стъпка.",
    charCount: "{count} от {max} знака",
    keywordsTitle: "Ключови думи за проверката",
    keywordsHelp:
      "Начало на дума на кирилица, например „жетон“ за „жетони“. Думата се добавя към признаците на тази схема в проверката на обаждания. Тежестта на признака не се променя.",
    keywordLabel: "Нова ключова дума",
    keywordAdd: "Добави",
    keywordRemove: "Премахни „{stem}“",
    keywordDuplicate: "Тази дума вече е в списъка.",
    keywordsEmpty: "Няма добавени ключови думи.",
    keywordAdded: "Думата „{stem}“ е добавена.",
    keywordRemoved: "Думата „{stem}“ е премахната.",
    publishedLabel: "Публикувана",
    publishedHint:
      "Публикуваната схема се вижда от всички на „Как работи измамата“ и ключовите ѝ думи се използват в проверката.",
    save: "Запази",
    saving: "Запазване…",
    saved: "Промените са запазени.",
    created: "Схемата е създадена.",
    viewPublic: "Виж публичната страница",
    // The report queue /moderator/reports (W3-04 UI) and its card on the hub.
    reportsCardTitle: "Сигнали за проверка",
    reportsCardText: "Одобрените сигнали се показват на картата на измамите.",
    reportsCardLink: "Отвори сигналите",
    reportsCardPending: "Чакащи: {count}",
    reportsCardNone: "Няма чакащи сигнали.",
    reportsCardLoading: "Броене на чакащите сигнали…",
    reportsTitle: "Сигнали за проверка",
    reportsIntro:
      "Одобрете сигнала, ако описва телефонна измама в правилната област. Само одобрените сигнали се броят на картата на измамите.",
    reportsTabsLabel: "Състояние на сигналите",
    tabPending: "Чакащи",
    tabApproved: "Одобрени",
    tabRejected: "Отхвърлени",
    reportsLoading: "Зареждане на сигналите…",
    emptyPending: "Няма сигнали, които чакат проверка.",
    emptyApproved: "Все още няма одобрени сигнали.",
    emptyRejected: "Все още няма отхвърлени сигнали.",
    reportDistrict: "Област {district}",
    reportCallDay: "Обаждане на {date}",
    reportNoDescription: "Без описание.",
    // The repeat-caller badge: only how many, never the number itself.
    repeatOne: "Още 1 сигнал от същия номер",
    repeatMany: "Още {count} сигнала от същия номер",
    approvedBy: "Одобрен от {name} на {time}",
    rejectedBy: "Отхвърлен от {name} на {time}",
    deletedReviewer: "изтрит профил",
    rejectReasonShown: "Причина: {reason}",
    approve: "Одобри",
    approving: "Одобряване…",
    reject: "Отхвърли",
    // Added for screen readers to „Одобри“ / „Отхвърли“: which report it is.
    reportButtonContext: "сигнал „{type}“ от област {district}",
    approvedNotice: "Сигналът е одобрен и ще се появи на картата до минута.",
    rejectedNotice: "Сигналът е отхвърлен.",
    conflictNotice: "Друг модератор вече е разгледал този сигнал.",
    rejectTitle: "Отхвърляне на сигнал",
    rejectText:
      "Напишете защо сигналът не е подходящ за картата. Причината виждат само модераторите.",
    rejectReasonLabel: "Причина за отхвърлянето",
    quickReasonsLabel: "Бърз избор на причина",
    // Ready-made reasons: one tap fills the text field (it can still be edited).
    quickReasons: ["Спам", "Не е измама", "Лични данни", "Грешна област", "Дублиран сигнал"],
    rejectConfirm: "Отхвърли сигнала",
    rejecting: "Отхвърляне…",
    cancel: "Отказ",
  },
  // The public scam map /karta „Карта на измамите“ (W3-03, src/components/map/).
  map: {
    // The small label above the title (Ореол v3).
    eyebrow: "Обществена карта",
    title: "Карта на измамите",
    lead: "Къде в България хората са получили обаждания от измамници. Показваме само области, никога адреси.",
    note: "Броим само сигнали, одобрени от модератор. Картата се обновява до минута след одобрението.",
    periodLabel: "Период",
    // The three periods, by number of weeks.
    periods: { 1: "1 седмица", 4: "4 седмици", 12: "12 седмици" },
    wavesTitle: "Вълни от измами",
    // A "scam wave" (BUILD_PLAN Q10): this kind of scam is suddenly frequent there.
    wave: "Тази седмица в област {district}: {count} сигнала за схемата „{script}“",
    noWaves: "Няма вълни от измами в момента.",
    mapLabel: "Карта на 28-те области с броя одобрени сигнали",
    loading: "Зареждане на картата…",
    loadError: "Картата не може да се зареди в момента. Опитайте отново след малко.",
    retry: "Опитай отново",
    empty: "Няма одобрени сигнали за този период.",
    legendTitle: "Одобрени сигнали за периода",
    // The legend's ranges (number of approved reports in a district).
    legendRange: "{from}–{to}",
    legendOver: "над {from}",
    // "1 сигнал", "5 сигнала"
    reportsOne: "{count} сигнал",
    reportsMany: "{count} сигнала",
    // Read by screen readers on each district of the map and shown in its tooltip.
    districtLabel: "{district}: {reports}",
    panelEmptyTitle: "Подробности за област",
    panelHint: "Изберете област на картата или в таблицата, за да видите подробности.",
    panelTitle: "Област {district}",
    panelTotal: "Одобрени сигнали за периода: {count}",
    panelByScript: "По вид измама",
    panelWave: "Вълна: {script}",
    tableTitle: "Всички области",
    tableCaption: "Одобрени сигнали по области за избрания период",
    tableDistrict: "Област",
    tableTotal: "Сигнали",
    tableWave: "Вълна от измами",
    tableNoWave: "—",
    tableSelect: "Покажи подробности за област {district}",
    // The data credit under the map (the shapes are public domain; we credit anyway).
    attribution: `Граници на областите: Natural Earth (обществено достояние). Данни: сигнали, одобрени от модераторите на ${APP_NAME}.`,
    mapAttribution: "Граници: Natural Earth",
    reportLink: "Подай сигнал за измама",
    // In the footer and after sending a report.
    footerLink: "Карта на измамите",
    successLink: "Виж картата на измамите",
  },
  // The moderation API for public reports (W3-04): GET/PATCH /api/moderation/reports.
  moderation: {
    statusInvalid: "Изберете състояние: чакащи, одобрени или отхвърлени.",
    cursorInvalid: "Невалидна страница на списъка. Заредете списъка отначало.",
    decisionInvalid: "Изберете дали одобрявате, или отхвърляте сигнала.",
    rejectReasonRequired: "Напишете причина за отхвърлянето.",
    rejectReasonLength: "Причината трябва да е от 3 до 200 знака.",
    alreadyReviewed: "Този сигнал вече е прегледан от модератор. Заредете списъка отново.",
  },
  // The 28 districts (области) by their ISO 3166-2:BG code. The same names as the
  // districts table in the database (migration 20261102000001); a unit test
  // (src/i18n/districts.test.ts) checks that the two lists stay equal.
  districts: {
    "BG-01": "Благоевград",
    "BG-02": "Бургас",
    "BG-03": "Варна",
    "BG-04": "Велико Търново",
    "BG-05": "Видин",
    "BG-06": "Враца",
    "BG-07": "Габрово",
    "BG-08": "Добрич",
    "BG-09": "Кърджали",
    "BG-10": "Кюстендил",
    "BG-11": "Ловеч",
    "BG-12": "Монтана",
    "BG-13": "Пазарджик",
    "BG-14": "Перник",
    "BG-15": "Плевен",
    "BG-16": "Пловдив",
    "BG-17": "Разград",
    "BG-18": "Русе",
    "BG-19": "Силистра",
    "BG-20": "Сливен",
    "BG-21": "Смолян",
    "BG-22": "София (столица)",
    "BG-23": "София (област)",
    "BG-24": "Стара Загора",
    "BG-25": "Търговище",
    "BG-26": "Хасково",
    "BG-27": "Шумен",
    "BG-28": "Ямбол",
  },
  // The family dashboard /family (W2-07, src/components/family/).
  family: {
    networkError: "Няма връзка със сървъра. Проверете интернета си и опитайте отново.",
    retry: "Опитай отново",
    // The list of protected persons (/family).
    listTitle: "Хората, които пазите",
    listIntro:
      "Изберете човек, за да видите проверките му, свързания телефон и списъка с близки за обаждане.",
    addPerson: "Добави човек",
    // Redesign v3 Phase 4: the small label above the title of /family, the link to
    // the alert page and the facts on each person's card (from the API only).
    homeEyebrow: "Семейно табло",
    toAlerts: "Към сигналите",
    lastCheck: "Последна проверка",
    noChecksYet: "Още няма проверки",
    // {n} = the number of paired phones that are still active.
    devicesNone: "Няма свързан телефон",
    devicesOne: "1 свързан телефон",
    devicesMany: "{n} свързани телефона",
    // The tabs of one person's page (P-10): the everyday view and the rest.
    tabsLabel: "Раздели на профила",
    tabPhones: "Телефони",
    tabContacts: "Кой е истинският",
    tabSettings: "Настройки",
    // The create form (/family/new): the two steps, the progress and the live preview
    // of the fridge card. {n} = filled steps, {total} = all steps.
    stepName: "Как го наричате",
    stepDistrict: "Къде живее",
    createProgress: "Попълнени стъпки: {n} от {total}",
    previewTitle: "Картата за хладилника",
    previewHint:
      "Така ще изглежда картата, която можете да отпечатате и да залепите на хладилника.",
    // {name} = the name typed in the form.
    previewFor: "За {name}",
    previewNobody: "За вашия близък",
    listLoading: "Зареждаме списъка…",
    emptyTitle: "Още нямате добавен човек",
    emptyText:
      "Добавете човека, когото искате да пазите: родител, баба, дядо или друг близък. След това ще свържете телефона му с код от 6 цифри.",
    district: "Област",
    unknownDistrict: "Неизвестна област",
    roleOwner: "Вие сте създали този профил",
    roleContact: "Вие сте в списъка с близки",
    backToList: "Към списъка с хората",
    saving: "Запазване…",
    // Creating a protected person (/family/new).
    createTitle: "Добавяне на човек",
    createIntro:
      "Въведете името и областта на човека, когото искате да пазите. Вие ще бъдете първи в списъка му с близки за обаждане.",
    nameLabel: "Име",
    nameHint: "Както го наричате вкъщи, например Мама, Баба Мария или Чичо Петър. До 60 знака.",
    districtHint: "Използва се само за анонимната карта на измамите по области.",
    districtPlaceholder: "Изберете област",
    createButton: "Добави",
    // {date} = „5 ноември 2026 г.“, {time} = „14:30“ (Bulgarian time).
    dateTime: "{date}, {time} ч.",
    // One protected person's page (/family/[personId]).
    personLoading: "Зареждаме данните…",
    readOnlyNote: "Само човекът, който е създал профила, може да променя тези данни.",
    // Name and district (owner only), and deleting the person.
    settingsTitle: "Име и област",
    saveChanges: "Запази промените",
    changesSaved: "Промените са запазени.",
    deleteTitle: "Изтриване на профила",
    deleteText:
      "Изтриването премахва човека и всички негови данни: списъка с близки, проверките и свързаните телефони.",
    deleteButton: "Изтрий профила",
    // {name} = the protected person's name.
    deleteDialogTitle: "Да изтрием ли профила на {name}?",
    deleteDialogText:
      "Ще бъдат изтрити списъкът с близки, всички проверки, поканите и кодовете. Свързаните телефони ще бъдат изключени веднага. Това не може да бъде отменено.",
    deleteConfirm: "Да, изтрий завинаги",
    deleting: "Изтриване…",
    cancel: "Отказ",
    // The ordered contact list (who is called first, and asked first in „Провери
    // истинския“), with its one-line hint (P-10).
    contactsTitle: "Кой е истинският",
    realHint: "Първият в списъка е питан пръв, ако някой се представи за близък.",
    contactsIntro:
      "Подредете близките в реда, в който трябва да бъдат търсени. Първият близък с телефонен номер се показва на телефона на човека, когото пазите, като бутон за обаждане.",
    // {n} = the place in the list, 1 to 5.
    contactPlace: "Място {n}",
    contactName: "Име",
    contactPhone: "Телефон",
    phoneHint: "Например 0888 123 456",
    hasAccount: `Има профил в ${APP_NAME} и получава сигнали`,
    noAccount: "Няма профил, само телефон",
    you: "Това сте вие",
    noPhone: "Без телефон",
    // {name} = the contact's name. Read aloud by screen readers on the ↑ ↓ buttons.
    moveUp: "Премести {name} нагоре",
    moveDown: "Премести {name} надолу",
    // The short hints shown above the arrow buttons (the labels above are read aloud).
    moveUpHint: "Нагоре",
    moveDownHint: "Надолу",
    removeContact: "Премахни",
    removeContactLabel: "Премахни {name}",
    unnamed: "близък без име",
    // Announced after ↑ or ↓: „Иван е на място 2.“
    movedTo: "{name} е на място {n}.",
    addContactTitle: "Добавяне на близък с телефон",
    addContactButton: "Добави в списъка",
    listFull: "Списъкът е пълен: най-много 5 близки.",
    saveContacts: "Запази списъка",
    contactsSaved: "Списъкът с близки е запазен.",
    unsavedChanges: "Има незапазени промени. Натиснете „Запази списъка“.",
    // Inviting another relative with their own account (POST /api/persons/:id/invites).
    inviteTitle: "Покани близък",
    inviteIntro:
      "Създайте връзка и я изпратете на член на семейството. Когато я отвори и влезе в профила си, ще бъде добавен в списъка и ще получава сигнали.",
    inviteName: "Име на близкия",
    invitePlace: "Място в списъка",
    inviteButton: "Създай връзка за покана",
    inviteCreated: "Връзката за покана е готова.",
    inviteLinkLabel: "Връзка за покана",
    inviteOnce:
      "Връзката се показва само сега. Изпратете я само на човека, когото каните, например в лично съобщение.",
    // {time} = the full date and time, e.g. „12 ноември 2026 г., 14:30 ч.“
    inviteExpires: "Валидна до {time}. Може да бъде използвана само веднъж.",
    copyLink: "Копирай връзката",
    copied: "Връзката е копирана.",
    copyFailed: "Копирането не успя. Маркирайте връзката и я копирайте ръчно.",
    // Pairing the older person's phone (POST /api/persons/:id/pairing-codes).
    pairingTitle: "Свързване на телефона",
    // {address} = our pairing page, e.g. „scamly.example/svarzhi“.
    pairingIntro:
      "Създайте код от 6 цифри. На телефона на човека, когото пазите, отворете {address} и въведете кода или сканирайте QR кода с камерата на телефона.",
    pairingRules:
      "Кодът е валиден 10 минути и може да се използва само веднъж. Новият код отменя предишния.",
    pairingButton: "Свържи телефон",
    newCode: "Нов код",
    creatingCode: "Създаване на код…",
    codeLabel: "Код за свързване",
    codeReady: "Кодът е готов.",
    qrLabel: "QR код с връзка за свързване на телефона",
    // {time} = minutes and seconds left, e.g. „9:42“.
    codeTimeLeft: "Остават {time} мин.",
    codeExpired: "Кодът изтече. Натиснете „Нов код“, за да създадете друг.",
    // The paired phones and „Премахни“ (DELETE /api/devices/:id, owner only).
    devicesTitle: "Свързани телефони",
    devicesEmpty: "Още няма свързан телефон. Свържете го с код от 6 цифри.",
    deviceUnnamed: "Телефон без име",
    // {time} = the full date and time of pairing.
    devicePairedAt: "Свързан на {time}",
    deviceActive: "Активен",
    deviceRevoked: "Премахнат",
    refreshDevices: "Обнови списъка",
    revokeButton: "Премахни",
    // {name} = the phone's name, e.g. „Телефонът на мама“.
    revokeLabel: "Премахни {name}",
    revokeDialogTitle: "Да премахнем ли „{name}“?",
    revokeDialogText:
      "Телефонът ще бъде изключен веднага и няма да може да прави проверки. За да го използвате отново, ще трябва да го свържете с нов код.",
    revokeConfirm: "Да, премахни",
    revoking: "Премахване…",
    deviceRemoved: "Телефонът е премахнат.",
    // The history of call checks (GET /api/checks?personId=…).
    historyTitle: "Проверки на обаждания",
    historyLoading: "Зареждаме проверките…",
    historyEmpty:
      "Още няма проверки. Когато човекът, когото пазите, натисне големия бутон на телефона си, проверката ще се появи тук.",
    showMore: "Покажи още",
    // {identity} = e.g. „полицай“.
    claimedIdentity: "Кой се обажда: {identity}",
    identities: {
      police: "полицай",
      relative: "роднина",
      official: "служител на банка или институция",
      courier: "куриер",
      other: "друг човек",
      unknown: "не е посочено",
    },
    // {name} = the family member who pressed „Обаждам ѝ се сега“, {time} = when.
    acknowledgedBy: "{name} потвърди, че се обажда ({time}).",
    acknowledgedBySomeone: "Близък потвърди, че се обажда ({time}).",
    notAcknowledged: "Още никой не е потвърдил, че се обажда.",
    showDetails: "Подробности",
    hideDetails: "Скрий подробностите",
    // {time} = when the check started; read aloud on the „Подробности“ button.
    detailsLabel: "Подробности за проверката от {time}",
    detailsLoading: "Зареждаме подробностите…",
    reasonsTitle: "Защо",
    noReasons: "Няма отбелязани признаци.",
    answersTitle: "Отговори на въпросите",
    asksMoney: "Искане на пари",
    handover: "Начин на предаване",
    rushing: "Натиск за бързане",
    secrecy: "Искане за тайна",
    callText: "Какво е казано (личните данни са скрити)",
    triAnswers: {
      yes: "Да",
      no: "Не",
      unsure: "Не знам",
      none: "Без отговор",
    },
    handoverMethods: {
      courier_or_stranger: "чрез куриер или непознат",
      throw: "хвърляне през балкона или прозореца",
      bank_transfer: "банков превод",
      other: "друг начин",
    },
  },
  // The family's live alert page /family/alerts (W2-03) and the „Обаждам ѝ се сега“
  // button on each alert (W2-04, src/components/family/AlertsPage.tsx).
  alerts: {
    title: "Сигнали",
    intro:
      "Тук виждате на живо проверките на обаждания на хората, които пазите. Новите сигнали се появяват сами, без да презареждате страницата.",
    loading: "Зареждаме сигналите…",
    empty:
      "Още няма сигнали. Когато някой от хората, които пазите, натисне големия бутон на телефона си, сигналът ще се появи тук веднага.",
    noPersons: "Още нямате добавен човек, затова няма и сигнали.",
    live: "Връзка на живо: новите сигнали се появяват веднага.",
    liveLost: "Връзката на живо прекъсна. Показваме новостите на всеки 5 секунди.",
    refreshFailed: "Не успяхме да обновим сигналите. Опитваме отново след малко.",
    listLabel: "Сигнали, най-новите първи",
    // Redesign v3 Phase 4: the alert island at the top of the page and the list under it.
    heroLabel: "Сигнали, които искат внимание",
    historyTitle: "Всички сигнали",
    riskLabel: "Риск",
    newBadge: "Нов сигнал",
    focusedBadge: "Сигналът от известието",
    focusNotFound:
      "Сигналът от връзката не е намерен. Може да е изтрит или да нямате достъп до него.",
    // {name} = the protected person's name. Read aloud by screen readers.
    announceNew: "Нов сигнал: {name} проверява съмнително обаждане.",
    // Used for {name} when the person is not in the list any more.
    someone: "Ваш близък",
    statusStarted: "Проверката още тече.",
    statusAnswered: "Проверката е завършена.",
    // Sound and vibration for a new alert: only after the user turns them on (a browser
    // may not play sound before the user has pressed something on the page).
    soundOn: "Включи звук и вибрация",
    soundOff: "Изключи звук и вибрация",
    soundEnabled: "Звукът и вибрацията при нов сигнал са включени.",
    // W2-04: the family member tells the older person's phone that they are calling.
    callNow: "Обаждам ѝ се сега",
    // {name} = the protected person, {time} = when the check started. Read aloud.
    callNowLabel: "Обаждам ѝ се сега: {name}, проверка от {time}",
    callNowHint: "Натиснете бутона и на телефона на {name} веднага ще се покаже, че се обаждате.",
    sending: "Изпращане…",
    youResponded: "Вие поехте обаждането.",
    // {name} = the family member who pressed the button first.
    otherResponding: "{name} вече се обажда.",
    someoneResponding: "Друг близък вече се обажда.",
  },
  // The older person's call check on the paired phone (/protected, W2-01).
  // Few words, big text: this screen is for a person (often older) during a stressful call.
  protectedCheck: {
    hangUpPhraseLabel: "Можете да кажете",
    hangUpPhrase: "„Ще затворя и ще проверя.“",
    waveTitle: "Сигнали за измами в област {district}",
    waveReports: "През последните 7 дни има {count} сигнала за схемата „{script}“.",
    waveAdvice: "Ако ви поискат пари по телефона, затворете и се обадете на свой близък.",
    // Read aloud as the page heading (hidden on screen: the big button says it all).
    title: "Проверка на обаждане",
    bigButton: "Обаждат ми се за пари!",
    // A check can also start after the call has ended (brief 5.2 A).
    afterCall: "Обаждането вече приключи — искам да проверя",
    // The quiet line under the big button, above „Обаждането вече приключи…“.
    afterCallHint: "Можете да проверите и след като затворите.",
    // {name} = the first trusted contact with a phone, e.g. „Иван“ (a tel: link).
    callContact: "Обади се на {name}",
    // The questions (BUILD_PLAN 4.1), one per screen. {current} and {total} are numbers.
    progress: "Въпрос {current} от {total}",
    back: "Назад",
    next: "Напред",
    questions: {
      claimedIdentity: "Кой казва, че е?",
      asksMoney: "Искат ли пари или ценности?",
      // Only asked when the answer to „Искат ли пари…“ is „Да“.
      handover: "Как искат да ги дадете?",
      rushing: "Карат ли ви да бързате?",
      secrecy: "Казват ли ви да не казвате на никого?",
    },
    identities: {
      police: "Полиция",
      relative: "Роднина",
      official: "Банка/ток/НЗОК",
      courier: "Куриер",
      other: "Друг",
    },
    tri: {
      yes: "Да",
      no: "Не",
      unsure: "Не знам",
    },
    handoverMethods: {
      courier_or_stranger: "На куриер/непознат",
      throw: "Да ги хвърля",
      bank_transfer: "По банков път",
      other: "Друго",
    },
    // The last, optional step: what the caller said. {count} and {max} are numbers.
    textLabel: "Какво ви казаха? (по желание)",
    textHint: "Можете да напишете няколко думи или да прескочите.",
    textCounter: "{count} от {max} знака",
    skip: "Прескочи",
    check: "Провери",
    checking: "Проверяваме…",
    // The result screen. A red result starts with praise (IDEAS #8): the person did the
    // right thing, and a calm voice helps them act. Green uses bg.verdict.green (D9).
    praise: "Добре направихте, че проверихте.",
    hangUp: "Затворете телефона.",
    reasonsTitle: "Защо:",
    newCheck: "Нова проверка",
    // Offline fallback (BUILD_PLAN 4.9): the server did not answer within 4 s, so the
    // phone computed the verdict itself and keeps sending the answers in the background.
    localNote: "Резултатът е изчислен на телефона — семейството може още да не е уведомено.",
    // The small pill at the top of the result screen when a family member answers;
    // it opens into a card with „Иван ще ви се обади веднага.“ and this hint.
    familyIslandLabel: "Семейството отговори",
    familyIslandHint: "Дръжте телефона до себе си.",
  },
  // The „Известия на телефона“ card on /family (W2-05, src/components/family/PushOptIn.tsx).
  pushOptIn: {
    title: "Известия на телефона",
    checking: "Проверяваме…",
    disabled: "Известията още не са настроени.",
    unsupported: `Този браузър не може да показва известия. На телефона отворете ${APP_NAME} в Chrome (Android) или от иконата на началния екран (iPhone).`,
    off: "Известията са изключени. Включете ги, за да научавате веднага, когато ваш близък проверява съмнително обаждане.",
    on: "Известията са включени на това устройство.",
    // One word for the state pill next to the title (the sentence below explains it).
    pillOn: "Включени",
    pillOff: "Изключени",
    pillBlocked: "Блокирани",
    pillUnavailable: "Недостъпни",
    blocked:
      "Браузърът блокира известията от този сайт. Разрешете ги от настройките на сайта (иконата до адреса) и презаредете страницата.",
    turnOn: "Включи известията",
    turnOff: "Изключи",
    working: "Момент…",
    // The person closed the browser's question without „Разреши“.
    notAllowed: "Известията не бяха разрешени. Можете да опитате отново.",
    failed: "Не успяхме да променим известията. Проверете връзката и опитайте отново.",
    // iPhone / iPad in a normal Safari tab: push works only from the home screen icon.
    iosIntro: `На iPhone известията работят само когато ${APP_NAME} е добавен към началния екран:`,
    iosStepShare: "Натиснете „Сподели“",
    iosStepAdd: "Изберете „Добави към началния екран“",
    iosStepOpen: `Отворете ${APP_NAME} от новата икона`,
  },
  // The „Инсталирай Scamly“ card on the home page and /family (W2-09,
  // src/components/pwa/InstallPrompt.tsx). The iPhone steps reuse pushOptIn.iosStep*.
  install: {
    title: `Инсталирай ${APP_NAME}`,
    // Android / Chrome: the browser can install the app with one tap.
    lead: `Добавете ${APP_NAME} на началния екран, за да го отваряте с едно докосване. На поддържаните устройства можете да разрешите известия.`,
    button: "Инсталирай",
    dismiss: "Не сега",
    // iPhone / iPad in Safari: three steps by hand.
    iosLead: `На iPhone добавете ${APP_NAME} към началния екран. Така се отваря като приложение и може да получава известия:`,
  },
  // The offline card /offline (W2-09, src/app/offline/route.ts), shown by the service
  // worker when a page can't load. The three rules reuse home.rulesTitle and home.rules.
  offline: {
    pageTitle: `Няма връзка – ${APP_NAME}`,
    title: "Няма връзка с интернет",
    lead: `Без интернет ${APP_NAME} не може да провери обаждането. Ако ви се обаждат за пари, запомнете:`,
    retry: "Опитайте отново",
  },
  // Voice input on the older person's text step (W2-10, src/components/protected/VoiceInput.tsx).
  voice: {
    start: "Говорете",
    stop: "Спри",
    listening: "Слушам… Говорете сега.",
    // {text} = what the browser has heard so far (not final yet).
    heard: "Чувам: „{text}“",
    added: "Добавено в полето.",
    privacyNote: `Гласът се превръща в текст от браузъра. ${APP_NAME} не записва звук.`,
    errorNoSpeech: "Не чух нищо. Натиснете „Говорете“ и опитайте пак.",
    errorNotAllowed:
      "Микрофонът не е разрешен. Разрешете го от настройките на браузъра или напишете текста.",
    errorNoMicrophone: "Не намерих микрофон. Можете да напишете текста.",
    errorNetwork: "Гласовото въвеждане се нуждае от интернет. Можете да напишете текста.",
    errorOther: "Гласовото въвеждане не проработи. Можете да напишете текста.",
  },
  // The admin area /admin (W3-06, src/components/admin/): users and roles, statistics
  // charts and the audit log. Also the error messages of /api/admin/*.
  admin: {
    hubTitle: "Панел на администратора",
    hubIntro:
      "Оттук управлявате ролите на профилите, следите статистиката и преглеждате дневника на важните действия.",
    tabsLabel: "Раздели на панела",
    tabUsers: "Потребители",
    tabStats: "Статистика",
    tabAudit: "Дневник",
    loading: "Зареждане…",
    retry: "Опитай отново",
    showMore: "Покажи още",
    loadingMore: "Зареждане на още…",
    // API errors
    searchTooLong: "Търсенето може да е най-много 100 знака.",
    roleInvalid: "Изберете роля: семейство, модератор или администратор.",
    cursorInvalid: "Невалидна страница на списъка. Презаредете страницата.",
    daysInvalid: "Изберете период от 7 до 90 дни.",
    ownRole: "Не можете да смените собствената си роля. Помолете друг администратор, ако е нужно.",
    deviceAccount: "Това е телефон на защитен човек. Ролята му не може да се променя оттук.",
    roleChangedMeanwhile:
      "Ролята на този профил току-що е била променена от друг администратор. Презаредете списъка.",
    // The role names (the database enum public.app_role).
    roleNames: {
      family: "Семейство",
      moderator: "Модератор",
      admin: "Администратор",
      protected: "Телефон на защитен човек",
    },
    // Users
    usersTitle: "Потребители",
    usersIntro:
      "Телефоните на защитените хора не са в този списък: те получават ролята си само чрез код за свързване.",
    searchLabel: "Търсене по име или имейл",
    searchHint: "Част от името или имейл с „@“.",
    roleFilterLabel: "Роля",
    roleFilterAll: "Всички роли",
    search: "Търси",
    usersEmpty: "Няма профили, които отговарят на търсенето.",
    noEmail: "Без имейл",
    createdOn: "Регистриран на {date}",
    roleSelectLabel: "Роля на {name}",
    selfNote: "Това сте вие. Собствената си роля не можете да смените.",
    youBadge: "вие",
    confirmTitle: "Да сменим ли ролята?",
    confirmText:
      "{name} ще стане „{role}“ (досега: „{oldRole}“). Промяната важи веднага и се записва в дневника.",
    confirmButton: "Смени ролята",
    confirmPending: "Сменяме…",
    cancel: "Отказ",
    roleChanged: "Ролята на {name} вече е „{role}“.",
    // Statistics
    statsTitle: "Статистика",
    periodLabel: "Период",
    periodDays: "{days} дни",
    periodRange: "От {from} до {to}",
    totalsChecks: "Проверки: {count}",
    totalsReports: "Сигнали: {count}",
    partialNote:
      "Данните са твърде много, затова числата може да не са пълни. Изберете по-кратък период.",
    noData: "Няма данни за този период.",
    showNumbers: "Покажи числата",
    tableDate: "Ден",
    tableTotal: "Общо",
    tableCount: "Брой",
    tableDistrict: "Област",
    tableLevel: "Ниво",
    tableScript: "Вид измама",
    maxLabel: "най-много {count} на ден",
    checksPerDayTitle: "Проверки по дни",
    checksPerDayText: "Всеки стълб е един ден; цветовете показват резултата от проверката.",
    checksByLevelTitle: "Резултат от проверките",
    checksByScriptTitle: "Видове измами в проверките",
    checksByScriptText: "Само завършените проверки.",
    reportsByDistrictTitle: "Сигнали по области",
    reportsByDistrictText: "Десетте области с най-много сигнали, подадени през периода.",
    reportStatuses: {
      approved: "Одобрени",
      pending: "Чакат преглед",
      rejected: "Отхвърлени",
    },
    levelNames: {
      red: "Признаци на измама",
      yellow: "Съмнително обаждане",
      green: "Без типични признаци",
      unfinished: "Незавършена проверка",
    },
    // Audit log
    auditTitle: "Дневник на действията",
    auditIntro:
      "Всеки ред е важно действие: смяна на роля, свързан или премахнат телефон, промяна на схема. Редовете не могат да се променят или изтриват.",
    auditEmpty: "Дневникът е празен.",
    auditNoActor: "Без профил",
    auditBy: "От: {name}",
    auditTarget: "Обект: {target}",
    // Short names of the actions in audit_log.action (unknown ones show the code).
    actions: {
      role_changed: "Смяна на роля",
      pairing_code_created: "Създаден код за свързване",
      device_paired: "Свързан телефон",
      device_revoked: "Премахнат телефон",
      person_deleted: "Изтрит защитен човек",
      invite_created: "Създадена покана",
      invite_redeemed: "Приета покана",
      check_acknowledged: "Близък пое обаждането",
      identity_not_me: "Близък отговори „Не съм аз“",
      script_created: "Създадена схема",
      script_updated: "Променена схема",
      script_published: "Публикувана схема",
      report_approved: "Одобрен сигнал",
      report_rejected: "Отхвърлен сигнал",
    },
    // Names of audit_log.target_type.
    targets: {
      profile: "Профил",
      device: "Телефон",
      pairing_code: "Код за свързване",
      protected_person: "Защитен човек",
      contact_invite: "Покана",
      trusted_contact: "Доверен контакт",
      check: "Проверка",
      identity_check: "Въпрос „Провери истинския“",
      scam_script: "Схема",
      report: "Сигнал",
    },
    // Pieces of the short summary of audit_log.details (built on the server).
    summary: {
      roleChange: "{from} → {to}",
      slug: "адрес: {slug}",
      published: "публикувана",
      draft: "чернова",
      fields: "променени полета: {count}",
      priority: "място в списъка: {priority}",
      devicesRevoked: "премахнати телефони: {count}",
      personDeleted: "при изтриване на защитен човек",
      linkedExisting: "свързан със съществуващ контакт",
    },
  },
  // Temporary pages of the logged-in areas (designed later in Session F).
  areas: {
    forbiddenHelp:
      "Проверете дали сте влезли с правилния профил или се върнете към началната страница.",
    admin: "Панел на администратора",
    protected: "Телефон на защитения човек",
    placeholderNote: "Временна страница. Истинският дизайн предстои.",
    forbiddenTitle: "Нямате достъп",
    forbiddenText: "Тази страница не е предназначена за вашия профил.",
  },
  help: {
    link: "Помощ",
    back: "Обратно към началния екран",
    guides: {
      protected: {
        title: "Проверка на обаждане",
        screenshotAlt: "Началният екран с големия бутон „Обаждат ми се за пари!“.",
        steps: [
          "При съмнително обаждане натиснете големия бутон. Можете да проверите и след като затворите.",
          "Ако казват, че са ваш близък, докоснете името на човека, за когото се представят. Scamly ще попита истинския човек на собствения му телефон („Провери истинския“).",
          "Докато чакате, отговорете на въпросите на екрана. Ако желаете, напишете какво ви казаха по телефона.",
          "Прочетете резултата. Ако има бутон за обаждане на близък, можете да го използвате.",
        ],
      },
      family: {
        title: "Помощ за близки",
        screenshotAlt: "Списъкът с хората, които пазите, и бутонът „Добави човек“.",
        steps: [
          "От началния екран добавете човека, когото искате да защитите.",
          "Отворете неговия профил и създайте код за свързване. Въведете кода на телефона му на страницата за свързване.",
          "Отворете „Сигнали“, за да видите проверките. Ако можете да се обадите, потвърдете от екрана на сигнала.",
          "Ако някой се представи за вас, ще получите въпроса „Ти ли си?“ („Провери истинския“). Отговорете веднага: „Не съм аз — обаждам ти се сега!“ или „Аз съм“.",
        ],
      },
      moderator: {
        title: "Помощ за модератори",
        screenshotAlt: "Чакащ сигнал с бутоните „Одобри“ и „Отхвърли“.",
        steps: [
          "Отворете „Сигнали“, за да прегледате чакащите сигнали.",
          "Одобрете сигнала или го отхвърлете, като посочите причина.",
          "От библиотеката със схеми можете да добавяте и редактирате описания и ключови думи.",
        ],
      },
      admin: {
        title: "Помощ за администратори",
        screenshotAlt: "Разделите „Потребители“, „Статистика“ и „Дневник“ в панела.",
        steps: [
          "В раздела за потребители прегледайте профилите и техните роли.",
          "Използвайте статистиката, за да проследите обобщените данни за проверките и сигналите.",
          "Отворете журнала, за да видите записаните административни действия.",
        ],
      },
    },
  },
  // Fictional demo content used only when populating the agreed test database.
  // The demo family (D34): the mother Мария is protected; her son Иван created the
  // family profile, her daughter Ана is the second trusted contact.
  seed: {
    familyName: "Иван Петров",
    contactName: "Ана Петрова",
    moderatorName: "Демо модератор",
    adminName: "Демо администратор",
    personName: "Мария Петрова",
    deviceLabel: "Демо телефон на Мария",
    policeCheckText: "Казаха, че са от полицията, и поискаха пари за акция.",
    bankCheckText: "От банката напомниха, че документът ми е готов в клона. Не поискаха нищо.",
    pendingReportText: "Обаждащият се поиска спешно пари и каза да не споделям с никого.",
    approvedReportText: "Представиха се за полицаи и поискаха пари за залавяне на измамници.",
  },
  // The juror demo kit (P-12, scripts/demo-kit.ts): the name of the juror's place in
  // the demo Мария's list (the juror plays her real son and is asked first).
  demoKit: {
    jurorName: "Георги",
  },
} as const;
