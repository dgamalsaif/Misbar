import { migrateLegacySiteIdentity } from "../../../../lib/site-brand-migration";
import { DEFAULT_EXPERIENCE_SETTINGS, sanitizeExperienceSettings, type ExperienceSettings } from "../../../../lib/site-experience";
export type { ExperienceSettings } from "../../../../lib/site-experience";
export type Audience = "participant" | "coordinator";
export type TitleLanguage = "arabic" | "english" | "both";
export type OpportunityDisplayMode = "grid" | "scroll";
export type RegistrationFieldId = "fullName" | "specialization" | "email" | "affiliation" | "whatsapp" | "city" | "orcid" | "country";
export type OpportunityFieldId = "titleAr" | "titleEn" | "specialtyAr" | "specialtyEn" | "status" | "totalSeats" | "seatsLeft" | "descriptionAr" | "descriptionEn" | "journalTarget" | "journalIssn" | "journalPubmed" | "journalScopus" | "journalWos" | "duration" | "supervisor" | "indexedIn" | "benefits";

export interface SpecialtyOption {
  id: string;
  nameAr: string;
  nameEn: string;
  groupUrl?: string;
}

export interface JournalOption {
  id: string;
  nameAr: string;
  nameEn: string;
  issn: string;
  pubmed: string;
  scopus: string;
  wos: string;
  specialty?: string;
}

export interface AcademicDegreeOption {
  id: string;
  nameAr: string;
  nameEn: string;
}

export interface AcademicDegreeSettings {
  enabled: boolean;
  required: boolean;
  labelAr: string;
  labelEn: string;
  options: AcademicDegreeOption[];
}

export interface ResearchExperienceSettings {
  enabled: boolean;
  required: boolean;
  labelAr: string;
  labelEn: string;
  yesLabelAr: string;
  yesLabelEn: string;
  noLabelAr: string;
  noLabelEn: string;
  detailsLabelAr: string;
  detailsLabelEn: string;
  detailsPlaceholderAr: string;
  detailsPlaceholderEn: string;
  detailsRequiredWhenYes: boolean;
}

export interface FeeAndTaskAgreementSettings {
  enabled: boolean;
  required: boolean;
  questionAr: string;
  questionEn: string;
  agreeLabelAr: string;
  agreeLabelEn: string;
  disagreeLabelAr: string;
  disagreeLabelEn: string;
  warningNoticeAr: string;
  warningNoticeEn: string;
  blockingMessageAr: string;
  blockingMessageEn: string;
}

export interface RegistrationFieldSetting {
  id: RegistrationFieldId;
  label: string;
  labelEn: string;
  placeholder: string;
  placeholderEn: string;
  type: "text" | "email" | "tel";
  requiredParticipant: boolean;
  requiredCoordinator: boolean;
  showParticipant: boolean;
  showCoordinator: boolean;
  color: string;
}

export type PublicPageId = "home" | "participant" | "knowledge" | "about" | "faq" | "specialRequests" | "researchDetail";
export interface PublicPageContent { titleAr: string; titleEn: string; descriptionAr: string; descriptionEn: string; contentAr: string; contentEn: string; }

export type ContactUsType = "whatsapp" | "phone" | "email" | "telegram" | "instagram" | "custom_url";
export type ForwardingType = "whatsapp" | "whatsapp_direct_url" | "email" | "telegram" | "messenger" | "instagram" | "custom_url" | "none";
export type OpportunityInquiryChannel = "whatsapp" | "email" | "telegram" | "phone" | "custom_url";

export interface BrandContactSettings {
  siteNameAr: string; siteNameEn: string; logoUrl: string;
  logoAnimationEnabled: boolean;
  socialShareImageUrl?: string;
  socialShareImageVersion?: string;
  appNameAr: string; appNameEn: string; appShortName: string; appIconUrl: string; appIconDisplaySize: number; appThemeColor: string;
  phone: string; whatsapp: string; participantWhatsapp: string; coordinatorWhatsapp: string; whatsappChannelUrl: string; email: string;
  telegramUsername: string; instagramUsername: string; xUsername: string; linkedinUsername: string;
  facebookUrl: string; tiktokUrl: string; youtubeUrl: string; snapchatUrl: string;
  publicSocialIcons: SocialIconId[]; participantSocialIcons: SocialIconId[]; coordinatorSocialIcons: SocialIconId[];
  publicIconPosition: FloatingIconPosition; participantIconPosition: FloatingIconPosition; coordinatorIconPosition: FloatingIconPosition;

  // Contact Us configuration
  contactUsType: ContactUsType;
  contactUsValue: string;
  contactUsLabelAr: string;
  contactUsLabelEn: string;

  // Opportunity Contact Channels (under registration / order button)
  opportunityContactEnabled?: boolean;
  opportunityContactChannels?: ("whatsapp" | "telegram" | "email" | "phone")[];
  opportunityContactType?: ContactUsType;
  opportunityContactValue?: string;
  opportunityContactLabelAr?: string;
  opportunityContactLabelEn?: string;
  opportunityContactEmail?: string;
  opportunityContactPhone?: string;
  opportunityContactTelegram?: string;
  opportunityContactWhatsapp?: string;

  // Opportunity Inquiry Button directly under Register Button
  opportunityInquiryEnabled?: boolean;
  opportunityInquiryChannel?: OpportunityInquiryChannel;
  opportunityInquiryChannels?: OpportunityInquiryChannel[];
  opportunityInquiryValue?: string;
  opportunityInquiryWhatsapp?: string;
  opportunityInquiryTelegram?: string;
  opportunityInquiryEmail?: string;
  opportunityInquiryPhone?: string;
  opportunityInquiryCustomUrl?: string;
  opportunityInquiryLabelAr?: string;
  opportunityInquiryLabelEn?: string;
  opportunityInquiryMessageAr?: string;
  opportunityInquiryMessageEn?: string;

  // Post-Registration Forwarding for Participants
  participantForwardType: ForwardingType;
  participantForwardTarget: string;
  participantAutoRedirect: boolean;
  participantCustomMessage: string;

  // Post-Registration Forwarding for Coordinators
  coordinatorForwardType: ForwardingType;
  coordinatorForwardTarget: string;
  coordinatorAutoRedirect: boolean;
  coordinatorCustomMessage: string;
}
export type SocialIconId = "whatsapp" | "telegram" | "instagram" | "x" | "linkedin" | "facebook" | "tiktok" | "youtube" | "snapchat" | "email" | "phone";
export type FloatingIconPosition = "bottom-left" | "bottom-right" | "middle-left" | "middle-right";
export type PwaIconSize = 32 | 180 | 192 | 512;

export function getPwaIconUrl(
  size: PwaIconSize,
  brand: Pick<BrandContactSettings, "appIconUrl" | "appIconDisplaySize" | "appThemeColor">,
): string {
  const version = encodeURIComponent([brand.appIconUrl, brand.appIconDisplaySize, brand.appThemeColor].join("|"));
  return `/api/pwa-icon/${size}.png?v=${version}`;
}

export const SOCIAL_ICON_OPTIONS: { id: SocialIconId; label: string }[] = [
  { id: "whatsapp", label: "واتساب" }, { id: "telegram", label: "تيليجرام" },
  { id: "instagram", label: "إنستجرام" }, { id: "x", label: "X" },
  { id: "linkedin", label: "لينكد إن" }, { id: "facebook", label: "فيسبوك" },
  { id: "tiktok", label: "تيك توك" }, { id: "youtube", label: "يوتيوب" },
  { id: "snapchat", label: "سناب شات" }, { id: "email", label: "البريد" }, { id: "phone", label: "الهاتف" },
];

