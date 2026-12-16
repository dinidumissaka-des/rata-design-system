/**
 * Every string on this site, in all three of Sri Lanka's languages.
 *
 * TRANSLATION QUALITY IS NOT VERIFIED. The Sinhala and Tamil here is good
 * enough to exercise the typography, the line-breaking and the layout, which
 * is what this prototype is for. It has NOT been reviewed by a native reader,
 * and nothing built from it should go in front of the public until it has.
 * Where a term is a legal one — a certificate's official name, a form number —
 * assume it is wrong until a department confirms it.
 *
 * The shape is deliberately one object per language rather than one object of
 * three-valued entries, so a missing string is a type error rather than a
 * silent fallback to English. On a trilingual government site, silently
 * serving English is the failure mode that actually happens.
 */

export type Lang = "en" | "si" | "ta";

export const LANGS: ReadonlyArray<{ code: Lang; label: string; htmlLang: string }> = [
  // Each label is written in its own language, never translated — a reader
  // looking for Tamil is looking for "தமிழ்", not for "Tamil".
  { code: "en", label: "English", htmlLang: "en-LK" },
  { code: "si", label: "සිංහල", htmlLang: "si-LK" },
  { code: "ta", label: "தமிழ்", htmlLang: "ta-LK" },
];

export interface ServiceCard {
  title: string;
  description: string;
  time: string;
  fee: string;
}

export interface NoticeItem {
  date: string;
  title: string;
  body: string;
  kind: "info" | "warning" | "success";
}

export interface Content {
  dept: string;
  deptShort: string;
  tagline: string;
  prototypeBanner: string;
  nav: { home: string; services: string; news: string; contact: string };
  skipToContent: string;
  languageLabel: string;
  home: {
    heading: string;
    intro: string;
    primaryAction: string;
    secondaryAction: string;
    servicesHeading: string;
    servicesIntro: string;
    noticesHeading: string;
    allNotices: string;
    helpHeading: string;
    helpBody: string;
    helpPhone: string;
    helpHours: string;
  };
  services: ServiceCard[];
  notices: NoticeItem[];
  guide: {
    breadcrumbHome: string;
    breadcrumbServices: string;
    title: string;
    summary: string;
    beforeHeading: string;
    before: string[];
    stepsHeading: string;
    steps: Array<{ title: string; body: string }>;
    feeHeading: string;
    feeColumns: { item: string; fee: string };
    feeRows: Array<{ item: string; fee: string }>;
    feeCaption: string;
    warning: string;
  };
  footer: { about: string; accessibility: string; privacy: string; contact: string; note: string };
}

