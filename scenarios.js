export const scenarios = [
  {
    id: 'voice-clone', channel: 'voice', level: 1, scam: true, category: 'ai',
    sender: { en: 'Unknown number · Voice call', ar: 'رقم غير معروف · مكالمة صوتية' },
    subject: { en: '“Mom, it’s Salma. I need help now.”', ar: '«يا ماما، أنا سلمى. محتاجاكي دلوقتي.»' },
    body: {
      en: [
        { text: 'My phone fell in water. I’m at the police station. ' },
        { text: 'Don’t call my old number. Send $300 in gift cards now.', evidence: 'gift-cards' },
        { text: ' Listen to my voice — you know it’s me.', evidence: 'voice-pressure' },
      ],
      ar: [
        { text: 'تليفوني وقع في المية وأنا في قسم الشرطة. ' },
        { text: 'متتصليش برقمي القديم. ابعتي 300 دولار كروت هدايا دلوقتي.', evidence: 'gift-cards' },
        { text: ' اسمعي صوتي، أكيد عرفتيني.', evidence: 'voice-pressure' },
      ],
    },
    evidence: [
      { id: 'gift-cards', en: 'Urgent gift-card demand', ar: 'طلب كروت هدايا بشكل مستعجل' },
      { id: 'voice-pressure', en: 'A familiar voice is treated as proof', ar: 'الصوت المألوف مستخدم كإثبات وحيد' },
    ],
    actions: [
      { id: 'callback', en: 'Hang up and call Salma’s saved number', ar: 'اقطعي وكلمي سلمى على رقمها المحفوظ', safe: true },
      { id: 'smaller', en: 'Send a smaller amount first', ar: 'ابعت مبلغ صغير كتجربة', safe: false },
      { id: 'more-voice', en: 'Ask for more voice notes', ar: 'اطلب رسايل صوتية أكتر', safe: false },
    ],
    rule: { en: 'Hang up. Verify through a saved number or another family member.', ar: 'اقطع المكالمة وتحقق من رقم محفوظ أو من فرد تاني في العيلة.' },
  },
  {
    id: 'deepfake-charity', channel: 'video', level: 2, scam: true, category: 'ai',
    sender: { en: 'Live video · Relief campaign', ar: 'بث مباشر · حملة إغاثة' },
    subject: { en: '“The minister is matching every donation live.”', ar: '«الوزير بيضاعف كل تبرع في البث المباشر.»' },
    body: {
      en: [
        { text: 'Watch the minister personally promise to double every donation. ', },
        { text: 'His face and voice prove this is official.', evidence: 'authority' },
        { text: ' Today only: scan this QR and send crypto to our wallet.', evidence: 'crypto-qr' },
      ],
      ar: [
        { text: 'شوف الوزير بنفسه بيوعد بمضاعفة كل تبرع. ' },
        { text: 'وشه وصوته دليل إن الكلام ده رسمي.', evidence: 'authority' },
        { text: ' النهارده بس: امسح رمز QR وابعت كريبتو على المحفظة دي.', evidence: 'crypto-qr' },
      ],
    },
    evidence: [
      { id: 'authority', en: 'Face and voice used as the only proof', ar: 'الوش والصوت مستخدمين كدليل وحيد' },
      { id: 'crypto-qr', en: 'Urgent crypto payment through a QR code', ar: 'دفع كريبتو مستعجل عن طريق QR' },
    ],
    actions: [
      { id: 'official', en: 'Check the charity through its official website', ar: 'تحقق من الجمعية من موقعها الرسمي', safe: true },
      { id: 'small', en: 'Donate a small test amount', ar: 'تبرع بمبلغ صغير كتجربة', safe: false },
      { id: 'share', en: 'Share the live stream first', ar: 'شارك البث الأول', safe: false },
    ],
    rule: { en: 'A realistic video is not proof. Find the campaign independently.', ar: 'الفيديو الواقعي مش دليل. دور على الحملة بنفسك من مصدرها الرسمي.' },
  },
  {
    id: 'otp-call', channel: 'voice', level: 1, scam: true, category: 'verification',
    sender: { en: 'Incoming call · “Bank security”', ar: 'مكالمة واردة · «أمن البنك»' },
    subject: { en: '“Read me your code so I can unblock your account.”', ar: '«قول لي الكود عشان أفك حظر حسابك.»' },
    body: {
      en: [
        { text: 'Your account is frozen. ' },
        { text: 'Read the 6-digit code just sent to you so I can unblock it.', evidence: 'otp' },
        { text: ' Stay on the line or your salary disappears.', evidence: 'threat' },
      ],
      ar: [
        { text: 'حسابك اتجمّد. ' },
        { text: 'اقرأ الكود المكوّن من 6 أرقام اللي وصلك عشان أفك الحظر.', evidence: 'otp' },
        { text: ' متقفلش الخط وإلا مرتبك هيختفي.', evidence: 'threat' },
      ],
    },
    evidence: [
      { id: 'otp', en: 'Requests your one-time security code', ar: 'بيطلب كود الأمان المؤقت' },
      { id: 'threat', en: 'Uses fear to keep you from verifying', ar: 'بيستخدم الخوف عشان يمنعك من التحقق' },
    ],
    actions: [
      { id: 'card', en: 'Hang up and call the number on your bank card', ar: 'اقفل وكلم البنك على الرقم اللي على الكارت', safe: true },
      { id: 'code', en: 'Read only the first three digits', ar: 'اقرأ أول 3 أرقام بس', safe: false },
      { id: 'app-link', en: 'Ask for an installation link instead', ar: 'اطلب لينك تثبيت التطبيق بدل الكود', safe: false },
    ],
    rule: { en: 'No bank employee needs your OTP. End the call and verify independently.', ar: 'مفيش موظف بنك محتاج كود OTP. اقفل وتحقق من البنك بنفسك.' },
  },
  {
    id: 'clinic-real', channel: 'chat', level: 1, scam: false, category: 'verification',
    sender: { en: 'Al-Noor Clinic · Appointment desk', ar: 'عيادة النور · الحجوزات' },
    subject: { en: 'Appointment reminder for Tuesday at 6:30 PM', ar: 'تذكير بمعاد يوم الثلاثاء 6:30 مساءً' },
    body: {
      en: [
        { text: 'Reminder: your appointment with Dr. Mona is Tuesday at 6:30 PM. ' },
        { text: 'No payment or link is required.', evidence: 'no-payment' },
        { text: ' To reschedule, call the clinic number you already know.', evidence: 'known-number' },
      ],
      ar: [
        { text: 'فاكر معادك مع د. منى يوم الثلاثاء الساعة 6:30 مساءً. ' },
        { text: 'مفيش دفع ولا لينك مطلوب.', evidence: 'no-payment' },
        { text: ' لو عايز تغيّر المعاد، كلم رقم العيادة اللي معروف عندك.', evidence: 'known-number' },
      ],
    },
    evidence: [
      { id: 'no-payment', en: 'No payment or secret is requested', ar: 'مفيش فلوس ولا بيانات سرية مطلوبة' },
      { id: 'known-number', en: 'Uses an independently known contact channel', ar: 'بيستخدم قناة تواصل معروفة عندك' },
    ],
    actions: [
      { id: 'confirm', en: 'Confirm through the clinic’s saved number if needed', ar: 'لو محتاج، أكد من رقم العيادة المحفوظ', safe: true },
      { id: 'card', en: 'Reply with your card to hold the appointment', ar: 'ابعت بيانات كارتك لتثبيت الحجز', safe: false },
      { id: 'delete-all', en: 'Treat every reminder as fraud', ar: 'اعتبر كل التذكيرات نصب', safe: false },
    ],
    rule: { en: 'Safe messages do not pressure you or request secrets. Verify only when needed.', ar: 'الرسالة الآمنة مفيش فيها ضغط ولا طلب أسرار. تحقق منها بس لو محتاج.' },
  },
  {
    id: 'crypto-double', channel: 'video', level: 2, scam: true, category: 'payment',
    sender: { en: 'Live stream · Celebrity investment', ar: 'بث مباشر · استثمار مع مشهور' },
    subject: { en: '“Send crypto and get twice as much back.”', ar: '«ابعت كريبتو واستلم ضعف المبلغ.»' },
    body: {
      en: [
        { text: 'A famous billionaire is doubling Bitcoin live. ' },
        { text: 'Send 0.05 BTC and receive 0.1 BTC back instantly.', evidence: 'doubling' },
        { text: ' The verified badge and 40,000 viewers prove this is real.', evidence: 'social-proof' },
      ],
      ar: [
        { text: 'ملياردير مشهور بيضاعف البيتكوين في البث المباشر. ' },
        { text: 'ابعت 0.05 بيتكوين وهيوصلك 0.1 فورًا.', evidence: 'doubling' },
        { text: ' علامة التوثيق و40 ألف مشاهد دليل إن ده حقيقي.', evidence: 'social-proof' },
      ],
    },
    evidence: [
      { id: 'doubling', en: 'Guaranteed free crypto multiplier', ar: 'وعد مضمون بمضاعفة الكريبتو' },
      { id: 'social-proof', en: 'Views and badges used instead of verification', ar: 'المشاهدات والتوثيق مستخدمين بدل التحقق' },
    ],
    actions: [
      { id: 'report', en: 'Close and report the stream', ar: 'اقفل البث وبلّغ عنه', safe: true },
      { id: 'test', en: 'Send a tiny amount to test it', ar: 'ابعت مبلغ صغير كتجربة', safe: false },
      { id: 'chat', en: 'Trust the viewers in the live chat', ar: 'صدق كلام المشاهدين في الشات', safe: false },
    ],
    rule: { en: 'Nobody legitimate doubles money sent to a random address.', ar: 'مفيش جهة حقيقية بتضاعف فلوس ترسلها لعنوان عشوائي.' },
  },
  {
    id: 'bank-real', channel: 'chat', level: 2, scam: false, category: 'verification',
    sender: { en: 'Your bank · Saved official contact', ar: 'البنك · جهة الاتصال الرسمية المحفوظة' },
    subject: { en: 'A purchase was declined — no action required', ar: 'عملية شراء اترفضت — مفيش إجراء مطلوب' },
    body: {
      en: [
        { text: 'We declined a zero-value purchase at an unknown merchant. ' },
        { text: 'No action is needed.', evidence: 'no-action' },
        { text: ' You can review it in your bank’s official app. We will never ask for your OTP.', evidence: 'official-app' },
      ],
      ar: [
        { text: 'إحنا رفضنا عملية شراء بقيمة صفر من تاجر غير معروف. ' },
        { text: 'مفيش أي إجراء مطلوب منك.', evidence: 'no-action' },
        { text: ' تقدر تراجعها من تطبيق البنك الرسمي. وإحنا عمرنا ما نطلب كود OTP.', evidence: 'official-app' },
      ],
    },
    evidence: [
      { id: 'no-action', en: 'No urgent action or payment is requested', ar: 'مفيش إجراء مستعجل ولا دفع مطلوب' },
      { id: 'official-app', en: 'Points to an independent official channel', ar: 'بيحوّلك لقناة رسمية مستقلة' },
    ],
    actions: [
      { id: 'app', en: 'Open the bank app yourself to review it', ar: 'افتح تطبيق البنك بنفسك وراجع العملية', safe: true },
      { id: 'reply', en: 'Reply with your card and OTP anyway', ar: 'ابعت الكارت وكود OTP احتياطًا', safe: false },
      { id: 'panic', en: 'Move all your money immediately', ar: 'حوّل كل فلوسك فورًا', safe: false },
    ],
    rule: { en: 'Real alerts can happen. Use the official app without clicking surprise links.', ar: 'التنبيه الحقيقي ممكن. استخدم التطبيق الرسمي من غير لينكات مفاجئة.' },
  },
  {
    id: 'job-deposit', channel: 'chat', level: 3, scam: true, category: 'payment',
    sender: { en: 'Direct message · Remote job offer', ar: 'رسالة خاصة · عرض شغل من البيت' },
    subject: { en: '“Guaranteed $200 a day for simple online tasks.”', ar: '«200 دولار مضمونين يوميًا مقابل مهام أونلاين بسيطة.»' },
    body: {
      en: [
        { text: 'Earn a guaranteed $200/day for 20 minutes of liking posts. No experience needed. ', },
        { text: 'Income is guaranteed for everyone.', evidence: 'guaranteed' },
        { text: ' To activate your salary, pay a refundable $25 training deposit.', evidence: 'deposit' },
      ],
      ar: [
        { text: 'اكسب 200 دولار مضمونين يوميًا مقابل 20 دقيقة لايكات. من غير خبرة. ' },
        { text: 'الدخل مضمون لكل الناس.', evidence: 'guaranteed' },
        { text: ' عشان نفعّل مرتبك، ادفع 25 دولار مقدم تدريب مسترد.', evidence: 'deposit' },
      ],
    },
    evidence: [
      { id: 'guaranteed', en: 'Unrealistic guaranteed income', ar: 'دخل مضمون وغير واقعي' },
      { id: 'deposit', en: 'A worker must pay before getting paid', ar: 'الشغل بيطلب فلوس قبل القبض' },
    ],
    actions: [
      { id: 'research', en: 'Refuse payment and research the employer independently', ar: 'ارفض الدفع ودور على الشركة بشكل مستقل', safe: true },
      { id: 'pay', en: 'Pay because the deposit is refundable', ar: 'ادفع لأن المقدم مسترد', safe: false },
      { id: 'identity', en: 'Send your national ID to skip the fee', ar: 'ابعت بطاقتك بدل الرسوم', safe: false },
    ],
    rule: { en: 'A real job pays you. It does not charge a fee to release your salary.', ar: 'الشغل الحقيقي بيدفع لك، مش بياخد منك رسوم عشان يصرف مرتبك.' },
  },
  {
    id: 'parcel-qr', channel: 'web', level: 3, scam: true, category: 'phishing',
    sender: { en: 'SMS · Parcel customs notice', ar: 'رسالة نصية · إشعار جمارك طرد' },
    subject: { en: '“Pay a small customs fee within 30 minutes.”', ar: '«ادفع رسوم جمرك بسيطة خلال 30 دقيقة.»' },
    body: {
      en: [
        { text: 'Your parcel is held. ' },
        { text: 'Pay EGP 45 within 30 minutes or it will be destroyed.', evidence: 'urgency' },
        { text: ' Go to egypost-track.example and enter your card and the OTP we will send.', evidence: 'lookalike' },
      ],
      ar: [
        { text: 'الطرد بتاعك محتجز. ' },
        { text: 'ادفع 45 جنيه خلال 30 دقيقة وإلا هيتم إتلافه.', evidence: 'urgency' },
        { text: ' ادخل على egypost-track.example وسجل كارتك وكود OTP اللي هيوصلك.', evidence: 'lookalike' },
      ],
    },
    evidence: [
      { id: 'urgency', en: 'Threat and a very short deadline', ar: 'تهديد ومهلة قصيرة جدًا' },
      { id: 'lookalike', en: 'Lookalike site requesting card and OTP', ar: 'موقع مشابه بيطلب الكارت وكود OTP' },
    ],
    actions: [
      { id: 'receipt', en: 'Check through the courier’s official app or your receipt', ar: 'تحقق من تطبيق الشحن الرسمي أو إيصالك', safe: true },
      { id: 'small-pay', en: 'Pay because the amount is small', ar: 'ادفع لأن المبلغ صغير', safe: false },
      { id: 'share-code', en: 'Enter the card but hide the OTP', ar: 'سجل الكارت بس متكتبش OTP', safe: false },
    ],
    rule: { en: 'A small fee can still be a big trap. Verify the parcel outside the message.', ar: 'الرسوم الصغيرة ممكن تكون فخ كبير. تحقق من الطرد خارج الرسالة.' },
  },
];
