const IMG = {
  p1: "./src/assets/images/p1_periapical_anatomy_1796037669257.jpg",
  p2: "./src/assets/images/p2_granuloma_histopath_1796037670819.jpg",
  p3: "./src/assets/images/p3_abscess_sinus_1796037670524.jpg",
  p4: "./src/assets/images/p4_cellulitis_spaces_1796037671354.jpg",
  p5: "./src/assets/images/p5_radicular_cyst_1796037672458.jpg",
  xray: "./src/assets/images/p6_radiograph_apical_1796037672034.jpg",
  xrayAap: "./src/assets/images/xray_aap_pdl_1796043433172.jpg",
  xrayGranuloma: "./src/assets/images/xray_granuloma_1796043433557.jpg",
  xrayAbscess: "./src/assets/images/xray_abscess_illdef_1796043434891.jpg"
};

const PIECE = {
  crown: "./src/assets/images/pieces/piece_molar_crown.png",
  pulp: "./src/assets/images/pieces/piece_pulp_chamber.png",
  exudate: "./src/assets/images/pieces/piece_apical_exudate.png",
  granMass: "./src/assets/images/pieces/piece_granuloma_mass.png",
  granCore: "./src/assets/images/pieces/piece_granuloma_core.png",
  abscessTooth: "./src/assets/images/pieces/piece_abscess_tooth.png",
  pus: "./src/assets/images/pieces/piece_pus_pocket.png",
  parulis: "./src/assets/images/pieces/piece_parulis_nodule.png",
  maxThreat: "./src/assets/images/pieces/piece_maxillary_threat.png",
  submand: "./src/assets/images/pieces/piece_submandibular_spread.png",
  airway: "./src/assets/images/pieces/piece_airway_zone.png",
  cystCavity: "./src/assets/images/pieces/piece_cyst_cavity.png",
  bulge: "./src/assets/images/pieces/piece_bluish_bulge.png",
  xrayCyst: "./src/assets/images/pieces/piece_xray_cyst_rim.png",
  xrayNormal: "./src/assets/images/pieces/piece_xray_normal_pdl.png"
};

const RECT = {
  crown: { x: 0.3452, y: 0.0130, w: 0.3089, h: 0.4167 },
  pulp: { x: 0.4251, y: 0.2604, w: 0.1562, h: 0.3125 },
  exudate: { x: 0.5196, y: 0.7487, w: 0.1308, h: 0.2018 },
  granMass: { x: 0.3452, y: 0.3516, w: 0.2943, h: 0.4492 },
  granCore: { x: 0.3888, y: 0.4232, w: 0.1999, h: 0.3190 },
  abscessTooth: { x: 0.2762, y: 0.0195, w: 0.2180, h: 0.6706 },
  pus: { x: 0.4469, y: 0.5013, w: 0.2580, h: 0.3646 },
  parulis: { x: 0.5414, y: 0.1628, w: 0.2362, h: 0.2930 },
  maxThreat: { x: 0.4724, y: 0.1953, w: 0.1890, h: 0.2865 },
  submand: { x: 0.4688, y: 0.5794, w: 0.2108, h: 0.2148 },
  airway: { x: 0.5378, y: 0.7031, w: 0.1744, h: 0.2799 },
  cystCavity: { x: 0.5196, y: 0.3841, w: 0.2398, h: 0.3776 },
  bulge: { x: 0.5414, y: 0.1888, w: 0.2435, h: 0.2930 },
  xrayCyst: { x: 0.4106, y: 0.5208, w: 0.1744, h: 0.2799 },
  xrayNormal: { x: 0.2362, y: 0.3776, w: 0.1526, h: 0.3841 }
};