const en: Content = {
  dept: "Department of Civic Records",
  deptShort: "Civic Records",
  tagline: "Births, marriages and certified copies",
  prototypeBanner:
    "Prototype. This is a demonstration of a design system, not a real government service. Nothing submitted here is received by anyone.",
  nav: { home: "Home", services: "Services", news: "Notices", contact: "Contact" },
  skipToContent: "Skip to content",
  languageLabel: "Language",
  home: {
    heading: "Register a life event, or get a copy of one",
    intro:
      "Most requests can be completed online in about ten minutes. If you would rather come in person, every divisional office accepts walk-ins on weekday mornings without an appointment.",
    primaryAction: "Start a request",
    secondaryAction: "Check a reference number",
    servicesHeading: "Common services",
    servicesIntro: "The four requests that make up most of our work.",
    noticesHeading: "Notices",
    allNotices: "All notices",
    helpHeading: "If you need help",
    helpBody:
      "Our office can read a form back to you over the phone, in Sinhala, Tamil or English. There is no charge for this.",
    helpPhone: "011 000 0000",
    helpHours: "Weekdays, 8.30am to 4.15pm",
  },
  services: [
    {
      title: "Birth certificate",
      description: "A certified copy of a birth entry, for a person born anywhere in Sri Lanka.",
      time: "About 10 minutes",
      fee: "Rs. 100",
    },
    {
      title: "Marriage certificate",
      description: "A certified copy of a marriage entry, including marriages registered abroad.",
      time: "About 10 minutes",
      fee: "Rs. 100",
    },
    {
      title: "Correct a record",
      description: "Ask for a spelling, date or name to be corrected on an existing entry.",
      time: "About 25 minutes",
      fee: "Rs. 250",
    },
    {
      title: "Certified copies in bulk",
      description: "Five or more copies of the same entry, for an estate or a court matter.",
      time: "About 15 minutes",
      fee: "Rs. 75 each",
    },
  ],
  notices: [
    {
      date: "12 December 2026",
      title: "Colombo divisional office closed 24–26 December",
      body: "Online requests are unaffected. Urgent counter service moves to the Dehiwala office.",
      kind: "warning",
    },
    {
      date: "2 December 2026",
      title: "Certified copies now accepted by every state bank",
      body: "You no longer need a separately attested copy when opening an account.",
      kind: "success",
    },
    {
      date: "18 November 2026",
      title: "Fee schedule unchanged for 2027",
      body: "Fees for all certificate services stay as they are through the next financial year.",
      kind: "info",
    },
  ],
  guide: {
    breadcrumbHome: "Home",
    breadcrumbServices: "Services",
    title: "Apply for a birth certificate",
    summary:
      "Use this service to get a certified copy of a birth entry. You can apply for yourself, for your child, or for a parent or grandparent.",
    beforeHeading: "Before you start",
    before: [
      "The full name on the birth entry, as it was registered.",
      "The date of birth, and the district it was registered in.",
      "Your National Identity Card number.",
      "A payment card, or a reference from a post office payment.",
    ],
    stepsHeading: "How it works",
    steps: [
      {
        title: "Tell us whose record it is",
        body: "Your relationship to the person decides what proof is needed. Applying for yourself needs the least.",
      },
      {
        title: "Find the entry",
        body: "We search by name, date and district. If more than one entry matches, you choose from a list before paying.",
      },
      {
        title: "Pay",
        body: "The fee is shown before payment and does not change afterwards. You can stop here and come back.",
      },
      {
        title: "Collect or receive by post",
        body: "Counter collection is same-day. Posted copies arrive within five working days.",
      },
    ],
    feeHeading: "What it costs",
    feeColumns: { item: "Item", fee: "Fee" },
    feeRows: [
      { item: "First certified copy", fee: "Rs. 100" },
      { item: "Each additional copy, same request", fee: "Rs. 75" },
      { item: "Postage within Sri Lanka", fee: "Rs. 60" },
      { item: "Urgent, same-day counter service", fee: "Rs. 300" },
    ],
    feeCaption: "Fees as at December 2026. No separate processing charge is added.",
    warning:
      "If the name on the entry differs from the name you use now, apply to correct the record first. A certificate cannot be issued in a name the entry does not carry.",
  },
  footer: {
    about: "About this department",
    accessibility: "Accessibility",
    privacy: "Privacy",
    contact: "Contact",
    note: "A prototype built to demonstrate the Ratā design system. Not a government website.",
  },
};

