import { GoogleGenAI } from "@google/genai";
import fs from "fs";
import path from "path";

const ai = new GoogleGenAI({ 
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

// The original 20 questions to keep them intact
const originalQuestions = [
  {
    id: 1,
    question: "Why does the sky look blue during the day and red at sunset?",
    questionAr: "لماذا تبدو السماء زرقاء في النهار وحمراء عند الغروب؟",
    answer: "Because of atmospheric scattering! During the day, short-wavelength blue light is scattered in all directions by gas molecules in the air (Rayleigh scattering). At sunset, sunlight passes through a much thicker layer of atmosphere, which scatters away most of the blue light, allowing the longer-wavelength red and orange light to reach our eyes directly.",
    answerAr: "بسبب تشتت الضوء في الغلاف الجوي! في النهار، يتشتت الضوء الأزرق (قصير الموجة) بكثرة في كل الاتجاهات بواسطة جزيئات الغاز. وعند الغروب، يسافر الضوء مسافة أطول بكثير في الغلاف الجوي، مما يشتت معظم الضوء الأزرق ويسمح للضوء الأحمر والبرتقالي (طويل الموجة) بالوصول لأعيننا مباشرة.",
    category: "Optics & Light",
    categoryAr: "البصريات والضوء"
  },
  {
    id: 2,
    question: "How do massive airplanes fly and stay up in the air?",
    questionAr: "كيف تطير الطائرة العملاقة في الهواء رغم وزنها الثقيل؟",
    answer: "It's all about wing aerodynamics and thrust! The curved shape of the wings forces air to flow faster over the top than underneath, creating a low-pressure zone above and a high-pressure zone below (Bernoulli's principle & Newton's third law). This pressure difference generates 'lift' that pushes the airplane upwards against gravity.",
    answerAr: "السر في شكل الأجنحة وقوة الدفع! ينحني الهواء فوق الجناح أسرع من أسفله، مما يخلق ضغطاً منخفضاً في الأعلى وضغطاً مرتفعاً في الأسفل (مبدأ برنولي وقانون نيوتن الثالث). هذا الفرق يولد قوة رفع تدفع الطائرة للأعلى ضد الجاذبية.",
    category: "Aerodynamics",
    categoryAr: "ديناميكا الهواء"
  },
  {
    id: 3,
    question: "Why do we feel cool in front of a fan even if the room air is warm?",
    questionAr: "لماذا نشعر بالبرودة عند الوقوف أمام المروحة رغم أن هواء الغرفة دافئ؟",
    answer: "A fan doesn't actually cool the room air! Instead, it blows away the humid air boundary layer around your body, drastically speeding up the evaporation of sweat from your skin. Because evaporation is an endothermic process, it absorbs heat directly from your body, giving you an instant cooling sensation.",
    answerAr: "المروحة لا تبرد الهواء المباشر، بل تسرع تبخر العرق من بشرتك! عملية التبخر تمتص الطاقة الحرارية من جسمك لتغيير حالة الماء إلى غاز، مما يمنحك شعوراً فورياً بالانتعاش والبرودة.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 4,
    question: "Why does solid ice float on top of liquid water?",
    questionAr: "لماذا يطفو الجليد الصلب فوق الماء السائل؟",
    answer: "Water is an extraordinary exception in nature! Most substances contract and become denser as they solidify. Water, however, reaches its maximum density at 4°C. When it freezes below that, its molecules arrange themselves in an open hexagonal crystal lattice, taking up more space and becoming less dense than liquid water.",
    answerAr: "لأن الماء مادة استثنائية! تتقلص معظم المواد وتزداد كثافتها عند التجمد، لكن جزيئات الماء ترتب نفسها في شبكة بلورية سداسية تترك مسافات بينية واسعة، مما يزيد حجمه ويقلل كثافته مقارنة بالماء السائل، فيطفو بأمان.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 5,
    question: "Why is there absolutely no sound in outer space?",
    questionAr: "لماذا لا يوجد صوت في الفضاء الخارجي؟",
    answer: "Sound is a mechanical wave that requires a material medium (like air, water, or solid) to travel through by vibrating atoms. Since outer space is a near-perfect vacuum with no air molecules to carry these vibrations, sound cannot propagate, leaving the universe in beautiful silence.",
    answerAr: "لأن الصوت موجة ميكانيكية تحتاج لاهتزاز جزيئات مادية (هواء، ماء، إلخ) لتنتقل. وبما أن الفضاء فراغ تام تقريباً وخالٍ من الهواء، لا يوجد وسط مادي يحمل تلك الاهتزازات، مما يترك الكون في صمت تام.",
    category: "Acoustics & Waves",
    categoryAr: "الصوتيات والموجات"
  },
  {
    id: 6,
    question: "Why does an arrow shoot forward with immense speed when released from a bow?",
    questionAr: "لماذا يرتد السهم إلى الأمام بسرعة هائلة عند إطلاقه من القوس؟",
    answer: "Thanks to elastic potential energy! When you pull the bowstring, you do mechanical work to bend the bow limbs, storing elastic energy. The moment you release it, this stored potential energy is instantly converted into kinetic energy, propelling the arrow forward rapidly.",
    answerAr: "بفضل طاقة المرونة الكامنة! عند سحب وتر القوس، يتم بذل شغل ميكانيكي لثني ذراعي القوس، مما يخزن طاقة مرنة. بمجرد تركه، تتحول هذه الطاقة الكامنة فوراً إلى طاقة حركية تدفع السهم للأمام بسرعة هائلة.",
    category: "Classical Mechanics",
    categoryAr: "الميكانيكا الكلاسيكية"
  },
  {
    id: 7,
    question: "Why do cars slip easily on wet roads during rain?",
    questionAr: "لماذا تنزلق السيارات بسهولة على الطرق المبللة بالأمطار؟",
    answer: "Because of a loss in frictional force! Water forms a thin insulating layer between the rubber tires and the road surface (hydroplaning). This prevents the tires from gripping the road directly, greatly reducing the static friction coefficient required for steering and braking.",
    answerAr: "بسبب فقدان قوة الاحتكاك! يشكل الماء طبقة عازلة رقيقة بين إطارات السيارة والطريق (تسمى ظاهرة الطفو المائي)، مما يمنع التلامس المباشر ويقلل معامل الاحتكاك السكوني اللازم للتحكم والمكابح.",
    category: "Friction & Mechanics",
    categoryAr: "الاحتكاك والميكانيكا"
  },
  {
    id: 8,
    question: "How do flat mirrors reflect our exact image?",
    questionAr: "كيف تعمل المرآة في عكس صورتنا بشكل دقيق؟",
    answer: "Mirrors are made of smooth glass coated with a micro-thin layer of highly reflective metal (like aluminum or silver). This metal layer undergoes specular reflection, bouncing light photons back at the exact same angle they hit, preserving the visual alignment perfectly.",
    answerAr: "تصنع المرآة من زجاج مصقول ومطلي بطبقة معدنية رقيقة جداً (عادة من الألمنيوم أو الفضة). هذه الطبقة المعدنية تقوم بالانعكاس المنتظم، فترد فوتونات الضوء الساقطة عليها بنفس زاوية السقوط تماماً، مما يحافظ على التموضع البصري.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 9,
    question: "Why does a feather fall slower than a stone in air?",
    questionAr: "لماذا تسقط ريشة الطائر أبطأ من الحجر في الهواء؟",
    answer: "Due to air resistance, not gravity! Gravity accelerates all masses at the exact same rate (9.8 m/s² on Earth). However, a feather has a large surface area relative to its weight, making it collide with many more air molecules, which slows its fall. In a vacuum, they fall at the exact same rate!",
    answerAr: "بسبب مقاومة الهواء وليس بسبب الجاذبية! فالجاذبية تسحب كل الكتل بنفس المعدل (9.8 م/ث²). لكن مساحة الريشة الكبيرة مقارنة بوزنها تجعلها تصطدم بجزيئات هواء أكثر مما يبطئ سقوطها. في الفراغ، يسقطان معاً تماماً!",
    category: "Gravity & Fluid Dynamics",
    categoryAr: "الجاذبية وديناميكا الموائع"
  },
  {
    id: 10,
    question: "Why does an ambulance siren sound higher as it approaches and lower as it departs?",
    questionAr: "لماذا يتغير صوت سيارة الإسعاف عند اقترابها وابتعادها عنا؟",
    answer: "This is the famous Doppler Effect! As the sound source moves toward you, it 'catches up' with its own sound waves, compressing them into a shorter wavelength and higher frequency (making it sound higher). As it retreats, the waves stretch out, becoming lower in frequency.",
    answerAr: "تُعرف هذه الظاهرة بـ 'تأثير دوبلر'! عندما تقترب السيارة، تندمج موجات الصوت وتصبح أقصر وأعلى تردداً (صوت حاد). وعندما تبتعد، تتمدد الموجات وتصبح أطول وأقل تردداً (صوت غليظ).",
    category: "Acoustics",
    categoryAr: "الصوتيات"
  },
  {
    id: 11,
    question: "What actually are lightning and thunder?",
    questionAr: "ما هو البرق والرعد باختصار شديد؟",
    answer: "Lightning is a massive electrostatic discharge between clouds or the ground. This giant spark heats the surrounding air to 30,000°C (five times hotter than the sun's surface) in microseconds, causing the air to expand and contract violently, producing the sonic boom we hear as thunder.",
    answerAr: "البرق هو تفريغ هائل للشحنات الكهربائية الساكنة المتراكمة في السحب. هذا التفريغ يسخن الهواء المحيط به لدرجة 30 ألف درجة مئوية في ميكروثانية، مما يؤدي لتمدد الهواء وتقلصه بعنف، محدثاً صوت الانفجار الذي نسميه الرعد.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 12,
    question: "Why do stars appear to twinkle in the night sky?",
    questionAr: "لماذا تبدو النجوم لامعة ونابضة بالحركة في الليل؟",
    answer: "Because their light travels billions of kilometers as a single pinprick ray. When entering Earth's atmosphere, it must pass through moving layers of warm and cold air currents with different optical densities, which continuously refracts and bends the light ray, causing it to appear flickering.",
    answerAr: "لأن ضوء النجوم يسافر مسافات شاسعة ويبدو كنقاط ضوئية دقيقة جداً. وعندما يدخل الغلاف الجوي للأرض، يمر بطبقات متحركة ودرجات حرارة مختلفة تثني الضوء وتشتته يميناً ويساراً بسرعة، فيبدو كأنه ينبض.",
    category: "Atmospheric Physics",
    categoryAr: "فيزياء الغلاف الجوي"
  },
  {
    id: 13,
    question: "Why do we always see lightning before we hear thunder?",
    questionAr: "لماذا نرى البرق قبل سماع الرعد دائماً؟",
    answer: "Because light is the fastest entity in the universe, traveling at an incredible 300,000 kilometers per second. Sound, on the other hand, is a mechanical wave traveling at a modest 343 meters per second in air. This huge difference means light arrives instantly, while sound takes time.",
    answerAr: "لأن سرعة الضوء خارقة وهي أقصى سرعة في الكون (300 ألف كيلومتر في الثانية)، بينما سرعة الصوت في الهواء بطيئة نسبياً (343 متراً في الثانية). لذا يصل الضوء لعينك فوراً بينما يأخذ الصوت ثواني لكي يطرق أذنك.",
    category: "Wave Physics",
    categoryAr: "فيزياء الموجات"
  },
  {
    id: 14,
    question: "Why do dark clothes feel much hotter in the summer sun than white clothes?",
    questionAr: "لماذا تصبح الملابس الداكنة أكثر سخونة في الصيف من البيضاء؟",
    answer: "Because dark colors absorb almost all wavelengths of light falling on them, converting that light energy into thermal energy. White clothing, conversely, reflects almost all visible light wavelengths away, keeping your body temperature cooler by not absorbing solar radiation.",
    answerAr: "لأن الألوان الداكنة تمتص معظم موجات الضوء الساقطة عليها وتحولها إلى طاقة حرارية. أما الألوان البيضاء فتعكس معظم ضوء الشمس الساقط عليها، مما يحميك من امتصاص الإشعاع الشمسي المباشر.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 15,
    question: "How does a thermos keep tea or coffee hot for so long?",
    questionAr: "كيف يحافظ الزمزمية (التيرموس) على سخونة المشروبات؟",
    answer: "It has a double-walled glass container with a complete vacuum in between. Since thermal energy requires material molecules to transfer via conduction or convection, the lack of air molecules in the vacuum acts as a perfect shield, blocking heat from escaping to the outer environment.",
    answerAr: "يحتوي التيرموس على جدارين زجاجيين بينهما فراغ تام من الهواء. بما أن الحرارة تحتاج إلى مادة لتنتقل عبر التوصيل أو الحمل، فإن هذا الفراغ يمنع تسرب الحرارة من السائل الساخن إلى الخارج لعدم وجود جزيئات مادية.",
    category: "Heat Transfer",
    categoryAr: "انتقال الحرارة"
  },
  {
    id: 16,
    question: "Why do our bodies jerk forward when a bus stops suddenly?",
    questionAr: "لماذا تميل أجسامنا للأمام فجأة عند توقف الحافلة؟",
    answer: "Due to Newton's First Law of Motion (Inertia)! Your body wants to maintain its previous state of motion (moving forward at the bus's speed). When the bus brakes, your lower body is forced to stop, but your upper body continues moving forward until an external force holds it back.",
    answerAr: "بسبب قانون القصور الذاتي لنيوتن! يميل جسمك للحفاظ على حالته الحركية السابقة (السير للأمام). فعندما تتوقف الحافلة فجأة، يظل الجزء العلوي من جسمك متجهاً للأمام محتفظاً بالسرعة حتى تؤثر عليه قوة خارجية.",
    category: "Inertia & Mechanics",
    categoryAr: "القصور الذاتي والميكانيكا"
  },
  {
    id: 17,
    question: "How does a beautiful rainbow form in the sky?",
    questionAr: "كيف يتكون قوس قزح الجميل في السماء؟",
    answer: "When sunlight enters suspended raindrops, each droplet acts like a tiny glass prism. The white light refracts as it enters, reflects off the inner back wall of the droplet, and refracts again as it exits, dispersion-splitting the white light into its seven gorgeous spectral colors.",
    answerAr: "عندما يمر ضوء الشمس الأبيض عبر قطرات المطر المعلقة، تعمل كل قطرة كمنشور زجاجي صغير. ينكسر الضوء عند الدخول، وينعكس عن الجدار الداخلي للقطرة، ثم ينكسر مجدداً ليخرج متحللاً إلى ألوان الطيف السبعة الرائعة.",
    category: "Optics & Light",
    categoryAr: "البصريات والضوء"
  },
  {
    id: 18,
    question: "Why don't we feel Earth's high-speed rotation around its axis?",
    questionAr: "لماذا لا نشعر بدوران الأرض حول نفسها بسرعة فائقة؟",
    answer: "Because we, along with everything around us (the atmosphere, oceans, cities, and mountains), are rotating with the Earth at the exact same constant speed! Humans cannot feel constant, steady speed; our inner ear can only register changes in velocity (acceleration or deceleration).",
    answerAr: "لأننا وجميع ما يحيط بنا ندور مع الأرض بنفس السرعة الثابتة تماماً! البشر لا يشعرون بالسرعة الثابتة والمنتظمة، بل تشعر حواسنا فقط بالتغير المفاجئ في السرعة (التسارع أو التباطؤ).",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 19,
    question: "Why do balloons pop if left in the hot summer sun?",
    questionAr: "لماذا تنفجر البالونات المملوءة بالهواء عند تركها في شمس الصيف الحارة؟",
    answer: "According to Charles's Law in physics, as temperature rises, the kinetic energy of gas molecules increases. They move faster and collide with the inner balloon walls with greater force, expanding the gas. Once the internal pressure exceeds the rubber's elastic threshold, the balloon bursts.",
    answerAr: "وفقاً لقوانين الغازات (قانون تشارلز)، تزداد طاقة حركة جزيئات الغاز عند ارتفاع درجة الحرارة، فتبدأ بالاصطدام بجدران البالون بقوة أكبر وتتباعد، مما يزيد الضغط الداخلي حتى يتجاوز مرونة المطاط فينفجر البالون.",
    category: "Gas Laws",
    categoryAr: "قوانين الغازات"
  },
  {
    id: 20,
    question: "What is the difference between real weight and apparent weight?",
    questionAr: "ما هو الوزن الحقيقي والوزن الظاهري؟",
    answer: "Real weight is the gravitational pull of the planet on your mass. Apparent weight is the upward contact force of the floor pushing back on you (normal force). Apparent weight fluctuates dramatically during elevator acceleration, rollercoasters, or rocket launches!",
    answerAr: "الوزن الحقيقي هو قوة جذب الأرض لكتلتك. أما الوزن الظاهري فهو القوة العمودية التي يدفع بها السطح جسمك للأعلى. يتغير وزنك الظاهري مثلاً عند تسارع المصعد أو ركوب قطار الموت الترفيهي!",
    category: "Forces & Gravity",
    categoryAr: "القوى والجاذبية"
  }
];

const categoriesList = [
  { en: "Relativity & Astrophysics", ar: "النسبية والفيزياء الفلكية" },
  { en: "Quantum Mechanics & Particle Physics", ar: "ميكانيكا الكم وفيزياء الجسيمات" },
  { en: "Thermodynamics & Heat", ar: "الديناميكا الحرارية والحرارة" },
  { en: "Classical Mechanics & Dynamics", ar: "الميكانيكا الكلاسيكية والديناميكا" },
  { en: "Electromagnetism & Circuits", ar: "الكهرومغناطيسية والدوائر" },
  { en: "Optics, Waves & Acoustics", ar: "البصريات والموجات والصوتيات" },
  { en: "Fluid Dynamics & Matter States", ar: "ديناميكا الموائع وحالات المادة" }
];

async function generateBatch(startId, endId, concepts) {
  console.log(`Generating batch from ${startId} to ${endId}...`);
  const count = endId - startId + 1;
  const prompt = `You are a world-class physics and cosmology professor on the "Hagar Physics Space" (فضاء حِجر للفيزياء) educational platform.
Generate exactly ${count} highly fascinating, engaging, and educational Q&A items about physics and cosmology.
The IDs MUST start at ${startId} and go sequentially to ${endId}.

Focus on these concepts: ${concepts.join(", ")}.

Ensure each item matches this EXACT TypeScript interface schema:
interface QAItem {
  id: number;
  question: string;     // clear, fascinating question in English
  questionAr: string;   // translated beautifully, professionally, and in a friendly Arabic tone suitable for "Hagar Physics Space"
  answer: string;       // detailed, scientifically accurate, yet highly engaging educational answer in English (2-3 sentences)
  answerAr: string;     // premium, engaging, and scientifically perfect Arabic translation with clear, friendly pedagogy
  category: string;     // Category in English
  categoryAr: string;   // Category in Arabic
}

Available Categories to choose from:
${categoriesList.map(c => `- ${c.en} / ${c.ar}`).join("\n")}

Respond ONLY with a valid JSON array of exactly ${count} items. Do not wrap in markdown code blocks, do not write prefaces, do not write explanations. Just raw, pure valid JSON. Ensure all quotes inside strings are correctly escaped with backslashes.`;

  try {
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json"
      }
    });

    const text = response.text.trim();
    const data = JSON.parse(text);
    if (!Array.isArray(data)) {
      throw new Error("Result is not a JSON array");
    }
    return data;
  } catch (error) {
    console.error(`Error in batch ${startId}-${endId}:`, error);
    throw error;
  }
}