export const TOPIC_STUDIOS = {
  "p1-t1": {
    topicId: "p1-t1",
    simId: "p1-progression-sim",
    imageUrl: IMG.p1,
    extraImages: { pulp: PIECE.pulp, exudate: PIECE.exudate },
    supportsXray: false,
    imageAlt: "Anatomical cross-section of molar pulp and inflamed periapical periodontal ligament",
    hudTitleAr: "تسلسل أمراض ما حول الذروة الأربع",
    hudBadgeEn: "4-Stage Periapical Progression · Apical PDL to Cyst",
    interactiveParam: {
      labelAr: "مقياس تدرج المرحلة المرضية حول الذروة:",
      minLabel: "1. التهاب حاد AAP",
      maxLabel: "4. كيس جذري Cyst",
      defaultVal: 25,
      formatReadout: (v) => {
        if (v < 28) return { text: "المرحلة 1: التهاب ذروي حاد (AAP)", tone: "info" };
        if (v < 58) return { text: "المرحلة 2: ورم حبيبي ذروي (75%)", tone: "ok" };
        if (v < 82) return { text: "المرحلة 3: خراج ذروي حاد (قيح)", tone: "warn" };
        return { text: "المرحلة 4: كيس جذري (Malassez)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.5, y: 0.34 },
      p1: { x: 0.59, y: 0.86 },
      handleLabel: "اسحب التدرج ⇅"
    },
    targets: [
      { id: "t1", labelAr: "حجرة اللب والعصب", titleEn: "Pulp Chamber & Necrosis", descIq: "أغلب الآفات الذروية تبدأ عندما يموت اللب أو ينفذ التهيج البكتيري من التاج نحو الذروة.", syncKeywords: ["pulp", "sequelae"], posPct: { x: 50, y: 38 }, color: "#FBBF24" },
      { id: "t2", labelAr: "الرباط اللثوي الذروي", titleEn: "Acute Apical Periodontitis", descIq: "أول محطة عند خروج الالتهاب عبر الفتحة الذروية هي تجمع السوائل والعدلات داخل حيز الـ PDL المحصور.", syncKeywords: ["Acute apical periodontitis"], posPct: { x: 59, y: 84 }, color: "#FB7185" },
      { id: "t3", labelAr: "الحاجز العظمي الأسفنجي", titleEn: "Periapical Bone Response", descIq: "إذا طالت المعركة يتآكل العظم الذروي وتتشكل كتلة نسيج حبيبي أو خراج أو كيس جذري.", syncKeywords: ["granuloma", "radicular cyst"], posPct: { x: 47, y: 66 }, color: "#2DD4BF" },
      { id: "t4", labelAr: "الجذر السليم للمقارنة", titleEn: "Healthy Apical PDL Control", descIq: "لاحظ الجذر الأيسر رباطه رفيع وهادئ مقارنة بالجذر الأيمن المحتقن والمحمر عند الذروة.", syncKeywords: ["periodontitis", "pathology"], posPct: { x: 37, y: 86 }, color: "#38BDF8" }
    ],
    scenarios: [
      {
        id: "sc-flow",
        labelAr: "1. هبوط التهيج من اللب للذروة",
        badgeEn: "Pulp-to-Apex Pathway",
        duration: 8,
        focus: { cx: 0.5, cy: 0.55, scale: 1.05 },
        highlightTargetId: "t2",
        defaultParam: 25,
        seeIq: "تشوف قناة الجذر توصل التهيج من حجرة اللب بالوسط لحد قمة الجذر اليمنى المحمرة بالأسفل مع نبض وعائي واضح بالـ PDL.",
        whyIq: "كل أمراض ما حول الذروة تتحرك من فوق لجوه عبر القناة الجذرية لأن الفتحة الذروية هي المنفذ الأساسي لخروج السموم.",
        tipIq: "المحطات الأربع بالترتيب: Acute apical periodontitis ثم Granuloma (الأشيع 75%) أو Abscess ثم Radicular cyst.",
        tipEn: "Four primary lesions: Acute apical periodontitis · Periapical granuloma · Periapical abscess · Radicular cyst.",
        drawCue: "flow"
      },
      {
        id: "sc-stages",
        labelAr: "2. تحول الآفة المزمنة حول الذروة",
        badgeEn: "Chronic Evolution · Malassez Activation",
        duration: 8,
        focus: { cx: 0.56, cy: 0.74, scale: 1.32 },
        highlightTargetId: "t3",
        defaultParam: 88,
        seeIq: "تشوف قمة الجذر اليمنى شلون تبدأ بالتهاب الـ PDL وتتحول مع استمرار التهيج إلى تآكل عظمي وتكاثر ورم حبيبي أو كيس جذري.",
        whyIq: "الالتهاب إذا استمر شهوراً يذوب العظم وتتحفز بقايا Malassez لتصنع كيساً مملوءاً بسائل يضغط على العظم المحيط.",
        tipIq: "أغلب الآفات تتطور إلى ورم حبيبي بنسبة 75% وأكثر من ثلث الآفات المزمنة تتحول لأكياس جذرية.",
        tipEn: "Most become granulomas (75%) and stimulation of rests of Malassez leads to radicular cysts.",
        drawCue: "stages"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      const pulse = 0.5 + 0.5 * Math.sin(t * Math.PI * 2);
      h2.drawPngPiece(ctx, "pulp", RECT.pulp, { alpha: 0.35 + 0.45 * (1 - p), filter: `saturate(${1 + p * 0.6})` });
      h2.drawPngPiece(ctx, "exudate", RECT.exudate, { alpha: 0.45 + 0.55 * pulse, filter: `brightness(${1 + p * 0.14}) saturate(${1 + p * 0.35})` });
      const pt1 = toPx(0.5, 0.39);
      const pt2 = toPx(0.555, 0.58);
      const pt3 = toPx(0.59, 0.84);
      h2.drawFlowTrack(ctx, [pt1, pt2, pt3], t, p > 0.6 ? "#FB7185" : "#FBBF24", { width: 2.5, pulseCount: 2, showTip: true });
      h2.drawShockRings(ctx, pt3.x, pt3.y, t, 20 + p * 18, p > 0.6 ? "#FB7185" : "#2DD4BF");
      if (p > 0.45) {
        h2.drawOrbitPath(ctx, pt3.x, pt3.y, 26 + p * 18, 22 + p * 14, t, { color: p > 0.78 ? "#FBBF24" : "#2DD4BF" });
      }
    }
  },

  "p1-t2": {
    topicId: "p1-t2",
    simId: "p1-confined-pdl-sim",
    imageUrl: IMG.p1,
    extraImages: { crown: PIECE.crown, pulp: PIECE.pulp, exudate: PIECE.exudate },
    supportsXray: false,
    imageAlt: "Cross section comparing pulp chamber surrounded by rigid dentin versus PDL space with proprioceptors",
    hudTitleAr: "الرباط اللثوي المحصور مقابل التهاب اللب",
    hudBadgeEn: "PDL Proprioceptors · Dentin Walls · Collateral Supply",
    interactiveParam: {
      labelAr: "تركيز الالتهاب (اللب مقابل الرباط اللثوي):",
      minLabel: "التهاب لب Pulpitis",
      maxLabel: "التهاب ذروة PDL",
      defaultVal: 72,
      formatReadout: (v) => v < 50
        ? { text: "التهاب اللب: تحديد سيء للألم ولا يلتئم", tone: "warn" }
        : { text: "التهاب PDL: تحديد دقيق للسن وممكن الشفاء", tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.5, y: 0.36 },
      p1: { x: 0.59, y: 0.84 },
      handleLabel: "اسحب موقع الالتهاب ⇅"
    },
    targets: [
      { id: "t1", labelAr: "جدران العاج الصلبة", titleEn: "Unrestricted Dentin Walls", descIq: "اللب محبوس بين جدران عاج قاسية لا تتمدد وبلا تروية جانبية ولذلك نخره حتمي عند الضغط.", syncKeywords: ["dentin", "collateral"], posPct: { x: 43, y: 34 }, color: "#FBBF24" },
      { id: "t2", labelAr: "حجرة اللب (بلا مستقبلات)", titleEn: "No Proprioceptors in Pulp", descIq: "اللب لا يملك مستقبلات حس عميق فلا يستطيع المريض تحديد السن المصاب بالضبط في الـ Pulpitis.", syncKeywords: ["localization", "proprioceptors"], posPct: { x: 50, y: 38 }, color: "#FB7185" },
      { id: "t3", labelAr: "مستقبلات الـ PDL", titleEn: "PDL Proprioceptors", descIq: "الرباط اللثوي يمتلك مستقبلات حس عميق وتروية جانبية لذلك يحدد المريض السن المؤلم بإصبعه فوراً.", syncKeywords: ["Proprioceptors", "healing"], posPct: { x: 59, y: 82 }, color: "#2DD4BF" },
      { id: "t4", labelAr: "العظم الحويصلي", titleEn: "Confined Space Resorption", descIq: "الرباط أيضاً محصور بين العظم والملاط فارتفاع الضغط يمتص العظم وقمة الجذر إن لم يُعالج.", syncKeywords: ["resorption", "confined"], posPct: { x: 66, y: 74 }, color: "#38BDF8" }
    ],
    scenarios: [
      {
        id: "sc-pdl",
        labelAr: "1. دقة التحديد والتروية في الـ PDL",
        badgeEn: "PDL Localization & Healing",
        duration: 8,
        focus: { cx: 0.56, cy: 0.78, scale: 1.45 },
        highlightTargetId: "t3",
        defaultParam: 80,
        seeIq: "التركيز على الرباط اللثوي أسفل الجذر الأيمن حيث تتجمع التروية الدموية الجانبية والمستقبلات العصبية للـ PDL.",
        whyIq: "بسبب وجود Collateral circulation + Proprioceptors يتمكن الطبيب والمريض من تحديد السن بدقة وإذا زال السبب يشفى الرباط تماماً.",
        tipIq: "الـ PDL يحدد السن بدقة ويمكنه الشفاء الكامل عند إزالة المهيج عكس اللب.",
        tipEn: "PDL has proprioceptors (precise localization) and collateral blood supply (complete healing possible).",
        drawCue: "pdl"
      },
      {
        id: "sc-pulp",
        labelAr: "2. سجن اللب داخل جدران العاج",
        badgeEn: "Pulpitis Poor Localization",
        duration: 8,
        focus: { cx: 0.5, cy: 0.36, scale: 1.42 },
        highlightTargetId: "t2",
        defaultParam: 20,
        seeIq: "نركز على حجرة اللب المحاطة بجدران عاج سميكة من كل الجهات ومدخل ضيق عند القنوات.",
        whyIq: "ماكو تروية جانبية ولا مساحة للتمدد فأي تورم يسد الشريان الوحيد ويموت اللب كما أن غياب الـ Proprioceptors يشتت الألم.",
        tipIq: "مصيدة امتحان: التهاب اللب يعطي Poor localization ونهايته حتمية بالموت لقلة التروية وجدران العاج الصلبة.",
        tipEn: "Pulpitis = Poor localization (no proprioceptors) + Unrelenting dentin walls + Lack of collateral circulation.",
        drawCue: "pulp"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      if (p < 0.5) {
        h2.drawFocusAperture(ctx, { x: 0.5, y: 0.37 }, 0.16, 0.44);
        h2.drawPngPiece(ctx, "pulp", RECT.pulp, { alpha: 0.85, filter: "hue-rotate(-10deg) saturate(1.4)" });
        const pc = toPx(0.5, 0.38);
        h2.drawShockRings(ctx, pc.x, pc.y, t, 22, "#FB7185");
      } else {
        h2.drawFocusAperture(ctx, { x: 0.59, y: 0.83 }, 0.15, 0.42);
        h2.drawPngPiece(ctx, "exudate", RECT.exudate, { alpha: 0.9, filter: "brightness(1.12) saturate(1.25)" });
        const pa = toPx(0.59, 0.84);
        h2.drawShockRings(ctx, pa.x, pa.y, t, 24, "#2DD4BF");
      }
    }
  },

  "p2-t1": {
    topicId: "p2-t1",
    simId: "p2-severity-sim",
    imageUrl: IMG.p1,
    extraImages: { pulp: PIECE.pulp, exudate: PIECE.exudate },
    supportsXray: false,
    imageAlt: "Tooth cross section illustrating open vs closed pulpitis and sclerotic vs open dentinal tubules",
    hudTitleAr: "عوامل الشدة الأربعة: مزمن مقابل حاد",
    hudBadgeEn: "Optimal (Chronic) vs. Adverse (Acute) Conditions",
    interactiveParam: {
      labelAr: "موازنة الظروف (مثالية مزمنة ↔ معاكسة حادة):",
      minLabel: "مثالية (مزمن)",
      maxLabel: "معاكسة (حاد)",
      defaultVal: 78,
      formatReadout: (v) => v < 50
        ? { text: "ظروف مثالية: لب مفتوح + ضراوة قليلة → مزمن", tone: "ok" }
        : { text: "ظروف معاكسة: لب مغلق + ضراوة عالية → حاد", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.36, y: 0.25 },
      p1: { x: 0.63, y: 0.25 },
      handleLabel: "وازن الظروف ⇄"
    },
    targets: [
      { id: "t1", labelAr: "حالة فتحة اللب", titleEn: "Open vs. Closed Pulpitis", descIq: "اللب المفتوح يصرف السوائل فيكون الالتهاب مزمناً أما المغلق فيحبس الضغط ويسبب التهاباً حاداً.", syncKeywords: ["Open pulpitis", "Closed pulpitis"], posPct: { x: 50, y: 31 }, color: "#FBBF24" },
      { id: "t2", labelAr: "حالة القنبيات العاجية", titleEn: "Sclerotic vs. Open Tubules", descIq: "عند كبار السن القنبيات متكلسة تعيق البكتيريا أما في الشباب فهي واسعة ومفتوحة.", syncKeywords: ["tubules", "older"], posPct: { x: 40, y: 26 }, color: "#38BDF8" },
      { id: "t3", labelAr: "ضراوة البكتيريا", titleEn: "Microbial Virulence", descIq: "الضراوة العالية تغلب دفاع الجسم نحو الحاد بينما المنخفضة تعطي التهاباً مزمناً أهدأ.", syncKeywords: ["virulence", "Low"], posPct: { x: 55, y: 58 }, color: "#FB7185" },
      { id: "t4", labelAr: "الخلايا المناعية بالذروة", titleEn: "Host Defense & Immunity", descIq: "في الحالة المزمنة تسود الـ Macrophages والـ Lymphocytes وتشكل ورماً حبيبياً أو كيساً.", syncKeywords: ["immunity", "macrophages"], posPct: { x: 59, y: 84 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-adverse",
        labelAr: "1. الظروف المعاكسة (التهاب حاد)",
        badgeEn: "Adverse → Acute Inflammatory Response",
        duration: 8,
        focus: { cx: 0.52, cy: 0.56, scale: 1.1 },
        highlightTargetId: "t1",
        defaultParam: 85,
        seeIq: "لب مغلق محبوس وقنبيات مفتوحة واسعة تسمح بهجوم بكتيري سريع يرفع الضغط والاحمرار عند الذروة.",
        whyIq: "اجتماع Closed pulpitis + High virulence + Open tubules + Weak immunity يطلق استجابة التهابية حادة عنيفة.",
        tipIq: "الظروف المعاكسة الأربعة تنتج استجابة حادة وعنيفة وتحدث أكثر في الأسنان ذات القنبيات الواسعة.",
        tipEn: "Adverse: Closed pulpitis + High virulence + Open dentinal tubules (young) + Weak immunity → Acute.",
        drawCue: "acute"
      },
      {
        id: "sc-optimal",
        labelAr: "2. الظروف المثالية (التهاب مزمن)",
        badgeEn: "Optimal → Chronic (Granuloma / Cyst)",
        duration: 8,
        focus: { cx: 0.49, cy: 0.62, scale: 1.15 },
        highlightTargetId: "t4",
        defaultParam: 22,
        seeIq: "هنا التصريف مفتوح والقنبيات متكلسة فتتحول المعركة ببطء إلى تجمع خلايا مناعية مزمنة بالذروة.",
        whyIq: "في الظروف المثالية تسيطر الـ Macrophages واللمفاويات وتحتوي الضرر على شكل Granuloma أو Cyst.",
        tipIq: "في كبار السن تكون القنبيات متكلسة Sclerotic فتميل الحالة للالتهاب المزمن مع دفاع جيد.",
        tipEn: "Optimal: Open pulpitis + Low virulence + Sclerotic tubules (older) + Good immunity → Chronic.",
        drawCue: "chronic"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const adverse = st.paramVal / 100;
      const pt = toPx(0.59, 0.84);
      if (adverse >= 0.5) {
        h2.drawPngPiece(ctx, "exudate", RECT.exudate, { alpha: 0.5 + adverse * 0.5, filter: `brightness(${1 + (adverse - 0.5) * 0.25}) saturate(${1 + adverse * 0.4})` });
        h2.drawShockRings(ctx, pt.x, pt.y, t, 26, "#FB7185");
      } else {
        h2.drawPngPiece(ctx, "pulp", RECT.pulp, { alpha: 0.55 + (0.5 - adverse) * 0.6, filter: "hue-rotate(15deg) saturate(0.85)" });
        h2.drawRegionFilter(ctx, RECT.exudate, "hue-rotate(150deg) saturate(1.15)", { radiusPx: 24, alpha: 0.72, tint: "rgba(45, 212, 191, 0.16)" });
        h2.drawOrbitPath(ctx, pt.x, pt.y, 26, 22, t, { color: "#2DD4BF" });
        h2.drawShockRings(ctx, pt.x, pt.y, t, 18, "#2DD4BF");
      }
      const pTop = toPx(0.5, 0.28);
      const pBot = toPx(0.59, 0.82);
      h2.drawFlowTrack(ctx, [pTop, pBot], t, adverse >= 0.5 ? "#FB7185" : "#2DD4BF", { width: 2.2, pulseCount: 2 });
    }
  },

  "p2-t2": {
    topicId: "p2-t2",
    simId: "p2-etiology-sim",
    imageUrl: IMG.p1,
    extraImages: { crown: PIECE.crown, pulp: PIECE.pulp, exudate: PIECE.exudate },
    supportsXray: false,
    imageAlt: "Molar cross-section demonstrating microbial, traumatic, and iatrogenic root canal irritation",
    hudTitleAr: "المسببات الثلاثة ومسار تسلسل الالتهاب",
    hudBadgeEn: "Microbial · Mechanical Trauma · Iatrogenic",
    interactiveParam: {
      labelAr: "تجاوز المبرد والحشوة خلال علاج الجذور:",
      minLabel: "سليم ضمن القناة",
      maxLabel: "تجاوز الذروة Iatrogenic",
      defaultVal: 76,
      formatReadout: (v) => v < 45
        ? { text: "تهيج ميكروبي أو رض خارجي خفيف", tone: "info" }
        : { text: "خطأ طبي: تجاوز الذروة بالمبرد أو السيلر ⚠️", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.56, y: 0.36 },
      p1: { x: 0.59, y: 0.91 },
      handleLabel: "اسحب عمق الأداة ⇅"
    },
    targets: [
      { id: "t1", labelAr: "السبب الميكروبي", titleEn: "Microbial Invasion", descIq: "أشيع سبب هو تسرب البكتيريا من نخر التاج عبر اللب الميت نحو الذروة.", syncKeywords: ["microbial", "necrotic"], posPct: { x: 50, y: 24 }, color: "#FB7185" },
      { id: "t2", labelAr: "الرض الميكانيكي", titleEn: "Mechanical Trauma", descIq: "حشوة عالية أو ضربة قد تصيب الـ PDL بالتهاب حاد مؤقت حتى لو كان اللب لا يزال حياً.", syncKeywords: ["Traumatic", "necrosis"], posPct: { x: 40, y: 12 }, color: "#FBBF24" },
      { id: "t3", labelAr: "الأخطاء العلاجية", titleEn: "Iatrogenic Factors", descIq: "تجاوز الأدوات فوق الذروة أو دفع حشوة الجذر أو السيلر أو المواد الكيميائية المهيجة.", syncKeywords: ["Iatrogenic", "over-instrumentation"], posPct: { x: 59, y: 86 }, color: "#38BDF8" },
      { id: "t4", labelAr: "ارتشاف العظم السريع", titleEn: "Resorption via Path", descIq: "سواء كان السبب بكتيرياً أو علاجياً فالنتيجة التهاب يدمر العظم المحيط بالذروة إذا لم يتوقف.", syncKeywords: ["resorption", "osteoclasts"], posPct: { x: 64, y: 72 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-iatro",
        labelAr: "1. التهيج العلاجي Iatrogenic",
        badgeEn: "Over-Instrumentation & Sealer Extrusion",
        duration: 8,
        focus: { cx: 0.58, cy: 0.72, scale: 1.32 },
        highlightTargetId: "t3",
        defaultParam: 84,
        seeIq: "شوف القناة اليمنى شلون الأداة أو السيلر إذا عبرت الفتحة الذروية تضرب مباشرة نسيج الـ PDL المحصور وتهيجه.",
        whyIq: "الأخطاء العلاجية مثل الـ Over-instrumentation أو دفع مواد التعقيم والـ Sealer خارج الذروة تسبب التهاباً حاداً فورياً.",
        tipIq: "أهم مصيدة امتحان: الرض الميكانيكي يمكن أن يسبب التهاب ذروة حاداً بدون حدوث تموت فوري باللب!",
        tipEn: "Mechanical trauma can cause apical periodontitis WITHOUT immediate pulp necrosis (high restoration / occlusal overload).",
        drawCue: "iatro"
      },
      {
        id: "sc-microbe",
        labelAr: "2. الغزو الميكروبي من النخر",
        badgeEn: "Caries → Necrotic Pulp → Apex",
        duration: 8,
        focus: { cx: 0.5, cy: 0.45, scale: 1.1 },
        highlightTargetId: "t1",
        defaultParam: 35,
        seeIq: "الحركة تبدأ من سطح التاج فوق وتنزل داخل حجرة اللب ثم القنوات لتصل للأنسجة الذروية.",
        whyIq: "البكتيريا ومنتجات تحلل اللب الميت هي المصدر الرئيسي والأكثر شيوعاً لتحفيز خلايا الالتهاب عند قمة الجذر.",
        tipIq: "السبب الأول لالتهاب الذروة هو العدوى الميكروبية التالية لموت اللب ثم الأسباب الرضية ثم الأخطاء العلاجية.",
        tipEn: "3 Etiologies: Microbial (most common) · Mechanical trauma (high filling / bruxism) · Iatrogenic.",
        drawCue: "microbe"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      const top = toPx(0.555, 0.34);
      const tipY = 0.58 + p * 0.31;
      const bot = toPx(0.59, tipY);
      h2.drawFixedGuide(ctx, top, bot, p > 0.72 ? "Over-Apex!" : "Working Length", p > 0.72 ? "#FB7185" : "#2DD4BF", false);
      if (p > 0.65) {
        h2.drawPngPiece(ctx, "exudate", RECT.exudate, { alpha: 0.75 + 0.25 * Math.sin(t * Math.PI * 2), filter: "brightness(1.12) saturate(1.35)" });
        h2.drawShockRings(ctx, bot.x, bot.y, t, 24, "#FB7185");
      }
    }
  },

  "p3-t1": {
    topicId: "p3-t1",
    simId: "p3-aap-clinical-sim",
    imageUrl: IMG.p1,
    extraImages: { exudate: PIECE.exudate, crown: PIECE.crown },
    supportsXray: false,
    imageAlt: "Molar apical periodontal ligament acute hyperemia causing exquisite percussion pain",
    hudTitleAr: "التهاب ما حول الذروة الحاد: سريرياً",
    hudBadgeEn: "AAP · Exquisite Percussion Pain · 5 Factors",
    interactiveParam: {
      labelAr: "شدة الضغط عند العض أو القرع (Percussion):",
      minLabel: "راحة بدون عض",
      maxLabel: "قرع قوي على التاج",
      defaultVal: 70,
      formatReadout: (v) => v < 40
        ? { text: "التهاب مبكر: ثقل خفيف عند اللمس", tone: "info" }
        : { text: "ألم حاد جداً عند القرع (Exquisite pain) ⚠️", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.5, y: 0.06 },
      p1: { x: 0.5, y: 0.22 },
      handleLabel: "اضغط على التاج ⬇"
    },
    targets: [
      { id: "t1", labelAr: "التاج حساس للقرع", titleEn: "Exquisite Percussion Pain", descIq: "بمجرد نقر التاج أو العض عليه يقفز المريض من الألم لأن السن يضغط على الرباط المتورم.", syncKeywords: ["percussion", "throbbing"], posPct: { x: 50, y: 15 }, color: "#FB7185" },
      { id: "t2", labelAr: "تجمع النضحة بالـ PDL", titleEn: "Exudate in Confined PDL", descIq: "زيادة النضحة الالتهابية داخل الحيز الضيق تدفع السن قليلاً للأعلى وتزيد الضغط العصبي.", syncKeywords: ["exudate", "pressure"], posPct: { x: 59, y: 84 }, color: "#FBBF24" },
      { id: "t3", labelAr: "جذر غير متخلخل", titleEn: "No Swelling / No Mobility", descIq: "في الالتهاب الحاد البسيط ماكو تورم خارجي ولا تخلخل واضح بعد والاختبار الحراري يختلف حسب السبب.", syncKeywords: ["mobility", "vital"], posPct: { x: 56, y: 58 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-perc",
        labelAr: "1. فحص القرع والحشوة العالية",
        badgeEn: "Percussion Test · Vital vs. Non-Vital",
        duration: 8,
        focus: { cx: 0.52, cy: 0.45, scale: 1.05 },
        highlightTargetId: "t1",
        defaultParam: 75,
        seeIq: "تلاحظ السن يتحرك لأسفل ميليمترات مجهرية عند الضغط فيضغط مباشرة على المنطقة الحمراء المحتقنة عند الذروة.",
        whyIq: "لأن الرباط اللثوي مليان مستقبلات حس عميق ومحاط بعظم صلب فأي ضغط عمودي يولّد ألماً حاداً وموضعياً للغاية.",
        tipIq: "علامة سريرية أساسية: ألم شديد حاد عند القرع بدون تورم أو تخلخل عادةً وقد يكون السن حياً إذا كان السبب حشوة عالية!",
        tipEn: "AAP Clinical: Exquisite pain on percussion (tooth may test vital if traumatic/high filling or non-vital if pulpitis).",
        drawCue: "percussion"
      },
      {
        id: "sc-5factors",
        labelAr: "2. العوامل الخمسة الحاكمة للالتهاب",
        badgeEn: "5 Pathogenetic Factors",
        duration: 8,
        focus: { cx: 0.59, cy: 0.8, scale: 1.4 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "العدسة على الذروة اليمنى حيث تتفاعل كمية السموم البكتيرية وضراوتها مع دفاعات المريض وتجمع السوائل.",
        whyIq: "النوع ومقاومة المضيف والعدد والسموم والمدة كلها تحدد هل سيبقى التهاب ذروة أم يتحول لخراج أو ورم حبيبي.",
        tipIq: "لا تنس: في التهاب الذروة الحاد قد تبدأ الأعراض بألم نابض مستمر أو ألم خفيف عند العض فقط.",
        tipEn: "5 Factors: Type of bacteria · Number of bacteria · Virulence · Toxins · Host resistance.",
        drawCue: "apex"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const press = st.paramVal / 100;
      const bounce = Math.sin(t * Math.PI * 2) * press * 0.008;
      h2.drawPngPiece(ctx, "crown", RECT.crown, { offsetY: Math.abs(bounce), alpha: 0.95 });
      h2.drawPngPiece(ctx, "exudate", RECT.exudate, { alpha: 0.45 + press * 0.55, filter: `brightness(${1 + press * 0.14}) saturate(${1 + press * 0.3})` });
      const top = toPx(0.5, 0.08 + Math.abs(bounce));
      const apex = toPx(0.59, 0.84);
      h2.drawFlowTrack(ctx, [top, toPx(0.53, 0.45), apex], t, "#FB7185", { width: 2.2, pulseCount: 2 });
      h2.drawShockRings(ctx, apex.x, apex.y, t, 18 + press * 18, "#FB7185");
    }
  },

  "p3-t2": {
    topicId: "p3-t2",
    simId: "p3-aap-rad-sim",
    imageUrl: IMG.p1,
    xrayImageUrl: IMG.xrayAap,
    xrayNoteEn: "Early AAP shows normal bone and intact lamina dura or only subtle widening of the apical PDL space because significant bone resorption has not yet occurred.",
    xrayNoteIq: "شوف بالأشعة: التهاب ما حول الذروة الحاد بالبداية يظهر عظم طبيعي وخط Lamina dura سليم أو بس توسع خفيف بمسافة الـ PDL حول ذروة الطاحن لأن العظم بعده ما امتص بشكل يكفي يسوي سواد واضح.",
    extraImages: { exudate: PIECE.exudate },
    supportsXray: true,
    imageAlt: "Comparison between early AAP radiograph with subtle apical PDL widening and acute neutrophil exudate histopathology",
    hudTitleAr: "أشعة ومجهر التهاب الذروة الحاد (Fig 5.16)",
    hudBadgeEn: "Normal or Widened PDL · Neutrophil Exudate",
    interactiveParam: {
      labelAr: "الفاصل الزمني وبداية ارتشاف العظم:",
      minLabel: "مبكر (أشعة طبيعية)",
      maxLabel: "متأخر (توسع PDL وارتشاف)",
      defaultVal: 45,
      formatReadout: (v) => v < 50
        ? { text: "أشعة طبيعية تقريباً (لا يوجد امتصاص عظمي بعد)", tone: "ok" }
        : { text: "توسع واضح في PDL وبداية فقدان الـ Lamina dura", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.46, y: 0.64 },
      p1: { x: 0.59, y: 0.84 },
      handleLabel: "وسّع مسافة PDL ⇄"
    },
    targets: [
      { id: "t1", labelAr: "حيز الـ PDL المتوسع", titleEn: "Slight Widening of PDL", descIq: "أكثر ما نلاحظه بالأشعة المبكرة هو زيادة طفيفة في عرض الخط الأسود المحيط بقمة الجذر.", syncKeywords: ["widening", "normal"], posPct: { x: 53, y: 65 }, color: "#38BDF8" },
      { id: "t2", labelAr: "الصفيحة القاسية Lamina Dura", titleEn: "Intact vs. Resorbed Bone", descIq: "في الالتهاب المبكر تبقى الـ Lamina dura سليمة ومع الاستمرار تنكسر بسبب الـ Osteoclasts.", syncKeywords: ["lamina dura", "resorption"], posPct: { x: 46, y: 64 }, color: "#FBBF24" },
      { id: "t3", labelAr: "ارتشاح العدلات (Fig 5.16)", titleEn: "PMN / Neutrophil Exudate", descIq: "مجهرياً يمتلئ الرباط بـ Neutrophils واحتقان وعائي مع بقاء ألياف الكولاجين قادرة على التعافي.", syncKeywords: ["neutrophils", "histopathology"], posPct: { x: 59, y: 82 }, color: "#FB7185" }
    ],
    scenarios: [
      {
        id: "sc-xray",
        labelAr: "1. لماذا قد تبدو الأشعة طبيعية؟",
        badgeEn: "Radiograph: Normal or Slight PDL Widening",
        duration: 8,
        focus: { cx: 0.49, cy: 0.61, scale: 1.24 },
        highlightTargetId: "t1",
        defaultParam: 35,
        xraySuggested: true,
        seeIq: "شوف ذروة الطاحن بالصورة الشعاعية شلون حافتها البيضاء مستمرة وسليمة تقريباً لكن الخط الأسود للـ PDL يبدأ يعرض شوية حول القمة.",
        whyIq: "ظهور سواد كبير بالأشعة يحتاج ذوبان كمية كافية من العظم القشري أو الأسفنجي وهذا يحتاج وقتاً غير متوفر بالالتهاب الحاد.",
        tipIq: "سؤال متكرر: مريض عنده ألم حاد بالقرع وأشعته طبيعية تماماً — التشخيص هو Acute Apical Periodontitis!",
        tipEn: "Exam Trap: AAP radiograph is NORMAL or shows only slight widening of apical PDL space.",
        drawCue: "xray-pdl"
      },
      {
        id: "sc-histo",
        labelAr: "2. المشهد المجهري ومآلاته الثلاثة",
        badgeEn: "Fig 5.16 Histopathology & 3 Sequelae",
        duration: 8,
        focus: { cx: 0.59, cy: 0.82, scale: 1.48 },
        highlightTargetId: "t3",
        defaultParam: 78,
        seeIq: "عند الذروة تتكدس العدلات وتتوسع الأوعية الدموية لتدافع عن المنطقة أو تبدأ بإذابة العظم.",
        whyIq: "بعد هذه المرحلة إما الشفاء بإزالة السبب أو يتقيح ويصبح Abscess أو يتحول إلى التهاب مزمن Granuloma.",
        tipIq: "تحت المجهر في الـ AAP نرى احتقان أوعية وارتشاح عدلات (PMNs) داخل PDL قد يبقى سليماً بالبداية.",
        tipEn: "Histology (Fig 5.16): Vascular dilatation + PMN (neutrophil) exudate in PDL; sequelae: heal, abscess, or chronic.",
        drawCue: "histo"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.clipAnatomy(ctx, () => {
        h2.drawPngPiece(ctx, "exudate", RECT.exudate, { alpha: 0.45 + p * 0.55, filter: `brightness(${1 + p * 0.14}) saturate(${1 + p * 0.3})` });
        const px = toPx(0.59, 0.84);
        h2.drawShockRings(ctx, px.x, px.y, t, 18 + p * 14, "#FB7185");
      });
      h2.clipXray(ctx, () => {
        if (!st.splitActive) {
          h2.drawFocusAperture(ctx, { x: 0.495, y: 0.63 }, 0.16, 0.34);
        }
        const m1 = toPx(0.468, 0.635);
        const m2 = toPx(0.532, 0.63);
        h2.drawOrbitPath(ctx, m1.x, m1.y, 16 + p * 8, 18 + p * 8, t, { color: "#38BDF8" });
        h2.drawShockRings(ctx, m2.x, m2.y, t, 14 + p * 12, "#38BDF8");
      });
    }
  },

  "p4-t1": {
    topicId: "p4-t1",
    simId: "p4-granuloma-path-sim",
    imageUrl: IMG.p2,
    extraImages: { granMass: PIECE.granMass, granCore: PIECE.granCore },
    supportsXray: false,
    imageAlt: "Periapical granuloma specimen showing necrotic root apex embedded in vascular granulation mass and fibrous capsule",
    hudTitleAr: "الورم الحبيبي الذروي: النشأة والآلية",
    hudBadgeEn: "75% of Apical Lesions · 4-Step Pathogenesis",
    interactiveParam: {
      labelAr: "مراحل تطور النسيج الحبيبي (1 إلى 4):",
      minLabel: "1. نخر وتهيج منخفض",
      maxLabel: "4. كبسولة ليفية ناضجة",
      defaultVal: 72,
      formatReadout: (v) => {
        if (v < 30) return { text: "الخطوة 1: تهيج منخفض الضراوة من اللب", tone: "info" };
        if (v < 60) return { text: "الخطوة 2: ارتشاف العظم والـ Lamina dura", tone: "warn" };
        if (v < 85) return { text: "الخطوة 3: تكاثر نسيج حبيبي دفاعي", tone: "ok" };
        return { text: "الخطوة 4: إحاطة بكبسولة ليفية (Granuloma)", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.49, y: 0.57 },
      minR: 0.08,
      maxR: 0.18,
      angleRad: -0.65,
      handleLabel: "وسّع الكتلة ⤢"
    },
    targets: [
      { id: "t1", labelAr: "ذروة الجذر المتموت", titleEn: "Necrotic Canal Irritants", descIq: "سموم بكتيرية خفيفة ومستمرة تتسرب ببطء من القناة المظلمة المتموتة نحو العظم.", syncKeywords: ["necrosis", "low-grade"], posPct: { x: 56, y: 47 }, color: "#FBBF24" },
      { id: "t2", labelAr: "النسيج الحبيبي الوعائي", titleEn: "Granulation Tissue Mass", descIq: "كتلة لحمية حمراء مليئة بالأوعية الجديدة واللمفاويات والبالعات تعوض العظم الذائب.", syncKeywords: ["granulation tissue", "75%"], posPct: { x: 48, y: 58 }, color: "#FB7185" },
      { id: "t3", labelAr: "الكبسولة الليفية المحيطة", titleEn: "Outer Fibrous Capsule", descIq: "غلاف ليفي رمادي رقيق يفصل المعركة الالتهابية عن العظم الأسفنجي السليم المحيط.", syncKeywords: ["capsule", "healing"], posPct: { x: 40, y: 69 }, color: "#2DD4BF" },
      { id: "t4", labelAr: "حافة العظم الممتص", titleEn: "Resorbed Apical Bone", descIq: "الخلايا الكاسرة للعظم تفتح مجالاً في العظم لتستقر داخله كتلة الورم الحبيبي.", syncKeywords: ["resorption", "trabecular"], posPct: { x: 32, y: 54 }, color: "#38BDF8" }
    ],
    scenarios: [
      {
        id: "sc-path",
        labelAr: "1. خطوات التشكل الأربع",
        badgeEn: "4-Step Pathogenesis",
        duration: 8,
        focus: { cx: 0.5, cy: 0.54, scale: 1.08 },
        highlightTargetId: "t2",
        defaultParam: 75,
        seeIq: "تشوف الجذر الناخر فوق داخل القناة المظلمة وتحته الكتلة الحمراء اللحمية محاطة بحلقة بيضاء ليفية تحاصرها داخل العظم.",
        whyIq: "الورم الحبيبي ليس ورماً سرطانياً بل هو خيمة دفاعية متوازنة يصنعها الجسم لعزل التهيج المزمن ومنع انتشاره.",
        tipIq: "الورم الحبيبي هو الأشيع بين الآفات الذروية بنسبة 75% وهو محاولة دفاعية للشفاء وليس التئاماً مكتملاً.",
        tipEn: "Periapical Granuloma = most common apical lesion (75%) · Localized mass of chronic inflammatory tissue.",
        drawCue: "growth"
      },
      {
        id: "sc-capsule",
        labelAr: "2. توازن الخلايا الليفية والعظم",
        badgeEn: "Fibrous Containment Barrier",
        duration: 8,
        focus: { cx: 0.48, cy: 0.6, scale: 1.38 },
        highlightTargetId: "t3",
        defaultParam: 92,
        seeIq: "نقرب على الكبسولة الليفية الخارجية اللي تحيط بالنسيج الحبيبي كجدار أبيض رمادي يفصلها عن ثقوب العظم.",
        whyIq: "ما دامت البكتيريا داخل القناة لم تُزل تبقى الكتلة حية بمناعتها وبمجرد تنظيف القناة يذوب الورم ويعود العظم.",
        tipIq: "لا تسمح كلمة Granuloma بخداعك: هو التهاب مزمن مع وعاء دموي وخلايا لمفاوية وبالعات وليس ورماً حقيقياً.",
        tipEn: "Pathogenesis: Necrosis → low-grade toxin → bone resorption → granulation tissue + fibrous wall.",
        drawCue: "capsule"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "granMass", RECT.granMass, { alpha: 0.45 + p * 0.55, filter: `brightness(${0.95 + p * 0.14})` });
      h2.drawPngPiece(ctx, "granCore", RECT.granCore, { alpha: 0.45 + p * 0.55, filter: `saturate(${1 + p * 0.35})` });
      const top = toPx(0.61, 0.22);
      const mid = toPx(0.54, 0.48);
      h2.drawFlowTrack(ctx, [top, mid], t, "#FBBF24", { width: 2.2, pulseCount: 2 });
      const core = toPx(0.49, 0.58);
      h2.drawOrbitPath(ctx, core.x, core.y, 28 + p * 28, 28 + p * 26, t, { color: "#2DD4BF" });
      h2.drawShockRings(ctx, core.x, core.y, t, 20 + p * 16, "#FB7185");
    }
  },

  "p4-t2": {
    topicId: "p4-t2",
    simId: "p4-granuloma-rad-sim",
    imageUrl: IMG.p2,
    xrayImageUrl: IMG.xrayGranuloma,
    xrayNoteEn: "Periapical granuloma appears as a variable-sized radiolucency (up to 2 cm) with loss of apical lamina dura and NO sharp cortical rim; radiograph alone cannot distinguish it from cyst.",
    xrayNoteIq: "شوف بالأشعة: الورم الحبيبي يسوي سواداً حول الذروة يوصل قطره لحد 2 سم ويضيع خط الـ Lamina dura الأبيض وبلا حافة قشرية حادة مثل الكيس بس ركزلي زين: الأشعة وحدها ما تقدر تحلفلك إذا هذا Granuloma أو Cyst!",
    extraImages: { granMass: PIECE.granMass, granCore: PIECE.granCore },
    supportsXray: true,
    imageAlt: "Periapical granuloma specimen paired with periapical dental radiograph showing radiolucency and loss of apical lamina dura",
    hudTitleAr: "الورم الحبيبي: سريرياً وبالأشعة",
    hudBadgeEn: "Asymptomatic · Loss of Lamina Dura · ≤ 2 cm",
    interactiveParam: {
      labelAr: "قطر السواد الشعاعي وحالة حافة العظم:",
      minLabel: "بداية 4 mm",
      maxLabel: "كبير 2 cm (20 mm)",
      defaultVal: 55,
      formatReadout: (v) => {
        const mm = Math.round(4 + (v / 100) * 16);
        return mm >= 15
          ? { text: `سواد ${mm} mm (فقدان Lamina dura وحدود متداخلة)`, tone: "warn" }
          : { text: `سواد ${mm} mm (لا يشخص قاطعاً بدون مجهر)`, tone: "info" };
      }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.495, y: 0.64 },
      minR: 0.05,
      maxR: 0.14,
      angleRad: -0.4,
      handleLabel: "قيّس السواد ⤢"
    },
    targets: [
      { id: "t1", labelAr: "فقدان الـ Lamina Dura", titleEn: "Loss of Apical Lamina Dura", descIq: "علامة أساسية في الورم الحبيبي هي انقطاع الخط الأبيض المحيط بقمة الجذر.", syncKeywords: ["lamina dura", "radiolucency"], posPct: { x: 48, y: 60 }, color: "#FB7185" },
      { id: "t2", labelAr: "السواد الشعاعي (حتى 2 سم)", titleEn: "Variable Size up to 2 cm", descIq: "حجم السواد يتراوح من مليمترات صغيرة لحد 2 سم تقريباً وبحدود إما واضحة أو مشوشة.", syncKeywords: ["2 cm", "circumscribed"], posPct: { x: 49, y: 67 }, color: "#FBBF24" },
      { id: "t3", labelAr: "حشوة أو نخر بالتاج", titleEn: "Non-Vital Tooth (EPT Negative)", descIq: "السن يكون ميتاً لا يستجيب لاختبار الحيوية الكهربائي إلا في حالة نادرة لسن متعدد القنوات.", syncKeywords: ["non-vital", "EPT", "multirooted"], posPct: { x: 52, y: 20 }, color: "#38BDF8" },
      { id: "t4", labelAr: "ضاحك حي للمقارنة", titleEn: "Intact Lamina Dura Control", descIq: "قارن بين الخط الأبيض السليم المستمر على جذر الضاحك الأيسر وبين اختفائه عند جذر الطاحن.", syncKeywords: ["diagnosed", "granuloma"], posPct: { x: 33, y: 64 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-rad",
        labelAr: "1. مظهر الأشعة وحدود التشخيص",
        badgeEn: "Radiograph Not Diagnostic Alone",
        duration: 8,
        focus: { cx: 0.49, cy: 0.61, scale: 1.24 },
        highlightTargetId: "t2",
        defaultParam: 55,
        xraySuggested: true,
        seeIq: "السواد تحت جذري الطاحن يقطع استمرارية العظم والـ Lamina dura بدون حافة بيضاء سميكة بينما الضاحك الأيسر سليم تماماً.",
        whyIq: "الورم الحبيبي غالباً بدون ألم أو تورم ويكتشف بالصدفة بأشعة روتينية لكن الأشعة لوحدها لا تكفي للتفريق الجازم عن الكيس.",
        tipIq: "مصيدة امتحان ذهبية: يمكن لسن متعدد القنوات أن يستجيب للـ EPT إذا بقيت إحدى القنوات حية والنخر في قناة واحدة فقط!",
        tipEn: "Exam Trap: Multirooted tooth may still respond to EPT if necrosis is confined to ONE canal only.",
        drawCue: "rad-measure"
      },
      {
        id: "sc-clin",
        labelAr: "2. غياب الأعراض وفحص الحيوية",
        badgeEn: "Asymptomatic · Negative EPT",
        duration: 8,
        focus: { cx: 0.47, cy: 0.45, scale: 1.05 },
        highlightTargetId: "t3",
        defaultParam: 40,
        seeIq: "التركيز على التاج والجذر لتذكر أن المريض ما يشتكي من ألم بالعادة رغم وجود الكتلة والسواد تحت السن.",
        whyIq: "لأن العصب مات من زمان فماكو ألم إلا إذا صارت انتكاسة حادة (Exacerbation) ورجع ضغط القيح.",
        tipIq: "الـ Granuloma سريرياً: Asymptomatic بدون تخلخل وبدون ألم قرع وبدون استجابة حرارية أو كهربائية عادةً.",
        tipEn: "Clinical: Asymptomatic unless acute exacerbation · Negative thermal & EPT · Routine radiograph finding.",
        drawCue: "clinical"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      const mmTxt = `${Math.round(4 + p * 16)} mm`;
      h2.clipAnatomy(ctx, () => {
        h2.drawPngPiece(ctx, "granMass", RECT.granMass, { alpha: 0.55 + p * 0.45 });
        h2.drawPngPiece(ctx, "granCore", RECT.granCore, { alpha: 0.5 + p * 0.5, filter: `saturate(${1 + p * 0.35})` });
        const ca = toPx(0.49, 0.58);
        h2.drawOrbitPath(ctx, ca.x, ca.y, 28 + p * 22, 26 + p * 20, t, { color: "#FBBF24" });
        h2.drawFixedGuide(ctx, toPx(0.41, 0.58), toPx(0.57, 0.58), mmTxt, "#38BDF8", true);
      });
      h2.clipXray(ctx, () => {
        const c = toPx(0.495, 0.65);
        h2.drawShockRings(ctx, c.x, c.y, t, 18 + p * 18, "#FBBF24");
        h2.drawOrbitPath(ctx, c.x, c.y, 26 + p * 22, 22 + p * 18, t, { color: "#FB7185" });
        h2.drawFixedGuide(ctx, toPx(0.43, 0.65), toPx(0.56, 0.65), mmTxt, "#38BDF8", true);
      });
    }
  },

  "p5-t1": {
    topicId: "p5-t1",
    simId: "p5-granuloma-histo-sim",
    imageUrl: IMG.p2,
    extraImages: { granMass: PIECE.granMass, granCore: PIECE.granCore },
    supportsXray: false,
    imageAlt: "Periapical granuloma cut section showing fibrous wall and vascular cellular core",
    hudTitleAr: "النسيج المرضي للورم الحبيبي (Fig 5.23)",
    hudBadgeEn: "Foamy Macrophages · Russell Bodies · Malassez",
    interactiveParam: {
      labelAr: "تكبير الطبقات المجهرية للورم الحبيبي:",
      minLabel: "جدار ليفي خارجي",
      maxLabel: "مركز الخلايا الرغوية",
      defaultVal: 65,
      formatReadout: (v) => v < 45
        ? { text: "الكبسولة الليفية: ألياف كولاجين تحدّ الآفة", tone: "info" }
        : { text: "المركز الخلوي: Foamy macrophages + Russell bodies", tone: "ok" }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.49, y: 0.57 },
      minR: 0.06,
      maxR: 0.16,
      angleRad: 0.5,
      handleLabel: "افحص المركز ⤢"
    },
    targets: [
      { id: "t1", labelAr: "البالعات الرغوية وشقوق الكوليسترول", titleEn: "Foamy Macrophages & Cholesterol Clefts", descIq: "تبتلع البالعات الدهون فتبدو رغوية وتظهر شقوق الكوليسترول محاطة بخلايا عملاقة متعددة النوى.", syncKeywords: ["foamy", "cholesterol"], posPct: { x: 49, y: 58 }, color: "#FB7185" },
      { id: "t2", labelAr: "أجسام راسل بالبلازما", titleEn: "Russell Bodies (Plasma Cells)", descIq: "أجسام وردية مدورة داخل خلايا البلازما مكونة من تجمعات الغاما غلوبيولين الدفاعية.", syncKeywords: ["Russell bodies", "gamma globulin"], posPct: { x: 52, y: 52 }, color: "#FBBF24" },
      { id: "t3", labelAr: "بقايا مالاسيز الطلائية", titleEn: "Epithelial Rests of Malassez", descIq: "تستجيب بقايا مالاسيز الموجودة أصلاً بالرباط وتتكاثر وقد تتحول لاحقاً إلى كيس جذري.", syncKeywords: ["Malassez", "epithelial"], posPct: { x: 46, y: 63 }, color: "#2DD4BF" },
      { id: "t4", labelAr: "الكبسولة الليفية المحيطية", titleEn: "Peripheral Fibrous Capsule", descIq: "نسيج ضام ليفي يطوق الكتلة الحبيبية ويفصلها عن حواجز العظم المحيط.", syncKeywords: ["fibrous", "wall"], posPct: { x: 39, y: 67 }, color: "#38BDF8" }
    ],
    scenarios: [
      {
        id: "sc-cells",
        labelAr: "1. المكونات الخلوية الخمسة",
        badgeEn: "5 Histopathological Features",
        duration: 8,
        focus: { cx: 0.49, cy: 0.58, scale: 1.44 },
        highlightTargetId: "t1",
        defaultParam: 72,
        seeIq: "داخل الكتلة الحمراء الوسطى تتجمع الأوعية الشعرية والبالعات الرغوية وشقوق الكوليسترول وأجسام راسل وبقايا مالاسيز.",
        whyIq: "هذه الترسانة الخلوية تؤكد أن المعركة هنا مزمنة ومتنوعة بمزيج من المناعة الخلوية (Macrophages) والخلطية (Plasma cells).",
        tipIq: "ركز بالامتحان: Russell bodies = كريات gamma globulin في خلايا البلازما بالورم الحبيبي ولا تخلطها مع Rushton bodies بالكيس!",
        tipEn: "Russell bodies = eosinophilic globules of gamma globulin in plasma cells (Granuloma) vs. Rushton bodies (Cyst).",
        drawCue: "core"
      },
      {
        id: "sc-malassez",
        labelAr: "2. بقايا مالاسيز وبداية التحول لكيس",
        badgeEn: "Fig 5.23 · Rests of Malassez Proliferation",
        duration: 8,
        focus: { cx: 0.48, cy: 0.62, scale: 1.32 },
        highlightTargetId: "t3",
        defaultParam: 45,
        seeIq: "الحبيبات الطلائية الصغيرة قرب الجدار الليفي تبدأ بالتكاثر على شكل حبال وشبكات عند استمرار التحفيز.",
        whyIq: "بمجرد أن تتكاثر بقايا Malassez وتتحلل خلاياها المركزية يتولد تجويف مبطن بطلائية ويولد الكيس الجذري.",
        tipIq: "الخصائص الخمس لـ Fig 5.23: نسيج حبيبي + بالعات رغوية + شقوق كوليسترول + أجسام راسل + بقايا مالاسيز.",
        tipEn: "Fig 5.23 Features: Inflamed granulation tissue · Fibrous wall · Foamy macrophages · Cholesterol clefts · Russell bodies · Rests of Malassez.",
        drawCue: "wall"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "granMass", RECT.granMass, { alpha: 0.88, filter: `brightness(${0.96 + p * 0.14})` });
      h2.drawPngPiece(ctx, "granCore", RECT.granCore, { alpha: 0.55 + p * 0.45, filter: `saturate(${0.9 + p * 0.45})` });
      const core = toPx(0.49, 0.58);
      h2.drawFocusAperture(ctx, { x: 0.49, y: 0.58 }, 0.16 + (1 - p) * 0.08, 0.35);
      h2.drawOrbitPath(ctx, core.x, core.y, 26 + p * 24, 24 + p * 22, t, { color: p < 0.45 ? "#38BDF8" : "#FB7185" });
      h2.drawShockRings(ctx, core.x, core.y, t, 18 + p * 14, "#FB7185");
    }
  },

  "p5-t2": {
    topicId: "p5-t2",
    simId: "p5-granuloma-seq-sim",
    imageUrl: IMG.p2,
    extraImages: { granMass: PIECE.granMass, granCore: PIECE.granCore },
    supportsXray: false,
    imageAlt: "Periapical granuloma specimen illustrating endodontic treatment outcomes and 5 sequelae",
    hudTitleAr: "علاج الورم الحبيبي والمآلات الخمسة",
    hudBadgeEn: "RCT 50% · Apicoectomy · Osteosclerosis · Cyst",
    interactiveParam: {
      labelAr: "مسار العلاج والمآل (حشوة جذر ↔ مضاعفة):",
      minLabel: "علاج الجذور RCT",
      maxLabel: "تحول لكيس / تصلب عظمي",
      defaultVal: 48,
      formatReadout: (v) => {
        if (v < 38) return { text: "شفاء بعلاج الجذور (~50% تستجيب تحفظياً)", tone: "ok" };
        if (v < 70) return { text: "فشل تحفظي → قطع ذروة Apicoectomy أو قلع", tone: "info" };
        return { text: "بدون علاج: تحول لكيس أو خراج أو Condensing osteitis", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.61, y: 0.18 },
      p1: { x: 0.54, y: 0.5 },
      handleLabel: "تابع مسار العلاج ⇅"
    },
    targets: [
      { id: "t1", labelAr: "حشوة الجذر داخل القناة", titleEn: "Endodontic Therapy (50% Success)", descIq: "إزالة النسيج الميت وحشو القناة ينجح في نصف الحالات تقريباً في التئام الورم الحبيبي تلقائياً.", syncKeywords: ["endodontic", "50%"], posPct: { x: 60, y: 31 }, color: "#2DD4BF" },
      { id: "t2", labelAr: "جراحة قطع الذروة", titleEn: "Apicoectomy & Curettage", descIq: "النصف الآخر الذي لا يستجيب لحشوة الجذر يحتاج قطع الذروة جراحياً أو قلع السن مع التجريف.", syncKeywords: ["apicoectomy", "extraction"], posPct: { x: 54, y: 49 }, color: "#38BDF8" },
      { id: "t3", labelAr: "تكوّن كيس أو خراج", titleEn: "Cyst or Acute Abscess", descIq: "إذا بقي المهيج يتحول الورم الحبيبي إلى كيس جذري عبر Malassez أو ينفجر كخراج حاد.", syncKeywords: ["cyst", "abscess"], posPct: { x: 48, y: 60 }, color: "#FB7185" },
      { id: "t4", labelAr: "تصلب العظم وتضخم الملاط", titleEn: "Osteosclerosis & Hypercementosis", descIq: "تهيج خفيف جداً قد يحفز العظم للتكثف (Condensing osteitis) أو يحفز تراكم الملاط حول الجذر.", syncKeywords: ["osteosclerosis", "hypercementosis"], posPct: { x: 35, y: 74 }, color: "#FBBF24" }
    ],
    scenarios: [
      {
        id: "sc-tx",
        labelAr: "1. نسبة الـ 50% وقرار الجراحة",
        badgeEn: "50% Conservative vs. Apicoectomy",
        duration: 8,
        focus: { cx: 0.54, cy: 0.45, scale: 1.18 },
        highlightTargetId: "t1",
        defaultParam: 30,
        seeIq: "شوف القناة الجذرية فيها مادة الحشوة السنية اللي تغلق مصدر السموم لتتقلص الكتلة الحمراء بالأسفل تدريجياً.",
        whyIq: "لأن مصدر التهيج داخل القناة فإغلاقها ينجح في نحو 50% وإذا بقيت الآفة يتدخل الجراح بـ Apicoectomy.",
        tipIq: "المضادات الحيوية Antibiotics غير موصى بها في الورم الحبيبي الساكن ما لم تظهر علامات جهازية.",
        tipEn: "Antibiotics are NOT recommended without systemic signs/symptoms · ~50% fail conservative RCT alone.",
        drawCue: "rct"
      },
      {
        id: "sc-seq",
        labelAr: "2. المآلات الخمسة وتصلب العظم",
        badgeEn: "Osteosclerosis & Hypercementosis",
        duration: 8,
        focus: { cx: 0.46, cy: 0.62, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "حول الكبسولة الليفية قد يتكاثف العظم الأسفنجي باللون الأبيض (Condensing osteitis) أو ينتفخ ملاط الجذر كدرع وقائي بطيء.",
        whyIq: "ليس كل تهيج يذيب العظم لأن التهيج البسيط أحياناً يحفز الخلايا البانية للعظم والملاط بدل الكاسرة.",
        tipIq: "أهم 5 عواقب للورم الحبيبي: يستمر أو يكبر · يصنع كيساً · يتحول لخراج حاد · يصلب العظم (Condensing osteitis) · يصنع Hypercementosis.",
        tipEn: "5 Sequelae: Enlarge · Cyst · Acute abscess · Osteosclerosis (condensing osteitis) · Hypercementosis.",
        drawCue: "seq"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "granMass", RECT.granMass, { alpha: 0.45 + p * 0.55, filter: `brightness(${0.95 + p * 0.12})` });
      const top = toPx(0.61, 0.19);
      const tip = toPx(0.54, 0.49);
      const core = toPx(0.49, 0.58);
      h2.drawFlowTrack(ctx, [top, tip], t, p < 0.5 ? "#2DD4BF" : "#FBBF24", { width: 2.3, pulseCount: 2 });
      h2.drawOrbitPath(ctx, core.x, core.y, 44 - (1 - p) * 16, 40 - (1 - p) * 14, t, { color: p < 0.5 ? "#2DD4BF" : "#FBBF24" });
      if (p >= 0.7) {
        const bone = toPx(0.37, 0.72);
        h2.drawShockRings(ctx, bone.x, bone.y, t, 20, "#FBBF24");
      }
    }
  },

  "p6-t1": {
    topicId: "p6-t1",
    simId: "p6-abscess-clinical-sim",
    imageUrl: IMG.p3,
    extraImages: { abscessTooth: PIECE.abscessTooth, pus: PIECE.pus },
    supportsXray: false,
    imageAlt: "Mandibular molar elevated by apical pus pocket with purulent destruction",
    hudTitleAr: "الخراج الذروي الحاد: الإمراض والسريريات",
    hudBadgeEn: "Exotoxins · Tooth Extrusion · Systemic Fever",
    interactiveParam: {
      labelAr: "ضغط القيح داخل العظم وارتفاع السن:",
      minLabel: "بداية تجمع قيح",
      maxLabel: "ضغط شديد + Extrusion",
      defaultVal: 78,
      formatReadout: (v) => v < 40
        ? { text: "ألم موضعي يبدأ بالنبض مع حساسية باللمس", tone: "info" }
        : { text: "ارتفاع السن من السنخ + ألم نابض + حمى وقشعريرة ⚠️", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.4, y: 0.32 },
      p1: { x: 0.4, y: 0.14 },
      handleLabel: "ارفع السن بالضغط ⬆"
    },
    targets: [
      { id: "t1", labelAr: "بحيرة القيح والنخر التميعي", titleEn: "Liquefactive Necrosis (Pus)", descIq: "سموم البكتيريا وإنزيماتها الحالة تذيب الأنسجة وتحولها إلى قيح كثيف يتوسع تحت الذروة.", syncKeywords: ["exotoxins", "lytic enzymes"], posPct: { x: 57, y: 69 }, color: "#FBBF24" },
      { id: "t2", labelAr: "ارتفاع السن من السنخ", titleEn: "Tooth Extrusion from Socket", descIq: "تراكم السوائل والعدلات يدفع السن شوية للأعلى فيشعر المريض أن سنه صار أطول ويضرب أولاً عند العض.", syncKeywords: ["extruded", "percussion"], posPct: { x: 40, y: 20 }, color: "#FB7185" },
      { id: "t3", labelAr: "المسار الأقل مقاومة", titleEn: "Path of Least Resistance", descIq: "إذا لم نفتح القناة لتصريف القيح فسيحفر القيح أضعف طريق له عبر العظم نحو اللثة أو الجلد.", syncKeywords: ["path of least resistance"], posPct: { x: 66, y: 46 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-extrude",
        labelAr: "1. دفع القيح للسن والألم النابض",
        badgeEn: "Tooth Extrusion & Throbbing Pain",
        duration: 8,
        focus: { cx: 0.48, cy: 0.48, scale: 1.08 },
        highlightTargetId: "t2",
        defaultParam: 82,
        seeIq: "السن بالصورة يرتفع قليلاً للأعلى كلما زاد حجم القيح الأصفر تحته مع موجات ضغط حادة حول الجذر.",
        whyIq: "هذا يفسر الشكوى المشهورة: المريض يحس سنه مرتفع عن مكانه وأي لمسة عليه أو حتى المشي تسبب ألماً نابضاً مبرحاً.",
        tipIq: "الخراج الذروي الحاد يتميز بـ Tooth extrusion + Severe throbbing pain + Systemic fever/chills/headache/malaise.",
        tipEn: "6 Clinical Features: Throbbing pain · Tenderness · Extruded tooth · Mobility · Regional swelling · Systemic fever/chills.",
        drawCue: "extrude"
      },
      {
        id: "sc-path",
        labelAr: "2. السموم والمسار الأقل مقاومة",
        badgeEn: "Exotoxins & Path of Least Resistance",
        duration: 8,
        focus: { cx: 0.56, cy: 0.62, scale: 1.3 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "القيح يشق طريقه للأعلى عبر الجدار العظمي الرقيق نحو اللثة الخارجية بدلاً من البقاء محبوساً بالأسفل.",
        whyIq: "السلالات البكتيرية الشرسة تطلق Exotoxins و Lytic enzymes تكسر العظم وتفتح قناة تصريف تلقائية.",
        tipIq: "إذا لم يُعالج بفتح السن (RCT drainage) يسلك القيح أضعف طريق تشريحي (Path of least resistance).",
        tipEn: "If untreated via root canal, exudate seeks the path of least resistance toward mucosa, skin, or fascial spaces.",
        drawCue: "drain"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      const lift = -0.012 * p * (0.7 + 0.3 * Math.sin(t * Math.PI * 2));
      h2.drawPngPiece(ctx, "abscessTooth", RECT.abscessTooth, { offsetY: lift, alpha: 0.96 });
      h2.drawPngPiece(ctx, "pus", RECT.pus, { alpha: 0.45 + p * 0.55, filter: `brightness(${1 + p * 0.16}) saturate(${1 + p * 0.3})` });
      const apex = toPx(0.47, 0.78);
      const pusC = toPx(0.58, 0.68);
      h2.drawFlowTrack(ctx, [apex, pusC], t, "#FBBF24", { width: 2.5, pulseCount: 2 });
      h2.drawShockRings(ctx, pusC.x, pusC.y, t, 22 + p * 18, "#FB7185");
    }
  },

  "p6-t2": {
    topicId: "p6-t2",
    simId: "p6-sinus-fistula-sim",
    imageUrl: IMG.p3,
    extraImages: { pus: PIECE.pus, parulis: PIECE.parulis },
    supportsXray: false,
    imageAlt: "Anatomical sinus tract draining from apical abscess cavity to single mucosal opening",
    hudTitleAr: "المسار الجيبي مقابل الناسور",
    hudBadgeEn: "Sinus Tract (1 Opening) vs. Fistula (2 Spaces)",
    interactiveParam: {
      labelAr: "مسار التصريف والضغط داخل الخراج:",
      minLabel: "مغلق (ضغط وألم عالٍ)",
      maxLabel: "مفتوح عبر Sinus tract (راحة)",
      defaultVal: 74,
      formatReadout: (v) => v < 40
        ? { text: "الخراج محبوس: لا يوجد جيب تصريف والوجع حاد", tone: "warn" }
        : { text: "Sinus tract: مسار بفتحة واحدة يخفف الألم فوراً", tone: "ok" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.58, y: 0.68 },
      p1: { x: 0.69, y: 0.29 },
      handleLabel: "اتبع قناة الجيب ↗"
    },
    targets: [
      { id: "t1", labelAr: "حوض الخراج العميق", titleEn: "Abscess Cavity Origin", descIq: "منشأ الجيب القيحي هو تجويف الخراج داخل العظم (وليس تجويفاً عضوياً طبيعياً).", syncKeywords: ["Sinus tract", "abscess"], posPct: { x: 58, y: 69 }, color: "#FBBF24" },
      { id: "t2", labelAr: "الممر العظمي عبر السمحاق", titleEn: "Sinus Tract Pathway", descIq: "نفق ضيق يحفره القيح من العظم ليصل إلى السطح الخارجي أو المخاطية بفتحة واحدة فقط.", syncKeywords: ["one opening", "tract"], posPct: { x: 64, y: 49 }, color: "#38BDF8" },
      { id: "t3", labelAr: "الفتحة الفموية الواحدة", titleEn: "Single Surface Opening (NOT Fistula)", descIq: "بما أنه يربط بؤرة مرضية بسطح واحد فاسمه العلمي الصحيح Sinus tract وليس Fistula.", syncKeywords: ["Fistula", "two"], posPct: { x: 68, y: 29 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-sinus",
        labelAr: "1. لماذا يُسمى Sinus Tract لا Fistula؟",
        badgeEn: "1 Opening vs. 2 Body Spaces",
        duration: 8,
        focus: { cx: 0.6, cy: 0.48, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "شوف النبض ينطلق من بحيرة القيح بالأسفل ويصعد عبر فتحة السمحاق ليخرج من فتحة واحدة على اللثة.",
        whyIq: "الـ Fistula بالطب لازم تربط بين تجويفين أو عضوين (مثل الفم والجيوب الأنفية) أما هنا فالتصريف من خراج لسطح اللثة بفتحة واحدة.",
        tipIq: "أشهر فخ بالامتحان السريري: Sinus tract = One opening بينما Fistula = Connects two spaces!",
        tipEn: "Critical Distinction: Sinus tract drains an abscess to one opening · Fistula connects two epithelialized spaces.",
        drawCue: "tract"
      },
      {
        id: "sc-drop",
        labelAr: "2. انخفاض الألم بمجرد الفتح",
        badgeEn: "Pressure Relief via Drainage",
        duration: 8,
        focus: { cx: 0.63, cy: 0.36, scale: 1.38 },
        highlightTargetId: "t3",
        defaultParam: 90,
        seeIq: "النظر على القبة الحمراء فوق اللثة عندما تنفتح القناة ويندفع القيح للخارج فيرتاح العظم المحصور.",
        whyIq: "الألم الحاد كان بسبب الضغط المحبوس داخل العظم فبمجرد ما تتصرف القطرات يخف الألم فجأة حتى لو بقيت العدوى.",
        tipIq: "اختفاء الألم المفاجئ عند مريض الخراج يعني غالباً انفتاح Sinus tract أو تحول الخراج لمزمن.",
        tipEn: "Intraoral drainage via a sinus tract relieves intrabony pressure so pain drops sharply.",
        drawCue: "relief"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "pus", RECT.pus, { alpha: 0.8 });
      h2.drawPngPiece(ctx, "parulis", RECT.parulis, { alpha: 0.45 + p * 0.55, filter: `brightness(${1 + p * 0.14}) saturate(${1 + p * 0.25})` });
      const p1 = toPx(0.58, 0.69);
      const p2 = toPx(0.66, 0.46);
      const p3 = toPx(0.68, 0.28);
      if (p > 0.35) {
        h2.drawFlowTrack(ctx, [p1, p2, p3], t, "#2DD4BF", { width: 2.8, pulseCount: 3, showTip: true });
        h2.drawSprayStream(ctx, p3, -Math.PI * 0.42, 0.48, 36 * p, t, "#FDE68A");
      } else {
        h2.drawShockRings(ctx, p1.x, p1.y, t, 28, "#FB7185");
      }
    }
  },

  "p7-t1": {
    topicId: "p7-t1",
    simId: "p7-abscess-rad-histo-sim",
    imageUrl: IMG.p3,
    xrayImageUrl: IMG.xrayAbscess,
    xrayNoteEn: "Early acute abscess shows normal bone or slight PDL thickening; established or exacerbated abscesses show ill-defined patchy radiolucency fading into surrounding bone.",
    xrayNoteIq: "شوف بالأشعة: الخراج السريع الجديد ما يلحق يذوب العظم فتطلع أشعته طبيعية أو بس PDL عريض لكن إذا استمر يظهر سواد مشوش وغير محدد الحدود Ill-defined يتلاشى تدريجياً بالعظم بدون حافة بيضاء حادة.",
    extraImages: { pus: PIECE.pus },
    supportsXray: true,
    imageAlt: "Acute periapical abscess specimen and ill-defined radiolucency radiograph correlation showing pus cavity and resorbed bone",
    hudTitleAr: "الخراج الحاد: الأشعة والنسيج المرضي",
    hudBadgeEn: "Ill-Defined Radiolucency · Zone of Liquefaction",
    interactiveParam: {
      labelAr: "عمر الخراج (جديد سريع ↔ منتكس على آفة قديمة):",
      minLabel: "خراج طازج (سريع)",
      maxLabel: "خراج على آفة مزمنة",
      defaultVal: 50,
      formatReadout: (v) => v < 45
        ? { text: "أشعة طبيعية أو PDL thickening (ضيق الوقت)", tone: "info" }
        : { text: "سواد Ill-defined أو حدود الآفة المزمنة الأصلية", tone: "warn" }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.58, y: 0.67 },
      minR: 0.06,
      maxR: 0.16,
      angleRad: 0.25,
      handleLabel: "وسّع التميع ⤢"
    },
    targets: [
      { id: "t1", labelAr: "منطقة النخر التميعي", titleEn: "Zone of Liquefaction (Pus)", descIq: "بالمجهر وسط الخراج عبارة عن سائل نخر تميعي مليء بالعدلات الحية والميتة والأنقاض.", syncKeywords: ["liquefaction", "neutrophils"], posPct: { x: 58, y: 67 }, color: "#FBBF24" },
      { id: "t2", labelAr: "الجدار الليفي الكثيف", titleEn: "Thick Fibrous Wall with PMNs", descIq: "يحيط بتجويف الخراج جدار ليفي مخترق بكثافة عالية من العدلات المتسللة.", syncKeywords: ["fibrous wall", "infiltrated"], posPct: { x: 67, y: 74 }, color: "#FB7185" },
      { id: "t3", labelAr: "إعادة توجيه حواجز العظم", titleEn: "Trabeculae Reorientation", descIq: "يمتص العظم حول الذروة وتعيد الحواجز العظمية ترتيب نفسها حول الكتلة القيحية.", syncKeywords: ["trabeculae", "resorbed"], posPct: { x: 51, y: 84 }, color: "#38BDF8" }
    ],
    scenarios: [
      {
        id: "sc-rad",
        labelAr: "1. قاعدة الوقت في أشعة الخراج",
        badgeEn: "De Novo vs. Exacerbated Chronic",
        duration: 8,
        focus: { cx: 0.52, cy: 0.62, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 35,
        xraySuggested: true,
        seeIq: "عند تفعيل الأشعة تلاحظ أن السواد حول جذور الطاحن غير منتظم ومشوش الحدود Ill-defined بدون حلقة بيضاء مرسومة.",
        whyIq: "لأن العظم يحتاج أياماً وأسابيع حتى يذوب بنسبة 30 إلى 60% ليظهر بالأشعة فالبداية الحادة تكون أشعتها خادعة وطبيعية.",
        tipIq: "أهم 3 صور شعاعية للخراج الحاد: طبيعية بالبداية · أو PDL thickening + Ill-defined radiolucency · أو شكل الآفة المزمنة السابقة.",
        tipEn: "Abscess Radiograph: Normal (no time for resorption) OR PDL thickening / ill-defined OR outline of original chronic lesion.",
        drawCue: "rad"
      },
      {
        id: "sc-histo",
        labelAr: "2. منطقة التميع والجدار الليفي بالمجهر",
        badgeEn: "Pus Cavity & Resorbed Trabeculae",
        duration: 8,
        focus: { cx: 0.58, cy: 0.68, scale: 1.38 },
        highlightTargetId: "t2",
        defaultParam: 80,
        seeIq: "تحت المجهر نركز على البحيرة الصفراء بالوسط وحولها الجدار الليفي المكتظ بالعدلات وأطراف العظم الممتص.",
        whyIq: "هذا الخليط من العدلات الميتة والحية والبكتيريا هو ما يطلق عليه طبياً قيح (Pus).",
        tipIq: "يميز الخراج مجهرياً عن الورم الحبيبي وجود Zone of liquefactive necrosis مع سيادة العدلات لا البالعات الرغوية.",
        tipEn: "Histology: Zone of liquefaction (dead + viable neutrophils) surrounded by thick fibrous wall + bone resorption.",
        drawCue: "histo"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.clipAnatomy(ctx, () => {
        h2.drawPngPiece(ctx, "pus", RECT.pus, { alpha: 0.55 + p * 0.45, filter: `brightness(${1 + p * 0.15}) saturate(${1 + p * 0.25})` });
        const c = toPx(0.58, 0.68);
        h2.drawShockRings(ctx, c.x, c.y, t, 20 + p * 16, "#FB7185");
      });
      h2.clipXray(ctx, () => {
        if (!st.splitActive) {
          h2.drawFocusAperture(ctx, { x: 0.5, y: 0.65 }, 0.14 + p * 0.05, 0.32);
        }
        const c = toPx(0.5, 0.66);
        h2.drawShockRings(ctx, c.x, c.y, t, 18 + p * 16, "#FBBF24");
        h2.drawOrbitPath(ctx, c.x, c.y, 32 + p * 14, 22 + p * 10, t, { color: "#FB7185" });
      });
    }
  },

  "p7-t2": {
    topicId: "p7-t2",
    simId: "p7-abscess-sequelae-sim",
    imageUrl: IMG.p3,
    extraImages: { pus: PIECE.pus, parulis: PIECE.parulis },
    supportsXray: false,
    imageAlt: "Periapical abscess erupting submucosally as a parulis gum boil nodule on gingiva",
    hudTitleAr: "عواقب الخراج الخمسة والـ Parulis",
    hudBadgeEn: "5 Pathways · Parulis (Gum Boil) · Osteomyelitis",
    interactiveParam: {
      labelAr: "اتجاه انتشار الخراج (الـ 5 مسارات):",
      minLabel: "1. باريولس باللثة",
      maxLabel: "5. التهاب نسيج خلوي / دم",
      defaultVal: 24,
      formatReadout: (v) => {
        if (v < 25) return { text: "1. جيب فموي وكتلة Parulis (Gum boil)", tone: "ok" };
        if (v < 50) return { text: "2. التهاب نخاع العظم Osteomyelitis", tone: "warn" };
        if (v < 75) return { text: "3. ناسور جلدي Cutaneous sinus", tone: "warn" };
        return { text: "4–5. انتشار للدم أو Cellulitis خطير ⚠️", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.58, y: 0.68 },
      p1: { x: 0.72, y: 0.25 },
      handleLabel: "وجه مسار الخراج ↗"
    },
    targets: [
      { id: "t1", labelAr: "كتلة الباريولس Gum Boil", titleEn: "Parulis (Subacute Granulation Tissue)", descIq: "حبة حمراء طرية على اللثة مباشرة عند فتحة الـ Sinus tract مكونة من نسيج حبيبي ملتهب تحت الحاد.", syncKeywords: ["parulis", "gum boil"], posPct: { x: 68, y: 26 }, color: "#FB7185" },
      { id: "t2", labelAr: "فتحة الجيب الفموي", titleEn: "Intraoral Sinus Opening (Painless)", descIq: "عندما ينفجر الجيب داخل الفم يكون غالباً غير مؤلم لأن الضغط داخل العظم قد فرغ.", syncKeywords: ["sinus tract", "not painful"], posPct: { x: 64, y: 40 }, color: "#2DD4BF" },
      { id: "t3", labelAr: "الفراغات النخاعية", titleEn: "Medullary Space → Osteomyelitis", descIq: "إذا امتد القيح أفقياً داخل نخاع العظم بعيداً عن الذروة يسبب التهاب العظم والنقي الخطير.", syncKeywords: ["medullary", "osteomyelitis"], posPct: { x: 84, y: 66 }, color: "#FBBF24" },
      { id: "t4", labelAr: "المستوى اللفافي السطحي", titleEn: "Cutaneous Sinus / Cellulitis", descIq: "قد يثقب القيح جلد الوجه للخارج أو ينتشر بسرعة عبر الأنسجة الرخوة مسبباً Cellulitis.", syncKeywords: ["cutaneous", "cellulitis"], posPct: { x: 58, y: 88 }, color: "#38BDF8" }
    ],
    scenarios: [
      {
        id: "sc-parulis",
        labelAr: "1. تشكل الـ Parulis على اللثة",
        badgeEn: "Parulis (Gum Boil) Formation",
        duration: 8,
        focus: { cx: 0.66, cy: 0.34, scale: 1.38 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "نقرب على الانتفاخ الأحمر فوق اللثة مباشرة وهذا هو الدمل اللثوي Parulis الناتج عن تجمع قيح تحت المخاطية.",
        whyIq: "مهم جداً للامتحان: الباريولس هو كتلة من نسيج حبيبي ملتهب تحت الحاد (Subacutely inflamed granulation tissue) عند فتحة الجيب.",
        tipIq: "تعريف مضمون بالامتحان: Parulis (Gum boil) = Mass of subacutely inflamed granulation tissue عند فتحة الـ Sinus tract.",
        tipEn: "Parulis (Gum boil) = Mass of subacutely inflamed granulation tissue at the intraoral opening of a sinus tract.",
        drawCue: "parulis"
      },
      {
        id: "sc-5paths",
        labelAr: "2. العواقب الخمسة ومخاطر النخاع والدم",
        badgeEn: "Osteomyelitis · Cutaneous · Bacteremia · Cellulitis",
        duration: 8,
        focus: { cx: 0.56, cy: 0.58, scale: 1.05 },
        highlightTargetId: "t3",
        defaultParam: 65,
        seeIq: "مسارات الانتشار تتحرك من بؤرة الخراج بأربعة اتجاهات: للثة أو لنخاع العظم يميناً أو لأسفل الجلد أو للأنسجة اللفافية.",
        whyIq: "دخول القيح للمسافات النخاعية يصنع Osteomyelitis ووصوله للدم يرفع الحرارة وتضخم العقد اللمفاوية.",
        tipIq: "تذكر المسارات الخمسة: Sinus tract/Parulis · Osteomyelitis (medullary) · Cutaneous sinus · Bloodstream · Cellulitis (fascial planes).",
        tipEn: "5 Sequelae: 1) Sinus tract/Parulis 2) Osteomyelitis 3) Cutaneous sinus 4) Bloodstream/fever 5) Cellulitis.",
        drawCue: "5paths"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "pus", RECT.pus, { alpha: 0.85 });
      h2.drawPngPiece(ctx, "parulis", RECT.parulis, { alpha: 0.55 + (1 - p) * 0.45, filter: `brightness(${1 + (1 - p) * 0.14})` });
      const orig = toPx(0.58, 0.68);
      if (p < 0.25) {
        h2.drawFlowTrack(ctx, [orig, toPx(0.68, 0.28)], t, "#FB7185", { width: 2.6, pulseCount: 2, showTip: true });
      } else if (p < 0.5) {
        h2.drawFlowTrack(ctx, [orig, toPx(0.84, 0.66)], t, "#FBBF24", { width: 2.6, pulseCount: 2, showTip: true });
      } else if (p < 0.75) {
        h2.drawFlowTrack(ctx, [orig, toPx(0.58, 0.9)], t, "#38BDF8", { width: 2.6, pulseCount: 2, showTip: true });
      } else {
        h2.drawFlowTrack(ctx, [orig, toPx(0.79, 0.84)], t, "#FB7185", { width: 2.8, pulseCount: 3, showTip: true });
      }
    }
  },

  "p8-t1": {
    topicId: "p8-t1",
    simId: "p8-cellulitis-spread-sim",
    imageUrl: IMG.p4,
    extraImages: { maxThreat: PIECE.maxThreat, submand: PIECE.submand },
    supportsXray: false,
    imageAlt: "Facial anatomical dissection demonstrating maxillary perioral and mandibular facial cellulitis planes",
    hudTitleAr: "التهاب النسيج الخلوي والانتفاخات الثلاثة",
    hudBadgeEn: "Misnomer · Palatal · Perioral (Maxilla) · Facial (Mandible)",
    interactiveParam: {
      labelAr: "نمط الانتشار حسب الفك المصاب:",
      minLabel: "حنكي / حول الفم (علوي)",
      maxLabel: "وجهي (فك سفلي)",
      defaultVal: 70,
      formatReadout: (v) => {
        if (v < 34) return { text: "1. Palatal: اتجاه الإفرازات نحو سقف الحلق", tone: "info" };
        if (v < 68) return { text: "2. Perioral: عضلات فوق الفك العلوي Maxilla", tone: "warn" };
        return { text: "3. Facial: عضلات جانب جسم الفك السفلي Mandible", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.59, y: 0.34 },
      p1: { x: 0.59, y: 0.64 },
      handleLabel: "حرّك منطقة الورم ⇅"
    },
    targets: [
      { id: "t1", labelAr: "التورم حول الفم (الفك العلوي)", titleEn: "Perioral Swelling (Maxilla)", descIq: "تورم الأنسجة الرخوة والعضلات التي تغطي الفك العلوي مع التهاب حاد مؤلم.", syncKeywords: ["Perioral", "maxilla"], posPct: { x: 60, y: 34 }, color: "#FBBF24" },
      { id: "t2", labelAr: "سقف الحلق (التورم الحنكي)", titleEn: "Palatal Swelling (Medial Track)", descIq: "عندما تتجه إفرازات الخراج داخلياً نحو سقف الحلق تظهر قبة متورمة بالحناك.", syncKeywords: ["Palatal", "medially"], posPct: { x: 56, y: 43 }, color: "#38BDF8" },
      { id: "t3", labelAr: "الورم الوجهي (الفك السفلي)", titleEn: "Facial Swelling (Mandibular Body)", descIq: "إصابة الطبقة العضلية فوق جسم الفك السفلي تعطي نفخة واضحة بجانب الوجه.", syncKeywords: ["Facial", "mandibular body"], posPct: { x: 59, y: 63 }, color: "#FB7185" }
    ],
    scenarios: [
      {
        id: "sc-misnomer",
        labelAr: "1. لماذا كلمة Cellulitis تسمية خاطئة؟",
        badgeEn: "Misnomer · Acute Bacterial Infection",
        duration: 8,
        focus: { cx: 0.56, cy: 0.48, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 48,
        seeIq: "تشوف الطبقات العضلية واللفافية على جانبي الفكين العلوي والسفلي وكيف تعبر بينها البكتيريا القيحية.",
        whyIq: "نهاية itis توحي بالتهاب الخلايا نفسها لكنه بالحقيقة عدوى بكتيرية حادة (Staph/Strep) محملة بقيح ينتشر بين الأنسجة.",
        tipIq: "سؤال كلاسيكي: Cellulitis is a MISNOMER لأنها Acute bacterial infection with purulent exudate وليس التهاب خلايا.",
        tipEn: "Misnomer: Not inflammation of cells, but acute bacterial infection (Staph/Strep) with purulent exudate.",
        drawCue: "perioral"
      },
      {
        id: "sc-swelling",
        labelAr: "2. التمييز بين الـ 3 أنماط حسب الفك",
        badgeEn: "Palatal · Perioral · Facial",
        duration: 8,
        focus: { cx: 0.58, cy: 0.56, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "التركيز ينتقل بين الفك العلوي (Perioral) والحنك (Palatal) وجسم الفك السفلي (Facial) لتثبيت الخريطة التشريحية.",
        whyIq: "معرفة العضلات فوق كل فك تحدد مكان الانتفاخ المتوقع عند المريض فالعلوي ينفخ الشفة والخد الأمامي والسفلي ينفخ جانب الوجه.",
        tipIq: "أهم الأسباب: امتداد مباشر لخراج ذروي (الأشيع) وممكن بسبب كسور الفك Jaw fractures.",
        tipEn: "3 Patterns: Palatal (medial) · Perioral (maxilla muscles) · Facial (mandibular body muscles).",
        drawCue: "facial"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      if (p < 0.67) {
        h2.drawPngPiece(ctx, "maxThreat", RECT.maxThreat, { alpha: 0.55 + (1 - p) * 0.4 });
        const pt = toPx(0.6, 0.35);
        h2.drawShockRings(ctx, pt.x, pt.y, t, 24, "#FBBF24");
      } else {
        h2.drawPngPiece(ctx, "submand", RECT.submand, { alpha: 0.5 + p * 0.5, filter: `brightness(${1 + (p - 0.5) * 0.2}) saturate(${1 + p * 0.3})` });
        const pt = toPx(0.59, 0.64);
        h2.drawShockRings(ctx, pt.x, pt.y, t, 26, "#FB7185");
      }
    }
  },

  "p8-t2": {
    topicId: "p8-t2",
    simId: "p8-complications-sim",
    imageUrl: IMG.p4,
    extraImages: { maxThreat: PIECE.maxThreat, submand: PIECE.submand, airway: PIECE.airway },
    supportsXray: false,
    imageAlt: "Deep neck and facial dissection highlighting cavernous sinus pathway, maxillary sinus, submandibular spaces, and airway",
    hudTitleAr: "المضاعفات القاتلة وتهديدات الفكين",
    hudBadgeEn: "Ludwig Angina · Cavernous Sinus · Airway",
    interactiveParam: {
      labelAr: "تهديد الفك العلوي ↔ تهديد الفك السفلي:",
      minLabel: "علوي (جيب أنفي / دماغ)",
      maxLabel: "سفلي (لودفيغ / مجرى الهواء)",
      defaultVal: 82,
      formatReadout: (v) => v < 48
        ? { text: "الفك العلوي: Cavernous sinus thrombosis + التهاب دماغ ⚠️", tone: "warn" }
        : { text: "الفك السفلي: Ludwig angina → اختناق وانسداد مجرى الهواء ⚠️", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.59, y: 0.33 },
      p1: { x: 0.63, y: 0.85 },
      handleLabel: "تفحص الخطر ⇅"
    },
    targets: [
      { id: "t1", labelAr: "الجيب الأنفى الفكي والناسور", titleEn: "Sinusitis & Oroantral Fistula", descIq: "أضراس الفك العلوي قريبة من الجيب الفكي فتخرق قاعه وتفتح قناة بين الفم والجيب.", syncKeywords: ["oroantral", "maxillary sinus"], posPct: { x: 60, y: 34 }, color: "#38BDF8" },
      { id: "t2", labelAr: "مسار الجيب الكهفي الدماغي", titleEn: "Cavernous Sinus Thrombophlebitis", descIq: "العدوى العلوية قد تصعد عبر الأوردة الوجهية للجيوب الكهفية مسببة جلطة والتهاب سحايا قاتل.", syncKeywords: ["Cavernous sinus", "meningitis"], posPct: { x: 56, y: 18 }, color: "#FBBF24" },
      { id: "t3", labelAr: "مسافات خناق لودفيغ الثلاثة", titleEn: "Ludwig Angina (3 Spaces)", descIq: "تغلق بآن واحد مسافات Submental و Submandibular و Sublingual تحت اللسان والفك.", syncKeywords: ["Ludwig", "submandibular"], posPct: { x: 59, y: 63 }, color: "#FB7185" },
      { id: "t4", labelAr: "تورم لسان المزمار والمجرى", titleEn: "Epiglottis Edema & Suffocation", descIq: "الخطر القاتل الفوري في Ludwig angina هو دفع اللسان وتورم لسان المزمار وانسداد التنفس.", syncKeywords: ["epiglottis", "suffocation"], posPct: { x: 64, y: 84 }, color: "#FB7185" }
    ],
    scenarios: [
      {
        id: "sc-ludwig",
        labelAr: "1. تهديد الفك السفلي: خناق لودفيغ",
        badgeEn: "Ludwig Angina → Airway Obstruction",
        duration: 8,
        focus: { cx: 0.6, cy: 0.7, scale: 1.25 },
        highlightTargetId: "t4",
        defaultParam: 85,
        seeIq: "انظر للعدوى الحمراء تحت جسم الفك السفلي وكيف تنزل مباشرة على الحنجرة والقصبة الهوائية بالأسفل.",
        whyIq: "انغلاق المسافات الثلاث (Submental / Submandibular / Sublingual) يرفع اللسان للخلف ويورّم لسان المزمار فتتوقف النفس.",
        tipIq: "أهم مقارنة بالملزمة: Maxillary threat = Brain (Cavernous sinus/meningitis) بينما Mandibular threat = Airway (Ludwig angina).",
        tipEn: "Upper jaw threatens the BRAIN (cavernous sinus/meningitis) · Lower jaw threatens the AIRWAY (Ludwig angina/suffocation).",
        drawCue: "ludwig"
      },
      {
        id: "sc-cavernous",
        labelAr: "2. تهديد الفك العلوي: الدماغ والجيب",
        badgeEn: "Cavernous Sinus & Oroantral Fistula",
        duration: 8,
        focus: { cx: 0.56, cy: 0.3, scale: 1.28 },
        highlightTargetId: "t2",
        defaultParam: 20,
        seeIq: "فوق الأسنان العلوية يقع الجيب الفكي مباشرة وفوقه ممر الأوردة الصاعد نحو قاعدة الجمجمة والجيب الكهفي.",
        whyIq: "عدم وجود صمامات في أوردة الوجه يسمح بانتقال الخثرة البكتيرية للأعلى وإحداث عمى أو التهاب دماغ وسحايا.",
        tipIq: "العدوى من الأسنان العلوية قد تسبب Maxillary sinusitis أو Oroantral fistula أو Cavernous sinus thrombophlebitis.",
        tipEn: "Maxillary complications: Maxillary sinusitis · Oroantral fistula · Cavernous sinus thrombophlebitis · Brain abscess/meningitis.",
        drawCue: "brain"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      if (p < 0.5) {
        h2.drawPngPiece(ctx, "maxThreat", RECT.maxThreat, { alpha: 0.85 });
        const p1 = toPx(0.6, 0.36);
        const p2 = toPx(0.56, 0.16);
        h2.drawFlowTrack(ctx, [p1, p2], t, "#FBBF24", { width: 2.8, pulseCount: 3, showTip: true });
        h2.drawShockRings(ctx, p2.x, p2.y, t, 22, "#FB7185");
      } else {
        h2.drawPngPiece(ctx, "submand", RECT.submand, { alpha: 0.9 });
        h2.drawPngPiece(ctx, "airway", RECT.airway, { alpha: 0.5 + 0.5 * p, filter: `brightness(${1 + p * 0.14})` });
        const p1 = toPx(0.59, 0.62);
        const p2 = toPx(0.64, 0.85);
        h2.drawFlowTrack(ctx, [p1, p2], t, "#FB7185", { width: 3, pulseCount: 3, showTip: true });
        h2.drawShockRings(ctx, p2.x, p2.y, t, 26, "#FB7185");
      }
    }
  },

  "p8-t3": {
    topicId: "p8-t3",
    simId: "p8-treatment-sim",
    imageUrl: IMG.p4,
    extraImages: { submand: PIECE.submand, airway: PIECE.airway },
    supportsXray: false,
    imageAlt: "Anatomical surgical drainage zones and systemic criteria for antibiotics in cellulitis",
    hudTitleAr: "بروتوكول علاج التهاب النسيج الخلوي والمآل",
    hudBadgeEn: "Drainage + Remove Focus · Antibiotic Rule",
    interactiveParam: {
      labelAr: "حالة المريض المناعية والأعراض الجهازية:",
      minLabel: "مريض سليم + ورم موضعي",
      maxLabel: "سكري / حمى + تورم منتشر",
      defaultVal: 68,
      formatReadout: (v) => v < 50
        ? { text: "مريض سليم وموضعي: تصريف فقط (لا مضاد حيوي)", tone: "ok" }
        : { text: "علامات جهازية أو مناعة ضعيفة: تصريف + Antibiotics ✓", tone: "warn" }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.48, y: 0.62 },
      p1: { x: 0.72, y: 0.62 },
      handleLabel: "قيّم الحاجة للمضاد ⇄"
    },
    targets: [
      { id: "t1", labelAr: "بؤرة السن المسبب", titleEn: "Removal of Focus (RCT / Extraction)", descIq: "أول خطوة أساسية هي إزالة سبب العدوى بفتح القناة أو قلع السن المتضرر.", syncKeywords: ["removal of the focus", "drainage"], posPct: { x: 60, y: 49 }, color: "#2DD4BF" },
      { id: "t2", labelAr: "التصريف الجراحي للقيح", titleEn: "Surgical Incision & Drainage", descIq: "فتح المسافات المصابة لتفريغ القيح وتخفيف الضغط عن مجرى الهواء والعضلات.", syncKeywords: ["drainage", "treatment"], posPct: { x: 59, y: 63 }, color: "#38BDF8" },
      { id: "t3", labelAr: "القاعدة الذهبية للمضاد الحيوي", titleEn: "When Antibiotics Are Indicated", descIq: "تُعطى فقط لضعاف المناعة (مثل مرضى السكري) أو عند وجود حمى وتورم منتشر يهدد المساحات.", syncKeywords: ["antibiotics", "diabetic"], posPct: { x: 64, y: 80 }, color: "#FBBF24" }
    ],
    scenarios: [
      {
        id: "sc-drain",
        labelAr: "1. التصريف وإزالة البؤرة أولاً",
        badgeEn: "Drainage & Source Removal First",
        duration: 8,
        focus: { cx: 0.59, cy: 0.58, scale: 1.25 },
        highlightTargetId: "t2",
        defaultParam: 35,
        seeIq: "الحزمة العلاجية تتجه من بؤرة السن لتفتح مخرج تصريف من المسافة تحت الفك نحو الخارج فتريح الأنسجة.",
        whyIq: "إعطاء الدواء مع إبقاء القيح محبوساً والسن متعفناً يفشل لأن القاعدة الجراحية الأولى هي Drainage + Remove the source.",
        tipIq: "الركن الأول في علاج الخراج والتهاب النسيج الخلوي هو التصريف وإزالة البؤرة (فتح القناة أو القلع).",
        tipEn: "Primary Treatment: Drainage + removal of infectious focus (RCT or extraction) · Good prognosis once controlled.",
        drawCue: "drainage"
      },
      {
        id: "sc-abx",
        labelAr: "2. متى نكتب Antibiotics بالوصفة؟",
        badgeEn: "Compromised Host or Systemic Signs",
        duration: 8,
        focus: { cx: 0.6, cy: 0.68, scale: 1.2 },
        highlightTargetId: "t3",
        defaultParam: 82,
        seeIq: "عند تفعيل حالة الخطر العالي تضاء مساحات الرقبة ومجرى الهواء كإشارة لوجوب تدخل المضادات الحيوية الجهازية فوراً.",
        whyIq: "مريض السكري أو من لديه حمى وتورم منتشر لا تكفيه إجراءات الفم لوحدها لحماية جسمه من التسمم والاختناق.",
        tipIq: "مصيدة امتحان مهمة: لا توصف Antibiotics لمريض سليم بخراج موضعي صغير بلا أعراض جهازية!",
        tipEn: "Antibiotics indicated ONLY for compromised patients (diabetic) OR systemic manifestations / spreading fascial infection.",
        drawCue: "abx"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "submand", RECT.submand, { alpha: 0.4 + p * 0.55 });
      const p1 = toPx(0.6, 0.49);
      const p2 = toPx(0.59, 0.64);
      const p3 = toPx(0.5, 0.72);
      h2.drawFlowTrack(ctx, [p1, p2, p3], t, p >= 0.5 ? "#FBBF24" : "#2DD4BF", { width: 2.6, pulseCount: 2, showTip: true });
      if (p >= 0.5) {
        h2.drawPngPiece(ctx, "airway", RECT.airway, { alpha: 0.65 });
      }
    }
  },

  "p9-t1": {
    topicId: "p9-t1",
    simId: "p9-cyst-expansion-sim",
    imageUrl: IMG.p5,
    extraImages: { cystCavity: PIECE.cystCavity, bulge: PIECE.bulge },
    supportsXray: false,
    imageAlt: "Mandibular radicular cyst showing cortical bone thinning and bluish fluctuant bulge",
    hudTitleAr: "الكيس الجذري: الانتشار والتمدد العظمي",
    hudBadgeEn: "5 mm/yr · 60% Anterior Maxilla · Egg-Shell Crackling",
    interactiveParam: {
      labelAr: "مراحل نمو الكيس وتمدد الصفيحة القشرية:",
      minLabel: "عظم صلب مغلق",
      maxLabel: "تمدد مائل للزرقة (Fluctuant)",
      defaultVal: 74,
      formatReadout: (v) => {
        if (v < 35) return { text: "نمو صامت (~5 mm/year) داخل العظم", tone: "info" };
        if (v < 70) return { text: "Egg-shell crackling & Oil-can bottoming", tone: "warn" };
        return { text: "تآكل القشرة → انتفاخ أزرق متموج (Fluctuant)", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.625, y: 0.53 },
      minR: 0.08,
      maxR: 0.19,
      angleRad: -0.7,
      handleLabel: "كبّر الكيس ⤢"
    },
    targets: [
      { id: "t1", labelAr: "التجويف الكيسي والسائل الأصفر", titleEn: "Cyst Growth (~5 mm/year)", descIq: "أكثر أكياس الفكين شيوعاً يكبر ببطء بمعدل 5 ملم سنوياً وبأغلب الحالات في ذروة العمر 20 إلى 60 سنة.", syncKeywords: ["5 mm", "20–60"], posPct: { x: 63, y: 54 }, color: "#FBBF24" },
      { id: "t2", labelAr: "القبة الزرقاء الرخوة", titleEn: "Bluish Fluctuant Swelling", descIq: "بعد ذوبان القشرة العظمية تماماً يظهر انتفاخ متموج بلون أزرق لأن السائل الكيسي يشف من تحت الغشاء.", syncKeywords: ["bluish", "fluctuant"], posPct: { x: 66, y: 31 }, color: "#38BDF8" },
      { id: "t3", labelAr: "حافة قشرة العظم المرققة", titleEn: "Egg-Shell Crackling / Oil-Can", descIq: "أثناء ترقق العظم القشري يشعر الطبيب بطقطقة قشر البيض أو ارتداد قاع علبة الزيت عند الضغط.", syncKeywords: ["egg-shell", "oil-can"], posPct: { x: 75, y: 40 }, color: "#2DD4BF" },
      { id: "t4", labelAr: "السن غير الحي المجاور", titleEn: "Non-Vital Causative Tooth", descIq: "السن المجاور متموت ولا يستجيب لاختبارات الحيوية وهو المصدر الأصلي الذي أطلق تكاثر مالاسيز.", syncKeywords: ["non-vital", "anterior maxilla"], posPct: { x: 47, y: 31 }, color: "#FB7185" }
    ],
    scenarios: [
      {
        id: "sc-crack",
        labelAr: "1. ظاهرة قشر البيض وعلبة الزيت",
        badgeEn: "Egg-Shell Crackling & Oil-Can Bottoming",
        duration: 8,
        focus: { cx: 0.64, cy: 0.44, scale: 1.3 },
        highlightTargetId: "t3",
        defaultParam: 54,
        seeIq: "الكرة الزجاجية الصفراء تضغط من الداخل على القبة العلوية فترقق العظم حتى يصير بسمك قشرة البيض.",
        whyIq: "هذا التدرج بالجس هو جوهرة التشخيص السريري: بالبداية عظم صلب ثم طقطقة قشر البيض (Crackling) ثم ارتداد مرن (Oil-can) ثم تموج.",
        tipIq: "أرقام ذهبية: العمر الشائع 20–60 · نسبة الذكور أكبر · معدل النمو 5 mm/year · الأشيع بالأمامي العلوي 60%.",
        tipEn: "Radicular Cyst: Most common jaw cyst · 60% anterior maxilla · ~5 mm/year · Egg-shell crackling → Bluish fluctuant.",
        drawCue: "expand"
      },
      {
        id: "sc-blue",
        labelAr: "2. ذوبان القشرة والانتفاخ الأزرق",
        badgeEn: "Bone Destruction → Bluish Swelling",
        duration: 8,
        focus: { cx: 0.66, cy: 0.36, scale: 1.4 },
        highlightTargetId: "t2",
        defaultParam: 90,
        seeIq: "انظر للقبة الزرقاء المتورمة فوق حافة الفك بعد ما اختفى العظم القشري بالكامل وبقي الغشاء المخاطي المشدود.",
        whyIq: "اللون الأزرق المموج علامة أن العظم تحت اللثة تآكل تماماً وصرت تجس سائل الكيس مباشرة.",
        tipIq: "إذا التهب الكيس ثانوياً قد يمتص جذور الأسنان المجاورة أو يحركها ويسبب ألماً.",
        tipEn: "Complete cortical erosion produces a bluish fluctuant swelling; secondary infection causes pain.",
        drawCue: "blue"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "cystCavity", RECT.cystCavity, { alpha: 0.6 + p * 0.4, filter: `brightness(${0.95 + p * 0.14})` });
      h2.drawPngPiece(ctx, "bulge", RECT.bulge, { alpha: Math.max(0, (p - 0.35) * 1.5), filter: `saturate(${1 + p * 0.3})` });
      const c = toPx(0.635, 0.57);
      h2.drawOrbitPath(ctx, c.x, c.y, 26 + p * 32, 24 + p * 30, t, { color: p > 0.65 ? "#38BDF8" : "#FBBF24" });
      h2.drawShockRings(ctx, c.x, c.y, t, 22 + p * 18, p > 0.65 ? "#38BDF8" : "#FBBF24");
    }
  },

  "p9-t2": {
    topicId: "p9-t2",
    simId: "p9-cyst-rad-sim",
    imageUrl: IMG.p5,
    xrayImageUrl: IMG.xray,
    xrayNoteEn: "Sharply demarcated round/oval radiolucency surrounded by a thin radiopaque margin continuous with the lamina dura; cannot definitively exclude granuloma by X-ray alone.",
    xrayNoteIq: "شوف بالأشعة: السواد هنا مرسوم مثل الدائرة النظيفة وحوله خط أبيض رفيع متصل مع الـ Lamina dura للسن المتموت لكن تذكر دائماً أن الأشعة لوحدها ما تفرق قاطعاً عن الورم الحبيبي!",
    extraImages: { cystCavity: PIECE.cystCavity, bulge: PIECE.bulge },
    supportsXray: true,
    imageAlt: "Mandibular radicular cyst specimen paired with periapical radiograph showing sharply demarcated round radiolucency with white radiopaque cortex rim",
    hudTitleAr: "أنواع الكيس والأشعة السينية",
    hudBadgeEn: "Residual (~20%) · Lateral · Radiopaque Rim",
    interactiveParam: {
      labelAr: "سمك الحافة البيضاء ووضوح الكيس بالأشعة:",
      minLabel: "ورم حبيبي مشكوك فيه",
      maxLabel: "حافة بيضاء مرسومة (Cyst)",
      defaultVal: 84,
      formatReadout: (v) => v < 45
        ? { text: "حدود متداخلة قد تشبه الورم الحبيبي", tone: "info" }
        : { text: "دائرة سوداء محددة + حافة بيضاء (Radiopaque margin)", tone: "ok" }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.56, y: 0.62 },
      minR: 0.06,
      maxR: 0.14,
      angleRad: -0.5,
      handleLabel: "حدّد الإطار ⤢"
    },
    targets: [
      { id: "t1", labelAr: "الحافة البيضاء المتصلة", titleEn: "Thin Radiopaque Margin (Cortex)", descIq: "يميز الكيس بالأشعة خط أبيض رفيع يطوق السواد ويتصل بالصفيحة القاسية للسن المصاب.", syncKeywords: ["radiopaque", "lamina dura"], posPct: { x: 43, y: 69 }, color: "#2DD4BF" },
      { id: "t2", labelAr: "التجويف الدائري المحدد", titleEn: "Well-Circumscribed Radiolucency", descIq: "منطقة شفافة للأشعة بيضاوية أو مدورة واضحة الحدود وعادةً أكبر من سنتيمتر واحد.", syncKeywords: ["well-circumscribed", "oval"], posPct: { x: 54, y: 63 }, color: "#FBBF24" },
      { id: "t3", labelAr: "موقع الكيس المتبقي (~20%)", titleEn: "Residual Radicular Cyst (~20%)", descIq: "إذا قُلع السن ونسينا الكيس بالعظم يبقى ويكبر كـ Residual cyst ويشكل قرابة 20% من الأكياس الجذرية.", syncKeywords: ["Residual", "20%"], posPct: { x: 64, y: 58 }, color: "#FB7185" },
      { id: "t4", labelAr: "القناة الجانبية (الكيس الجانبي)", titleEn: "Lateral Radicular Cyst (Rare)", descIq: "نوع نادر يظهر على جانب الجذر بدل الذروة بسبب خروج الالتهاب من قناة جانبية إضافية.", syncKeywords: ["Lateral", "accessory"], posPct: { x: 46, y: 47 }, color: "#38BDF8" }
    ],
    scenarios: [
      {
        id: "sc-rim",
        labelAr: "1. الحافة البيضاء والحدود الدائرية",
        badgeEn: "Well-Circumscribed + Radiopaque Rim",
        duration: 8,
        focus: { cx: 0.56, cy: 0.6, scale: 1.18 },
        highlightTargetId: "t1",
        defaultParam: 85,
        xraySuggested: true,
        seeIq: "الحلقة البيضاء الدقيقة المرسومة حول الدائرة السوداء عند جذر الطاحن تلمع بوضوح وتتصل بجدران السنخ وتطابق الكبسولة التشريحية.",
        whyIq: "النمو البطيء للكيس يسمح للعظم المحيط ببناء قشرة تفاعلية رفيعة حوله لكن مع ذلك يظل الفحص المجهري هو الحاسم.",
        tipIq: "مصيدة: في حالة Residual cyst يبقى الكيس داخل عظم فك بلا أسنان بعد قلع السن بنسبة ~20% من الحالات!",
        tipEn: "Residual cyst (~20%): persists after tooth extraction · Lateral cyst: rare along side of root via accessory canal.",
        drawCue: "rim"
      },
      {
        id: "sc-variants",
        labelAr: "2. الكيس المتبقي والجانبي",
        badgeEn: "Residual vs. Lateral Radicular Cyst",
        duration: 8,
        focus: { cx: 0.54, cy: 0.55, scale: 1.12 },
        highlightTargetId: "t3",
        defaultParam: 55,
        xraySuggested: true,
        seeIq: "قارن بين موقع الذروة وموقع الجانب للجذر (Lateral) وموقع الفراغ بعد القلع (Residual).",
        whyIq: "السن المقلوع لا ينهي الكيس إذا لم يُجرف سنخه بل يستمر الكيس بالبقاء والازدياد بشكل صامت.",
        tipIq: "لا يمكن التفريق القاطع بالأشعة بين Granuloma و Radicular cyst ولكن كلما زاد القطر وظهرت الحافة البيضاء رجح الكيس.",
        tipEn: "Radiograph cannot definitively exclude granuloma; biopsy/histology gives the final confirmation.",
        drawCue: "variants"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.clipAnatomy(ctx, () => {
        h2.drawPngPiece(ctx, "cystCavity", RECT.cystCavity, { alpha: 0.65 + p * 0.35, filter: `brightness(${0.96 + p * 0.12})` });
        const ca = toPx(0.635, 0.57);
        h2.drawOrbitPath(ctx, ca.x, ca.y, 44 + p * 12, 42 + p * 12, t, { color: "#2DD4BF" });
      });
      h2.clipXray(ctx, () => {
        const cxr = toPx(0.495, 0.68);
        h2.drawOrbitPath(ctx, cxr.x, cxr.y, 38 + p * 12, 36 + p * 12, t, { color: "#2DD4BF" });
        h2.drawShockRings(ctx, cxr.x, cxr.y, t, 20 + p * 14, "#38BDF8");
      });
    }
  },

  "p10-t1": {
    topicId: "p10-t1",
    simId: "p10-cyst-histo-sim",
    imageUrl: IMG.p5,
    extraImages: { cystCavity: PIECE.cystCavity, bulge: PIECE.bulge },
    supportsXray: false,
    imageAlt: "Radicular cyst specimen demonstrating lumen contents, epithelial lining, and fibrous capsule",
    hudTitleAr: "مجهر الكيس الجذري وأجسام راشتون",
    hudBadgeEn: "Stratified Squamous · Rushton (10%) · Cholesterol",
    interactiveParam: {
      labelAr: "تفحص طبقات جدار الكيس (من الداخل للخارج):",
      minLabel: "1. التجويف والسائل",
      maxLabel: "3. الكبسولة والكوليسترول",
      defaultVal: 55,
      formatReadout: (v) => {
        if (v < 35) return { text: "المركز (Lumen): سائل + حطام خلايا + Hemosiderin", tone: "info" };
        if (v < 70) return { text: "البطانة: Stratified squamous + Rushton bodies (10%)", tone: "ok" };
        return { text: "الجدار الليفي: Cholesterol clefts + خلايا عملاقة", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.625, y: 0.54 },
      minR: 0.05,
      maxR: 0.16,
      angleRad: 0.3,
      handleLabel: "تفحّص الطبقات ⤢"
    },
    targets: [
      { id: "t1", labelAr: "السائل المركزي والهيموسيديرين", titleEn: "Lumen Fluid, Debris & Hemosiderin", descIq: "داخل تجويف الكيس يوجد سائل وحطام خلايا وقد تظهر كريات دم حمراء نازفة وصبغة الهيموسيديرين.", syncKeywords: ["lumen", "hemosiderin"], posPct: { x: 63, y: 54 }, color: "#FBBF24" },
      { id: "t2", labelAr: "البطانة الحرشفية وأجسام راشتون", titleEn: "Stratified Squamous & Rushton Bodies (10%)", descIq: "بطانة طلائية حرشفية مطبقة تحتوي في 10% على أجسام راشتون الوردية الهلالية أو الخطية.", syncKeywords: ["stratified squamous", "Rushton"], posPct: { x: 54, y: 53 }, color: "#FB7185" },
      { id: "t3", labelAr: "الكبسولة الليفية وشقوق الكوليسترول", titleEn: "Fibrous Capsule & Cholesterol Clefts", descIq: "جدار ليفي خارجي ممتلئ بخلايا الالتهاب المزمن وشقوق الكوليسترول المحاطة بخلايا عملاقة.", syncKeywords: ["fibrous capsule", "cholesterol clefts"], posPct: { x: 71, y: 56 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-rushton",
        labelAr: "1. البطانة الطلائية وأجسام راشتون 10%",
        badgeEn: "Rushton Hyaline Bodies (10%)",
        duration: 8,
        focus: { cx: 0.62, cy: 0.54, scale: 1.38 },
        highlightTargetId: "t2",
        defaultParam: 52,
        seeIq: "الحافة الداخلية الوردية اللامعة حول السائل الأصفر تمثل البطانة الطلائية الحرشفية المطبقة التي تختبئ داخلها أجسام راشتون.",
        whyIq: "أجسام راشتون مميزة جداً شكلاً (عديمة البنية ووردية وهلالية أو خطية) وتظهر في 3 أكياس رئيسية بالامتحان.",
        tipIq: "أهم 3 أكياس تظهر فيها Rushton bodies بنسبة ~10%: Radicular + Dentigerous + Odontogenic keratocyst (OKC)!",
        tipEn: "Rushton Hyaline Bodies (~10%): Amorphic eosinophilic linear/crescent structures in Radicular, Dentigerous & OKC.",
        drawCue: "lining"
      },
      {
        id: "sc-clefts",
        labelAr: "2. شقوق الكوليسترول والهيموسيديرين",
        badgeEn: "Cholesterol Clefts & Hemosiderin",
        duration: 8,
        focus: { cx: 0.65, cy: 0.55, scale: 1.25 },
        highlightTargetId: "t3",
        defaultParam: 85,
        seeIq: "الحلقة الخارجية السميكة تحيط بالتجويف وتحوي شقوق الكوليسترول وخلايا عملاقة وصبغة صدأ الدم (Hemosiderin).",
        whyIq: "نزف الأوعية الدقيقة داخل الكبسولة يترك كريات دم حمراء متحللة تعطي صبغة الهيموسيديرين البنية.",
        tipIq: "فرّق للأبد: Russell bodies في خلايا البلازما للورم الحبيبي بينما Rushton bodies في البطانة الطلائية للكيس!",
        tipEn: "Histology: Stratified squamous lining · Fibrous wall with chronic infiltrate · Cholesterol clefts + giant cells · RBCs & hemosiderin.",
        drawCue: "capsule"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "cystCavity", RECT.cystCavity, { alpha: 0.85 });
      const c = toPx(0.625, 0.535);
      const r = 24 + p * 38;
      h2.drawOrbitPath(ctx, c.x, c.y, r, r * 0.96, t, { color: p < 0.35 ? "#FBBF24" : p < 0.7 ? "#FB7185" : "#2DD4BF" });
    }
  },

  "p10-t2": {
    topicId: "p10-t2",
    simId: "p10-cyst-treatment-sim",
    imageUrl: IMG.p5,
    extraImages: { cystCavity: PIECE.cystCavity, bulge: PIECE.bulge },
    supportsXray: false,
    imageAlt: "Radicular cyst surgical enucleation, apicoectomy, and tooth extraction decision pathways",
    hudTitleAr: "خطة علاج الكيس الجذري والفحص النسيجي",
    hudBadgeEn: "RCT · Apicoectomy + Enucleation · Biopsy",
    interactiveParam: {
      labelAr: "خيار العلاج حسب حجم الكيس وقابلية حفظ السن:",
      minLabel: "كيس صغير (حشوة جذر)",
      maxLabel: "كيس كبير / سن تالف (قلع وتجريف)",
      defaultVal: 54,
      formatReadout: (v) => {
        if (v < 35) return { text: "سن قابل للترميم + كيس صغير → RCT فقط", tone: "ok" };
        if (v < 72) return { text: "استمرار الكيس → Apicoectomy + Enucleation", tone: "info" };
        return { text: "سن غير قابل للحفظ → قلع وتجريف + Biopsy ✓", tone: "warn" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.46, y: 0.28 },
      p1: { x: 0.65, y: 0.56 },
      handleLabel: "اختر التدخل ↘"
    },
    targets: [
      { id: "t1", labelAr: "حشوة الجذر للسن القابل للحفظ", titleEn: "Endodontic Therapy (Restorable)", descIq: "إذا كان السن يستحق الحفظ والكيس صغيراً نبدأ بعلاج العصب ومراقبة تقلص الكيس.", syncKeywords: ["endodontic", "restorable"], posPct: { x: 47, y: 31 }, color: "#2DD4BF" },
      { id: "t2", labelAr: "استئصال الكيس وقطع الذروة", titleEn: "Apicoectomy & Enucleation", descIq: "إذا فشل التقلص أو كان الكيس كبيراً والسن قابلاً للحفظ نستأصل الكيس مع قطع ذروة الجذر.", syncKeywords: ["enucleation", "apicoectomy"], posPct: { x: 54, y: 53 }, color: "#38BDF8" },
      { id: "t3", labelAr: "القلع والتجريف والفحص النسيجي", titleEn: "Extraction + Curettage + Histology", descIq: "السن غير القابل للترميم يُقلع مع تجريف الكيس وإرساله للفحص المجهري لاستبعاد الآفات الأخرى.", syncKeywords: ["extraction", "histopathological"], posPct: { x: 64, y: 54 }, color: "#FB7185" }
    ],
    scenarios: [
      {
        id: "sc-enuc",
        labelAr: "1. حفظ السن وقطع الذروة (Enucleation)",
        badgeEn: "Restorable Tooth → RCT or Apicoectomy",
        duration: 8,
        focus: { cx: 0.56, cy: 0.46, scale: 1.2 },
        highlightTargetId: "t2",
        defaultParam: 55,
        seeIq: "الحركة الجراحية تبدأ بقطع الطرف السفلي من جذر السن وتجريف الكيس بالكامل مع إبقاء التاج والسن بالوظيفة.",
        whyIq: "الكيس الحقيقي ذو البطانة الكاملة قد لا ينكمش بالعصب فقط فجراحة الـ Enucleation تزيل الكيس والذروة معاً.",
        tipIq: "القاعدة الجراحية: كل كيس مستأصل يجب إرساله للفحص النسيجي (Histopathological exam) للتأكد أنه ليس OKC أو ورماً!",
        tipEn: "Rule: Any removed cyst specimen MUST be sent for histopathological examination to confirm diagnosis.",
        drawCue: "enuc"
      },
      {
        id: "sc-extract",
        labelAr: "2. القلع والتجريف للسن غير القابل للترميم",
        badgeEn: "Non-Restorable → Extraction & Curettage",
        duration: 8,
        focus: { cx: 0.58, cy: 0.52, scale: 1.15 },
        highlightTargetId: "t3",
        defaultParam: 90,
        seeIq: "إذا تُرك الكيس بعد القلع بلا تجريف يتحول إلى Residual cyst ولذلك يجب تنظيف السنخ بالكامل.",
        whyIq: "هدفنا إزالة البطانة الطلائية بأكملها حتى لا ينمو كيس متبقٍ في العظم بعد شفاء اللثة.",
        tipIq: "تذكر: 3 طرق للعلاج: RCT إذا صغيراً · Apicoectomy + Enucleation إذا استمر · Extraction + Curettage للسن التالف.",
        tipEn: "Treatment options: 1) Endodontic therapy 2) Apicoectomy & enucleation 3) Extraction & curettage + biopsy.",
        drawCue: "extract"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      h2.drawPngPiece(ctx, "cystCavity", RECT.cystCavity, { alpha: 0.65 + (1 - p) * 0.35, filter: `brightness(${1 + (1 - p) * 0.12})` });
      const apex = toPx(0.49, 0.53);
      const cav = toPx(0.635, 0.57);
      const r = p > 0.4 ? Math.max(18, 52 - (p - 0.4) * 52) : 52;
      h2.drawOrbitPath(ctx, cav.x, cav.y, r, r * 0.95, t, { color: p < 0.35 ? "#2DD4BF" : "#38BDF8" });
      h2.drawFlowTrack(ctx, [apex, cav], t, p < 0.35 ? "#2DD4BF" : "#38BDF8", { width: 2.5, pulseCount: 2 });
    }
  },

  "p11-t1": {
    topicId: "p11-t1",
    simId: "p11-clinical-xray-matrix-sim",
    imageUrl: IMG.xray,
    extraImages: {},
    supportsXray: false,
    imageAlt: "Master radiographic comparison across acute apical periodontitis, abscess, granuloma, and radicular cyst",
    hudTitleAr: "المصفوفة السريرية والشعاعية للآفات الأربع",
    hudBadgeEn: "Pain & X-Ray Matrix · AAP · Abscess · Granuloma · Cyst",
    interactiveParam: {
      labelAr: "قارن بين الآفات الأربع بالألم والأشعة (1 إلى 4):",
      minLabel: "1. التهاب حاد AAP",
      maxLabel: "4. كيس جذري Cyst",
      defaultVal: 82,
      formatReadout: (v) => {
        if (v < 26) return { text: "AAP: ألم قرع حاد جداً | أشعة طبيعية أو PDL عريض", tone: "info" };
        if (v < 52) return { text: "Abscess: ألم نابض وحمى | أشعة Ill-defined", tone: "warn" };
        if (v < 78) return { text: "Granuloma: بلا ألم | فقدان Lamina dura", tone: "ok" };
        return { text: "Radicular Cyst: تمدد وطقطقة | دائرة + حافة بيضاء", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "line",
      p0: { x: 0.25, y: 0.7 },
      p1: { x: 0.65, y: 0.7 },
      handleLabel: "بدّل الآفة بالأشعة ⇄"
    },
    targets: [
      { id: "t1", labelAr: "التهاب الذروة الحاد (AAP)", titleEn: "AAP: Exquisite Pain / Normal PDL", descIq: "ألم شديد عند القرع وأشعة طبيعية أو توسع خفيف بالـ PDL عند القمة.", syncKeywords: ["Acute Apical Periodontitis", "percussion"], posPct: { x: 33, y: 69 }, color: "#38BDF8" },
      { id: "t2", labelAr: "الخراج الذروي الحاد", titleEn: "Abscess: Throbbing / Ill-Defined", descIq: "ألم نابض مع ارتفاع السن وحمى وأشعة مشوشة الحدود أو طبيعية في السريع.", syncKeywords: ["Abscess", "ill-defined"], posPct: { x: 42, y: 64 }, color: "#FB7185" },
      { id: "t3", labelAr: "الورم الحبيبي الذروي", titleEn: "Granuloma: Asymptomatic / No Lamina Dura", descIq: "بلا ألم عادةً وأشعة متفاوتة الحجم مع فقدان الصفيحة القاسية Lamina dura.", syncKeywords: ["Granuloma", "lamina dura"], posPct: { x: 54, y: 65 }, color: "#FBBF24" },
      { id: "t4", labelAr: "الكيس الجذري (حافة بيضاء)", titleEn: "Cyst: Crackling / Radiopaque Margin", descIq: "تمدد عظمي وطقطقة قشر البيض وسواد محدد بدقة مع حافة بيضاء محيطية.", syncKeywords: ["Radicular Cyst", "circumscribed"], posPct: { x: 49, y: 74 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-matrix1",
        labelAr: "1. فرق الألم: الحاد المؤلم مقابل المزمن الصامت",
        badgeEn: "Symptomatic vs. Asymptomatic",
        duration: 8,
        focus: { cx: 0.45, cy: 0.62, scale: 1.15 },
        highlightTargetId: "t1",
        defaultParam: 20,
        seeIq: "قارن بين الجانب الأيسر السليم ظاهرياً (مثل AAP المبكر) وبين التطور إلى دائرة واضحة في الوسط.",
        whyIq: "هذا الجدول بالمحاضرة يختصر الأسئلة السريرية: وجع وحمى = حاد (AAP / Abscess) وساكت أو تمدد عظمي = مزمن (Granuloma / Cyst).",
        tipIq: "الكيس الجذري يضيف للأشعة علامة Sharply circumscribed + Radiopaque margin وللسريريات Cortical expansion (crackling).",
        tipEn: "Pain: AAP (percussion) & Abscess (throbbing/extrusion) vs. Granuloma & Cyst (asymptomatic / crackling expansion).",
        drawCue: "matrix1"
      },
      {
        id: "sc-matrix2",
        labelAr: "2. التدرج الشعاعي من اليسار لليمين",
        badgeEn: "Radiographic Matrix",
        duration: 8,
        focus: { cx: 0.49, cy: 0.66, scale: 1.28 },
        highlightTargetId: "t4",
        defaultParam: 88,
        seeIq: "انظر للانتقال الشعاعي الدقيق من الضاحك السليم على اليسار إلى الكيس المحدد بحافة بيضاء واضحة في الوسط.",
        whyIq: "كلما طالت مدة الالتهاب ازداد فقدان العظم وضوحاً حتى يتشكل السواد الدائري المبطن بالكيس.",
        tipIq: "احفظ كلمات الجدول بالأشعة: AAP (Normal/PDL) · Abscess (Ill-defined) · Granuloma (Loss of lamina dura) · Cyst (Radiopaque margin).",
        tipEn: "Radiograph: AAP (normal/widened PDL) · Abscess (ill-defined) · Granuloma (loss of lamina dura) · Cyst (radiopaque rim).",
        drawCue: "matrix2"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      if (p < 0.26) {
        h2.drawRegionFilter(ctx, RECT.xrayNormal, "contrast(1.18) brightness(1.06)", { radiusPx: 22, alpha: 0.85, tint: "rgba(56,189,248,0.12)" });
        const c = toPx(0.325, 0.68);
        h2.drawOrbitPath(ctx, c.x, c.y, 18, 22, t, { color: "#38BDF8" });
        h2.drawShockRings(ctx, c.x, c.y, t, 18, "#38BDF8");
      } else if (p < 0.52) {
        const c = toPx(0.495, 0.67);
        h2.drawOrbitPath(ctx, c.x, c.y, 34, 26, t, { color: "#FB7185" });
        h2.drawShockRings(ctx, c.x, c.y, t, 26, "#FB7185");
      } else if (p < 0.78) {
        const c = toPx(0.495, 0.67);
        h2.drawOrbitPath(ctx, c.x, c.y, 38, 34, t, { color: "#FBBF24" });
        h2.drawShockRings(ctx, c.x, c.y, t, 26, "#FBBF24");
      } else {
        h2.drawRegionFilter(ctx, RECT.xrayCyst, "contrast(1.22) brightness(1.08)", { radiusPx: 28, alpha: 0.85, tint: "rgba(45,212,191,0.12)" });
        const c = toPx(0.495, 0.68);
        h2.drawOrbitPath(ctx, c.x, c.y, 40, 38, t, { color: "#2DD4BF" });
        h2.drawShockRings(ctx, c.x, c.y, t, 30, "#2DD4BF");
      }
    }
  },

  "p11-t2": {
    topicId: "p11-t2",
    simId: "p11-histo-matrix-sim",
    imageUrl: IMG.p5,
    extraImages: { cystCavity: PIECE.cystCavity, bulge: PIECE.bulge },
    supportsXray: false,
    imageAlt: "Master histopathology synthesis comparing neutrophil exudate, liquefaction, foamy macrophages, and stratified squamous cyst with hypertonic fluid",
    hudTitleAr: "المقارنة المجهرية والسائل عالي التوتر",
    hudBadgeEn: "Histology Matrix · Hypertonic Fluid · Final Summary",
    interactiveParam: {
      labelAr: "المرحلة المجهرية (عدلات ↔ تميع ↔ بالعات ↔ كيس):",
      minLabel: "1. نضحة عدلات AAP",
      maxLabel: "4. كيس + Hypertonic fluid",
      defaultVal: 86,
      formatReadout: (v) => {
        if (v < 26) return { text: "AAP: Neutrophil exudate in PDL", tone: "info" };
        if (v < 52) return { text: "Abscess: Zone of liquefactive necrosis (Pus)", tone: "warn" };
        if (v < 78) return { text: "Granuloma: Foamy macrophages + Cholesterol + Wall", tone: "ok" };
        return { text: "Cyst: Stratified squamous + Hypertonic fluid ✓", tone: "ok" };
      }
    },
    dragGizmo: {
      kind: "radial",
      center: { x: 0.625, y: 0.54 },
      minR: 0.06,
      maxR: 0.16,
      angleRad: -0.4,
      handleLabel: "استعرض المجهر ⤢"
    },
    targets: [
      { id: "t1", labelAr: "العدلات في AAP", titleEn: "AAP: Neutrophil Exudate in PDL", descIq: "نضحة حادة من خلايا العدلات (PMNs) محصورة داخل نسيج الرباط اللثوي.", syncKeywords: ["Neutrophil", "PDL"], posPct: { x: 47, y: 54 }, color: "#38BDF8" },
      { id: "t2", labelAr: "النخر التميعي بالخراج", titleEn: "Abscess: Liquefactive Necrosis", descIq: "تتحلل الأنسجة بالإنزيمات الحالة إلى بحيرة من القيح والخلايا الميتة.", syncKeywords: ["liquefactive", "pus"], posPct: { x: 54, y: 63 }, color: "#FB7185" },
      { id: "t3", labelAr: "البالعات الرغوية بالورم الحبيبي", titleEn: "Granuloma: Foamy Macrophages & Wall", descIq: "خلايا التهابية مزمنة وبالعات رغوية وشقوق كوليسترول داخل جدار ليفي بلا بطانة مكتملة.", syncKeywords: ["Foamy macrophages", "fibrous wall"], posPct: { x: 70, y: 58 }, color: "#FBBF24" },
      { id: "t4", labelAr: "بطانة الكيس والسائل عالي التوتر", titleEn: "Cyst: Stratified Squamous & Hypertonic Fluid", descIq: "تجويف مبطن بنسيج طلائي حرشفي مطبق ومملوء بسائل عالي التوتر الإسموزي (Hypertonic fluid).", syncKeywords: ["hypertonic fluid", "stratified squamous"], posPct: { x: 63, y: 51 }, color: "#2DD4BF" }
    ],
    scenarios: [
      {
        id: "sc-hyper",
        labelAr: "1. سر توسع الكيس: Hypertonic Fluid",
        badgeEn: "Osmotic Gradient & Cyst Expansion",
        duration: 8,
        focus: { cx: 0.62, cy: 0.54, scale: 1.32 },
        highlightTargetId: "t4",
        defaultParam: 88,
        seeIq: "السائل الأصفر داخل البطانة الطلائية المطبقة عالي التركيز الإسموزي فيسحب الماء من الأنسجة المحيطة ليزداد حجم الكيس.",
        whyIq: "تفصيل شريحة 43 الذهبي يفسر استمرار كبر الكيس حتى بعد قلع السن أحياناً بسبب الضغط الإسموزي للـ Hypertonic fluid.",
        tipIq: "أحفظ آخر سطر بالجدول الجامع للشريحة 43: Radicular Cyst Histology = Stratified squamous epithelial lining + Hypertonic fluid!",
        tipEn: "Slide 43 Matrix: Radicular Cyst Histology = Stratified squamous epithelial lining + Hypertonic fluid.",
        drawCue: "hypertonic"
      },
      {
        id: "sc-all4",
        labelAr: "2. رحلة التحول المجهري الكاملة",
        badgeEn: "Neutrophils → Pus → Macrophages → Cyst",
        duration: 8,
        focus: { cx: 0.56, cy: 0.54, scale: 1.08 },
        highlightTargetId: "t3",
        defaultParam: 55,
        seeIq: "كل مرحلة تمثل تحولاً خلوياً واضحاً من خلية العدلة السريعة إلى النخر التميعي أو البالعة الرغوية أو البطانة الطلائية.",
        whyIq: "ربط الصورة السريرية والأشعة مع الخلية المميزة تحت المجهر يجعل حل أي سؤال MCQ بالامتحان مضموناً 100%.",
        tipIq: "اختتام المحاضرة: شكراً لكم وتأكد من مراجعة مصائد الامتحان في قسم المراجعة المركزة وبنك الأسئلة!",
        tipEn: "Complete 4-Stage Summary: AAP (Neutrophils) · Abscess (Pus) · Granuloma (Foamy macrophages) · Cyst (Stratified squamous + Hypertonic fluid).",
        drawCue: "summary"
      }
    ],
    drawOverlay(ctx, _w, _h, t, st, toPx, h2) {
      const p = st.paramVal / 100;
      const c = toPx(0.635, 0.57);
      if (p < 0.26) {
        const pt = toPx(0.48, 0.54);
        h2.drawOrbitPath(ctx, pt.x, pt.y, 22, 26, t, { color: "#38BDF8" });
        h2.drawShockRings(ctx, pt.x, pt.y, t, 22, "#38BDF8");
      } else if (p < 0.52) {
        const pt = toPx(0.55, 0.60);
        h2.drawOrbitPath(ctx, pt.x, pt.y, 28, 28, t, { color: "#FB7185" });
        h2.drawShockRings(ctx, pt.x, pt.y, t, 26, "#FB7185");
      } else if (p < 0.78) {
        h2.drawPngPiece(ctx, "cystCavity", RECT.cystCavity, { alpha: 0.45, filter: "hue-rotate(-14deg) saturate(1.2)" });
        h2.drawOrbitPath(ctx, c.x, c.y, 38, 36, t, { color: "#FBBF24" });
        h2.drawShockRings(ctx, c.x, c.y, t, 28, "#FBBF24");
      } else {
        h2.drawPngPiece(ctx, "cystCavity", RECT.cystCavity, { alpha: 0.92, filter: "brightness(1.08) saturate(1.18)" });
        h2.drawOrbitPath(ctx, c.x, c.y, 44, 42, t, { color: "#2DD4BF" });
        h2.drawShockRings(ctx, c.x, c.y, t, 32, "#2DD4BF");
      }
    }
  }
};
