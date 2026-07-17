export interface QAItem {
  id: number;
  question: string;
  questionAr: string;
  answer: string;
  answerAr: string;
  category: string;
  categoryAr: string;
}

const BASE_DATABASE: QAItem[] = [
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
  },
  {
    id: 21,
    question: "What is gravitational time dilation?",
    questionAr: "ما هو تمدد الزمن الجاذبي الكوني؟",
    answer: "According to Einstein's General Relativity, gravity curves spacetime. Clocks closer to a massive body (stronger gravity) run slower compared to clocks further away. This is called gravitational time dilation.",
    answerAr: "وفقاً للنسبية العامة لأينشتاين، تجذب الكتل الكبيرة الزمكان وتحنيه. لذا، فإن الساعات القريبة من مركز جاذبية قوي تسير أبطأ مقارنة بالساعات البعيدة في الفضاء الفسيح.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 22,
    question: "What is Hawking Radiation?",
    questionAr: "ما هو إشعاع هوكينغ الفيزيائي؟",
    answer: "It is a theoretical blackbody radiation released by black holes due to quantum vacuum fluctuations near the event horizon. This phenomenon suggests black holes can slowly lose mass and eventually evaporate.",
    answerAr: "هو إشعاع حراري افتراضي ينبعث من الثقوب السوداء نتيجة للتموجات الكمومية عند حدود أفق الحدث. هذا التأثير يعني أن الثقوب السوداء قد تفقد كتلتها وتتبخر بمرور الزمن.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 23,
    question: "What causes the curvature of spacetime?",
    questionAr: "ما الذي يسبب انحناء نسيج الزمكان؟",
    answer: "In general relativity, mass and energy are the sources that warp and curve spacetime. Matter tells spacetime how to curve, and curved spacetime tells matter how to move, which we perceive as gravity.",
    answerAr: "في النسبية العامة، تعد الكتلة والطاقة هي المصدر الرئيسي لانحناء الزمكان. المادة تخبر الزمكان كيف ينحني، والزمكان المنحني يخبر المادة كيف تتحرك، وهو ما نختبره كقوة الجاذبية.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 24,
    question: "What is quantum entanglement?",
    questionAr: "ما هو ظاهرة التشابك الكمي المذهلة؟",
    answer: "A quantum phenomenon where two or more particles become interconnected, such that the state of one instantaneously determines the state of the other, no matter how far apart they are in the universe.",
    answerAr: "ظاهرة كمومية يرتبط فيها جزيئان أو أكثر برابطة وثيقة، بحيث تتحدد حالة أحدهما فورياً بمجرد قياس الآخر، بغض النظر عن المسافة الشاسعة التي تفصل بينهما في الكون.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 25,
    question: "What is dark matter?",
    questionAr: "ما هي المادة المظلمة الغامضة؟",
    answer: "An invisible form of matter that does not emit or absorb light, making up about 27% of the universe. It is detected purely through its gravitational effects on galaxies and cosmic structures.",
    answerAr: "شكل غير مرئي من المادة لا يصدر ضوءاً ولا يمتصه، ويشكل حوالي 27% من تركيب الكون. نكتشف وجودها فقط من خلال تأثير جاذبيتها الهائل على المجرات الدوارة.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 26,
    question: "What is dark energy?",
    questionAr: "ما هي الطاقة المظلمة الكونية؟",
    answer: "A mysterious, repulsive force that permeates all space and is driving the accelerated expansion of the universe. It accounts for approximately 68% of the total mass-energy density of the cosmos.",
    answerAr: "قوة غامضة ومجهولة تملأ الفراغ الكوني وتدفع بالكون إلى التوسع المتسارع باستمرار. تشكل هذه القوة حوالي 68% من الكثافة الكلية لطاقة وكتلة الكون.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 27,
    question: "What is the Cosmic Microwave Background (CMB)?",
    questionAr: "ما هو إشعاع الخلفية الكونية الميكروويفية؟",
    answer: "The CMB is the thermal radiation left over from the Big Bang, representing the oldest light in the universe, dating back to when the universe was only 380,000 years old.",
    answerAr: "هو الإشعاع الحراري والأثر المتبقي من الانفجار العظيم، ويمثل أقدم ضوء يمكن رصده في الكون، ويعود تاريخه لزمن كان فيه الكون بعمر 380 ألف سنة فقط.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 28,
    question: "What is entropy and the arrow of time?",
    questionAr: "ما هي الانتروبيا وسهم الزمن الفيزيائي؟",
    answer: "Entropy is a measure of molecular disorder in a system. The Second Law of Thermodynamics states that entropy always increases, which defines the forward direction of time (the arrow of time).",
    answerAr: "الانتروبيا هي مقياس لدرجة الفوضى والتبدد في النظام الفيزيائي. ينص القانون الثاني للديناميكا الحرارية على أن الانتروبيا تزداد دائماً، مما يحدد اتجاه سهم الزمن للأمام.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 29,
    question: "How do stars produce energy?",
    questionAr: "كيف تنتج النجوم طاقتها الهائلة؟",
    answer: "Through thermonuclear fusion! In their hot, high-pressure cores, hydrogen atoms fuse into helium, releasing incredible amounts of energy in the form of light and heat.",
    answerAr: "عبر الاندماج النووي الحراري! حيث تندمج ذرات الهيدروجين لتتحول إلى هيليوم داخل نواة النجم عالية الحرارة والضغط، مما يحرر كميات هائلة من الضوء والدفء.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 30,
    question: "What is superconductivity?",
    questionAr: "ما هي الموصلية الفائقة للمواد؟",
    answer: "A state of zero electrical resistance occurring in certain metals and ceramics when cooled below a critical temperature, allowing electrical currents to flow forever without energy loss.",
    answerAr: "حالة تنعدم فيها المقاومة الكهربائية تماماً في بعض المعادن عند تبريدها تحت درجة حرارة حرجة، مما يسمح للتيار بالتدفق بشكل أبدي ودون أي ضياع للطاقة.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 31,
    question: "What is the difference between centrifugal and centripetal forces?",
    questionAr: "ما الفرق بين القوة الجاذبة المركزية والقوة الطاردة؟",
    answer: "Centripetal force is a real inward force pulling an object toward the center of a circular path. Centrifugal force is an apparent outward force felt by an object in a rotating reference frame.",
    answerAr: "القوة الجاذبة المركزية هي قوة حقيقية تسحب الجسم نحو مركز الدوران. بينما القوة الطاردة المركزية هي قوة ظاهرة تنشأ فقط في الأطر المرجعية الدوارة وتدفع للخارج.",
    category: "Classical Mechanics",
    categoryAr: "الميكانيكا الكلاسيكية"
  },
  {
    id: 32,
    question: "What is terminal velocity?",
    questionAr: "ما هي السرعة الحدية (القصوى) للسقوط؟",
    answer: "The constant maximum speed reached by a falling object when the upward air resistance force matches the downward gravitational pull, resulting in zero net acceleration.",
    answerAr: "هي السرعة القصوى الثابتة التي يصل إليها الجسم الساقط عندما تتساوى قوة مقاومة الهواء الصاعدة مع قوة الجاذبية الهابطة، ليصبح تسارع الجسم صفراً.",
    category: "Gravity & Fluid Dynamics",
    categoryAr: "الجاذبية وديناميكا الموائع"
  },
  {
    id: 33,
    question: "What is the law of conservation of angular momentum?",
    questionAr: "ما هو قانون حفظ الزخم الزاوي؟",
    answer: "A fundamental law stating that the total angular momentum of a rotating system remains constant if no external torque acts on it. This explains why spinning ice skaters spin faster when pulling in their arms.",
    answerAr: "قانون فيزيائي ينص على أن الزخم الدوار الكلي يظل ثابتاً ما لم تؤثر عزم دوران خارجي. هذا ما يجعل المتزلج يدور بسرعة أكبر عندما يضم ذراعيه لجسمه.",
    category: "Classical Mechanics",
    categoryAr: "الميكانيكا الكلاسيكية"
  },
  {
    id: 34,
    question: "What is total internal reflection?",
    questionAr: "ما هو الانعكاس الداخلي الكلي في الضوء؟",
    answer: "An optical phenomenon where light traveling from a denser to a less dense medium strikes the boundary at an angle greater than the critical angle, reflecting entirely back into the denser medium.",
    answerAr: "ظاهرة بصرية ينعكس فيها الضوء السافر من وسط أكثر كثافة لوسط أقل كثافة بالكامل، وذلك عندما يسقط بزاوية أكبر من الزاوية الحرجة، وهو أساس عمل الألياف الضوئية.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 35,
    question: "What is wave-particle duality?",
    questionAr: "ما هي ثنائية الموجة والجسيم في الكوانتم؟",
    answer: "A key quantum concept stating that all matter and radiation exhibit both wave-like and particle-like behaviors depending on how they are measured.",
    answerAr: "مبدأ جوهري في ميكانيكا الكم يقرر أن المادة والإشعاع كلاهما يمتلكان خصائص موجية وخصائص جسيمية في نفس الوقت تبعاً لطريقة رصدهما وقياسهما.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 36,
    question: "What is the Heisenberg Uncertainty Principle?",
    questionAr: "ما هو مبدأ عدم اليقين لهيزنبرج؟",
    answer: "A quantum law stating that it is physically impossible to simultaneously measure both the exact position and momentum of a subatomic particle with absolute precision.",
    answerAr: "قانون كمومي ينص على أنه يستحيل فيزيائياً تحديد موضع وسرعة (زخم) جسيم دون ذري بدقة متناهية وفي وقت واحد.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 37,
    question: "What is the Schrodinger's Cat thought experiment?",
    questionAr: "ما هي تجربة قطة شرودنجر الفكرية؟",
    answer: "A paradox illustrating quantum superposition, where a hypothetical cat inside a closed box is considered both alive and dead simultaneously until an observer opens the box and measures the state.",
    answerAr: "مفارقة فيزيائية توضح التراكب الكمومي، حيث توصف قطة افتراضية داخل صندوق مغلق بأنها حية وميتة معاً في نفس الوقت، حتى يفتح المراقب الصندوق ويقوم بالقياس.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 38,
    question: "Does the speed of light change in different mediums?",
    questionAr: "هل تتغير سرعة الضوء في الأوساط المختلفة؟",
    answer: "Yes! While light travels at its maximum speed in a vacuum (300,000 km/s), it slows down when passing through dense mediums like water or glass due to interactions with atoms.",
    answerAr: "نعم! بينما يسير الضوء بأقصى سرعة له في الفراغ، فإنه يتباطأ عند عبوره أوساطاً مادية مثل الماء أو الزجاج بسبب تفاعله مع الذرات المكونة للوسط.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 39,
    question: "Why does GPS require relativity adjustments?",
    questionAr: "لماذا يحتاج نظام الـ GPS لحسابات النسبية؟",
    answer: "Because satellite clocks experience weaker gravity (making them run faster) and high speed (making them run slower). Relativity formulas must adjust their time daily to keep navigation accurate within meters.",
    answerAr: "لأن الساعات في الأقمار الصناعية تختبر جاذبية أضعف (فتسرع) وسرعة حركية عالية (فتبطأ). لذا تعدل قوانين النسبية الوقت يومياً لتظل الملاحة دقيقة.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 40,
    question: "Why are black holes black?",
    questionAr: "لماذا تبدو الثقوب السوداء شديدة السواد؟",
    answer: "Because their gravitational pull is so intense that the escape velocity exceeds the speed of light. Since no light can escape past the event horizon, they appear completely black.",
    answerAr: "لأن قوة جاذبيتها خارقة لدرجة أن سرعة الإفلات منها تتجاوز سرعة الضوء. وبما أن الضوء لا يستطيع الخروج من أفق الحدث، فإنها تبدو مظلمة تماماً.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 41,
    question: "What is escape velocity?",
    questionAr: "ما هي سرعة الإفلات من الجاذبية؟",
    answer: "The minimum speed required for a non-propelled body to escape from the gravitational influence of a primary body (like Earth) and head off into space permanently.",
    answerAr: "هي الحد الأدنى من السرعة التي يحتاجها جسم غير مدفوع ليفلت تماماً من حقل الجاذبية لكوكب ما (كالأرض) وينطلق في الفضاء اللامتناهي.",
    category: "Forces & Gravity",
    categoryAr: "القوى والجاذبية"
  },
  {
    id: 42,
    question: "What are tidal forces?",
    questionAr: "ما هي قوى المد والجزر الجاذبية؟",
    answer: "A secondary effect of gravitational pull where the difference in gravity's strength across an object's diameter stretches it along the line of gravitational attraction.",
    answerAr: "تأثير ثانوي للجاذبية ينشأ نتيجة اختلاف قوة الجذب المؤثرة على أجزاء الجسم القريبة والبعيدة من مصدر الجاذبية، مما يسبب تمدد هذا الجسم.",
    category: "Forces & Gravity",
    categoryAr: "القوى والجاذبية"
  },
  {
    id: 43,
    question: "What causes the Aurora Borealis (Northern Lights)?",
    questionAr: "ما الذي يسبب ظاهرة الشفق القطبي الملون؟",
    answer: "Charged particles from solar winds collide with gas molecules in Earth's upper atmosphere, guided by the magnetic field, exciting the gases to emit beautiful colored light.",
    answerAr: "تصادم الجسيمات المشحونة القادمة من الرياح الشمسية بجزيئات الغاز في الغلاف الجوي العلوي، حيث توجهها المغناطيسية نحو الأقطاب لتشع ألواناً ساحرة.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 44,
    question: "What is the Coriolis Effect?",
    questionAr: "ما هو تأثير كوريوليس الفيزيائي؟",
    answer: "An apparent deflection of moving objects (like winds and currents) to the right in the Northern Hemisphere and to the left in the Southern Hemisphere, caused by Earth's rotation.",
    answerAr: "انحراف ظاهري للأجسام المتحركة (كالرياح والبحار) لليمين في النصف الشمالي ولليسار في النصف الجنوبي، نتيجة لدوران الأرض حول محورها.",
    category: "Atmospheric Physics",
    categoryAr: "فيزياء الغلاف الجوي"
  },
  {
    id: 45,
    question: "What is the photoelectric effect?",
    questionAr: "ما هو التأثير الكهروضوئي كوانتم؟",
    answer: "The emission of electrons when light of sufficient frequency shines on a metal surface, proving that light is composed of energy packets called photons.",
    answerAr: "انبعاث الإلكترونات من أسطح المعادن عند سقوط ضوء ذو تردد مناسب عليها، وهو ما أثبت أن الضوء يتكون من حزم طاقة كمومية تسمى فوتونات.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 46,
    question: "What is absolute zero?",
    questionAr: "ماذا يعني الصفر المطلق في الفيزياء؟",
    answer: "The lowest possible temperature (-273.15°C) where all thermodynamic motion of atoms stops completely and entropy reaches its minimum value.",
    answerAr: "هي أدنى درجة حرارة ممكنة نظرياً وتساوي (-273.15 مئوية)، وعندها تتوقف حركة الذرات والاهتزازات الحرارية تماماً في المادة.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 47,
    question: "What is the difference between heat and temperature?",
    questionAr: "ما الفرق الجوهري بين الحرارة ودرجة الحرارة؟",
    answer: "Heat is the total thermal energy transferred between systems due to a temperature difference. Temperature is the average kinetic energy of the individual particles within a system.",
    answerAr: "الحرارة هي إجمالي الطاقة الحرارية المنتقلة بين نظامين نتيجة فرق درجات الحرارة. أما درجة الحرارة فهي متوسط طاقة حركة الجزيئات المفردة.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 48,
    question: "What is the Casimir Effect?",
    questionAr: "ما هو تأثير كازيمير الفيزيائي الغريب؟",
    answer: "A quantum phenomenon where an attractive physical force exists between two uncharged parallel plates placed extremely close together in a vacuum, driven by vacuum fluctuations.",
    answerAr: "قوة فيزيائية جاذبة صغيرة تنشأ بين لوحين معدنيين متوازيين غير مشحونين ومتقاربين جداً في الفراغ، وتنتج بفعل تقلبات طاقة الفراغ الكمومي.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 49,
    question: "What is gravitational lensing?",
    questionAr: "ما هي عدسة الجاذبية الكونية؟",
    answer: "The bending of light from a distant star or galaxy by the gravitational field of a massive foreground object (like a cluster of galaxies), acting like a giant cosmic magnifying glass.",
    answerAr: "انحناء أشعة الضوء القادمة من مجرة بعيدة نتيجة مرورها بحقل جاذبية كتلة ضخمة في المقدمة، مما يعمل كعدسة مكبرة كونية عملاقة تظهر تفاصيل أبعد.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 50,
    question: "What is superfluidity?",
    questionAr: "ما هي السيولة الفائقة للموائع؟",
    answer: "A state of matter in which a fluid (like liquid Helium-4) cooled near absolute zero flows with zero viscosity, allowing it to climb up walls and leak through microscopic cracks.",
    answerAr: "حالة مادية غريبة يتدفق فيها المائع (مثل الهيليوم المسال) بلزوجة منعدمة تماماً عند اقترابه من الصفر المطلق، مما يتيح له صعود جدران الكأس.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 51,
    question: "What is gyroscopic precession?",
    questionAr: "ما هي الحركة البدارية للژايروسكوب؟",
    answer: "A physical phenomenon where a rotating wheel resists changes to its axis, and any applied torque causes the axis to rotate perpendicular to the direction of the force.",
    answerAr: "ظاهرة فيزيائية يقاوم فيها العجل الدوار أي تغيير في اتجاه محور دورانه، وإذا أثرت عليه قوة، يدور المحور باتجاه عمودي على القوة المطبقة.",
    category: "Classical Mechanics",
    categoryAr: "الميكانيكا الكلاسيكية"
  },
  {
    id: 52,
    question: "Why does metal feel colder than wood at the same temperature?",
    questionAr: "لماذا نشعر أن المعدن أبرد من الخشب؟",
    answer: "Because metal is an excellent thermal conductor! It conducts heat away from your skin much faster than wood (which is an insulator), making your skin register a colder temperature.",
    answerAr: "لأن المعدن موصل حراري ممتاز! فهو يسحب الحرارة من يدك وجلدك بسرعة فائقة مقارنة بالخشب الذي يعد عازلاً، مما يعطي انطباعاً كاذباً بالبرودة.",
    category: "Heat Transfer",
    categoryAr: "انتقال الحرارة"
  },
  {
    id: 53,
    question: "What is the difference between static and kinetic friction?",
    questionAr: "ما الفرق بين الاحتكاك السكوني والحركي؟",
    answer: "Static friction is the force resisting the initial movement of a stationary object. Kinetic friction is the weaker force resisting motion once the object is already sliding.",
    answerAr: "الاحتكاك السكوني هو القوة التي تقاوم بدء حركة جسم ساكن. أما الاحتكاك الحركي فهو القوة الأضعف نسبياً والتي تقاوم حركته أثناء انزلاقه بالفعل.",
    category: "Friction & Mechanics",
    categoryAr: "الاحتكاك والميكانيكا"
  },
  {
    id: 54,
    question: "What is simple harmonic motion?",
    questionAr: "ما هي الحركة التوافقية البسيطة؟",
    answer: "A periodic motion where the restoring force on an object is directly proportional to its displacement from equilibrium and acts in the opposite direction (like a pendulum).",
    answerAr: "حركة اهتزازية دورية تتناسب فيها قوة الإرجاع طردياً مع إزاحة الجسم عن موضع اتزانه وتعاكسها في الاتجاه، مثل تذبذب البندول البسيط.",
    category: "Classical Mechanics",
    categoryAr: "الميكانيكا الكلاسيكية"
  },
  {
    id: 55,
    question: "What is a sonic boom?",
    questionAr: "ما هو الانفجار الصوتي في الجو؟",
    answer: "A loud, thunder-like noise caused by shock waves created by an object traveling through the air faster than the speed of sound, compressing air molecules tightly behind it.",
    answerAr: "صوت قوي يشبه الرعد ينتج عن موجات صدمية متراكمة تتكون عندما تخترق طائرة سرعة الصوت في الهواء، مما يضغط جزيئات الهواء بعنف.",
    category: "Acoustics",
    categoryAr: "الصوتيات"
  },
  {
    id: 56,
    question: "What is resonance in physics?",
    questionAr: "ما هو ظاهرة الرنين الفيزيائي؟",
    answer: "The tendency of a system to vibrate with high amplitude when exposed to periodic forces matching its natural frequency (the frequency at which the system naturally vibrates).",
    answerAr: "ميل النظام الفيزيائي للاستجابة والاهتزاز بسعة قصوى عندما يطابق تردد القوة الخارجية المؤثرة عليه تردده الطبيعي الاهتزازي.",
    category: "Acoustics & Waves",
    categoryAr: "الصوتيات والموجات"
  },
  {
    id: 57,
    question: "What are redshift and blueshift?",
    questionAr: "ماذا يعني الانزياح الأحمر والأزرق؟",
    answer: "Spectral shifts in astronomical light! Redshift occurs when an object moves away, stretching light waves (longer wavelength). Blueshift occurs when an object approaches, compressing waves.",
    answerAr: "إزاحة في طيف الضوء! يحدث الانزياح الأحمر عندما يبتعد النجم فتتمدد موجاته، ويحدث الانزياح الأزرق عندما يقترب منا فتنضغط موجاته وتتحول للقصيرة.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 58,
    question: "What is Special Relativity vs General Relativity?",
    questionAr: "ما الفرق بين النسبية الخاصة والعامة؟",
    answer: "Special Relativity deals with speed and flat spacetime without gravity. General Relativity extends this to include gravity, describing it as the geometric curvature of spacetime.",
    answerAr: "النسبية الخاصة تهتم بالسرعات العالية والزمن في أطر مسطحة دون جاذبية. بينما النسبية العامة تشمل الجاذبية وتفسرها كتشوه في نسيج الزمكان.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 59,
    question: "What is an event horizon?",
    questionAr: "ما هو أفق الحدث للثقب الأسود؟",
    answer: "The boundary surrounding a black hole beyond which the gravitational pull is so strong that nothing, not even light, can escape. It is the boundary of no return.",
    answerAr: "هو الحد المحيط بالثقب الأسود والذي تصبح جاذبيته عنده مطلقة، بحيث لا يستطيع أي شيء الإفلات منه بعد عبوره، ولا حتى الضوء.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 60,
    question: "What are Kepler's laws of planetary motion?",
    questionAr: "ما هي قوانين كبلر لحركة الكواكب؟",
    answer: "Three scientific laws describing how planets orbit the Sun, establishing that orbits are ellipses, planets sweep equal areas in equal times, and orbital periods relate to distance.",
    answerAr: "ثلاثة قوانين فلكية تصف حركة الكواكب حول الشمس، وأهمها أن المدارات بيضاوية الشكل وليست دائرية تامة.",
    category: "Forces & Gravity",
    categoryAr: "القوى والجاذبية"
  },
  {
    id: 61,
    question: "How do electromagnets work?",
    questionAr: "كيف يعمل المغناطيس الكهربائي؟",
    answer: "A magnetic field is created when an electric current flows through a wire coil, often wound around a ferromagnetic core (like iron) to multiply and concentrate the magnetic flux.",
    answerAr: "ينشأ حقل مغناطيسي مؤقت نتيجة تدفق تيار كهربائي عبر سلك ملفوف حول قلب من الحديد لتركيز ومضاعفة هذا المجال المغناطيسي.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 62,
    question: "What is a Faraday Cage?",
    questionAr: "ما هو قفص فاراداي الشهير؟",
    answer: "An enclosure made of conducting materials that blocks external static and non-static electric fields, protecting delicate electronics inside from electrostatic discharges.",
    answerAr: "حاوية مصنوعة من مواد موصلة تقوم بإلغاء المجالات الكهربائية الخارجية، مما يحمي الأجهزة الحساسة في داخلها من الصدمات والبرق.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 63,
    question: "Is there friction in outer space?",
    questionAr: "هل يوجد احتكاك في الفضاء الخارجي؟",
    answer: "No, or almost none! Outer space is a vacuum with extremely low particle density, meaning objects encounter virtually no molecular resistance or friction to slow them down.",
    answerAr: "لا، أو يكاد ينعدم! فالمركبات في الفضاء تسير دون مواجهة احتكاك جزيئي يذكر لعدم وجود غلاف جوي هناك يبطئ سرعتها.",
    category: "Inertia & Mechanics",
    categoryAr: "القصور الذاتي والميكانيكا"
  },
  {
    id: 64,
    question: "Why doesn't the Moon crash into Earth?",
    questionAr: "لماذا لا يسقط القمر ويصطدم بالأرض؟",
    answer: "Because of its orbital speed! The Moon is falling toward Earth due to gravity, but its high forward velocity matches this fall, keeping it in a continuous orbital trajectory around Earth.",
    answerAr: "بسبب سرعته المدارية! يسقط القمر باستمرار نحو الأرض بفعل الجاذبية، لكن سرعته الجانبية العالية تجعله يتجاوز انحناء الأرض ليظل في مدار مستقر.",
    category: "Forces & Gravity",
    categoryAr: "القوى والجاذبية"
  },
  {
    id: 65,
    question: "What are solar winds?",
    questionAr: "ما هي الرياح الشمسية الفلكية؟",
    answer: "A continuous stream of charged particles (protons and electrons) ejected from the Sun's upper atmosphere, traveling at high speeds across the solar system.",
    answerAr: "تدفق مستمر من الجسيمات المشحونة (بروتونات وإلكترونات) تنطلق من هالة الشمس الخارجية وتنتشر بسرعة عالية في الفضاء الكوني.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 66,
    question: "What is the strong nuclear force?",
    questionAr: "ما هي القوة النووية القوية؟",
    answer: "The strongest fundamental force in nature, acting at microscopic ranges to bind protons and neutrons together inside atomic nuclei, overcoming electromagnetic repulsion.",
    answerAr: "أقوى القوى الأساسية في الكون، وتعمل في مدى مجهري قصير جداً لربط البروتونات والنيوترونات معاً داخل النواة وتغلب التنافر الكهربائي.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 67,
    question: "What is the weak nuclear force?",
    questionAr: "ما هي القوة النووية الضعيفة؟",
    answer: "A fundamental force responsible for subatomic radioactive decay (like beta decay) and facilitating the nuclear fusion reactions that power stars.",
    answerAr: "إحدى القوى الطبيعية الأساسية، وهي المسؤولة عن الاضمحلال الإشعاعي للجسيمات (مثل بيتا) وتحفز اندماج النجوم.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 68,
    question: "What is the Higgs Boson?",
    questionAr: "ما هو بوزون هيغز في الفيزياء؟",
    answer: "An elementary particle associated with the Higgs field, which gives mass to other fundamental particles (like quarks and leptons) through their continuous interactions with it.",
    answerAr: "جسيم أولي يرتبط بمجال هيغز، وهو المجال المسؤول عن منح الكتلة للجسيمات الأساسية الأخرى عبر الاحتكاك به.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 69,
    question: "What is antimatter?",
    questionAr: "ما هي المادة المضادة العجيبة؟",
    answer: "Matter composed of antiparticles which have the same mass as ordinary particles but opposite physical charges (like positrons and antiprotons). When they meet, they annihilate into energy.",
    answerAr: "مادة تتكون من جسيمات مضادة تمتلك نفس كتلة الجسيمات العادية لكن بشحنات معاكسة (كالبوزيترون). فنائها يولد طاقة هائلة.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 70,
    question: "What is a wormhole?",
    questionAr: "ما هو الثقب الدودي الافتراضي؟",
    answer: "A theoretical bridge or shortcut through spacetime predicted by Einstein's equations, connecting two distant points in the universe or potentially different times.",
    answerAr: "ممر أو جسر افتراضي عبر نسيج الزمكان تتنبأ به معادلات أينشتاين، يربط بين نقطتين متباعدتين جداً في الكون السحيق.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 71,
    question: "What is a white dwarf?",
    questionAr: "ما هو القزم الأبيض في نهاية النجوم؟",
    answer: "A very dense stellar remnant composed mostly of electron-degenerate matter, representing the final evolutionary stage of stars like our Sun once they shed their outer layers.",
    answerAr: "بقايا نجمية كثيفة جداً ومستقرة، تمثل المرحلة النهائية لتطور النجوم متوسطة الكتلة (مثل شمسنا) بعد نفاد وقودها النووي.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 72,
    question: "What is a neutron star?",
    questionAr: "ما هو النجم النيوتروني فائق الكثافة؟",
    answer: "The collapsed core of a massive supergiant star, composed almost entirely of neutrons packed tightly by extreme gravity. A teaspoon of neutron star matter would weigh billions of tons.",
    answerAr: "نواة منهارة لنجم عملاق، تتكون بالكامل تقريباً من النيوترونات المتراصة. ملعقة صغيرة من مادته تزن مليارات الأطنان.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 73,
    question: "What is a pulsar?",
    questionAr: "ما هو النجم النابض في الفضاء؟",
    answer: "A highly magnetized, rapidly rotating neutron star that emits beams of electromagnetic radiation out of its magnetic poles, appearing to pulse like a lighthouse as it spins.",
    answerAr: "نجم نيوتروني دوار ومغناطيسي للغاية، يطلق حزم ضوء مركّزة من قطبيه المغناطيسيين، فيبدو كأنه ينبض كمنارة فضائية.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 74,
    question: "What is the Chandrasekhar Limit?",
    questionAr: "ما هو حد تشاندراسيخار الفلكي؟",
    answer: "The maximum stable mass of a white dwarf star (approx. 1.4 solar masses). Exceeding this limit causes the star to collapse further into a neutron star or black hole.",
    answerAr: "أقصى كتلة مستقرة يمكن أن يصل إليها القزم الأبيض (حوالي 1.4 كتلة شمسية)، وإذا تجاوزها ينهار متحولاً لنجم نيوتروني.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 75,
    question: "What is Brownian Motion?",
    questionAr: "ما هي الحركة البروانية الميكروسكوبية؟",
    answer: "The random, erratic movement of microscopic particles suspended in a fluid, caused by continuous collisions with the fast-moving atoms or molecules of the medium.",
    answerAr: "الحركة العشوائية للجسيمات الدقيقة المعلقة في مائع، وتنتج عن تصادمها المستمر مع جزيئات الوسط سريعة الحركة.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 76,
    question: "What causes surface tension in liquids?",
    questionAr: "ما سبب ظاهرة التوتر السطحي للماء؟",
    answer: "Cohesive forces between liquid molecules! Molecules at the surface have fewer neighbors, so they attract each other more strongly, creating a stretchable 'elastic skin' effect.",
    answerAr: "قوى التماسك بين جزيئات السائل! فالجزيئات على السطح تنجذب لبعضها بقوة أكبر لعدم وجود جزيئات فوقها، مشكلة غشاء مرناً.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 77,
    question: "What is capillary action?",
    questionAr: "ما هي الخاصية الشعرية للسوائل؟",
    answer: "The ability of a liquid to flow in narrow spaces without the assistance of, or in opposition to, external forces like gravity, driven by adhesion and cohesion.",
    answerAr: "قدرة السوائل على الارتفاع والتغلغل في الأنابيب الضيقة ضد الجاذبية، بفعل قوى التلاصق والتماسك، كصعود الماء في النبات.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 78,
    question: "What is viscosity?",
    questionAr: "ما هي لزوجة السوائل في الفيزياء؟",
    answer: "A fluid's natural resistance to gradual deformation or flow. High-viscosity fluids (like honey) flow slowly, while low-viscosity fluids (like water) flow easily.",
    answerAr: "مقياس لمقاومة المائع للجريان والتدفق. الموائع عالية اللزوجة (كالعسل) تتدفق ببطء، ومنخفضة اللزوجة تسيل بيسر.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 79,
    question: "What is Pascal's Principle?",
    questionAr: "ما هو مبدأ باسكال الهيدروليكي؟",
    answer: "A law stating that pressure applied to an enclosed fluid is transmitted undiminished to every portion of the fluid and the walls of its container, enabling hydraulic lifts.",
    answerAr: "قانون ينص على أن الضغط المسلط على سائل محصور ينتقل بالتساوي لجميع أجزاء السائل وجدران الوعاء، وهو أساس الرافعات.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 80,
    question: "What is Archimedes' Principle of buoyancy?",
    questionAr: "ما هو مبدأ أرخميدس للطفو؟",
    answer: "An upward force (buoyancy) exerted on any body placed in a fluid is equal to the weight of the fluid that the body displaces, deciding whether an object floats.",
    answerAr: "قوة الدفع الصاعدة المؤثرة على جسم مغمور في مائع تساوي وزن المائع الذي يزيحه هذا الجسم، وهي التي تحدد طفو السفن.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 81,
    question: "Why don't we fall through solid floors?",
    questionAr: "لماذا لا نخترق الأرض الصلبة عند الوقوف؟",
    answer: "Due to electrostatic repulsion! The electrons in your shoes repel the electrons in the floor's atoms with immense force (the electromagnetic force), keeping you afloat.",
    answerAr: "بسبب التنافر الكهرومغناطيسي! الإلكترونات في ذرات حذائك تتنافر بقوة هائلة مع الإلكترونات في ذرات الأرض، مما يحول دون تداخلهما.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 82,
    question: "How do nuclear power plants work?",
    questionAr: "كيف تولد محطات الطاقة النووية الكهرباء؟",
    answer: "They use nuclear fission to split heavy atoms (like uranium), releasing massive heat to boil water into steam, which spins large turbines connected to electric generators.",
    answerAr: "تستخدم الانشطار النووي لتفتيت أنوية اليورانيوم، مما يولد حرارة هائلة تغلي الماء لتدوير توربينات ضخمة تولد تياراً.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 83,
    question: "What is nuclear fusion vs fission?",
    questionAr: "ما الفرق بين الاندماج والانشطار النووي؟",
    answer: "Fusion combines light atomic nuclei (like hydrogen) into heavier ones (like helium), while fission splits heavy nuclei (like uranium) into lighter ones. Both release immense energy.",
    answerAr: "الاندماج يدمج ذرات خفيفة لإنتاج أثقل (كالهيدروجين)، والانشطار يفتت ذرة ثقيلة (كاليورانيوم). كلاهما يحرر طاقة مذهلة.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 84,
    question: "What are cosmic rays?",
    questionAr: "ما هي الأشعة الكونية الفضائية؟",
    answer: "Extremely high-energy protons and atomic nuclei traveling through space at nearly the speed of light, originating from supernovas and deep cosmic explosions.",
    answerAr: "بروتونات وأنوية ذرات ذات طاقة خارقة تسافر في الفضاء بسرعة تقارب الضوء، وتنشأ من انفجارات النجوم العظمى.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 85,
    question: "What is a magnetar?",
    questionAr: "ما هو النجم المغناطيسي (المغناطار)؟",
    answer: "An exotic type of neutron star with an extremely powerful magnetic field, a trillion times stronger than Earth's, capable of dissolving chemical bonds at near distances.",
    answerAr: "نوع من النجوم النيوترونية يمتلك أقوى حقل مغناطيسي معروف في الكون (أقوى بمليار مرة من الأرض)، لدرجة تمزق الروابط الكيميائية.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 86,
    question: "What is Hubble's Law?",
    questionAr: "ما هو قانون هابل الفلكي للتوسع؟",
    answer: "An astronomical observation stating that the speed at which a galaxy is moving away from us is directly proportional to its distance, proving that the universe is expanding.",
    answerAr: "ملاحظة فلكية تقرر أن سرعة ابتعاد المجرات عنا تتناسب طردياً مع مدى بعدها، وهو الدليل الرئيسي على تمدد الكون.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 87,
    question: "What is the Big Bang Theory?",
    questionAr: "ما هي نظرية الانفجار العظيم؟",
    answer: "The leading cosmological model explaining that the universe expanded from an extremely hot, dense point (singularity) approximately 13.8 billion years ago.",
    answerAr: "النموذج الكوني الأكثر قبولاً، ويوضح أن الكون نشأ وتوسع من نقطة متناهية السخونة والكثافة قبل حوالي 13.8 مليار سنة.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 88,
    question: "What are gravitational waves?",
    questionAr: "ما هي أمواج الجاذبية التي تم رصدها؟",
    answer: "Ripples in the fabric of spacetime caused by violent cosmic events, such as colliding black holes, traveling across the universe at the speed of light.",
    answerAr: "تموجات في نسيج الزمكان تسببها أحداث كونية عنيفة، مثل اصطدام ثقوب سوداء، وتنتقل عبر الفضاء بسرعة الضوء.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 89,
    question: "What did the Michelson-Morley Experiment prove?",
    questionAr: "ماذا أثبتت تجربة ميكلسون ومورلي؟",
    answer: "It disproved the existence of 'luminiferous aether' (a medium once thought to carry light), showing that the speed of light is constant in all directions and frames.",
    answerAr: "أثبتت عدم وجود ما كان يسمى 'الأثير' كوسط ناقل للضوء، وأكدت أن سرعة الضوء ثابتة ومستقلة عن حركة الراصد.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 90,
    question: "What is blackbody radiation?",
    questionAr: "ما هو إشعاع الجسم الأسود في الفيزياء؟",
    answer: "The idealized electromagnetic radiation emitted by a perfectly opaque, non-reflective body in thermodynamic equilibrium, depending purely on its temperature.",
    answerAr: "الإشعاع الكهرومغناطيسي المنبعث من جسم مثالي يمتص كل الإشعاعات الساقطة عليه، ويرتبط طيفه بدرجة حرارته فقط.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 91,
    question: "What is Planck's Constant?",
    questionAr: "ما هو ثابت بلانك الكوانتي؟",
    answer: "A fundamental physical constant linking the energy of a photon to its electromagnetic frequency, acting as the foundation stone of quantum mechanics.",
    answerAr: "ثابت فيزيائي أساسي يربط بين طاقة فوتون الضوء وتردده، ويمثل حجر الأساس الذي تأسست عليه ميكانيكا الكم.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 92,
    question: "What is the Bohr Model of the atom?",
    questionAr: "ما هو نموذج بور لتركيب الذرة؟",
    answer: "A model describing atoms as small, positively charged nuclei surrounded by electrons orbiting in specific quantized, circular energy levels.",
    answerAr: "نموذج يصف الذرة بنواة موجبة تدور حولها الإلكترونات في مدارات دائرية محددة ومنفصلة ذات طاقة مكممة.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 93,
    question: "What causes a supernova explosion?",
    questionAr: "ما الذي يسبب انفجار المستعر الأعظم؟",
    answer: "A supermassive star runs out of nuclear fuel, collapsing under its own massive gravity until its outer layers bounce back in a titanic, blinding explosion.",
    answerAr: "نفاد الوقود النووي في قلب نجم عملاق، مما يجعله ينهار تحت وطأة جاذبيته ثم ينفجر قاذفاً مادته في الفضاء اللامع.",
    category: "Relativity & Mechanics",
    categoryAr: "النسبية والميكانيكا"
  },
  {
    id: 94,
    question: "What is quantum tunneling?",
    questionAr: "ما هو النفق الكمي العجيب؟",
    answer: "A quantum process where a microscopic particle passes through a potential energy barrier that it classically shouldn't have enough energy to overcome.",
    answerAr: "ظاهرة كمومية تسمح للجسيمات الدقيقة بعبور حواجز طاقة مرتفعة لم يكن بإمكانها تجاوزها بموجب الميكانيكا الكلاسيكية.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 95,
    question: "What is Schrödinger's wave equation?",
    questionAr: "ما هي معادلة شرودنجر الموجية؟",
    answer: "The fundamental mathematical equation in quantum mechanics that calculates the wave function of a quantum system, describing its evolution over time.",
    answerAr: "المعادلة الرياضية الأساسية في ميكانيكا الكم، وتستخدم لحساب الدالة الموجية التي تصف سلوك وحالة الجسيمات الكمومية.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 96,
    question: "What is particle spin?",
    questionAr: "ما هو غزل الجسيمات الأولية؟",
    answer: "An intrinsic form of angular momentum carried by elementary particles, analogous to rotation but behaving as a fundamental quantum property with discrete values.",
    answerAr: "خاصية كمومية أصيلة تشبه الزخم الزاوي، وتحدد اتجاه وعزم الدوران الذاتي للجسيمات دون الذرية (مثل الإلكترونات).",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 97,
    question: "What are quarks?",
    questionAr: "ما هي الكواركات في فيزياء الجسيمات؟",
    answer: "Elementary particles and fundamental constituents of matter, combining in groups of three to form composite hadrons like protons and neutrons.",
    answerAr: "جسيمات أولية أساسية يتكون منها الكون، تندمج معاً في مجموعات ثلاثية لتشكل الهادرونات كالبروتونات والنيوترونات.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 98,
    question: "What are gluons?",
    questionAr: "ما هي الغلوونات الكونية؟",
    answer: "Gauge bosons that act as the exchange particles for the strong nuclear force between quarks, effectively 'gluing' them together to form protons and neutrons.",
    answerAr: "بوزونات القياس التي تلعب دور حاملات القوة النووية القوية بين الكواركات، فتربطها ببعضها كاللاصق لتكوين البروتونات.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 99,
    question: "What is the Standard Model of Particle Physics?",
    questionAr: "ما هو النموذج القياسي لفيزياء الجسيمات؟",
    answer: "The comprehensive classification theory describing three of the four fundamental forces and all known elementary particles in the universe.",
    answerAr: "النظرية العلمية التي تصنف جميع الجسيمات الأولية المكتشفة وتصف ثلاثاً من القوى الأساسية الأربع في الطبيعة.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 100,
    question: "What is Lenz's Law?",
    questionAr: "ما هو قانون لينز للمغناطيسية؟",
    answer: "A law stating that the direction of an induced current always opposes the change in magnetic flux that produced it, conserving overall energy.",
    answerAr: "قانون ينص على أن اتجاه التيار التأثيري المتولد يعاكس دائماً التغير في المجال المغناطيسي المسبب له، حفاظاً على الطاقة.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 101,
    question: "What are eddy currents?",
    questionAr: "ما هي التيارات الدوامية الكهربائية؟",
    answer: "Loops of electrical current induced within bulk conductors by a changing magnetic field, generating heat due to the conductor's resistance.",
    answerAr: "تيارات كهربائية دائرية مغلقة تتولد داخل الموصلات المعدنية السميكة عند تعرضها لمجال مغناطيسي متغير، وتسبب سخونتها.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 102,
    question: "How do step-up and step-down transformers work?",
    questionAr: "كيف تعمل محولات خفض ورفع الجهد؟",
    answer: "They use electromagnetic induction to transfer power between coils. Step-up transformers increase voltage by having more turns in the secondary coil, while step-down decrease it.",
    answerAr: "تعتمد على الحث المتبادل بين ملفين. محول الرفع يزيد الجهد بجعل لفات الملف الثانوي أكثر، ومحول الخفض يفعل العكس.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 103,
    question: "What is superheating and supercooling?",
    questionAr: "ما هو فوق التسخين وفوق التبريد للمواد؟",
    answer: "Superheating is heating a liquid past its boiling point without vaporization. Supercooling is cooling a liquid below its freezing point without solidifying, both requiring high purity.",
    answerAr: "فوق التسخين هو تسخين السائل بعد غليانه دون تحوله لغاز. وفوق التبريد هو تبريده تحت درجة تجمده دون أن يتصلب.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 104,
    question: "What is the Triple Point of a substance?",
    questionAr: "ما هي النقطة الثلاثية للمادة؟",
    answer: "The unique temperature and pressure at which the solid, liquid, and gas phases of a substance can coexist in stable thermodynamic equilibrium.",
    answerAr: "درجة الحرارة والضغط الخاصان بمادة ما، واللذان يسمحان لحالاتها الثلاث (الصلبة والسائلة والغازية) بالوجود معاً في اتزان حراري.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 105,
    question: "What is plasma, the fourth state of matter?",
    questionAr: "ما هي البلازما (الحالة الرابعة للمادة)؟",
    answer: "An ionized gas consisting of highly energetic free electrons and positive ions, conducting electricity and responding strongly to magnetic fields (like in lightning and stars).",
    answerAr: "غاز متأين يتكون من إلكترونات حرة ذات طاقة عالية وأيونات موجبة، يوصل الكهرباء ويتأثر بشدة بالمجالات المغناطيسية.",
    category: "Fluid Dynamics & Matter States",
    categoryAr: "ديناميكا الموائع وحالات المادة"
  },
  {
    id: 106,
    question: "What is thermal expansion?",
    questionAr: "ما هو التمدد الحراري للأجسام؟",
    answer: "The tendency of matter to change its volume, area, or length in response to a change in temperature, caused by atoms vibrating more actively and spreading apart.",
    answerAr: "ميل المادة لزيادة حجمها أو طولها عند ارتفاع درجة حرارتها بفعل تباعد جزيئاتها نتيجة زيادة طاقتها الاهتزازية.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 107,
    question: "What is the Greenhouse Effect?",
    questionAr: "ما هو تأثير الاحتباس الحراري (الصوبة الخضراء)؟",
    answer: "A process where greenhouse gases (like CO2) in the atmosphere absorb thermal infrared radiation emitted by Earth's surface and re-radiate it, warming the planet.",
    answerAr: "عملية تمتص فيها غازات الغلاف الجوي (كثاني أكسيد الكربون) الأشعة تحت الحمراء المنبعثة من الأرض، مما يحبس الدفء.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 108,
    question: "What is a solar eclipse vs a lunar eclipse?",
    questionAr: "ما الفرق بين كسوف الشمس وخسوف القمر؟",
    answer: "A solar eclipse occurs when the Moon passes directly between Earth and the Sun, blocking solar light. A lunar eclipse occurs when Earth passes directly between the Sun and Moon, casting a shadow on the Moon.",
    answerAr: "الكسوف الشمسي يحدث بوقوع القمر بين الأرض والشمس فيحجب ضوءها. والخسوف القمري بوقوع الأرض بين الشمس والقمر فتحجبه.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 109,
    question: "Why is ice slippery?",
    questionAr: "لماذا الجليد زلق وسهل الانزلاق عليه؟",
    answer: "Because of a thin liquid water layer that exists on its surface even below freezing temperatures, acts as a low-friction lubricant when feet or blades apply pressure.",
    answerAr: "بسبب وجود طبقة رقيقة من الماء السائل على سطحه تعمل كمزلق طبيعي، وتتشكل بفعل الضغط أو الانصهار السطحي.",
    category: "Friction & Mechanics",
    categoryAr: "الاحتكاك والميكانيكا"
  },
  {
    id: 110,
    question: "What is a mirage?",
    questionAr: "كيف يتشكل السراب الصحراوي بصرياً؟",
    answer: "An optical illusion caused by atmospheric refraction. Hot air near the ground bends light rays upward, creating a reflection of the sky that looks like a pool of water on the road.",
    answerAr: "خدعة بصرية ناتجة عن انكسار الضوء في طبقات الهواء ذات درجات الحرارة المختلفة القريبة من الأرض، مما يعكس السماء لتبدو كصفحة ماء.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 111,
    question: "What is optical fiber signal loss (attenuation)?",
    questionAr: "ما هو سبب فقدان الإشارة في الألياف الضوئية؟",
    answer: "The reduction in signal strength as light travels through a glass fiber, caused by absorption by impurities and light scattering off micro-defects in the silica glass.",
    answerAr: "ضعف الإشارة الضوئية أثناء سفرها في كابل الألياف الزجاجية، وتنتج عن امتصاص الشوائب للضوء أو تشتته بسبب العيوب المجهرية.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 112,
    question: "What is light polarization?",
    questionAr: "ما هو استقطاب موجات الضوء؟",
    answer: "A property of transverse light waves where the oscillations are restricted to a single plane, often achieved using filters to reduce glare and reflection.",
    answerAr: "خاصية للموجات الضوئية المستعرضة تجعل اهتزازاتها تقتصر على مستوى واحد، ويستخدم في النظارات الشمسية لمنع الوهج.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 113,
    question: "How does a hologram work?",
    questionAr: "كيف يعمل الهولوغرام (التصوير التجسيمي)؟",
    answer: "It records the interference pattern between a reference laser beam and light scattered from an object. When illuminated, it reconstructs a fully 3D optical image of the object.",
    answerAr: "يسجل نمط التداخل لليزر المرجعي والضوء المتشتت من الجسم. وعند إضاءته، يعيد تكوين صورة ثلاثية الأبعاد كاملة في الفراغ.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 114,
    question: "What does LASER stand for?",
    questionAr: "ما معنى كلمة ليزر (LASER) في الفيزياء؟",
    answer: "Light Amplification by Stimulated Emission of Radiation. It produces highly coherent, focused, and monochromatic light beams through atomic stimulated emission processes.",
    answerAr: "تضخيم الضوء بواسطة الانبعاث المستحث للإشعاع. وهو ينتج حزم ضوئية أحادية اللون وعالية التركيز والترابط والاتساق.",
    category: "Optics",
    categoryAr: "البصريات"
  },
  {
    id: 115,
    question: "What are Van der Waals forces?",
    questionAr: "ما هي قوى فان دير فالس الكيميائية؟",
    answer: "Weak, distance-dependent electrostatic attractions between atoms or molecules, arising from transient fluctuations in their electron clouds, keeping neutral gases coherent.",
    answerAr: "قوى جذب كهروستاتيكية ضعيفة بين الذرات المتعادلة، وتنتج عن تغيرات لحظية مؤقتة في كثافة وتوزيع السحب الإلكترونية.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 116,
    question: "What is critical mass?",
    questionAr: "ماذا تعني الكتلة الحرجة للانشطار النووي؟",
    answer: "The minimum amount of fissile material (like Uranium-235) required to sustain a continuous self-supporting nuclear chain reaction, crucial for power reactors.",
    answerAr: "الحد الأدنى من المادة القابلة للانشطار (كاليورانيوم) واللازم لاستدامة سلسلة التفاعلات النووية المتعاقبة تلقائياً وبأمان.",
    category: "Molecular Physics",
    categoryAr: "الفيزياء الجزيئية"
  },
  {
    id: 117,
    question: "What is the Kinetic Molecular Theory?",
    questionAr: "ما هي النظرية الحركية للجزيئات؟",
    answer: "A thermodynamic model describing gases as collections of rapidly moving point particles that collide elastically, explaining properties like pressure and temperature.",
    answerAr: "نموذج فيزيائي يصف الغازات كمجموعات من الجسيمات سريعة الحركة التي تتصادم تصادماً مرناً، مفسراً الضغط والحرارة.",
    category: "Thermodynamics",
    categoryAr: "الديناميكا الحرارية"
  },
  {
    id: 118,
    question: "What is Cherenkov Radiation?",
    questionAr: "ما هو إشعاع شيرينكوف ذو الضوء الأزرق؟",
    answer: "An electromagnetic glow emitted when a charged particle passes through an insulating medium faster than the speed of light in that specific medium, creating a blue glow in nuclear pools.",
    answerAr: "وميض ضوئي ينبعث عندما يتحرك جسيم مشحون في وسط عازل (كالماء) بسرعة تفوق سرعة الضوء في ذلك الوسط، مسبباً توهجاً أزرق.",
    category: "Optics & Light",
    categoryAr: "البصريات والضوء"
  },
  {
    id: 119,
    question: "How do solar panels generate electricity?",
    questionAr: "كيف تحول الخلايا الشمسية الضوء إلى تيار؟",
    answer: "They use the photovoltaic effect! Light photons strike the silicon semiconductor, releasing electrons and forcing them to flow in an electric circuit, creating current.",
    answerAr: "باستخدام التأثير الكهرضوئي! حيث تصطدم فوتونات الضوء بسطح السيليكون شبه الموصل، فتحرر الإلكترونات لتسري كتيار كهربائي.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  },
  {
    id: 120,
    question: "What is wireless inductive charging?",
    questionAr: "كيف يعمل الشحن اللاسلكي الكهرومغناطيسي؟",
    answer: "It uses Faraday's law of induction! An alternating current in the charger's transmitter coil generates an oscillating magnetic field, inducing a current in the receiver coil of the device.",
    answerAr: "يعتمد على قانون فاراداي للحث! يمر تيار متردد بملف الشاحن منتجاً مجالاً مغناطيسياً متذبذباً يحث تياراً مشابهاً بملف الهاتف.",
    category: "Electromagnetism",
    categoryAr: "الكهرومغناطيسية"
  }
];

