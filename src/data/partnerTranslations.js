export const PARTNER_LANGUAGES = [
  { code: "en", nativeLabel: "English", shortLabel: "EN", htmlLang: "en" },
  { code: "hi", nativeLabel: "हिन्दी", shortLabel: "हिं", htmlLang: "hi" },
  { code: "mr", nativeLabel: "मराठी", shortLabel: "मरा", htmlLang: "mr" },
];

export const DEFAULT_PARTNER_LANGUAGE = "en";
export const PARTNER_LANG_STORAGE_KEY = "xd_partner_lang";

export function isValidPartnerLanguage(value) {
  return value === "en" || value === "hi" || value === "mr";
}

export const partnerTranslations = {
  en: {
    meta: {
      landingTitle: "Work With XeroDirt | Partner & Careers Registration",
      applyTitle: "Apply to XeroDirt | Partner Registration",
      successTitle: "Application received | XeroDirt",
      privacyTitle: "Recruitment Privacy Notice | XeroDirt",
    },
    switcher: {
      label: "Language",
      ariaLabel: "Choose language",
      backToPartner: "Partner Home",
    },
    landing: {
      eyebrow: "XERODIRT CAREERS & PARTNER NETWORK",
      heroTitleLine1: "Good work.",
      heroTitleLine2: "Cleaner beginnings.",
      heroBody:
        "Build your future with a team that makes everyday spaces better. Whether you work in the field or behind the scenes, there could be a place for you at XeroDirt.",
      applyCta: "Apply to join",
      exploreCta: "Explore opportunities ↓",
      heroFootLeft: "01 / OPPORTUNITIES",
      heroFootRight: "Multiple cities · Field & office roles",
      visualAria: "XeroDirt team member at work",
      visualTag: "THE XERODIRT TEAM",
      visualBigLine1: "Make",
      visualBigLine2: "an impact.",
      visualSmall: "Professional service starts with great people.",
      visualStampLine1: "PEOPLE",
      visualStampLine2: "FIRST",
      trust: [
        { title: "FIELD", desc: "On-ground service roles" },
        { title: "OFFICE", desc: "Business & support roles" },
        { title: "GROWTH", desc: "Learn, contribute, progress" },
        { title: "LOCATIONS", desc: "Opportunities across cities" },
      ],
      rolesKicker: "FIND YOUR PLACE",
      rolesHeadingLine1: "Different skills.",
      rolesHeadingLine2: "One team.",
      rolesDesc:
        "Tell us what you’re good at. We’re building teams across field operations, customer experience and business growth.",
      applyForRole: "Apply for this role",
      roles: [
        {
          title: "Cleaning & Housekeeping",
          type: "Field team",
          detail: "Help customers enjoy cleaner, healthier homes.",
        },
        {
          title: "Deep Cleaning Technician",
          type: "Field team",
          detail: "Deliver specialist kitchen, bathroom, sofa and carpet cleaning.",
        },
        {
          title: "Team Supervisor",
          type: "Field team",
          detail: "Coordinate teams and maintain service quality.",
        },
        {
          title: "Sales & Business Development",
          type: "Office team",
          detail: "Build customer relationships and grow local operations.",
        },
        {
          title: "Customer Support",
          type: "Office team",
          detail: "Help customers with bookings and service questions.",
        },
        {
          title: "City Operations",
          type: "Office team",
          detail: "Support day-to-day operations across our service cities.",
        },
      ],
      citiesKicker: "GROWING ACROSS INDIA",
      citiesHeadingLine1: "Closer to the",
      citiesHeadingLine2: "communities we serve.",
      cities: ["Pune", "Bengaluru", "Mumbai", "Hyderabad", "More cities as we grow"],
      stepsKicker: "THE PROCESS",
      stepsHeadingLine1: "Four steps to get",
      stepsHeadingLine2: "started.",
      steps: [
        {
          no: "01",
          title: "Apply online",
          desc: "Share your details and the role you’re interested in.",
        },
        {
          no: "02",
          title: "Our team reviews",
          desc: "We review your application and contact shortlisted candidates.",
        },
        {
          no: "03",
          title: "Meet the team",
          desc: "Discuss the role, expectations, availability and next steps.",
        },
        {
          no: "04",
          title: "Get onboarded",
          desc: "Complete any required checks and role-specific training.",
        },
      ],
      ctaKicker: "YOUR NEXT STEP STARTS HERE",
      ctaHeadingLine1: "Ready to work",
      ctaHeadingLine2: "with XeroDirt?",
      ctaButton: "Start your application",
      legalNote:
        "Submitting an application does not guarantee employment or a partnership. We will use your information to assess your application in accordance with our recruitment privacy notice.",
    },
    apply: {
      kicker: "XERODIRT · APPLICATION FORM",
      titleLine1: "Let’s get to",
      titleLine2: "know you.",
      intro:
        "Complete the form below. It usually takes around 5–8 minutes. You can apply for field or office opportunities across our operating cities.",
      noteTitle: "Before you begin",
      noteBody:
        "Keep your contact details and any relevant documents ready. Aadhaar and PAN uploads are optional at the application stage.",
    },
    form: {
      stepLabel: (step) => `STEP ${step} OF 2`,
      stepTitle1: "Your details",
      stepTitle2: "Role & documents",
      section1Title: "Personal information",
      section1Desc: "How can our team reach you?",
      section2Title: "Current address",
      section2Desc: "Where are you currently based?",
      section3Title: "What kind of work interests you?",
      section3Desc: "Select the team you would like to join.",
      section4Title: "Supporting documents",
      section4Desc:
        "Upload clear copies if available. Identity documents are optional at this stage.",
      fullName: "Full name",
      fullNamePlaceholder: "As per your identity document",
      phone: "Mobile number",
      phoneHint: "Use an active Indian mobile number.",
      phonePlaceholder: "98765 43210",
      email: "Email address",
      emailPlaceholder: "you@example.com",
      dateOfBirth: "Date of birth",
      gender: "Gender (optional)",
      genderOptions: [
        { value: "", label: "Prefer not to say" },
        { value: "Female", label: "Female" },
        { value: "Male", label: "Male" },
        { value: "Other", label: "Other" },
      ],
      emergencyContact: "Emergency contact (optional)",
      emergencyContactPlaceholder: "10-digit mobile number",
      address: "Address",
      addressPlaceholder: "House / street / area",
      city: "City",
      cityOptions: [
        { value: "Pune", label: "Pune" },
        { value: "Bengaluru", label: "Bengaluru" },
        { value: "Mumbai", label: "Mumbai" },
        { value: "Hyderabad", label: "Hyderabad" },
        { value: "Chennai", label: "Chennai" },
        { value: "Delhi NCR", label: "Delhi NCR" },
        { value: "Other", label: "Other" },
      ],
      otherCity: "Enter your city",
      state: "State",
      pincode: "PIN code",
      continueButton: "Continue to role details",
      fieldTeamTitle: "Field team",
      fieldTeamDesc: "Cleaning, technicians & supervisors",
      officeTeamTitle: "Office team",
      officeTeamDesc: "Sales, support & operations",
      position: "Position applying for",
      fieldRoles: [
        { value: "Cleaning Executive", label: "Cleaning Executive" },
        { value: "Housekeeping Staff", label: "Housekeeping Staff" },
        { value: "Deep Cleaning Specialist", label: "Deep Cleaning Specialist" },
        { value: "Sofa & Carpet Cleaning Technician", label: "Sofa & Carpet Cleaning Technician" },
        { value: "Team Supervisor", label: "Team Supervisor" },
      ],
      officeRoles: [
        { value: "Sales Executive", label: "Sales Executive" },
        { value: "Business Development Executive", label: "Business Development Executive" },
        { value: "Customer Support Executive", label: "Customer Support Executive" },
        { value: "Operations Manager", label: "Operations Manager" },
        { value: "City Coordinator", label: "City Coordinator" },
      ],
      availability: "Work availability",
      availabilityOptions: [
        { value: "Full-time", label: "Full-time" },
        { value: "Part-time", label: "Part-time" },
        { value: "Flexible", label: "Flexible" },
        { value: "Contract / project basis", label: "Contract / project basis" },
      ],
      experience: "Previous experience",
      experienceHint: "Mention relevant work, years of experience or write Fresher.",
      experiencePlaceholder: "Tell us briefly about your experience",
      languages: "Languages known",
      languagesHint: "Separate languages with commas.",
      languagesPlaceholder: "Hindi, English, Marathi",
      expectedSalary: "Expected monthly salary (₹)",
      expectedSalaryPlaceholder: "e.g. 18000",
      aadhaarLabel: "Aadhaar card (optional)",
      aadhaarHint:
        "Masked Aadhaar is preferred where suitable. Do not upload if you do not wish to provide it at this stage.",
      panLabel: "PAN card (optional)",
      panHint: "Only provide this if relevant to the role or hiring process.",
      photoLabel: "Profile photograph (optional)",
      photoHint: "A recent photograph helps our team identify your application.",
      noFileSelected: "No file selected · PDF, JPG or PNG · Max 2 MB each · 4 MB total",
      identityConsent:
        "I voluntarily provide the selected identity document(s) for recruitment identity verification. I understand the purpose and can ask XeroDirt about the handling and retention of these documents.",
      privacyConsentBefore: "I have read the ",
      privacyConsentLink: "Recruitment Privacy Notice",
      privacyConsentAfter:
        " and consent to XeroDirt using my application information to assess and contact me about this opportunity. *",
      backButton: "← Back",
      submitButton: "Submit application",
      submittingButton: "Submitting…",
      footnote:
        "Your information is handled securely and is accessible only to authorized recruitment personnel. Submitting this form does not guarantee employment.",
      errors: {
        step1Required:
          "Please complete all required personal and address fields. Use a valid 10-digit Indian mobile number and 6-digit PIN code.",
        privacyRequired: "Please read and accept the recruitment privacy notice.",
        identityRequired:
          "Please confirm the purpose of processing the identity documents you have chosen to upload.",
        submitFailed: "Unable to submit your application.",
        serverErrors: {},
      },
    },
    success: {
      kicker: "APPLICATION RECEIVED",
      titleLine1: "Thanks for",
      titleLine2: "stepping forward.",
      body:
        "Your application has been submitted to the XeroDirt recruitment team. If your profile matches an opening, our team will contact you.",
      referenceLabel: "YOUR APPLICATION REFERENCE",
      backButton: "Back to XeroDirt",
    },
    privacy: {
      kicker: "XERODIRT · RECRUITMENT",
      title: "Recruitment Privacy Notice",
      versionNote:
        "Version 2026-12-18-v1. This notice applies to information submitted through the XeroDirt partner and careers application form.",
      sections: [
        {
          heading: "1. Information we collect",
          body: "We may collect contact details, address and location, role preferences, work experience, availability, language information and other details you choose to provide. You may optionally upload a photograph, Aadhaar document or PAN document. Do not provide identity documents unless you are comfortable doing so and understand the stated purpose.",
        },
        {
          heading: "2. Why we use it",
          body: "We use application information to receive, review and manage recruitment applications; contact applicants; assess suitability for a role; arrange interviews; and, where relevant, complete lawful onboarding and employment checks.",
        },
        {
          heading: "3. Aadhaar and PAN documents",
          body: "Aadhaar and PAN uploads are optional at the initial application stage. We will not ask you to disclose your Aadhaar number in a plain-text form field. Where identity verification is needed, XeroDirt should use a lawful, proportionate method and explain available alternatives. Please prefer masked Aadhaar where it is suitable for the stated purpose. PAN information should be requested only where relevant to a lawful employment, tax or payment requirement.",
        },
        {
          heading: "4. Storage, access and security",
          body: "Application records and uploaded files are stored in access-restricted systems. Recruitment information is intended to be available only to authorized personnel who need it for recruitment or onboarding. We do not intentionally make uploaded identity documents publicly accessible.",
        },
        {
          heading: "5. Sharing and retention",
          body: "We do not sell applicant information. Information may be processed by service providers supporting our website, secure storage and recruitment operations, subject to appropriate safeguards. We retain application information only for as long as reasonably necessary for the recruitment purpose, applicable legal requirements and resolution of related claims, then securely delete or anonymize it.",
        },
        {
          heading: "6. Your choices and requests",
          body: "You may contact XeroDirt to ask about your application information, request correction or seek deletion where applicable. Some information may need to be retained where required by law or necessary to establish, exercise or defend legal claims.",
        },
      ],
      contactHeading: "7. Contact",
      contactBefore:
        "For recruitment privacy questions or requests, contact XeroDirt through the contact details published on ",
      contactAfter:
        ". Please do not email identity document copies unless our authorized team provides a secure method and explains the purpose.",
      draftNote:
        "This notice is a project draft and should be reviewed by qualified Indian privacy/legal counsel before the portal is opened to applicants.",
    },
  },

  hi: {
    meta: {
      landingTitle: "XeroDirt के साथ काम करें | पार्टनर और नौकरी पंजीकरण",
      applyTitle: "XeroDirt में आवेदन करें | पार्टनर फॉर्म",
      successTitle: "आवेदन मिल गया | XeroDirt",
      privacyTitle: "भर्ती गोपनीयता सूचना | XeroDirt",
    },
    switcher: {
      label: "भाषा चुनें",
      ariaLabel: "भाषा चुनें",
      backToPartner: "पार्टनर पेज",
    },
    landing: {
      eyebrow: "XERODIRT नौकरी और पार्टनर नेटवर्क",
      heroTitleLine1: "अच्छा काम।",
      heroTitleLine2: "नई और साफ शुरुआत।",
      heroBody:
        "हमारी टीम के साथ जुड़ें और अपने भविष्य को आगे बढ़ाएं। सफाई के काम से लेकर ऑफिस के काम तक — XeroDirt में आपके लिए जगह हो सकती है।",
      applyCta: "आवेदन करें",
      exploreCta: "काम के अवसर देखें ↓",
      heroFootLeft: "01 / काम के अवसर",
      heroFootRight: "कई शहरों में · फील्ड और ऑफिस काम",
      visualAria: "काम पर XeroDirt टीम का सदस्य",
      visualTag: "XERODIRT टीम",
      visualBigLine1: "अच्छा",
      visualBigLine2: "काम करें।",
      visualSmall: "अच्छी सेवा की शुरुआत अच्छे लोगों से होती है।",
      visualStampLine1: "लोग",
      visualStampLine2: "सबसे पहले",
      trust: [
        { title: "फील्ड काम", desc: "घर और सफाई सेवा का काम" },
        { title: "ऑफिस काम", desc: "सपोर्ट और ऑफिस का काम" },
        { title: "आगे बढ़ें", desc: "सीखें, काम करें और तरक्की पाएं" },
        { title: "कई शहर", desc: "अलग-अलग शहरों में काम" },
      ],
      rolesKicker: "अपने लिए सही काम चुनें",
      rolesHeadingLine1: "अलग-अलग काम।",
      rolesHeadingLine2: "एक ही टीम।",
      rolesDesc:
        "हमें बताएं कि आपको कौन-सा काम अच्छे से आता है। हमें फील्ड, कस्टमर सपोर्ट और ऑफिस टीम के लिए लोगों की ज़रूरत है।",
      applyForRole: "इस काम के लिए आवेदन करें",
      roles: [
        {
          title: "क्लीनिंग और हाउसकीपिंग",
          type: "फील्ड टीम",
          detail: "लोगों के घरों को साफ और सुरक्षित रखने में मदद करें।",
        },
        {
          title: "डीप क्लीनिंग टेक्नीशियन",
          type: "फील्ड टीम",
          detail: "किचन, बाथरूम, सोफा और कारपेट की गहरी सफाई करें।",
        },
        {
          title: "टीम सुपरवाइज़र",
          type: "फील्ड टीम",
          detail: "टीम को संभालें और काम की सही गुणवत्ता बनाए रखें।",
        },
        {
          title: "सेल्स और बिज़नेस काम",
          type: "ऑफिस टीम",
          detail: "नए ग्राहकों से जुड़ें और काम को आगे बढ़ाएं।",
        },
        {
          title: "कस्टमर सपोर्ट",
          type: "ऑफिस टीम",
          detail: "ग्राहकों की बुकिंग और सवालों में मदद करें।",
        },
        {
          title: "सिटी ऑपरेशंस",
          type: "ऑफिस टीम",
          detail: "अपने शहर के रोज़ के कामकाज में टीम की मदद करें।",
        },
      ],
      citiesKicker: "भारत में बढ़ते हुए शहर",
      citiesHeadingLine1: "आपके अपने",
      citiesHeadingLine2: "शहर में काम।",
      cities: ["पुणे", "बेंगलुरु", "मुंबई", "हैदराबाद", "जल्द ही और भी शहर"],
      stepsKicker: "आसान प्रक्रिया",
      stepsHeadingLine1: "शुरू करने के",
      stepsHeadingLine2: "चार आसान कदम।",
      steps: [
        {
          no: "01",
          title: "ऑनलाइन फॉर्म भरें",
          desc: "अपनी जानकारी और अपनी पसंद का काम चुनकर भेजें।",
        },
        {
          no: "02",
          title: "हमारी टीम देखेगी",
          desc: "हम आपका फॉर्म देखेंगे और चुने गए लोगों को कॉल करेंगे।",
        },
        {
          no: "03",
          title: "टीम से मिलें",
          desc: "काम, समय, सैलरी और आगे की जानकारी पर बात करें।",
        },
        {
          no: "04",
          title: "काम शुरू करें",
          desc: "ज़रूरी जाँच और आसान ट्रेनिंग पूरी करके काम से जुड़ें।",
        },
      ],
      ctaKicker: "आपका अगला कदम यहीं से शुरू",
      ctaHeadingLine1: "क्या आप XeroDirt के साथ",
      ctaHeadingLine2: "काम करने के लिए तैयार हैं?",
      ctaButton: "अभी फॉर्म भरें",
      legalNote:
        "फॉर्म भरने से नौकरी या पार्टनरशिप पक्की नहीं होती। आपकी जानकारी केवल भर्ती की जाँच के लिए हमारी गोपनीयता सूचना के अनुसार इस्तेमाल की जाएगी।",
    },
    apply: {
      kicker: "XERODIRT · आवेदन फॉर्म",
      titleLine1: "आइए, अपने बारे में",
      titleLine2: "जानकारी दें।",
      intro:
        "नीचे दिया गया आसान फॉर्म भरें। इसमें लगभग 5–8 मिनट लगते हैं। आप फील्ड या ऑफिस — किसी भी काम के लिए आवेदन कर सकते हैं।",
      noteTitle: "शुरू करने से पहले",
      noteBody:
        "अपना मोबाइल नंबर और पता तैयार रखें। आधार कार्ड और पैन कार्ड अपलोड करना अभी ज़रूरी नहीं है (आप चाहें तो बाद में दे सकते हैं)।",
    },
    form: {
      stepLabel: (step) => `कदम ${step} / 2`,
      stepTitle1: "आपकी जानकारी",
      stepTitle2: "काम और कागज़ात",
      section1Title: "व्यक्तिगत जानकारी",
      section1Desc: "हमारी टीम आपसे कैसे संपर्क करे?",
      section2Title: "अभी का पता",
      section2Desc: "आप अभी कहाँ रहते हैं?",
      section3Title: "आप कौन-सा काम करना चाहते हैं?",
      section3Desc: "जिस टीम में काम करना है उसे चुनें।",
      section4Title: "कागज़ात और फोटो",
      section4Desc:
        "अगर आपके पास साफ फोटो है तो अपलोड करें। अभी पहचान के कागज़ात देना ज़रूरी नहीं है।",
      fullName: "पूरा नाम",
      fullNamePlaceholder: "आधार या पहचान पत्र के अनुसार नाम",
      phone: "मोबाइल नंबर",
      phoneHint: "अपना चालू भारतीय मोबाइल नंबर लिखें।",
      phonePlaceholder: "98765 43210",
      email: "ईमेल आईडी (अगर हो तो)",
      emailPlaceholder: "aapka@email.com",
      dateOfBirth: "जन्म तारीख",
      gender: "लिंग (ज़रूरी नहीं)",
      genderOptions: [
        { value: "", label: "बताना नहीं चाहते" },
        { value: "Female", label: "महिला" },
        { value: "Male", label: "पुरुष" },
        { value: "Other", label: "अन्य" },
      ],
      emergencyContact: "परिवार का मोबाइल नंबर (ज़रूरी नहीं)",
      emergencyContactPlaceholder: "10 अंकों का मोबाइल नंबर",
      address: "घर का पूरा पता",
      addressPlaceholder: "घर नंबर / गली / इलाका",
      city: "शहर",
      cityOptions: [
        { value: "Pune", label: "पुणे" },
        { value: "Bengaluru", label: "बेंगलुरु" },
        { value: "Mumbai", label: "मुंबई" },
        { value: "Hyderabad", label: "हैदराबाद" },
        { value: "Chennai", label: "चेन्नई" },
        { value: "Delhi NCR", label: "दिल्ली NCR" },
        { value: "Other", label: "अन्य शहर" },
      ],
      otherCity: "अपने शहर का नाम लिखें",
      state: "राज्य",
      pincode: "पिन कोड",
      continueButton: "आगे बढ़ें — काम की जानकारी भरें",
      fieldTeamTitle: "फील्ड टीम",
      fieldTeamDesc: "सफाई, टेक्नीशियन और सुपरवाइज़र",
      officeTeamTitle: "ऑफिस टीम",
      officeTeamDesc: "सेल्स, सपोर्ट और ऑपरेशंस",
      position: "कौन-से काम के लिए आवेदन कर रहे हैं?",
      fieldRoles: [
        { value: "Cleaning Executive", label: "क्लीनिंग एग्ज़ीक्यूटिव (सफाई कर्मचारी)" },
        { value: "Housekeeping Staff", label: "हाउसकीपिंग स्टाफ" },
        { value: "Deep Cleaning Specialist", label: "डीप क्लीनिंग विशेषज्ञ" },
        { value: "Sofa & Carpet Cleaning Technician", label: "सोफा और कारपेट सफाई टेक्नीशियन" },
        { value: "Team Supervisor", label: "टीम सुपरवाइज़र" },
      ],
      officeRoles: [
        { value: "Sales Executive", label: "सेल्स एग्ज़ीक्यूटिव" },
        { value: "Business Development Executive", label: "बिज़नेस डेवलपमेंट एग्ज़ीक्यूटिव" },
        { value: "Customer Support Executive", label: "कस्टमर सपोर्ट एग्ज़ीक्यूटिव" },
        { value: "Operations Manager", label: "ऑपरेशंस मैनेजर" },
        { value: "City Coordinator", label: "सिटी कोऑर्डिनेटर" },
      ],
      availability: "आप कितने समय काम कर सकते हैं?",
      availabilityOptions: [
        { value: "Full-time", label: "फुल-टाइम (पूरे दिन)" },
        { value: "Part-time", label: "पार्ट-टाइम (आधे दिन)" },
        { value: "Flexible", label: "अपनी सुविधा से (फ्लेक्सिबल)" },
        { value: "Contract / project basis", label: "कॉन्ट्रैक्ट / काम के हिसाब से" },
      ],
      experience: "पहले के काम का अनुभव",
      experienceHint: "पहले कहाँ काम किया, कितने साल, या 'नया हूँ / फ्रेशर' लिखें।",
      experiencePlaceholder: "अपने काम के अनुभव के बारे में थोड़ा लिखें",
      languages: "आप कौन-सी भाषा जानते हैं?",
      languagesHint: "भाषाओं के बीच कॉमा (,) लगाएं।",
      languagesPlaceholder: "हिंदी, मराठी, अंग्रेज़ी",
      expectedSalary: "महीने की कितनी सैलरी चाहते हैं? (₹)",
      expectedSalaryPlaceholder: "जैसे: 18000",
      aadhaarLabel: "आधार कार्ड (ज़रूरी नहीं)",
      aadhaarHint:
        "मास्क्ड आधार बेहतर रहता है। अगर आप अभी नहीं देना चाहते तो इसे खाली छोड़ सकते हैं।",
      panLabel: "पैन कार्ड (ज़रूरी नहीं)",
      panHint: "केवल तभी लगाएं जब आपके पास हो और काम के लिए ज़रूरी हो।",
      photoLabel: "आपकी फोटो (ज़रूरी नहीं)",
      photoHint: "हाल की साफ फोटो से हमारी टीम को आपकी पहचान करने में आसानी होती है।",
      noFileSelected: "कोई फ़ाइल नहीं चुनी · PDF, JPG या PNG · एक फ़ाइल अधिकतम 2 MB · कुल 4 MB",
      identityConsent:
        "मैं अपनी मर्ज़ी से भर्ती के दौरान पहचान जाँच के लिए चुने हुए कागज़ात दे रहा/रही हूँ। मुझे इसका कारण समझ में आ गया है।",
      privacyConsentBefore: "मैंने ",
      privacyConsentLink: "भर्ती गोपनीयता सूचना",
      privacyConsentAfter:
        " पढ़ ली है और मैं सहमति देता/देती हूँ कि XeroDirt इस नौकरी के लिए मेरी जानकारी देखकर मुझसे संपर्क कर सकता है। *",
      backButton: "← पीछे जाएं",
      submitButton: "आवेदन भेजें",
      submittingButton: "भेजा जा रहा है…",
      footnote:
        "आपकी जानकारी सुरक्षित रखी जाती है और केवल अधिकृत भर्ती टीम ही इसे देख सकती है। फॉर्म भरने से नौकरी पक्की नहीं होती।",
      errors: {
        step1Required:
          "कृपया नाम, मोबाइल नंबर और पते की सभी ज़रूरी जानकारी भरें। सही 10 अंकों का मोबाइल नंबर और 6 अंकों का पिन कोड लिखें।",
        privacyRequired: "कृपया भर्ती गोपनीयता सूचना पढ़कर बॉक्स पर टिक (✓) करें।",
        identityRequired:
          "आपने पहचान का कागज़ात अपलोड किया है, कृपया उसके लिए नीचे दिए गए सहमति बॉक्स पर टिक (✓) करें।",
        submitFailed: "आवेदन भेजने में समस्या आई। कृपया थोड़ी देर बाद फिर से कोशिश करें।",
        serverErrors: {
          "Applications are temporarily unavailable. Please try again later.":
            "अभी आवेदन सेवा अस्थायी रूप से बंद है। कृपया थोड़ी देर बाद फिर से कोशिश करें।",
          "Enter your full name.": "कृपया अपना पूरा नाम लिखें।",
          "Enter a valid date of birth.": "कृपया सही जन्म तारीख चुनें।",
          "Enter a valid emergency contact number.":
            "कृपया परिवार का सही 10 अंकों का मोबाइल नंबर लिखें।",
          "Enter a valid 10-digit Indian mobile number.":
            "कृपया सही 10 अंकों का भारतीय मोबाइल नंबर लिखें।",
          "Enter a valid email address.": "कृपया सही ईमेल पता लिखें।",
          "Complete your address, city, state and 6-digit PIN code.":
            "कृपया अपना पता, शहर, राज्य और 6 अंकों का पिन कोड सही से भरें।",
          "Choose a valid applicant category.": "कृपया सही टीम (फील्ड या ऑफिस) चुनें।",
          "Choose the position you are applying for.":
            "कृपया वह काम चुनें जिसके लिए आप आवेदन कर रहे हैं।",
          "Please accept the privacy notice to submit your application.":
            "आवेदन भेजने के लिए कृपया गोपनीयता सूचना स्वीकार करें।",
          "The combined size of all uploads must be 4 MB or less.":
            "सभी अपलोड की गई फ़ाइलों का कुल साइज़ 4 MB या उससे कम होना चाहिए।",
        },
      },
    },
    success: {
      kicker: "आवेदन मिल गया",
      titleLine1: "आवेदन करने के लिए",
      titleLine2: "धन्यवाद!",
      body:
        "आपका आवेदन XeroDirt की भर्ती टीम को मिल गया है। अगर आपकी जानकारी खाली पद से मेल खाती है, तो हमारी टीम जल्द ही आपको फोन करेगी।",
      referenceLabel: "आपका आवेदन नंबर",
      backButton: "XeroDirt पार्टनर पेज पर जाएं",
    },
    privacy: {
      kicker: "XERODIRT · भर्ती जानकारी",
      title: "भर्ती गोपनीयता सूचना",
      versionNote:
        "संस्करण 2026-12-18-v1। यह सूचना XeroDirt पार्टनर और नौकरी के फॉर्म में दी गई जानकारी के बारे में है।",
      sections: [
        {
          heading: "1. हम कौन-सी जानकारी लेते हैं",
          body: "हम आपका नाम, मोबाइल नंबर, पता, काम की पसंद, अनुभव, समय और भाषा जैसी जानकारी लेते हैं। आप अपनी मर्ज़ी से फोटो, आधार कार्ड या पैन कार्ड भी लगा सकते हैं। अगर आप सहज न हों तो पहचान के कागज़ात अभी अपलोड न करें।",
        },
        {
          heading: "2. हम इसका इस्तेमाल क्यों करते हैं",
          body: "आपकी जानकारी का इस्तेमाल आपका आवेदन देखने, आपसे बात करने, सही काम चुनने, इंटरव्यू तय करने और ज़रूरत होने पर जॉइनिंग प्रक्रिया पूरी करने के लिए किया जाता है।",
        },
        {
          heading: "3. आधार और पैन कार्ड",
          body: "आवेदन के समय आधार और पैन कार्ड देना ज़रूरी नहीं है। हम आपसे फॉर्म में आधार नंबर लिखने के लिए नहीं कहते। पहचान जाँच के समय मास्क्ड आधार का इस्तेमाल बेहतर है।",
        },
        {
          heading: "4. सुरक्षा और गोपनीयता",
          body: "आपका फॉर्म और कागज़ात सुरक्षित जगह पर रखे जाते हैं। केवल अधिकृत भर्ती टीम ही इन्हें देख सकती है। हम इन्हें सार्वजनिक नहीं करते।",
        },
        {
          heading: "5. जानकारी साझा करना और समय",
          body: "हम आपकी जानकारी किसी को बेचते नहीं हैं। भर्ती और वेबसाइट चलाने वाली सुरक्षित सेवाओं के अलावा इसे साझा नहीं किया जाता। काम पूरा होने के बाद इसे सुरक्षित तरीके से हटा दिया जाता है।",
        },
        {
          heading: "6. आपके अधिकार",
          body: "आप XeroDirt से संपर्क करके अपनी जानकारी के बारे में पूछ सकते हैं, उसमें सुधार करवा सकते हैं या हटाने का अनुरोध कर सकते हैं।",
        },
      ],
      contactHeading: "7. संपर्क करें",
      contactBefore: "किसी भी सवाल के लिए XeroDirt से इस पेज पर संपर्क करें: ",
      contactAfter:
        "। जब तक हमारी टीम सुरक्षित तरीका न बताए, कृपया ईमेल पर पहचान के कागज़ात न भेजें।",
      draftNote:
        "यह सूचना आसान हिंदी में दी गई है। कानूनी समीक्षा के लिए इसका मूल ड्राफ्ट अंग्रेज़ी संस्करण में उपलब्ध है।",
    },
  },

  mr: {
    meta: {
      landingTitle: "XeroDirt सोबत काम करा | पार्टनर आणि नोकरी नोंदणी",
      applyTitle: "XeroDirt मध्ये अर्ज करा | पार्टनर फॉर्म",
      successTitle: "अर्ज मिळाला | XeroDirt",
      privacyTitle: "भरती गोपनीयता सूचना | XeroDirt",
    },
    switcher: {
      label: "भाषा निवडा",
      ariaLabel: "भाषा निवडा",
      backToPartner: "पार्टनर पेज",
    },
    landing: {
      eyebrow: "XERODIRT नोकरी आणि पार्टनर नेटवर्क",
      heroTitleLine1: "चांगले काम.",
      heroTitleLine2: "नवीन आणि स्वच्छ सुरुवात.",
      heroBody:
        "आमच्या टीमसोबत जोडून तुमचे भविष्य घडवा. सफाईच्या कामापासून ऑफिसच्या कामापर्यंत — XeroDirt मध्ये तुमच्यासाठी संधी असू शकते.",
      applyCta: "अर्ज करा",
      exploreCta: "कामाच्या संधी पहा ↓",
      heroFootLeft: "01 / कामाच्या संधी",
      heroFootRight: "अनेक शहरांमध्ये · फील्ड आणि ऑफिस काम",
      visualAria: "कामावर XeroDirt टीम सदस्य",
      visualTag: "XERODIRT टीम",
      visualBigLine1: "चांगले",
      visualBigLine2: "काम करा.",
      visualSmall: "चांगल्या सेवेची सुरुवात चांगल्या माणसांपासून होते.",
      visualStampLine1: "माणसे",
      visualStampLine2: "सर्वप्रथम",
      trust: [
        { title: "फील्ड काम", desc: "घर आणि सफाई सेवेचे काम" },
        { title: "ऑफिस काम", desc: "सपोर्ट आणि ऑफिसचे काम" },
        { title: "प्रगती करा", desc: "शिका, काम करा आणि पुढे जा" },
        { title: "अनेक शहरे", desc: "वेगवेगळ्या शहरांमध्ये संधी" },
      ],
      rolesKicker: "तुमच्यासाठी योग्य काम निवडा",
      rolesHeadingLine1: "वेगवेगळे काम.",
      rolesHeadingLine2: "एकच टीम.",
      rolesDesc:
        "तुम्हाला कोणते काम चांगले येते ते आम्हाला सांगा. आम्हाला फील्ड, कस्टमर सपोर्ट आणि ऑफिस टीमसाठी लोक हवे आहेत.",
      applyForRole: "या कामासाठी अर्ज करा",
      roles: [
        {
          title: "क्लीनिंग आणि हाऊसकीपिंग",
          type: "फील्ड टीम",
          detail: "लोकांची घरे स्वच्छ आणि निरोगी ठेवण्यास मदत करा.",
        },
        {
          title: "डीप क्लीनिंग टेक्निशियन",
          type: "फील्ड टीम",
          detail: "किचन, बाथरूम, सोफा आणि कारपेटची खास सफाई करा.",
        },
        {
          title: "टीम सुपरवायझर",
          type: "फील्ड टीम",
          detail: "टीम सांभाळा आणि कामाचा चांगला दर्जा राखा.",
        },
        {
          title: "सेल्स आणि बिझनेस काम",
          type: "ऑफिस टीम",
          detail: "नवीन ग्राहकांशी जोडा आणि काम वाढवा.",
        },
        {
          title: "कस्टमर सपोर्ट",
          type: "ऑफिस टीम",
          detail: "ग्राहकांच्या बुकिंग आणि प्रश्नांसाठी मदत करा.",
        },
        {
          title: "सिटी ऑपरेशन्स",
          type: "ऑफिस टीम",
          detail: "आपल्या शहरातील रोजच्या कामात टीमला मदत करा.",
        },
      ],
      citiesKicker: "भारतात वाढती सेवा",
      citiesHeadingLine1: "तुमच्याच",
      citiesHeadingLine2: "शहरात काम.",
      cities: ["पुणे", "बेंगळुरू", "मुंबई", "हैदराबाद", "लवकरच आणखी शहरे"],
      stepsKicker: "सोपी प्रक्रिया",
      stepsHeadingLine1: "सुरुवात करण्यासाठी",
      stepsHeadingLine2: "चार सोप्या पायऱ्या.",
      steps: [
        {
          no: "01",
          title: "ऑनलाईन अर्ज भरा",
          desc: "तुमची माहिती आणि आवडते काम निवडून पाठवा.",
        },
        {
          no: "02",
          title: "आमची टीम तपासेल",
          desc: "आम्ही तुमचा अर्ज पाहू आणि निवडलेल्यांना फोन करू.",
        },
        {
          no: "03",
          title: "टीमला भेटा",
          desc: "काम, वेळ, पगार आणि पुढील माहितीबद्दल बोला.",
        },
        {
          no: "04",
          title: "काम सुरू करा",
          desc: "आवश्यक तपासणी आणि सोपे प्रशिक्षण पूर्ण करून काम सुरू करा.",
        },
      ],
      ctaKicker: "तुमचे पुढचे पाऊल येथून सुरू",
      ctaHeadingLine1: "XeroDirt सोबत काम",
      ctaHeadingLine2: "करायला तयार आहात का?",
      ctaButton: "आता अर्ज भरा",
      legalNote:
        "अर्ज भरल्याने नोकरी किंवा पार्टनरशिप पक्की होत नाही. तुमची माहिती फक्त भरतीच्या तपासणीसाठी आमच्या गोपनीयता सूचनेनुसार वापरली जाईल.",
    },
    apply: {
      kicker: "XERODIRT · अर्ज फॉर्म",
      titleLine1: "चला, तुमची",
      titleLine2: "माहिती घेऊया.",
      intro:
        "खालील सोपा फॉर्म भरा. यासाठी साधारण 5–8 मिनिटे लागतात. तुम्ही फील्ड किंवा ऑफिस — कोणत्याही कामासाठी अर्ज करू शकता.",
      noteTitle: "सुरू करण्यापूर्वी",
      noteBody:
        "तुमचा मोबाईल नंबर आणि पत्ता जवळ ठेवा. आधार कार्ड आणि पॅन कार्ड आत्ता अपलोड करणे गरजेचे नाही (तुम्ही हवे असल्यास नंतर देऊ शकता).",
    },
    form: {
      stepLabel: (step) => `पायरी ${step} / 2`,
      stepTitle1: "तुमची माहिती",
      stepTitle2: "काम आणि कागदपत्रे",
      section1Title: "वैयक्तिक माहिती",
      section1Desc: "आमची टीम तुमच्याशी कसा संपर्क साधू शकेल?",
      section2Title: "सध्याचा पत्ता",
      section2Desc: "तुम्ही सध्या कुठे राहता?",
      section3Title: "तुम्हाला कोणते काम करायचे आहे?",
      section3Desc: "ज्या टीममध्ये काम करायचे आहे ती निवडा.",
      section4Title: "कागदपत्रे आणि फोटो",
      section4Desc:
        "तुमच्याकडे स्वच्छ फोटो असल्यास अपलोड करा. आत्ता ओळखपत्र देणे गरजेचे नाही.",
      fullName: "पूर्ण नाव",
      fullNamePlaceholder: "आधार किंवा ओळखपत्राप्रमाणे नाव",
      phone: "मोबाईल नंबर",
      phoneHint: "तुमचा चालू भारतीय मोबाईल नंबर लिहा.",
      phonePlaceholder: "98765 43210",
      email: "ईमेल आयडी (असल्यास)",
      emailPlaceholder: "tumcha@email.com",
      dateOfBirth: "जन्मतारीख",
      gender: "लिंग (पर्यायी)",
      genderOptions: [
        { value: "", label: "सांगायचे नाही" },
        { value: "Female", label: "महिला" },
        { value: "Male", label: "पुरुष" },
        { value: "Other", label: "इतर" },
      ],
      emergencyContact: "घरातील मोबाईल नंबर (पर्यायी)",
      emergencyContactPlaceholder: "10 अंकी मोबाईल नंबर",
      address: "घराचा पूर्ण पत्ता",
      addressPlaceholder: "घर नंबर / गल्ली / परिसर",
      city: "शहर",
      cityOptions: [
        { value: "Pune", label: "पुणे" },
        { value: "Bengaluru", label: "बेंगळुरू" },
        { value: "Mumbai", label: "मुंबई" },
        { value: "Hyderabad", label: "हैदराबाद" },
        { value: "Chennai", label: "चेन्नई" },
        { value: "Delhi NCR", label: "दिल्ली NCR" },
        { value: "Other", label: "इतर शहर" },
      ],
      otherCity: "तुमच्या शहराचे नाव लिहा",
      state: "राज्य",
      pincode: "पिन कोड",
      continueButton: "पुढे जा — कामाची माहिती भरा",
      fieldTeamTitle: "फील्ड टीम",
      fieldTeamDesc: "सफाई, टेक्निशियन आणि सुपरवायझर",
      officeTeamTitle: "ऑफिस टीम",
      officeTeamDesc: "सेल्स, सपोर्ट आणि ऑपरेशन्स",
      position: "कोणत्या कामासाठी अर्ज करत आहात?",
      fieldRoles: [
        { value: "Cleaning Executive", label: "क्लीनिंग एक्झिक्युटिव्ह (सफाई कामगार)" },
        { value: "Housekeeping Staff", label: "हाऊसकीपिंग स्टाफ" },
        { value: "Deep Cleaning Specialist", label: "डीप क्लीनिंग तज्ञ" },
        { value: "Sofa & Carpet Cleaning Technician", label: "सोफा आणि कारपेट सफाई टेक्निशियन" },
        { value: "Team Supervisor", label: "टीम सुपरवायझर" },
      ],
      officeRoles: [
        { value: "Sales Executive", label: "सेल्स एक्झिक्युटिव्ह" },
        { value: "Business Development Executive", label: "बिझनेस डेव्हलपमेंट एक्झिक्युटिव्ह" },
        { value: "Customer Support Executive", label: "कस्टमर सपोर्ट एक्झिक्युटिव्ह" },
        { value: "Operations Manager", label: "ऑपरेशन्स मॅनेजर" },
        { value: "City Coordinator", label: "सिटी कोऑर्डिनेटर" },
      ],
      availability: "तुम्ही किती वेळ काम करू शकता?",
      availabilityOptions: [
        { value: "Full-time", label: "फुल-टाईम (पूर्ण वेळ)" },
        { value: "Part-time", label: "पार्ट-टाईम (अर्धा वेळ)" },
        { value: "Flexible", label: "सोयीनुसार (फ्लेक्सिबल)" },
        { value: "Contract / project basis", label: "कॉन्ट्रॅक्ट / कामानुसार" },
      ],
      experience: "आधीच्या कामाचा अनुभव",
      experienceHint: "आधी कुठे काम केले, किती वर्षे, किंवा 'नवीन आहे / फ्रेशर' लिहा.",
      experiencePlaceholder: "तुमच्या कामाच्या अनुभवाबद्दल थोडक्यात लिहा",
      languages: "तुम्हाला कोणत्या भाषा येतात?",
      languagesHint: "भाषांमध्ये कॉमा (,) द्या.",
      languagesPlaceholder: "मराठी, हिंदी, इंग्रजी",
      expectedSalary: "महिन्याचा अपेक्षित पगार (₹)",
      expectedSalaryPlaceholder: "उदा. 18000",
      aadhaarLabel: "आधार कार्ड (गरजेचे नाही)",
      aadhaarHint:
        "मास्क्ड आधार अधिक योग्य राहतो. आत्ता द्यायचे नसेल तर हा भाग रिकामा सोडू शकता.",
      panLabel: "पॅन कार्ड (गरजेचे नाही)",
      panHint: "फक्त तुमच्याकडे असल्यास आणि कामासाठी गरजेचे असल्यासच अपलोड करा.",
      photoLabel: "तुमचा फोटो (गरजेचे नाही)",
      photoHint: "अलीकडच्या स्वच्छ फोटोमुळे आमच्या टीमला तुमची ओळख पटण्यास मदत होते.",
      noFileSelected: "कोणतीही फाईल निवडली नाही · PDF, JPG किंवा PNG · प्रत्येकी जास्तीत जास्त 2 MB · एकूण 4 MB",
      identityConsent:
        "मी माझ्या मर्जीने भरतीदरम्यान ओळख तपासण्यासाठी निवडलेली कागदपत्रे देत आहे. मला याचे कारण समजले आहे.",
      privacyConsentBefore: "मी ",
      privacyConsentLink: "भरती गोपनीयता सूचना",
      privacyConsentAfter:
        " वाचली आहे आणि XeroDirt ने या कामासाठी माझी माहिती पाहून माझ्याशी संपर्क साधण्यास माझी संमती आहे. *",
      backButton: "← मागे जा",
      submitButton: "अर्ज पाठवा",
      submittingButton: "पाठवत आहोत…",
      footnote:
        "तुमची माहिती सुरक्षित ठेवली जाते आणि ती फक्त अधिकृत भरती टीमलाच दिसते. अर्ज भरल्याने नोकरी पक्की होत नाही.",
      errors: {
        step1Required:
          "कृपया नाव, मोबाईल नंबर आणि पत्त्याची सर्व आवश्यक माहिती भरा. योग्य 10 अंकी मोबाईल नंबर आणि 6 अंकी पिन कोड लिहा.",
        privacyRequired: "कृपया भरती गोपनीयता सूचना वाचून बॉक्सवर टिक (✓) करा.",
        identityRequired:
          "तुम्ही ओळखपत्र अपलोड केले आहे, कृपया त्यासाठी खालील संमती बॉक्सवर टिक (✓) करा.",
        submitFailed: "अर्ज पाठवताना अडचण आली. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.",
        serverErrors: {
          "Applications are temporarily unavailable. Please try again later.":
            "सध्या अर्ज सेवा तात्पुरती बंद आहे. कृपया थोड्या वेळाने पुन्हा प्रयत्न करा.",
          "Enter your full name.": "कृपया तुमचे पूर्ण नाव लिहा.",
          "Enter a valid date of birth.": "कृपया योग्य जन्मतारीख निवडा.",
          "Enter a valid emergency contact number.":
            "कृपया घरातील योग्य 10 अंकी मोबाईल नंबर लिहा.",
          "Enter a valid 10-digit Indian mobile number.":
            "कृपया योग्य 10 अंकी भारतीय मोबाईल नंबर लिहा.",
          "Enter a valid email address.": "कृपया योग्य ईमेल पत्ता लिहा.",
          "Complete your address, city, state and 6-digit PIN code.":
            "कृपया तुमचा पत्ता, शहर, राज्य आणि 6 अंकी पिन कोड योग्यरित्या भरा.",
          "Choose a valid applicant category.": "कृपया योग्य टीम (फील्ड किंवा ऑफिस) निवडा.",
          "Choose the position you are applying for.":
            "कृपया तुम्ही ज्या कामासाठी अर्ज करत आहात ते निवडा.",
          "Please accept the privacy notice to submit your application.":
            "अर्ज पाठवण्यासाठी कृपया गोपनीयता सूचना मान्य करा.",
          "The combined size of all uploads must be 4 MB or less.":
            "सर्व अपलोड केलेल्या फाईल्सचा एकूण आकार 4 MB किंवा त्यापेक्षा कमी असावा.",
        },
      },
    },
    success: {
      kicker: "अर्ज मिळाला",
      titleLine1: "अर्ज केल्याबद्दल",
      titleLine2: "धन्यवाद!",
      body:
        "तुमचा अर्ज XeroDirt भरती टीमकडे पोहोचला आहे. तुमची माहिती उपलब्ध पदाशी जुळल्यास आमची टीम लवकरच तुम्हाला फोन करेल.",
      referenceLabel: "तुमचा अर्ज नंबर",
      backButton: "XeroDirt पार्टनर पेजवर जा",
    },
    privacy: {
      kicker: "XERODIRT · भरती माहिती",
      title: "भरती गोपनीयता सूचना",
      versionNote:
        "आवृत्ती 2026-12-18-v1. ही सूचना XeroDirt पार्टनर आणि नोकरीच्या अर्जामध्ये दिलेल्या माहितीसाठी लागू आहे.",
      sections: [
        {
          heading: "1. आम्ही कोणती माहिती घेतो",
          body: "आम्ही तुमचे नाव, मोबाईल नंबर, पत्ता, कामाची निवड, अनुभव, वेळ आणि भाषा ही माहिती घेतो. तुम्ही तुमच्या मर्जीने फोटो, आधार कार्ड किंवा पॅन कार्ड देऊ शकता. तुम्हाला नको असल्यास आत्ता ओळखपत्र अपलोड करू नका.",
        },
        {
          heading: "2. आम्ही ती का वापरतो",
          body: "तुमची माहिती तुमचा अर्ज पाहणे, तुमच्याशी संपर्क साधणे, योग्य काम निवडणे, मुलाखत ठरवणे आणि आवश्यक असल्यास जॉइनिंग प्रक्रिया पूर्ण करणे यासाठी वापरली जाते.",
        },
        {
          heading: "3. आधार आणि पॅन कार्ड",
          body: "अर्ज भरताना आधार आणि पॅन कार्ड देणे गरजेचे नाही. आम्ही फॉर्ममध्ये आधार नंबर लिहायला सांगत नाही. ओळख तपासणीवेळी मास्क्ड आधार वापरणे चांगले राहील.",
        },
        {
          heading: "4. सुरक्षा आणि गोपनीयता",
          body: "तुमचा अर्ज आणि कागदपत्रे सुरक्षित प्रणालीत ठेवली जातात. ती फक्त अधिकृत भरती टीमलाच दिसतात. आम्ही ती सार्वजनिक करत नाही.",
        },
        {
          heading: "5. माहिती शेअर करणे आणि कालावधी",
          body: "आम्ही तुमची माहिती कोणालाही विकत नाही. वेबसाइट आणि भरती कामासाठी लागणाऱ्या सुरक्षित सेवांव्यतिरिक्त ती इतर कोणाशी शेअर केली जात नाही. गरज संपल्यावर ती सुरक्षितपणे काढून टाकली जाते.",
        },
        {
          heading: "6. तुमचे अधिकार",
          body: "तुम्ही XeroDirt शी संपर्क साधून तुमच्या माहितीबद्दल विचारू शकता, दुरुस्ती करू शकता किंवा काढून टाकण्याची विनंती करू शकता.",
        },
      ],
      contactHeading: "7. संपर्क",
      contactBefore: "कोणत्याही प्रश्नासाठी XeroDirt शी या पेजवर संपर्क साधा: ",
      contactAfter:
        ". आमच्या टीमने सुरक्षित मार्ग सांगेपर्यंत कृपया ईमेलद्वारे ओळखपत्रांच्या प्रती पाठवू नका.",
      draftNote:
        "ही सूचना सोप्या मराठीत दिली आहे. कायदेशीर तपासणीसाठी तिचा मूळ मसुदा इंग्रजी आवृत्तीत उपलब्ध आहे.",
    },
  },
};
