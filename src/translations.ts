import { TranslationSet, ProductItem, TimelineItem, TeamMember, TurnoverMetric } from './types';

export const translationDictionary: Record<'fr' | 'ar', TranslationSet> = {
  fr: {
    home: "Accueil",
    about: "À Propos",
    products: "Produits & Services",
    history: "Notre Histoire",
    contact: "Contact",
    langSwitch: "العربية",
    
    heroTitle1: "NOTRE PASSION, VOTRE CONFIANCE :",
    heroTitle2: "La Carrosserie Industrielle à son Excellence",
    heroSubtitle: "Nous ne sommes pas les seuls dans ce domaine, mais nous nous démarquons par notre expertise et notre quête constante d'excellence. À chaque besoin, une réponse sur mesure.",
    ctaButton: "Contactez Notre Service Commercial",
    ctaProducts: "Découvrir Nos Solutions",
    passionConfiance: "NOTRE PASSION, VOTRE CONFIANCE",
    excellenceMotto: "L'EXCELLENCE EN MOUVEMENT",
    customResponse: "À chaque besoin, une réponse sur mesure.",

    keyMetricsTitle: "Alimad en Chiffres",
    keyMetricsSubtitle: "Une croissance fulgurante témoignant de la confiance de nos partenaires et de notre rigueur industrielle.",
    personnelLabel: "Ressources Humaines",
    personnelDesc: "Compétences mobilisées au quotidien",
    turnoverLabel: "Évolution du Chiffre d'Affaires",
    turnoverDesc: "Croissance continue sur 4 ans",
    areaLabel: "Infrastructures",
    areaDesc: "Surface totale d'ateliers et de stockage",
    millionsDh: "Millions DH",

    ourMissionTitle: "Notre Mission",
    ourMissionDesc: "Fabriquer et réparer des carrosseries industrielles frigorifiques et isothermes, des caisses en plywood, ainsi que de concevoir des ouvrages de construction métallique de haute résistance et des bâtiments modulaires sur-mesure.",
    ourVisionTitle: "Notre Vision",
    ourVisionDesc: "Créer une société prospère, faire grandir notre potentiel industriel au Maroc, en concevant des carrosseries hautement compétitives, légères et durables.",
    ourGoalTitle: "Notre Objectif",
    ourGoalDesc: "Devenir le leader incontesté de la carrosserie industrielle frigorifique et isotherme au Maroc, grâce à une innovation constante et une qualité sans compromis.",

    historyTitle: "Notre Évolution",
    historySubtitle: "D'un atelier artisanal vers un complexe industriel de référence.",

    productsTitle: "Nos Solutions De Carrosserie",
    productsSubtitle: "Une large gamme de structures robustes adaptées au moyen tonnage et aux exigences de transport modernes.",
    imagePlaceholder: "Espace Image de Carrosserie",
    viewDetails: "Voir les Spécifications",
    close: "Fermer",

    marketTitle: "Marchés & Clientèle",
    marketSubtitle: "Des partenariats de confiance pour des secteurs exigeants.",
    targetMarketLabel: "Marché Cible",
    targetMarketDesc: "Entreprises de transport routier, logisticiens nationaux et industries agroalimentaires exigeant un respect strict de la chaîne de froid.",
    clientSegmentsLabel: "Segments de Clients",
    clientSegmentsDesc: "Distributeurs d'aliments surgelés, transporteurs de produits frais, transport avicole spécialisé et entreprises de livraison urbaine.",

    strengthsTitle: "Nos Engagements Industriels",
    strengthsSubtitle: "L'assurance d'une carrosserie performante, livrée dans les temps et conçue pour durer.",
    teamExperienceTitle: "Technicité de Pointe",
    teamExperienceDesc: "Un personnel hautement qualifié combinant des processus industriels innovants et une expérience globale de plus de 20 ans dans la carrosserie.",
    innovationTitle: "Innovation & Légèreté",
    innovationDesc: "R&D active pour la conception de cellules isolées ultra-légères augmentant la charge utile de vos véhicules.",
    productivityTitle: "Capacité Industrielle accrue",
    productivityDesc: "Amélioration continue de la productivité rendue possible par l'expansion de nos sites de production de Benslimane.",
    corporateResponsibilityTitle: "Responsabilité Sociétale (RSE)",
    regionalValueTitle: "Création de Valeur Régionale",
    regionalValueDesc: "Contribution active à la dynamique économique de Benslimane par l'approvisionnement local et la fabrication marocaine de qualité.",
    youthOpportunitiesTitle: "Soutien aux Jeunes Diplômés",
    youthOpportunitiesDesc: "Engagement fort pour la formation et le recrutement de jeunes diplômés et techniciens marocains de la région.",

    teamTitle: "Équipe de Direction",
    teamSubtitle: "Des professionnels expérimentés qui guident Alimad vers de nouveaux sommets industriels.",
    commercialDirector: "Directeur Commercial",
    financialDirector: "Directeur Financier",
    technicalDirector: "Directeur Technique & R&D",

    futureTitle: "Perspectives d'Avenir",
    futureSubtitle: "Nous continuons à investir pour un avenir industriel connecté et durable.",
    futureProj1: "Expansion Industrielle",
    futureProj1Desc: "Augmenter durablement nos capacités de production avec l'acquisition de nouveaux équipements robotisés haute fidélité.",
    futureProj2: "Nouvelles Gammes",
    futureProj2Desc: "Concevoir des revêtements isothermes de nouvelle génération à très bas impact carbone pour accompagner la transition logistique.",

    contactTitle: "Contact & Assistance",
    contactSubtitle: "Nos conseillers commerciaux et techniciens SAV répondent rapidement à toutes vos demandes.",
    addressLabel: "Siège social & Atelier",
    commercialService: "Service Commercial",
    afterSalesService: "Service Après-Vente (S.A.V)",
    legalNotice: "Mentions Légales",
    capitalTitle: "Au capital social de 100.000,00 DH",
    allRightsReserved: "Tous droits réservés. Alimad Équipement SARL.",
    sendMessage: "Écrivez-nous",
    formName: "Nom Complet",
    formEmail: "Adresse Email",
    formPhone: "Numéro de Téléphone",
    formMessage: "Votre Message",
    formSubmit: "Envoyer ma demande",
    messageSuccess: "Merci pour votre message ! Notre service commercial reviendra vers vous très rapidement."
  },
  ar: {
    home: "الرئيسية",
    about: "من نحن",
    products: "المنتجات والخدمات",
    history: "مسيرتنا",
    contact: "اتصل بنا",
    langSwitch: "Français",
    
    heroTitle1: "شغفنا مهنتنا، وثقتكم غايتنا :",
    heroTitle2: "التميز في صناعة الهياكل الحديدية للشاحنات",
    heroSubtitle: "لسنا الوحيدين في هذا المجال، ولكننا نتميز بخبرتنا العالية وسعينا الدائم نحو الريادة. لكل تطلع، نصيغ حلاً ملائمًا ومطابقًا لاحتياجاتكم.",
    ctaButton: "تواصل مع القسم التجاري",
    ctaProducts: "اكتشف حلولنا المتكاملة",
    passionConfiance: "شغفنا مهنتنا، وثقتكم غايتنا",
    excellenceMotto: "التميز في حركتنا",
    customResponse: "لكل حاجة، استجابة مصممة خصيصًا لكم.",

    keyMetricsTitle: "أرقام وإنجازات أليماد",
    keyMetricsSubtitle: "نمو متسارع يجسد ثقة عملائنا وانضباطنا الصناعي والتقني في السوق المغربية.",
    personnelLabel: "الموارد البشرية المؤهلة",
    personnelDesc: "كفاءات متميزة مجندة يومياً لخدمتكم",
    turnoverLabel: "تطور رقم المعاملات",
    turnoverDesc: "نسب نمو مطردة ومستمرة على مدى 4 سنوات متتالية",
    areaLabel: "البنية التحتية والورشات",
    areaDesc: "المساحة الإجمالية المخصصة للإنتاج والتخزين والخدمات",
    millionsDh: "مليون درهم",

    ourMissionTitle: "مهمتنا الأساسية",
    ourMissionDesc: "تصنيع وإصلاح هياكل الشاحنات الصناعية المبردة والعازلة للحرارة، وصناديق الخشب المعاكس (البلايوود)، وتصميم وتشييد المنشآت المعدنية القوية والحلول السكنية والمكتبية مسبقة الصنع (البناء الموديلار).",
    ourVisionTitle: "رؤيتنا المستقبلية",
    ourVisionDesc: "إنشاء مؤسسة رائدة وتثبيت مكانتها في قطاع الهياكل بالمغرب، عبر تطوير وتصميم هياكل شاحنات تنافسية، خفيفة الوزن وعالية المتانة.",
    ourGoalTitle: "هدفنا المنشود",
    ourGoalDesc: "أن نكون القائد المرجعي وحجر الزاوية في صناعة هياكل الشاحنات المبردة والعازلة بالمغرب، من خلال الابتكار ومستويات الجودة الصارمة.",

    historyTitle: "تاريخ الشركة وتطورها",
    historySubtitle: "بدءاً من ورشة فنية صغيرة وصولاً إلى مركب صناعي متكامل وحديث.",

    productsTitle: "حلول الهياكل الصناعية",
    productsSubtitle: "تشكيلة واسعة من الهياكل المتينة المصممة لتوافق تحديات النقل الحديثة وشاحنات الحمولة المتوسطة.",
    imagePlaceholder: "مساحة مخصصة لصورة الهيكل",
    viewDetails: "عرض تفاصيل المواصفات",
    close: "إغلاق",

    marketTitle: "الأسواق والشركاء",
    marketSubtitle: "علاقات ثقة وطيدة مع قطاعات اقتصادية واعدة ومتطلبة لضمان الأمان اللوجستي.",
    targetMarketLabel: "السوق المستهدف",
    targetMarketDesc: "شركات النقل البري، مقدمو الخدمات اللوجستية، ومصانع الأغذية التي تتطلب تبريداً معيارياً وحفاظاً تاماً على سلسلة التبريد.",
    clientSegmentsLabel: "شرائح العملاء",
    clientSegmentsDesc: "موزعو اللحوم والمواد المجمدة، ناقلو المنتجات الفلاحية الطازجة، قطاع نقل الدواجن المتخصص، ومزودو التوصيل الحضري السريع.",

    strengthsTitle: "التزاماتنا الصناعية وقوتنا",
    strengthsSubtitle: "نضمن لكم الحصول على هياكل فائقة الفعالية، بأجل تسليم مضبوط ومصممة لمقاومة شتى الظروف.",
    teamExperienceTitle: "مهارة تقنية استثنائية",
    teamExperienceDesc: "فريق فني عالي التكوين يجمع بين آليات الإنتاج والخبرة العملية الممتدة لأكثر من 20 عاماً في صناعة الهياكل.",
    innovationTitle: "الابتكار والخفة",
    innovationDesc: "بحوث مستمرة لتصميم غرف ووحدات تبريد فائقة الخفة تزيد من الحمولة الصافية للشاحنات وتقلل استهلاك الوقود.",
    productivityTitle: "قدرة إنتاجية متصاعدة",
    productivityDesc: "تحديث ميكانيكي هندسي مستمر، مستلهم من توسيع وتحديث ورشات العمل التابعة للشركة في بنسليمان.",
    corporateResponsibilityTitle: "المسؤولية الاجتماعية (RSE)",
    regionalValueTitle: "المساهمة في الاقتصاد المحلي",
    regionalValueDesc: "دعم ملموس للاقتصاد المحلي بجهة بنسليمان عبر الاعتماد على المنتجات الوطنية والشراكات المحلية ذات القيمة المضافة الكبيرة.",
    youthOpportunitiesTitle: "تشجيع وتكوين الكفاءات الشابة",
    youthOpportunitiesDesc: "التزام راسخ بتكوين وتوظيف الخريجين الشباب والحاصلين على الشواهد التقنية بجهة بنسليمان والمناطق المجاورة.",

    teamTitle: "طاقم الإدارة والتوجيه",
    teamSubtitle: "كفاءات رائدة وأسماء وازنة تلتزم بقيادة أليماد نحو آفاق تنموية أوسع بكثير.",
    commercialDirector: "المدير التجاري",
    financialDirector: "المدير المالي",
    technicalDirector: "المدير التقني والبحث والتطوير",

    futureTitle: "استشراف المستقبل والآفاق",
    futureSubtitle: "نستمر في توجيه الاستثمارات من أجل بناء صناعة غدٍ متطورة، متصلة ومستدامة بيئياً.",
    futureProj1: "التوسع الصناعي الأفقي",
    futureProj1Desc: "الرقي بالطاقة الإنتاجية القصوى للشركة عبر دمج خطوط تصنيع آلية ورافعات متطورة بالمركّب الصناعي.",
    futureProj2: "أجيال تبريد جديدة",
    futureProj2Desc: "تطوير جيل متكامل من العوازل المركبة خفيفة الوزن صديقة البيئة لمواكبة متطلبات الاستدامة العالمية.",

    contactTitle: "التواصل والدعم الفني",
    contactSubtitle: "المستشارون التجاريون وتقنيو مصلحة ما بعد البيع في خدمتكم لتلبية مختلف الطلبات في أسرع وقت.",
    addressLabel: "المقر الاجتماعي والورشات",
    commercialService: "المصلحة التجارية وعلاقات الزبناء",
    afterSalesService: "مصلحة ما بعد البيع والصيانة (S.A.V)",
    legalNotice: "معلومات قانونية وإدارية",
    capitalTitle: "رأس مال الشركة: 100,000.00 درهم",
    allRightsReserved: "جميع الحقوق محفوظة. شركة أليماد للمعدات ذ.م.م.",
    sendMessage: "اترك لنا رسالة",
    formName: "الاسم الكامل",
    formEmail: "البريد الإلكتروني",
    formPhone: "رقم الهاتف",
    formMessage: "نص الرسالة أو الطلب",
    formSubmit: "إرسال طلبي الآن",
    messageSuccess: "شكراً لتواصلكم معنا! سيتصل بكم أحد مستشارينا في أقرب وقت ممكن للدراسة والمتابعة."
  }
};