export interface SiteContentSettings {
  participantTitle: string;
  participantTitleEn: string;
  participantDescription: string;
  participantDescriptionEn: string;
  coordinatorFormTitle: string;
  coordinatorFormTitleEn: string;
  coordinatorFormDescription: string;
  coordinatorFormDescriptionEn: string;
  participantTitleLanguage: TitleLanguage;
  coordinatorTitleLanguage: TitleLanguage;
  primaryColor: string;
  accentColor: string;
  cardBackgroundColor: string;
  opportunityDisplayMode: OpportunityDisplayMode;
  showOpportunityDetails: boolean;
  opportunityFilterVisibility: OpportunityFilterVisibility;
  participantCardOrder: string[];
  coordinatorCardOrder: string[];
  visibleParticipantCardParts: string[];
  visibleCoordinatorCardParts: string[];
  requiredOpportunityFields: OpportunityFieldId[];
  specialtyOptions: SpecialtyOption[];
  journalOptions: JournalOption[];
  academicDegreeSettings: AcademicDegreeSettings;
  researchExperienceSettings: ResearchExperienceSettings;
  feeAndTaskAgreementSettings: FeeAndTaskAgreementSettings;
  registrationFields: RegistrationFieldSetting[];
  invoiceSettings: InvoiceSettings;
  watermarkSettings: WatermarkSettings;
  brand: BrandContactSettings;
  pages: Record<PublicPageId, PublicPageContent>;
  experience: ExperienceSettings;
}

export interface OpportunityFilterVisibility {
  searchBySpecialty: boolean;
  country: boolean;
  seats: boolean;
  deadline: boolean;
  price: boolean;
}

export interface InvoiceSettings {
  enabled: boolean;
  titleAr: string;
  titleEn: string;
  issuerNameAr: string;
  issuerNameEn: string;
  addressAr: string;
  addressEn: string;
  taxNumber: string;
  phone: string;
  email: string;
  numberPrefix: string;
  itemDescriptionAr: string;
  itemDescriptionEn: string;
  applicabilityNoteAr: string;
  applicabilityNoteEn: string;
  footerAr: string;
  footerEn: string;
  logoUrl: string;
  stampUrl: string;
}

export interface WatermarkSettings {
  enabled: boolean;
  textAr: string;
  textEn: string;
  color: string;
  opacity: number;
  fontSize: number;
  angle: number;
}

export const CARD_PARTS = [
  { id: "description", label: "الوصف" },
  { id: "specialty", label: "التخصص" },
  { id: "seats", label: "المقاعد" },
  { id: "duration", label: "المدة" },
  { id: "supervisor", label: "المشرف" },
  { id: "journal", label: "المجلة" },
  { id: "benefits", label: "المزايا" },
];

export const OPPORTUNITY_FIELDS: { id: OpportunityFieldId; label: string }[] = [
  { id: "titleAr", label: "العنوان بالعربية" },
  { id: "titleEn", label: "العنوان بالإنجليزية" },
  { id: "specialtyAr", label: "التخصص بالعربية" },
  { id: "specialtyEn", label: "التخصص بالإنجليزية" },
  { id: "status", label: "الحالة" },
  { id: "totalSeats", label: "المقاعد الإجمالية" },
  { id: "seatsLeft", label: "المقاعد المتبقية" },
  { id: "descriptionAr", label: "الوصف بالعربية" },
  { id: "descriptionEn", label: "الوصف بالإنجليزية" },
  { id: "journalTarget", label: "المجلة المستهدفة" },
  { id: "journalIssn", label: "ISSN المجلة" },
  { id: "journalPubmed", label: "تصنيف PubMed" },
  { id: "journalScopus", label: "تصنيف Scopus" },
  { id: "journalWos", label: "تصنيف WOS" },
  { id: "duration", label: "مدة الدراسة" },
  { id: "supervisor", label: "المشرف" },
  { id: "indexedIn", label: "قواعد البيانات" },
  { id: "benefits", label: "مزايا المشاركة" },
];

export const DEFAULT_SPECIALTY_OPTIONS: SpecialtyOption[] = [
  { id: "cardiology", nameAr: "أمراض القلب والأوعية الدموية", nameEn: "Cardiology", groupUrl: "" },
  { id: "surgery", nameAr: "الجراحة العامة وجراحة الأوعية", nameEn: "Surgery", groupUrl: "" },
  { id: "internal-medicine", nameAr: "الباطنة العامة", nameEn: "Internal Medicine", groupUrl: "" },
  { id: "pediatrics", nameAr: "طب الأطفال", nameEn: "Pediatrics", groupUrl: "" },
  { id: "neurology", nameAr: "المخ والأعصاب", nameEn: "Neurology", groupUrl: "" },
  { id: "oncology", nameAr: "علم الأورام", nameEn: "Oncology", groupUrl: "" },
  { id: "orthopedics", nameAr: "جراحة العظام", nameEn: "Orthopedics", groupUrl: "" },
  { id: "obgyn", nameAr: "النساء والولادة", nameEn: "Obstetrics & Gynecology", groupUrl: "" },
  { id: "radiology", nameAr: "الأشعة والتصوير الطبي", nameEn: "Radiology", groupUrl: "" },
  { id: "psychiatry", nameAr: "الطب النفسي", nameEn: "Psychiatry", groupUrl: "" },
];

export const DEFAULT_JOURNAL_OPTIONS: JournalOption[] = [
  { id: "lancet", nameAr: "ذا لانسيت", nameEn: "The Lancet", issn: "0140-6736", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "General Medicine / الطب العام" },
  { id: "nejm", nameAr: "نيو إنغلاند جورنال أوف ميديسين", nameEn: "New England Journal of Medicine (NEJM)", issn: "0028-4793", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "General Medicine / الطب العام" },
  { id: "jama", nameAr: "جاما - الجمعية الطبية الأمريكية", nameEn: "JAMA", issn: "0098-7484", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "General Medicine / الطب العام" },
  { id: "bmj", nameAr: "المجلة الطبية البريطانية", nameEn: "The BMJ", issn: "1756-1833", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "General Medicine / الطب العام" },
  { id: "eur-heart-j", nameAr: "المجلة الأوروبية للقلب", nameEn: "European Heart Journal", issn: "0195-668X", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "Cardiology / أمراض القلب" },
  { id: "annals-surgery", nameAr: "سجلات الجراحة", nameEn: "Annals of Surgery", issn: "0003-4932", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "Surgery / الجراحة العامة" },
  { id: "lancet-oncology", nameAr: "لانسيت للأورام", nameEn: "The Lancet Oncology", issn: "1470-2045", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "Oncology / علم الأورام" },
  { id: "pediatrics-j", nameAr: "طب الأطفال", nameEn: "Pediatrics", issn: "0031-4005", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "Pediatrics / طب الأطفال" },
  { id: "neurology-j", nameAr: "مجلة الأعصاب", nameEn: "Neurology", issn: "0028-3878", pubmed: "Indexed", scopus: "Q1", wos: "Q1", specialty: "Neurology / طب المخ والأعصاب" },
  { id: "cureus", nameAr: "كيوريوس للعلوم الطبية", nameEn: "Cureus Journal of Medical Science", issn: "2168-8184", pubmed: "Indexed", scopus: "Q2", wos: "ESCI", specialty: "General Medicine / الطب العام" },
  { id: "plos-one", nameAr: "بلوس وان", nameEn: "PLOS ONE", issn: "1932-6203", pubmed: "Indexed", scopus: "Q1", wos: "Q2", specialty: "Multidisciplinary / متعدد التخصصات" },
  { id: "frontiers-med", nameAr: "فرونتيرز في الطب", nameEn: "Frontiers in Medicine", issn: "2296-858X", pubmed: "Indexed", scopus: "Q2", wos: "Q2", specialty: "General Medicine / الطب العام" },
];

