export interface TechFeature {
  title: string;
  description: string;
}

export interface TechFeaturesData {
  leftColumnFeatures: TechFeature[];
  rightColumnFeatures: TechFeature[];
}

export const techFeaturesData: Record<
  string,
  Record<string, TechFeaturesData>
> = {
  en: {
    earrings: {
      leftColumnFeatures: [
        {
          title: "Real-Time Ear Shape Detection",
          description:
            "Advanced AI precisely detects ear shape, size, and position for perfect earring placement and realistic preview.",
        },
        {
          title: "360° Rotation & Movement",
          description:
            "Earrings naturally move and rotate with head movement, creating an authentic try-on experience.",
        },
        {
          title: "Multiple Earring Styles",
          description:
            "Support for studs, hoops, drop earrings, and chandelier styles with accurate physics simulation.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Lighting & Reflection Effects",
          description:
            "Realistic metal reflections and gemstone sparkles that respond to environmental lighting conditions.",
        },
        {
          title: "Size & Proportion Matching",
          description:
            "Automatically adjusts earring size based on ear dimensions for proportional and flattering results.",
        },
        {
          title: "Save & Share Looks",
          description:
            "Users can save their favorite earring combinations and share them on social media instantly.",
        },
      ],
    },
    rings: {
      leftColumnFeatures: [
        {
          title: "Precise Finger Tracking",
          description:
            "Advanced hand tracking technology accurately detects finger shape, size, and joint positions for perfect ring fit.",
        },
        {
          title: "Realistic Metal Textures",
          description:
            "High-quality rendering of gold, silver, platinum, and other metals with authentic shine and reflection.",
        },
        {
          title: "Gemstone Brilliance",
          description:
            "Diamonds, sapphires, and other gemstones display realistic light refraction and sparkle effects.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Ring Size Calculator",
          description:
            "AI-powered sizing tool that recommends the perfect ring size based on finger measurements.",
        },
        {
          title: "Multi-Finger Support",
          description:
            "Try on rings on any finger - index, middle, ring, or pinky with accurate positioning.",
        },
        {
          title: "Engagement Ring Suite",
          description:
            "Special features for engagement rings including proposal simulation and couple's matching sets.",
        },
      ],
    },
    bracelets: {
      leftColumnFeatures: [
        {
          title: "Wrist Shape Analysis",
          description:
            "AI analyzes wrist circumference, shape, and bone structure for accurate bracelet fitting and positioning.",
        },
        {
          title: "Flexible Material Simulation",
          description:
            "Realistic rendering of chain links, leather, fabric, and metal bands with natural movement physics.",
        },
        {
          title: "Clasp & Closure Detection",
          description:
            "Smart detection of different clasp types and closure mechanisms for authentic wearing experience.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Layering & Stacking",
          description:
            "Try multiple bracelets together with realistic stacking effects and natural movement interaction.",
        },
        {
          title: "Charm & Pendant Support",
          description:
            "Interactive charms and pendants that move naturally with wrist movement and gesture recognition.",
        },
        {
          title: "Size Adjustment Tool",
          description:
            "Easy resizing interface that maintains bracelet proportions while fitting different wrist sizes.",
        },
      ],
    },
    bangles: {
      leftColumnFeatures: [
        {
          title: "Rigid Material Physics",
          description:
            "Accurate simulation of rigid bangle materials like metal, wood, and ceramic with proper weight distribution.",
        },
        {
          title: "Wrist Entry Simulation",
          description:
            "Realistic animation showing how bangles slide onto the wrist with proper clearance and fit.",
        },
        {
          title: "Surface Texture Rendering",
          description:
            "High-detail rendering of engraved patterns, textures, and finishes on bangle surfaces.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Multiple Bangles Stacking",
          description:
            "Try multiple bangles together with realistic stacking, spacing, and movement interaction.",
        },
        {
          title: "Cultural Design Library",
          description:
            "Extensive collection of traditional and modern bangle designs from various cultural backgrounds.",
        },
        {
          title: "Sound Simulation",
          description:
            "Realistic clinking sounds when multiple bangles move together for immersive experience.",
        },
      ],
    },
    glasses: {
      leftColumnFeatures: [
        {
          title: "Facial Structure Mapping",
          description:
            "Advanced face detection maps nose bridge, temple width, and facial contours for perfect glasses fit.",
        },
        {
          title: "Lens Reflection & Transparency",
          description:
            "Realistic lens effects including reflections, anti-glare coatings, and prescription lens simulation.",
        },
        {
          title: "Frame Material Rendering",
          description:
            "Authentic rendering of acetate, metal, titanium, and other frame materials with proper textures.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Prescription Lens Preview",
          description:
            "Visual simulation of how prescription lenses affect vision and appearance for informed decisions.",
        },
        {
          title: "Style Matching AI",
          description:
            "AI recommendations based on face shape, skin tone, and personal style preferences.",
        },
        {
          title: "Virtual Try-On with Movement",
          description:
            "Glasses stay perfectly positioned during head movement, talking, and facial expressions.",
        },
      ],
    },
    "sun-glasses": {
      leftColumnFeatures: [
        {
          title: "UV Protection Visualization",
          description:
            "Visual representation of UV protection levels and lens tinting effects in different lighting conditions.",
        },
        {
          title: "Polarized Lens Effects",
          description:
            "Realistic simulation of polarized lens benefits including glare reduction and enhanced contrast.",
        },
        {
          title: "Outdoor Lighting Adaptation",
          description:
            "Dynamic lens tinting that adapts to different outdoor lighting conditions and environments.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Sport & Activity Modes",
          description:
            "Specialized features for sports sunglasses including impact resistance and secure fit simulation.",
        },
        {
          title: "Fashion & Style Matching",
          description:
            "AI-powered style recommendations for different occasions, outfits, and personal aesthetics.",
        },
        {
          title: "Mirror Lens Effects",
          description:
            "Realistic mirror lens reflections and color variations for trendy and functional sunglasses.",
        },
      ],
    },
    lenses: {
      leftColumnFeatures: [
        {
          title: "Eye Color Transformation",
          description:
            "Natural-looking eye color change with realistic iris patterns and pupil interaction.",
        },
        {
          title: "Contact Lens Physics",
          description:
            "Accurate simulation of how contact lenses sit on the eye with proper curvature and movement.",
        },
        {
          title: "Pattern & Design Library",
          description:
            "Extensive collection of colored contact lens designs including natural, dramatic, and fantasy options.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Blinking Animation",
          description:
            "Realistic blinking effects that show how lenses move naturally with eye movement.",
        },
        {
          title: "Lighting Response",
          description:
            "Lenses respond to different lighting conditions showing how colors appear in various environments.",
        },
        {
          title: "Prescription Integration",
          description:
            "Combines cosmetic effects with prescription lens benefits for comprehensive vision solutions.",
        },
      ],
    },
    "nail-polish": {
      leftColumnFeatures: [
        {
          title: "Nail Shape Detection",
          description:
            "Precise detection of nail shape, length, and cuticle line for accurate polish application.",
        },
        {
          title: "Realistic Polish Texture",
          description:
            "High-quality rendering of different polish finishes including matte, glossy, metallic, and glitter.",
        },
        {
          title: "Color Accuracy",
          description:
            "True-to-life color representation that accounts for skin tone and natural nail color.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Nail Art Tools",
          description:
            "Virtual nail art tools for creating intricate designs, patterns, and decorative elements.",
        },
        {
          title: "Finish Effects",
          description:
            "Simulation of different polish finishes including gel, dip powder, and traditional lacquer effects.",
        },
        {
          title: "Hand Movement Integration",
          description:
            "Polish stays perfectly applied during natural hand movements and gestures.",
        },
      ],
    },
    "press-on-nails": {
      leftColumnFeatures: [
        {
          title: "Nail Bed Matching",
          description:
            "AI matches press-on nail size and shape to individual nail beds for perfect fit and appearance.",
        },
        {
          title: "3D Nail Modeling",
          description:
            "Realistic 3D modeling of press-on nails with proper thickness, curvature, and edge details.",
        },
        {
          title: "Length & Style Options",
          description:
            "Wide variety of lengths from short to extra-long with different shapes and styles.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Application Simulation",
          description:
            "Step-by-step visual guide showing how press-on nails are applied and positioned correctly.",
        },
        {
          title: "Design Customization",
          description:
            "Custom nail art and design options specifically tailored for press-on nail applications.",
        },
        {
          title: "Durability Preview",
          description:
            "Visual representation of how press-on nails look and perform over time with wear simulation.",
        },
      ],
    },
    "hair-dye": {
      leftColumnFeatures: [
        {
          title: "Hair Color Analysis",
          description:
            "AI analyzes current hair color, texture, and condition to predict realistic dye results.",
        },
        {
          title: "Color Blending Technology",
          description:
            "Advanced color mixing algorithms that show how new colors blend with existing hair color.",
        },
        {
          title: "Hair Texture Simulation",
          description:
            "Realistic rendering of how different hair textures affect color appearance and coverage.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Gradual Color Change",
          description:
            "Shows progression of color change over time including fading and root growth effects.",
        },
        {
          title: "Highlight & Lowlight Effects",
          description:
            "Simulation of professional highlighting and lowlighting techniques with natural color variation.",
        },
        {
          title: "Hair Health Consideration",
          description:
            "Visual representation of how different dye formulas affect hair health and appearance.",
        },
      ],
    },
    hats: {
      leftColumnFeatures: [
        {
          title: "Head Shape Analysis",
          description:
            "Precise head shape and size detection for accurate hat fitting and proportional appearance.",
        },
        {
          title: "Hair Integration",
          description:
            "Realistic interaction between hats and different hair styles, lengths, and textures.",
        },
        {
          title: "Material Physics",
          description:
            "Authentic rendering of fabric, leather, straw, and other hat materials with proper drape and structure.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Seasonal Style Matching",
          description:
            "AI recommendations for appropriate hat styles based on season, occasion, and weather conditions.",
        },
        {
          title: "Face Shape Optimization",
          description:
            "Smart suggestions for hat styles that complement different face shapes and features.",
        },
        {
          title: "Movement & Fit Testing",
          description:
            "Hats maintain proper fit and positioning during head movement and activity simulation.",
        },
      ],
    },
    headbands: {
      leftColumnFeatures: [
        {
          title: "Head Circumference Matching",
          description:
            "Accurate measurement and matching of headband size to individual head circumference for perfect fit.",
        },
        {
          title: "Hair Style Integration",
          description:
            "Realistic interaction with different hair styles including ponytails, buns, and loose hair.",
        },
        {
          title: "Elastic & Rigid Materials",
          description:
            "Simulation of both elastic and rigid headband materials with appropriate stretch and hold properties.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Activity-Specific Features",
          description:
            "Specialized features for sports, fashion, and functional headbands with appropriate styling.",
        },
        {
          title: "Comfort & Pressure Simulation",
          description:
            "Visual representation of how different headband designs affect comfort and pressure distribution.",
        },
        {
          title: "Style Versatility",
          description:
            "Multiple ways to wear and style headbands for different looks and occasions.",
        },
      ],
    },
    watches: {
      leftColumnFeatures: [
        {
          title: "Wrist Size Precision",
          description:
            "Accurate wrist measurement and watch sizing for perfect fit and proportional appearance.",
        },
        {
          title: "Watch Face Customization",
          description:
            "Interactive watch face options including analog, digital, and smartwatch displays.",
        },
        {
          title: "Band Material Simulation",
          description:
            "Realistic rendering of leather, metal, rubber, and fabric watch bands with authentic textures.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "Movement & Gesture Tracking",
          description:
            "Watches stay properly positioned during wrist movement and gesture recognition.",
        },
        {
          title: "Smartwatch Features",
          description:
            "Simulation of smartwatch functionality including notifications, health tracking, and app displays.",
        },
        {
          title: "Luxury & Sport Variants",
          description:
            "Specialized features for luxury timepieces and sports watches with appropriate styling and functionality.",
        },
      ],
    },
  },
  ar: {
    earrings: {
      leftColumnFeatures: [
        {
          title: "كشف شكل الأذن في الوقت الفعلي",
          description:
            "الذكاء الاصطناعي المتقدم يكتشف بدقة شكل الأذن وحجمها وموضعها لوضع الأقراط المثالي والمعاينة الواقعية.",
        },
        {
          title: "دوران وحركة 360 درجة",
          description:
            "الأقراط تتحرك وتدور بشكل طبيعي مع حركة الرأس، مما يخلق تجربة تجريب واقعية.",
        },
        {
          title: "أنماط أقراط متعددة",
          description:
            "دعم للدبابيس والحلقات والأقراط المعلقة وأنماط الثريا مع محاكاة فيزيائية دقيقة.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "تأثيرات الإضاءة والانعكاس",
          description:
            "انعكاسات معدنية واقعية وبريق الأحجار الكريمة التي تستجيب لظروف الإضاءة البيئية.",
        },
        {
          title: "مطابقة الحجم والتناسب",
          description:
            "يضبط تلقائياً حجم الأقراط بناءً على أبعاد الأذن للحصول على نتائج متناسبة وجذابة.",
        },
        {
          title: "حفظ ومشاركة المظاهر",
          description:
            "يمكن للمستخدمين حفظ مجموعات الأقراط المفضلة ومشاركتها على وسائل التواصل الاجتماعي فوراً.",
        },
      ],
    },
    rings: {
      leftColumnFeatures: [
        {
          title: "تتبع الإصبع الدقيق",
          description:
            "تقنية تتبع اليد المتقدمة تكتشف بدقة شكل الإصبع وحجمه ومواضع المفاصل لملاءمة الخاتم المثالية.",
        },
        {
          title: "نسيج معدني واقعي",
          description:
            "عرض عالي الجودة للذهب والفضة والبلاتين والمعادن الأخرى مع البريق والانعكاس الأصيل.",
        },
        {
          title: "بريق الأحجار الكريمة",
          description:
            "الماس والياقوت والأحجار الكريمة الأخرى تعرض انكسار الضوء الواقعي وتأثيرات البريق.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "حاسبة حجم الخاتم",
          description:
            "أداة قياس مدعومة بالذكاء الاصطناعي تقدم توصية بحجم الخاتم المثالي بناءً على قياسات الإصبع.",
        },
        {
          title: "دعم متعدد الأصابع",
          description:
            "جرب الخواتم على أي إصبع - السبابة أو الوسطى أو البنصر أو الخنصر مع التموضع الدقيق.",
        },
        {
          title: "مجموعة خواتم الخطوبة",
          description:
            "ميزات خاصة لخواتم الخطوبة تشمل محاكاة الطلب ومجموعات مطابقة للأزواج.",
        },
      ],
    },
    bracelets: {
      leftColumnFeatures: [
        {
          title: "تحليل شكل المعصم",
          description:
            "الذكاء الاصطناعي يحلل محيط المعصم وشكله وبنية العظام لملاءمة وتموضع السوار الدقيق.",
        },
        {
          title: "محاكاة المواد المرنة",
          description:
            "عرض واقعي لروابط السلسلة والجلد والنسيج والأشرطة المعدنية مع فيزياء الحركة الطبيعية.",
        },
        {
          title: "كشف القفل والإغلاق",
          description:
            "كشف ذكي لأنواع الأقفال المختلفة وآليات الإغلاق لتجربة ارتداء أصيلة.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "الطبقات والتراص",
          description:
            "جرب عدة أساور معاً مع تأثيرات التراص الواقعية والتفاعل الطبيعي للحركة.",
        },
        {
          title: "دعم التعويذات والقلائد",
          description:
            "تعويذات وقلائد تفاعلية تتحرك بشكل طبيعي مع حركة المعصم والتعرف على الإيماءات.",
        },
        {
          title: "أداة تعديل الحجم",
          description:
            "واجهة تغيير الحجم السهلة التي تحافظ على نسب السوار مع ملاءمة أحجام المعصم المختلفة.",
        },
      ],
    },
    bangles: {
      leftColumnFeatures: [
        {
          title: "فيزياء المواد الصلبة",
          description:
            "محاكاة دقيقة للمواد الصلبة للأساور مثل المعدن والخشب والسيراميك مع توزيع الوزن المناسب.",
        },
        {
          title: "محاكاة دخول المعصم",
          description:
            "رسوم متحركة واقعية تُظهر كيف تنزلق الأساور على المعصم مع المساحة والملاءمة المناسبة.",
        },
        {
          title: "عرض نسيج السطح",
          description:
            "عرض عالي التفاصيل للأنماط المحفورة والنسيج واللمسات النهائية على أسطح الأساور.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "تراص أساور متعددة",
          description: "جرب عدة أساور معاً مع تراص واقعي وتباعد وتفاعل حركة.",
        },
        {
          title: "مكتبة التصاميم الثقافية",
          description:
            "مجموعة واسعة من تصاميم الأساور التقليدية والحديثة من خلفيات ثقافية متنوعة.",
        },
        {
          title: "محاكاة الصوت",
          description:
            "أصوات طرق واقعية عندما تتحرك عدة أساور معاً لتجربة غامرة.",
        },
      ],
    },
    glasses: {
      leftColumnFeatures: [
        {
          title: "رسم خريطة هيكل الوجه",
          description:
            "كشف الوجه المتقدم يرسم جسر الأنف وعرض الصدغ ومحيطات الوجه لملاءمة النظارات المثالية.",
        },
        {
          title: "انعكاس وشفافية العدسة",
          description:
            "تأثيرات عدسة واقعية تشمل الانعكاسات وطلاءات مضادة للوهج ومحاكاة عدسة الوصفة الطبية.",
        },
        {
          title: "عرض مادة الإطار",
          description:
            "عرض أصيل للأسيتات والمعدن والتيتانيوم ومواد الإطار الأخرى مع النسيج المناسب.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "معاينة عدسة الوصفة الطبية",
          description:
            "محاكاة بصرية لكيفية تأثير عدسات الوصفة الطبية على الرؤية والمظهر لاتخاذ قرارات مدروسة.",
        },
        {
          title: "ذكاء اصطناعي لمطابقة الأنماط",
          description:
            "توصيات الذكاء الاصطناعي بناءً على شكل الوجه ولون البشرة وتفضيلات الأنماط الشخصية.",
        },
        {
          title: "تجربة افتراضية مع الحركة",
          description:
            "النظارات تبقى في موضعها المثالي أثناء حركة الرأس والحديث وتعبيرات الوجه.",
        },
      ],
    },
    "sun-glasses": {
      leftColumnFeatures: [
        {
          title: "تصور الحماية من الأشعة فوق البنفسجية",
          description:
            "تمثيل بصري لمستويات الحماية من الأشعة فوق البنفسجية وتأثيرات تلوين العدسة في ظروف إضاءة مختلفة.",
        },
        {
          title: "تأثيرات العدسة المستقطبة",
          description:
            "محاكاة واقعية لفوائد العدسة المستقطبة تشمل تقليل الوهج وتحسين التباين.",
        },
        {
          title: "تكيف الإضاءة الخارجية",
          description:
            "تلوين العدسة الديناميكي الذي يتكيف مع ظروف الإضاءة الخارجية والبيئات المختلفة.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "أوضاع الرياضة والنشاط",
          description:
            "ميزات متخصصة لنظارات الشمس الرياضية تشمل مقاومة الصدمات ومحاكاة الملاءمة الآمنة.",
        },
        {
          title: "مطابقة الموضة والأنماط",
          description:
            "توصيات الأنماط المدعومة بالذكاء الاصطناعي للمناسبات والملابس والجماليات الشخصية المختلفة.",
        },
        {
          title: "تأثيرات العدسة المرآة",
          description:
            "انعكاسات العدسة المرآة الواقعية وتنويعات الألوان لنظارات الشمس العصرية والوظيفية.",
        },
      ],
    },
    lenses: {
      leftColumnFeatures: [
        {
          title: "تحويل لون العين",
          description:
            "تغيير لون العين الطبيعي مع أنماط القزحية الواقعية وتفاعل البؤبؤ.",
        },
        {
          title: "فيزياء العدسات اللاصقة",
          description:
            "محاكاة دقيقة لكيفية جلوس العدسات اللاصقة على العين مع الانحناء والحركة المناسبة.",
        },
        {
          title: "مكتبة الأنماط والتصاميم",
          description:
            "مجموعة واسعة من تصاميم العدسات اللاصقة الملونة تشمل الخيارات الطبيعية والدرامية والخيالية.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "رسوم متحركة للرمش",
          description:
            "تأثيرات رمش واقعية تُظهر كيف تتحرك العدسات بشكل طبيعي مع حركة العين.",
        },
        {
          title: "استجابة الإضاءة",
          description:
            "العدسات تستجيب لظروف الإضاءة المختلفة تُظهر كيف تظهر الألوان في بيئات متنوعة.",
        },
        {
          title: "تكامل الوصفة الطبية",
          description:
            "يجمع التأثيرات التجميلية مع فوائد عدسة الوصفة الطبية لحلول الرؤية الشاملة.",
        },
      ],
    },
    "nail-polish": {
      leftColumnFeatures: [
        {
          title: "كشف شكل الأظافر",
          description:
            "كشف دقيق لشكل الأظافر وطولها وخط البشرة لتطبيق الطلاء الدقيق.",
        },
        {
          title: "نسيج طلاء الأظافر الواقعي",
          description:
            "عرض عالي الجودة لإنهاءات الطلاء المختلفة تشمل المطفي واللامع والمعدني واللمعان.",
        },
        {
          title: "دقة اللون",
          description:
            "تمثيل لون حقيقي للحياة يأخذ في الاعتبار لون البشرة واللون الطبيعي للأظافر.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "أدوات فن الأظافر",
          description:
            "أدوات فن الأظافر الافتراضية لإنشاء تصاميم معقدة وأنماط وعناصر زخرفية.",
        },
        {
          title: "تأثيرات الإنهاء",
          description:
            "محاكاة إنهاءات الطلاء المختلفة تشمل الجل ومسحوق الغمس وتأثيرات الورنيش التقليدية.",
        },
        {
          title: "تكامل حركة اليد",
          description:
            "الطلاء يبقى مطبقاً بشكل مثالي أثناء حركات اليد الطبيعية والإيماءات.",
        },
      ],
    },
    "press-on-nails": {
      leftColumnFeatures: [
        {
          title: "مطابقة سرير الأظافر",
          description:
            "الذكاء الاصطناعي يطابق حجم وشكل أظافر الضغط مع أسرة الأظافر الفردية للملاءمة والمظهر المثالي.",
        },
        {
          title: "نمذجة الأظافر ثلاثية الأبعاد",
          description:
            "نمذجة ثلاثية الأبعاد واقعية لأظافر الضغط مع السماكة والانحناء وتفاصيل الحافة المناسبة.",
        },
        {
          title: "خيارات الطول والأنماط",
          description:
            "مجموعة واسعة من الأطوال من القصير إلى الطويل جداً مع أشكال وأنماط مختلفة.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "محاكاة التطبيق",
          description:
            "دليل بصري خطوة بخطوة يُظهر كيف يتم تطبيق وتموضع أظافر الضغط بشكل صحيح.",
        },
        {
          title: "تخصيص التصميم",
          description:
            "خيارات فن الأظافر والتصميم المخصصة خصيصاً لتطبيقات أظافر الضغط.",
        },
        {
          title: "معاينة المتانة",
          description:
            "تمثيل بصري لكيفية ظهور وأداء أظافر الضغط مع مرور الوقت مع محاكاة التآكل.",
        },
      ],
    },
    "hair-dye": {
      leftColumnFeatures: [
        {
          title: "تحليل لون الشعر",
          description:
            "الذكاء الاصطناعي يحلل لون الشعر الحالي والنسيج والحالة للتنبؤ بنتائج الصبغة الواقعية.",
        },
        {
          title: "تقنية مزج الألوان",
          description:
            "خوارزميات مزج الألوان المتقدمة التي تُظهر كيف تختلط الألوان الجديدة مع لون الشعر الموجود.",
        },
        {
          title: "محاكاة نسيج الشعر",
          description:
            "عرض واقعي لكيفية تأثير نسيج الشعر المختلف على مظهر اللون والتغطية.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "تغيير اللون التدريجي",
          description:
            "يُظهر تقدم تغيير اللون مع مرور الوقت تشمل تأثيرات التلاشي ونمو الجذور.",
        },
        {
          title: "تأثيرات التمييز والتعتيم",
          description:
            "محاكاة تقنيات التمييز والتعتيم المهنية مع تنويع اللون الطبيعي.",
        },
        {
          title: "اعتبار صحة الشعر",
          description:
            "تمثيل بصري لكيفية تأثير صيغ الصبغة المختلفة على صحة الشعر ومظهره.",
        },
      ],
    },
    hats: {
      leftColumnFeatures: [
        {
          title: "تحليل شكل الرأس",
          description:
            "كشف دقيق لشكل الرأس وحجمه لملاءمة القبعة المثالية والمظهر المتناسب.",
        },
        {
          title: "تكامل الشعر",
          description:
            "تفاعل واقعي بين القبعات وأنماط الشعر المختلفة والأطوال والنسيج.",
        },
        {
          title: "فيزياء المواد",
          description:
            "عرض أصيل للنسيج والجلد والقش ومواد القبعة الأخرى مع التدلي والهيكل المناسب.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "مطابقة الأنماط الموسمية",
          description:
            "توصيات الذكاء الاصطناعي لأنماط القبعات المناسبة بناءً على الموسم والمناسبة وظروف الطقس.",
        },
        {
          title: "تحسين شكل الوجه",
          description:
            "اقتراحات ذكية لأنماط القبعات التي تكمل أشكال الوجه والميزات المختلفة.",
        },
        {
          title: "اختبار الحركة والملاءمة",
          description:
            "القبعات تحافظ على الملاءمة والتموضع المناسب أثناء حركة الرأس ومحاكاة النشاط.",
        },
      ],
    },
    headbands: {
      leftColumnFeatures: [
        {
          title: "مطابقة محيط الرأس",
          description:
            "قياس دقيق ومطابقة حجم عصابة الرأس مع محيط الرأس الفردي للملاءمة المثالية.",
        },
        {
          title: "تكامل أنماط الشعر",
          description:
            "تفاعل واقعي مع أنماط الشعر المختلفة تشمل ذيل الحصان والكعك والشعر المفكوك.",
        },
        {
          title: "المواد المرنة والصلبة",
          description:
            "محاكاة مواد عصابة الرأس المرنة والصلبة مع خصائص التمدد والثبات المناسبة.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "ميزات خاصة بالنشاط",
          description:
            "ميزات متخصصة لعصابات الرأس الرياضية والموضة والوظيفية مع التصميم المناسب.",
        },
        {
          title: "محاكاة الراحة والضغط",
          description:
            "تمثيل بصري لكيفية تأثير تصاميم عصابة الرأس المختلفة على الراحة وتوزيع الضغط.",
        },
        {
          title: "تنوع الأنماط",
          description:
            "طرق متعددة لارتداء وتصميم عصابات الرأس لمظاهر ومناسبات مختلفة.",
        },
      ],
    },
    watches: {
      leftColumnFeatures: [
        {
          title: "دقة حجم المعصم",
          description:
            "قياس دقيق للمعصم وحجم الساعة للملاءمة المثالية والمظهر المتناسب.",
        },
        {
          title: "تخصيص وجه الساعة",
          description:
            "خيارات وجه الساعة التفاعلية تشمل العرض التناظري والرقمي والساعة الذكية.",
        },
        {
          title: "محاكاة مادة السوار",
          description:
            "عرض واقعي لسوارات الجلد والمعدن والمطاط والنسيج مع النسيج الأصيل.",
        },
      ],
      rightColumnFeatures: [
        {
          title: "تتبع الحركة والإيماءات",
          description:
            "الساعات تبقى في موضعها المناسب أثناء حركة المعصم والتعرف على الإيماءات.",
        },
        {
          title: "ميزات الساعة الذكية",
          description:
            "محاكاة وظائف الساعة الذكية تشمل الإشعارات وتتبع الصحة وعروض التطبيقات.",
        },
        {
          title: "متغيرات الفخامة والرياضة",
          description:
            "ميزات متخصصة للساعات الفاخرة والرياضية مع التصميم والوظائف المناسبة.",
        },
      ],
    },
  },
  tiaras: {
    leftColumnFeatures: [
      {
        title: "Crown Positioning Technology",
        description: "Advanced AI precisely detects head shape and hairline for perfect tiara placement and royal appearance.",
      },
      {
        title: "360° Royal Rotation",
        description: "Tiaras naturally move and rotate with head movement, creating an authentic royal try-on experience.",
      },
      {
        title: "Multiple Tiara Styles",
        description: "Support for wedding, party, formal, and custom tiaras with accurate physics simulation and elegance.",
      },
    ],
    rightColumnFeatures: [
      {
        title: "Gemstone Brilliance & Sparkle",
        description: "Realistic crystal, diamond, and gemstone reflections that respond to lighting for authentic royal shine.",
      },
      {
        title: "Size & Proportion Matching",
        description: "Automatically adjusts tiara size based on head dimensions for proportional and flattering royal results.",
      },
      {
        title: "Save & Share Royal Looks",
        description: "Users can save their favorite tiara combinations and share their royal transformation on social media instantly.",
      },
    ],
  },
};