export const productsData: ProductItem[] = [
  {
    id: "frigo",
    name: {
      fr: "Carrosseries industrielles frigorifiques",
      ar: "الهياكل الصناعية المبردة"
    },
    description: {
      fr: "Conçues pour le transport sous température contrôlée de denrées périssables. Isolation thermique maximale par panneaux sandwichs injectés de polyuréthane haute densité.",
      ar: "مصممة للنقل تحت درجات حرارة مضبوطة للمواد سريعة التلف. تضمن عزلًا حراريًا فائق الكفاءة بفضل الألواح المضغوطة بالبولي يوريتان عالي الكثافة."
    },
    features: {
      fr: [
        "Revêtement polyester agréé contact alimentaire",
        "Panneaux isolés avec coefficient de transfert K ultra-bas",
        "Cadre arrière en acier inoxydable renforcé",
        "Parfaits pour les camions de moyen tonnage",
        "Étanchéité totale aux normes sanitaires strictes"
      ],
      ar: [
        "غطاء خارجي بوليستر مرخص للاتصال بالمواد الغذائية",
        "ألواح عازلة بمعامل انتقال حراري منخفض للغاية",
        "إطار خلفي مدعم بالكامل بالصلب المقاوم للصدأ (Inox)",
        "مثالية لمختلف شاحنات وحافلات الوزن المتوسط",
        "إغلاق تام ومحكم وعزل للمياه وحماية صحية كاملة"
      ]
    },
    icon: "Truck"
  },
  {
    id: "plywood",
    name: {
      fr: "Caisses en Plywood",
      ar: "صناديق الخشب المعاكس (البلايوود)"
    },
    description: {
      fr: "Caisses sèches robustes en panneaux de contreplaqué plastifié. Idéales pour le transport de marchandises générales, colis, meubles et produits manufacturés.",
      ar: "هياكل صناديق جافة وقوية مصنوعة من ألواح الخشب المقاوم للمياه ومغطاة بطبقة بلاستيكية واقية. ممتازة لنقل الطرود، الأثاث، البضائع العامة والمصنعة."
    },
    features: {
      fr: [
        "Faces intérieures ultra-lisses facilitant l'arrimage",
        "Profilés d'angles en aluminium anodisé haute résistance",
        "Options de rails d'arrimage encastrés",
        "Plancher antidérapant de haute qualité",
        "Durabilité inégalée face aux chocs mécaniques"
      ],
      ar: [
        "أسطح داخلية ناعمة للغاية لتسهيل عمليات التثبيت والشحن",
        "محيط خارجي وزوايا من الألومنيوم المؤكسد عالي الصلابة",
        "إمكانية دمج سكك تثبيت وربط داخلي للبضائع",
        "أرضية سميكة مانعة للانزلاق شديدة التحمل",
        "مقاومة لا تضاهى للاهتزازات والاصطدامات الميكانيكية"
      ]
    },
    icon: "Box"
  },
  {
    id: "isotherme",
    name: {
      fr: "Caisses isothermes",
      ar: "الصناديق العازلة للحرارة"
    },
    description: {
      fr: "Cellules hautement hermétiques assurant une isolation optimale sans groupe frigorifique actif. Parfait pour les courtes et moyennes distances logistiques.",
      ar: "غرف ووحدات مغلقة بإحكام تام، توفر عزلاً كلياً ملائماً بدون الحاجة لتثبيت محرك تبريد نشط. ممتازة للمسافات اللوجستية القصيرة والمتوسطة."
    },
    features: {
      fr: [
        "Structure monobloc étanche sans ponts thermiques",
        "Idéale pour la distribution urbaine de produits frais",
        "Conception allégée permettant une économie de carburant",
        "Amortisseurs de chocs périphériques intégrés",
        "Facilité d'entretien et lavage haute pression"
      ],
      ar: [
        "هيكل قطعة واحدة مسدود وخالٍ من التسريبات الحرارية",
        "مجهزة ومثالية للتوزيع الحضري اليومي للمنتوجات الطرية",
        "تصميم خفيف الوزن يعزز الكفاءة ويقلل استهلاك الوقود",
        "واقيات وممتصات صدمات جانبية مدمجة بالهيكل",
        "سهولة تامة في الغسيل والتنظيف بضغط المياه العالي"
      ]
    },
    icon: "Thermometer"
  },
  {
    id: "avicole",
    name: {
      fr: "Transport Avicole",
      ar: "هياكل نقل الدواجن"
    },
    description: {
      fr: "Carrosseries spécialement structurées et ventilées pour le transport de volailles et poussins dans des conditions climatiques optimales pour limiter les pertes.",
      ar: "هياكل شاحنات مهيأة بشكل خاص ومصممة بنظام تهوية ميكانيكي هندسي متميز لنقل الدواجن والكتاكيت في ظروف مناخية ملائمة تقلل من الهالك."
    },
    features: {
      fr: [
        "Système de ventilation naturelle et forcée optimisé",
        "Tiroirs d'aération latéraux coulissants faciles à régler",
        "Structure en aluminium et acier anticorrosion pour lavages répétés",
        "Toit isolé contre le rayonnement solaire direct",
        "Conformité avec les règles de bien-être animal"
      ],
      ar: [
        "منظومة تهوية هيدروليكية طبيعية وميكانيكية فائقة التوزيع",
        "فتحات جانبية منزلقة ومنظمة للتهوية سهلة التحكم والتحريك",
        "هيكل من الألومنيوم والصلب المضاد للصدأ يقاوم سوائل التطهير وعمليات الغسيل المتكرر",
        "سقف معزول بمواد عاكسة ومخففة لأشعة الشمس المباشرة",
        "متوافقة تماماً مع معايير شحن مزارع الدواجن والصحة البيطرية"
      ]
    },
    icon: "Feather"
  },
  {
    id: "cellule_frigo",
    name: {
      fr: "Cellules frigorifiques",
      ar: "خلايا التبريد المعيارية"
    },
    description: {
      fr: "Solutions d'aménagement isotherme sur mesure destinées au matériel roulant existant ou aux fourgons tôlés légers.",
      ar: "حلول تكسية وتعديل العزل الداخلي للسيارات النفعية وحافلات التوزيع الصغيرة والأشبه، لحفظ الحرارة تحت الطلب."
    },
    features: {
      fr: [
        "Adaptation parfaite sur toutes marques de fourgons",
        "Épaisseurs d'isolant adaptées selon le régime requis (frais/congelé)",
        "Protection de sol étanche avec évaporateurs d'eau intégrés",
        "Certification de conformité sanitaire fournie",
        "Installation rapide par nos compagnons agréés"
      ],
      ar: [
        "تهيئة داخلية شديدة الدقة والانسجام تناسب كافة أنواع المركبات التوزيعية",
        "سمك عازل مختلف ومطابق لدرجة التبريد المستهدفة (الحفظ أو التجميد)",
        "أرضية كتيمة مانعة للمياه مزودة بمنافذ تسريب وتصريف رطوبة ذكية",
        "منح شهادة المطابقة البيئية والصحية لكل مركبة مهيأة",
        "تركيب فني سريع على أيدي خبراء أليماد التقنيين"
      ]
    },
    icon: "Shield"
  },
  {
    id: "ridelle",
    name: {
      fr: "Plateaux à ridelle & Bennes",
      ar: "مقطورات بصفائح قابلة للفتح وقلابات"
    },
    description: {
      fr: "Plateaux de chargement ouverts avec ridelles rabattables et bennes hydrauliques robustes pour le transport de matériaux lourds, vrac et chantiers.",
      ar: "مساحات شحن مفتوحة ذات حواف جانبية مرنة قابلة للإزالة والفتح، إضافة إلى مقطورات قلابة هيدروليكية لنقل مواد البناء والأوزان الثقيلة."
    },
    features: {
      fr: [
        "Ridelles en aluminium de forte épaisseur ou acier nervuré",
        "Système de vérin hydraulique haute performance pour les bennes",
        "Châssis entièrement traité contre la corrosion et sablé",
        "Points d'ancrage solides intégrés sur le plateau",
        "Robustesse et sécurité certifiées pour charges intenses"
      ],
      ar: [
        "حواف جانبية قابلة للإنزال مصنوعة من صفائح الألومنيوم السميك أو الصلب المضلع",
        "منظومة رافعات هيدروليكية متينة معتمدة للاستخدام الشاق في القلابات",
        "قاعدة الشاحنة والعمود الفقري معالجان كيميائياً ومطليان ضد التآكل والصدأ",
        "حلقات وخطافات تثبيت فولاذية شديدة الصلابة موزعة بإحكام",
        "صلابة كاملة معايير الأمان المعتمدة في الأوراش والمناطق الوعرة"
      ]
    },
    icon: "Layers"
  },
  {
    id: "brasseur",
    name: {
      fr: "Plateau Brasseur",
      ar: "مقطورات نقل المشروبات وقنينات الغاز"
    },
    description: {
      fr: "Structures de carrosserie spécialisées ouvertes ou bâchées destinées aux distributeurs de boissons et de gaz industriels.",
      ar: "هياكل متخصصة مفتوحة أو مكسوة بغطاء قماشي لحمل وتوزيع المشروبات وقنينات الغاز الصناعي المنزلي وتأمين شحنها."
    },
    features: {
      fr: [
        "Séparations intérieures par alvéoles ou rayonnages stables",
        "Système d'accès latéral rapide et ergonomique pour la manutention",
        "Châssis abaissé facilitant le déchargement manuel",
        "Tendeurs et sangles de maintien hautement sécurisés",
        "Réduction drastique des bruits et vibrations en trajet"
      ],
      ar: [
        "توزيع داخلي بأقسام وأرفف ثابتة تمنع تدحرج وحركة القنينات والحاويات",
        "نظام فتح ووصول جانبي مرن وسهل يوفر الوقت والجهد للعمال",
        "ارتفاع مدروس ومخفض للأرضية لتسهيل الرفع والإنزال يدويًا بكل راحة",
        "أحزمة وشدادات أمان متينة ومجربة للظروف الطارئة",
        "تقليل ملموس وممتاز للضوضاء والاهتزازات طيلة فترات السير"
      ]
    },
    icon: "Layers"
  },
  {
    id: "moyen_tonnage",
    name: {
      fr: "Équipements pour Moyen Tonnage & Véhicules Spéciaux",
      ar: "معدات الشاحنات المتوسطة والمركبات الخاصة"
    },
    description: {
      fr: "Fabrication d'accessoires sur mesure, modifications de châssis routiers, réservoirs, faux-châssis renforcés et solutions mobiles d'ateliers.",
      ar: "تصنيع كماليات وملحقات مصممة حسب الطلب، تعديل هياكل الشاسيه للطرقات، تجميع الهياكل الفرعية المدعمة، وصنع ورشات ميكانيكية متنقلة للتطبيقات الخاصة."
    },
    features: {
      fr: [
        "Faux-châssis soudés de haute technicité répondant aux guides des carrossiers",
        "Homologation totale des transformations structurelles",
        "Atelier de peinture industrielle moderne incorporant un séchage au four",
        "Amortisseurs de faux-châssis élastomères pour absorber les contraintes",
        "Conseil technique de premier ordre tout au long du processus"
      ],
      ar: [
        "تصميم وتلحيم هياكل ثانوية مدمجة شديدة الدقة متطابقة مع توجيهات الصانع الأصلي",
        "مصادقة تامة ومعتمدة لجميع التحويلات والتطويرات الهيكلية المنفذة",
        "مسبك وورشة طلاء حراري حديثة تمنح حماية بريق ولمعان ممتد للأعوام",
        "ممتصات مرنة مطاطية عالية التحمل لمعادلة قوى الانعطاف والانضغاط",
        "استشارات فنية ومرافقة دقيقة من فريق المهندسين طيلة فترات العمل"
      ]
    },
    icon: "Wrench"
  },
  {
    id: "charpente",
    name: {
      fr: "Construction Métallique & Charpente",
      ar: "الإنشاءات المعدنية والهياكل الفولاذية"
    },
    description: {
      fr: "Création et installation d'ossatures en acier robuste, charpentes industrielles, hangars métalliques et passerelles sur-mesure pour tous types de bâtiments d'activités.",
      ar: "تصميم وتركيب الهياكل والأسقف الحديدية، حظائر التخزين والمستودعات الصناعية الكبرى، والجسور المعلقة المتوافقة مع أعلى معمعايير السلامة وصناعة الصلب."
    },
    features: {
      fr: [
        "Charpentes métalliques calculées selon les normes de charge",
        "Soudure industrielle certifiée de haute précision",
        "Hangars et installations de stockage clés en main",
        "Traitement anticorrosion complet par sablage et galvanisation",
        "Structures évolutives adaptables à vos processus industriels"
      ],
      ar: [
        "هياكل فولاذية مصممة ومحسوبة هندسيًا لتحمل الأوزان والرياح والظروف الجوية",
        "لحام صناعي دقيق معتمد لضمان الصلابة القصوى للقطع والهياكل",
        "حظائر ومستودعات ومصانع حديدية متكاملة وجاهزة للاستخدام والشحن",
        "معالجة متقدمة ضد الصدأ عبر السفع الرملي والغلفنة الحرارية عالية الجودة",
        "بنيات هندسية مرنة وقابلة للتوسيع حسب الاحتياجات المستقبلية للمستودع"
      ]
    },
    icon: "Wrench"
  },
  {
    id: "modulaire",
    name: {
      fr: "Bâtiments Modulaires & Cabines de Chantier",
      ar: "البناء الجاهز والغرف والمكاتب المتنقلة"
    },
    description: {
      fr: "Construction de cabines de chantier de haute qualité, bureaux préfabriqués modulaires mobiles, guérites de sécurité, bungalows d'accueil et réfectoires autonomes.",
      ar: "مكاتب وحجرات إدارية مسبقة الصنع فائقة الجودة، مكاتب الأوراش المتنقلة، غرف حراس الأمن، ووحدات السكن المؤقت والخدمات الذاتية سهلة الفك والتجميع والترحيل."
    },
    features: {
      fr: [
        "Panneaux sandwichs à haute isolation acoustique et thermique de 2026",
        "Conception modulaire rapide à assembler, déplacer ou superposer",
        "Équipements électriques intégrés avec finitions soignées",
        "Structures autoportantes en acier rigide garantissant une longévité maximale",
        "Aménagements personnalisables (bureaux, vestiaires, réfectoires, sanitaires)"
      ],
      ar: [
        "ألواح مضغوطة بعوازل صوتية وحرارية ممتازة لملاءمة مناخية مثالية للأفراد",
        "تصاميم سريعة في التركيب والفك والنقل والتحويل بمرونة بالغة داخل الأوراش",
        "دمج مسبق للمنظومة الكهربائية والمنافذ مع خيار تثبيت التكييف والمرافق",
        "قواعد فولاذية متينة محمولة ذاتيًا ومقاومة لعوامل الرطوبة والتآكل الجوي",
        "تجهيز مخصص بالكامل حسب رغبة الزبون (مكاتب إدارية، غرف استراحة، حمامات)"
      ]
    },
    icon: "Box"
  }
];