export const DEFAULT_ACADEMIC_DEGREE_OPTIONS: AcademicDegreeOption[] = [
  { id: "intern", nameAr: "طبيب امتياز (Intern)", nameEn: "Intern / House Officer" },
  { id: "resident", nameAr: "طبيب مقيم / رزدنت (Resident)", nameEn: "Resident" },
  { id: "consultant", nameAr: "طبيب استشاري (Consultant)", nameEn: "Consultant" },
  { id: "specialist", nameAr: "طبيب أخصائي (Specialist)", nameEn: "Specialist" },
  { id: "student", nameAr: "طالب طب / علوم صحية", nameEn: "Medical / Health Sciences Student" },
  { id: "other", nameAr: "باحث / درجة أكاديمية أخرى", nameEn: "Researcher / Other" },
];

export const DEFAULT_ACADEMIC_DEGREE_SETTINGS: AcademicDegreeSettings = {
  enabled: true,
  required: true,
  labelAr: "الدرجة الأكاديمية / الوظيفية",
  labelEn: "Academic Degree / Status",
  options: [...DEFAULT_ACADEMIC_DEGREE_OPTIONS],
};

export const DEFAULT_RESEARCH_EXPERIENCE_SETTINGS: ResearchExperienceSettings = {
  enabled: true,
  required: true,
  labelAr: "هل لديك خبرات بحثية سابقة؟",
  labelEn: "Do you have prior research experience?",
  yesLabelAr: "نعم",
  yesLabelEn: "Yes",
  noLabelAr: "لا",
  noLabelEn: "No",
  detailsLabelAr: "يرجى ذكر وتوضيح تفاصيل خبراتك البحثية السابقة",
  detailsLabelEn: "Please detail your previous research experience",
  detailsPlaceholderAr: "مثال: أبحاث منشورة، مشاريع بحثية، مهارات إحصائية (SPSS/R)، كتابة أوراق علمية...",
  detailsPlaceholderEn: "e.g., published papers, research projects, data analysis (SPSS/R), protocol writing...",
  detailsRequiredWhenYes: true,
};

export const DEFAULT_FEE_AND_TASK_AGREEMENT_SETTINGS: FeeAndTaskAgreementSettings = {
  enabled: true,
  required: true,
  questionAr: "هل أنت موافق على دفع رسوم التحليل والنشر والقيام بالمهام الموكلة إليك في البحث وفي النطاق الزمني المحدد، من أجل التحليل ضمن الفريق البحثي؟",
  questionEn: "Do you agree to pay the analysis and publication fees and carry out the tasks assigned to you in the research within the specified timeline, for analysis within the research team?",
  agreeLabelAr: "أوافق",
  agreeLabelEn: "I Agree",
  disagreeLabelAr: "لا أوافق",
  disagreeLabelEn: "I Do Not Agree",
  warningNoticeAr: "تنبيه: الموافقة على دفع رسوم التحليل والنشر والالتزام بالمهام في النطاق الزمني شرط إلزامي للانضمام للفريق البحثي وإتمام عملية التسجيل.",
  warningNoticeEn: "Notice: Agreeing to pay analysis and publication fees and commit to tasks within the timeline is mandatory to join the research team and complete registration.",
  blockingMessageAr: "لا يمكن إتمام عملية التسجيل دون الموافقة على دفع رسوم التحليل والنشر والقيام بالمهام في النطاق الزمني المحدد.",
  blockingMessageEn: "Registration cannot be completed without agreeing to pay the fees and perform the assigned tasks within the specified timeline.",
};

