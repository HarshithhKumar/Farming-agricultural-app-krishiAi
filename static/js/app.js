(function () {
  "use strict";

  document.documentElement.classList.add("js");
  var reducedMotion = window.matchMedia(
    "(prefers-reduced-motion: reduce)",
  ).matches;
  var header = document.querySelector(".site-header");
  var toggle = document.querySelector(".nav-toggle");
  var menu = document.querySelector(".nav-menu");
  var languageSelect = document.querySelector("#language-select");

  var translations = {
    hi: {
      Home: "होम",
      Soil: "मिट्टी",
      Crop: "फसल",
      Fertilizer: "उर्वरक",
      Disease: "रोग",
      Dashboard: "डैशबोर्ड",
      "Log in": "लॉग इन",
      "Get started": "शुरू करें",
      "Log out": "लॉग आउट",
      "AI for a better harvest": "बेहतर फसल के लिए एआई",
      "Grow smarter.": "समझदारी से उगाएं।",
      "Harvest better.": "बेहतर फसल पाएं।",
      "Practical, intelligent guidance for every step of your farming journey — from soil to seed to harvest.":
        "मिट्टी से बीज और फसल तक खेती के हर कदम के लिए व्यावहारिक, बुद्धिमान मार्गदर्शन।",
      "Explore recommendations ": "सुझाव देखें ",
      "How it works ": "यह कैसे काम करता है ",
      "Trusted by farmers across India": "भारत भर के किसानों का भरोसा",
      "Your farm, our intelligence": "आपका खेत, हमारी बुद्धिमत्ता",
      "Decisions that make": "ऐसे फैसले जो",
      "a difference.": "बदलाव लाएं।",
      "What we offer": "हम क्या देते हैं",
      "Everything your farm": "आपके खेत के लिए",
      "needs to thrive.": "हर जरूरी सुविधा।",
      "View dashboard ": "डैशबोर्ड देखें ",
      "Soil analysis": "मिट्टी विश्लेषण",
      "Upload a soil image to identify its type and suitable crops.": "अपनी मिट्टी का प्रकार और उपयुक्त फसल जानने के लिए मिट्टी की फोटो अपलोड करें।",
      "Analyze soil ": "मिट्टी विश्लेषण ",
      "Crop recommendation": "फसल सुझाव",
      "Use soil nutrients and climate readings to find a suitable crop.": "मिट्टी के पोषक तत्व और जलवायु के आधार पर सही फसल चुनें।",
      "Recommend a crop ": "फसल चुनें ",
      "Fertilizer advice": "उर्वरक सलाह",
      "Give your crops exactly what they need to flourish.": "अपनी फसलों को बढ़ने के लिए सही पोषण दें।",
      "Explore tool ": "टूल देखें ",
      "Disease detection": "रोग पहचान",
      "Spot problems early with AI-powered image analysis.": "एआई छवि विश्लेषण से समस्याओं को जल्दी पहचानें।",
      "Built for the field": "खेतों के लिए बनाया गया",
      "Technology that speaks": "ऐसी तकनीक जो",
      "your language.": "आपकी भाषा समझे।",
      "Join KrishiAi ": "KrishiAi से जुड़ें ",
      "Empowering every farmer with intelligent decisions.": "हर किसान को बुद्धिमान फैसलों से सशक्त बनाना।",
      "Field weather": "खेत का मौसम",
      "Check a city before planning field work.": "खेत का काम शुरू करने से पहले शहर चेक करें।",
      "City": "शहर",
      "Check": "जांचें",
      "KrishiAi assistant": "KrishiAi सहायक",
      "Local agriculture guide": "स्थानीय कृषि मार्गदर्शक",
      "Hi! Ask me about crops, soil, fertilizer, or plant health.": "नमस्ते! फसल, मिट्टी, उर्वरक या पौधे की सेहत के बारे में पूछें।",
      "Message KrishiAi assistant": "KrishiAi सहायक से संदेश करें",
      "Ask about your farm…": "अपने खेत के बारे में पूछें…",
      "Send": "भेजें",
      "Crop intelligence": "फसल बुद्धिमत्ता",
      "Find your ideal crop.": "अपनी आदर्श फसल खोजें।",
      "Enter your soil and climate readings to get a crop recommendation.": "अपनी मिट्टी और जलवायु की जानकारी भरें ताकि फसल की सही सिफारिश मिले।",
      "Nitrogen (N)": "नाइट्रोजन (N)",
      "Phosphorous (P)": "फॉस्फोरस (P)",
      "Potassium (K)": "पोटेशियम (K)",
      "Temperature (°C)": "तापमान (°C)",
      "Humidity (%)": "नमी (%)",
      "pH": "pH",
      "Rainfall (mm)": "बारिश (mm)",
      "Recommend crop ": "फसल चुनें ",
      "Nutrient guidance": "पोषक तत्व मार्गदर्शन",
      "Feed your soil right.": "मिट्टी को सही पोषण दें।",
      "Tell us what is already in your soil and the crop you want to grow.": "बताएं कि आपकी मिट्टी में क्या है और आप कौन सी फसल उगाना चाहते हैं।",
      "Crop you want to grow": "आप कौन सी फसल उगा रहे हैं",
      "Get recommendation ": "सिफारिश लें ",
      "Select a crop": "फसल चुनें",
      "Plant health": "पौधे की सेहत",
      "Catch disease early.": "रोग को जल्दी पहचानें।",
      "Upload a clear leaf photo for an AI-powered diagnosis and treatment guidance.": "एआई आधारित निदान और उपचार के लिए साफ पत्ती की फोटो अपलोड करें।",
      "Field city": "खेत का शहर",
      "Optional: enter your field city so the weather note matches your location.": "वैकल्पिक: अपने खेत का शहर लिखें ताकि मौसम की सलाह सही जगह पर मिल सके।",
      "Plant leaf image": "पत्ती की फोटो",
      "Choose an image or drag it here. JPG and PNG work best.": "फोटो चुनें या यहाँ खींचें। JPG और PNG सबसे अच्छे हैं।",
      "Analyze leaf ": "पत्ती का विश्लेषण ",
      "Explainable crop recommendation": "स्पष्टीकरण वाली फसल सिफारिश",
      "Grow ": "उगाएं ",
      "Why this recommendation?": "यह सिफारिश क्यों?",
      "The model selected": "मॉडल ने चुना",
      "from your measured soil and climate values.": "आपके मापे गए मिट्टी और जलवायु मानों से।",
      "What could change it?": "यह क्यों बदल सकता है?",
      "Small changes to these inputs produced different model recommendations:": "इन इनपुट में छोटे बदलाव से अलग सिफारिशें मिलीं:",
      "Use measured values:": "मापे गए मान उपयोग करें:",
      "This is a model recommendation, not a guarantee of yield.": "यह मॉडल की सिफारिश है, उपज की गारंटी नहीं है।",
      "Try different values ": "अलग मान आजमाएं ",
      "Review nutrients": "पोषक तत्व देखें",
      "Recommendation ready": "सिफारिश तैयार है",
      "Feed your field.": "अपने खेत को पोषण दें।",
      "Why this recommendation?": "यह सिफारिश क्यों?",
      "Your ": "आपके ",
      " nutrient values were compared with the existing fertilizer dataset targets.": " पोषक तत्वों की तुलना मौजूदा उर्वरक डेटा लक्ष्य से की गई।",
      "Transparent nutrient reasoning": "पोषक तत्व की स्पष्ट वजह",
      "below target": "लक्ष्य से कम",
      "above target": "लक्ष्य से अधिक",
      "on target": "लक्ष्य पर",
      "Decision basis:": "निर्णय आधार:",
      " has the largest gap from the selected crop's dataset target.": " का अंतर चुनी गई फसल के डेटा लक्ष्य से सबसे बड़ा है।",
      "Try another analysis ": "अलग विश्लेषण करें ",
      "Plant health report": "पौधे की सेहत रिपोर्ट",
      "Model explanation": "मॉडल स्पष्टीकरण",
      "Original image": "मूल फोटो",
      "Grad-CAM heatmap": "Grad-CAM हीटमैप",
      "Confidence:": "विश्वासः",
      "Low-confidence result:": "कम विश्वास परिणाम:",
      "retake the photo in daylight with the leaf filling most of the frame.": "दिन के उजाले में फोटो लें और पत्ती को फ्रेम में भरें।",
      "Top model predictions": "मुख्य मॉडल भविष्यवाणियाँ",
      "selected result": "चुना गया परिणाम",
      "alternative": "वैकल्पिक",
      "Fresh field weather:": "ताज़ा खेत का मौसम:",
      "Field weather:": "खेत का मौसम:",
      "unavailable for this upload. Please check the city name and try again.": "इस अपलोड के लिए उपलब्ध नहीं है। शहर का नाम जांचें और फिर प्रयास करें।",
      "enter the field city on each upload to refresh weather guidance.": "मौसम सलाह अपडेट करने के लिए हर अपलोड में खेत का शहर लिखें।",
      "Why weather changed the advice": "मौसम ने सलाह क्यों बदली",
      "Weather context": "मौसम संदर्भ",
      "Why this result?": "यह परिणाम क्यों?",
      "How to interpret confidence:": "विश्वास को कैसे पढ़ें:",
      "A ": "एक ",
      " score means the model strongly preferred this class among its learned classes; it does not guarantee the diagnosis.": " स्कोर का मतलब है कि मॉडल ने इस श्रेणी को सबसे अधिक पसंद किया; इसका मतलब निदान निश्चित नहीं है।",
      "Suggested treatment": "सुझाया गया उपचार",
      "Analyze another image ": "दूसरी फोटो का विश्लेषण करें ",
      "Image-based soil screening": "छवि आधारित मिट्टी परीक्षण",
      " soil": " मिट्टी",
      "model confidence": "मॉडल विश्वास",
      "What this means": "इसका अर्थ",
      "Crops to consider": "विचार करने योग्य फसलें",
      "Other model possibilities": "अन्य मॉडल संभावनाएँ",
      "top prediction": "शीर्ष भविष्यवाणी",
      "Practical next steps": "अगले व्यावहारिक कदम",
      "Important:": "महत्वपूर्ण:",
      "An image can suggest soil type and texture, but it cannot measure fertility.": "फोटो मिट्टी के प्रकार और बनावट का संकेत दे सकती है, लेकिन उर्वरता नहीं माप सकती।",
      "Use soil readings for crop advice": "फसल सलाह के लिए मिट्टी के आंकड़े उपयोग करें",
      "Welcome back": "वापसी पर स्वागत है",
      "Log in to KrishiAi.": "KrishiAi में लॉग इन करें।",
      "Your farm insights are waiting.": "आपके खेत की जानकारी इंतज़ार कर रही है।",
      "Email": "ईमेल",
      "Password": "पासवर्ड",
      "Create an account": "खाता बनाएं",
      "New to KrishiAi?": "KrishiAi पर नए हैं?",
      "Create account": "खाता बनाएं",
      "Already a member?": "पहले से सदस्य हैं?",
      "Log in →": "लॉग इन →",
      "Join the community": "समुदाय से जुड़ें",
      "Full name": "पूरा नाम",
      "Create password": "पासवर्ड बनाएं",
      "Create account →": "खाता बनाएं →",
      "Language": "भाषा",
      "Search": "खोजें",
      "Field intelligence": "फील्ड इंटेलिजेंस",
      "Yield potential": "उपज क्षमता",
      "vs last season": "पिछले मौसम की तुलना में",
      "Check a city": "शहर देखें",
      "Farming assistant": "कृषि सहायक",
      "Plant  health": "पौधे की सेहत",
      "Nutrient guidance": "पोषक तत्व मार्गदर्शन",
      "Join the community": "समुदाय से जुड़ें",
      "Kal": "काली",
      "Soil type": "मिट्टी का प्रकार",
      "Crop information": "फसल जानकारी",
      "Weather forecast": "मौसम पूर्वानुमान",
      "This recommendation comes from the trained Random Forest using N, P, K, temperature, humidity, pH, and rainfall. It is separate from image-based soil classification.": "यह सिफारिश प्रशिक्षित Random Forest मॉडल के आधार पर N, P, K, तापमान, नमी, pH और वर्षा से तैयार की गई है। यह छवि आधारित मिट्टी वर्गीकरण से अलग है।",
      "The model selected ": "मॉडल ने चुना ",
      "This recommendation": "यह सिफारिश",
      "enter the field city": "खेत का शहर दर्ज करें",
      "No file part in the request.": "अनुरोध में कोई फाइल नहीं मिली।",
      "No file selected for uploading.": "अपलोड के लिए कोई फाइल नहीं चुनी गई।",
      "Allowed file types are png, jpg, jpeg.": "अनुमत प्रकार: png, jpg, jpeg।",
      "Allowed file types are png, jpg, jpeg": "अनुमत प्रकार: png, jpg, jpeg",
      "No file part in the request": "अनुरोध में कोई फाइल नहीं मिली",
      "Provide N, P, K, temperature, humidity, ph, and rainfall.": "N, P, K, तापमान, नमी, pH और वर्षा दर्ज करें।"
    },
    mr: {
      Home: "मुख्यपृष्ठ",
      Soil: "माती",
      Crop: "पीक",
      Fertilizer: "खत",
      Disease: "रोग",
      Dashboard: "डॅशबोर्ड",
      "Log in": "लॉग इन",
      "Get started": "सुरुवात करा",
      "Log out": "लॉग आउट",
      "AI for a better harvest": "चांगल्या कापणीसाठी एआय",
      "Grow smarter.": "शहाणपणाने पिकवा.",
      "Harvest better.": "चांगली कापणी करा.",
      "Explore recommendations ": "शिफारसी पहा ",
      "How it works ": "हे कसे कार्य करते ",
      "Trusted by farmers across India": "भारतभरातील शेतकऱ्यांचा विश्वास",
      "Your farm, our intelligence": "तुमचे शेत, आमची बुद्धिमत्ता",
      "What we offer": "आमच्या सेवा",
      "Everything your farm": "तुमच्या शेतासाठी",
      "needs to thrive.": "आवश्यक सर्व काही.",
      "View dashboard ": "डॅशबोर्ड पहा ",
      "Soil analysis": "माती विश्लेषण",
      "Upload a soil image to identify its type and suitable crops.": "तुमच्या मातीचा प्रकार आणि योग्य पीक ओळखण्यासाठी मातीची फोटो अपलोड करा.",
      "Analyze soil ": "माती विश्लेषण ",
      "Crop recommendation": "पीक शिफारस",
      "Use soil nutrients and climate readings to find a suitable crop.": "मातीतील पोषक आणि हवामानावर आधारित योग्य पीक निवडा.",
      "Recommend a crop ": "पीक शिफारस करा ",
      "Fertilizer advice": "खत सल्ला",
      "Give your crops exactly what they need to flourish.": "तुमच्या पिकांना वाढीसाठी योग्य पोषण द्या.",
      "Explore tool ": "साधन पहा ",
      "Disease detection": "रोग ओळख",
      "Spot problems early with AI-powered image analysis.": "एआय प्रतिमा विश्लेषणाने समस्या लवकर ओळखा.",
      "Built for the field": "शेतासाठी तयार",
      "Technology that speaks": "तुमच्या",
      "your language.": "भाषेत बोलणारे तंत्रज्ञान.",
      "Join KrishiAi ": "KrishiAi मध्ये सामील व्हा ",
      "Empowering every farmer with intelligent decisions.": "बुद्धिमान निर्णयांनी प्रत्येक शेतकऱ्याला सक्षम करणे.",
      "Field weather": "शेताचा हवामान",
      "Check a city before planning field work.": "कामावर जाण्यापूर्वी शहर तपासा.",
      "City": "शहर",
      "Check": "तपासा",
      "KrishiAi assistant": "KrishiAi सहायक",
      "Local agriculture guide": "स्थानिक कृषि मार्गदर्शक",
      "Hi! Ask me about crops, soil, fertilizer, or plant health.": "नमस्कार! पीक, माती, खत किंवा झाडांची सेहत याबद्दल विचारा.",
      "Message KrishiAi assistant": "KrishiAi सहायकाला संदेश पाठवा",
      "Ask about your farm…": "तुमच्या शेताबद्दल विचारा…",
      "Send": "पाठवा",
      "Crop intelligence": "पीक बुद्धिमत्ता",
      "Find your ideal crop.": "तुमचे योग्य पीक शोधा.",
      "Enter your soil and climate readings to get a crop recommendation.": "तुमच्या माती आणि हवामानाच्या मापनांवरून पीक शिफारस मिळवा.",
      "Nitrogen (N)": "नाइट्रोजन (N)",
      "Phosphorous (P)": "फॉस्फरस (P)",
      "Potassium (K)": "पोटॅशियम (K)",
      "Temperature (°C)": "तापमान (°C)",
      "Humidity (%)": "आर्द्रता (%)",
      "pH": "pH",
      "Rainfall (mm)": "पाऊस (mm)",
      "Recommend crop ": "पीक शिफारस करा ",
      "Nutrient guidance": "पोषक मार्गदर्शन",
      "Feed your soil right.": "मातीला योग्य पोषण द्या.",
      "Tell us what is already in your soil and the crop you want to grow.": "तुमच्या मातीमध्ये काय आहे आणि कोणता पीक उगवायचा आहे ते सांगा.",
      "Crop you want to grow": "तुम्हाला कोणता पीक उगवायचा आहे",
      "Get recommendation ": "शिफारस मिळवा ",
      "Select a crop": "पीक निवडा",
      "Plant health": "झाडांची सेहत",
      "Catch disease early.": "रोग लवकर ओळखा.",
      "Upload a clear leaf photo for an AI-powered diagnosis and treatment guidance.": "एआय आधारित निदानासाठी स्पष्ट पानाची फोटो अपलोड करा.",
      "Field city": "शेताची आपत्ती",
      "Optional: enter your field city so the weather note matches your location.": "वैकल्पिक: तुमच्या शेताचे शहर भरा, जेणेकरून हवामान सल्ला योग्य राहील.",
      "Plant leaf image": "पानाची फोटो",
      "Choose an image or drag it here. JPG and PNG work best.": "फोटो निवडा किंवा येथे ड्रॅग करा. JPG आणि PNG सर्वोत्तम आहेत.",
      "Analyze leaf ": "पानांचे विश्लेषण ",
      "Join the community": "समुदायात सामील व्हा",
      "Welcome back": "पुन्हा स्वागत आहे",
      "Log in to KrishiAi.": "KrishiAi मध्ये लॉग इन करा.",
      "Your farm insights are waiting.": "तुमच्या शेताची माहिती वाट पाहत आहे.",
      "Email": "ईमेल",
      "Password": "पासवर्ड",
      "Full name": "पूर्ण नाव",
      "Create password": "पासवर्ड तयार करा",
      "Create account →": "खाते तयार करा →",
      "Already a member?": "आधीच सदस्य आहात?",
      "New to KrishiAi?": "KrishiAi वर नवीन आहात?",
      "Log in →": "लॉग इन →",
      "Language": "भाषा",
      "Search": "शोधा"
    },
    te: {
      Home: "హోమ్",
      Soil: "మట్టి",
      Crop: "పంట",
      Fertilizer: "ఎరువులు",
      Disease: "వ్యాధి",
      Dashboard: "డాష్‌బోర్డ్",
      "Log in": "లాగిన్",
      "Get started": "ప్రారంభించండి",
      "Log out": "లాగ్ అవుట్",
      "AI for a better harvest": "మెరుగైన పంట కోసం AI",
      "Grow smarter.": "తెలివిగా పండించండి.",
      "Harvest better.": "మంచి పంట పొందండి.",
      "Explore recommendations ": "సిఫార్సులను చూడండి ",
      "How it works ": "ఇది ఎలా పనిచేస్తుంది ",
      "Trusted by farmers across India": "భారతదేశ రైతుల విశ్వాసం",
      "Your farm, our intelligence": "మీ పొలం, మా తెలివితేటలు",
      "What we offer": "మేము అందించేవి",
      "Everything your farm": "మీ పొలానికి కావలసినవి",
      "needs to thrive.": "మంచిగా పెరగడానికి.",
      "View dashboard ": "డాష్‌బోర్డ్ చూడండి ",
      "Soil analysis": "మట్టి విశ్లేషణ",
      "Upload a soil image to identify its type and suitable crops.": "మట్టి రకాన్ని మరియు సరైన పంటను తెలుసుకోవడానికి మట్టిను ఫోటో అప్లోడ్ చేయండి.",
      "Analyze soil ": "మట్టి విశ్లేషణ ",
      "Crop recommendation": "పంట సిఫార్సు",
      "Use soil nutrients and climate readings to find a suitable crop.": "మట్టి పోషకాలు మరియు వాతావరణం ఆధారంగా సరైన పంటను ఎంచుకోండి.",
      "Recommend a crop ": "పంటను సిఫార్సు చేయండి ",
      "Fertilizer advice": "ఎరువుల సలహా",
      "Give your crops exactly what they need to flourish.": "మీ పంటలకు పెరగడానికి సరైన పోషణ ఇవ్వండి.",
      "Explore tool ": "టూల్ చూడండి ",
      "Disease detection": "వ్యాధి గుర్తింపు",
      "Spot problems early with AI-powered image analysis.": "AI చిత్ర విశ్లేషణతో సమస్యలను ముందుగానే గుర్తించండి.",
      "Built for the field": "పొలానికి రూపొందించబడింది",
      "Technology that speaks": "మీ",
      "your language.": "భాషలో మాట్లాడే సాంకేతికత.",
      "Join KrishiAi ": "KrishiAiలో చేరండి ",
      "Empowering every farmer with intelligent decisions.": "ప్రతి రైతును తెలివైన నిర్ణయాలతో శక్తివంతం చేయడం.",
      "Field weather": "పొలం వాతావరణం",
      "Check a city before planning field work.": "పొలంపనల ముందు నగరాన్ని పరిశీలించండి.",
      "City": "నగరం",
      "Check": "చూడండి",
      "KrishiAi assistant": "KrishiAi సహాయకుడు",
      "Local agriculture guide": "స్థానిక వ్యవసాయ మార్గదర్శి",
      "Hi! Ask me about crops, soil, fertilizer, or plant health.": "హాయ్! పంట, మట్టి, ఎరువులు లేదా మొక్క ఆరోగ్యం గురించి అడగండి.",
      "Message KrishiAi assistant": "KrishiAi సహాయకుడికి సందేశం పంపండి",
      "Ask about your farm…": "మీ పొలాన్ని గురించి అడగండి…",
      "Send": "పంపండి",
      "Crop intelligence": "పంట జ్ఞానం",
      "Find your ideal crop.": "మీకు సరైన పంటను కనుగొనండి.",
      "Enter your soil and climate readings to get a crop recommendation.": "పంట సిఫార్సు కోసం మట్టి మరియు వాతావరణ సమాచారాన్ని నమోదు చేయండి.",
      "Nitrogen (N)": "నైట్రోజన్ (N)",
      "Phosphorous (P)": "ఫాస్ఫరస్ (P)",
      "Potassium (K)": "పొటాషియం (K)",
      "Temperature (°C)": "ఉష్ణోగ్రత (°C)",
      "Humidity (%)": "తేమ (%)",
      "pH": "pH",
      "Rainfall (mm)": "వర్షపాతం (mm)",
      "Recommend crop ": "పంటను సిఫార్సు చేయండి ",
      "Nutrient guidance": "పొషక మార్గదర్శకత్వం",
      "Feed your soil right.": "మీ మట్టికి సరైన పోషణ ఇవ్వండి.",
      "Tell us what is already in your soil and the crop you want to grow.": "మీ మట్టిలో ఏమి ఉంది మరియు మీరు ఏ పంటను పెరగించాలనుకుంటున్నారు అన్నది చెప్పండి.",
      "Crop you want to grow": "మీరు పెరగించాలనుకుంటున్న పంట",
      "Get recommendation ": "సిఫార్సు పొందండి ",
      "Select a crop": "పంటను ఎంచుకోండి",
      "Plant health": "మొక్క ఆరోగ్యం",
      "Catch disease early.": "వ్యాధిని ముందుగానే గుర్తించండి.",
      "Upload a clear leaf photo for an AI-powered diagnosis and treatment guidance.": "AI ఆధారిత వ్యాధి నిర్ధారణకు స్పష్టమైన పత్రాన్ని అప్‌లోడ్ చేయండి.",
      "Field city": "పొలపు నగరం",
      "Optional: enter your field city so the weather note matches your location.": "వైచల్యం: మీ పొలపు నగరాన్ని నమోదు చేయండి, వాతావరణ సూచనలు సరిపోతాయి.",
      "Plant leaf image": "పత్రపు చిత్రం",
      "Choose an image or drag it here. JPG and PNG work best.": "చిత్రాన్ని ఎంచుకోండి లేదా ఇక్కడ డ్రాగ్ చేయండి. JPG మరియు PNG ఉత్తమంగా పనిచేస్తాయి.",
      "Analyze leaf ": "ఆకును విశ్లేషించండి ",
      "Join the community": "సమాజంలో చేరండి",
      "Welcome back": "తిరిగి స్వాగతం",
      "Log in to KrishiAi.": "KrishiAiలో లాగిన్ చేయండి.",
      "Your farm insights are waiting.": "మీ పొలపు సమాచారాలు ఎదురుచూస్తున్నాయి.",
      "Email": "ఇమెయిల్",
      "Password": "పాస్‌వర్డ్",
      "Full name": "పూర్తి పేరు",
      "Create password": "పాస్‌వర్డ్ సృష్టించండి",
      "Create account →": "ఖాతా సృష్టించండి →",
      "Already a member?": "ఇప్పటికే సభ్యులా?",
      "New to KrishiAi?": "KrishiAiకి కొత్తవారా?",
      "Log in →": "లాగిన్ →",
      "Language": "భాష",
      "Search": "వెతకండి"
    }
  };

  function translatePage(language) {
    var dictionary = translations[language] || {};
    var walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    var node;
    while ((node = walker.nextNode())) {
      if (
        !node.nodeValue ||
        !node.nodeValue.trim() ||
        node.parentElement && node.parentElement.closest(
          "script, style, input, textarea, select, option",
        )
      )
        continue;

      var original = node.nodeValue;
      var translated = false;
      Object.keys(dictionary)
        .sort(function (a, b) {
          return b.length - a.length;
        })
        .forEach(function (key) {
          if (!translated && original.indexOf(key) !== -1) {
            node.nodeValue = original.replace(key, dictionary[key]);
            translated = true;
          }
        });
    }

    document.querySelectorAll("[placeholder]").forEach(function (element) {
      var key = element.getAttribute("placeholder");
      if (dictionary[key]) element.setAttribute("placeholder", dictionary[key]);
    });

    document.documentElement.lang = language;
  }

  function getStoredLanguage() {
    var storageLanguage = localStorage.getItem("krishiai-language");
    if (storageLanguage && translations[storageLanguage]) return storageLanguage;

    var match = document.cookie.match(/(?:^|; )preferred_lang=([^;]+)/);
    if (match && translations[decodeURIComponent(match[1])]) {
      return decodeURIComponent(match[1]);
    }

    return "en";
  }

  function setStoredLanguage(language) {
    var validLanguage = translations[language] ? language : "en";
    localStorage.setItem("krishiai-language", validLanguage);
    document.cookie = "preferred_lang=" + validLanguage + "; path=/; max-age=31536000; SameSite=Lax";
    return validLanguage;
  }

  function applyLanguage(language) {
    var validLanguage = setStoredLanguage(language);
    window.location.reload();
  }

  if (languageSelect) {
    var savedLanguage = getStoredLanguage();
    languageSelect.value = translations[savedLanguage] ? savedLanguage : "en";
    languageSelect.addEventListener("change", function () {
      applyLanguage(languageSelect.value);
    });
    if (savedLanguage !== "en") translatePage(savedLanguage);
  }

  if (window.__KRISHIAI_LANG__ && translations[window.__KRISHIAI_LANG__]) {
    translatePage(window.__KRISHIAI_LANG__);
    if (languageSelect) languageSelect.value = window.__KRISHIAI_LANG__;
  }

  function closeMenu() {
    if (!toggle || !menu) return;
    menu.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
  }
  if (toggle && menu) {
    toggle.addEventListener("click", function () {
      var open = menu.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    menu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", closeMenu);
    });
    document.addEventListener("click", function (event) {
      if (!menu.contains(event.target) && !toggle.contains(event.target))
        closeMenu();
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") closeMenu();
    });
  }

  function updateHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 12);
  }
  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  var parallaxLayers = document.querySelectorAll(".hero, .image-banner");
  if (parallaxLayers.length && !reducedMotion) {
    var parallaxFrame = null;
    var updateParallax = function () {
      parallaxFrame = null;
      var viewportHeight = window.innerHeight || 1;
      parallaxLayers.forEach(function (layer) {
        var rect = layer.getBoundingClientRect();
        if (rect.bottom < 0 || rect.top > viewportHeight) return;
        var progress =
          (viewportHeight / 2 - (rect.top + rect.height / 2)) / viewportHeight;
        layer.style.setProperty(
          "--parallax-y",
          (progress * -24).toFixed(2) + "px",
        );
      });
    };
    window.addEventListener(
      "scroll",
      function () {
        if (!parallaxFrame)
          parallaxFrame = window.requestAnimationFrame(updateParallax);
      },
      { passive: true },
    );
    updateParallax();
  }

  var revealItems = document.querySelectorAll("[data-reveal]");
  if (
    revealItems.length &&
    !reducedMotion &&
    "IntersectionObserver" in window
  ) {
    var observer = new IntersectionObserver(
      function (entries, instance) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            var children = entry.target.querySelectorAll(
              ".service-card, .dashboard-tile",
            );
            children.forEach(function (child, index) {
              child.style.setProperty("--reveal-delay", index * 90 + "ms");
            });
            entry.target.classList.add("is-visible");
            instance.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -35px" },
    );
    revealItems.forEach(function (item) {
      observer.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  document.querySelectorAll(".result-card").forEach(function (card) {
    window.requestAnimationFrame(function () {
      card.classList.add("is-visible");
    });
  });

  document.querySelectorAll('input[type="file"]').forEach(function (input) {
    var field = input.closest(".field");
    if (!field) return;
    var dropzone = field.querySelector(".upload-zone") || field;
    var preview =
      field.querySelector(".upload-preview") || field.querySelector("#preview");
    if (!preview) {
      preview = document.createElement("div");
      preview.className = "upload-preview";
      field.appendChild(preview);
    }
    var name = document.createElement("span");
    name.className = "upload-file-name";
    name.setAttribute("aria-live", "polite");
    var status = document.createElement("span");
    status.className = "upload-status";
    status.setAttribute("aria-live", "polite");
    field.appendChild(name);
    field.appendChild(status);
    dropzone.classList.add("upload-zone");
    ["dragenter", "dragover"].forEach(function (eventName) {
      dropzone.addEventListener(eventName, function (event) {
        event.preventDefault();
        dropzone.classList.add("is-dragging");
        status.textContent = "Drop your image to select it";
      });
    });
    ["dragleave", "drop"].forEach(function (eventName) {
      dropzone.addEventListener(eventName, function (event) {
        event.preventDefault();
        dropzone.classList.remove("is-dragging");
      });
    });
    dropzone.addEventListener("drop", function (event) {
      if (event.dataTransfer.files.length) {
        input.files = event.dataTransfer.files;
        input.dispatchEvent(new Event("change", { bubbles: true }));
      }
    });
    input.addEventListener("change", function () {
      var file = input.files && input.files[0];
      preview.replaceChildren();
      dropzone.classList.toggle("has-file", !!file);
      name.textContent = file ? file.name : "";
      status.textContent = file ? "Ready to analyze" : "";
      if (!file || !file.type.match(/^image\//)) {
        if (file) status.textContent = "Please choose an image file";
        return;
      }
      var image = document.createElement("img");
      image.src = URL.createObjectURL(file);
      image.alt = "Selected image preview";
      image.onload = function () {
        URL.revokeObjectURL(image.src);
      };
      preview.appendChild(image);
    });
  });

  document.querySelectorAll("form").forEach(function (form) {
    if (
      form.classList.contains("chat-form") ||
      form.classList.contains("weather-form")
    )
      return;
    form.addEventListener("submit", function () {
      var button = form.querySelector('button[type="submit"]');
      if (!button || form.checkValidity() === false) return;
      button.classList.add("is-loading");
      button.setAttribute("aria-disabled", "true");
      button.dataset.originalLabel = button.textContent;
      button.textContent = button.dataset.loadingLabel || "Working…";
      var uploadStatus = form.querySelector(".upload-status");
      if (uploadStatus) uploadStatus.textContent = "Processing image…";
    });
  });

  var chatButton = document.querySelector(".chatbot-fab");
  var chatPanel = document.querySelector(".chat-panel");
  var chatClose = document.querySelector(".chat-close");
  var chatForm = document.querySelector(".chat-form");
  var chatInput = document.querySelector("#chat-input");
  var chatMessages = document.querySelector(".chat-messages");
  var chatCloseTimer = null;

  function setChatOpen(open) {
    if (!chatButton || !chatPanel) return;
    if (chatCloseTimer) {
      window.clearTimeout(chatCloseTimer);
      chatCloseTimer = null;
    }
    if (open) {
      chatPanel.hidden = false;
      window.requestAnimationFrame(function () {
        chatPanel.classList.add("is-open");
      });
    } else {
      chatPanel.classList.remove("is-open");
      chatCloseTimer = window.setTimeout(function () {
        chatPanel.hidden = true;
        chatCloseTimer = null;
      }, 220);
    }
    chatButton.setAttribute("aria-expanded", String(open));
    if (open && chatInput) chatInput.focus();
  }

  function addChatMessage(text, type) {
    if (!chatMessages) return;
    var message = document.createElement("div");
    message.className = "chat-message chat-message-" + type;
    message.textContent = text;
    chatMessages.appendChild(message);
    window.requestAnimationFrame(function () {
      message.classList.add("is-visible");
    });
    chatMessages.scrollTop = chatMessages.scrollHeight;
  }

  if (chatButton && chatPanel && chatForm && chatInput) {
    chatButton.addEventListener("click", function () {
      setChatOpen(!chatPanel.classList.contains("is-open"));
    });
    if (chatClose)
      chatClose.addEventListener("click", function () {
        setChatOpen(false);
      });
    chatForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var message = chatInput.value.trim();
      if (!message) return;
      addChatMessage(message, "user");
      chatInput.value = "";
      chatInput.disabled = true;
      var submit = chatForm.querySelector('button[type="submit"]');
      if (submit) {
        submit.disabled = true;
        submit.textContent = "…";
      }
      fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: message,
          language: languageSelect ? languageSelect.value : "en",
        }),
      })
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok || !data.success)
              throw new Error(data.response || "Chat request failed");
            return data.response;
          });
        })
        .then(function (reply) {
          addChatMessage(reply, "bot");
        })
        .catch(function (error) {
          addChatMessage(
            error.message || "Sorry, I could not process that request.",
            "bot",
          );
        })
        .finally(function () {
          chatInput.disabled = false;
          if (submit) {
            submit.disabled = false;
            submit.textContent = "Send";
          }
          chatInput.focus();
        });
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && !chatPanel.hidden) setChatOpen(false);
    });
  }

  var weatherForm = document.querySelector(".weather-form");
  var weatherCity = document.querySelector("#weather-city");
  var weatherStatus = document.querySelector(".weather-status");
  var weatherResult = document.querySelector(".weather-result");
  if (weatherForm && weatherCity && weatherStatus && weatherResult) {
    weatherForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var city = weatherCity.value.trim();
      if (!city) return;
      weatherStatus.textContent = "Checking current conditions…";
      weatherForm.classList.add("is-loading");
      weatherResult.hidden = true;
      fetch("/api/weather?city=" + encodeURIComponent(city))
        .then(function (response) {
          return response.json().then(function (data) {
            if (!response.ok || !data.success)
              throw new Error(data.error || "Weather data is unavailable.");
            return data;
          });
        })
        .then(function (data) {
          weatherStatus.textContent = "Updated from OpenWeather";
          weatherResult.textContent =
            data.city +
            ": " +
            data.temperature +
            "°C, " +
            (data.description || "condition unavailable") +
            ". Humidity " +
            data.humidity +
            "%. Wind " +
            (data.wind_speed == null ? "unavailable" : data.wind_speed) +
            " m/s.";
          weatherResult.hidden = false;
        })
        .catch(function (error) {
          weatherStatus.textContent =
            error.message || "Weather data is unavailable.";
          weatherResult.hidden = true;
        })
        .finally(function () {
          weatherForm.classList.remove("is-loading");
        });
    });
  }

  var progress = document.createElement("div");
  progress.className = "scroll-progress";
  progress.setAttribute("aria-hidden", "true");
  document.body.appendChild(progress);
  var progressFrame = null;
  var updateProgress = function () {
    progressFrame = null;
    var scrollable = document.documentElement.scrollHeight - window.innerHeight;
    var amount = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progress.style.transform =
      "scaleX(" + Math.min(100, Math.max(0, amount)) / 100 + ")";
  };
  window.addEventListener(
    "scroll",
    function () {
      if (!progressFrame)
        progressFrame = window.requestAnimationFrame(updateProgress);
    },
    { passive: true },
  );
  updateProgress();

  if (!reducedMotion && window.matchMedia("(pointer: fine)").matches) {
    document
      .querySelectorAll(".service-card, .dashboard-tile, .hero-card")
      .forEach(function (card) {
        card.addEventListener("pointermove", function (event) {
          var rect = card.getBoundingClientRect();
          var x = (event.clientX - rect.left) / rect.width - 0.5;
          var y = (event.clientY - rect.top) / rect.height - 0.5;
          card.style.setProperty("--tilt-x", (y * -3).toFixed(2) + "deg");
          card.style.setProperty("--tilt-y", (x * 3).toFixed(2) + "deg");
          card.classList.add("is-tilting");
        });
        card.addEventListener("pointerleave", function () {
          card.classList.remove("is-tilting");
          card.style.removeProperty("--tilt-x");
          card.style.removeProperty("--tilt-y");
        });
      });
  }

  if (document.querySelector(".hero") && !reducedMotion) {
    ["leaf-one", "leaf-two", "leaf-three"].forEach(function (name, index) {
      var leaf = document.createElement("span");
      leaf.className = "motion-leaf " + name;
      leaf.setAttribute("aria-hidden", "true");
      leaf.style.setProperty("--leaf-delay", index * 1.4 + "s");
      document.querySelector(".hero").appendChild(leaf);
    });
  }
})();