export const timelineData: TimelineItem[] = [
  {
    year: "2021",
    title: {
      fr: "Le Lancement",
      ar: "بداية الانطلاق وتأسيس الحركة"
    },
    description: {
      fr: "Alimad Équipement Sarl démarre officiellement son activité dans un atelier de 200 m² à Benslimane avec une équipe d'ingénieurs et techniciens passionnés et fortement orientée technique.",
      ar: "انطلاقة شركة أليماد للمعدات ذ.م.م رسمياً وبداية أنشطتها في ورشة بمساحة 200 متر مربع في بنسليمان المغرب بقوام فريق هندسي وتقني متكامل عالي الطموح."
    }
  },
  {
    year: "2022",
    title: {
      fr: "Première Expansion Majeure",
      ar: "التوسع الهيكلي الأول"
    },
    description: {
      fr: "Pour faire face à l'afflux des sollicitations, l'entreprise investit un complexe industriel de 600 m² couvert, sur un terrain totalisant plus de 1 000 m², renforçant drastiquement sa productivité globale.",
      ar: "من أجل مواكبة الوتيرة المتصاعدة للطلبات، استثمرت الشركة في موقع صناعي جديد مساحته المغطاة 600 متر مربع على أرض تمتد لأزيد من 1,000 متر مربع، رافعة من المردودية."
    }
  },
  {
    year: "2024 - 2025",
    title: {
      fr: "Consolidation et Industrialisation",
      ar: "التحول نحو النضج الصناعي"
    },
    description: {
      fr: "La période la plus marquante de l'entreprise : structuration des équipes, modernisation des outillages de pointe, doublement des effectifs techniques, et forte augmentation des parts de marché nationales.",
      ar: "الفترة الأكثر تميزاً في مسيرتنا برزت في ميكنة وتحديث الآلات الفنية الثقيلة، إعادة هيكلة خطوط الإنتاج والوظائف الهندسية، ومضاعفة الحصة السوقية في المغرب."
    }
  },
  {
    year: "Vision 2026",
    title: {
      fr: "Leadership National & Excellence",
      ar: "الرؤية والقيادة 2026"
    },
    description: {
      fr: "Consolidation définitive de notre positionnement sur le moyen tonnage au Maroc, introduction de nouveaux modèles isolés haut recyclables et ouverture vers des marchés d'Afrique subsaharienne.",
      ar: "ترسيخ التموضع المالي والصناعي في المغرب بالكامل في فئة شاحنات الوزن المتوسط، تصنيع أنماط مبردة مستدامة صديقة للبيئة والتوجه نحو أسواق غرب أفريقيا."
    }
  }
];

