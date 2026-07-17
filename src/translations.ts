// Translations file for Hagar Physics Space (Multilingual English / Arabic / Kurdish)

export type Language = "en" | "ar" | "ku_ba" | "ku_so";

export interface TranslationSet {
  // App Header & Layout
  welcome: string;
  adSimulatedRevenue: string;
  logoLetter: string;
  brandTitleFirst: string;
  brandTitleSecond: string;
  brandSubtitle: string;
  simulatedWallet: string;
  optimizeAds: string;
  footerText: string;
  footerCopyright: string;
  themeDeepSpace: string;
  themeLunarLight: string;

  // Tabs / Navigation
  tabDashboard: string;
  tabCalculator: string;
  tabCreator: string;
  tabMonetize: string;
  tabSavedIdeas: string;
  tabProfile: string;
  tabCreatorDashboard: string;
  tabAbout: string;
  tabLearningPaths: string;
  tabSpaceNews: string;
  tabSubmitFeedback: string;
  tabCalculatorHistory: string;
  tabDailyFactArchive: string;
  tabGravitySimulator: string;
  tabGlossary: string;
  tabAmbience: string;

  // Dashboard Page
  dashboardHeroTitle: string;
  dashboardHeroSubtitle: string;
  dashboardHeroDesc: string;
  dashboardHeroBtnSolve: string;
  dashboardHeroBtnPlan: string;
  dashboardInstantSolver: string;
  dashboardOpenFullScreen: string;
  dashboardSponsoredPartners: string;
  dashboardClicksPayCash: string;
  dashboardVisitSponsor: string;
  dashboardCreatorPitchTitle: string;
  dashboardCreatorPitchDesc: string;
  dashboardCreatorPitchBtn: string;

  // Fact of the Day Section
  factTitle: string;
  factSubtitle: string;
  factToggleAi: string;
  factRefresh: string;
  factLoading: string;
  factFooterInfo: string;
  factFallbackTitle: string;
  factFallbackText: string;

  // Advertisements Section
  adSponsorLabel: string;
  adSponsoredLabel: string;
  adCpcLabel: string;
  adClickToEarn: string;
  adTitle: string;
  adSimulationPlayground: string;
  adRealAdSenseGuide: string;
  adVirtualAccount: string;
  adTotalRevenue: string;
  adImpressions: string;
  adClicks: string;
  adCtr: string;
  adPlaygroundInstructions: string;
  adBtnStartSimulator: string;
  adBtnStopSimulator: string;
  adBtnResetStats: string;
  adCampaignBreakdown: string;
  adSponsor: string;
  adImps: string;
  adEarned: string;
  adGuideTitle: string;
  adGuideSubtitle: string;
  adGuideRecNetworks: string;
  adGuideAdSenseTitle: string;
  adGuideAdSenseDesc: string;
  adGuideCarbonTitle: string;
  adGuideCarbonDesc: string;
  adGuideIntegrationSteps: string;
  adGuideSteps: string[];
  adGuideCodeTitle: string;
  adGuideCodeDesc: string;

  // Physics Calculator Section
  calcTitle: string;
  calcSubtitle: string;
  calcEquationSystems: string;
  calcCosmicPresets: string;
  calcPresetEarthGravity: string;
  calcPresetCarTrip: string;
  calcPresetUranium: string;
  calcSolveFor: string;
  calcSolveForDesc: string;
  calcTarget: string;
  calcPlaceholderCalculating: string;
  calcPlaceholderCalculateThis: string;
  calcBtnPerform: string;
  calcOutcome: string;
  calcFormula: string;
  calcWorkingSteps: string;
  calcEarthGravity70: string;
  calcCarTrip120: string;
  calcUraniumEnergy: string;

  // Creator Suite Section
  creatorTitle: string;
  creatorSubtitle: string;
  creatorParameters: string;
  creatorParamsDesc: string;
  creatorLabelTopic: string;
  creatorPlaceholderTopic: string;
  creatorLabelTone: string;
  creatorLabelLength: string;
  creatorBtnLoading: string;
  creatorBtnGenerate: string;
  creatorPromptIdeas: string;
  creatorPromptDesc: string;
  creatorLoadingTitle: string;
  creatorLoadingDesc: string;
  creatorEmptyTitle: string;
  creatorEmptyDesc: string;
  creatorLabelViralTitle: string;
  creatorBtnCopyTitle: string;
  creatorLabelHooks: string;
  creatorBtnCopyHooks: string;
  creatorLabelTimeline: string;
  creatorBtnCopyScript: string;
  creatorVoiceover: string;
  creatorBRoll: string;
  creatorLabelScience: string;
  creatorBtnCopyScience: string;
  creatorLabelSocialTags: string;

  // Saved Ideas Page
  savedNoIdeas: string;
  savedNoIdeasDesc: string;
  savedDeleteBtn: string;
  savedShareModalTitle: string;
  savedShareModalDesc: string;
  savedSharePlatform: string;
  savedShareFeed: string;
  savedShareStories: string;
  savedShareBtn: string;
  savedShareSuccess: string;

  // User Profile Page
  profileTitle: string;
  profileSub: string;
  profileFormName: string;
  profileFormBio: string;
  profileFormFavField: string;
  profileFormLevel: string;
  profilePrefAutoSave: string;
  profilePrefEmailNotify: string;
  profilePrefTheme: string;
  profileSaveBtn: string;
  profileConnectedAccounts: string;
  profileConnectInsta: string;
  profileConnectTikTok: string;
  profileConnectedAs: string;
  profileDisconnect: string;
  profileSuccessSave: string;

  // Creator Dashboard Page
  dashTotalIdeas: string;
  dashSavedIdeas: string;
  dashMostExplored: string;
  dashConnectedIntegrations: string;
  dashUsageHistory: string;
  dashExploreTopicsChart: string;

  // About Physics Space Page
  aboutMissionTitle: string;
  aboutMissionDesc: string;
  aboutTechTitle: string;
  aboutContactTitle: string;
  aboutContactDesc: string;
  aboutContactName: string;
  aboutContactEmail: string;
  aboutContactMsg: string;
  aboutContactSubmit: string;
  aboutContactSuccess: string;

  // Learning Paths Page
  learningTitle: string;
  learningSub: string;
  learningModules: string;
  learningCompleted: string;
  learningStartBtn: string;
  learningMarkComplete: string;
  learningQuizTitle: string;
  learningQuizScore: string;
  learningQuizSubmit: string;

  // Space News Page
  newsTitle: string;
  newsSub: string;
  newsGeneratedNews: string;
  newsGetLatestBtn: string;
  newsLoading: string;

  // Submit Feedback Page
  feedbackTitle: string;
  feedbackSub: string;
  feedbackLabelType: string;
  feedbackLabelSubject: string;
  feedbackLabelMsg: string;
  feedbackLabelCalcCat: string;
  feedbackSuccess: string;
  feedbackHistory: string;

  // Calculator History Page
  historyTitle: string;
  historySub: string;
  historyRecalculate: string;
  historyNoLogs: string;
  historyNoLogsDesc: string;

  // Daily Fact Archive Page
  archiveTitle: string;
  archiveSub: string;
  archiveFilterAll: string;
  archiveGeneratedByGemini: string;
}

