/**
 * Language Configuration for CikguAI IVR System
 * Supports: English, Bahasa Melayu, Mandarin, Tamil (Malaysia)
 */

// Language metadata and voice configuration
const LANGUAGES = {
    '1': {
        code: 'en-MY',
        voice: 'Polly.Joanna',
        name: 'English',
        shortCode: 'en'
    },
    '2': {
        code: 'ms-MY',
        voice: 'Polly.Aditi',
        name: 'Bahasa Melayu',
        shortCode: 'ms'
    },
    '3': {
        code: 'zh-CN',
        voice: 'Polly.Zhiyu',
        name: 'Mandarin',
        shortCode: 'zh'
    },
    '4': {
        code: 'ta-MY',
        voice: 'Polly.Aditi',
        name: 'Tamil (Malaysia)',
        shortCode: 'ta'
    }
};

// All IVR prompts in 4 languages
const PROMPTS = {
    // Language selection (played in sequence, each in its own language)
    languageSelection: [
        { text: 'Welcome to CikguAI. Press 1 for English.', voice: 'Polly.Joanna', language: 'en-US' },
        { text: 'Selamat datang ke CikguAI. Tekan 2 untuk Bahasa Melayu.', voice: 'Polly.Aditi', language: 'ms-MY' },
        { text: '欢迎使用CikguAI。请按3选择中文。', voice: 'Polly.Zhiyu', language: 'zh-CN' },
        { text: 'CikguAI-க்கு வரவேற்கிறோம். தமிழுக்கு 4 அழுத்தவும்.', voice: 'Polly.Aditi', language: 'ta-IN' }
    ],

    welcome: {
        'en-MY': 'Welcome to CikguAI, your AI powered educational assistant.',
        'ms-MY': 'Selamat datang ke CikguAI, pembantu pendidikan AI anda.',
        'zh-CN': '欢迎使用CikguAI，您的AI教育助手。',
        'ta-MY': 'CikguAI க்கு வரவேற்கிறோம், உங்கள் AI கல்வி உதவியாளர்.'
    },

    mainMenu: {
        'en-MY': 'Press 1 to ask an educational question. Press 2 to stop recording. Press 3 to get the answer. Press 4 to get a summary of your questions on a subject. Press 5 to return to main menu. Press 6 to add more details to your last question. Press 7 to get a chapter explained from your book. Press 8 to pause the explanation. Press 9 to end the call.',
        'ms-MY': 'Tekan 1 untuk bertanya soalan pendidikan. Tekan 2 untuk berhenti merakam. Tekan 3 untuk mendapat jawapan. Tekan 4 untuk mendapat ringkasan. Tekan 5 untuk kembali ke menu utama. Tekan 6 untuk menambah butiran. Tekan 7 untuk penjelasan bab. Tekan 8 untuk jeda. Tekan 9 untuk tamatkan panggilan.',
        'zh-CN': '按1提问教育问题。按2停止录音。按3获取答案。按4获取摘要。按5返回主菜单。按6添加更多细节。按7获取章节解释。按8暂停。按9结束通话。',
        'ta-MY': 'கல்வி கேள்வி கேட்க 1 அழுத்தவும். பதிவை நிறுத்த 2 அழுத்தவும். பதிலைப் பெற 3 அழுத்தவும். சுருக்கத்தைப் பெற 4 அழுத்தவும். மெனுவுக்குத் திரும்ப 5 அழுத்தவும். மேலும் விவரங்களைச் சேர்க்க 6 அழுத்தவும். அத்தியாயம் விளக்கம் கேட்க 7 அழுத்தவும். விளக்கத்தை இடைநிறுத்த 8 அழுத்தவும். அழைப்பை முடிக்க 9 அழுத்தவும்.'
    },

    askQuestion: {
        'en-MY': 'Please ask your educational question after the beep. Press 2 to stop recording.',
        'ms-MY': 'Sila tanya soalan pendidikan anda selepas bunyi bip. Tekan 2 untuk berhenti merakam.',
        'zh-CN': '请在哔声后提出您的教育问题。按2停止录音。',
        'ta-MY': 'பீப் ஒலிக்குப் பிறகு உங்கள் கல்வி கேள்வியைக் கேளுங்கள். பதிவை நிறுத்த 2 அழுத்தவும்.'
    },

    recordingStopped: {
        'en-MY': 'Recording stopped. Your question is being processed. Please press 3 to hear the answer.',
        'ms-MY': 'Rakaman dihentikan. Soalan anda sedang diproses. Sila tekan 3 untuk mendengar jawapan.',
        'zh-CN': '录音已停止。您的问题正在处理中。请按3听取答案。',
        'ta-MY': 'பதிவு நிறுத்தப்பட்டது. உங்கள் கேள்வி செயலாக்கப்படுகிறது. பதிலைக் கேட்க 3 அழுத்தவும்.'
    },

    questionRecorded: {
        'en-MY': 'Thank you. Your question is being processed. Please press 3 to hear the answer, or press 1 to ask another question.',
        'ms-MY': 'Terima kasih. Soalan anda sedang diproses. Sila tekan 3 untuk mendengar jawapan, atau tekan 1 untuk soalan baru.',
        'zh-CN': '谢谢。您的问题正在处理中。按3听取答案，或按1提出新问题。',
        'ta-MY': 'நன்றி. உங்கள் கேள்வி செயலாக்கப்படுகிறது. பதிலைக் கேட்க 3 அழுத்தவும், அல்லது மற்றொரு கேள்வி கேட்க 1 அழுத்தவும்.'
    },

    questionRecordedOptions: {
        'en-MY': 'Press 3 for answer, or press 1 for new question.',
        'ms-MY': 'Tekan 3 untuk jawapan, atau tekan 1 untuk soalan baru.',
        'zh-CN': '按3获取答案，或按1提出新问题。',
        'ta-MY': 'பதிலுக்கு 3 அழுத்தவும், அல்லது புதிய கேள்விக்கு 1 அழுத்தவும்.'
    },

    processingQuestion: {
        'en-MY': 'Processing your question with AI. Please wait.',
        'ms-MY': 'Memproses soalan anda dengan AI. Sila tunggu.',
        'zh-CN': 'AI正在处理您的问题，请稍候。',
        'ta-MY': 'AI உடன் உங்கள் கேள்வி செயலாக்கப்படுகிறது. தயவுசெய்து காத்திருங்கள்.'
    },

    afterAnswer: {
        'en-MY': 'Press 1 to ask another question, or press 9 to end the call.',
        'ms-MY': 'Tekan 1 untuk soalan lain, atau tekan 9 untuk tamatkan panggilan.',
        'zh-CN': '按1提出另一个问题，或按9结束通话。',
        'ta-MY': 'மற்றொரு கேள்வி கேட்க 1 அழுத்தவும், அல்லது அழைப்பை முடிக்க 9 அழுத்தவும்.'
    },

    noQuestion: {
        'en-MY': 'No question found. Please press 1 to ask a question first.',
        'ms-MY': 'Tiada soalan dijumpai. Sila tekan 1 untuk bertanya soalan terlebih dahulu.',
        'zh-CN': '未找到问题。请先按1提问。',
        'ta-MY': 'கேள்வி கிடைக்கவில்லை. முதலில் கேள்வி கேட்க 1 அழுத்தவும்.'
    },

    stillProcessing: {
        'en-MY': 'Your question is still being processed. Please wait a moment and press 3 again.',
        'ms-MY': 'Soalan anda masih sedang diproses. Sila tunggu sebentar dan tekan 3 lagi.',
        'zh-CN': '您的问题仍在处理中。请稍等片刻，然后再按3。',
        'ta-MY': 'உங்கள் கேள்வி இன்னும் செயலாக்கப்படுகிறது. தயவுசெய்து சிறிது நேரம் காத்திருந்து மீண்டும் 3 அழுத்தவும்.'
    },

    summaryRequest: {
        'en-MY': 'Please tell me the subject you need to summarize.',
        'ms-MY': 'Sila beritahu saya subjek yang anda ingin ringkaskan.',
        'zh-CN': '请告诉我您需要总结的科目。',
        'ta-MY': 'தயவுசெய்து நீங்கள் சுருக்கமாகச் சொல்ல வேண்டிய பாடத்தைச் சொல்லுங்கள்.'
    },

    summaryIntro: {
        'en-MY': 'Here is your learning summary for {subject}, based on your last {count} questions.',
        'ms-MY': 'Berikut ialah ringkasan pembelajaran anda untuk {subject}, berdasarkan {count} soalan terakhir anda.',
        'zh-CN': '以下是您关于{subject}的学习摘要，基于您最近的{count}个问题。',
        'ta-MY': 'உங்கள் கடைசி {count} கேள்விகளின் அடிப்படையில் {subject} க்கான உங்கள் கற்றல் சுருக்கம் இங்கே உள்ளது.'
    },

    noSummary: {
        'en-MY': 'You have not asked any questions about {subject} yet. Please ask some questions first, then request a summary.',
        'ms-MY': 'Anda belum bertanya apa-apa soalan tentang {subject}. Sila tanya beberapa soalan dahulu, kemudian minta ringkasan.',
        'zh-CN': '您还没有问过关于{subject}的问题。请先提问，然后再请求摘要。',
        'ta-MY': 'நீங்கள் இன்னும் {subject} பற்றி எந்தக் கேள்விகளும் கேட்கவில்லை. முதலில் சில கேள்விகளைக் கேளுங்கள், பின்னர் சுருக்கத்தைக் கோருங்கள்.'
    },

    afterSummary: {
        'en-MY': 'Press 1 to ask another question, press 4 for another summary, or press 9 to end the call.',
        'ms-MY': 'Tekan 1 untuk soalan lain, tekan 4 untuk ringkasan lain, atau tekan 9 untuk tamatkan panggilan.',
        'zh-CN': '按1提出另一个问题，按4获取另一个摘要，或按9结束通话。',
        'ta-MY': 'மற்றொரு கேள்வி கேட்க 1 அழுத்தவும், மற்றொரு சுருக்கத்திற்கு 4 அழுத்தவும், அல்லது அழைப்பை முடிக்க 9 அழுத்தவும்.'
    },

    followUpPrompt: {
        'en-MY': 'You can add more details to the last question. Please speak now and press 2 when finished.',
        'ms-MY': 'Anda boleh tambah butiran kepada soalan terakhir. Sila bercakap sekarang dan tekan 2 apabila selesai.',
        'zh-CN': '您可以为上一个问题添加更多细节。请现在说话，完成后按2。',
        'ta-MY': 'கடைசி கேள்விக்கு மேலும் விவரங்களைச் சேர்க்கலாம். தயவுசெய்து இப்போது பேசுங்கள் மற்றும் முடிந்ததும் 2 அழுத்தவும்.'
    },

    followUpRecorded: {
        'en-MY': 'Thank you. Your additional details are being processed. Please press 3 to hear the updated answer.',
        'ms-MY': 'Terima kasih. Butiran tambahan anda sedang diproses. Sila tekan 3 untuk mendengar jawapan yang dikemas kini.',
        'zh-CN': '谢谢。您的补充细节正在处理中。请按3听取更新后的答案。',
        'ta-MY': 'நன்றி. உங்கள் கூடுதல் விவரங்கள் செயலாக்கப்படுகின்றன. புதுப்பிக்கப்பட்ட பதிலைக் கேட்க 3 அழுத்தவும்.'
    },

    noPreviousQuestion: {
        'en-MY': 'No previous question found. Please press 1 to ask a question first.',
        'ms-MY': 'Tiada soalan sebelumnya dijumpai. Sila tekan 1 untuk bertanya soalan terlebih dahulu.',
        'zh-CN': '未找到之前的问题。请先按1提问。',
        'ta-MY': 'முந்தைய கேள்வி கிடைக்கவில்லை. முதலில் கேள்வி கேட்க 1 அழுத்தவும்.'
    },

    goodbye: {
        'en-MY': 'Thank you for using CikguAI. Selamat belajar!',
        'ms-MY': 'Terima kasih kerana menggunakan CikguAI. Selamat belajar!',
        'zh-CN': '感谢使用CikguAI。祝学习愉快！',
        'ta-MY': 'CikguAI-ஐப் பயன்படுத்தியதற்கு நன்றி. கற்றல் வாழ்த்துக்கள்!'
    },

    invalidOption: {
        'en-MY': 'Invalid option. Returning to the main menu.',
        'ms-MY': 'Pilihan tidak sah. Kembali ke menu utama.',
        'zh-CN': '选项无效。返回主菜单。',
        'ta-MY': 'தவறான விருப்பம். பிரதான மெனுவுக்குத் திரும்புகிறது.'
    },

    invalidLanguage: {
        'en-MY': 'Invalid selection. Please try again.',
        'ms-MY': 'Pilihan tidak sah. Sila cuba lagi.',
        'zh-CN': '选择无效。请重试。',
        'ta-MY': 'தவறான தேர்வு. தயவுசெய்து மீண்டும் முயற்சிக்கவும்.'
    },

    aiServiceError: {
        'en-MY': 'Sorry, AI service is not configured. Please contact the administrator.',
        'ms-MY': 'Maaf, perkhidmatan AI tidak dikonfigurasi. Sila hubungi pentadbir.',
        'zh-CN': '抱歉，AI服务未配置。请联系管理员。',
        'ta-MY': 'மன்னிக்கவும், AI சேவை உள்ளமைக்கப்படவில்லை. தயவுசெய்து நிர்வாகியைத் தொடர்புகொள்ளவும்.'
    },

    databaseError: {
        'en-MY': 'Sorry, database service is not available. This feature requires database connection.',
        'ms-MY': 'Maaf, perkhidmatan pangkalan data tidak tersedia. Ciri ini memerlukan sambungan pangkalan data.',
        'zh-CN': '抱歉，数据库服务不可用。此功能需要数据库连接。',
        'ta-MY': 'மன்னிக்கவும், தரவுத்தள சேவை கிடைக்கவில்லை. இந்த அம்சத்திற்கு தரவுத்தள இணைப்பு தேவை.'
    },

    generalError: {
        'en-MY': 'Sorry, I encountered an error. Please try again.',
        'ms-MY': 'Maaf, saya menghadapi ralat. Sila cuba lagi.',
        'zh-CN': '抱歉，遇到了错误。请重试。',
        'ta-MY': 'மன்னிக்கவும், நான் ஒரு பிழையை எதிர்கொண்டேன். தயவுசெய்து மீண்டும் முயற்சிக்கவும்.'
    },

    chapterExplainPrompt: {
        'en-MY': 'Please tell me which chapter you want explained from your uploaded book. Speak after the beep. Press 3 to stop recording.',
        'ms-MY': 'Sila beritahu saya bab mana yang anda ingin dijelaskan dari buku yang dimuat naik. Bercakap selepas bunyi bip. Tekan 3 untuk berhenti merakam.',
        'zh-CN': '请告诉我您想从上传的书中解释哪个章节。在哔声后说话。按3停止录音。',
        'ta-MY': 'நீங்கள் பதிவேற்றிய புத்தகத்தில் எந்த அத்தியாயத்தை விளக்க வேண்டும் என்று சொல்லுங்கள். பீப் ஒலிக்குப் பிறகு பேசுங்கள். பதிவை நிறுத்த 3 அழுத்தவும்.'
    },

    chapterProcessing: {
        'en-MY': 'Processing your chapter request. Please wait while the AI reads through the content.',
        'ms-MY': 'Memproses permintaan bab anda. Sila tunggu sementara AI membaca kandungan.',
        'zh-CN': 'AI正在处理您的章节请求，请稍候。',
        'ta-MY': 'உங்கள் அத்தியாய கோரிக்கை செயலாக்கப்படுகிறது. தயவுசெய்து காத்திருங்கள்.'
    },

    chapterRecorded: {
        'en-MY': 'Thank you. Your chapter request is being processed. Press 3 to hear the chapter explanation.',
        'ms-MY': 'Terima kasih. Permintaan bab anda sedang diproses. Tekan 3 untuk mendengar penjelasan bab.',
        'zh-CN': '谢谢。您的章节请求正在处理中。按3听取章节解释。',
        'ta-MY': 'நன்றி. உங்கள் அத்தியாய கோரிக்கை செயலாக்கப்படுகிறது. அத்தியாய விளக்கத்தைக் கேட்க 3 அழுத்தவும்.'
    },

    noDocumentsUploaded: {
        'en-MY': 'No documents have been uploaded yet. Please upload a book through the dashboard first, then try again.',
        'ms-MY': 'Tiada dokumen yang dimuat naik lagi. Sila muat naik buku melalui papan pemuka terlebih dahulu.',
        'zh-CN': '尚未上传任何文档。请先通过仪表板上传书籍，然后再试。',
        'ta-MY': 'இதுவரை ஆவணங்கள் எதுவும் பதிவேற்றப்படவில்லை. முதலில் டாஷ்போர்டு வழியாக ஒரு புத்தகத்தைப் பதிவேற்றவும்.'
    },

    pausedExplanation: {
        'en-MY': 'Explanation paused. You can take notes now. Press 7 to continue the explanation, or press 5 for the main menu.',
        'ms-MY': 'Penjelasan dijeda. Anda boleh ambil nota sekarang. Tekan 7 untuk meneruskan, atau tekan 5 untuk menu utama.',
        'zh-CN': '解释已暂停。您现在可以做笔记。按7继续，或按5返回主菜单。',
        'ta-MY': 'விளக்கம் இடைநிறுத்தப்பட்டது. இப்போது குறிப்புகள் எடுக்கலாம். விளக்கத்தைத் தொடர 7 அழுத்தவும், அல்லது பிரதான மெனுவுக்கு 5 அழுத்தவும்.'
    },

    continueExplanation: {
        'en-MY': 'Continuing the chapter explanation. Press 8 to pause again.',
        'ms-MY': 'Meneruskan penjelasan bab. Tekan 8 untuk jeda semula.',
        'zh-CN': '继续章节解释。按8再次暂停。',
        'ta-MY': 'அத்தியாய விளக்கம் தொடர்கிறது. மீண்டும் இடைநிறுத்த 8 அழுத்தவும்.'
    },

    afterChapterExplain: {
        'en-MY': 'Press 7 to explain another chapter, press 1 to ask a question, or press 9 to end the call.',
        'ms-MY': 'Tekan 7 untuk bab lain, tekan 1 untuk soalan, atau tekan 9 untuk tamatkan panggilan.',
        'zh-CN': '按7解释另一个章节，按1提问，或按9结束通话。',
        'ta-MY': 'மற்றொரு அத்தியாயத்திற்கு 7 அழுத்தவும், கேள்வி கேட்க 1 அழுத்தவும், அல்லது அழைப்பை முடிக்க 9 அழுத்தவும்.'
    }
};

function getLanguageByDigit(digit) {
    return LANGUAGES[digit] || null;
}

function getLanguageByCode(langCode) {
    return Object.values(LANGUAGES).find(lang => lang.code === langCode) || null;
}

function getPrompt(promptKey, langCode = 'en-MY', params = {}) {
    let prompt = PROMPTS[promptKey]?.[langCode] || PROMPTS[promptKey]?.['en-MY'] || '';
    Object.keys(params).forEach(key => {
        prompt = prompt.replace(new RegExp(`\\{${key}\\}`, 'g'), params[key]);
    });
    return prompt;
}

function getVoiceConfig(langCode) {
    const lang = getLanguageByCode(langCode);
    return {
        voice: lang?.voice || 'Polly.Joanna',
        language: langCode
    };
}

function isLanguageSupported(langCode) {
    return Object.values(LANGUAGES).some(lang => lang.code === langCode);
}

module.exports = {
    LANGUAGES,
    PROMPTS,
    getLanguageByDigit,
    getLanguageByCode,
    getPrompt,
    getVoiceConfig,
    isLanguageSupported
};