export const teamMembers: TeamMember[] = [
  {
    name: "Mr IMAD FAKRI",
    role: {
      fr: "Directeur Général & Financier",
      ar: "المدير العام والمالي للشركة"
    },
    bio: {
      fr: "Assure la gestion budgétaire stratégique de l'entreprise, garantissant la rentabilité et le financement continu des expansions industrielles d'Alimad.",
      ar: "يشرف على التوجيه الاستراتيجي الشامل المالي والمحاسبي للشركة ويدير الاستثمارات لتأمين النمو المستمر والتوسيع الهيكلي للمنشأة."
    },
    avatarPlaceholderText: "IF"
  },
  {
    name: "Mr ABDEL ALI FAKRI",
    role: {
      fr: "Directeur Commercial",
      ar: "المدير التجاري والعلاقات الخارجية"
    },
    bio: {
      fr: "Meneur de la force de vente et de la relation client. Spécialiste du sur-mesure, il dessine les contours des partenariats et des flottes de camions frigorifiques de nos clients.",
      ar: "يقود الطاقم التجاري ويسهر على استراتيجيات إرضاء الزبناء، خبير فذ في وضع المخططات التجارية وإبرام صفقات الأساطيل مع كبرى الشركات الوطنية."
    },
    avatarPlaceholderText: "AF"
  },
  {
    name: "Mr BADREDDINE KHLAIF",
    role: {
      fr: "Directeur Technique & R&D",
      ar: "المدير التقني والبحث والتطوير"
    },
    bio: {
      fr: "Ingénieur en chef détenant plus de 20 ans d'expertise en carrosserie industrielle. Concepteur génial de nos structures de caisses allégées et des innovations isothermes.",
      ar: "كبير المهندسين ومشرف الأوراش بخبرة تفوق الـ20 عاماً في قطاع صناعة وقوننة المعدات. المبتكر الأول لأنماط الهياكل فائقة الخفة ومتانة الخلايا."
    },
    avatarPlaceholderText: "BK"
  }
];

export const turnoverData: TurnoverMetric[] = [
  { year: "2023", amount: 3000000 },
  { year: "2024", amount: 9000000 },
  { year: "2025", amount: 15000000 },
  { year: "2026 (Prév.)", amount: 20000000, isForecast: true }
];