export const translations: Record<Language, TranslationSet> = {
  en: {
    welcome: "Welcome to HAGAR PHYSICS SPACE!",
    adSimulatedRevenue: "Ad Simulated Revenue: ",
    logoLetter: "H",
    brandTitleFirst: "HAGAR",
    brandTitleSecond: "PHYSICS SPACE",
    brandSubtitle: "The Interactive Galactic Core of Physics and Media Creator Tools",
    simulatedWallet: "Simulated Wallet",
    optimizeAds: "Optimize Ads",
    footerText: "HAGAR PHYSICS SPACE is a premium interactive learning hub. Powered by Gemini 3.5 Flash, the portal is optimized for mobile & desktop layouts with integrated ad simulation engines.",
    footerCopyright: "Hagar Physics Space. Designed with absolute cosmic curiosity.",
    tabDashboard: "Dashboard",
    tabCalculator: "Physics Calculator",
    tabCreator: "AI Shorts Creator",
    tabMonetize: "Ad Monetization",
    tabSavedIdeas: "Saved Ideas",
    tabProfile: "User Profile",
    tabCreatorDashboard: "Creator Dashboard",
    tabAbout: "About Physics Space",
    tabLearningPaths: "Learning Paths",
    tabSpaceNews: "Space News",
    tabSubmitFeedback: "Submit Feedback",
    tabCalculatorHistory: "Calculator History",
    tabDailyFactArchive: "Daily Fact Archive",
    tabGravitySimulator: "Gravity Simulator",
    tabGlossary: "Physics Glossary",
    tabAmbience: "Cosmic Ambience",
    dashboardHeroTitle: "Explore the Mechanics of the Cosmos",
    dashboardHeroSubtitle: "Hagar Space Hub",
    dashboardHeroDesc: "Hagar Physics Space bridges the gap between advanced astrophysics calculations, local ad monetization strategies, and viral video ideation. Solve complex equations or build digital content that captures real interest.",
    dashboardHeroBtnSolve: "Solve Equations Now",
    dashboardHeroBtnPlan: "Plan a YouTube Short",
    dashboardInstantSolver: "Instant Physics Solver",
    dashboardOpenFullScreen: "Open Full Screen →",
    dashboardSponsoredPartners: "Sponsored Partners",
    dashboardClicksPayCash: "Clicks pay simulated cash",
    dashboardVisitSponsor: "Visit Sponsor",
    dashboardCreatorPitchTitle: "Are You a Short Content Creator?",
    dashboardCreatorPitchDesc: "Social media algorithms reward highly visual, mind-blowing scientific concepts. Use our creator workbench to craft timed voiceover scripts, video visuals, and scientific deep-dives.",
    dashboardCreatorPitchBtn: "Launch Creator Workspace →",
    factTitle: "Fact of the Day",
    factSubtitle: "Expanding your physics knowledge daily",
    factToggleAi: "Use Gemini AI Fact",
    factRefresh: "Refresh",
    factLoading: "Loading trivia...",
    factFooterInfo: "Each time you refresh or visit Hagar Physics Space, a random piece of space trivia or Gemini-generated astrophysics research is loaded!",
    factFallbackTitle: "The Speed of Cosmic Expansion",
    factFallbackText: "The universe is expanding at a rate of roughly 73 kilometers per second per megaparsec. This means that galaxies further away from us are moving away faster!",
    adSponsorLabel: "Sponsor",
    adSponsoredLabel: "Sponsored Space Ad",
    adCpcLabel: "Simulated CPC",
    adClickToEarn: "Support Hagar Physics Space! Code awesome gravity simulators, compute kinematics, or produce social content.",
    adTitle: "Ad Monetization & Simulation Terminal",
    adSimulationPlayground: "Simulation Playground",
    adRealAdSenseGuide: "Real AdSense Guide",
    adVirtualAccount: "Virtual Ad Account",
    adTotalRevenue: "Total Simulated Revenue",
    adImpressions: "Total Impressions",
    adClicks: "Total Clicks",
    adCtr: "Click-Through Rate (CTR)",
    adPlaygroundInstructions: "Clicking the sponsored space banner above pays a reward into your wallet. Turn on the Traffic Simulator to emulate multiple visitors navigating your site and click ads.",
    adBtnStartSimulator: "Activate Traffic Simulator",
    adBtnStopSimulator: "Stop Traffic Simulator",
    adBtnResetStats: "Reset Simulation Stats",
    adCampaignBreakdown: "Campaign Optimization Breakdown",
    adSponsor: "Sponsor",
    adImps: "Impressions",
    adEarned: "Earned",
    adGuideTitle: "Developer Monetization Guide: How to Earn Real Money",
    adGuideSubtitle: "Turn your active traffic into real revenue streams by implementing these standard advertising platforms.",
    adGuideRecNetworks: "Recommended Ad Networks",
    adGuideAdSenseTitle: "Google AdSense",
    adGuideAdSenseDesc: "The industry standard. Offers automatic placement of text, display, and matched-content ads tailored to your visitors.",
    adGuideCarbonTitle: "Carbon Ads",
    adGuideCarbonDesc: "Minimalistic, beautifully designed, non-intrusive single ads targeted specifically to developers, designers, and science enthusiasts.",
    adGuideIntegrationSteps: "Integration Steps",
    adGuideSteps: [
      "Register your deployed domain with Google AdSense, Carbon Ads, or BuySellAds.",
      "Verify ownership of the site by uploading an ads.txt file to your root.",
      "Generate ad unit code snippets inside your network developer portal.",
      "Paste the generated HTML script tags directly into your application."
    ],
    adGuideCodeTitle: "Code Implementation Example",
    adGuideCodeDesc: "To serve real ads, place the script inside your HTML body or trigger a component mount effect:",
    calcTitle: "Kinematics & Gravity Multi-Calculator",
    calcSubtitle: "Choose a theoretical equation system, input known physical quantities, and solve instantly.",
    calcEquationSystems: "Equation Systems",
    calcCosmicPresets: "Cosmic Presets",
    calcPresetEarthGravity: "Earth Gravity (70kg)",
    calcPresetCarTrip: "Car trip 120km",
    calcPresetUranium: "1g Uranium energy",
    calcSolveFor: "Solve for Variable",
    calcSolveForDesc: "Select the target parameter to solve, enter known figures, and view step-by-step math.",
    calcTarget: "Target:",
    calcPlaceholderCalculating: "Calculating...",
    calcPlaceholderCalculateThis: "Will calculate this",
    calcBtnPerform: "Perform Calculation",
    calcOutcome: "Calculated Outcome",
    calcFormula: "Formula",
    calcWorkingSteps: "Working Steps:",
    calcEarthGravity70: "Earth Gravity (70kg)",
    calcCarTrip120: "Car trip 120km",
    calcUraniumEnergy: "1g Uranium energy",
    creatorTitle: "Social Media Short Content Ideas Generator",
    creatorSubtitle: "Draft viral YouTube Shorts, Instagram Reels, or TikTok scripts powered by Gemini 3.5 Flash.",
    creatorParameters: "Creator Parameters",
    creatorParamsDesc: "Configure viral short scripts and educational material.",
    creatorLabelTopic: "Physics/Space Topic",
    creatorPlaceholderTopic: "e.g., Quantum entanglement or time dilation on Jupiter",
    creatorLabelTone: "Script/Hook Tone",
    creatorLabelLength: "Target Short Length",
    creatorBtnLoading: "Consulting Quantum AI...",
    creatorBtnGenerate: "Generate Creator Script Kit",
    creatorPromptIdeas: "Creative Prompt Ideas",
    creatorPromptDesc: "Click any idea to automatically fill the parameters and inspire your next video project:",
    creatorLoadingTitle: "Weaving the Cosmic Yarn",
    creatorLoadingDesc: "Gemini is researching the scientific mechanics, crafting attention-grabbing hooks, timing video scenes, and preparing a detailed lecture for you.",
    creatorEmptyTitle: "Generate Your First Short Video Kit",
    creatorEmptyDesc: "Provide a cosmic theme or tap a template idea on the left, then trigger the AI model to construct your complete viral script package.",
    creatorLabelViralTitle: "Viral Video Title",
    creatorBtnCopyTitle: "Copy Title",
    creatorLabelHooks: "3-Second Hook Alternatives",
    creatorBtnCopyHooks: "Copy Hooks",
    creatorLabelTimeline: "Video Timeline & Narration Script",
    creatorBtnCopyScript: "Copy Full Script",
    creatorVoiceover: "Voiceover",
    creatorBRoll: "B-Roll direction",
    creatorLabelScience: "Scientific Deep Dive For Comment Defense",
    creatorBtnCopyScience: "Copy Science Guide",
    creatorLabelSocialTags: "Suggested Social Tags:",
    savedNoIdeas: "No Saved Ideas Found",
    savedNoIdeasDesc: "Go to the AI Shorts Creator, generate video scripts, and click 'Save Script' to collect them here.",
    savedDeleteBtn: "Delete Saved Idea",
    savedShareModalTitle: "Share to Feed or Story",
    savedShareModalDesc: "Easily publish this content idea to your connected social channels.",
    savedSharePlatform: "Select Platform",
    savedShareFeed: "Share to Feed",
    savedShareStories: "Share to Stories",
    savedShareBtn: "Post / Share Now",
    savedShareSuccess: "Shared successfully!",
    profileTitle: "User Profile Settings",
    profileSub: "Manage your astronomical identity, personal preferences, and social integrations.",
    profileFormName: "Display Name",
    profileFormBio: "Creator Biography",
    profileFormFavField: "Favorite Physics Topic",
    profileFormLevel: "Creator Level",
    profilePrefAutoSave: "Auto-save generated ideas",
    profilePrefEmailNotify: "Weekly newsletter digest",
    profilePrefTheme: "Cosmic Theme Style",
    profileSaveBtn: "Save Profile Preferences",
    profileConnectedAccounts: "Connected Creator Channels",
    profileConnectInsta: "Connect Instagram",
    profileConnectTikTok: "Connect TikTok",
    profileConnectedAs: "Connected as",
    profileDisconnect: "Disconnect",
    profileSuccessSave: "Profile updated successfully!",
    dashTotalIdeas: "Total Ideas Generated",
    dashSavedIdeas: "Saved Ideas List",
    dashMostExplored: "Favorite Topics",
    dashConnectedIntegrations: "Social Accounts",
    dashUsageHistory: "Platform Activity Logs",
    dashExploreTopicsChart: "Interest Spectrum",
    aboutMissionTitle: "Our Galactic Mission",
    aboutMissionDesc: "HAGAR PHYSICS SPACE is dedicated to empowering content creators, scientists, and students by turning deep, complex astronomical equations into highly visual, shareable storytelling. Our platform utilizes advanced Gemini models and automated solvers to lower the barrier to scientific engagement.",
    aboutTechTitle: "Galactic Tech Stack",
    aboutContactTitle: "Contact Mission Control",
    aboutContactDesc: "Need assistance or want to suggest new physical formulas? Drop us a transmission.",
    aboutContactName: "Full Name",
    aboutContactEmail: "Frequency (Email)",
    aboutContactMsg: "Transmission (Message)",
    aboutContactSubmit: "Send Transmission",
    aboutContactSuccess: "Transmission successfully beamed to our receptors!",
    learningTitle: "Bespoke Learning Paths",
    learningSub: "Embark on structured journeys through space and time. Gain certifications as you complete lessons.",
    learningModules: "Path Modules",
    learningCompleted: "Completed",
    learningStartBtn: "Embark on Path",
    learningMarkComplete: "Mark Lesson Completed",
    learningQuizTitle: "Knowledge Retrieval",
    learningQuizScore: "Your Assessment Score",
    learningQuizSubmit: "Submit Answers",
    newsTitle: "Cosmic News Feed",
    newsSub: "Live updates and astronomical bulletins direct from Deep Space telescopes and launch complexes.",
    newsGeneratedNews: "Live Astro-bulletin Feed",
    newsGetLatestBtn: "Generate Latest Bulletins (AI)",
    newsLoading: "Scanning galactic transmissions...",
    feedbackTitle: "Submit Project Feedback",
    feedbackSub: "Suggest new calculation formulas, report UI anomalies, or communicate feature requests.",
    feedbackLabelType: "Feedback Category",
    feedbackLabelSubject: "Topic Subject",
    feedbackLabelMsg: "Your Insights",
    feedbackLabelCalcCat: "Physical Field Impacted",
    feedbackSuccess: "Your feedback was logged! Thank you for refining Hagar Physics Space.",
    feedbackHistory: "Submitted Logs",
    historyTitle: "Theoretical Calculator Logs",
    historySub: "Instant retrieval of kinematics, quantum, and gravity metrics calculated in past sessions.",
    historyRecalculate: "Recalculate",
    historyNoLogs: "No Calculation Logs",
    historyNoLogsDesc: "Run calculations in the Physics Calculator tab to populate this history log.",
    archiveTitle: "Daily Fact Catalog",
    archiveSub: "Browse the complete database of astrophysics facts and explore the depths of mechanics.",
    archiveFilterAll: "All Fields",
    archiveGeneratedByGemini: "Gemini Generated",
    themeDeepSpace: "Deep Space",
    themeLunarLight: "Lunar Light"
  },
  ar: {
    welcome: "مرحباً بكم في فضاء حِجر للفيزياء!",
    adSimulatedRevenue: "الأرباح الإعلانية المحاكاة: ",
    logoLetter: "حـ",
    brandTitleFirst: "فضاء حِجر",
    brandTitleSecond: "للـفيـزياء",
    brandSubtitle: "المركز التفاعلي المجري لعلوم الفيزياء وأدوات صناعة المحتوى الإبداعي",
    simulatedWallet: "المحفظة الافتراضية",
    optimizeAds: "تحسين الإعلانات",
    footerText: "فضاء حِجر للفيزياء هو مركز تعليمي تفاعلي متميز. يعمل بنموذج Gemini 3.5 Flash، ومُهيّأ ليتناسب مع شاشات الجوال والحاسوب مع واجهة محاكاة إعلانية متكاملة.",
    footerCopyright: "فضاء حِجر للفيزياء. تم التصميم بشغف وفضول كوني مطلق.",
    tabDashboard: "لوحة التحكم",
    tabCalculator: "حاسبة الفيزياء",
    tabCreator: "صانع الفيديوهات بالذكاء الاصطناعي",
    tabMonetize: "تحقيق الأرباح من الإعلانات",
    tabSavedIdeas: "الأفكار المحفوظة",
    tabProfile: "الملف الشخصي",
    tabCreatorDashboard: "لوحة المنشئ",
    tabAbout: "حول المنصة",
    tabLearningPaths: "مسارات التعلم",
    tabSpaceNews: "أخبار الفضاء",
    tabSubmitFeedback: "إرسال الملاحظات",
    tabCalculatorHistory: "تاريخ الحسابات",
    tabDailyFactArchive: "أرشيف معلومات اليوم",
    tabGravitySimulator: "محاكي الجاذبية الكونية",
    tabGlossary: "معجم مصطلحات الفيزياء",
    tabAmbience: "الأجواء الكونية",
    dashboardHeroTitle: "اكتشف قوانين وميكانيكا الكون الفسيح",
    dashboardHeroSubtitle: "منصة حِجر الفضائية",
    dashboardHeroDesc: "يربط فضاء حِجر للفيزياء بين حسابات الفيزياء الفلكية المتقدمة، استراتيجيات تحقيق الأرباح الإعلانية المحلية، وابتكار أفكار الفيديوهات القصيرة. حل المعادلات المعقدة وصمم محتوىً يجذب المتابعين.",
    dashboardHeroBtnSolve: "ابدأ الحسابات الرياضية الآن",
    dashboardHeroBtnPlan: "خطط لفيديو قصير على يوتيوب",
    dashboardInstantSolver: "الحاسبة الفيزيائية الفورية",
    dashboardOpenFullScreen: "افتح بكامل الشاشة ←",
    dashboardSponsoredPartners: "الشركاء والرعاة",
    dashboardClicksPayCash: "النقرات تمنحك أرباحاً افتراضية",
    dashboardVisitSponsor: "زيارة الراعي الرسمي",
    dashboardCreatorPitchTitle: "هل أنت صانع محتوى قصير على وسائل التواصل؟",
    dashboardCreatorPitchDesc: "تمنح خوارزميات التواصل الاجتماعي انتشاراً واسعاً للمفاهيم العلمية المذهلة بصرياً. استخدم بيئة العمل لدينا لصياغة نصوص صوتية وتوجيهات بصرية دقيقة.",
    dashboardCreatorPitchBtn: "افتح مساحة صناعة المحتوى ←",
    factTitle: "معلومة اليوم",
    factSubtitle: "نثري معلوماتك الفيزيائية والكونية يومياً",
    factToggleAi: "استخدام معلومة ذكاء اصطناعي (Gemini)",
    factRefresh: "تحديث المعلومة",
    factLoading: "جاري تحميل المعلومة...",
    factFooterInfo: "في كل مرة تقوم فيها بالتحديث أو زيارة فضاء حِجر، يتم تحميل معلومة فيزيائية عشوائية أو توليد حقيقة علمية من Gemini!",
    factFallbackTitle: "سرعة التمدد الكوني",
    factFallbackText: "يتمدد الكون بمعدل يقارب 73 كيلومتر في الثانية لكل ميغابارسيك. هذا يعني أن المجرات الأبعد عنا تتحرك مبتعدةً بشكل أسرع!",
    adSponsorLabel: "الراعي",
    adSponsoredLabel: "إعلان فضائي مدعوم",
    adCpcLabel: "تكلفة النقرة المحاكاة",
    adClickToEarn: "ادعم فضاء حِجر للفيزياء! صمم محاكيات الجاذبية الرائعة، احسب الحركة، أو اصنع محتوى مذهل.",
    adTitle: "محطة محاكاة وتحقيق الأرباح الإعلانية",
    adSimulationPlayground: "ميدان تجربة المحاكاة",
    adRealAdSenseGuide: "دليل AdSense الحقيقي",
    adVirtualAccount: "الحساب الإعلاني الافتراضي",
    adTotalRevenue: "إجمالي الأرباح المحاكاة",
    adImpressions: "إجمالي المشاهدات",
    adClicks: "إجمالي النقرات",
    adCtr: "معدل النقر إلى الظهور (CTR)",
    adPlaygroundInstructions: "النقر على البانر الإعلاني المروج أعلاه يضيف مكافآت مباشرة إلى محفظتك. قم بتفعيل محاكي الزوار لمحاكاة زيارات متعددة ونقرات تلقائية.",
    adBtnStartSimulator: "تفعيل محاكي حركة الزوار",
    adBtnStopSimulator: "إيقاف محاكي الزوار",
    adBtnResetStats: "إعادة تعيين إحصائيات المحاكاة",
    adCampaignBreakdown: "تفصيل أداء الحملات الإعلانية",
    adSponsor: "المعلن",
    adImps: "المشاهدات",
    adEarned: "الأرباح",
    adGuideTitle: "دليل المطور لتحقيق الأرباح: كيف تكسب مالاً حقيقياً",
    adGuideSubtitle: "حوّل زيارات موقعك الفعلية إلى مصادر دخل حقيقية من خلال دمج هذه المنصات الإعلانية القياسية.",
    adGuideRecNetworks: "الشبكات الإعلانية الموصى بها",
    adGuideAdSenseTitle: "جوجل أدسينس (Google AdSense)",
    adGuideAdSenseDesc: "المعيار الأساسي في المجال. يوفر وضعاً تلقائياً للإعلانات النصية والصورية المتوافقة مع اهتمامات زوار موقعك.",
    adGuideCarbonTitle: "كاربون آدز (Carbon Ads)",
    adGuideCarbonDesc: "إعلانات بسيطة ومصممة بأناقة، لا تسبب إزعاجاً وموجهة للمطورين والمصممين وعشاق العلوم.",
    adGuideIntegrationSteps: "خطوات الدمج والتفعيل",
    adGuideSteps: [
      "سجل نطاق موقعك الفعلي في Google AdSense أو Carbon Ads أو BuySellAds.",
      "أثبت ملكيتك للموقع عن طريق رفع ملف ads.txt إلى المجلد الرئيسي لمشروعك.",
      "قم بتوليد الشيفرة البرمجية للوحدات الإعلانية من لوحة التحكم الخاصة بك.",
      "ألصق وسوم البرمجة HTML مباشرة في تطبيق الويب الخاص بك."
    ],
    adGuideCodeTitle: "نموذج تطبيق الشيفرة البرمجية",
    adGuideCodeDesc: "لخدمة إعلانات حقيقية، ضع الكود في ملف HTML الرئيسي أو داخل مكون React كالتالي:",
    calcTitle: "الحاسبة المتعددة للحركة والجاذبية وقوانين الفيزياء",
    calcSubtitle: "اختر نظام المعادلات، وأدخل الكميات الفيزيائية المعلومة، واحصل على الحل والخطوات فوراً.",
    calcEquationSystems: "أنظمة المعادلات الفيزيائية",
    calcCosmicPresets: "إعدادات جاهزة كونيّة",
    calcPresetEarthGravity: "جاذبية الأرض (جسم 70 كجم)",
    calcPresetCarTrip: "رحلة سيارة 120 كم",
    calcPresetUranium: "طاقة تحول 1 جرام يورانيوم",
    calcSolveFor: "المتغير المطلوب حسابه",
    calcSolveForDesc: "حدد المعامل المستهدف لحسابه، وأدخل الأرقام المعلومة لمشاهدة الرياضيات والخطوات بالتفصيل.",
    calcTarget: "المطلوب:",
    calcPlaceholderCalculating: "جاري الحساب...",
    calcPlaceholderCalculateThis: "سيتم حساب هذا المتغير",
    calcBtnPerform: "أجرِ العملية الحسابية",
    calcOutcome: "النتيجة المحسوبة",
    calcFormula: "المعادلة المستخدمة",
    calcWorkingSteps: "خطوات الحل والتطبيق:",
    calcEarthGravity70: "جاذبية الأرض (70 كجم)",
    calcCarTrip120: "رحلة سيارة 120 كم",
    calcUraniumEnergy: "طاقة 1 جرام يورانيوم",
    creatorTitle: "منشئ أفكار الفيديوهات والسيناريوهات القصيرة",
    creatorSubtitle: "صمم نصوصاً وفيديوهات لـ YouTube Shorts و Reels و TikTok مدعومة بـ Gemini 3.5 Flash بالكامل.",
    creatorParameters: "محددات إنتاج المحتوى",
    creatorParamsDesc: "اضبط خيارات النص والصيغة لإنتاج محتوى فيزيائي مبهر وجذاب.",
    creatorLabelTopic: "موضوع الفيديو في الفيزياء / الفضاء",
    creatorPlaceholderTopic: "مثال: التشابك الكمي أو تباطؤ الزمن على كوكب المشتري",
    creatorLabelTone: "نبرة وموضوع الفيديو",
    creatorLabelLength: "مدة الفيديو القصير المستهدفة",
    creatorBtnLoading: "جاري استشارة عقل الذكاء الاصطناعي الكمي...",
    creatorBtnGenerate: "توليد السيناريو ومواد الفيديو الكاملة",
    creatorPromptIdeas: "مقترحات مواضيع ملهمة للإعلامي",
    creatorPromptDesc: "اضغط على أي موضوع أدناه لتعبئة الخيارات تلقائياً والحصول على إلهام لفيديوك القادم:",
    creatorLoadingTitle: "غزل خيوط المعرفة الكونية",
    creatorLoadingDesc: "يقوم نموذج Gemini بالبحث في الميكانيكا العلمية، وتصميم الخطافات الجاذبة للانتباه، وضبط المشاهد الزمنية، وإعداد شرح علمي عميق لك.",
    creatorEmptyTitle: "صمم حزمة سيناريو الفيديو الأولى الخاصة بك",
    creatorEmptyDesc: "أدخل فكرة موضوع فيزيائي أو اختر من القوالب على اليمين، ثم اطلب من الذكاء الاصطناعي بناء الحزمة المتكاملة للفيديو الخاص بك.",
    creatorLabelViralTitle: "العنوان الجذاب المقترح للفيديو",
    creatorBtnCopyTitle: "نسخ العنوان",
    creatorLabelHooks: "خطافات لبداية الفيديو (أول 3 ثوانٍ)",
    creatorBtnCopyHooks: "نسخ الخطافات البديلة",
    creatorLabelTimeline: "مخطط الفيديو والسيناريو والتعليق الصوتي الزمني",
    creatorBtnCopyScript: "نسخ السيناريو الكامل بالتوقيت",
    creatorVoiceover: "التعليق الصوتي",
    creatorBRoll: "المشهد البصري (B-Roll)",
    creatorLabelScience: "شرح علمي عميق للدفاع عن موضوعك في التعليقات",
    creatorBtnCopyScience: "نسخ الدليل العلمي المرجعي",
    creatorLabelSocialTags: "الوسوم والهاشتاجات المقترحة للانتشار:",
    savedNoIdeas: "لم يتم العثور على أفكار محفوظة",
    savedNoIdeasDesc: "انتقل إلى صانع الفيديوهات، وقم بتوليد حزم سيناريوهات، ثم انقر على زر 'حفظ' لتجميعها هنا.",
    savedDeleteBtn: "حذف الفكرة المحفوظة",
    savedShareModalTitle: "مشاركة على التغذية أو القصص",
    savedShareModalDesc: "انشر فكرة هذا المحتوى بسهولة على قنواتك الاجتماعية المتصلة.",
    savedSharePlatform: "اختر المنصة والشبكة",
    savedShareFeed: "نشر في الصفحة الرئيسية (Feed)",
    savedShareStories: "نشر في القصص (Stories)",
    savedShareBtn: "انشر الآن تلقائياً",
    savedShareSuccess: "تمت المشاركة بنجاح على حسابك!",
    profileTitle: "إعدادات ملف المستخدم",
    profileSub: "أدر هويتك الفلكية، وتفضيلاتك الشخصية، وقنوات التواصل الاجتماعي المتصلة.",
    profileFormName: "الاسم المعروض",
    profileFormBio: "السيرة الذاتية للمنشئ",
    profileFormFavField: "الموضوع الفيزيائي المفضل",
    profileFormLevel: "مستوى الخبرة الرقمية",
    profilePrefAutoSave: "حفظ تلقائي للمواد المولدة",
    profilePrefEmailNotify: "نشرات بريدية أسبوعية مجرية",
    profilePrefTheme: "نمط وتنسيق الكون البصري",
    profileSaveBtn: "حفظ تفضيلات الملف الشخصي",
    profileConnectedAccounts: "قنوات التواصل المتصلة",
    profileConnectInsta: "ربط حساب إنستغرام",
    profileConnectTikTok: "ربط حساب تيك توك",
    profileConnectedAs: "متصل كـ",
    profileDisconnect: "قطع الاتصال",
    profileSuccessSave: "تم تحديث وحفظ بيانات الملف الشخصي بنجاح!",
    dashTotalIdeas: "إجمالي الأفكار المولدة",
    dashSavedIdeas: "الأفكار المحفوظة",
    dashMostExplored: "المواضيع المفضلة",
    dashConnectedIntegrations: "الحسابات النشطة",
    dashUsageHistory: "سجلات نشاط المنصة",
    dashExploreTopicsChart: "طيف الاهتمامات الكونية",
    aboutMissionTitle: "مهمتنا المجرية",
    aboutMissionDesc: "تلتزم منصة فضاء حِجر للفيزياء بتمكين صناع المحتوى والعلماء والطلاب من خلال تحويل معادلات الفيزياء الفلكية العميقة والمعقدة إلى قصص مرئية جذابة وقابلة للمشاركة. نستخدم نماذج Gemini المتطورة وأدوات الحساب الفورية لجعل المعرفة العلمية متاحة للجميع.",
    aboutTechTitle: "البنية البرمجية الكونية",
    aboutContactTitle: "الاتصال بمركز مراقبة البعثة",
    aboutContactDesc: "هل تحتاج إلى مساعدة أو ترغب في اقتراح معادلات فيزيائية جديدة؟ أرسل لنا إرسالية لاسلكية.",
    aboutContactName: "الاسم الكامل",
    aboutContactEmail: "التردد اللاسلكي (البريد)",
    aboutContactMsg: "نص الإرسالية (الرسالة)",
    aboutContactSubmit: "بث الإرسالية الآن",
    aboutContactSuccess: "تم إرسال إرساليتك بنجاح إلى مركز الاستقبال لدينا!",
    learningTitle: "مسارات التعلم المخصصة",
    learningSub: "انطلق في رحلات علمية منظمة عبر المكان والزمان. احصل على شهادات كفاءة فور إتمامك للمسارات.",
    learningModules: "الوحدات التعليمية للمسار",
    learningCompleted: "مكتمل",
    learningStartBtn: "ابدأ رحلة المسار",
    learningMarkComplete: "تحديد الدرس كمكتمل",
    learningQuizTitle: "اختبار استرجاع المعرفة",
    learningQuizScore: "درجة التقييم الخاصة بك",
    learningQuizSubmit: "تسليم الإجابات والنتائج",
    newsTitle: "تغذية أخبار الكون الكونية",
    newsSub: "تحديثات حية ونشرات فلكية من تلسكوبات الفضاء العميق ومجمعات الإطلاق العالمية مباشرة.",
    newsGeneratedNews: "نشرة الفضاء التفاعلية الحية",
    newsGetLatestBtn: "توليد أحدث النشرات بالذكاء الاصطناعي (AI)",
    newsLoading: "جاري مسح الإرساليات الفلكية الواردة...",
    feedbackTitle: "تقديم ملاحظات المشروع",
    feedbackSub: "اقترح معادلات حاسبة جديدة، أبلغ عن مشاكل واجهة المستخدم، أو تواصل بطلبات تطوير مخصصة.",
    feedbackLabelType: "فئة الملاحظة",
    feedbackLabelSubject: "عنوان الموضوع",
    feedbackLabelMsg: "رؤيتك وأفكارك",
    feedbackLabelCalcCat: "المجال الفيزيائي المتأثر",
    feedbackSuccess: "تم تسجيل ملاحظاتك بنجاح! شكراً لك على المساهمة في تطوير فضاء حِجر.",
    feedbackHistory: "سجلات الملاحظات السابقة",
    historyTitle: "سجل حاسبة الفيزياء الرياضية",
    historySub: "استرجاع فوري لبيانات الحركة، الجاذبية، والطاقة التي تم حسابها في الجلسات السابقة.",
    historyRecalculate: "إعادة الحساب فوراً",
    historyNoLogs: "لا توجد سجلات حسابية",
    historyNoLogsDesc: "قم بإجراء حسابات في علامة تبويب 'حاسبة الفيزياء' لتعبئة هذا السجل هنا.",
    archiveTitle: "كتالوج حقائق اليوم",
    archiveSub: "تصفح قاعدة البيانات الكاملة لحقائق الفيزياء الفلكية واستكشف أعماق الميكانيكا الكونية والنسبية.",
    archiveFilterAll: "جميع المجالات",
    archiveGeneratedByGemini: "مولد بواسطة Gemini",
    themeDeepSpace: "الفضاء العميق",
    themeLunarLight: "الضوء القمري"
  },
  ku_ba: {
    welcome: "بخێرهاتی بۆ فەزای فیزیا یا هاجەر!",
    adSimulatedRevenue: "قازانجێن ڕیکلامان یێن دەستکرد: ",
    logoLetter: "حـ",
    brandTitleFirst: "فەزای هاجەر",
    brandTitleSecond: "بۆ فیزیایێ",
    brandSubtitle: "ناڤەندا گەردوونی یا کارلێکەر بۆ زانستێن فیزیایێ و ئامرازێن دروستکرنا ناڤەڕۆکێ",
    simulatedWallet: "جزدانا دەستکرد",
    optimizeAds: "باشترکرنا ڕیکلامان",
    footerText: "فەزای فیزیا یا هاجەر ناڤەندەکا فێربوونا نایاب و کارلێکەرە. ب هێزا مۆدێلا Gemini 3.5 Flash کار دکەت، و هاتییە گونجاندن بۆ مۆبایل و کۆمپیوتەران دگەل بزوێنەرێن ڕیکلامێن دەستکرد.",
    footerCopyright: "فەزای فیزیا یا هاجەر. هاتییە دیزاینکرن ب حەزەکا مەزن یا گەردوونی.",
    themeDeepSpace: "فەزایێ کوور",
    themeLunarLight: "رۆناهییا هەیڤێ",
    tabDashboard: "داشبۆرد",
    tabCalculator: "حاسبا فیزیایێ",
    tabCreator: "دروستکەرێ کورتە ڤیدیۆیان",
    tabMonetize: "دەستکەفتێن ڕیکلامان",
    tabSavedIdeas: "هزرێن پاشکەفتی",
    tabProfile: "پرۆفایلێ بەکارهێنەری",
    tabCreatorDashboard: "داشبۆردا دروستکەری",
    tabAbout: "دەربارەی فەزایێ",
    tabLearningPaths: "ڕێکێن فێربوونێ",
    tabSpaceNews: "نووچەیێن فەزایێ",
    tabSubmitFeedback: "ناردنا تێبینیان",
    tabCalculatorHistory: "مێژوویا حاسبێ",
    tabDailyFactArchive: "ئەرشیفێ ڕاستیێن ڕۆژانە",
    tabGravitySimulator: "شۆبهێنەرێ كێشكرنێ",
    tabGlossary: "فەرهەنگا فیزیایێ",
    tabAmbience: "ژینگەها دەنگی یا گەردوونی",
    dashboardHeroTitle: "میکانیکیا گەردوونی بگەڕیێنە",
    dashboardHeroSubtitle: "ناڤەندا هاجەر یا فەزایی",
    dashboardHeroDesc: "فەزای فیزیا یا هاجەر پرەکێ دچنیت د ناڤبەرا حساباتێن فیزیایا فەلەکێ یێن پێشکەفتی، ستراتیژیێن دەستکەفتێن ڕیکلامێن دەستکرد، و دروستکرنا ڤیدیۆیێن سەرنجڕاکێش. کێشەیێن فیزیایی چارەسەر بکە یان ناڤەڕۆکەکا سەرنجڕاکێش دروست بکە.",
    dashboardHeroBtnSolve: "کێشەیان چارەسەر بکە",
    dashboardHeroBtnPlan: "پلانا ڤیدیۆیەکا کورت دابنێ",
    dashboardInstantSolver: "چارەسەرکەرێ دەستبەجێ یێ فیزیایێ",
    dashboardOpenFullScreen: "ڤەکرنا شاشا تژی ←",
    dashboardSponsoredPartners: "هاوبەشێن سپۆنسەرکری",
    dashboardClicksPayCash: "کلیک پارێ دەستکرد ددەنە تە",
    dashboardVisitSponsor: "سەردانا سپۆنسەری بکە",
    dashboardCreatorPitchTitle: "تۆ دروستکەرێ ڤیدیۆیێن کورت؟",
    dashboardCreatorPitchDesc: "ئەلگۆريتمێن سۆشیاڵ میدیایێ خەلات دکەنە سەر بابەتێن زانستی یێن سەرنجڕاکێش. ئامرازێن مە بەکاربینە بۆ دروستکرنا دەقێن دەنگی، دیمەنێن ڤیدیۆیی و لێکۆڵینەوەیێن زانستی.",
    dashboardCreatorPitchBtn: "دەستپێکرنا دروستکەری ←",
    factTitle: "ڕاستییا ڕۆژێ",
    factSubtitle: "زانیاریێن تە یێن فیزیایێ ڕۆژانە زێدە دکەت",
    factToggleAi: "بەکارئینانا ژیرییا دەستکرد",
    factRefresh: "نووکرن",
    factLoading: "بارکرنا زانیاریان...",
    factFooterInfo: "هەر جارەکا تۆ نوو دکەی یان سەرەدانا فەزای فیزیا یا هاجەر دکەی، زانیاریەکا نوی یا فەزایی یان ژی لێکۆڵینەوەک ژ ژیرییا دەستکرد دهێتە نیشاندان!",
    factFallbackTitle: "خێرایییا بەرفەرهبوونا گەردوونی",
    factFallbackText: "العالم يتوسع بمعدل 73 كيلومتر في الثانية لكل ميجابارسيك.",
    adSponsorLabel: "سپۆنسەر",
    adSponsoredLabel: "ڕیکلاما سپۆنسەرکری",
    adCpcLabel: "نرخێ کلیکێ یێ دەستکرد",
    adClickToEarn: "پشتەڤانییا فەزای فیزيا یا هاجەر بکە! شۆبهێنەرێن کێشکرنێ دروست بکە، کینماتیکێ حساب بکە، یان ناڤەڕۆکەکا سەرنجڕاکێش بەرهەم بهێنە.",
    adTitle: "تەرمیناڵا دەستکەفت و شۆبهاندنا ڕیکلامان",
    adSimulationPlayground: "مەیدانا شۆبهاندنێ",
    adRealAdSenseGuide: "ڕێبەرێ ڕاستەقینە یێ AdSense",
    adVirtualAccount: "هەژمارا دەستکرد یا ڕیکلامان",
    adTotalRevenue: "کۆما دەستکەفتێن دەستکرد",
    adImpressions: "کۆما بينينان",
    adClicks: "کۆما کلیکان",
    adCtr: "ڕێژەیا کلیکان (CTR)",
    adPlaygroundInstructions: "کلیککرن ل سەر بێنەرا ڕیکلامێ یا ل سەرى، خەلاتەکی دکەتە د جزدانا تە دا. شۆبهێنەرێ هاتوچۆیێ کار بکە بۆ لاساییکرنا سەردانکاران.",
    adBtnStartSimulator: "کارکرنا شۆبهێنەرێ هاتوچۆیێ",
    adBtnStopSimulator: "ڕاگرتنا شۆبهێنەرێ هاتوچۆیێ",
    adBtnResetStats: "سفرکرنا ئاماران",
    adCampaignBreakdown: "شیکاریا ڕیکلامان",
    adSponsor: "سپۆنسەر",
    adImps: "بینین",
    adEarned: "دەستکەفت",
    adGuideTitle: "ڕێبەرێ داهاتی بۆ گەشەپێدەران: چەوانیا دەستکەفتنا پارێ ڕاستەقینە",
    adGuideSubtitle: "هاتوچۆیا مالپەرێ خۆ بگۆڕە بۆ داهاتەکێ ڕاستەقینە ب ڕێیا بەکارئینانا ئەڤان سەکۆیان.",
    adGuideRecNetworks: "تۆڕێن ڕیکلامێ یێن پێشنيارکری",
    adGuideAdSenseTitle: "Google AdSense",
    adGuideAdSenseDesc: "ستانداردێ پیشەسازیێ. ڕیکلامێن گونجای بۆ سەردانکاران پێشکەش دکەت.",
    adGuideCarbonTitle: "Carbon Ads",
    adGuideCarbonDesc: "دیزاینەکا جوان و سادە، ڕیکلامێن تایبەت بۆ گەشەپێدەر و حەزژێکەرێن زانستی نیشان ددەت.",
    adGuideIntegrationSteps: "هەنگاوێن گرێدانێ",
    adGuideSteps: [
      "دۆمەینێ خۆ د Google AdSense یان Carbon Ads دا تۆمار بکە.",
      "خاوەندارییا مالپەری بسەلمینە ب ڕێیا بارکرنا فایلا ads.txt بۆ ڕووتێ مالپەری.",
      "کۆدێ ڕیکلامێ ژ پۆرتاڵا گەشەپێدەران وەربگرە.",
      "کۆدێ هاتییە بەرهەم هێنان ڕاستەوخۆ بکە د ناڤ پڕۆژێ خۆ دا."
    ],
    adGuideCodeTitle: "نموونەیا کۆدی",
    adGuideCodeDesc: "بۆ نیشاندانا ڕیکلامان، ئەڤ کۆد د ناڤ لاپەرێ خۆ دا دابنێ:",
    calcTitle: "حاسبا کینماتیک و کێشکرنێ یا گشتگیر",
    calcSubtitle: "سیستمەکێ هاوکێشەیان هەلبژێره، زانیاریان بنووسە، و دەستبەجێ وەڵامی وەربگرە.",
    calcEquationSystems: "سیستەمێن هاوکێشەیان",
    calcCosmicPresets: "پێشوەختێن گەردوونی",
    calcPresetEarthGravity: "کێشکرنا زەویێ (70 کگم)",
    calcPresetCarTrip: "گەشتا ترومبێلێ 120 کم",
    calcPresetUranium: "وزەیا 1 گرام ئۆرانیۆم",
    calcSolveFor: "چارەسەرکرن بۆ گۆڕاوەکی",
    calcSolveForDesc: "گۆڕاوێ ئارمانج هەلبژێره، ژمارەیێن زانراو بنووسە، و هەنگاوێن چارەسەرکرنێ ببینە.",
    calcTarget: "ئارمانج:",
    calcPlaceholderCalculating: "جێبەجێکرن...",
    calcPlaceholderCalculateThis: "دێ هێتە حسابکرن",
    calcBtnPerform: "حساب بکە",
    calcOutcome: "ئەنجامێ هاتییە حسابکرن",
    calcFormula: "یاسا",
    calcWorkingSteps: "هەنگاوێن کارکرنێ:",
    calcEarthGravity70: "کێشکرنا زەویێ (70 کگم)",
    calcCarTrip120: "گەشتا ترومبێلێ 120 کم",
    calcUraniumEnergy: "وزەیا 1 گرام ئۆرانیۆم",
    creatorTitle: "بزوێنەرێ پێشنیارێن کورتە ڤیدیۆیان بۆ سۆشیاڵ میدیایێ",
    creatorSubtitle: "دەقێن ڤایرۆل بۆ YouTube Shorts یان TikTok ب هێزا Gemini 3.5 Flash ئامادە بکە.",
    creatorParameters: "مەرجێن دروستکەری",
    creatorParamsDesc: "کۆنترۆلکرنا بابەت و جۆرێ دەقێن کورت یێن فێرکاری.",
    creatorLabelTopic: "بابەتێ فیزیا/فەزا",
    creatorPlaceholderTopic: "بۆ نموونە: تێکەڵبوونا کوانتەم یان خاوبوونەوەیا کاتی ل سەر هورمز",
    creatorLabelTone: "تۆنا دەقی یان سەرنجڕاکێشەرێ دەستپێکێ",
    creatorLabelLength: "درێژاهییا ڤیدیۆیێ یا ئارمانجکری",
    creatorBtnLoading: "پەیوەندی دگەل ژیرییا دەستکرد یا کوانتەم...",
    creatorBtnGenerate: "دروستکرنا دەقێ ڤیدیۆیێ",
    creatorPromptIdeas: "هزرێن داهێنەرانە",
    creatorPromptDesc: "ل سەر هەر هزرەکێ کلیک بکە بۆ تژی کرنا خۆکار یا خانەیان:",
    creatorLoadingTitle: "چنینا چیرۆکا گەردوونی",
    creatorLoadingDesc: "ژیرییا دەستکرد یا لێکۆڵینەوەیا زانستی دکەت، دیمەنێن ڤیدیۆیی ڕێک دئێخیت و بابەتەکی گشتگیر ئامادە دکەت.",
    creatorEmptyTitle: "یەکەمین کۆمەڵە دەقێن کورت دروست بکە",
    creatorEmptyDesc: "بابەتەکێ گەردوونی بنووسە یان ئێك ژ هزرێن پێشوەخت هەلبژێره، پاشان کلیک بکە بۆ دروستکرنا دەقی ب ڕێیا ژیرییا دەستکرد.",
    creatorLabelViralTitle: "ناونیشانێ ڤایرۆل یێ ڤیدیۆیێ",
    creatorBtnCopyTitle: "کۆپیکردنا ناونیشانی",
    creatorLabelHooks: "هزرێن سەرنجڕاکێشەر یێن ٣ چرکی",
    creatorBtnCopyHooks: "کۆپیکردنا سەرنجڕاکێشەران",
    creatorLabelTimeline: "خشتەیێ کاتی و دەقێ دەنگی یێ ڤیدیۆیێ",
    creatorBtnCopyScript: "کۆپیکردنا هەمی دەقی",
    creatorVoiceover: "خوێندنەوەیا دەنگی",
    creatorBRoll: "ئاراستەیا دیمەنێن پشتخلفی",
    creatorLabelScience: "لێکۆڵینەوەیا زانستی یا کوور بۆ بەرسڤدانا تێبینیان",
    creatorBtnCopyScience: "کۆپیکردنا ڕێبەرێ زانستی",
    creatorLabelSocialTags: "هاشتاگێن پێشنیارکری:",
    savedNoIdeas: "چ هزرێن پاشکەفتی نەهاتنە دیتن",
    savedNoIdeasDesc: "بچۆ بەشێ دروستکەرێ دەقی، دەقێن ڤیدیۆیی دروست بکە، و کلیک بکە ل سەر 'پاشکەفتکرن'.",
    savedDeleteBtn: "ژێبرنا هزرا پاشکەفتی",
    savedShareModalTitle: "بەشداریکردن د ناڤ فید یان ستۆری دا",
    savedShareModalDesc: "ئەڤ هزرە ب ئاسانی ل سەر کەنالێن خۆ یێن سۆشیاڵ میدیایێ بەڵاڤ بکە.",
    savedSharePlatform: "تۆڕێ هەلبژێره",
    savedShareFeed: "بەڵاڤکرن ل سەر پۆستی",
    savedShareStories: "بەڵاڤکرن ل سەر ستۆریێ",
    savedShareBtn: "بەڵاڤکرن نوکە",
    savedShareSuccess: "ب سەرکەفتویی هاتە بەڵاڤکرن!",
    profileTitle: "ڕێکخستنێن پرۆفایلی",
    profileSub: "ڕێڤەبرنا ناسنامەیا گەردوونی، حەزێن کەسی و گرێدانێن سۆشیاڵ میدیایێ.",
    profileFormName: "ناڤێ نیشاندانێ",
    profileFormBio: "ژیننامەیا دروستکەری",
    profileFormFavField: "بابەتێ فیزیایێ یێ دڵخواز",
    profileFormLevel: "ئاستێ دروستکەری",
    profilePrefAutoSave: "پاشکەفتکرنا خۆکار یا هزرێن دروستکری",
    profilePrefEmailNotify: "نامەیا گشتی یا هەفتانە",
    profilePrefTheme: "شێوازێ تێما گەردوونی",
    profileSaveBtn: "پاشکەفتکرنا ڕێکخستنان",
    profileConnectedAccounts: "کەنالێن سۆشیاڵ میدیایێ یێن گرێدای",
    profileConnectInsta: "گرێدان ب Instagram",
    profileConnectTikTok: "گرێدان ب TikTok",
    profileConnectedAs: "گرێدای وەک",
    profileDisconnect: "قوتکرنا گرێدانێ",
    profileSuccessSave: "پرۆفایل ب سەرکەفتویی هاتە نووکرن!",
    dashTotalIdeas: "کۆما هزرێن هاتییە دروستکرن",
    dashSavedIdeas: "لیستا هزرێن پاشکەفتی",
    dashMostExplored: "بابەتێن دڵخواز",
    dashConnectedIntegrations: "هەژمارێن سۆشیاڵ",
    dashUsageHistory: "تۆمارێن چالاکییا سەکۆیێ",
    dashExploreTopicsChart: "طیفا بابەتێن دڵخواز",
    aboutMissionTitle: "پەیاما مە یا گەردوونی",
    aboutMissionDesc: "فەزای فیزیا یا هاجەر کار دکەت بۆ هێزدان ب دروستکەرێن ناڤەڕۆکێ، زانایان و قوتابیان ب ڕێیا گۆڕینا هاوکێشەیێن گەردوونی یێن ئاڵۆز بۆ چیرۆکێن بصری و سەرنجڕاکێش. سەکۆیا مە مۆدێلێن Gemini یێن پێشکەفتی بەکاردینیت بۆ ئاسانکرنا تێگەهشتنا زانستی.",
    aboutTechTitle: "بنیاتا تەکنۆلۆژی یا گەردوونی",
    aboutContactTitle: "پەیوەندی دگەل کۆنترۆلا گەشتی",
    aboutContactDesc: "پێویستی ب هاریکاریێ یە یان دخوازی هاوکێشەیەکی نوی پێشنیار بکەی؟ پەیامەکێ بنێرە.",
    aboutContactName: "ناڤێ تژی",
    aboutContactEmail: "فریکوێنسی (ئیمێڵ)",
    aboutContactMsg: "ناڤەڕۆكا پەیامێ",
    aboutContactSubmit: "ناردنا پەیامێ",
    aboutContactSuccess: "پەیاما تە ب سەرکەفتویی گەهشتە مە!",
    learningTitle: "ڕێڕەوێن فێربوونا تایبەت",
    learningSub: "گەشتەکا زانستی یا ڕێکخراو د ناڤبەرا کات و شوێنی دا دەستپێبکە. باوەرنامەیان بەدەست بهێنە دەمێ گەشتێ ب دوماهی دئینی.",
    learningModules: "بەشێن ڕێڕەوی",
    learningCompleted: "تەمام بوو",
    learningStartBtn: "دەستپێکرنا ڕێڕەوی",
    learningMarkComplete: "نیشانکرن وەک تەمامبوو",
    learningQuizTitle: "تاقیکردنا زانیاریان",
    learningQuizScore: "نمرەیا تە",
    learningQuizSubmit: "ناردنا وەڵامان",
    newsTitle: "نووچەنامەیا گەردوونی",
    newsSub: "تەماشای نووچە و گۆڕانکاریێن گەردوونی بکە ڕاستەوخۆ ژ تلسکۆپێن فەزایی و بنکەیێن تەقاندنێ.",
    newsGeneratedNews: "نووچەنامەیا فەرمی یا فەزایێ",
    newsGetLatestBtn: "نووترین نووچە بەرهەم بهێنە ب ڕێیا ژیریيا دەستکرد",
    newsLoading: "پشکنین بۆ پەیامێن گەردوونی...",
    feedbackTitle: "ناردنا پێشنیاران",
    feedbackSub: "پێشنیارا هاوکێشەیەکی نوی بکە، کێشەیێن ڕووکاری ڕاپۆرت بکە، یان داخوازا تایبەتمەندیەکا نوی بکە.",
    feedbackLabelType: "جۆرێ پێشنیارێ",
    feedbackLabelSubject: "بابەتێ سەرەکی",
    feedbackLabelMsg: "پێشنیار و هزرێن تە",
    feedbackLabelCalcCat: "بوارێ فیزیایی یێ پەیوەندیدار",
    feedbackSuccess: "پێشنیارا تە ب سەرکەفتویی تۆمار بوو! سوپاس بۆ پشتەڤانییا تە.",
    feedbackHistory: "تۆمارێن پێشتر",
    historyTitle: "مێژوویا حاسبا فیزیایێ",
    historySub: "دیتنەوەیا خێرا یا حساباتێن کینماتیک و کێشکرنێ یێن کە ل خولێن پێشتر ئەنجام دابوون.",
    historyRecalculate: "دوبارە حسابکرن",
    historyNoLogs: "چ تۆمارێن حسابکرنێ نینن",
    historyNoLogsDesc: "حساباتان د بەشێ حاسبا فیزیایێ دا ئەنجام بدە بۆ دروستبوونا تۆماران.",
    archiveTitle: "ئەرشیفێ ڕاستیێن ڕۆژانە",
    archiveSub: "گەڕیان د ناڤ کۆمەڵەیا ڕاستیێن فیزیایێ دا و گەڕیان د ناڤ میکانیکیا گەردوونی دا.",
    archiveFilterAll: "هەمی بوار",
    archiveGeneratedByGemini: "دروستکری ب ڕێیا Gemini"
  },
  ku_so: {
    welcome: "بەخێربێیت بۆ فەزای فیزیای هاجەر!",
    adSimulatedRevenue: "داهاتی ڕیکلامی هاوشێوەکراو: ",
    logoLetter: "حـ",
    brandTitleFirst: "فەزای هاجەر",
    brandTitleSecond: "بۆ فیزیا",
    brandSubtitle: "ناوەندی گەردوونیی کارلێکەر بۆ زانستی فیزیا و ئامرازەکانی دروستکردنی ناوەڕۆک",
    simulatedWallet: "جزدانی دەستکرد",
    optimizeAds: "باشترکردنی ڕیکلامەکان",
    footerText: "فەزای فیزیای هاجەر ناوەندێکی فێربوونی نایاب و کارلێکەرە. بە هێزی مۆدێلی Gemini 3.5 Flash کار دەکات، و گونجێنراوە بۆ مۆبایل و کۆمپیوتەر لەگەڵ بزوێنەری ڕیکلامی دەستکرد.",
    footerCopyright: "فەزای فیزیای هاجەر. دیزاین کراوە بە خولیایەکی قووڵی گەردوونی.",
    themeDeepSpace: "بۆشایی قووڵ",
    themeLunarLight: "ڕووناکی مانگ",
    tabDashboard: "داشبۆرد",
    tabCalculator: "ژمێرەری فیزیا",
    tabCreator: "دروستکەری کورتە ڤیدیۆ",
    tabMonetize: "داهاتی ڕیکلام",
    tabSavedIdeas: "بیرۆکە پاشکەوتکراوەکان",
    tabProfile: "پرۆفایلی بەکارهێنەر",
    tabCreatorDashboard: "داشبۆردی دروستکەر",
    tabAbout: "دەربارەی فەزا",
    tabLearningPaths: "ڕێڕەوەکانی فێربوون",
    tabSpaceNews: "هەواڵەکانی گەردوون",
    tabSubmitFeedback: "ناردنی پێشنیارەکان",
    tabCalculatorHistory: "مێژووی ژمێرەر",
    tabDailyFactArchive: "ئەرشیفی ڕاستییەکان",
    tabGravitySimulator: "ھاوشێوەکەری کێشکردن",
    tabGlossary: "فەرهەنگی فیزیا",
    tabAmbience: "ژینگەەی دەنگی گەردوونی",
    dashboardHeroTitle: "بگەڕێ بەناو میکانیکی گەردووندا",
    dashboardHeroSubtitle: "ناوەندی گەردوونیی هاجەر",
    dashboardHeroDesc: "فەزای فیزیای هاجەر پردێک دروست دەکات لە نێوان حساباتی فیزیای فەلەکیی پێشکەوتوو، ستراتیژییەکانی داهاتی ڕیکلامی دەستکرد، و بیرۆکەی ڤیدیۆیی سەرنجڕاکێش. هاوکێشە ئاڵۆزەکان چارەسەر بکە یان ناوەڕۆکی نایاب دروست بکە.",
    dashboardHeroBtnSolve: "هاوکێشەکان چارەسەر بکە",
    dashboardHeroBtnPlan: "پلانی ڤیدیۆیەکی کورت دابنێ",
    dashboardInstantSolver: "چارەسەرکەری خێرای فیزیا",
    dashboardOpenFullScreen: "کردنەوەی شاشەی تەواو ←",
    dashboardSponsoredPartners: "هاوبەشە سپۆنسەرکراوەکان",
    dashboardClicksPayCash: "کلیکەکان پارەی دەستکردت پێ دەبەخشن",
    dashboardVisitSponsor: "سەردانی سپۆنسەر بکە",
    dashboardCreatorPitchTitle: "ئایا تۆ دروستکەری ڤیدیۆی کورتی؟",
    dashboardCreatorPitchDesc: "ئەلگۆریتمەکانی سۆشیاڵ میدیا پاداشتی ئەو بابەتە زانستییانە دەکەن کە سەرنجڕاکێشن. ئامرازەکانمان بەکاربهێنە بۆ نووسینی دەقی دەنگی، دیمەنی ڤیدیۆیی و لێکۆڵینەوەی زانستی.",
    dashboardCreatorPitchBtn: "دەستپێکردنی دروستکەر ←",
    factTitle: "ڕاستیی ڕۆژ",
    factSubtitle: "زیادکردنی زانیاریی فیزیایی بە شێوەی ڕۆژانە",
    factToggleAi: "بەکارھێنانی ژیریی دەستکرد",
    factRefresh: "نوێکردنەوە",
    factLoading: "بارکردنی زانیاری...",
    factFooterInfo: "هەر جارێک کە لاپەڕەکە نوێ دەکەیتەوە یان سەردانی فەزای هاجەر دەکەی، ڕاستییەکی نوێی گەردوونی یان لێکۆڵینەوەیەکی ژیریی دەستکرد بار دەکرێت!",
    factFallbackTitle: "خێرایی کشان و فراوانبوونی گەردوون",
    factFallbackText: "يتوسع الكون بمعدل 73 كيلومتر في الثانية لكل ميجابارسيك.",
    adSponsorLabel: "سپۆنسەر",
    adSponsoredLabel: "ڕیکلامی سپۆنسەرکراو",
    adCpcLabel: "نرخی کلیکی دەستکرد",
    adClickToEarn: "پشتیوانی فەزای فیزیای هاجەر بکە! هاوشێوەکەری کێشکردن دروست بکە، کینماتیک ئەنجام بدە، یان ناوەڕۆکی سەرنجڕاکێش بەرهەم بهێنە.",
    adTitle: "تێرمیناڵی داهات و هاوشێوەکردنی ڕیکلام",
    adSimulationPlayground: "شوێنی یاریکردنی هاوشێوەکردن",
    adRealAdSenseGuide: "ڕێبەری ڕاستەقینەی AdSense",
    adVirtualAccount: "هەژماری دەستکردی ڕیکلامەکان",
    adTotalRevenue: "کۆیی داهاتی دەستکرد",
    adImpressions: "کۆیی بینینەکان",
    adClicks: "کۆیی کلیکەکان",
    adCtr: "ڕێژەی کلیک (CTR)",
    adPlaygroundInstructions: "کلیککردن لەسەر بانیەری ڕیکلامەکەی سەرەوە پاداشتێک دەخاتە جزدانەکەتەوە. هاوشێوەکەری هاتوچۆ کار پێبکە بۆ لاساییکرددنەوەی سەردانیکەران.",
    adBtnStartSimulator: "کارپێکردنی هاوشێوەکەری هاتوچۆ",
    adBtnStopSimulator: "ڕاگرتنی هاوشێوەکەری هاتوچۆ",
    adBtnResetStats: "سفرکردنەوەی ئامارەکان",
    adCampaignBreakdown: "شیکردنەوەی کەمپینی ڕیکلامی",
    adSponsor: "سپۆنسەر",
    adImps: "بینین",
    adEarned: "داهات",
    adGuideTitle: "ڕێبەری داهات بۆ گەشەپێدەران: چۆنێتی بەدەستهێنانی پارەی ڕاستەقینە",
    adGuideSubtitle: "هاتوچۆی ماڵپەڕەکەت بگۆڕە بۆ داهاتێکی ڕاستەقینە لە ڕێگەی جێبەجێکردنی ئەم سەکۆیانەوە.",
    adGuideRecNetworks: "تۆڕە پێشنیارکراوەکانی ڕیکلام",
    adGuideAdSenseTitle: "Google AdSense",
    adGuideAdSenseDesc: "ستانداردی پیشەسازی. ڕیکلامی گونجاو پێشکەشی سەردانیکەران دەکات.",
    adGuideCarbonTitle: "Carbon Ads",
    adGuideCarbonDesc: "دیزاینێکی سادە و جوان، ڕیکلامی تایبەت بە گەشەپێدەران و ئارەزوومەندانی زانستی پێشان دەدات.",
    adGuideIntegrationSteps: "هەنگاوەکانی گرێدان",
    adGuideSteps: [
      "دۆمەینەکەت لە Google AdSense یان Carbon Ads تۆمار بکە.",
      "خاوەندارێتی ماڵپەڕەکەت بسەلمێنە بە بارکردنی فایلی ads.txt بۆ ڕووتی ماڵپەڕەکە.",
      "کۆدی ڕیکلام لە پۆرتالی گەشەپێدەرانەوە بەدەست بهێنە.",
      "کۆدە دروستکراوەکە ڕاستەوخۆ بخەرە ناو بەرنامەکەتەوە."
    ],
    adGuideCodeTitle: "نموونەی بەکارهێنانی کۆد",
    adGuideCodeDesc: "بۆ نیشاندانی ڕیکلامی ڕاستەقینە، ئەم کۆدە لە ناو لاپەڕەکەتدا دابنێ:",
    calcTitle: "ژمێرەری کینماتیک و کێشکردنی گشتگیر",
    calcSubtitle: "سیستەمێکی هاوکێشەکان هەڵبژێرە، بڕە زانراوەکان بنووسە، و دەستبەجێ وەڵامەکەت وەربگرە.",
    calcEquationSystems: "سیستەمەکانی هاوکێشەکان",
    calcCosmicPresets: "پێشوەختە گەردوونییەکان",
    calcPresetEarthGravity: "کێشکردنی زەوی (70 کگم)",
    calcPresetCarTrip: "گەشتی ئۆتۆمبێل 120 کم",
    calcPresetUranium: "وزەی 1 گرام یۆرانیۆم",
    calcSolveFor: "چارەسەرکردن بۆ گۆڕاوێک",
    calcSolveForDesc: "گۆڕاوی مەبەست دیاری بکە، ژمارە زانراوەکان بنووسە، و هەنگاوەکانی چارەسەرکردن ببینە.",
    calcTarget: "ئامانج:",
    calcPlaceholderCalculating: "لە جێبەجێکردندایە...",
    calcPlaceholderCalculateThis: "ئەمە حیساب دەکرێت",
    calcBtnPerform: "حیسابی بکە",
    calcOutcome: "ئەنجامی حیسابکراو",
    calcFormula: "یاسا",
    calcWorkingSteps: "هەنگاوەکانی کارکردن:",
    calcEarthGravity70: "کێشکردنی زەوی (70 کگم)",
    calcCarTrip120: "گەشتی ئۆتۆمبێل 120 کم",
    calcUraniumEnergy: "وزەی 1 گرام یۆرانیۆم",
    creatorTitle: "بزوێنەری بیرۆکەی کورتە ڤیدیۆی سۆشیاڵ میدیا",
    creatorSubtitle: "دەقی ڤایرۆڵ بۆ YouTube Shorts یان TikTok بە هێزی Gemini 3.5 Flash ئامادە بکە.",
    creatorParameters: "مەرجەکانی دروستکەر",
    creatorParamsDesc: "کۆنتڕۆڵکردنی بابەت و جۆری دەقە کورتە فێرکارییەکان.",
    creatorLabelTopic: "بابەتی فیزیا/گەردوون",
    creatorPlaceholderTopic: "بۆ نموونە: تێکەڵبوونی کوانتەم یان خاوبوونەوەی کات لەسەر هورمز",
    creatorLabelTone: "تۆنی دەق یان سەرنجڕاکێشەری سەرەتا",
    creatorLabelLength: "ماوەی ڤیدیۆیی مەبەست",
    creatorBtnLoading: "پەیوەندی بە ژیریی دەستکردی کوانتەمەوە دەکرێت...",
    creatorBtnGenerate: "دروستکردنی دەقی ڤیدیۆیی",
    creatorPromptIdeas: "بیرۆکەی داهێنەرانە",
    creatorPromptDesc: "کلیک لەسەر هەر بیرۆکەیەک بکە بۆ پڕکردنەوەی خۆکاری خانەکان:",
    creatorLoadingTitle: "چنینەوەی چیرۆکی گەردوونی",
    creatorLoadingDesc: "ژیریی دەستکرد لێکۆڵینەوەی زانستی دەکات، دیمەنە ڤیدیۆییەکان ڕێکدەخات و دەقێکی گشتگیر ئامادە دەکات.",
    creatorEmptyTitle: "یەکەمین دەقی کورت دروست بکە",
    creatorEmptyDesc: "بابەتێکی گەردوونی بنووسە یان یەکێک لە بیرۆکە پێشوەختەکان هەڵبژێرە، پاشان کلیک بکە بۆ دروستکردنی دەقەکە بە ژیریی دەستکرد.",
    creatorLabelViralTitle: "ناونیشانی ڤایرۆڵی ڤیدیۆ",
    creatorBtnCopyTitle: "کۆپیکردنی ناونیشان",
    creatorLabelHooks: "سەرنجڕاکێشەری ٣ چرکەیی سەرەتا",
    creatorBtnCopyHooks: "کۆپیکردنی سەرنجڕاکێشەرەکان",
    creatorLabelTimeline: "خشتەی کاتی و دەقی دەنگی ڤیدیۆکە",
    creatorBtnCopyScript: "کۆپیکردنی تەواوی دەقەکە",
    creatorVoiceover: "خوێندنەوەی دەنگی",
    creatorBRoll: "ئاراستەکردنی دیمەنەکانی پشتخلفی",
    creatorLabelScience: "قووڵبوونەوەی زانستی بۆ وەڵامدانەوەی کۆمێنتەکان",
    creatorBtnCopyScience: "کۆپیکردنی ڕێبەری زانستی",
    creatorLabelSocialTags: "هاشتاگە پێشنیارکراوەکان:",
    savedNoIdeas: "هیچ بیرۆکەیەکی پاشکەوتکراو نەدۆزرایەوە",
    savedNoIdeasDesc: "بچۆ بەشی دروستکەری دەق، دەقی ڤیدیۆیی دروست بکە، و کلیک لەسەر 'پاشکەوتکردن' بکە.",
    savedDeleteBtn: "سڕینەوەی بیرۆکەی پاشکەوتکراو",
    savedShareModalTitle: "بەشداریکردن لە فید یان ستۆریدا",
    savedShareModalDesc: "ئەم بیرۆکەیە بە ئاسانی لەسەر کناڵەکانی سۆشیاڵ میدیات بڵاو بکەرەوە.",
    savedSharePlatform: "تۆڕەکە دیاری بکە",
    savedShareFeed: "بڵاوکردنەوە لەسەر پۆست",
    savedShareStories: "بڵاوکردنەوە لەسەر ستۆری",
    savedShareBtn: "بڵاوکردنەوە ئێستا",
    savedShareSuccess: "بە سەرکەوتوویی بڵاوکرایەوە!",
    profileTitle: "ڕێکخستنەکانی پرۆفایل",
    profileSub: "بەڕێوەبردنی ناسنامەی گەردوونی، خولیا کەسییەکان و پەیوەندییەکانت لە سۆشیاڵ میدیا.",
    profileFormName: "ناوی نیشاندان",
    profileFormBio: "کورتەی ژیانی دروستکەر",
    profileFormFavField: "بابەتی فیزیایی دڵخواز",
    profileFormLevel: "ئاستی دروستکەر",
    profilePrefAutoSave: "پاشکەوتکردنی خۆکاری بیرۆکە دروستکراوەکان",
    profilePrefEmailNotify: "نامەی هەواڵی هەفتانە",
    profilePrefTheme: "شێوازی تیمی گەردوونی",
    profileSaveBtn: "پاشکەوتکردنی ڕێکخستنەکان",
    profileConnectedAccounts: "کەناڵە گرێدراوەکانی سۆشیاڵ میدیا",
    profileConnectInsta: "گرێدان بە Instagram",
    profileConnectTikTok: "گرێدان بە TikTok",
    profileConnectedAs: "گرێدراوە وەک",
    profileDisconnect: "بچڕینی گرێدانەکە",
    profileSuccessSave: "پرۆفایلەکەت بە سەرکەوتوویی نوێکرایەوە!",
    dashTotalIdeas: "کۆیی بیرۆکە دروستکراوەکان",
    dashSavedIdeas: "لیستی بیرۆکە پاشکەوتکراوەکان",
    dashMostExplored: "بابەتە دڵخوازەکان",
    dashConnectedIntegrations: "هەژمارە سۆشیاڵەکان",
    dashUsageHistory: "تۆمارەکانی چالاکیی سەکۆکە",
    dashExploreTopicsChart: "تەیفی بابەتە دڵخوازەکان",
    aboutMissionTitle: "پەیامی گەردوونییمان",
    aboutMissionDesc: "فەزای فیزیای هاجەر کار دەکات بۆ بەهێزکردنی دروستکەرانی ناوەڕۆک، زانایان و قوتابیان لە ڕێگەی گۆڕینی هاوکێشە گەردوونییە ئاڵۆزەکان بۆ چیرۆکی بینراو و سەرنجڕاکێش. سەکۆکەمان مۆدێلەکانی Gemini پێشکەوتوو بەکاردەهێنێت بۆ ئاسانکردنی تێگەیشتنی زانستی.",
    aboutTechTitle: "بنیاتی تەکنەلۆژیی گەردوونی",
    aboutContactTitle: "پەیوەندی بە کۆنتڕۆڵی گەشتەکەوە بکە",
    aboutContactDesc: "پێویستت بە یارمەتییە یان دەتەوێت هاوکێشەیەکی نوێ پێشنیار بکەیت؟ پەیامێک بنێرە.",
    aboutContactName: "ناوی تەواو",
    aboutContactEmail: "فریکوێنسی (ئیمێڵ)",
    aboutContactMsg: "ناوەڕۆکی پەیامەکە",
    aboutContactSubmit: "ناردنی پەیامەکە",
    aboutContactSuccess: "پەیامەکەت بە سەرکەوتوویی گەیشت بە ئێمە!",
    learningTitle: "ڕێڕەوەکانی فێربوونی تایبەت",
    learningSub: "گەشتێکی زانستیی ڕێکخراو لە نێوان کات و شوێندا دەستپێبکە. بڕوانامەکان بەدەست بهێنە کاتێک گەشتەکە تەواو دەکەیت.",
    learningModules: "بەشەکانی ڕێڕەوەکە",
    learningCompleted: "تەواوبوو",
    learningStartBtn: "دەستپێکردنی ڕێڕەوەکە",
    learningMarkComplete: "نیشانەکردن وەک تەواوبوو",
    learningQuizTitle: "تاقیکردنەوەی زانیارییەکان",
    learningQuizScore: "نمرەکەت",
    learningQuizSubmit: "ناردنی وەڵامەکان",
    newsTitle: "نووچەنامەی گەردوونی",
    newsSub: "بینەری نووچە و گۆڕانکارییە گەردوونییەکان بە ڕاستەوخۆ لە تلسکۆپە فەزاییەکان و بنکەکانی تەقاندنەوە.",
    newsGeneratedNews: "دەفتەری فەرمی هەواڵەکانی گەردوون",
    newsGetLatestBtn: "نوێترین هەواڵ بەرهەم بهێنە بە ژیریی دەستکرد",
    newsLoading: "پشکنین بۆ پەیامە گەردوونییەکان...",
    feedbackTitle: "ناردنی پێشنیارەکان",
    feedbackSub: "پێشنیاری هاوکێشەیەکی نوێ بکە، کێشەکانی ڕووکار ڕاپۆرت بکە، یان داوای تایبەتمەندییەکی نوێ بکە.",
    feedbackLabelType: "جۆری پێشنیارەکە",
    feedbackLabelSubject: "بابەتی سەرەکی",
    feedbackLabelMsg: "پێشنیار و بیرۆکەکانت",
    feedbackLabelCalcCat: "بواری فیزیایی پەیوەندیدار",
    feedbackSuccess: "پێشنیارەکەت بە سەرکەوتوویی تۆمارکرا! سوپاس بۆ پشتیوانیت.",
    feedbackHistory: "تۆمارەکانی پێشتر",
    historyTitle: "مێژووی ژمێرەری فیزیا",
    historySub: "دۆزینەوەی خێرای ئەو حساباتانەی لە کینماتیک و کێشکردن ئەنبامدرابوون لە خولەکانی پێشتردا.",
    historyRecalculate: "دووبارە حیسابکردنەوە",
    historyNoLogs: "هیچ تۆمارێکی حیسابکردن نییە",
    historyNoLogsDesc: "حیسابات لە بەشی ژمێرەری فیزیادا ئەنجام بدە بۆ دروستبوونی تۆمارەکان.",
    archiveTitle: "ئەرشیفی ڕاستییەکانی ڕۆژانە",
    archiveSub: "گەڕان بەناو کۆمەڵەی ڕاستییەکانی فیزیادا و گەڕان بەناو میکانیکی گەردووندا.",
    archiveFilterAll: "هەموو بوارەکان",
    archiveGeneratedByGemini: "دروستکراوە لە ڕێگەی Gemini"
  }
};