export const DEFAULT_SITE_CONTENT_SETTINGS: SiteContentSettings = {
  participantTitle: "بوابة المشارك",
  participantTitleEn: "Participant Portal",
  participantDescription: "اكتشف الفرص البحثية المتاحة وسجل في البرنامج المناسب لتخصصك وأهدافك المهنية",
  participantDescriptionEn: "Explore available research opportunities and register for the program that fits your specialty and professional goals.",
  coordinatorFormTitle: "تسجيل طالب في الفرصة البحثية",
  coordinatorFormTitleEn: "Register a student for a research opportunity",
  coordinatorFormDescription: "أدخل بيانات الطالب كما تظهر في مستنداته الأكاديمية.",
  coordinatorFormDescriptionEn: "Enter the student's details exactly as they appear in their academic documents.",
  participantTitleLanguage: "english",
  coordinatorTitleLanguage: "english",
  primaryColor: "#065634",
  accentColor: "#d4af37",
  cardBackgroundColor: "#ffffff",
  opportunityDisplayMode: "grid",
  showOpportunityDetails: true,
  opportunityFilterVisibility: {
    searchBySpecialty: true,
    country: true,
    seats: true,
    deadline: true,
    price: true,
  },
  participantCardOrder: ["description", "specialty", "seats", "duration", "supervisor", "journal", "benefits"],
  coordinatorCardOrder: ["specialty", "supervisor", "seats", "duration", "journal", "benefits", "description"],
  visibleParticipantCardParts: ["description", "specialty", "seats", "duration", "supervisor", "journal", "benefits"],
  visibleCoordinatorCardParts: ["description", "specialty", "seats", "duration", "supervisor", "journal", "benefits"],
  requiredOpportunityFields: [],
  specialtyOptions: [...DEFAULT_SPECIALTY_OPTIONS],
  journalOptions: [...DEFAULT_JOURNAL_OPTIONS],
  academicDegreeSettings: { ...DEFAULT_ACADEMIC_DEGREE_SETTINGS },
  researchExperienceSettings: { ...DEFAULT_RESEARCH_EXPERIENCE_SETTINGS },
  feeAndTaskAgreementSettings: { ...DEFAULT_FEE_AND_TASK_AGREEMENT_SETTINGS },
  invoiceSettings: {
    enabled: true,
    titleAr: "فاتورة مشاركة غير مدفوعة",
    titleEn: "Participation invoice — unpaid",
    issuerNameAr: "",
    issuerNameEn: "",
    addressAr: "",
    addressEn: "",
    taxNumber: "",
    phone: "",
    email: "",
    numberPrefix: "MIS",
    itemDescriptionAr: "رسوم المشاركة في الفرصة البحثية",
    itemDescriptionEn: "Research opportunity participation fee",
    applicabilityNoteAr: "قد تخدم هذه المشاركة ملف الترقية والبورد والإقامة المميزة وبدل التميز وبرامج الزمالة، وفق أنظمة الجهة المختصة؛ ولا يضمن هذا المستند القبول أو الترقية أو النشر.",
    applicabilityNoteEn: "This participation may support academic promotion, board, premium residency, excellence allowance, and fellowship applications, subject to the relevant authority's rules. This document does not guarantee acceptance, promotion, or publication.",
    footerAr: "صدر هذا المستند عند تسجيلك. لم يُسدد المبلغ عبر الموقع.",
    footerEn: "Issued when you registered. No payment has been processed by this website.",
    logoUrl: "",
    stampUrl: "",
  },
  watermarkSettings: {
    enabled: true,
    textAr: "© مسبار",
    textEn: "© MISBAR",
    color: "#0c3156",
    opacity: 0.1,
    fontSize: 11,
    angle: -20,
  },
  registrationFields: [
    { id: "fullName", label: "الاسم الكامل", labelEn: "Full name", placeholder: "د. أحمد محمد", placeholderEn: "Dr. Ahmed Mohammed", type: "text", requiredParticipant: true, requiredCoordinator: true, showParticipant: true, showCoordinator: true, color: "#164f3a" },
    { id: "specialization", label: "التخصص الدقيق", labelEn: "Specialization", placeholder: "مثال: طب القلب", placeholderEn: "e.g., Cardiology", type: "text", requiredParticipant: true, requiredCoordinator: true, showParticipant: true, showCoordinator: true, color: "#164f3a" },
    { id: "email", label: "البريد الإلكتروني", labelEn: "Email address", placeholder: "doctor@example.com", placeholderEn: "doctor@example.com", type: "email", requiredParticipant: true, requiredCoordinator: true, showParticipant: true, showCoordinator: true, color: "#164f3a" },
    { id: "affiliation", label: "جهة الانتساب", labelEn: "Affiliation", placeholder: "الجامعة أو المستشفى", placeholderEn: "University or hospital", type: "text", requiredParticipant: true, requiredCoordinator: true, showParticipant: true, showCoordinator: true, color: "#164f3a" },
    { id: "whatsapp", label: "رقم واتساب", labelEn: "WhatsApp number", placeholder: "5X XXX XXXX", placeholderEn: "5X XXX XXXX", type: "tel", requiredParticipant: true, requiredCoordinator: true, showParticipant: true, showCoordinator: true, color: "#25D366" },
    { id: "city", label: "المدينة", labelEn: "City", placeholder: "الرياض", placeholderEn: "Riyadh", type: "text", requiredParticipant: true, requiredCoordinator: true, showParticipant: true, showCoordinator: true, color: "#164f3a" },
    { id: "orcid", label: "ORCID", labelEn: "ORCID", placeholder: "0000-0000-0000-0000", placeholderEn: "0000-0000-0000-0000", type: "text", requiredParticipant: false, requiredCoordinator: false, showParticipant: true, showCoordinator: true, color: "#64748b" },
    { id: "country", label: "الدولة", labelEn: "Country", placeholder: "", placeholderEn: "", type: "text", requiredParticipant: true, requiredCoordinator: true, showParticipant: true, showCoordinator: true, color: "#164f3a" },
  ],
  brand: {
    siteNameAr: "مسبار", siteNameEn: "Misbar", logoUrl: "/misbar-logo.svg",
    logoAnimationEnabled: false,
    appNameAr: "مسبار", appNameEn: "Misbar", appShortName: "Misbar", appIconUrl: "/misbar-logo.svg", appIconDisplaySize: 72, appThemeColor: "#164f3a",
    phone: "+966562159258", whatsapp: "966562159258", participantWhatsapp: "966562159258", coordinatorWhatsapp: "966562159258", whatsappChannelUrl: "", email: "srmaacademy@gmail.com", telegramUsername: "SRMAAcademy", instagramUsername: "", xUsername: "", linkedinUsername: "",
    facebookUrl: "", tiktokUrl: "", youtubeUrl: "", snapchatUrl: "",
    publicSocialIcons: ["whatsapp", "telegram"], participantSocialIcons: ["whatsapp", "telegram"], coordinatorSocialIcons: ["whatsapp", "telegram"],
    publicIconPosition: "bottom-left", participantIconPosition: "bottom-left", coordinatorIconPosition: "bottom-left",
    contactUsType: "whatsapp",
    contactUsValue: "966562159258",
    contactUsLabelAr: "تواصل معنا",
    contactUsLabelEn: "Contact Us",
    participantForwardType: "whatsapp",
    participantForwardTarget: "966562159258",
    participantAutoRedirect: true,
    participantCustomMessage: "",
    coordinatorForwardType: "whatsapp",
    coordinatorForwardTarget: "966562159258",
    coordinatorAutoRedirect: false,
    coordinatorCustomMessage: "",
    opportunityContactEnabled: true,
    opportunityContactChannels: ["whatsapp", "telegram", "email", "phone"],
    opportunityContactType: "whatsapp",
    opportunityContactValue: "966562159258",
    opportunityContactLabelAr: "تواصل معنا بخصوص هذه الفرصة",
    opportunityContactLabelEn: "Contact us about this opportunity",
    opportunityContactEmail: "srmaacademy@gmail.com",
    opportunityContactPhone: "966562159258",
    opportunityContactTelegram: "SRMAAcademy",
    opportunityContactWhatsapp: "966562159258",
    opportunityInquiryEnabled: true,
    opportunityInquiryChannel: "whatsapp",
    opportunityInquiryValue: "966562159258",
    opportunityInquiryWhatsapp: "966562159258",
    opportunityInquiryTelegram: "SRMAAcademy",
    opportunityInquiryEmail: "srmaacademy@gmail.com",
    opportunityInquiryPhone: "+966562159258",
    opportunityInquiryCustomUrl: "",
    opportunityInquiryLabelAr: "تواصل معنا للاستفسار",
    opportunityInquiryLabelEn: "Contact us for inquiries",
    opportunityInquiryMessageAr: "مرحباً، أود الاستفسار والتسجيل بخصوص الفرصة البحثية: {title}",
    opportunityInquiryMessageEn: "Hello, I would like to inquire about the research opportunity: {title}",
  },
  pages: {
    home: { titleAr: "مسبار", titleEn: "Misbar", descriptionAr: "فرص بحثية طبية بوضوح وأمانة", descriptionEn: "Medical research opportunities, clearly and honestly", contentAr: "", contentEn: "" },
    participant: { titleAr: "بوابة المشارك", titleEn: "Participant Portal", descriptionAr: "اكتشف الفرص البحثية المتاحة وسجل في البرنامج المناسب", descriptionEn: "Explore available research opportunities and register for the right program", contentAr: "", contentEn: "" },
    knowledge: { titleAr: "مركز المعرفة", titleEn: "Knowledge Center", descriptionAr: "محتوى وأدلة تساعدك في رحلتك البحثية", descriptionEn: "Resources and guides for your research journey", contentAr: "", contentEn: "" },
    about: { titleAr: "عن مسبار", titleEn: "About Misbar", descriptionAr: "تعرف على رسالة وأهداف مسبار", descriptionEn: "Learn about Misbar's mission and goals", contentAr: "", contentEn: "" },
    faq: { titleAr: "الأسئلة الشائعة", titleEn: "Frequently Asked Questions", descriptionAr: "إجابات عن أكثر الأسئلة تكراراً", descriptionEn: "Answers to the most common questions", contentAr: "", contentEn: "" },
    specialRequests: { titleAr: "الطلبات الخاصة", titleEn: "Special Requests", descriptionAr: "خدمات بحثية متخصصة ومتكاملة", descriptionEn: "Specialized and integrated research services", contentAr: "", contentEn: "" },
    researchDetail: { titleAr: "تفاصيل الفرصة البحثية", titleEn: "Research Opportunity Details", descriptionAr: "راجع تفاصيل الفرصة ثم أكمل التسجيل", descriptionEn: "Review the opportunity details and complete your registration", contentAr: "", contentEn: "" },
  },
  experience: DEFAULT_EXPERIENCE_SETTINGS,
};

/**
 * Registration fields in the order configured from the admin page.
 * Unknown ids saved by past settings are dropped, and any default field
 * missing from the saved list is appended at the end, so the participant
 * and coordinator forms always render a complete, admin-ordered form.
 */