const si: Content = {
  dept: "සිවිල් ලේඛන දෙපාර්තමේන්තුව",
  deptShort: "සිවිල් ලේඛන",
  tagline: "උප්පැන්න, විවාහ සහ සහතික පිටපත්",
  prototypeBanner:
    "මූලාකෘතියකි. මෙය සැලසුම් පද්ධතියක් පෙන්වීමක් මිස සැබෑ රාජ්‍ය සේවාවක් නොවේ. මෙහි ඉදිරිපත් කරන කිසිවක් කිසිවෙකුට නොලැබේ.",
  nav: { home: "මුල් පිටුව", services: "සේවාවන්", news: "නිවේදන", contact: "සම්බන්ධ වන්න" },
  skipToContent: "අන්තර්ගතයට යන්න",
  languageLabel: "භාෂාව",
  home: {
    heading: "ජීවන සිදුවීමක් ලියාපදිංචි කරන්න, නැතහොත් එහි පිටපතක් ලබා ගන්න",
    intro:
      "බොහෝ ඉල්ලීම් මිනිත්තු දහයක් පමණ තුළ මාර්ගගතව සම්පූර්ණ කළ හැකිය. පැමිණීමට කැමති නම්, සෑම ප්‍රාදේශීය කාර්යාලයක්ම සතියේ දිනවල පෙරවරුවේ පූර්ව වේලාවක් නොමැතිව පිළිගනී.",
    primaryAction: "ඉල්ලීමක් ආරම්භ කරන්න",
    secondaryAction: "යොමු අංකයක් පරීක්ෂා කරන්න",
    servicesHeading: "පොදු සේවාවන්",
    servicesIntro: "අපගේ කාර්යයෙන් වැඩි කොටසක් වන ඉල්ලීම් හතර.",
    noticesHeading: "නිවේදන",
    allNotices: "සියලු නිවේදන",
    helpHeading: "ඔබට සහාය අවශ්‍ය නම්",
    helpBody:
      "අපගේ කාර්යාලයට දුරකථනයෙන් සිංහල, දෙමළ හෝ ඉංග්‍රීසි භාෂාවෙන් ඔබට පෝරමය කියවා දිය හැකිය. මේ සඳහා ගාස්තුවක් නොමැත.",
    helpPhone: "011 000 0000",
    helpHours: "සතියේ දිනවල, පෙ.ව. 8.30 සිට ප.ව. 4.15 දක්වා",
  },
  services: [
    {
      title: "උප්පැන්න සහතිකය",
      description: "ශ්‍රී ලංකාවේ ඕනෑම තැනක උපන් පුද්ගලයෙකුගේ උප්පැන්න ලියාපදිංචියේ සහතික පිටපතක්.",
      time: "මිනිත්තු 10ක් පමණ",
      fee: "රු. 100",
    },
    {
      title: "විවාහ සහතිකය",
      description: "විදේශයන්හි ලියාපදිංචි කළ විවාහ ද ඇතුළුව, විවාහ ලියාපදිංචියේ සහතික පිටපතක්.",
      time: "මිනිත්තු 10ක් පමණ",
      fee: "රු. 100",
    },
    {
      title: "ලේඛනයක් නිවැරදි කිරීම",
      description: "පවතින ලියාපදිංචියක අක්ෂර වින්‍යාසයක්, දිනයක් හෝ නමක් නිවැරදි කරන ලෙස ඉල්ලන්න.",
      time: "මිනිත්තු 25ක් පමණ",
      fee: "රු. 250",
    },
    {
      title: "තොග වශයෙන් සහතික පිටපත්",
      description: "දේපළ හෝ අධිකරණ කටයුත්තක් සඳහා එකම ලියාපදිංචියේ පිටපත් පහක් හෝ වැඩි ගණනක්.",
      time: "මිනිත්තු 15ක් පමණ",
      fee: "බැගින් රු. 75",
    },
  ],
  notices: [
    {
      date: "2026 දෙසැම්බර් 12",
      title: "කොළඹ ප්‍රාදේශීය කාර්යාලය දෙසැම්බර් 24–26 වසා තැබේ",
      body: "මාර්ගගත ඉල්ලීම්වලට බලපෑමක් නොමැත. හදිසි සේවාව දෙහිවල කාර්යාලයට මාරු වේ.",
      kind: "warning",
    },
    {
      date: "2026 දෙසැම්බර් 2",
      title: "සහතික පිටපත් දැන් සියලුම රාජ්‍ය බැංකු විසින් පිළිගනු ලැබේ",
      body: "ගිණුමක් විවෘත කිරීමේදී වෙනම සහතික කළ පිටපතක් තවදුරටත් අවශ්‍ය නොවේ.",
      kind: "success",
    },
    {
      date: "2026 නොවැම්බර් 18",
      title: "2027 සඳහා ගාස්තු ලැයිස්තුව නොවෙනස්ව පවතී",
      body: "සියලුම සහතික සේවා සඳහා ගාස්තු ඊළඟ මූල්‍ය වර්ෂය පුරාම එලෙසම පවතී.",
      kind: "info",
    },
  ],
  guide: {
    breadcrumbHome: "මුල් පිටුව",
    breadcrumbServices: "සේවාවන්",
    title: "උප්පැන්න සහතිකයක් සඳහා අයදුම් කරන්න",
    summary:
      "උප්පැන්න ලියාපදිංචියක සහතික පිටපතක් ලබා ගැනීමට මෙම සේවාව භාවිත කරන්න. ඔබ වෙනුවෙන්, ඔබේ දරුවා වෙනුවෙන්, හෝ දෙමාපියෙකු හෝ ආත්තම්මා කෙනෙකු වෙනුවෙන් අයදුම් කළ හැකිය.",
    beforeHeading: "ආරම්භ කිරීමට පෙර",
    before: [
      "ලියාපදිංචි කළ පරිදි උප්පැන්න ලියාපදිංචියේ ඇති සම්පූර්ණ නම.",
      "උපන් දිනය සහ ලියාපදිංචි කළ දිස්ත්‍රික්කය.",
      "ඔබේ ජාතික හැඳුනුම්පත් අංකය.",
      "ගෙවීම් කාඩ්පතක්, හෝ තැපැල් කාර්යාල ගෙවීමක යොමුවක්.",
    ],
    stepsHeading: "එය ක්‍රියා කරන ආකාරය",
    steps: [
      {
        title: "එය කාගේ ලේඛනයක්දැයි අපට කියන්න",
        body: "එම පුද්ගලයා සමඟ ඔබේ සම්බන්ධය අවශ්‍ය සාක්ෂි තීරණය කරයි. ඔබ වෙනුවෙන්ම අයදුම් කිරීමට අවම ප්‍රමාණය අවශ්‍ය වේ.",
      },
      {
        title: "ලියාපදිංචිය සොයා ගන්න",
        body: "අපි නම, දිනය සහ දිස්ත්‍රික්කය අනුව සොයමු. ලියාපදිංචි එකකට වඩා ගැළපේ නම්, ගෙවීමට පෙර ඔබ ලැයිස්තුවකින් තෝරා ගනී.",
      },
      {
        title: "ගෙවන්න",
        body: "ගාස්තුව ගෙවීමට පෙර පෙන්වන අතර පසුව වෙනස් නොවේ. ඔබට මෙතැනින් නතර වී නැවත පැමිණිය හැකිය.",
      },
      {
        title: "ලබා ගන්න හෝ තැපෑලෙන් ලබා ගන්න",
        body: "කවුන්ටරයෙන් ලබා ගැනීම එදිනම සිදු වේ. තැපැල් කළ පිටපත් වැඩ කරන දින පහක් තුළ ලැබේ.",
      },
    ],
    feeHeading: "එයට වැය වන මුදල",
    feeColumns: { item: "අයිතමය", fee: "ගාස්තුව" },
    feeRows: [
      { item: "පළමු සහතික පිටපත", fee: "රු. 100" },
      { item: "එකම ඉල්ලීමේ අමතර එක් පිටපතක්", fee: "රු. 75" },
      { item: "ශ්‍රී ලංකාව තුළ තැපැල් ගාස්තු", fee: "රු. 60" },
      { item: "හදිසි, එදිනම කවුන්ටර සේවාව", fee: "රු. 300" },
    ],
    feeCaption: "2026 දෙසැම්බර් වන විට ගාස්තු. වෙනම සැකසුම් ගාස්තුවක් එකතු නොවේ.",
    warning:
      "ලියාපදිංචියේ ඇති නම ඔබ දැන් භාවිත කරන නමට වඩා වෙනස් නම්, පළමුව ලේඛනය නිවැරදි කිරීමට අයදුම් කරන්න. ලියාපදිංචිය දරන නමක් නොවන නමකින් සහතිකයක් නිකුත් කළ නොහැක.",
  },
  footer: {
    about: "මෙම දෙපාර්තමේන්තුව ගැන",
    accessibility: "ප්‍රවේශ්‍යතාව",
    privacy: "පෞද්ගලිකත්වය",
    contact: "සම්බන්ධ වන්න",
    note: "Ratā සැලසුම් පද්ධතිය පෙන්වීම සඳහා ගොඩනඟන ලද මූලාකෘතියකි. රාජ්‍ය වෙබ් අඩවියක් නොවේ.",
  },
};