async function main() {
  const allGenerated = [];

  // Batch 1: Relativity, Gravitational waves, Hawking radiation, Event horizon, Space-time (IDs 21-45)
  const batch1Concepts = [
    "Gravitational Time Dilation", "Hawking Radiation", "Spacetime Curvature near Black Holes", 
    "Event Horizon", "Wormholes", "White Dwarfs", "Neutron Stars", "Pulsars", "Chandrasekhar Limit",
    "Gravitational Lensing", "Gravitational Waves", "Redshift and Blueshift", "Big Bang Singularity",
    "Dark Matter", "Dark Energy", "Cosmic Microwave Background", "Hubble's Law", "Escape Velocity",
    "Tidal Forces in Spacetime", "Solar Wind & Magnetosphere", "Cosmic Rays", "Magnetars", 
    "Mass-Energy Equivalence (E=mc^2)", "Special Relativity Time Dilation", "Equivalence Principle"
  ];

  // Batch 2: Quantum physics, Entanglement, Schrodinger, Photoelectric, Tunneling (IDs 46-70)
  const batch2Concepts = [
    "Quantum Entanglement", "Wave-Particle Duality", "Heisenberg Uncertainty Principle",
    "Schrodinger's Cat Thought Experiment", "Casimir Effect", "Photoelectric Effect",
    "Quantum Tunneling", "Superconductivity", "Superfluidity", "Schrodinger Wave Equation",
    "Spin of Elementary Particles", "Quarks and Leptons", "Higgs Boson & Higgs Field",
    "Antimatter vs Matter", "Gluons and Strong Force", "Weak Nuclear Force & Decay",
    "Standard Model of Particle Physics", "Bohr Model of the Atom", "Planck's Constant",
    "Blackbody Radiation", "Critical Mass in Fission", "Thermonuclear Fusion in Stars",
    "De Broglie Wavelength", "Pauli Exclusion Principle", "Quantum Superposition"
  ];

  // Batch 3: Thermodynamics, Heat, Fluid Dynamics, Mechanics (IDs 71-95)
  const batch3Concepts = [
    "Entropy and Arrow of Time", "Absolute Zero", "Why metal feels colder than wood",
    "Superheating and Supercooling", "Triple Point of Substances", "Plasma: The Fourth State of Matter",
    "Thermal Expansion", "Greenhouse Effect & Radiation", "Viscosity of Fluids", "Pascal's Principle",
    "Archimedes Principle of Buoyancy", "Surface Tension", "Capillary Action in Plants",
    "Brownian Motion", "Why we don't fall through the floor", "Conservation of Angular Momentum",
    "Centrifugal vs Centripetal Force", "Terminal Velocity of Skydivers", "Friction in Space (Vacuum)",
    "Why the Moon doesn't fall on Earth", "Static vs Kinetic Friction", "Simple Harmonic Motion (Pendulums)",
    "Gyroscopic Precession", "Lenz's Law & Eddy Currents", "Transformers Electromagnetism"
  ];

  // Batch 4: Waves, Optics, Light, Acoustic resonance, Other premium concepts (IDs 96-120)
  const batch4Concepts = [
    "Total Internal Reflection in Fiber Optics", "Sonic Boom & Shockwaves", "Resonance (Bridge Collapse)",
    "Polarization of Light Waves", "How Holograms Work", "Laser (Stimulated Emission)",
    "Van der Waals Forces", "Kinetic Molecular Theory", "Solar Eclipse vs Lunar Eclipse",
    "Why Ice is Slippery (Pressure vs Liquid Layer)", "Mirages in Deserts & Roads",
    "Optical Fiber Signal Loss", "Faraday Cage Shielding", "Electromagnet Core induction",
    "Doppler Effect in Stellar Light", "Diffraction of Sound vs Light", "Index of Refraction in Diamonds",
    "Bioluminescence light physics", "Acoustic Levitation", "Cherenkov Radiation (Blue glow)",
    "Triboluminescence", "How Solar Panels generate electricity", "Wireless induction power charging",
    "How GPS clocks adjust for both SR and GR relativity", "Nuclear Fusion vs Nuclear Fission power generation"
  ];

  try {
    const q1 = await generateBatch(21, 45, batch1Concepts);
    allGenerated.push(...q1);
    
    // Tiny delay between calls
    await new Promise(r => setTimeout(r, 2000));
    
    const q2 = await generateBatch(46, 70, batch2Concepts);
    allGenerated.push(...q2);
    
    await new Promise(r => setTimeout(r, 2000));
    
    const q3 = await generateBatch(71, 95, batch3Concepts);
    allGenerated.push(...q3);
    
    await new Promise(r => setTimeout(r, 2000));
    
    const q4 = await generateBatch(96, 120, batch4Concepts);
    allGenerated.push(...q4);

    const finalDatabase = [...originalQuestions, ...allGenerated];

    // Ensure they have sequential IDs
    finalDatabase.forEach((item, index) => {
      item.id = index + 1;
    });

    const fileContent = `// This file is auto-generated by generate-qa.js. Do not edit directly.
export interface QAItem {
  id: number;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
  category: string;
  categoryAr: string;
}

export const COSMIC_QA_DATABASE: QAItem[] = ${JSON.stringify(finalDatabase, null, 2)};
`;

    const outputPath = path.join(process.cwd(), "src/data/cosmicQuestions.ts");
    fs.writeFileSync(outputPath, fileContent, "utf-8");
    console.log(`Successfully generated 120 cosmic Q&A items and saved to ${outputPath}!`);
  } catch (error) {
    console.error("Failed to generate cosmic Q&A items:", error);
    process.exit(1);
  }
}

main();
