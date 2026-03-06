export interface TechOverviewData {
  techName: string;
  whatIsText: string;
  whyMattersText: string;
  imageUrl: string;
}

export const techOverviewData: Record<string, Record<string, TechOverviewData>> = {
  en: {
    earrings: {
      techName: "Earrings",
      whatIsText:
        "An intelligent solution that allows users to virtually try on 3D earrings directly on their ears, with accurate simulation of size, angle, and fit using live camera, uploaded photo, or video. The technology precisely detects ear shape and position for realistic placement.",
      whyMattersText:
        "Earrings are highly visual and personal accessories that are hard to imagine online. This technology removes hesitation by helping users find the right style, size, and fit with confidence, reducing returns and increasing customer satisfaction.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/earrings-demo?width=600&height=400",
    },
    rings: {
      techName: "Rings",
      whatIsText:
        "An advanced virtual try-on solution that enables users to virtually try on 3D rings directly on their fingers, with precise finger tracking and realistic metal textures. The technology accurately simulates ring size, fit, and appearance using live camera or uploaded photos.",
      whyMattersText:
        "Ring sizing and fit are crucial for jewelry purchases. This technology eliminates guesswork by providing accurate virtual fitting, helping customers make confident decisions and reducing the need for returns or resizing.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/rings-demo?width=600&height=400",
    },
    glasses: {
      techName: "Glasses",
      whatIsText:
        "A sophisticated virtual try-on technology that allows users to virtually try on 3D glasses frames directly on their face, with accurate facial mapping and realistic lens effects. The system detects facial features, nose bridge, and temple width for perfect fit simulation.",
      whyMattersText:
        "Glasses are essential accessories that need to complement facial features and personal style. This technology helps users find frames that suit their face shape and style preferences, making online eyewear shopping more accessible and confident.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/glasses-demo?width=600&height=400",
    },
    watches: {
      techName: "Watches",
      whatIsText:
        "An intelligent virtual try-on solution that enables users to virtually try on 3D watches directly on their wrist, with accurate wrist measurement and realistic material rendering. The technology simulates different watch sizes, styles, and materials for authentic preview.",
      whyMattersText:
        "Watches are statement pieces that need to match personal style and wrist size. This technology helps users visualize how different watch styles look on their wrist, ensuring they choose the perfect timepiece that complements their lifestyle.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/watches-demo?width=600&height=400",
    },
    bracelets: {
      techName: "Bracelets",
      whatIsText:
        "A comprehensive virtual try-on technology that allows users to virtually try on 3D bracelets directly on their wrist, with accurate wrist circumference analysis and realistic material simulation. The system supports various bracelet types including chains, leather, and fabric bands.",
      whyMattersText:
        "Bracelet fit and style are essential for comfort and aesthetics. This technology helps users find bracelets that fit perfectly and match their personal style, reducing the uncertainty of online jewelry shopping.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/bracelets-demo?width=600&height=400",
    },
    bangles: {
      techName: "Bangles",
      whatIsText:
        "An advanced virtual try-on solution that enables users to virtually try on 3D bangles directly on their wrist, with precise wrist entry simulation and realistic rigid material physics. The technology accurately represents how bangles slide onto the wrist with proper clearance.",
      whyMattersText:
        "Bangles require precise sizing and entry simulation for proper fit. This technology helps users understand how bangles will fit and move on their wrist, ensuring they choose the right size and style for their comfort and style preferences.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/bangles-demo?width=600&height=400",
    },
    lenses: {
      techName: "Lenses",
      whatIsText:
        "A sophisticated virtual try-on technology that allows users to virtually try on 3D contact lenses directly on their eyes, with realistic eye color transformation and natural iris patterns. The system simulates how different lens colors and patterns appear on the user's eyes.",
      whyMattersText:
        "Contact lens color and pattern selection is highly personal and visual. This technology helps users preview how different lens colors will look on their eyes, making it easier to choose the perfect style for their desired look.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/lenses-demo?width=600&height=400",
    },
    "nail-polish": {
      techName: "Nail Polish",
      whatIsText:
        "An intelligent virtual try-on solution that enables users to virtually try on 3D nail polish directly on their nails, with accurate nail shape detection and realistic polish textures. The technology simulates different colors, finishes, and nail art designs.",
      whyMattersText:
        "Nail polish color and finish selection can be challenging without seeing the actual result. This technology helps users preview how different nail polish colors and finishes will look on their nails, ensuring they choose the perfect shade and style.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/nail-polish-demo?width=600&height=400",
    },
    "press-on-nails": {
      techName: "Press-On Nails",
      whatIsText:
        "A comprehensive virtual try-on technology that allows users to virtually try on 3D press-on nails directly on their nail beds, with accurate size matching and realistic 3D modeling. The system simulates different lengths, shapes, and designs for perfect fit preview.",
      whyMattersText:
        "Press-on nail sizing and style selection requires precise matching to nail beds. This technology helps users find press-on nails that fit perfectly and match their desired style, reducing the guesswork in online nail shopping.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/press-on-nails-demo?width=600&height=400",
    },
    "hair-dye": {
      techName: "Hair Dye",
      whatIsText:
        "An advanced virtual try-on solution that enables users to virtually try on 3D hair dye colors directly on their hair, with accurate hair color analysis and realistic color blending. The technology simulates how different hair colors will look with current hair condition and texture.",
      whyMattersText:
        "Hair color selection is a major decision that affects personal appearance. This technology helps users preview how different hair colors will look on them, reducing the risk of choosing colors that don't suit their skin tone or style preferences.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/hair-dye-demo?width=600&height=400",
    },
    hats: {
      techName: "Hats",
      whatIsText:
        "An intelligent virtual try-on technology that allows users to virtually try on 3D hats directly on their head, with accurate head shape analysis and realistic material physics. The system simulates different hat styles, sizes, and materials for authentic preview.",
      whyMattersText:
        "Hats are highly visual accessories that need to complement head shape and personal style. This technology helps users find hats that suit their face shape and style preferences, making online hat shopping more confident and successful.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/hats-demo?width=600&height=400",
    },
    headbands: {
      techName: "Headbands",
      whatIsText:
        "A sophisticated virtual try-on solution that enables users to virtually try on 3D headbands directly on their head, with accurate head circumference matching and realistic material simulation. The technology supports both elastic and rigid headband materials.",
      whyMattersText:
        "Headband fit and comfort are essential for daily wear. This technology helps users find headbands that fit comfortably and match their style preferences, ensuring they choose accessories that enhance their look and comfort.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/headbands-demo?width=600&height=400",
    },
    "sun-glasses": {
      techName: "Sun Glasses",
      whatIsText:
        "An advanced virtual try-on technology that allows users to virtually try on 3D sunglasses directly on their face, with UV protection visualization and realistic lens effects. The system simulates polarized lens benefits and outdoor lighting adaptation.",
      whyMattersText:
        "Sunglasses are essential for eye protection and style. This technology helps users find sunglasses that provide proper UV protection while complementing their face shape and style, ensuring both functionality and fashion.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/sun-glasses-demo?width=600&height=400",
    },
  },
  ar: {
    earrings: {
      techName: "الأقراط",
      whatIsText:
        "حل ذكي يسمح للمستخدمين بتجربة الأقراط ثلاثية الأبعاد افتراضياً مباشرة على آذانهم، مع محاكاة دقيقة للحجم والزاوية والملاءمة باستخدام الكاميرا المباشرة أو الصورة المرفوعة أو الفيديو. التقنية تكتشف بدقة شكل الأذن وموضعها للوضع الواقعي.",
      whyMattersText:
        "الأقراط هي إكسسوارات بصرية وشخصية للغاية يصعب تخيلها عبر الإنترنت. هذه التقنية تزيل التردد من خلال مساعدة المستخدمين في العثور على الأنماط والحجم والملاءمة المناسبة بثقة، مما يقلل المرتجعات ويزيد رضا العملاء.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/earrings-demo?width=600&height=400",
    },
    rings: {
      techName: "الخواتم",
      whatIsText:
        "حل تجربة افتراضية متقدم يمكّن المستخدمين من تجربة الخواتم ثلاثية الأبعاد افتراضياً مباشرة على أصابعهم، مع تتبع دقيق للأصابع ونسيج معدني واقعي. التقنية تحاكي بدقة حجم الخاتم وملاءمته ومظهره باستخدام الكاميرا المباشرة أو الصور المرفوعة.",
      whyMattersText:
        "حجم الخاتم وملاءمته أمران حاسمان لمشتريات المجوهرات. هذه التقنية تلغي التخمين من خلال توفير ملاءمة افتراضية دقيقة، مما يساعد العملاء على اتخاذ قرارات واثقة ويقلل الحاجة للمرتجعات أو تغيير الحجم.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/rings-demo?width=600&height=400",
    },
    glasses: {
      techName: "النظارات",
      whatIsText:
        "تقنية تجربة افتراضية متطورة تسمح للمستخدمين بتجربة إطارات النظارات ثلاثية الأبعاد افتراضياً مباشرة على وجوههم، مع رسم خريطة دقيق للوجه وتأثيرات عدسة واقعية. النظام يكتشف ميزات الوجه وجسر الأنف وعرض الصدغ لمحاكاة الملاءمة المثالية.",
      whyMattersText:
        "النظارات هي إكسسوارات أساسية تحتاج إلى تكملة ميزات الوجه والأنماط الشخصية. هذه التقنية تساعد المستخدمين في العثور على الإطارات التي تناسب شكل وجههم وتفضيلات أنماطهم، مما يجعل التسوق عبر الإنترنت للنظارات أكثر سهولة وثقة.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/glasses-demo?width=600&height=400",
    },
    watches: {
      techName: "الساعات",
      whatIsText:
        "حل تجربة افتراضية ذكي يمكّن المستخدمين من تجربة الساعات ثلاثية الأبعاد افتراضياً مباشرة على معصمهم، مع قياس دقيق للمعصم وعرض واقعي للمواد. التقنية تحاكي أحجام وأنماط ومواد الساعات المختلفة للمعاينة الأصيلة.",
      whyMattersText:
        "الساعات هي قطع تصريحية تحتاج إلى مطابقة الأنماط الشخصية وحجم المعصم. هذه التقنية تساعد المستخدمين على تصور كيف تبدو أنماط الساعات المختلفة على معصمهم، مما يضمن اختيارهم للقطعة المثالية التي تكمل نمط حياتهم.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/watches-demo?width=600&height=400",
    },
    bracelets: {
      techName: "الأساور",
      whatIsText:
        "تقنية تجربة افتراضية شاملة تسمح للمستخدمين بتجربة الأساور ثلاثية الأبعاد افتراضياً مباشرة على معصمهم، مع تحليل دقيق لمحيط المعصم ومحاكاة واقعية للمواد. النظام يدعم أنواع أساور مختلفة تشمل السلاسل والأشرطة الجلدية والنسيجية.",
      whyMattersText:
        "ملاءمة ونمط السوار أمران أساسيان للراحة والجماليات. هذه التقنية تساعد المستخدمين في العثور على أساور تناسب بشكل مثالي وتطابق أنماطهم الشخصية، مما يقلل عدم اليقين في التسوق عبر الإنترنت للمجوهرات.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/bracelets-demo?width=600&height=400",
    },
    bangles: {
      techName: "الأساور الصلبة",
      whatIsText:
        "حل تجربة افتراضية متقدم يمكّن المستخدمين من تجربة الأساور الصلبة ثلاثية الأبعاد افتراضياً مباشرة على معصمهم، مع محاكاة دقيقة لدخول المعصم وفيزياء المواد الصلبة الواقعية. التقنية تمثل بدقة كيف تنزلق الأساور على المعصم مع المساحة المناسبة.",
      whyMattersText:
        "الأساور الصلبة تتطلب قياس دقيق ومحاكاة دخول للملاءمة المناسبة. هذه التقنية تساعد المستخدمين على فهم كيف ستناسب الأساور وتتحرك على معصمهم، مما يضمن اختيارهم للحجم والنمط المناسب لراحتهم وتفضيلات أنماطهم.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/bangles-demo?width=600&height=400",
    },
    lenses: {
      techName: "العدسات اللاصقة",
      whatIsText:
        "تقنية تجربة افتراضية متطورة تسمح للمستخدمين بتجربة العدسات اللاصقة ثلاثية الأبعاد افتراضياً مباشرة على أعينهم، مع تحويل لون العين الواقعي وأنماط القزحية الطبيعية. النظام يحاكي كيف تظهر ألوان وأنماط العدسات المختلفة على أعين المستخدم.",
      whyMattersText:
        "اختيار لون ونمط العدسات اللاصقة أمر شخصي وبصري للغاية. هذه التقنية تساعد المستخدمين على معاينة كيف ستبدو ألوان العدسات المختلفة على أعينهم، مما يسهل اختيار النمط المثالي للمظهر المرغوب.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/lenses-demo?width=600&height=400",
    },
    "nail-polish": {
      techName: "طلاء الأظافر",
      whatIsText:
        "حل تجربة افتراضية ذكي يمكّن المستخدمين من تجربة طلاء الأظافر ثلاثي الأبعاد افتراضياً مباشرة على أظافرهم، مع كشف دقيق لشكل الأظافر ونسيج الطلاء الواقعي. التقنية تحاكي ألوان وإنهاءات وتصاميم فن الأظافر المختلفة.",
      whyMattersText:
        "اختيار لون وإنهاء طلاء الأظافر يمكن أن يكون تحدياً دون رؤية النتيجة الفعلية. هذه التقنية تساعد المستخدمين على معاينة كيف ستبدو ألوان وإنهاءات طلاء الأظافر المختلفة على أظافرهم، مما يضمن اختيارهم للظل والنمط المثالي.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/nail-polish-demo?width=600&height=400",
    },
    "press-on-nails": {
      techName: "أظافر الضغط",
      whatIsText:
        "تقنية تجربة افتراضية شاملة تسمح للمستخدمين بتجربة أظافر الضغط ثلاثية الأبعاد افتراضياً مباشرة على أسرة أظافرهم، مع مطابقة دقيقة للحجم والنمذجة ثلاثية الأبعاد الواقعية. النظام يحاكي أطوال وأشكال وتصاميم مختلفة لمعاينة الملاءمة المثالية.",
      whyMattersText:
        "اختيار حجم ونمط أظافر الضغط يتطلب مطابقة دقيقة لأسرة الأظافر. هذه التقنية تساعد المستخدمين في العثور على أظافر الضغط التي تناسب بشكل مثالي وتطابق النمط المرغوب، مما يقلل التخمين في التسوق عبر الإنترنت للأظافر.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/press-on-nails-demo?width=600&height=400",
    },
    "hair-dye": {
      techName: "صبغة الشعر",
      whatIsText:
        "حل تجربة افتراضية متقدم يمكّن المستخدمين من تجربة ألوان صبغة الشعر ثلاثية الأبعاد افتراضياً مباشرة على شعرهم، مع تحليل دقيق للون الشعر ومزج الألوان الواقعي. التقنية تحاكي كيف ستبدو ألوان الشعر المختلفة مع حالة الشعر الحالية والنسيج.",
      whyMattersText:
        "اختيار لون الشعر قرار مهم يؤثر على المظهر الشخصي. هذه التقنية تساعد المستخدمين على معاينة كيف ستبدو ألوان الشعر المختلفة عليهم، مما يقلل مخاطر اختيار ألوان لا تناسب لون بشرتهم أو تفضيلات أنماطهم.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/hair-dye-demo?width=600&height=400",
    },
    hats: {
      techName: "القبعات",
      whatIsText:
        "تقنية تجربة افتراضية ذكية تسمح للمستخدمين بتجربة القبعات ثلاثية الأبعاد افتراضياً مباشرة على رؤوسهم، مع تحليل دقيق لشكل الرأس وفيزياء المواد الواقعية. النظام يحاكي أنماط وأحجام ومواد القبعات المختلفة للمعاينة الأصيلة.",
      whyMattersText:
        "القبعات هي إكسسوارات بصرية للغاية تحتاج إلى تكملة شكل الرأس والأنماط الشخصية. هذه التقنية تساعد المستخدمين في العثور على قبعات تناسب شكل وجههم وتفضيلات أنماطهم، مما يجعل التسوق عبر الإنترنت للقبعات أكثر ثقة ونجاحاً.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/hats-demo?width=600&height=400",
    },
    headbands: {
      techName: "عصابات الرأس",
      whatIsText:
        "حل تجربة افتراضية متطور يمكّن المستخدمين من تجربة عصابات الرأس ثلاثية الأبعاد افتراضياً مباشرة على رؤوسهم، مع مطابقة دقيقة لمحيط الرأس ومحاكاة واقعية للمواد. التقنية تدعم مواد عصابات الرأس المرنة والصلبة.",
      whyMattersText:
        "ملاءمة وراحة عصابة الرأس أمران أساسيان للارتداء اليومي. هذه التقنية تساعد المستخدمين في العثور على عصابات رأس تناسب بشكل مريح وتطابق تفضيلات أنماطهم، مما يضمن اختيارهم لإكسسوارات تعزز مظهرهم وراحتهم.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/headbands-demo?width=600&height=400",
    },
    "sun-glasses": {
      techName: "النظارات الشمسية",
      whatIsText:
        "تقنية تجربة افتراضية متقدمة تسمح للمستخدمين بتجربة النظارات الشمسية ثلاثية الأبعاد افتراضياً مباشرة على وجوههم، مع تصور الحماية من الأشعة فوق البنفسجية وتأثيرات العدسة الواقعية. النظام يحاكي فوائد العدسة المستقطبة وتكيف الإضاءة الخارجية.",
      whyMattersText:
        "النظارات الشمسية ضرورية لحماية العين والأنماط. هذه التقنية تساعد المستخدمين في العثور على نظارات شمسية توفر حماية مناسبة من الأشعة فوق البنفسجية مع تكملة شكل وجههم وأنماطهم، مما يضمن الوظائف والموضة.",
      imageUrl:
        "https://api.builder.io/api/v1/image/assets/TEMP/sun-glasses-demo?width=600&height=400",
    },
  },
};