const ta: Content = {
  dept: "சிவில் பதிவுகள் திணைக்களம்",
  deptShort: "சிவில் பதிவுகள்",
  tagline: "பிறப்பு, திருமணம் மற்றும் சான்றளிக்கப்பட்ட நகல்கள்",
  prototypeBanner:
    "இது ஒரு மாதிரி. வடிவமைப்பு அமைப்பை விளக்கும் ஒரு செயல்விளக்கமே தவிர உண்மையான அரசாங்க சேவை அல்ல. இங்கு சமர்ப்பிக்கப்படுவது யாருக்கும் சென்றடையாது.",
  nav: { home: "முகப்பு", services: "சேவைகள்", news: "அறிவிப்புகள்", contact: "தொடர்பு" },
  skipToContent: "உள்ளடக்கத்திற்குச் செல்க",
  languageLabel: "மொழி",
  home: {
    heading: "ஒரு வாழ்க்கை நிகழ்வைப் பதிவு செய்யுங்கள், அல்லது அதன் நகலைப் பெறுங்கள்",
    intro:
      "பெரும்பாலான கோரிக்கைகளை சுமார் பத்து நிமிடங்களில் இணையத்தில் முடிக்கலாம். நேரில் வர விரும்பினால், ஒவ்வொரு பிரதேச அலுவலகமும் வார நாட்களில் காலை வேளையில் முன்பதிவின்றி ஏற்றுக்கொள்கிறது.",
    primaryAction: "ஒரு கோரிக்கையைத் தொடங்குங்கள்",
    secondaryAction: "குறிப்பு எண்ணைச் சரிபார்க்கவும்",
    servicesHeading: "பொதுவான சேவைகள்",
    servicesIntro: "எங்கள் பணியின் பெரும்பகுதியை உருவாக்கும் நான்கு கோரிக்கைகள்.",
    noticesHeading: "அறிவிப்புகள்",
    allNotices: "அனைத்து அறிவிப்புகளும்",
    helpHeading: "உங்களுக்கு உதவி தேவைப்பட்டால்",
    helpBody:
      "எங்கள் அலுவலகம் தொலைபேசி மூலம் சிங்களம், தமிழ் அல்லது ஆங்கிலத்தில் படிவத்தை உங்களுக்குப் படித்துக் காட்ட முடியும். இதற்குக் கட்டணம் இல்லை.",
    helpPhone: "011 000 0000",
    helpHours: "வார நாட்கள், காலை 8.30 முதல் மாலை 4.15 வரை",
  },
  services: [
    {
      title: "பிறப்புச் சான்றிதழ்",
      description: "இலங்கையில் எங்கு பிறந்தவருக்கும், பிறப்புப் பதிவின் சான்றளிக்கப்பட்ட நகல்.",
      time: "சுமார் 10 நிமிடங்கள்",
      fee: "ரூ. 100",
    },
    {
      title: "திருமணச் சான்றிதழ்",
      description: "வெளிநாட்டில் பதிவு செய்யப்பட்ட திருமணங்கள் உட்பட, திருமணப் பதிவின் சான்றளிக்கப்பட்ட நகல்.",
      time: "சுமார் 10 நிமிடங்கள்",
      fee: "ரூ. 100",
    },
    {
      title: "ஒரு பதிவைத் திருத்துதல்",
      description: "ஏற்கனவே உள்ள பதிவில் எழுத்துப்பிழை, திகதி அல்லது பெயரைத் திருத்தக் கோருங்கள்.",
      time: "சுமார் 25 நிமிடங்கள்",
      fee: "ரூ. 250",
    },
    {
      title: "மொத்தமாக சான்றளிக்கப்பட்ட நகல்கள்",
      description: "சொத்து அல்லது நீதிமன்ற விவகாரத்திற்கு ஒரே பதிவின் ஐந்து அல்லது அதற்கு மேற்பட்ட நகல்கள்.",
      time: "சுமார் 15 நிமிடங்கள்",
      fee: "தலா ரூ. 75",
    },
  ],
  notices: [
    {
      date: "2026 டிசம்பர் 12",
      title: "கொழும்பு பிரதேச அலுவலகம் டிசம்பர் 24–26 மூடப்படும்",
      body: "இணையக் கோரிக்கைகள் பாதிக்கப்படாது. அவசர சேவை தெஹிவளை அலுவலகத்திற்கு மாறுகிறது.",
      kind: "warning",
    },
    {
      date: "2026 டிசம்பர் 2",
      title: "சான்றளிக்கப்பட்ட நகல்கள் இனி அனைத்து அரச வங்கிகளாலும் ஏற்கப்படும்",
      body: "கணக்கைத் தொடங்கும்போது தனியே உறுதிப்படுத்தப்பட்ட நகல் இனி தேவையில்லை.",
      kind: "success",
    },
    {
      date: "2026 நவம்பர் 18",
      title: "2027 க்கான கட்டண அட்டவணை மாறாமல் உள்ளது",
      body: "அனைத்து சான்றிதழ் சேவைகளுக்கான கட்டணங்கள் அடுத்த நிதியாண்டு முழுவதும் அப்படியே இருக்கும்.",
      kind: "info",
    },
  ],
  guide: {
    breadcrumbHome: "முகப்பு",
    breadcrumbServices: "சேவைகள்",
    title: "பிறப்புச் சான்றிதழுக்கு விண்ணப்பிக்கவும்",
    summary:
      "பிறப்புப் பதிவின் சான்றளிக்கப்பட்ட நகலைப் பெற இந்தச் சேவையைப் பயன்படுத்துங்கள். உங்களுக்காகவோ, உங்கள் குழந்தைக்காகவோ, அல்லது பெற்றோர் அல்லது பாட்டனுக்காகவோ விண்ணப்பிக்கலாம்.",
    beforeHeading: "தொடங்குவதற்கு முன்",
    before: [
      "பதிவு செய்யப்பட்டபடி பிறப்புப் பதிவில் உள்ள முழுப் பெயர்.",
      "பிறந்த திகதி, மற்றும் பதிவு செய்யப்பட்ட மாவட்டம்.",
      "உங்கள் தேசிய அடையாள அட்டை இலக்கம்.",
      "கட்டண அட்டை, அல்லது தபால் அலுவலகக் கட்டணத்தின் குறிப்பு.",
    ],
    stepsHeading: "இது எப்படி வேலை செய்கிறது",
    steps: [
      {
        title: "இது யாருடைய பதிவு என்பதைச் சொல்லுங்கள்",
        body: "அந்த நபருடனான உங்கள் உறவு தேவையான ஆதாரத்தைத் தீர்மானிக்கிறது. உங்களுக்காக விண்ணப்பிப்பதற்கு மிகக் குறைவானதே தேவை.",
      },
      {
        title: "பதிவைக் கண்டறியுங்கள்",
        body: "பெயர், திகதி மற்றும் மாவட்டத்தின் அடிப்படையில் தேடுகிறோம். ஒன்றுக்கு மேற்பட்ட பதிவுகள் பொருந்தினால், கட்டணம் செலுத்தும் முன் பட்டியலிலிருந்து தேர்ந்தெடுப்பீர்கள்.",
      },
      {
        title: "கட்டணம் செலுத்துங்கள்",
        body: "கட்டணம் செலுத்தும் முன் காட்டப்படும், பின்னர் மாறாது. இங்கே நிறுத்திவிட்டு பின்னர் திரும்பலாம்.",
      },
      {
        title: "பெற்றுக்கொள்ளுங்கள் அல்லது தபாலில் பெறுங்கள்",
        body: "நேரில் பெறுவது அதே நாளில். தபாலில் அனுப்பப்படும் நகல்கள் ஐந்து வேலை நாட்களுக்குள் வந்தடையும்.",
      },
    ],
    feeHeading: "இதற்கான செலவு",
    feeColumns: { item: "உருப்படி", fee: "கட்டணம்" },
    feeRows: [
      { item: "முதல் சான்றளிக்கப்பட்ட நகல்", fee: "ரூ. 100" },
      { item: "அதே கோரிக்கையில் கூடுதல் நகல் ஒன்றுக்கு", fee: "ரூ. 75" },
      { item: "இலங்கைக்குள் தபால் கட்டணம்", fee: "ரூ. 60" },
      { item: "அவசர, அதே நாள் சேவை", fee: "ரூ. 300" },
    ],
    feeCaption: "2026 டிசம்பர் நிலவரப்படி கட்டணங்கள். தனியான செயலாக்கக் கட்டணம் சேர்க்கப்படவில்லை.",
    warning:
      "பதிவில் உள்ள பெயர் நீங்கள் இப்போது பயன்படுத்தும் பெயரிலிருந்து வேறுபட்டால், முதலில் பதிவைத் திருத்த விண்ணப்பியுங்கள். பதிவில் இல்லாத ஒரு பெயரில் சான்றிதழ் வழங்க முடியாது.",
  },
  footer: {
    about: "இந்தத் திணைக்களம் பற்றி",
    accessibility: "அணுகல்தன்மை",
    privacy: "தனியுரிமை",
    contact: "தொடர்பு",
    note: "Ratā வடிவமைப்பு அமைப்பை விளக்க உருவாக்கப்பட்ட ஒரு மாதிரி. இது அரசாங்க இணையதளம் அல்ல.",
  },
};

export const CONTENT: Record<Lang, Content> = { en, si, ta };
