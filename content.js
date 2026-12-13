/* إيطاليانو — محتوى تطبيق تعلّم الإيطالي لكيرو (مستوى B1)
   كل النصوص الإيطالية اللي محتاجة نطق بتتجمّع أوتوماتيك في audio/manifest.json */
var CONTENT = {
  meta: {
    app: "إيطاليانو",
    owner: "كيرو",
    level: "B1",
    built: "2026-12-13"
  },

  lessons: [
    {
      id: "l01", unit: 1, tag: "قواعد",
      title: "Il presente indicativo",
      titleAr: "المضارع — مراجعة سريعة",
      intro: "قبل ما ندخل على الحاجات الصعبة، نثبّت المضارع. الإيطالي بيصرّف الفعل مع كل ضمير، وده أهم فرق بينه وبين العربي.",
      rules: [
        {
          h: "الأفعال المنتظمة",
          ar: "ثلاث مجموعات: -are و -ere و -ire. شيل النهاية وحط نهاية الضمير. مثال parlare: parlo, parli, parla, parliamo, parlate, parlano.",
          ex: [
            { it: "Ogni mattina prendo un caffè al bar sotto casa.", ar: "كل صباح باخد قهوة في البار اللي تحت البيت." },
            { it: "Noi studiamo l'italiano da sei mesi.", ar: "إحنا بندرس إيطالي من ست شهور." }
          ]
        },
        {
          h: "أفعال لازم تحفظها",
          ar: "essere و avere و fare و andare و potere و dovere و volere. دول بيطلعوا في كل جملة تقريبًا.",
          ex: [
            { it: "Non posso venire stasera perché devo lavorare.", ar: "مش قادر أجيلك النهاردة بالليل لأني لازم أشتغل." }
          ]
        }
      ],
      quiz: [
        { q: "Domani ___ al lavoro in metro.", options: ["vado", "vai", "andiamo", "vanno"], a: 0, ar: "بكرة بروح الشغل بالمترو." },
        { q: "Loro ___ sempre in ritardo.", options: ["arriva", "arrivo", "arrivano", "arriviamo"], a: 2, ar: "هما دايمًا متأخرين." },
        { q: "Io non ___ dove ho messo le chiavi.", options: ["sa", "so", "sai", "sappiamo"], a: 1, ar: "أنا مش عارف حطيت المفاتيح فين." }
      ]
    },
    {
      id: "l02", unit: 1, tag: "قواعد",
      title: "Passato prossimo o imperfetto",
      titleAr: "الماضي القريب ولا الماضي الناقص؟",
      intro: "ده أكتر حاجة بتلغبط في B1. القاعدة بسيطة: passato prossimo للحاجة اللي حصلت وخلصت، imperfetto للوصف والعادة والجو العام.",
      rules: [
        {
          h: "passato prossimo = حدث وانتهى",
          ar: "حاجة حصلت في وقت محدد وخلصت. بيتكوّن من avere/essere + participio passato. مع essere البارتيسيبو بيتطابق (andato/andata).",
          ex: [
            { it: "Ieri ho perso l'autobus e sono arrivato tardi.", ar: "امبارح فوّتت الأتوبيس ووصلت متأخر." }
          ]
        },
        {
          h: "imperfetto = وصف وعادة",
          ar: "كان بيحصل دايمًا، أو وصف للحالة والجو. parlare: parlavo, parlavi, parlava, parlavamo, parlavate, parlavano.",
          ex: [
            { it: "Da bambino andavo sempre al mare con mio nonno.", ar: "وأنا صغير كنت دايمًا بروح البحر مع جدي." },
            { it: "Fuori pioveva e non c'era nessuno per strada.", ar: "بره كانت الدنيا بتمطر ومفيش حد في الشارع." }
          ]
        },
        {
          h: "الاتنين في جملة واحدة",
          ar: "الخلفية بـ imperfetto والحدث بـ passato prossimo: «كنت واقف في المحطة لما الموبايل وقع».",
          ex: [
            { it: "Stavo uscendo quando mi ha chiamato il capo.", ar: "كنت خارج لما المدير كلمني." }
          ]
        }
      ],
      quiz: [
        { q: "Quando ero piccolo, ___ sempre la domenica a casa dei nonni.", options: ["sono andato", "andavo", "vado", "andrò"], a: 1, ar: "وأنا صغير كنت دايمًا بروح عند الجد يوم الحد." },
        { q: "Ieri sera ___ una pizza e poi sono uscito.", options: ["mangiavo", "ho mangiato", "mangio", "mangerò"], a: 1, ar: "امبارح بالليل أكلت بيتزا وبعدها خرجت." },
        { q: "Mentre ___, mi hanno rubato il portafoglio.", options: ["ho camminato", "camminavo", "cammino", "camminerò"], a: 1, ar: "وأنا ماشي حد سرق المحفظة." }
      ]
    },
    {
      id: "l03", unit: 1, tag: "قواعد",
      title: "Il futuro semplice",
      titleAr: "المستقبل البسيط",
      intro: "المستقبل في الإيطالي بيتكوّن بتغيير نهاية الفعل. وبيستخدم كمان للتوقّع والاحتمال، مش بس للحاجة اللي هتحصل بكرة.",
      rules: [
        {
          h: "التكوين",
          ar: "parlare → parler- + ò, ai, à, emo, ete, anno. الأفعال اللي على -ere بتحول الـ e لـ e (prenderò). كتير من أفعال -ire بتحول لـ -ir (finirò).",
          ex: [
            { it: "Domani parlerò con il mio capo.", ar: "بكرة هتكلم مع مديري." }
          ]
        },
        {
          h: "أفعال شاذة مهمة",
          ar: "essere → sarò، avere → avrò، fare → farò، andare → andrò، potere → potrò، dovere → dovrò، venire → verrò، vedere → vedrò.",
          ex: [
            { it: "Non so se potrò arrivare prima delle otto.", ar: "مش عارف أقدر أوصل قبل التمانية ولا لأ." }
          ]
        },
        {
          h: "المستقبل للاحتمال",
          ar: "«Sarà a casa» يعني «يظهر إنه في البيت». مش لازم يكون مستقبل حقيقي.",
          ex: [
            { it: "Non risponde: avrà il telefono in silenzioso.", ar: "مش بيرد: يظهر إن الموبايل سايلنت." }
          ]
        }
      ],
      quiz: [
        { q: "La settimana prossima ___ in Italia per lavoro.", options: ["vado", "andrò", "andrei", "andavo"], a: 1, ar: "الأسبوع الجاي هروح إيطاليا للشغل." },
        { q: "___ finire il progetto entro venerdì?", options: ["Potrai", "Puoi", "Potresti", "Potevi"], a: 0, ar: "هتقدر تخلص المشروع قبل الجمعة؟" },
        { q: "Non ha risposto: ___ ancora a letto.", options: ["sarà", "è", "era", "sarebbe"], a: 0, ar: "مردّش: يظهر لسه في السرير." }
      ]
    },
    {
      id: "l04", unit: 2, tag: "قواعد",
      title: "Il condizionale presente",
      titleAr: "«كنت هعمل» — الشرطي الحاضر",
      intro: "ده الفعل اللي بتستخدمه عشان تبقى مؤدب أو تتكلم عن حاجة مش مضمونة. في الإيطالي بيعمل شغل «كنت + هعمل» في المصري.",
      rules: [
        {
          h: "التكوين",
          ar: "نفس جذر المستقبل + نهايات: ei, esti, ebbe, emmo, este, ebbero. parlare → parlerei. essere → sarei، avere → avrei، fare → farei.",
          ex: [
            { it: "Vorrei un caffè, per favore.", ar: "عايز قهوة لو سمحت. (بأدب)" },
            { it: "Secondo me dovresti parlarne con lui.", ar: "من رأيي لازم تتكلم معاه في الموضوع." }
          ]
        },
        {
          h: "الطلب المؤدب",
          ar: "في المطعم أو المحل: vorrei / potrei / mi piacerebbe. أحسن من «voglio» اللي بتبان أوامر.",
          ex: [
            { it: "Potrebbe portarmi il conto, per favore?", ar: "ممكن تجيبلي الحساب لو سمحت؟" }
          ]
        },
        {
          h: "مع «se» التخيلي",
          ar: "se + imperfetto ... + condizionale. «Se avessi tempo, viaggerei» = لو كان عندي وقت كنت سافرت.",
          ex: [
            { it: "Se avessi più soldi, cambierei casa.", ar: "لو كان معايا فلوس أكتر كنت غيرت البيت." }
          ]
        }
      ],
      quiz: [
        { q: "___ un bicchiere d'acqua, per favore.", options: ["Vorrei", "Voglio", "Volevo", "Vorrei avere"], a: 0, ar: "عايز كوباية مياه لو سمحت." },
        { q: "Se avessi tempo, ___ di più.", options: ["leggo", "leggerò", "leggerei", "leggevo"], a: 2, ar: "لو كان عندي وقت كنت قريت أكتر." },
        { q: "___ aiutarmi con questa valigia?", options: ["Potresti", "Puoi", "Potrai", "Potevi"], a: 0, ar: "ممكن تساعدني في الشنطة دي؟" }
      ]
    },
    {
      id: "l05", unit: 2, tag: "قواعد",
      title: "Il congiuntivo presente (forme)",
      titleAr: "صيغة الشك — الشكل",
      intro: "الـ congiuntivo هو الفعل اللي بيطلع بعد «أعتقد إن» و«عايز إن» و«ممكن إن». شكله مختلف في io / tu / lui / loro، وده أهم حاجة تحفظها.",
      rules: [
        {
          h: "التكوين",
          ar: "من صيغة io في المضارع: شيل الـ -o وحط -i, -i, -i, -iamo, -iate, -ino. parlare → (che io) parli. prendere → prenda. dormire → dorma.",
          ex: [
            { it: "Penso che tu abbia ragione.", ar: "أنا شايف إنك معاك حق." },
            { it: "Spero che venga anche lei.", ar: "أتمنى إنها تيجي هي كمان." }
          ]
        },
        {
          h: "أفعال شاذة لازم تحفظها",
          ar: "essere → sia, sia, sia, siamo, siate, siano. avere → abbia. andare → vada. fare → faccia. potere → possa. dovere → debba. volere → voglia. sapere → sappia.",
          ex: [
            { it: "È importante che tu sia puntuale.", ar: "مهم إنك تكون في الميعاد." }
          ]
        },
        {
          h: "إمتى يظهر",
          ar: "بعد: penso che, credo che, spero che, voglio che, è importante che, prima che, affinché. لو الفاعل واحد في الجملتين، بتستخدم «di + مصدر» بدل الـ congiuntivo.",
          ex: [
            { it: "Voglio che tu mi chiami appena arrivi.", ar: "عايزك تكلمني أول ما توصل." }
          ]
        }
      ],
      quiz: [
        { q: "Credo che lui ___ ragione.", options: ["ha", "abbia", "avrebbe", "avrà"], a: 1, ar: "أنا شايف إنه معاه حق." },
        { q: "Spero che voi ___ presto.", options: ["arrivate", "arriviate", "arriverete", "arrivavate"], a: 1, ar: "أتمنى إنكم توصلوا قريب." },
        { q: "È meglio che tu ___ a casa adesso.", options: ["vai", "vada", "andrai", "andavi"], a: 1, ar: "أحسن إنك تروح البيت دلوقتي." }
      ]
    },
    {
      id: "l06", unit: 2, tag: "قواعد",
      title: "Congiuntivo o indicativo?",
      titleAr: "إمتى congiuntivo وإمتى عادي",
      intro: "مش كل جملة فيها «che» بتاخد congiuntivo. الفرق بين الحقيقة والتخمين.",
      rules: [
        {
          h: "حقيقة → indicativo",
          ar: "لو بتقول حاجة متأكد منها: so che, è vero che, è chiaro che, secondo me (بحسبان رأي واضح).",
          ex: [
            { it: "So che lui lavora qui da dieci anni.", ar: "أنا عارف إنه شغال هنا من عشر سنين." },
            { it: "È vero che il treno è in ritardo.", ar: "صح إن القطر متأخر." }
          ]
        },
        {
          h: "رأي/شك/رغبة → congiuntivo",
          ar: "penso che, credo che, mi sembra che, dubito che, non sono sicuro che, voglio che, spero che.",
          ex: [
            { it: "Mi sembra che questo ristorante sia troppo caro.", ar: "حاسس إن المطعم ده غالي أوي." }
          ]
        },
        {
          h: "الروابط اللي بتاخده دايمًا",
          ar: "benché, nonostante, affinché, prima che, purché, a meno che. أما «perché» و«quando» فبياخدوا indicativo لو بيتكلموا عن حقيقة.",
          ex: [
            { it: "Benché sia stanco, vengo con voi.", ar: "رغم إني تعبان، هجيلكم." }
          ]
        }
      ],
      quiz: [
        { q: "So che Maria ___ a Roma.", options: ["abiti", "abita", "abiterà", "abiterebbe"], a: 1, ar: "أنا عارف إن ماريا ساكنة في روما." },
        { q: "Penso che questo film ___ noioso.", options: ["è", "sia", "sarà", "sarebbe"], a: 1, ar: "شايف إن الفيلم ده ممل." },
        { q: "Benché ___ poco tempo, ti aiuto.", options: ["ho", "abbia", "avrò", "avrei"], a: 1, ar: "رغم إن وقتي قليل، هساعدك." }
      ]
    },
    {
      id: "l07", unit: 2, tag: "قواعد",
      title: "Pronomi diretti e «ne»",
      titleAr: "ضمائر المفعول المباشر و«ne»",
      intro: "بدل ما تعيد الاسم، بتحط ضمير صغير قبله. ده اللي بيخلي كلامك يبان طبيعي مش مترجم.",
      rules: [
        {
          h: "lo, la, li, le",
          ar: "lo = هو (مذكر مفرد)، la = هي، li = هما مذكر، le = هما مؤنث. بيقفوا قبل الفعل، ولو مع infinito بيتعلقوا في آخره: vederlo.",
          ex: [
            { it: "Il libro? L'ho già letto.", ar: "الكتاب؟ أنا قريته خلاص." },
            { it: "Le chiavi le ho messe sul tavolo.", ar: "المفاتيح حطيتها على الترابيزة." }
          ]
        },
        {
          h: "ne = منها/منه",
          ar: "بتستخدم ne عشان تحل محل «di + اسم» أو كمية: «Quanti caffè? Ne prendo uno».",
          ex: [
            { it: "Vorrei del pane, ma non ne ho bisogno oggi.", ar: "عايز عيش، بس مش محتاجه النهاردة." },
            { it: "Quanti fratelli hai? Ne ho due.", ar: "عندك كام أخ؟ عندي اتنين." }
          ]
        },
        {
          h: "الماضي مع الضمائر",
          ar: "الضمير بييجي قبل الفعل المساعد، والـ participio بيتطابق مع lo/la/li/le: «L'ho vista» (شفتها).",
          ex: [
            { it: "Le ho chiamate tutte e tre.", ar: "كلمت التلاتة بتوعهم." }
          ]
        }
      ],
      quiz: [
        { q: "Hai comprato il pane? — Sì, ___ ho comprato.", options: ["lo", "la", "li", "ne"], a: 0, ar: "اشتريت العيش؟ — أيوه اشتريته." },
        { q: "Quanti caffè bevi al giorno? — ___ bevo tre.", options: ["Li", "Le", "Ne", "Lo"], a: 2, ar: "بتشرب كام قهوة في اليوم؟ — بشرب تلاتة." },
        { q: "Hai visto le ragazze? — Sì, ___ ho viste.", options: ["li", "le", "la", "ne"], a: 1, ar: "شفت البنات؟ — أيوه شفتهم." }
      ]
    },
    {
      id: "l08", unit: 2, tag: "قواعد",
      title: "Pronomi indiretti",
      titleAr: "ضمائر المفعول غير المباشر",
      intro: "دي اللي معناها «ليّا / ليك / ليه». بتيجي قبل الفعل ومابتتغيرش في الماضي.",
      rules: [
        {
          h: "mi, ti, gli, le, ci, vi, gli",
          ar: "gli = ليه أو ليهم. le = ليها. ci = لينا. vi = ليكم.",
          ex: [
            { it: "Gli ho detto che arrivo alle sei.", ar: "قلتله إني هوصل الساعة ستة." },
            { it: "Le mando il messaggio subito.", ar: "هبعتلها الرسالة على طول." }
          ]
        },
        {
          h: "أفعال بتيجي مع الضمير دايمًا",
          ar: "telefonare a, scrivere a, dire a, dare a, piacere a, sembrare a, mancare a. الفعل اللي بياخد «a» بياخد ضمير غير مباشر.",
          ex: [
            { it: "Mi sembra una buona idea.", ar: "حاسس إنها فكرة حلوة." },
            { it: "Ci manca solo il pane.", ar: "ناقصنا بس العيش." }
          ]
        }
      ],
      quiz: [
        { q: "Hai scritto a tua sorella? — Sì, ___ ho scritto ieri.", options: ["la", "le", "gli", "li"], a: 1, ar: "كتبت لأختك؟ — أيوه كتبتلها امبارح." },
        { q: "___ piace questo posto?", options: ["Ti", "Tu", "Tuo", "Te"], a: 0, ar: "يعجبك المكان ده؟" },
        { q: "Non ___ ho detto niente ai ragazzi.", options: ["gli", "li", "le", "ci"], a: 0, ar: "مقلتلهمش حاجة للولاد." }
      ]
    },
    {
      id: "l09", unit: 3, tag: "قواعد",
      title: "Pronomi combinati",
      titleAr: "ضميرين على بعض",
      intro: "لما تجمع مباشر + غير مباشر: «هبعتهولك». الإيطالي بيقلب الترتيب: غير المباشر الأول وبعدها المباشر.",
      rules: [
        {
          h: "mi + lo = me lo",
          ar: "mi → me, ti → te, ci → ce, vi → ve, gli/le → glie. وبعدها lo/la/li/le/ne.",
          ex: [
            { it: "Me lo puoi spiegare di nuovo?", ar: "ممكن تشرحهولي تاني؟" },
            { it: "Te la mando per email.", ar: "هبعتهالك على الإيميل." }
          ]
        },
        {
          h: "glielo / gliela",
          ar: "لما تجمع gli/le + lo/la بتبقى كلمة واحدة: glielo, gliela, glieli, gliele.",
          ex: [
            { it: "Glielo dico domani.", ar: "هقولهوله بكرة." }
          ]
        }
      ],
      quiz: [
        { q: "Il libro? ___ presto domani.", options: ["Te lo", "Ti lo", "Lo te", "Me ti"], a: 0, ar: "الكتاب؟ هسلفهولك بكرة." },
        { q: "Le chiavi ___ do io a lui.", options: ["gliele", "le gli", "gli le", "le"], a: 0, ar: "المفاتيح أنا اللي هديهاله." },
        { q: "___ spieghi tu o lo faccio io?", options: ["Glielo", "Lo gli", "Gli lo", "Gliela"], a: 0, ar: "هتشرحهوله انت ولا أنا أعملها؟" }
      ]
    },
    {
      id: "l10", unit: 3, tag: "قواعد",
      title: "Preposizioni articolate",
      titleAr: "حروف الجر + الأداة",
      intro: "di + il = del. a + la = alla. الحاجات الصغيرة دي بتفرق كتير في الكلام الطبيعي.",
      rules: [
        {
          h: "الجدول",
          ar: "di: del, dello, della, dei, degli, delle. a: al, allo, alla, ai, agli, alle. da: dal... in: nel... su: sul... con: col...",
          ex: [
            { it: "Vado al mercato con la mia amica.", ar: "بروح السوق مع صاحبتي." },
            { it: "Il libro è sul tavolo della cucina.", ar: "الكتاب على ترابيزة المطبخ." }
          ]
        },
        {
          h: "الاختصارات المهمة",
          ar: "in + il = nel، a + il = al، di + il = del. مافيش «a la» — دايما alla. و«di il» غلط — دايما del.",
          ex: [
            { it: "Abitiamo nel centro della città.", ar: "إحنا ساكنين في وسط البلد." }
          ]
        }
      ],
      quiz: [
        { q: "Andiamo ___ cinema stasera?", options: ["al", "a il", "allo", "del"], a: 0, ar: "هنروح السينما النهاردة بالليل؟" },
        { q: "La farmacia è accanto ___ banca.", options: ["a la", "alla", "alla la", "della"], a: 1, ar: "الصيدلية جنب البنك." },
        { q: "Ho bisogno ___ tuo aiuto.", options: ["di il", "del", "dello", "dei"], a: 1, ar: "محتاج مساعدتك." }
      ]
    },
    {
      id: "l11", unit: 3, tag: "قواعد",
      title: "Preposizioni di luogo e tempo",
      titleAr: "in, a, da, per, tra",
      intro: "«في» في الإيطالي مش كلمة واحدة. in للبلد والمنطقة، a للمدينة والعنوان، da عند الشخص.",
      rules: [
        {
          h: "المكان",
          ar: "in Italia / in Egitto، a Roma / a Milano، da Marco (عند ماركو)، al lavoro، in ufficio، a casa.",
          ex: [
            { it: "Vivo al Cairo, ma lavoro in un ufficio a Giza.", ar: "ساكن في القاهرة، بس بشتغل في مكتب في الجيزة." },
            { it: "Vado da mia madre ogni venerdì.", ar: "بروح عند أمي كل جمعة." }
          ]
        },
        {
          h: "الزمن",
          ar: "in = في (شهر/سنة/فصل)، a = الساعة، da = من (مدة مستمرة)، per = لمدة، tra/fra = بعد (وقت جاي).",
          ex: [
            { it: "Studio l'italiano da due anni.", ar: "بدرس إيطالي من سنتين." },
            { it: "Ci vediamo tra un'ora.", ar: "نتقابل بعد ساعة." }
          ]
        }
      ],
      quiz: [
        { q: "Vado ___ Italia la settimana prossima.", options: ["a", "in", "da", "per"], a: 1, ar: "هروح إيطاليا الأسبوع الجاي." },
        { q: "Abito qui ___ tre anni.", options: ["per", "da", "in", "tra"], a: 1, ar: "ساكن هنا من تلات سنين." },
        { q: "Il treno parte ___ otto.", options: ["alle", "a le", "in", "di"], a: 0, ar: "القطر بيقوم الساعة تمانية." }
      ]
    },
    {
      id: "l12", unit: 3, tag: "قواعد",
      title: "Comparativi e superlativi",
      titleAr: "المقارنة والتفضيل",
      intro: "più ... di = أكتر من. il più ... = الأكتر. وخد بالك من الشواذ.",
      rules: [
        {
          h: "المقارنة",
          ar: "più/meno + صفة + di (قبل اسم/ضمير) أو che (قبل فعل/صفة تانية). «È più alto di me» — «È più facile dire che fare».",
          ex: [
            { it: "Questo esame è più difficile del precedente.", ar: "الامتحان ده أصعب من اللي قبله." }
          ]
        },
        {
          h: "التفضيل",
          ar: "il più + صفة: «il più buono». أو superlativi خاصة: buono → migliore/il migliore، cattivo → peggiore، grande → maggiore، piccolo → minore.",
          ex: [
            { it: "È il ristorante migliore della zona.", ar: "ده أحسن مطعم في المنطقة." }
          ]
        },
        {
          h: "يساوي",
          ar: "così ... come / tanto ... quanto. «È tanto simpatico quanto suo fratello».",
          ex: [
            { it: "Il mio italiano è migliorato molto quest'anno.", ar: "إيطاليتي اتحسنت كتير السنة دي." }
          ]
        }
      ],
      quiz: [
        { q: "Milano è ___ grande di Napoli.", options: ["più", "il più", "molto", "tanto"], a: 0, ar: "ميلانو أكبر من نابولي." },
        { q: "Questo è ___ film che ho visto quest'anno.", options: ["il migliore", "meglio", "più buono", "migliore"], a: 0, ar: "ده أحسن فيلم شفته السنة دي." },
        { q: "Parlare è più facile ___ capire.", options: ["di", "che", "come", "quanto"], a: 1, ar: "الكلام أسهل من الفهم." }
      ]
    },
    {
      id: "l13", unit: 3, tag: "قواعد",
      title: "Il periodo ipotetico del 2° tipo",
      titleAr: "«لو كان... كان»",
      intro: "الجملة الشرطية التخيلية: se + congiuntivo imperfetto + condizionale. يعني avessi, fossi, potessi.",
      rules: [
        {
          h: "الشكل",
          ar: "Se + (che io) avessi/fossi/potessi ... + avrei/farei/andrei. النهايات: -ssi, -ssi, -sse, -ssimo, -ste, -ssero.",
          ex: [
            { it: "Se avessi più tempo, studierei anche il francese.", ar: "لو كان عندي وقت أكتر كنت درست فرنساوي كمان." },
            { it: "Se fossi in te, accetterei l'offerta.", ar: "لو كنت مكانك كنت قبلت العرض." }
          ]
        },
        {
          h: "النوع التالت (ماضي)",
          ar: "Se + congiuntivo trapassato (avessi fatto) + condizionale passato (avrei fatto). «Se avessi studiato, avrei superato l'esame».",
          ex: [
            { it: "Se avessi saputo, sarei venuto prima.", ar: "لو كنت عرفت، كنت جيت بدري." }
          ]
        }
      ],
      quiz: [
        { q: "Se ___ ricco, comprerei una casa al mare.", options: ["sono", "fossi", "sarò", "sia"], a: 1, ar: "لو كنت غني كنت اشتريت بيت على البحر." },
        { q: "Se avessi tempo, ___ con te.", options: ["vengo", "verrei", "verrò", "venissi"], a: 1, ar: "لو كان عندي وقت كنت جيت معاك." },
        { q: "Se avessi studiato, ___ l'esame.", options: ["superavo", "avrei superato", "supererò", "superi"], a: 1, ar: "لو كنت درست كنت عدّيت الامتحان." }
      ]
    },
    {
      id: "l14", unit: 4, tag: "قواعد",
      title: "L'imperativo",
      titleAr: "الأمر والنهي",
      intro: "للأمر المباشر: informale مع الأصحاب، formale مع الغرب. والنهي له شكل خاص.",
      rules: [
        {
          h: "informale (tu / voi)",
          ar: "parla! / parlate! — prendi! / prendete! — dormi! / dormite! الأفعال الشاذة: va' (andare), fa' (fare), da' (dare), sta' (stare), di' (dire).",
          ex: [
            { it: "Prendi la prima strada a destra.", ar: "خد أول شارع على اليمين." },
            { it: "Fatemi sapere se avete bisogno.", ar: "قولولي لو محتاجين حاجة." }
          ]
        },
        {
          h: "formale (Lei)",
          ar: "بياخد شكل congiuntivo: parli! / prenda! / vada! / faccia! — ودايمًا معاه الضمائر: mi dica, mi scusi.",
          ex: [
            { it: "Mi scusi, può ripetere più lentamente?", ar: "لو سمحت، ممكن تعيد تاني بشويش؟" }
          ]
        },
        {
          h: "النهي",
          ar: "مع tu: non + infinito (non parlare!). مع Lei: non + congiuntivo (non parli!).",
          ex: [
            { it: "Non preoccuparti, ci penso io.", ar: "متقلقش، أنا هتصرف." }
          ]
        }
      ],
      quiz: [
        { q: "___ piano, per favore! (Lei)", options: ["Parla", "Parli", "Parlare", "Parlerai"], a: 1, ar: "اتكلم بشويش لو سمحت." },
        { q: "___ preoccuparti per me.", options: ["Non", "No", "Niente", "Mai"], a: 0, ar: "متقلقش عليّا." },
        { q: "Ragazzi, ___ attenzione!", options: ["fate", "faccia", "fai", "fanno"], a: 0, ar: "يا ولاد، خدوا بالكم!" }
      ]
    },
    {
      id: "l15", unit: 4, tag: "قواعد",
      title: "Verbi riflessivi e «ci»",
      titleAr: "الأفعال الانعكاسية و«ci»",
      intro: "svegliarsi, alzarsi, sentirsi: الفعل بيرجع على الفاعل. و«ci» بتعمل شغل كتير: «فيه»، «إحنا»، «عليها».",
      rules: [
        {
          h: "الانعكاسية",
          ar: "mi, ti, si, ci, vi, si + الفعل. في الماضي مع essere: «mi sono svegliato». مع infinito الضمير بيتعلق: «devo alzarmi».",
          ex: [
            { it: "Mi sono svegliato tardi e ho perso il treno.", ar: "صحيت متأخر وفوّتت القطر." },
            { it: "Ci vediamo domani alle sette.", ar: "نتقابل بكرة الساعة سبعة." }
          ]
        },
        {
          h: "«ci» بمعنى فيه",
          ar: "c'è = فيه (مفرد)، ci sono = فيه (جمع). وفي تعبيرات: ci vuole (محتاج/لازم)، ce la faccio (أقدر).",
          ex: [
            { it: "In centro ci sono troppi turisti.", ar: "في وسط البلد سياح أكتر من اللازم." },
            { it: "Ci vuole pazienza con questo lavoro.", ar: "الشغل ده محتاج صبر." }
          ]
        }
      ],
      quiz: [
        { q: "Ogni mattina ___ alle sei.", options: ["sveglio", "mi sveglio", "si sveglio", "svegliai"], a: 1, ar: "كل صباح بصحى الساعة ستة." },
        { q: "In questa strada ___ due banche.", options: ["c'è", "ci sono", "ci vuole", "ci sta"], a: 1, ar: "في الشارع ده بنكين." },
        { q: "Non ___ la faccio più.", options: ["ci", "mi", "si", "ti"], a: 0, ar: "مش قادر أكمل كده." }
      ]
    },
    {
      id: "l16", unit: 4, tag: "قواعد",
      title: "Condizionale passato",
      titleAr: "«كنت هعمل» في الماضي",
      intro: "avrei fatto, sarei andato = كان هيحصل. وبتستخدمها كمان لنقل كلام: «قال إنه هيجي».",
      rules: [
        {
          h: "التكوين",
          ar: "avere/essere في الشرطي (avrei/sarei) + participio. مع essere البارتيسيبو بيتطابق: sarei andata.",
          ex: [
            { it: "Avrei voluto aiutarti, ma non potevo.", ar: "كنت عايز أساعدك، بس مكنتش أقدر." }
          ]
        },
        {
          h: "نقل الكلام",
          ar: "«Vengo domani» → Ha detto che sarebbe venuto domani. المستقبل بيتحول لـ condizionale passato.",
          ex: [
            { it: "Ha detto che sarebbe arrivato alle nove.", ar: "قال إنه هيوصل الساعة تسعة." }
          ]
        }
      ],
      quiz: [
        { q: "___ venire, ma avevo troppo lavoro.", options: ["Sarei voluto", "Avrei voluto", "Volevo", "Vorrei"], a: 1, ar: "كنت عايز أجي، بس كان عندي شغل كتير." },
        { q: "Mi ha detto che ___ il mese dopo.", options: ["partirà", "sarebbe partito", "parte", "partiva"], a: 1, ar: "قالي إنه هيسافر الشهر اللي بعده." },
        { q: "Pensavo che tu ___ già a casa.", options: ["sei", "fossi", "sarai", "saresti stato"], a: 1, ar: "كنت فاكر إنك في البيت خلاص." }
      ]
    },
    {
      id: "l17", unit: 4, tag: "قواعد",
      title: "I connettivi",
      titleAr: "روابط الكلام",
      intro: "الروابط دي اللي بتخلي كلامك يبان B1 مش A1: perché, quindi, però, anche se, mentre, siccome.",
      rules: [
        {
          h: "الأساسية",
          ar: "perché = عشان (سبب). quindi = فبالتالي. però/ma = بس. anche se = حتى لو. mentre = بينما. siccome = بما إن (بتيجي في أول الجملة).",
          ex: [
            { it: "Siccome pioveva, siamo rimasti a casa.", ar: "بما إن الدنيا كانت بتمطر، قعدنا في البيت." },
            { it: "Volevo venire, però avevo già un impegno.", ar: "كنت عايز أجي، بس كان عندي ارتباط." }
          ]
        },
        {
          h: "مستوى أعلى",
          ar: "invece = بالعكس. inoltre = وكمان. tuttavia = ومع كده. perciò = عشان كده. dato che = بما إن.",
          ex: [
            { it: "Non mi piace il caldo; inoltre quest'anno è umidissimo.", ar: "مش بحب الحر؛ وكمان السنة دي رطوبة عالية أوي." }
          ]
        }
      ],
      quiz: [
        { q: "___ avevo fame, mi sono fermato a mangiare.", options: ["Siccome", "Anche se", "Mentre", "Invece"], a: 0, ar: "بما إني كنت جعان، وقفت آكل." },
        { q: "Volevo uscire, ___ era troppo tardi.", options: ["quindi", "però", "perché", "affinché"], a: 1, ar: "كنت عايز أخرج، بس كان الوقت متأخر أوي." },
        { q: "Studio ogni giorno ___ parlare bene entro l'anno.", options: ["per", "perché", "affinché", "quindi"], a: 0, ar: "بدرس كل يوم عشان أتكلم كويس قبل آخر السنة." }
      ]
    },
    {
      id: "l18", unit: 5, tag: "قواعد",
      title: "Il passato remoto (riconoscere)",
      titleAr: "الماضي البعيد — تعرفه مش تستخدمه",
      intro: "هتلاقيه في الروايات والحكايات. في الكلام العادي استخدم passato prossimo. بس لازم تعرفه عشان تقرا.",
      rules: [
        {
          h: "الشكل",
          ar: "parlare → parlò, parlai. prendere → prese. essere → fu. avere → ebbe. fare → fece. dire → disse.",
          ex: [
            { it: "Nel 1950 la famiglia si trasferì al nord.", ar: "سنة ١٩٥٠ العيلة انتقلت للشمال." }
          ]
        },
        {
          h: "أين تلاقيه",
          ar: "في الحكايات: «disse», «rispose», «partì». لو بتكتب إيميل أو بتتكلم، استخدم passato prossimo.",
          ex: [
            { it: "«Non lo so», rispose lui.", ar: "«مش عارف»، رد هو." }
          ]
        }
      ],
      quiz: [
        { q: "Nel romanzo: «Lui ___ la porta e uscì.»", options: ["aprì", "ha aperto", "apriva", "aprirà"], a: 0, ar: "في الرواية: فتح الباب وخرج." },
        { q: "Nel testo: «Lei ___ la verità.»", options: ["disse", "ha detto", "diceva", "dirà"], a: 0, ar: "في النص: قالت الحقيقة." },
        { q: "«Furono anni difficili» — da che tempo viene «furono»?", options: ["passato remoto di essere", "imperfetto di fare", "futuro di essere", "congiuntivo di essere"], a: 0, ar: "«Furono» ماضي بعيد لفعل essere." }
      ]
    },
    {
      id: "l19", unit: 5, tag: "مفردات",
      title: "Espressioni idiomatiche",
      titleAr: "تعبيرات إيطالية أصيلة",
      intro: "التعبيرات دي بتخلي الإيطالي يسمعك واحد بيتكلم مش كتاب. خدها جملة جملة.",
      rules: [
        {
          h: "تعبيرات يومية",
          ar: "In bocca al lupo = بالتوفيق. Non vedo l'ora = مستني على نار. Costa un occhio = غالي أوي. Fa un freddo cane = البرد شديد. Prendere in giro = يتريق على.",
          ex: [
            { it: "In bocca al lupo per l'esame domani!", ar: "بالتوفيق في الامتحان بكرة!" },
            { it: "Non vedo l'ora di rivederti.", ar: "مستني أشوفك تاني على نار." }
          ]
        },
        {
          h: "تعبيرات في الشغل",
          ar: "Fare il punto = يراجع الوضع. Essere in gamba = شاطر. Metterci una pezza = يصلّح بسرعة.",
          ex: [
            { it: "Domani facciamo il punto sul progetto.", ar: "بكرة هنراجع وضع المشروع." }
          ]
        }
      ],
      quiz: [
        { q: "«Non vedo l'ora» significa:", options: ["مش شايف", "مستني على نار", "مش فاضي", "مش عارف"], a: 1, ar: "معناها إيه؟" },
        { q: "Prima dell'esame si dice:", options: ["In bocca al lupo", "Buon appetito", "Buona notte", "Auguri"], a: 0, ar: "قبل الامتحان بيقولوا إيه؟" },
        { q: "«È un tipo in gamba» significa:", options: ["شخص شاطر", "شخص تعبان", "شخص طويل", "شخص غني"], a: 0, ar: "يعني إيه؟" }
      ]
    },
    {
      id: "l20", unit: 5, tag: "مفردات",
      title: "Parole per discutere",
      titleAr: "كلام للنقاش والرأي",
      intro: "عشان تعبّر عن رأيك في B1 مش بس تقول «bello» و«brutto»: تعبيرات الرأي والاتفاق والاختلاف.",
      rules: [
        {
          h: "تعبير عن الرأي",
          ar: "Secondo me = من رأيي. A mio parere = في رأيي. Sono convinto che = متأكد إن. Mi sembra che = حاسس إن (congiuntivo). Da una parte... dall'altra = من ناحية... ومن ناحية تانية.",
          ex: [
            { it: "Secondo me, è meglio aspettare un altro mese.", ar: "من رأيي، أحسن نستنى شهر كمان." }
          ]
        },
        {
          h: "اتفاق واختلاف",
          ar: "Sono d'accordo = موافق. Non sono d'accordo = مش موافق. Hai ragione = معاك حق. Dipende = على حسب.",
          ex: [
            { it: "Sono d'accordo con te, ma dipende dai costi.", ar: "موافق معاك، بس على حسب التكلفة." }
          ]
        }
      ],
      quiz: [
        { q: "___ me, questo lavoro richiede più tempo.", options: ["Secondo", "Per", "Con", "Da"], a: 0, ar: "من رأيي، الشغل ده محتاج وقت أكتر." },
        { q: "Non sono ___ : penso il contrario.", options: ["d'accordo", "convinto", "sicuro", "pronto"], a: 0, ar: "مش موافق: أنا شايع العكس." },
        { q: "«Dipende» significa:", options: ["على حسب", "أكيد", "مستحيل", "بسرعة"], a: 0, ar: "معناها إيه؟" }
      ]
    }
  ],
  vocab: [
    { id: "v01", it: "il conto", ar: "الحساب / الفاتورة", pos: "اسم مذكر", theme: "مطعم", ex_it: "Il conto, per favore.", ex_ar: "الحساب لو سمحت." },
    { id: "v02", it: "il coperto", ar: "رسم الجلوس", pos: "اسم مذكر", theme: "مطعم", ex_it: "Il coperto è incluso?", ex_ar: "رسم الجلوس داخل في الحساب؟" },
    { id: "v03", it: "la prenotazione", ar: "الحجز", pos: "اسم مؤنث", theme: "مطعم", ex_it: "Ho una prenotazione per due.", ex_ar: "عندي حجز لاتنين." },
    { id: "v04", it: "il primo", ar: "الطبق الأول (مكرونة/شوربة)", pos: "اسم مذكر", theme: "مطعم", ex_it: "Prendo un primo e un secondo.", ex_ar: "هاخد طبق أول وطبق تاني." },
    { id: "v05", it: "il cameriere", ar: "الجرسون", pos: "اسم مذكر", theme: "مطعم", ex_it: "Il cameriere ci ha portato il menù.", ex_ar: "الجرسون جابلنا المنيو." },
    { id: "v06", it: "la mancia", ar: "البقشيش", pos: "اسم مؤنث", theme: "مطعم", ex_it: "Lasciamo dieci euro di mancia.", ex_ar: "نسيب عشرة يورو بقشيش." },
    { id: "v07", it: "senza glutine", ar: "من غير جلوتين", pos: "تعبير", theme: "مطعم", ex_it: "Avete piatti senza glutine?", ex_ar: "عندكم أطباق من غير جلوتين؟" },
    { id: "v08", it: "il bicchiere", ar: "الكوباية", pos: "اسم مذكر", theme: "مطعم", ex_it: "Un bicchiere d'acqua, grazie.", ex_ar: "كوباية مياه، شكرًا." },
    { id: "v09", it: "la specialità", ar: "التخصص / الطبق المميز", pos: "اسم مؤنث", theme: "مطعم", ex_it: "Qual è la specialità della casa?", ex_ar: "إيه طبق البيت المميز؟" },
    { id: "v10", it: "il frigorifero", ar: "التلاجة", pos: "اسم مذكر", theme: "مطعم", ex_it: "Metti il latte in frigorifero.", ex_ar: "حط اللبن في التلاجة." },

    { id: "v11", it: "il biglietto", ar: "التذكرة", pos: "اسم مذكر", theme: "مواصلات", ex_it: "Vorrei un biglietto per Firenze.", ex_ar: "عايز تذكرة لفيرينزي." },
    { id: "v12", it: "il binario", ar: "رصيف القطر", pos: "اسم مذكر", theme: "مواصلات", ex_it: "Il treno parte dal binario tre.", ex_ar: "القطر بيقوم من رصيف تلاتة." },
    { id: "v13", it: "la coincidenza", ar: "الترانزيت / الوصلة", pos: "اسم مؤنث", theme: "مواصلات", ex_it: "Ho perso la coincidenza per Roma.", ex_ar: "فوّتت وصلة روما." },
    { id: "v14", it: "in ritardo", ar: "متأخر", pos: "تعبير", theme: "مواصلات", ex_it: "Il regionale è in ritardo di venti minuti.", ex_ar: "القطر الإقليمي متأخر عشرين دقيقة." },
    { id: "v15", it: "la fermata", ar: "الموقف / المحطة", pos: "اسم مؤنث", theme: "مواصلات", ex_it: "Scendi alla prossima fermata.", ex_ar: "انزل عند الموقف اللي جاي." },
    { id: "v16", it: "l'abbonamento", ar: "الاشتراك الشهري", pos: "اسم مذكر", theme: "مواصلات", ex_it: "Ho fatto l'abbonamento mensile.", ex_ar: "عملت الاشتراك الشهري." },
    { id: "v17", it: "lo sciopero", ar: "الإضراب", pos: "اسم مذكر", theme: "مواصلات", ex_it: "Domani c'è sciopero dei mezzi.", ex_ar: "بكرة فيه إضراب مواصلات." },
    { id: "v18", it: "il traffico", ar: "الزحمة", pos: "اسم مذكر", theme: "مواصلات", ex_it: "C'è troppo traffico in centro.", ex_ar: "فيه زحمة زيادة في وسط البلد." },
    { id: "v19", it: "parcheggiare", ar: "يركن", pos: "فعل", theme: "مواصلات", ex_it: "Non riesco a parcheggiare qui.", ex_ar: "مش قادر أركن هنا." },
    { id: "v20", it: "il capolinea", ar: "آخر المحطة", pos: "اسم مذكر", theme: "مواصلات", ex_it: "L'autobus finisce al capolinea.", ex_ar: "الأتوبيس بيخلص عند آخر المحطة." },

    { id: "v21", it: "il colloquio", ar: "المقابلة الشخصية", pos: "اسم مذكر", theme: "شغل", ex_it: "Ho un colloquio giovedì mattina.", ex_ar: "عندي مقابلة صباح الخميس." },
    { id: "v22", it: "lo stipendio", ar: "المرتب", pos: "اسم مذكر", theme: "شغل", ex_it: "Lo stipendio arriva il ventisette.", ex_ar: "المرتب بيوصل يوم ٢٧." },
    { id: "v23", it: "il turno", ar: "الوردية", pos: "اسم مذكر", theme: "شغل", ex_it: "Questa settimana ho il turno di notte.", ex_ar: "الأسبوع ده عندي وردية ليل." },
    { id: "v24", it: "lo straordinario", ar: "الساعات الإضافية", pos: "اسم مذكر", theme: "شغل", ex_it: "Faccio due ore di straordinario al giorno.", ex_ar: "بعمل ساعتين إضافي في اليوم." },
    { id: "v25", it: "la scadenza", ar: "الموعد النهائي", pos: "اسم مؤنث", theme: "شغل", ex_it: "La scadenza è venerdì alle cinque.", ex_ar: "الموعد النهائي جمعة الساعة خمسة." },
    { id: "v26", it: "il cliente", ar: "العميل", pos: "اسم مذكر", theme: "شغل", ex_it: "Il cliente ha chiesto una modifica.", ex_ar: "العميل طلب تعديل." },
    { id: "v27", it: "la riunione", ar: "الاجتماع", pos: "اسم مؤنث", theme: "شغل", ex_it: "La riunione è stata spostata a domani.", ex_ar: "الاجتماع اتأجل لبكرة." },
    { id: "v28", it: "assumere", ar: "يوظّف", pos: "فعل", theme: "شغل", ex_it: "L'azienda assume tre persone.", ex_ar: "الشركة بتوظف تلات أشخاص." },
    { id: "v29", it: "licenziarsi", ar: "يستقيل", pos: "فعل انعكاسي", theme: "شغل", ex_it: "Ha deciso di licenziarsi a marzo.", ex_ar: "قرر يستقيل في مارس." },
    { id: "v30", it: "l'esperienza", ar: "الخبرة", pos: "اسم مؤنث", theme: "شغل", ex_it: "Ho cinque anni di esperienza nel servizio clienti.", ex_ar: "عندي خمس سنين خبرة في خدمة العملاء." },

    { id: "v31", it: "il mal di gola", ar: "التهاب الزور", pos: "تعبير", theme: "صحة", ex_it: "Ho mal di gola da tre giorni.", ex_ar: "عندي التهاب زور من تلات أيام." },
    { id: "v32", it: "la ricetta", ar: "الروشتة", pos: "اسم مؤنث", theme: "صحة", ex_it: "Il medico mi ha dato una ricetta.", ex_ar: "الدكتور أداني روشتة." },
    { id: "v33", it: "la farmacia", ar: "الصيدلية", pos: "اسم مؤنث", theme: "صحة", ex_it: "La farmacia è aperta fino alle otto.", ex_ar: "الصيدلية فاتحة لحد تمانية." },
    { id: "v34", it: "il pronto soccorso", ar: "الطوارئ", pos: "اسم مذكر", theme: "صحة", ex_it: "L'ho portato al pronto soccorso.", ex_ar: "وديته الطوارئ." },
    { id: "v35", it: "la febbre", ar: "الحرارة", pos: "اسم مؤنث", theme: "صحة", ex_it: "Ho trentanove di febbre.", ex_ar: "عندي ٣٩ حرارة." },
    { id: "v36", it: "il dolore", ar: "الألم", pos: "اسم مذكر", theme: "صحة", ex_it: "Ho un dolore al ginocchio.", ex_ar: "عندي ألم في الركبة." },
    { id: "v37", it: "la visita", ar: "الكشف / الزيارة", pos: "اسم مؤنث", theme: "صحة", ex_it: "La visita costa cinquanta euro.", ex_ar: "الكشف بـ٥٠ يورو." },
    { id: "v38", it: "l'allergia", ar: "الحساسية", pos: "اسم مؤنث", theme: "صحة", ex_it: "Ho un'allergia agli antibiotici.", ex_ar: "عندي حساسية من المضاد الحيوي." },
    { id: "v39", it: "riposare", ar: "يرتاح", pos: "فعل", theme: "صحة", ex_it: "Devi riposare almeno due giorni.", ex_ar: "لازم ترتاح يومين على الأقل." },
    { id: "v40", it: "la pressione", ar: "الضغط", pos: "اسم مؤنث", theme: "صحة", ex_it: "Mi misurano la pressione ogni mattina.", ex_ar: "بيقيسوا لي الضغط كل صباح." },

    { id: "v41", it: "il conto corrente", ar: "الحساب الجاري", pos: "اسم مذكر", theme: "بنك", ex_it: "Vorrei aprire un conto corrente.", ex_ar: "عايز أفتح حساب جاري." },
    { id: "v42", it: "il bonifico", ar: "التحويل البنكي", pos: "اسم مذكر", theme: "بنك", ex_it: "Ho fatto un bonifico ieri.", ex_ar: "عملت تحويل امبارح." },
    { id: "v43", it: "il prelievo", ar: "السحب", pos: "اسم مذكر", theme: "بنك", ex_it: "Il prelievo massimo è cinquecento euro.", ex_ar: "أقصى سحب ٥٠٠ يورو." },
    { id: "v44", it: "la carta di credito", ar: "كارت الائتمان", pos: "اسم مؤنث", theme: "بنك", ex_it: "Posso pagare con la carta di credito?", ex_ar: "أقدر أدفع بكارت الائتمان؟" },
    { id: "v45", it: "lo sportello", ar: "الشباك", pos: "اسم مذكر", theme: "بنك", ex_it: "Vada allo sportello numero due.", ex_ar: "روح للشباك رقم اتنين." },
    { id: "v46", it: "la fila", ar: "الطابور", pos: "اسم مؤنث", theme: "بنك", ex_it: "C'era una fila lunghissima.", ex_ar: "كان فيه طابور طويل أوي." },
    { id: "v47", it: "il codice fiscale", ar: "الرقم الضريبي", pos: "اسم مذكر", theme: "بنك", ex_it: "Mi serve il codice fiscale per aprire il conto.", ex_ar: "محتاج الرقم الضريبي عشان أفتح الحساب." },
    { id: "v48", it: "la raccomandata", ar: "الخطاب المسجل", pos: "اسم مؤنث", theme: "بنك", ex_it: "Ho spedito i documenti con raccomandata.", ex_ar: "بعتت الأوراق بخطاب مسجل." },
    { id: "v49", it: "il pacco", ar: "الباكيت / الطرد", pos: "اسم مذكر", theme: "بنك", ex_it: "Il pacco è arrivato in posta.", ex_ar: "الباكيت وصل البوسطة." },
    { id: "v50", it: "firmare", ar: "يوقّع", pos: "فعل", theme: "بنك", ex_it: "Deve firmare qui e qui.", ex_ar: "لازم توقّع هنا وهنا." },

    { id: "v51", it: "l'affitto", ar: "الإيجار", pos: "اسم مذكر", theme: "بيت", ex_it: "L'affitto è ottocento euro al mese.", ex_ar: "الإيجار ٨٠٠ يورو في الشهر." },
    { id: "v52", it: "l'arredamento", ar: "الأثاث", pos: "اسم مذكر", theme: "بيت", ex_it: "L'appartamento è ammobiliato: l'arredamento è nuovo.", ex_ar: "الشقة مفروشة: الأثاث جديد." },
    { id: "v53", it: "il padrone di casa", ar: "صاحب البيت", pos: "اسم مذكر", theme: "بيت", ex_it: "Il padrone di casa abita al piano di sotto.", ex_ar: "صاحب البيت ساكن في الدور اللي تحت." },
    { id: "v54", it: "la bolletta", ar: "فاتورة الكهربا/الغاز", pos: "اسم مؤنث", theme: "بيت", ex_it: "Le bollette arrivano ogni due mesi.", ex_ar: "الفواتير بتيجي كل شهرين." },
    { id: "v55", it: "il riscaldamento", ar: "التدفئة", pos: "اسم مذكر", theme: "بيت", ex_it: "Il riscaldamento non funziona.", ex_ar: "التدفئة مش شغالة." },
    { id: "v56", it: "il piano", ar: "الدور / الطابق", pos: "اسم مذكر", theme: "بيت", ex_it: "Abito al terzo piano.", ex_ar: "ساكن في الدور التالت." },
    { id: "v57", it: "la cantina", ar: "القبو", pos: "اسم مؤنث", theme: "بيت", ex_it: "Le valigie sono in cantina.", ex_ar: "الشنط في القبو." },
    { id: "v58", it: "traslocare", ar: "ينقل سكنه", pos: "فعل", theme: "بيت", ex_it: "Traslochiamo il mese prossimo.", ex_ar: "هننقل الشهر الجاي." },
    { id: "v59", it: "il vicino", ar: "الجار", pos: "اسم مذكر", theme: "بيت", ex_it: "Il vicino fa rumore la notte.", ex_ar: "الجار بيعمل دوشة بالليل." },
    { id: "v60", it: "la caparra", ar: "التأمين / العربون", pos: "اسم مؤنث", theme: "بيت", ex_it: "Ho lasciato due mensilità di caparra.", ex_ar: "سبت تأمين شهرين." },

    { id: "v61", it: "lo sconto", ar: "الخصم", pos: "اسم مذكر", theme: "تسوق", ex_it: "C'è lo sconto del trenta per cento.", ex_ar: "فيه خصم ٣٠٪." },
    { id: "v62", it: "la cassa", ar: "الكاشير", pos: "اسم مؤنث", theme: "تسوق", ex_it: "La cassa è in fondo a destra.", ex_ar: "الكاشير في الآخر على اليمين." },
    { id: "v63", it: "la taglia", ar: "المقاس", pos: "اسم مؤنث", theme: "تسوق", ex_it: "Avete questa camicia in taglia media?", ex_ar: "عندكم القميص ده مقاس وسط؟" },
    { id: "v64", it: "il resto", ar: "الباقي", pos: "اسم مذكر", theme: "تسوق", ex_it: "Tenga il resto.", ex_ar: "خد الباقي." },
    { id: "v65", it: "la ricevuta", ar: "الإيصال", pos: "اسم مؤنث", theme: "تسوق", ex_it: "Vorrei la ricevuta, per favore.", ex_ar: "عايز الإيصال لو سمحت." },
    { id: "v66", it: "cambiare", ar: "يغيّر / يستبدل", pos: "فعل", theme: "تسوق", ex_it: "Posso cambiarlo se non va bene?", ex_ar: "أقدر أستبدله لو مش مناسب؟" },
    { id: "v67", it: "il mercato", ar: "السوق", pos: "اسم مذكر", theme: "تسوق", ex_it: "La domenica vado al mercato.", ex_ar: "يوم الحد بروح السوق." },
    { id: "v68", it: "la scadenza del prodotto", ar: "تاريخ انتهاء المنتج", pos: "تعبير", theme: "تسوق", ex_it: "Controlla la scadenza del prodotto.", ex_ar: "اتأكد من تاريخ انتهاء المنتج." },
    { id: "v69", it: "gratis", ar: "بالمجان", pos: "صفة", theme: "تسوق", ex_it: "La consegna è gratis sopra i trenta euro.", ex_ar: "التوصيل مجاني فوق ٣٠ يورو." },
    { id: "v70", it: "lo scaffale", ar: "الرف", pos: "اسم مذكر", theme: "تسوق", ex_it: "Il riso è sullo scaffale in basso.", ex_ar: "الرز على الرف اللي تحت." },

    { id: "v71", it: "la valigia", ar: "الشنطة", pos: "اسم مؤنث", theme: "سفر", ex_it: "La valigia pesa venti chili.", ex_ar: "الشنطة وزنها ٢٠ كيلو." },
    { id: "v72", it: "il volo", ar: "الرحلة الجوية", pos: "اسم مذكر", theme: "سفر", ex_it: "Il volo è stato cancellato.", ex_ar: "الرحلة اتلغت." },
    { id: "v73", it: "la camera doppia", ar: "أوضة مزدوجة", pos: "تعبير", theme: "سفر", ex_it: "Ho prenotato una camera doppia con colazione.", ex_ar: "حجزت أوضة مزدوجة مع فطار." },
    { id: "v74", it: "la colazione", ar: "الفطار", pos: "اسم مؤنث", theme: "سفر", ex_it: "La colazione è dalle sette alle dieci.", ex_ar: "الفطار من سبعة لعشرة." },
    { id: "v75", it: "il check-in", ar: "تسجيل الوصول", pos: "اسم مذكر", theme: "سفر", ex_it: "Il check-in apre alle tre.", ex_ar: "تسجيل الوصول بيفتح الساعة تلاتة." },
    { id: "v76", it: "la prenotazione alberghiera", ar: "حجز الفندق", pos: "تعبير", theme: "سفر", ex_it: "Ho perso la prenotazione alberghiera.", ex_ar: "ضيّعت حجز الفندق." },
    { id: "v77", it: "il centro storico", ar: "البلد القديمة", pos: "تعبير", theme: "سفر", ex_it: "Il centro storico è bellissimo la sera.", ex_ar: "البلد القديمة حلوة أوي بالليل." },
    { id: "v78", it: "la gita", ar: "الرحلة القصيرة", pos: "اسم مؤنث", theme: "سفر", ex_it: "Facciamo una gita a Firenze domenica.", ex_ar: "هنعمل رحلة قصيرة لفيرينزي الحد." },
    { id: "v79", it: "lo sciopero dei treni", ar: "إضراب القطارات", pos: "تعبير", theme: "سفر", ex_it: "C'è lo sciopero dei treni domani.", ex_ar: "فيه إضراب قطارات بكرة." },
    { id: "v80", it: "la guida", ar: "المرشد / الدليل", pos: "اسم مؤنث", theme: "سفر", ex_it: "La guida parla anche arabo.", ex_ar: "المرشد بيتكلم عربي كمان." },

    { id: "v81", it: "preoccupato", ar: "قلقان", pos: "صفة", theme: "مشاعر", ex_it: "Sono preoccupato per il risultato.", ex_ar: "أنا قلقان من النتيجة." },
    { id: "v82", it: "arrabbiarsi", ar: "يتعصب", pos: "فعل انعكاسي", theme: "مشاعر", ex_it: "Non arrabbiarti, era uno scherzo.", ex_ar: "متعصبش، كانت هزار." },
    { id: "v83", it: "stufo", ar: "زهقان", pos: "صفة", theme: "مشاعر", ex_it: "Sono stufo di questo lavoro.", ex_ar: "أنا زهقان من الشغل ده." },
    { id: "v84", it: "sorpreso", ar: "متفاجئ", pos: "صفة", theme: "مشاعر", ex_it: "Sono rimasto sorpreso dalla notizia.", ex_ar: "اتفاجئت بالخبر." },
    { id: "v85", it: "orgoglioso", ar: "فخور", pos: "صفة", theme: "مشاعر", ex_it: "Sono orgoglioso di quello che hai fatto.", ex_ar: "أنا فخور باللي عملته." },
    { id: "v86", it: "deluso", ar: "محبَط", pos: "صفة", theme: "مشاعر", ex_it: "Sono rimasto deluso dalla risposta.", ex_ar: "اتحبّطت من الرد." },
    { id: "v87", it: "la fiducia", ar: "الثقة", pos: "اسم مؤنث", theme: "مشاعر", ex_it: "La fiducia si costruisce lentamente.", ex_ar: "الثقة بتتبني ببطء." },
    { id: "v88", it: "gentile", ar: "لطيف / مؤدب", pos: "صفة", theme: "مشاعر", ex_it: "Il personale è stato molto gentile.", ex_ar: "الموظفين كانوا لطفاء جدًا." },
    { id: "v89", it: "testardo", ar: "عنيد", pos: "صفة", theme: "مشاعر", ex_it: "Mio fratello è testardo come un mulo.", ex_ar: "أخويا عنيد زي البغل." },
    { id: "v90", it: "il coraggio", ar: "الشجاعة", pos: "اسم مذكر", theme: "مشاعر", ex_it: "Ci vuole coraggio per dire la verità.", ex_ar: "محتاج شجاعة عشان تقول الحق." },

    { id: "v91", it: "lo smartphone", ar: "الموبايل", pos: "اسم مذكر", theme: "تكنولوجيا", ex_it: "Il mio smartphone è quasi scarico.", ex_ar: "الموبايل بتاعي على وشك يفصل." },
    { id: "v92", it: "la connessione", ar: "الاتصال بالإنترنت", pos: "اسم مؤنث", theme: "تكنولوجيا", ex_it: "La connessione è lentissima stasera.", ex_ar: "النت بطيء جدًا النهاردة." },
    { id: "v93", it: "scaricare", ar: "يحمّل / ينزّل", pos: "فعل", theme: "تكنولوجيا", ex_it: "Devo scaricare l'aggiornamento.", ex_ar: "لازم أنزّل التحديث." },
    { id: "v94", it: "la password", ar: "كلمة السر", pos: "اسم مؤنث", theme: "تكنولوجيا", ex_it: "Ho dimenticato la password del conto.", ex_ar: "نسيت كلمة سر الحساب." },
    { id: "v95", it: "l'allegato", ar: "المرفق", pos: "اسم مذكر", theme: "تكنولوجيا", ex_it: "Ti mando l'allegato per email.", ex_ar: "هبعتلك المرفق على الإيميل." },
    { id: "v96", it: "il messaggio vocale", ar: "الرسالة الصوتية", pos: "تعبير", theme: "تكنولوجيا", ex_it: "Mi ha mandato un messaggio vocale.", ex_ar: "بعثلي رسالة صوتية." },
    { id: "v97", it: "ricaricare", ar: "يشحن", pos: "فعل", theme: "تكنولوجيا", ex_it: "Devo ricaricare il telefono.", ex_ar: "لازم أشحن التليفون." },
    { id: "v98", it: "lo schermo", ar: "الشاشة", pos: "اسم مذكر", theme: "تكنولوجيا", ex_it: "Lo schermo si è rotto ieri.", ex_ar: "الشاشة اتكسرت امبارح." },
    { id: "v99", it: "l'app", ar: "التطبيق", pos: "اسم مؤنث", theme: "تكنولوجيا", ex_it: "Ho installato l'app della banca.", ex_ar: "نزّلت تطبيق البنك." },
    { id: "v100", it: "il profilo", ar: "البروفايل", pos: "اسم مذكر", theme: "تكنولوجيا", ex_it: "Ho cambiato la foto del profilo.", ex_ar: "غيّرت صورة البروفايل." }
  ],
  dialogues: [
    {
      id: "d1", title: "Al ristorante", titleAr: "في المطعم", level: "B1",
      intro: "كيرو داخل مطعم في روما، عايز يتعشى ويحجز. خد بالك من «vorrei» و«per due».",
      lines: [
        { s: "Cameriere", it: "Buonasera, avete una prenotazione?", ar: "مساء الخير، عندكم حجز؟" },
        { s: "Cliente", it: "Sì, a nome Kirollos, per due persone alle otto.", ar: "أيوه، باسم كيرلس، لاتنين الساعة تمانية." },
        { s: "Cameriere", it: "Perfetto, il tavolo vicino alla finestra. Questo è il menù.", ar: "تمام، الترابيزة اللي جنب الشباك. ده المنيو." },
        { s: "Cliente", it: "Grazie. Qual è la specialità della casa?", ar: "شكرًا. إيه طبق البيت المميز؟" },
        { s: "Cameriere", it: "La carbonara è ottima, e anche il pesce fresco.", ar: "الكاربونارا ممتازة، والسمك الطازج كمان." },
        { s: "Cliente", it: "Allora prendo una carbonara e un'acqua naturale.", ar: "يبقى هاخد كاربونارا ومياه طبيعية." },
        { s: "Cameriere", it: "Va bene. Volete anche il dolce?", ar: "تمام. عايزين حلو كمان؟" },
        { s: "Cliente", it: "Più tardi, forse. Per ora basta così, grazie.", ar: "بعدين يمكن. دلوقتي كفاية كده، شكرًا." }
      ],
      qs: [
        { q: "A che ora è la prenotazione?", ar: "الحجز الساعة كام؟", options: ["Alle sette", "Alle otto", "Alle nove", "Alle dieci"], a: 1 },
        { q: "Che cosa ordina il cliente?", ar: "العميل طلب إيه؟", options: ["Pizza e birra", "Carbonara e acqua", "Pesce e vino", "Solo un dolce"], a: 1 },
        { q: "Dove si trova il tavolo?", ar: "الترابيزة فين؟", options: ["Vicino alla porta", "Vicino alla finestra", "In cucina", "Fuori"], a: 1 }
      ]
    },
    {
      id: "d2", title: "In biglietteria", titleAr: "في شباك التذاكر",
      level: "B1",
      intro: "كيرو عايز تذكرة قطر لفيرينزي وعنده سؤال عن الوصلة.",
      lines: [
        { s: "Cliente", it: "Buongiorno, vorrei un biglietto per Firenze.", ar: "صباح الخير، عايز تذكرة لفيرينزي." },
        { s: "Impiegato", it: "Solo andata o andata e ritorno?", ar: "ذهاب بس ولا ذهاب وعودة؟" },
        { s: "Cliente", it: "Andata e ritorno, per domani mattina.", ar: "ذهاب وعودة، لبكرة الصبح." },
        { s: "Impiegato", it: "C'è un treno alle sette e mezza, ma è in ritardo di dieci minuti.", ar: "فيه قطر الساعة سبعة ونص، بس متأخر عشر دقايق." },
        { s: "Cliente", it: "Va bene. Devo cambiare a Bologna?", ar: "تمام. لازم أغير في بولونيا؟" },
        { s: "Impiegato", it: "No, è diretto. Il binario è il cinque.", ar: "لأ، مباشر. الرصيف رقم خمسة." },
        { s: "Cliente", it: "Grazie. Quanto costa in tutto?", ar: "شكرًا. بكام الإجمالي؟" },
        { s: "Impiegato", it: "Trentadue euro in tutto. Accettiamo anche la carta.", ar: "٣٢ يورو الإجمالي. بنقبل الكارت كمان." }
      ],
      qs: [
        { q: "Il treno è diretto?", ar: "القطر مباشر؟", options: ["Sì", "No, cambia a Bologna", "No, cambia a Roma", "Non si sa"], a: 0 },
        { q: "Quanto costa il biglietto?", ar: "التذكرة بكام؟", options: ["Ventidue euro", "Trentadue euro", "Quaranta euro", "Cinquanta euro"], a: 1 },
        { q: "Da quale binario parte il treno?", ar: "القطر بيقوم من رصيف كام؟", options: ["Binario tre", "Binario cinque", "Binario sette", "Binario uno"], a: 1 }
      ]
    },
    {
      id: "d3", title: "In ufficio", titleAr: "في الشغل",
      level: "B1",
      intro: "اجتماع قصير مع المدير عن مشروع متأخر. هنا هتلاقي congiuntivo وcondizionale.",
      lines: [
        { s: "Capo", it: "Allora, a che punto siamo con il progetto?", ar: "طيب، وصلنا لفين في المشروع؟" },
        { s: "Impiegato", it: "Direi che siamo quasi pronti, ma mancano ancora i dati del cliente.", ar: "أقول إننا تقريبًا خلصنا، بس لسه ناقصين بيانات العميل." },
        { s: "Capo", it: "Mi sembra che ci sia un problema di comunicazione.", ar: "حاسس إن فيه مشكلة تواصل." },
        { s: "Impiegato", it: "Hai ragione. Ho scritto tre volte, però non hanno risposto.", ar: "معاك حق. كتبت تلات مرات، بس مردّوش." },
        { s: "Capo", it: "Va bene. Vorrei che tu chiamassi direttamente il loro responsabile.", ar: "تمام. عايزك تكلم المسؤول بتاعهم مباشرة." },
        { s: "Impiegato", it: "Lo faccio subito. Se non risponde entro oggi, ti aggiorno domani mattina.", ar: "هعملها على طول. لو مردّش النهاردة، هبلغك بكرة الصبح." },
        { s: "Capo", it: "Perfetto. Comunque la scadenza resta venerdì.", ar: "تمام. على أي حال الموعد النهائي فضل جمعة." },
        { s: "Impiegato", it: "Sì, ce la faremo.", ar: "أيوه، هنخلصها في الوقت." }
      ],
      qs: [
        { q: "Che cosa manca al progetto?", ar: "ناقص إيه في المشروع؟", options: ["I soldi", "I dati del cliente", "Il computer", "Il capo"], a: 1 },
        { q: "Che cosa vuole il capo?", ar: "المدير عايز إيه؟", options: ["Una riunione", "Che l'impiegato chiami il responsabile", "Di aspettare", "Un'altra persona"], a: 1 },
        { q: "Quando è la scadenza?", ar: "الموعد النهائي إمتى؟", options: ["Oggi", "Domani", "Venerdì", "Lunedì"], a: 2 }
      ]
    },
    {
      id: "d4", title: "Dal medico", titleAr: "عند الدكتور",
      level: "B1",
      intro: "كيرو تعبان ورايح للدكتور. المفردات هنا من موضوع الصحة.",
      lines: [
        { s: "Medico", it: "Buongiorno, si accomodi. Che problemi ha?", ar: "صباح الخير، اتفضل. عندك إيه؟" },
        { s: "Paziente", it: "Ho mal di gola e febbre da tre giorni.", ar: "عندي التهاب زور وحرارة من تلات أيام." },
        { s: "Medico", it: "Ha preso qualcosa?", ar: "خدت أي حاجة؟" },
        { s: "Paziente", it: "Solo un antidolorifico ieri sera.", ar: "بس مسكن امبارح بالليل." },
        { s: "Medico", it: "Apra la bocca, per favore. Sì, è un'infezione.", ar: "افتح بقك لو سمحت. أيوه، ده التهاب." },
        { s: "Paziente", it: "Devo prendere antibiotici?", ar: "لازم آخد مضاد حيوي؟" },
        { s: "Medico", it: "Sì, Le scrivo una ricetta. Riposi e beva molta acqua.", ar: "أيوه، هكتبلك روشتة. ارتاح واشرب مياه كتير." },
        { s: "Paziente", it: "Va bene, grazie mille, dottore.", ar: "تمام، شكرًا جزيلًا يا دكتور." }
      ],
      qs: [
        { q: "Da quanti giorni il paziente sta male?", ar: "المريض تعبان من كام يوم؟", options: ["Uno", "Due", "Tre", "Una settimana"], a: 2 },
        { q: "Che cosa ha il paziente?", ar: "المريض عنده إيه؟", options: ["Un'infezione alla gola", "Una gamba rotta", "Mal di testa", "Un'allergia"], a: 0 },
        { q: "Che cosa consiglia il medico?", ar: "الدكتور نصح بإيه؟", options: ["Di lavorare", "Di riposare e bere acqua", "Di uscire", "Di mangiare poco"], a: 1 }
      ]
    },
    {
      id: "d5", title: "In banca", titleAr: "في البنك",
      level: "B1",
      intro: "كيرو عايز يفتح حساب ويستفسر عن التحويلات.",
      lines: [
        { s: "Impiegata", it: "Buongiorno, come posso aiutarla?", ar: "صباح الخير، أقدر أساعدك إزاي؟" },
        { s: "Cliente", it: "Vorrei aprire un conto corrente.", ar: "عايز أفتح حساب جاري." },
        { s: "Impiegata", it: "Ha un documento e il codice fiscale?", ar: "معاك بطاقة والرقم الضريبي؟" },
        { s: "Cliente", it: "Sì, ho il passaporto e il codice fiscale. Quanto costa il conto?", ar: "أيوه، معايا الباسبور والرقم الضريبي. الحساب بكام؟" },
        { s: "Impiegata", it: "Sei euro al mese, ma il primo anno è gratis.", ar: "ستة يورو في الشهر، بس السنة الأولى مجاني." },
        { s: "Cliente", it: "E per i bonifici dall'estero?", ar: "والتحويلات من بره؟" },
        { s: "Impiegata", it: "Il bonifico dall'estero costa quindici euro.", ar: "التحويل من بره بـ١٥ يورو." },
        { s: "Cliente", it: "Capito. Allora procediamo, grazie.", ar: "فهمت. يبقى نكمل، شكرًا." }
      ],
      qs: [
        { q: "Quanto costa il conto dopo il primo anno?", ar: "الحساب بكام بعد السنة الأولى؟", options: ["Gratis", "Sei euro al mese", "Quindici euro al mese", "Venti euro all'anno"], a: 1 },
        { q: "Che documenti porta il cliente?", ar: "العميل جاب إيه؟", options: ["Passaporto e codice fiscale", "Solo la carta d'identità", "La patente", "Niente"], a: 0 },
        { q: "Quanto costa un bonifico dall'estero?", ar: "التحويل من بره بكام؟", options: ["Sei euro", "Dieci euro", "Quindici euro", "Trenta euro"], a: 2 }
      ]
    },
    {
      id: "d6", title: "Cercare casa", titleAr: "بيدوّر على شقة",
      level: "B1",
      intro: "كيرو بيتكلم مع صاحب بيت عن شقة للإيجار. هنا هتلاقي أرقام ومواعيد ومفردات البيت.",
      lines: [
        { s: "Cliente", it: "Buonasera, ho visto l'annuncio per il bilocale in centro.", ar: "مساء الخير، شفت الإعلان عن الشقة غرفتين في وسط البلد." },
        { s: "Padrone", it: "Sì, è ancora libero. È al secondo piano, senza ascensore.", ar: "أيوه، لسه فاضية. في الدور التاني، من غير أسانسير." },
        { s: "Cliente", it: "Quanto è l'affitto?", ar: "الإيجار كام؟" },
        { s: "Padrone", it: "Ottocento euro al mese, bollette escluse.", ar: "٨٠٠ يورو في الشهر، من غير الفواتير." },
        { s: "Cliente", it: "È ammobiliata? E quanto è la caparra?", ar: "مفروشة؟ والتأمين كام؟" },
        { s: "Padrone", it: "Sì, è ammobiliata. La caparra è di due mensilità.", ar: "أيوه، مفروشة. التأمين شهرين." },
        { s: "Cliente", it: "Posso vederla domani pomeriggio?", ar: "أقدر أشوفها بكرة بعد الضهر؟" },
        { s: "Padrone", it: "Certo, alle cinque va bene. Le mando l'indirizzo.", ar: "أكيد، الساعة خمسة تمام. هبعتلك العنوان." }
      ],
      qs: [
        { q: "A che piano è l'appartamento?", ar: "الشقة في الدور الكام؟", options: ["Primo", "Secondo", "Terzo", "Ultimo"], a: 1 },
        { q: "Le bollette sono incluse?", ar: "الفواتير داخلة؟", options: ["Sì", "No", "Solo la luce", "Solo l'acqua"], a: 1 },
        { q: "Quanto è la caparra?", ar: "التأمين كام؟", options: ["Una mensilità", "Due mensilità", "Tre mensilità", "Niente"], a: 1 }
      ]
    }
  ],

  phrases: [
    { id: "p01", it: "Vorrei prenotare un tavolo per due persone.", ar: "عايز أحجز ترابيزة لاتنين." },
    { id: "p02", it: "Scusi, dov'è la stazione più vicina?", ar: "لو سمحت، أقرب محطة فين؟" },
    { id: "p03", it: "Non ho capito, può ripetere più lentamente?", ar: "مفهمتش، ممكن تعيد بشويش؟" },
    { id: "p04", it: "Quanto tempo ci vuole per arrivare in centro?", ar: "الوصول لوسط البلد بياخد وقت قد إيه؟" },
    { id: "p05", it: "Ho bisogno di parlare con il responsabile.", ar: "محتاج أتكلم مع المسؤول." },
    { id: "p06", it: "Mi può mandare il documento per email?", ar: "ممكن تبعتلي المستند على الإيميل؟" },
    { id: "p07", it: "Penso che sia meglio aspettare domani.", ar: "شايف إنه أحسن نستنى بكرة." },
    { id: "p08", it: "Se avessi tempo, verrei volentieri con voi.", ar: "لو كان عندي وقت كنت جيت معاكم بمزاجي." },
    { id: "p09", it: "Non sono d'accordo, ma capisco il tuo punto di vista.", ar: "مش موافق، بس فاهم وجهة نظرك." },
    { id: "p10", it: "Il treno è in ritardo di venti minuti.", ar: "القطر متأخر عشرين دقيقة." },
    { id: "p11", it: "Posso pagare con la carta di credito?", ar: "أقدر أدفع بكارت الائتمان؟" },
    { id: "p12", it: "Vorrei un caffè e un bicchiere d'acqua, per favore.", ar: "عايز قهوة وكوباية مياه لو سمحت." },
    { id: "p13", it: "Ho mal di testa da questa mattina.", ar: "عندي صداع من الصبح." },
    { id: "p14", it: "Devo cambiare la prenotazione, è possibile?", ar: "لازم أغير الحجز، ممكن؟" },
    { id: "p15", it: "Mi scusi per il ritardo, c'era traffico.", ar: "معلش على التأخير، كان فيه زحمة." },
    { id: "p16", it: "Quanto costa la camera per una notte?", ar: "الأوضة بكام في الليلة؟" },
    { id: "p17", it: "La colazione è inclusa nel prezzo?", ar: "الفطار داخل في السعر؟" },
    { id: "p18", it: "Sto cercando un appartamento ammobiliato in centro.", ar: "بدوّر على شقة مفروشة في وسط البلد." },
    { id: "p19", it: "Le bollette sono escluse dall'affitto.", ar: "الفواتير مش داخلة في الإيجار." },
    { id: "p20", it: "Mi chiamo Kirollos e lavoro in un call center.", ar: "اسمي كيرلس وبشتغل في كول سنتر." },
    { id: "p21", it: "Lavoro di notte, quindi dormo la mattina.", ar: "بشتغل بالليل، فبنام الصبح." },
    { id: "p22", it: "Potresti aiutarmi con questa valigia?", ar: "ممكن تساعدني في الشنطة دي؟" },
    { id: "p23", it: "Non vedo l'ora di andare in Italia.", ar: "مستني على نار أروح إيطاليا." },
    { id: "p24", it: "In bocca al lupo per il colloquio!", ar: "بالتوفيق في المقابلة!" },
    { id: "p25", it: "Ho già mangiato, grazie mille.", ar: "أنا أكلت خلاص، شكرًا جزيلًا." },
    { id: "p26", it: "Il conto, per favore, quando potete.", ar: "الحساب لو سمحت لما تقدروا." },
    { id: "p27", it: "Domani devo svegliarmi alle cinque.", ar: "بكرة لازم أصحى الساعة خمسة." },
    { id: "p28", it: "Mi sembra che questo posto sia troppo caro.", ar: "حاسس إن المكان ده غالي أوي." },
    { id: "p29", it: "Benché sia stanco, stasera esco con gli amici.", ar: "رغم إني تعبان، هخرج بالليل مع الأصحاب." },
    { id: "p30", it: "Se avessi saputo prima, avrei organizzato tutto.", ar: "لو كنت عرفت بدري، كنت نظمت كل حاجة." },
    { id: "p31", it: "Ho perso la coincidenza per Roma.", ar: "فوّتت وصلة روما." },
    { id: "p32", it: "Deve firmare qui e qui, per favore.", ar: "لازم توقّع هنا وهنا لو سمحت." },
    { id: "p33", it: "Vorrei aprire un conto corrente, cosa devo fare?", ar: "عايز أفتح حساب جاري، أعمل إيه؟" },
    { id: "p34", it: "Il pacco arriverà la settimana prossima.", ar: "الباكيت هيوصل الأسبوع الجاي." },
    { id: "p35", it: "Sono stufo di fare sempre lo stesso lavoro.", ar: "زهقت من إني أعمل نفس الشغل دايمًا." },
    { id: "p36", it: "Ci vediamo davanti al bar alle otto.", ar: "نتقابل قدام البار الساعة تمانية." },
    { id: "p37", it: "Non preoccuparti, ci penso io.", ar: "متقلقش، أنا هتصرف." },
    { id: "p38", it: "La farmacia è aperta fino alle otto di sera.", ar: "الصيدلية فاتحة لحد تمانية بالليل." },
    { id: "p39", it: "Mi può consigliare un buon ristorante qui vicino?", ar: "ممكن ترشحلي مطعم كويس قريب من هنا؟" },
    { id: "p40", it: "Secondo me, è meglio partire la mattina presto.", ar: "من رأيي، أحسن نسافر الصبح بدري." }
  ],

  drills: [
    { id: "g01", before: "Se io", after: "più tempo, studierei il tedesco.", answer: "avessi", hint: "avere — congiuntivo imperfetto", ar: "لو كان عندي وقت أكتر كنت درست ألماني." },
    { id: "g02", before: "Penso che lui", after: "ragione.", answer: "abbia", hint: "avere — congiuntivo presente", ar: "شايف إنه معاه حق." },
    { id: "g03", before: "Spero che voi", after: "presto.", answer: "arriviate", hint: "arrivare — congiuntivo presente", ar: "أتمنى إنكم توصلوا قريب." },
    { id: "g04", before: "Domani", after: "in ufficio alle nove.", answer: "andrò", hint: "andare — futuro semplice", ar: "بكرة هروح المكتب الساعة تسعة." },
    { id: "g05", before: "Ieri", after: "il film e poi sono andato a letto.", answer: "ho visto", hint: "vedere — passato prossimo", ar: "امبارح شفت الفيلم وبعدها نمت." },
    { id: "g06", before: "Quando ero piccolo,", after: "sempre al mare.", answer: "andavo", hint: "andare — imperfetto", ar: "وأنا صغير كنت دايمًا بروح البحر." },
    { id: "g07", before: "Il libro? L'", after: "già letto.", answer: "ho", hint: "avere — passato prossimo con pronome", ar: "الكتاب؟ أنا قريته خلاص." },
    { id: "g08", before: "Quanti caffè bevi? Ne", after: "tre al giorno.", answer: "bevo", hint: "bere — presente", ar: "بتشرب كام قهوة؟ بشرب تلاتة في اليوم." },
    { id: "g09", before: "Vado", after: "Italia il mese prossimo.", answer: "in", hint: "preposizione per paesi", ar: "هروح إيطاليا الشهر الجاي." },
    { id: "g10", before: "Abito qui", after: "due anni.", answer: "da", hint: "preposizione per durata che continua", ar: "ساكن هنا من سنتين." },
    { id: "g11", before: "Milano è più grande", after: "Napoli.", answer: "di", hint: "comparativo", ar: "ميلانو أكبر من نابولي." },
    { id: "g12", before: "___ piano, per favore!", after: "", answer: "Parli", hint: "parlare — imperativo formale", ar: "اتكلم بشويش لو سمحت." },
    { id: "g13", before: "Ogni mattina", after: "alle sei.", answer: "mi sveglio", hint: "svegliarsi — presente riflessivo", ar: "كل صباح بصحى الساعة ستة." },
    { id: "g14", before: "In questa zona", after: "due banche.", answer: "ci sono", hint: "c'è / ci sono", ar: "في المنطقة دي بنكين." },
    { id: "g15", before: "Mi ha detto che", after: "il giorno dopo.", answer: "sarebbe partito", hint: "partire — condizionale passato", ar: "قالي إنه هيسافر اليوم اللي بعده." },
    { id: "g16", before: "Siccome", after: ", siamo rimasti a casa.", answer: "pioveva", hint: "piovere — imperfetto", ar: "بما إن الدنيا كانت بتمطر، قعدنا في البيت." },
    { id: "g17", before: "Benché", after: "stanco, vengo con voi.", answer: "sia", hint: "essere — congiuntivo presente", ar: "رغم إني تعبان، هجيلكم." },
    { id: "g18", before: "So che Maria", after: "a Roma.", answer: "abita", hint: "abitare — indicativo presente", ar: "أنا عارف إن ماريا ساكنة في روما." },
    { id: "g19", before: "Le chiavi", after: "ho messe sul tavolo.", answer: "le", hint: "pronome diretto femminile plurale", ar: "المفاتيح حطيتها على الترابيزة." },
    { id: "g20", before: "Hai scritto a tua sorella? Sì,", after: "ho scritto ieri.", answer: "le", hint: "pronome indiretto femminile", ar: "كتبت لأختك؟ أيوه كتبتلها امبارح." },
    { id: "g21", before: "Il libro? Presto", after: "domani.", answer: "te lo", hint: "pronome combinato (a te + lo)", ar: "الكتاب؟ هسلفهولك بكرة." },
    { id: "g22", before: "Andiamo", after: "cinema stasera?", answer: "al", hint: "a + il", ar: "هنروح السينما النهاردة بالليل؟" },
    { id: "g23", before: "Il treno parte", after: "otto.", answer: "alle", hint: "a + le (ore)", ar: "القطر بيقوم الساعة تمانية." },
    { id: "g24", before: "___ un bicchiere d'acqua, per favore.", after: "", answer: "Vorrei", hint: "volere — condizionale (richiesta gentile)", ar: "عايز كوباية مياه لو سمحت." },
    { id: "g25", before: "Se", after: "ricco, comprerei una casa.", answer: "fossi", hint: "essere — congiuntivo imperfetto", ar: "لو كنت غني كنت اشتريت بيت." },
    { id: "g26", before: "Avrei", after: "aiutarti, ma non potevo.", answer: "voluto", hint: "volere — participio passato", ar: "كنت عايز أساعدك، بس مكنتش أقدر." },
    { id: "g27", before: "È importante che tu", after: "puntuale.", answer: "sia", hint: "essere — congiuntivo presente", ar: "مهم إنك تكون في الميعاد." },
    { id: "g28", before: "Credo che questo ristorante", after: "troppo caro.", answer: "sia", hint: "essere — congiuntivo presente", ar: "شايف إن المطعم ده غالي أوي." },
    { id: "g29", before: "Non", after: "preoccuparti, ci penso io.", answer: "devi", hint: "dovere — presente (imperativo negativo)", ar: "متقلقش، أنا هتصرف." },
    { id: "g30", before: "In centro", after: "troppi turisti in estate.", answer: "ci sono", hint: "c'è / ci sono", ar: "في وسط البلد سياح أكتر من اللازم في الصيف." }
  ]
};