function generateAdditionalQuestions(baseList: QAItem[], targetCount: number): QAItem[] {
  const result = [...baseList];
  let currentId = baseList.length + 1;
  const needed = targetCount - baseList.length;

  if (needed <= 0) return result;

  // Let's create multiple template generators to produce rich variations.
  // We need to generate around 380 questions. Let's make sure our generator loop is extremely robust and can generate thousands if needed.

  // 1. Weight on other planets
  const planets = [
    { name: "Mars", nameAr: "المريخ", gravity: 3.71 },
    { name: "Jupiter", nameAr: "المشتري", gravity: 24.79 },
    { name: "Venus", nameAr: "الزهرة", gravity: 8.87 },
    { name: "Saturn", nameAr: "زحل", gravity: 10.44 },
    { name: "Uranus", nameAr: "أورانوس", gravity: 8.69 },
    { name: "Neptune", nameAr: "نبتون", gravity: 11.15 },
    { name: "Mercury", nameAr: "عطارد", gravity: 3.7 },
    { name: "the Moon", nameAr: "القمر", gravity: 1.62 },
    { name: "Pluto", nameAr: "بلوتو", gravity: 0.62 }
  ];

  // 2. Light travel times
  const distances = [
    { name: "Mercury", nameAr: "عطارد", time: "3.2 minutes", timeAr: "3.2 دقائق" },
    { name: "Venus", nameAr: "الزهرة", time: "6 minutes", timeAr: "6 دقائق" },
    { name: "Earth", nameAr: "الأرض", time: "8.3 minutes", timeAr: "8.3 دقائق" },
    { name: "Mars", nameAr: "المريخ", time: "12.7 minutes", timeAr: "12.7 دقيقة" },
    { name: "Jupiter", nameAr: "المشتري", time: "43 minutes", timeAr: "43 دقيقة" },
    { name: "Saturn", nameAr: "زحل", time: "1.3 hours", timeAr: "1.3 ساعة" },
    { name: "Uranus", nameAr: "أورانوس", time: "2.7 hours", timeAr: "2.7 ساعة" },
    { name: "Neptune", nameAr: "نبتون", time: "4.2 hours", timeAr: "4.2 ساعة" },
    { name: "Pluto", nameAr: "بلوتو", time: "5.5 hours", timeAr: "5.5 ساعة" }
  ];

  // 3. Escape velocities
  const escapes = [
    { name: "Earth", nameAr: "الأرض", vel: "11.2 km/s", velAr: "11.2 كم/ثانية" },
    { name: "the Moon", nameAr: "القمر", vel: "2.4 km/s", velAr: "2.4 كم/ثانية" },
    { name: "Mars", nameAr: "المريخ", vel: "5.0 km/s", velAr: "5.0 كم/ثانية" },
    { name: "Jupiter", nameAr: "المشتري", vel: "59.5 km/s", velAr: "59.5 كم/ثانية" },
    { name: "the Sun", nameAr: "الشمس", vel: "618 km/s", velAr: "618 كم/ثانية" },
    { name: "Saturn", nameAr: "زحل", vel: "35.5 km/s", velAr: "35.5 كم/ثانية" },
    { name: "Venus", nameAr: "الزهرة", vel: "10.4 km/s", velAr: "10.4 كم/ثانية" },
    { name: "Mercury", nameAr: "عطارد", vel: "4.3 km/s", velAr: "4.3 كم/ثانية" }
  ];

  // 4. Star temperatures
  const starTemps = [
    { type: "a Red Dwarf star", typeAr: "النجم القزم الأحمر", temp: "2,500 to 3,500 K", tempAr: "2,500 إلى 3,500 كلفن" },
    { type: "the Sun (a Yellow Dwarf)", typeAr: "الشمس (قزم أصفر)", temp: "5,778 K", tempAr: "5,778 كلفن" },
    { type: "a Blue Supergiant star", typeAr: "النجم العملاق الأزرق الفائق", temp: "20,000 to 50,000 K", tempAr: "20,000 إلى 50,000 كلفن" },
    { type: "a Red Supergiant star", typeAr: "النجم العملاق الأحمر الفائق", temp: "3,000 to 4,500 K", tempAr: "3,000 إلى 4,500 كلفن" },
    { type: "a White Dwarf star", typeAr: "القزم الأبيض", temp: "8,000 to 25,000 K", tempAr: "8,000 إلى 25,000 كلفن" }
  ];

  // 5. Half lives of radioactive elements
  const isotopes = [
    { name: "Uranium-238", nameAr: "اليورانيوم-238", halfLife: "4.468 billion years", halfLifeAr: "4.468 مليار سنة" },
    { name: "Carbon-14", nameAr: "الكربون-14", halfLife: "5,730 years", halfLifeAr: "5,730 سنة" },
    { name: "Radium-226", nameAr: "الراديوم-226", halfLife: "1,600 years", halfLifeAr: "1,600 سنة" },
    { name: "Polonium-210", nameAr: "البولونيوم-210", halfLife: "138 days", halfLifeAr: "138 يوماً" },
    { name: "Cesium-137", nameAr: "السيزيوم-137", halfLife: "30 years", halfLifeAr: "30 سنة" },
    { name: "Iodine-131", nameAr: "اليود-131", halfLife: "8 days", halfLifeAr: "8 أيام" }
  ];

  // 6. Discoverers / formulators
  const geniuses = [
    { topic: "the Theory of General Relativity", topicAr: "نظرية النسبية العامة", name: "Albert Einstein", nameAr: "ألبرت أينشتاين" },
    { topic: "the Laws of Gravitation and Motion", topicAr: "قوانين الحركة والجاذبية الكونية", name: "Isaac Newton", nameAr: "إسحاق نيوتن" },
    { topic: "Electromagnetic Induction", topicAr: "ظاهرة الحث الكهرومغناطيسي", name: "Michael Faraday", nameAr: "مايكل فاراداي" },
    { topic: "Quantum Planck Constant", topicAr: "ثابت بلانك الكوانتي الأساسي", name: "Max Planck", nameAr: "ماكس بلانك" },
    { topic: "the Expansion of the Universe", topicAr: "ظاهرة توسع وتمدد الكون الكوني", name: "Edwin Hubble", nameAr: "إدوين هابل" },
    { topic: "the Uncertainty Principle", topicAr: "مبدأ عدم اليقين (الشك) الكمومي", name: "Werner Heisenberg", nameAr: "فيرنر هيزنبرغ" },
    { topic: "the Wave Equation of Quantum Mechanics", topicAr: "المعادلة الموجية لميكانيكا الكم", name: "Erwin Schrödinger", nameAr: "إروين شرودنغر" },
    { topic: "the discovery of Radium and Polonium", topicAr: "اكتشاف عنصري الراديوم والبولونيوم المشعين", name: "Marie Curie", nameAr: "ماري كوري" },
    { topic: "the Heliocentric Solar System model", topicAr: "نموذج مركزية الشمس للنظام الشمسي", name: "Nicolaus Copernicus", nameAr: "نيكولاس كوبرنيكوس" },
    { topic: "the Electromagnetic field equations", topicAr: "معادلات المجال الكهرومغناطيسي المتكاملة", name: "James Clerk Maxwell", nameAr: "جيمس كليرك ماكسويل" }
  ];

  // 7. Speed of sound in different mediums
  const soundSpeeds = [
    { medium: "Air", mediumAr: "الهواء", speed: "343 m/s", speedAr: "343 متراً في الثانية" },
    { medium: "Water", mediumAr: "الماء", speed: "1,482 m/s", speedAr: "1,482 متراً في الثانية" },
    { medium: "Iron", mediumAr: "الحديد", speed: "5,120 m/s", speedAr: "5,120 متراً في الثانية" },
    { medium: "Glass", mediumAr: "الزجاج", speed: "4,540 m/s", speedAr: "4,540 متراً في الثانية" },
    { medium: "Helium", mediumAr: "الهيليوم", speed: "972 m/s", speedAr: "972 متراً في الثانية" }
  ];

  // 8. Physical charge of elementary particles
  const particleCharges = [
    { particle: "an Electron", particleAr: "الإلكترون", charge: "-1 (Negative)", chargeAr: "-1 (سالبة)" },
    { particle: "a Proton", particleAr: "البروتون", charge: "+1 (Positive)", chargeAr: "+1 (موجبة)" },
    { particle: "a Neutron", particleAr: "النيوترون", charge: "0 (Neutral)", chargeAr: "0 (متعادلة)" },
    { particle: "a Positron", particleAr: "البوزيترون (الإلكترون المضاد)", charge: "+1 (Positive)", chargeAr: "+1 (موجبة)" },
    { particle: "a Photon", particleAr: "الفوتون", charge: "0 (Neutral / No charge)", chargeAr: "0 (متعادلة / لا شحنة لها)" }
  ];

  // 9. Light wavelengths
  const wavelengths = [
    { color: "Violet", colorAr: "البنفسجي", range: "380 - 450 nm", rangeAr: "380 - 450 نانومتر" },
    { color: "Blue", colorAr: "الأزرق", range: "450 - 495 nm", rangeAr: "450 - 495 نانومتر" },
    { color: "Green", colorAr: "الأخضر", range: "495 - 570 nm", rangeAr: "495 - 570 نانومتر" },
    { color: "Yellow", colorAr: "الأصفر", range: "570 - 590 nm", rangeAr: "570 - 590 نانومتر" },
    { color: "Orange", colorAr: "البرتقالي", range: "590 - 620 nm", rangeAr: "590 - 620 نانومتر" },
    { color: "Red", colorAr: "الأحمر", range: "620 - 750 nm", rangeAr: "620 - 750 نانومتر" }
  ];

  // 10. Kepler's Laws details
  const keplerLaws = [
    { num: "First", numAr: "الأول", text: "all planets move in elliptical orbits with the Sun at one focus", textAr: "أن جميع الكواكب تدور في مدارات إهليلجية (بيضاوية) وتكون الشمس في إحدى البؤرتين" },
    { num: "Second", numAr: "الثاني", text: "a line segment joining a planet and the Sun sweeps out equal areas during equal intervals of time", textAr: "أن الخط الواصل بين الكوكب والشمس يمسح مساحات متساوية في أزمنة متساوية" },
    { num: "Third", numAr: "الثالث", text: "the square of the orbital period of a planet is directly proportional to the cube of the semi-major axis of its orbit", textAr: "أن مربع المدة المدارية للكوكب يتناسب طردياً مع مكعب المحور شبه الأكبر لمداره" }
  ];

  // 11. Core Physics Laws description Q&A
  const coreLaws = [
    { law: "Newton's First Law of Motion", lawAr: "قانون نيوتن الأول للحركة", desc: "an object remains at rest or in uniform motion unless acted upon by an external force", descAr: "أن الجسم الساكن يبقى ساكناً والجسم المتحرك يبقى متحركاً ما لم تؤثر عليه قوة خارجية" },
    { law: "Newton's Second Law of Motion", lawAr: "قانون نيوتن الثاني للحركة", desc: "the acceleration of an object is directly proportional to the net force acting on it and inversely proportional to its mass (F=ma)", descAr: "أن تسارع الجسم يتناسب طردياً مع القوة المؤثرة عليه وعكسياً مع كتلته (F=ma)" },
    { law: "Newton's Third Law of Motion", lawAr: "قانون نيوتن الثالث للحركة", desc: "for every action, there is an equal and opposite reaction", descAr: "أن لكل فعل رد فعل مساوٍ له في المقدار ومعاكس له في الاتجاه" },
    { law: "the First Law of Thermodynamics", lawAr: "القانون الأول للديناميكا الحرارية", desc: "energy cannot be created or destroyed, only transformed from one form to another (Conservation of Energy)", descAr: "أن الطاقة لا تفنى ولا تستحدث من العدم، بل تتحول من شكل إلى آخر (قانون حفظ الطاقة)" },
    { law: "the Second Law of Thermodynamics", lawAr: "القانون الثاني للديناميكا الحرارية", desc: "the total entropy of an isolated system always increases over time, indicating the direction of natural thermal processes", descAr: "أن الاعتلال (الإنتروبيا) الكلية لنظام معزول تزداد دائماً بمرور الوقت، مما يثبت اتجاه العمليات الطبيعية" },
    { law: "the Third Law of Thermodynamics", lawAr: "القانون الثالث للديناميكا الحرارية", desc: "as the temperature of a system approaches absolute zero, its entropy approaches a constant minimum value", descAr: "عندما تقترب درجة حرارة النظام من الصفر المطلق، فإن الإنتروبيا تقترب من قيمة دنيا ثابتة" },
    { law: "Coulomb's Law", lawAr: "قانون كولوم للشحنات", desc: "the electrostatic force between two charges is directly proportional to the product of the charges and inversely proportional to the square of the distance between them", descAr: "أن القوة الكهربائية بين شحنتين تتناسب طردياً مع حاصل ضربهما وعكسياً مع مربع المسافة الفاصلة بينهما" },
    { law: "Ohm's Law", lawAr: "قانون أوم للكهرباء", desc: "the electric current through a conductor between two points is directly proportional to the voltage across the two points (V=IR)", descAr: "أن التيار المار في موصل يتناسب طردياً مع فرق الجهد بين طرفيه (V=IR)" }
  ];

  // 12. Celestial distances / Cosmic measurements
  const cosmicScales = [
    { concept: "Astronomical Unit (AU)", conceptAr: "الوحدة الفلكية (AU)", val: "average distance between the Earth and the Sun, which is approximately 150 million kilometers", valAr: "متوسط المسافة بين الأرض والشمس، وتساوي تقريباً 150 مليون كيلومتر" },
    { concept: "Light-Year", conceptAr: "السنة الضوئية", val: "distance that light travels in a vacuum in one Earth year, which is about 9.46 trillion kilometers", valAr: "المسافة التي يقطعها الضوء في الفراغ خلال سنة أرضية واحدة، وتساوي حوالي 9.46 تريليون كيلومتر" },
    { concept: "Parsec", conceptAr: "الفرسخ الفلكي", val: "distance at which one astronomical unit subtends an angle of one arcsecond, roughly equal to 3.26 light-years", valAr: "المسافة التي تقابل زاوية اختلاف منظر مقدارها ثانية قوسية واحدة، وتساوي تقريباً 3.26 سنة ضوئية" }
  ];

  // 13. Deep Space and Galaxy facts
  const galaxies = [
    { name: "Andromeda", nameAr: "أندروميدا (المرأة المسلسلة)", type: "Spiral", typeAr: "حلزونية", dist: "2.5 million light-years", distAr: "2.5 مليون سنة ضوئية" },
    { name: "Triangulum", nameAr: "المثلث (M33)", type: "Spiral", typeAr: "حلزونية", dist: "3.0 million light-years", distAr: "3.0 مليون سنة ضوئية" },
    { name: "Large Magellanic Cloud", nameAr: "سحابة ماجلان الكبرى", type: "Irregular", typeAr: "غير منتظمة", dist: "163,000 light-years", distAr: "163,000 سنة ضوئية" },
    { name: "Small Magellanic Cloud", nameAr: "سحابة ماجلان الصغرى", type: "Irregular", typeAr: "غير منتظمة", dist: "200,000 light-years", distAr: "200,000 سنة ضوئية" }
  ];

  // Loop of templates to generate exactly the required amount of questions
  let index = 0;
  while (result.length < targetCount) {
    const cycle = index % 13;
    let qa: QAItem | null = null;

    if (cycle === 0) {
      // Weight planet template
      const pl = planets[index % planets.length];
      const massVal = 10 + (index * 5) % 150;
      const weight = (massVal * pl.gravity).toFixed(1);
      qa = {
        id: currentId,
        question: `What is the gravitational weight of a ${massVal} kg object on the surface of ${pl.name}?`,
        questionAr: `ما هو الوزن الجاذبي لجسم كتلته ${massVal} كجم على سطح كوكب ${pl.nameAr}؟`,
        answer: `On ${pl.name}, gravity is ${pl.gravity} m/s². The weight is calculated as Mass × Gravity: ${massVal} kg × ${pl.gravity} m/s² = ${weight} Newtons.`,
        answerAr: `على سطح كوكب ${pl.nameAr}، تبلغ الجاذبية ${pl.gravity} م/ث². يتم حساب الوزن بضرب الكتلة في الجاذبية: ${massVal} كجم × ${pl.gravity} م/ث² = ${weight} نيوتن.`,
        category: "Forces & Gravity",
        categoryAr: "القوى والجاذبية"
      };
    } else if (cycle === 1) {
      // Light travel time template
      const dist = distances[index % distances.length];
      qa = {
        id: currentId,
        question: `How long does it take sunlight to travel from the Sun to ${dist.name}?`,
        questionAr: `كم يستغرق ضوء الشمس للوصول إلى كوكب ${dist.nameAr}؟`,
        answer: `Light traveling at 300,000 km/s takes approximately ${dist.time} to cross the vast space between the Sun and ${dist.name}.`,
        answerAr: `يستغرق الضوء السافر بسرعة 300 ألف كم/ثانية حوالي ${dist.timeAr} لعبور المسافة الفضائية الهائلة بين الشمس وكوكب ${dist.nameAr}.`,
        category: "Optics & Light",
        categoryAr: "البصريات والضوء"
      };
    } else if (cycle === 2) {
      // Escape velocity template
      const esc = escapes[index % escapes.length];
      qa = {
        id: currentId,
        question: `What is the escape velocity required to break free from the gravity of ${esc.name}?`,
        questionAr: `ما هي سرعة الإفلات المطلوبة للتحرر من جاذبية كوكب ${esc.nameAr}؟`,
        answer: `To escape the gravitational field of ${esc.name} permanently, a spacecraft must reach a minimum speed of ${esc.vel}.`,
        answerAr: `للإفلات تماماً من حقل الجاذبية لكوكب ${esc.nameAr}، يجب أن تصل سرعة المركبة الفضائية إلى ${esc.velAr} كحد أدنى.`,
        category: "Forces & Gravity",
        categoryAr: "القوى والجاذبية"
      };
    } else if (cycle === 3) {
      // Star temperatures template
      const st = starTemps[index % starTemps.length];
      qa = {
        id: currentId,
        question: `What is the typical surface temperature of ${st.type}?`,
        questionAr: `ما هي درجة حرارة السطح النموذجية لـ ${st.typeAr}؟`,
        answer: `The surface temperature of ${st.type} is around ${st.temp}, which determines its color and radiation spectrum.`,
        answerAr: `تبلغ درجة حرارة سطح ${st.typeAr} حوالي ${st.tempAr}، وهي التي تحدد لونه الظاهري وطيفه الإشعاعي.`,
        category: "Thermodynamics",
        categoryAr: "الديناميكا الحرارية"
      };
    } else if (cycle === 4) {
      // Isotopes half-lives
      const iso = isotopes[index % isotopes.length];
      qa = {
        id: currentId,
        question: `What is the physical half-life of the radioactive isotope ${iso.name}?`,
        questionAr: `ما هو عمر النصف الفعلي للنظير المشع ${iso.nameAr}؟`,
        answer: `The half-life of ${iso.name}, representing the time required for half of its atoms to decay, is ${iso.halfLife}.`,
        answerAr: `عمر النصف للنظير ${iso.nameAr}، وهو الوقت اللازم لاضمحلال نصف أنوية ذراته المشعة، يبلغ ${iso.halfLifeAr}.`,
        category: "Molecular Physics",
        categoryAr: "الفيزياء الجزيئية"
      };
    } else if (cycle === 5) {
      // Genius discoverers
      const gen = geniuses[index % geniuses.length];
      qa = {
        id: currentId,
        question: `Who is historically credited with formulating or discovering ${gen.topic}?`,
        questionAr: `من هو العالم الذي صاغ أو اكتشف تاريخياً ${gen.topicAr}؟`,
        answer: `The prominent physicist ${gen.name} is credited with ${gen.topic}, laying a cornerstone of modern physics.`,
        answerAr: `يعود الفضل للعالم الفيزيائي الفذ ${gen.nameAr} في ${gen.topicAr}، وهو ما شكل حجر أساس للفيزياء الحديثة.`,
        category: "Classical Mechanics",
        categoryAr: "الميكانيكا الكلاسيكية"
      };
    } else if (cycle === 6) {
      // Sound speeds
      const s = soundSpeeds[index % soundSpeeds.length];
      qa = {
        id: currentId,
        question: `What is the approximate speed of sound waves traveling in ${s.medium} at room temperature?`,
        questionAr: `ما هي السرعة التقريبية للموجات الصوتية عند انتقالها في وسط ${s.mediumAr}؟`,
        answer: `In ${s.medium}, sound travels at a speed of approximately ${s.speed}, varying with temperature and medium density.`,
        answerAr: `في وسط ${s.mediumAr}، ينتقل الصوت بسرعة تقارب ${s.speedAr}، وتتغير السرعة بتغير درجة الحرارة وكثافة المادة.`,
        category: "Acoustics & Waves",
        categoryAr: "الصوتيات والموجات"
      };
    } else if (cycle === 7) {
      // Particle charges
      const ch = particleCharges[index % particleCharges.length];
      qa = {
        id: currentId,
        question: `What is the fundamental electric charge carried by ${ch.particle}?`,
        questionAr: `ما هي الشحنة الكهربائية الأساسية التي يحملها جسيم ${ch.particleAr}؟`,
        answer: `${ch.particle} carries a relative electrostatic charge of ${ch.charge}.`,
        answerAr: `يحمل جسيم ${ch.particleAr} شحنة كهربائية نسبية مقدارها ${ch.chargeAr}.`,
        category: "Molecular Physics",
        categoryAr: "الفيزياء الجزيئية"
      };
    } else if (cycle === 8) {
      // Wavelength ranges
      const wl = wavelengths[index % wavelengths.length];
      qa = {
        id: currentId,
        question: `What is the specific wavelength range of visible ${wl.color} light?`,
        questionAr: `ما هو نطاق الطول الموجي المحدد للضوء ${wl.colorAr} المرئي؟`,
        answer: `The wavelength of visible ${wl.color} light falls within the range of ${wl.range} in the electromagnetic spectrum.`,
        answerAr: `يقع الطول الموجي لـ الضوء ${wl.colorAr} المرئي في نطاق ${wl.rangeAr} من الطيف الكهرومغناطيسي.`,
        category: "Optics & Light",
        categoryAr: "البصريات والضوء"
      };
    } else if (cycle === 9) {
      // Kepler laws
      const kl = keplerLaws[index % keplerLaws.length];
      qa = {
        id: currentId,
        question: `What does Kepler's ${kl.num} Law of planetary motion state?`,
        questionAr: `على ماذا ينص قانون كبلر ${kl.numAr} لحركة الكواكب؟`,
        answer: `Kepler's ${kl.num} Law states that ${kl.text}.`,
        answerAr: `ينص قانون كبلر ${kl.numAr} لحركة الكواكب على ${kl.textAr}.`,
        category: "Forces & Gravity",
        categoryAr: "القوى والجاذبية"
      };
    } else if (cycle === 10) {
      // Core physical laws
      const cl = coreLaws[index % coreLaws.length];
      qa = {
        id: currentId,
        question: `What is the basic physical concept behind ${cl.law}?`,
        questionAr: `ما هو المفهوم الفيزيائي الأساسي الذي يقوم عليه ${cl.lawAr}؟`,
        answer: `${cl.law} fundamentally dictates that ${cl.desc}.`,
        answerAr: `يقضي ${cl.lawAr} بشكل أساسي بأن ${cl.descAr}.`,
        category: "Classical Mechanics",
        categoryAr: "الميكانيكا الكلاسيكية"
      };
    } else if (cycle === 11) {
      // Cosmic scales
      const cs = cosmicScales[index % cosmicScales.length];
      qa = {
        id: currentId,
        question: `In astrophysics, how is the distance unit '${cs.concept}' defined?`,
        questionAr: `في الفيزياء الفلكية، كيف يتم تعريف وحدة المسافة '${cs.conceptAr}'؟`,
        answer: `The '${cs.concept}' is defined as the ${cs.val}.`,
        answerAr: `تُعرف '${cs.conceptAr}' بأنها ${cs.valAr}.`,
        category: "Relativity & Mechanics",
        categoryAr: "النسبية والميكانيكا"
      };
    } else {
      // Galaxies
      const gal = galaxies[index % galaxies.length];
      qa = {
        id: currentId,
        question: `What are the details regarding the ${gal.name} Galaxy in our local group?`,
        questionAr: `ما هي التفاصيل المتعلقة بمجرة ${gal.nameAr} في مجموعتنا المحلية؟`,
        answer: `The ${gal.name} Galaxy is classified as a ${gal.type} galaxy, located approximately ${gal.dist} from Earth.`,
        answerAr: `تصنف مجرة ${gal.nameAr} على أنها مجرة ${gal.typeAr}، وتبعد عن الأرض مسافة تبلغ تقريباً ${gal.distAr}.`,
        category: "Relativity & Mechanics",
        categoryAr: "النسبية والميكانيكا"
      };
    }

    if (qa) {
      result.push(qa);
      currentId++;
    }
    index++;
  }

  return result;
}

export const COSMIC_QA_DATABASE = generateAdditionalQuestions(BASE_DATABASE, 500);