export function getOrderedRegistrationFields(
  settings?: Pick<SiteContentSettings, "registrationFields"> | null,
): RegistrationFieldSetting[] {
  const defaults = DEFAULT_SITE_CONTENT_SETTINGS.registrationFields;
  const knownIds = new Set(defaults.map((field) => field.id));
  const configured = Array.isArray(settings?.registrationFields)
    ? settings.registrationFields.filter((field) => field && knownIds.has(field.id))
    : [];
  const byId = new Map<RegistrationFieldId, RegistrationFieldSetting>(configured.map((field) => [field.id, field]));
  for (const fallback of defaults) {
    if (!byId.has(fallback.id)) byId.set(fallback.id, fallback);
  }
  const fields = [...byId.values()].map((field) => {
    const defaultField = defaults.find((item) => item.id === field.id)!;
    if (field.color.toLowerCase() === "#117b59") field = { ...field, color: defaultField.color };
    if (field.id === "country" || field.id === "whatsapp") {
      if (field.id === "country" && /قم بحذف مفتاح الدولة|delete the country code/i.test(`${field.placeholder} ${field.placeholderEn}`)) {
        field = { ...field, placeholder: defaultField.placeholder, placeholderEn: defaultField.placeholderEn };
      }
      return {
        ...field,
        requiredParticipant: true,
        requiredCoordinator: true,
        showParticipant: true,
        showCoordinator: true,
      };
    }
    if (field.id === "city" && /country code|county code|مفتاح الدولة|رمز الدولة/i.test(`${field.placeholder} ${field.placeholderEn}`)) {
      const defaultsForCity = defaults.find((item) => item.id === "city")!;
      return { ...field, placeholder: defaultsForCity.placeholder, placeholderEn: defaultsForCity.placeholderEn };
    }
    return field;
  });

  const contactFieldIds: RegistrationFieldId[] = ["country", "city", "whatsapp"];
  const firstContactIndex = fields.findIndex((field) => contactFieldIds.includes(field.id));
  const contactFields = contactFieldIds.map((id) => fields.find((field) => field.id === id)!);
  const remainingFields = fields.filter((field) => !contactFieldIds.includes(field.id));
  const insertAt = fields.slice(0, firstContactIndex).filter((field) => !contactFieldIds.includes(field.id)).length;
  remainingFields.splice(insertAt, 0, ...contactFields);
  return remainingFields;
}

/** Exact legacy brand values that are migrated to Misbar on read. Anything else is a custom value and is preserved. */
const LEGACY_BRAND_MAP: Record<string, string> = {
  "أكاديمية SRMA للأبحاث": "مسبار",
  "SRMA Research Academy": "Misbar",
  "SRMA": "Misbar",
  "/srma-logo.jpg": "/misbar-logo.svg",
  "#0d765c": "#065634",
  "#0b5145": "#065634",
  "#164f3a": "#065634",
};
const LEGACY_PAGE_TEXT: Record<string, string> = {
  "نحو مجتمع بحثي أكثر تأثيراً": "فرص بحثية طبية بوضوح وأمانة",
  "Building a more impactful research community": "Medical research opportunities, clearly and honestly",
  "عن الأكاديمية": "عن مسبار",
  "About the Academy": "About Misbar",
  "تعرف على رسالة وأهداف أكاديمية SRMA": "تعرف على رسالة وأهداف مسبار",
  "Learn about SRMA Academy's mission and goals": "Learn about Misbar's mission and goals",
  "تواصل معنا للاستفسار ": "تواصل معنا للاستفسار",
  "Contact us for inquiries ": "Contact us for inquiries",
};
const migrateExact = (value: unknown, map: Record<string, string>) => (typeof value === "string" && map[value] !== undefined ? map[value] : value);

/**
 * Normalizes settings from the API: fills missing sections with defaults, sanitizes `experience`,
 * and migrates ONLY exact legacy default brand strings/assets. Custom values are preserved as-is.
 * Domains, contact destinations and route slugs are never touched.
 */
export function normalizeSiteContentSettings(input: unknown): SiteContentSettings {
  const migrated = migrateLegacySiteIdentity(input);
  const raw = (migrated && typeof migrated === "object" ? migrated : {}) as Partial<SiteContentSettings>;
  const D = DEFAULT_SITE_CONTENT_SETTINGS;
  const brandIn = { ...D.brand, ...(raw.brand || {}) } as BrandContactSettings;
  const migrateDefaultColor = (value: unknown, replacements: Record<string, string>, fallback: string) =>
    typeof value === "string" ? replacements[value.toLowerCase()] || value : fallback;
  const primaryColor = migrateDefaultColor(raw.primaryColor, {
    "#065634": D.primaryColor,
    "#0b5145": D.primaryColor,
    "#0d765c": D.primaryColor,
    "#117b59": D.primaryColor,
    "#164f3a": D.primaryColor,
  }, D.primaryColor);
  const accentColor = migrateDefaultColor(raw.accentColor, {
    "#d4af37": D.accentColor,
    "#c69b35": D.accentColor,
    "#e9a020": D.accentColor,
    "#e2a229": D.accentColor,
    "#b68b42": D.accentColor,
  }, D.accentColor);
  const cardBackgroundColor = migrateDefaultColor(raw.cardBackgroundColor, {
    "#fbfaf5": D.cardBackgroundColor,
    "#ffffff": D.cardBackgroundColor,
    "#fffdf8": D.cardBackgroundColor,
    "#fffdf6": D.cardBackgroundColor,
  }, D.cardBackgroundColor);
  const brand = { ...brandIn } as BrandContactSettings;
  (["siteNameAr", "siteNameEn", "appNameAr", "appNameEn", "appShortName", "logoUrl", "appIconUrl", "appThemeColor"] as const).forEach((k) => {
    (brand as unknown as Record<string, unknown>)[k] = migrateExact(brandIn[k], LEGACY_BRAND_MAP);
  });
  brand.appIconDisplaySize = typeof brandIn.appIconDisplaySize === "number" && Number.isFinite(brandIn.appIconDisplaySize)
    ? Math.min(100, Math.max(30, Math.round(brandIn.appIconDisplaySize)))
    : D.brand.appIconDisplaySize;
  brand.opportunityInquiryLabelAr = migrateExact(brand.opportunityInquiryLabelAr, LEGACY_PAGE_TEXT) as string;
  brand.opportunityInquiryLabelEn = migrateExact(brand.opportunityInquiryLabelEn, LEGACY_PAGE_TEXT) as string;
  const pages = { ...D.pages } as Record<PublicPageId, PublicPageContent>;
  (Object.keys(D.pages) as PublicPageId[]).forEach((id) => {
    const p = { ...D.pages[id], ...((raw.pages || {})[id] || {}) } as PublicPageContent;
    (Object.keys(p) as (keyof PublicPageContent)[]).forEach((k) => {
      p[k] = migrateExact(migrateExact(p[k], LEGACY_BRAND_MAP), LEGACY_PAGE_TEXT) as string;
    });
    pages[id] = p;
  });
  return {
    ...D,
    ...raw,
    primaryColor,
    accentColor,
    cardBackgroundColor,
    registrationFields: getOrderedRegistrationFields({ registrationFields: raw.registrationFields ?? [] }),
    academicDegreeSettings: raw.academicDegreeSettings || D.academicDegreeSettings,
    researchExperienceSettings: raw.researchExperienceSettings || D.researchExperienceSettings,
    feeAndTaskAgreementSettings: raw.feeAndTaskAgreementSettings || D.feeAndTaskAgreementSettings,
    opportunityFilterVisibility: normalizeOpportunityFilterVisibility(raw.opportunityFilterVisibility),
    invoiceSettings: normalizeInvoiceSettings(raw.invoiceSettings),
    watermarkSettings: normalizeWatermarkSettings(raw.watermarkSettings),
    brand,
    pages,
    experience: sanitizeExperienceSettings(raw.experience),
  } as SiteContentSettings;
}

function normalizeOpportunityFilterVisibility(value: unknown): OpportunityFilterVisibility {
  const input = value && typeof value === "object" && !Array.isArray(value)
    ? value as Partial<OpportunityFilterVisibility>
    : {};
  const defaults = DEFAULT_SITE_CONTENT_SETTINGS.opportunityFilterVisibility;
  return {
    searchBySpecialty: typeof input.searchBySpecialty === "boolean" ? input.searchBySpecialty : defaults.searchBySpecialty,
    country: typeof input.country === "boolean" ? input.country : defaults.country,
    seats: typeof input.seats === "boolean" ? input.seats : defaults.seats,
    deadline: typeof input.deadline === "boolean" ? input.deadline : defaults.deadline,
    price: typeof input.price === "boolean" ? input.price : defaults.price,
  };
}

function normalizeInvoiceSettings(value: unknown): InvoiceSettings {
  const input = value && typeof value === "object" && !Array.isArray(value)
    ? value as Partial<InvoiceSettings>
    : {};
  const defaults = DEFAULT_SITE_CONTENT_SETTINGS.invoiceSettings;
  const text = (key: keyof InvoiceSettings, limit: number) => typeof input[key] === "string"
    ? (input[key] as string).trim().slice(0, limit)
    : defaults[key] as string;
  const asset = (value: unknown) => typeof value === "string" &&
    (/^https:\/\//i.test(value.trim()) || /^\/api\/site-brand-logo\/[0-9a-f-]{36}$/i.test(value.trim()))
    ? value.trim().slice(0, 1000)
    : "";
  return {
    enabled: typeof input.enabled === "boolean" ? input.enabled : defaults.enabled,
    titleAr: text("titleAr", 120),
    titleEn: text("titleEn", 120),
    issuerNameAr: text("issuerNameAr", 160),
    issuerNameEn: text("issuerNameEn", 160),
    addressAr: text("addressAr", 300),
    addressEn: text("addressEn", 300),
    taxNumber: text("taxNumber", 80),
    phone: text("phone", 80),
    email: text("email", 160),
    numberPrefix: text("numberPrefix", 24).replace(/[^A-Za-z0-9_-]/g, "") || defaults.numberPrefix,
    itemDescriptionAr: text("itemDescriptionAr", 240),
    itemDescriptionEn: text("itemDescriptionEn", 240),
    applicabilityNoteAr: text("applicabilityNoteAr", 700),
    applicabilityNoteEn: text("applicabilityNoteEn", 700),
    footerAr: text("footerAr", 500),
    footerEn: text("footerEn", 500),
    logoUrl: asset(input.logoUrl),
    stampUrl: asset(input.stampUrl),
  };
}

function normalizeWatermarkSettings(value: unknown): WatermarkSettings {
  const input = value && typeof value === "object" && !Array.isArray(value)
    ? value as Partial<WatermarkSettings>
    : {};
  const defaults = DEFAULT_SITE_CONTENT_SETTINGS.watermarkSettings;
  const text = (key: "textAr" | "textEn") => typeof input[key] === "string"
    ? input[key]!.trim().slice(0, 80)
    : defaults[key];
  return {
    enabled: typeof input.enabled === "boolean" ? input.enabled : defaults.enabled,
    textAr: text("textAr"),
    textEn: text("textEn"),
    color: typeof input.color === "string" && /^#[0-9a-fA-F]{6}$/.test(input.color) ? input.color : defaults.color,
    opacity: typeof input.opacity === "number" && Number.isFinite(input.opacity)
      ? Math.min(0.3, Math.max(0.03, input.opacity))
      : defaults.opacity,
    fontSize: typeof input.fontSize === "number" && Number.isFinite(input.fontSize)
      ? Math.round(Math.min(28, Math.max(8, input.fontSize)))
      : defaults.fontSize,
    angle: typeof input.angle === "number" && Number.isFinite(input.angle)
      ? Math.round(Math.min(45, Math.max(-45, input.angle)))
      : defaults.angle,
  };
}

export function getContactUsHref(brand?: BrandContactSettings): { href: string; isExternal: boolean; labelAr: string; labelEn: string } {
  const b = brand || DEFAULT_SITE_CONTENT_SETTINGS.brand;
  const type = b.contactUsType || "whatsapp";
  const val = (b.contactUsValue || b.whatsapp || "966562159258").trim();
  const labelAr = b.contactUsLabelAr || "تواصل معنا";
  const labelEn = b.contactUsLabelEn || "Contact Us";

  switch (type) {
    case "phone":
      return { href: `tel:${val.replace(/[^\d+]/g, "")}`, isExternal: false, labelAr, labelEn };
    case "email":
      return { href: `mailto:${val}`, isExternal: false, labelAr, labelEn };
    case "telegram": {
      const raw = val.trim();
      if (raw.startsWith("http")) {
        return { href: raw, isExternal: true, labelAr, labelEn };
      }
      const clean = raw.replace(/^@/, "").replace(/^https?:\/\/t\.me\//, "").replace(/\/$/, "");
      const isPhone = /^\+?\d{8,15}$/.test(clean.replace(/\s+/g, "")) || (/^05\d{8}$/.test(clean) && clean.length === 10);
      if (isPhone) {
        let digits = clean.replace(/[^\d]/g, "");
        if (digits.startsWith("05") && digits.length === 10) digits = "966" + digits.substring(1);
        return { href: `tg://resolve?phone=${digits}`, isExternal: true, labelAr, labelEn };
      }
      return {
        href: `https://t.me/${clean}`,
        isExternal: true,
        labelAr,
        labelEn,
      };
    }
    case "instagram":
      return {
        href: val.startsWith("http") ? val : `https://instagram.com/${val.replace(/^@/, "")}`,
        isExternal: true,
        labelAr,
        labelEn,
      };
    case "custom_url":
      return { href: val, isExternal: true, labelAr, labelEn };
    case "whatsapp":
    default: {
      const cleanNum = val.replace(/[^\d+]/g, "").replace(/^\+/, "");
      return {
        href: val.startsWith("http") ? val : `https://wa.me/${cleanNum || "966562159258"}`,
        isExternal: true,
        labelAr,
        labelEn,
      };
    }
  }
}

export interface OpportunityContactLink {
  id: "whatsapp" | "telegram" | "email" | "phone";
  href: string;
  isExternal: boolean;
  labelAr: string;
  labelEn: string;
  displayValue: string;
}

export function getOpportunityContactLinks(
  brand?: BrandContactSettings,
  opportunityTitle?: string,
  language: "ar" | "en" = "ar"
): OpportunityContactLink[] {
  const b = brand || DEFAULT_SITE_CONTENT_SETTINGS.brand;
  if (b.opportunityContactEnabled === false) return [];

  const channels = b.opportunityContactChannels || ["whatsapp", "telegram", "email", "phone"];
  const links: OpportunityContactLink[] = [];

  const titleText = opportunityTitle ? `"${opportunityTitle}"` : "";
  const whatsappMsg = language === "en"
    ? `Hello, I would like to inquire about the research opportunity: ${titleText}`
    : `مرحباً، أود الاستفسار والتسجيل بخصوص الفرصة البحثية: ${titleText}`;
  const emailSubject = language === "en"
    ? `Inquiry regarding research opportunity: ${opportunityTitle || ""}`
    : `استفسار بخصوص الفرصة البحثية: ${opportunityTitle || ""}`;

  for (const channel of channels) {
    if (channel === "whatsapp") {
      const num = (b.opportunityContactWhatsapp || b.whatsapp || "966562159258").trim();
      if (num) {
        const clean = num.replace(/[^\d+]/g, "").replace(/^\+/, "");
        links.push({
          id: "whatsapp",
          href: `https://wa.me/${clean}?text=${encodeURIComponent(whatsappMsg)}`,
          isExternal: true,
          labelAr: "واتساب",
          labelEn: "WhatsApp",
          displayValue: num,
        });
      }
    } else if (channel === "telegram") {
      const tg = (b.opportunityContactTelegram || b.telegramUsername || "SRMAAcademy").trim();
      if (tg) {
        const isUrl = tg.startsWith("http");
        const clean = tg.replace(/^@/, "").replace(/^https?:\/\/t\.me\//, "").replace(/\/$/, "");
        const isPhone = /^\+?\d{8,15}$/.test(clean.replace(/\s+/g, "")) || (/^05\d{8}$/.test(clean) && clean.length === 10);
        let href = "";
        let displayVal = `@${clean}`;
        if (isUrl) {
          href = tg;
          displayVal = "Telegram";
        } else if (isPhone) {
          let cleanDigits = clean.replace(/[^\d]/g, "");
          if (cleanDigits.startsWith("05") && cleanDigits.length === 10) {
            cleanDigits = "966" + cleanDigits.substring(1);
          }
          href = `tg://resolve?phone=${cleanDigits}`;
          displayVal = `+${cleanDigits}`;
        } else {
          href = `https://t.me/${clean}?text=${encodeURIComponent(whatsappMsg)}`;
          displayVal = `@${clean}`;
        }
        links.push({
          id: "telegram",
          href,
          isExternal: true,
          labelAr: "تيليجرام",
          labelEn: "Telegram",
          displayValue: displayVal,
        });
      }
    } else if (channel === "email") {
      const mail = (
        b.opportunityContactEmail ||
        b.opportunityInquiryEmail ||
        (b.contactUsType === "email" && b.contactUsValue && b.contactUsValue.includes("@") ? b.contactUsValue : "") ||
        b.email ||
        "srmaacademy@gmail.com"
      ).trim();
      const customArMsg = b.opportunityInquiryMessageAr || "مرحباً، أود الاستفسار والتسجيل بخصوص الفرصة البحثية: {title}";
      const customEnMsg = b.opportunityInquiryMessageEn || "Hello, I would like to inquire about the research opportunity: {title}";
      const rawInquiryMsg = language === "en" ? customEnMsg : customArMsg;
      const emailBody = rawInquiryMsg.replace(/{title}/g, titleText).replace(/{name}/g, titleText);

      if (mail) {
        links.push({
          id: "email",
          href: `mailto:${mail}?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`,
          isExternal: false,
          labelAr: "البريد الإلكتروني",
          labelEn: "Email",
          displayValue: mail,
        });
      }
    } else if (channel === "phone") {
      const ph = (b.opportunityContactPhone || b.phone || b.whatsapp || "966562159258").trim();
      if (ph) {
        const clean = ph.replace(/[^\d+]/g, "");
        links.push({
          id: "phone",
          href: `tel:${clean}`,
          isExternal: false,
          labelAr: "اتصال هاتفي",
          labelEn: "Phone Call",
          displayValue: ph,
        });
      }
    }
  }

  return links;
}

export interface OpportunityInquiryLink {
  channel: OpportunityInquiryChannel;
  href: string;
  isExternal: boolean;
  labelAr: string;
  labelEn: string;
  displayValue: string;
}

export function getOpportunityInquiryLink(
  brand?: BrandContactSettings,
  opportunityTitle?: string,
  language: "ar" | "en" = "ar",
  channelOverride?: OpportunityInquiryChannel
): OpportunityInquiryLink | null {
  const b = brand || DEFAULT_SITE_CONTENT_SETTINGS.brand;
  if (b.opportunityInquiryEnabled === false) {
    return null;
  }

  // Determine channel (whatsapp / email / telegram / phone / custom_url)
  // opportunityInquiryChannel takes primary precedence
  const channel: OpportunityInquiryChannel =
    channelOverride ||
    b.opportunityInquiryChannel ||
    (b.opportunityContactType as OpportunityInquiryChannel) ||
    "whatsapp";

  const titleText = opportunityTitle ? `"${opportunityTitle}"` : "";
  const defaultArMsg = b.opportunityInquiryMessageAr || "مرحباً، أود الاستفسار والتسجيل بخصوص الفرصة البحثية: {title}";
  const defaultEnMsg = b.opportunityInquiryMessageEn || "Hello, I would like to inquire about the research opportunity: {title}";
  const rawMsg = language === "en" ? defaultEnMsg : defaultArMsg;
  const message = rawMsg.replace(/\{title\}|\{name\}|\btitle\b/gi, () => titleText);

  const labelAr = b.opportunityInquiryLabelAr || b.opportunityContactLabelAr || "تواصل معنا للاستفسار";
  const labelEn = b.opportunityInquiryLabelEn || b.opportunityContactLabelEn || "Contact us for inquiries";

  if (channel === "whatsapp") {
    const rawVal = (
      b.opportunityInquiryWhatsapp ||
      b.opportunityContactWhatsapp ||
      b.opportunityInquiryValue ||
      b.participantWhatsapp ||
      b.whatsapp ||
      "966562159258"
    ).trim();
    let cleanNum = rawVal.replace(/[^\d+]/g, "").replace(/^\+/, "");
    if (cleanNum.startsWith("00")) cleanNum = cleanNum.slice(2);
    if (cleanNum.startsWith("05") && cleanNum.length === 10) {
      cleanNum = "966" + cleanNum.substring(1);
    }
    return {
      channel: "whatsapp",
      href: `https://wa.me/${cleanNum}?text=${encodeURIComponent(message)}`,
      isExternal: true,
      labelAr,
      labelEn,
      displayValue: cleanNum,
    };
  }

  if (channel === "email") {
    const emailVal = (
      b.opportunityInquiryEmail ||
      b.opportunityContactEmail ||
      (b.contactUsType === "email" && b.contactUsValue && b.contactUsValue.includes("@") ? b.contactUsValue : "") ||
      b.email ||
      "srmaacademy@gmail.com"
    ).trim();
    const subject = language === "en"
      ? `Inquiry regarding research opportunity: ${opportunityTitle || ""}`
      : `استفسار بخصوص الفرصة البحثية: ${opportunityTitle || ""}`;
    return {
      channel: "email",
      href: `mailto:${emailVal}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`,
      isExternal: false,
      labelAr,
      labelEn,
      displayValue: emailVal,
    };
  }

  if (channel === "telegram") {
    const rawTg = (
      b.opportunityInquiryTelegram ||
      b.opportunityContactTelegram ||
      b.telegramUsername ||
      b.opportunityInquiryValue ||
      "SRMAAcademy"
    ).trim();

    const isUrl = rawTg.startsWith("http");
    const cleanUsername = rawTg.replace(/^@/, "").replace(/^https?:\/\/t\.me\//, "").replace(/\/$/, "");
    const isPhoneNumber = /^\+?\d{8,15}$/.test(cleanUsername.replace(/\s+/g, "")) || (/^05\d{8}$/.test(cleanUsername) && cleanUsername.length === 10);

    let href = "";
    let displayValue = `@${cleanUsername}`;

    if (isUrl) {
      let telegramUrl: URL;
      try { telegramUrl = new URL(rawTg); } catch { return null; }
      if (!["https:", "http:"].includes(telegramUrl.protocol) || telegramUrl.hostname !== "t.me" ||
          telegramUrl.username || telegramUrl.password) return null;
      telegramUrl.searchParams.set("text", message);
      href = telegramUrl.toString();
      displayValue = "Telegram";
    } else if (isPhoneNumber) {
      let cleanDigits = cleanUsername.replace(/[^\d]/g, "");
      if (cleanDigits.startsWith("05") && cleanDigits.length === 10) {
        cleanDigits = "966" + cleanDigits.substring(1);
      }
      href = `https://t.me/+${cleanDigits}?text=${encodeURIComponent(message)}`;
      displayValue = `+${cleanDigits}`;
    } else {
      href = `https://t.me/${cleanUsername}?text=${encodeURIComponent(message)}`;
      displayValue = `@${cleanUsername}`;
    }

    return {
      channel: "telegram",
      href,
      isExternal: true,
      labelAr: b.opportunityInquiryLabelAr || "تواصل معنا للاستفسار",
      labelEn: b.opportunityInquiryLabelEn || "Contact us for inquiries",
      displayValue,
    };
  }

  if (channel === "phone") {
    const phoneVal = (
      b.opportunityInquiryPhone ||
      b.opportunityContactPhone ||
      b.phone ||
      "966562159258"
    ).trim();
    const cleanPhone = phoneVal.replace(/[^\d+]/g, "");
    return {
      channel: "phone",
      href: `tel:${cleanPhone}`,
      isExternal: false,
      labelAr: b.opportunityInquiryLabelAr || "اتصال للاستفسار ",
      labelEn: b.opportunityInquiryLabelEn || "Call for inquiries ",
      displayValue: phoneVal,
    };
  }

  if (channel === "custom_url") {
    const urlVal = (
      b.opportunityInquiryCustomUrl ||
      b.opportunityInquiryValue ||
      b.contactUsValue ||
      ""
    ).trim();
    if (!urlVal) return null;
    let url: URL;
    try { url = new URL(/^https?:\/\//i.test(urlVal) ? urlVal : `https://${urlVal}`); }
    catch { return null; }
    if (!["https:", "http:"].includes(url.protocol) || url.username || url.password) return null;
    return {
      channel: "custom_url",
      href: url.toString(),
      isExternal: true,
      labelAr: b.opportunityInquiryLabelAr || "رابط الاستفسار والتواصل ",
      labelEn: b.opportunityInquiryLabelEn || "Inquiry & Contact Link ",
      displayValue: urlVal,
    };
  }

  return null;
}

export function getSelectedInquiryChannels(brand?: BrandContactSettings): OpportunityInquiryChannel[] {
  const b = brand || DEFAULT_SITE_CONTENT_SETTINGS.brand;
  if (b.opportunityInquiryEnabled === false) return [];
  if (Array.isArray(b.opportunityInquiryChannels)) return Array.from(new Set(b.opportunityInquiryChannels));
  return [b.opportunityInquiryChannel || (b.opportunityContactType as OpportunityInquiryChannel) || "whatsapp"];
}

export function getInquiryOwnTarget(b: BrandContactSettings, channel: OpportunityInquiryChannel): string {
  const map = { whatsapp: b.opportunityInquiryWhatsapp, email: b.opportunityInquiryEmail, telegram: b.opportunityInquiryTelegram, phone: b.opportunityInquiryPhone, custom_url: b.opportunityInquiryCustomUrl } as const;
  return (map[channel] || "").trim();
}

export function buildOpportunityInquiryLinks(
  brand?: BrandContactSettings,
  opportunityTitle?: string,
  language: "ar" | "en" = "ar"
): OpportunityInquiryLink[] {
  const b = brand || DEFAULT_SITE_CONTENT_SETTINGS.brand;
  const explicit = Array.isArray(b.opportunityInquiryChannels);
  return getSelectedInquiryChannels(brand)
    .filter((channel) => !explicit || !!getInquiryOwnTarget(b, channel))
    .map((channel) => getOpportunityInquiryLink(brand, opportunityTitle, language, channel))
    .filter((l): l is OpportunityInquiryLink => !!l);
}

export function buildForwardingUrl({
  type,
  target,
  customMessage,
  studentName,
  specialization,
  researchTitle,
  email,
  affiliation,
  whatsapp,
  academicDegree,
  hasResearchExperience,
  researchExpDetails,
  agreeFeesAndTasks,
  language,
}: {
  type: ForwardingType;
  target: string;
  customMessage?: string;
  studentName: string;
  specialization: string;
  researchTitle: string;
  email?: string;
  affiliation?: string;
  whatsapp?: string;
  academicDegree?: string;
  hasResearchExperience?: string;
  researchExpDetails?: string;
  agreeFeesAndTasks?: string;
  language: string;
}): string {
  if (type === "none" || !target) return "";

  const defaultMsg = language === "en"
    ? `Hello, I registered for the research opportunity:\n"${researchTitle}"\n\nName: ${studentName}\nSpecialty: ${specialization}${academicDegree ? `\nAcademic degree: ${academicDegree}` : ""}${hasResearchExperience ? `\nResearch experience: ${hasResearchExperience}` : ""}${researchExpDetails ? `\nExperience details: ${researchExpDetails}` : ""}${email ? `\nEmail: ${email}` : ""}${affiliation ? `\nAffiliation: ${affiliation}` : ""}${whatsapp ? `\nWhatsApp: ${whatsapp}` : ""}${agreeFeesAndTasks ? `\nFees and tasks agreement: ${agreeFeesAndTasks}` : ""}`
    : `مرحباً، لقد أتممت التسجيل في الفرصة البحثية:\n"${researchTitle}"\n\nالاسم: ${studentName}\nالتخصص: ${specialization}${academicDegree ? `\nالدرجة الأكاديمية: ${academicDegree}` : ""}${hasResearchExperience ? `\nالخبرة البحثية: ${hasResearchExperience}` : ""}${researchExpDetails ? `\nتفاصيل الخبرة: ${researchExpDetails}` : ""}${email ? `\nالبريد: ${email}` : ""}${affiliation ? `\nالجهة: ${affiliation}` : ""}${whatsapp ? `\nواتساب: ${whatsapp}` : ""}${agreeFeesAndTasks ? `\nالإقرار بالرسوم والمهام: ${agreeFeesAndTasks}` : ""}`;

  let body = customMessage && customMessage.trim() ? customMessage : defaultMsg;
  body = body
    .replace(/{name}/g, studentName)
    .replace(/{title}/g, researchTitle)
    .replace(/{specialty}/g, specialization)
    .replace(/{email}/g, email || "")
    .replace(/{affiliation}/g, affiliation || "")
    .replace(/{whatsapp}/g, whatsapp || "")
    .replace(/{academicDegree}/g, academicDegree || "")
    .replace(/{researchExperience}/g, hasResearchExperience || "")
    .replace(/{researchExpDetails}/g, researchExpDetails || "")
    .replace(/{feesAgreement}/g, agreeFeesAndTasks || "");

  const encoded = encodeURIComponent(body);

  switch (type) {
    case "whatsapp": {
      const cleanNum = target.replace(/[^\d+]/g, "").replace(/^\+/, "");
      return `https://wa.me/${cleanNum}?text=${encoded}`;
    }
    case "whatsapp_direct_url": {
      if (target.startsWith("http")) {
        return target.includes("?") ? `${target}&text=${encoded}` : `${target}?text=${encoded}`;
      }
      return `https://wa.me/${target.replace(/[^\d+]/g, "")}?text=${encoded}`;
    }
    case "email": {
      const emailTarget = (target && target.includes("@") ? target : "srmaacademy@gmail.com").trim();
      const subject = encodeURIComponent(language === "en" ? `Registration: ${researchTitle}` : `تسجيل جديد: ${researchTitle}`);
      return `mailto:${emailTarget}?subject=${subject}&body=${encoded}`;
    }
    case "telegram": {
      if (target.startsWith("http")) return target;
      const clean = target.replace(/^@/, "").replace(/^https?:\/\/t\.me\//, "");
      const isPhone = /^\+?\d{8,15}$/.test(clean.replace(/\s+/g, "")) || (/^05\d{8}$/.test(clean) && clean.length === 10);
      if (isPhone) {
        let digits = clean.replace(/[^\d]/g, "");
        if (digits.startsWith("05") && digits.length === 10) digits = "966" + digits.substring(1);
        return `tg://resolve?phone=${digits}`;
      }
      return `https://t.me/${clean}`;
    }
    case "messenger": {
      const user = target.replace(/^https?:\/\/m\.me\//, "");
      return `https://m.me/${user}`;
    }
    case "instagram": {
      const user = target.replace(/^@/, "").replace(/^https?:\/\/instagram\.com\//, "");
      return `https://instagram.com/${user}`;
    }
    case "custom_url": {
      return target;
    }
    default:
      return "";
  }
}