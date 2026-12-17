export type AiType =
  | "Text and chat"
  | "Documents and data entry"
  | "Images and video"
  | "Voice and speech"
  | "Prediction"
  | "Search and Q&A"
  | "Optimization"
  | "Anomaly detection"
  | "Agents with approval";

export type IndustryExample = { type: AiType; text: string };
export type Industry = {
  slug: string;
  name: string;
  shortName: string;
  title: string;
  description: string;
  intro: string;
  examples: IndustryExample[];
  academy: string;
  linked: boolean;
  faqs: { question: string; answer: string }[];
};

const commonFaq = [
  {
    question: "How do you choose a first AI project?",
    answer: "Pick one repeatable task, agree a way to measure it, and test with made-up or consented sample data.",
  },
];

export const industries: Industry[] = [
  {
    slug: "health", name: "Health and clinics", shortName: "Health",
    title: "AI for Clinics and Healthcare in Rwanda | NovaCore hub",
    description: "How AI can help clinics, hospitals and pharmacies in Rwanda: claims, notes, stock forecasts and staff questions.",
    intro: "Clinics, hospitals and pharmacies in Rwanda handle large volumes of records, claims and patient questions. AI can help read and check claim files, turn spoken notes into text, forecast stock, flag issues in scans for a clinician, and answer staff questions from clinical guidelines. A qualified person makes the final decision. NovaCore hub builds pilots and runs workshops for health teams, starting with sample data only.",
    examples: [
      { type: "Documents and data entry", text: "Check insurance claim files for gaps before submission." },
      { type: "Images and video", text: "Flag possible issues in scans for a clinician to review." },
      { type: "Voice and speech", text: "Turn spoken clinical notes into text for review." },
      { type: "Prediction", text: "Forecast medicine stock and clinic demand." },
      { type: "Search and Q&A", text: "Let staff ask questions of clinical guidelines and see sources." },
      { type: "Text and chat", text: "Draft appointment reminders in a patient's preferred language." },
    ],
    academy: "Staff learn to draft patient information and summarize guidelines, with privacy rules first.",
    linked: true,
    faqs: [...commonFaq, { question: "Who makes the final decision in a health use case?", answer: "A qualified person makes the final decision. AI supports review and does not replace clinical judgement." }],
  },
  {
    slug: "finance", name: "Finance and SACCOs", shortName: "Finance and SACCOs",
    title: "AI for SACCOs, MFIs and Banks in Rwanda | NovaCore hub",
    description: "How AI can help SACCOs, microfinance institutions and banks in Rwanda: loan files, unusual transactions and customer questions.",
    intro: "SACCOs, microfinance institutions and banks in Rwanda work with applications, statements, transactions and customer questions every day. AI can help read loan files, spot unusual transactions, support risk signals that an officer reviews, and answer customer questions. The credit officer decides. Data rules matter, so NovaCore hub starts with sample data and confirms in writing where data is processed.",
    examples: [
      { type: "Documents and data entry", text: "Read loan applications and flag gaps for the credit officer." },
      { type: "Anomaly detection", text: "Surface unusual transactions for an officer to review." },
      { type: "Prediction", text: "Support credit officers with risk signals that a person reviews." },
      { type: "Text and chat", text: "Answer customer questions using approved information." },
      { type: "Voice and speech", text: "Summarize call-centre conversations for a staff member." },
    ],
    academy: "Credit and compliance teams learn where AI can help and where it should not be used.",
    linked: true,
    faqs: [...commonFaq, { question: "Does AI approve loans?", answer: "No. A credit officer reviews any signals and makes the decision." }],
  },
  {
    slug: "agriculture", name: "Agriculture", shortName: "Agriculture",
    title: "AI in Agriculture in Rwanda | NovaCore hub",
    description: "How AI can help farms, cooperatives and exporters in Rwanda: crop photos, quality grading, forecasts, routes and export files.",
    intro: "Rwanda's farms, cooperatives and exporters depend on field data, quality checks and export paperwork. AI can help spot crop disease from phone photos, grade produce from images, forecast yield and prices, answer farmers' questions, plan collection routes and check export files for gaps. NovaCore Academy runs workshops for cooperative staff, and NovaCore Solutions builds pilots for agribusinesses.",
    examples: [
      { type: "Images and video", text: "Spot crop disease and pests from phone photos." },
      { type: "Images and video", text: "Grade coffee or produce quality from images." },
      { type: "Prediction", text: "Forecast yield and market prices." },
      { type: "Text and chat", text: "Give farmers advice in the language they use." },
      { type: "Optimization", text: "Plan collection routes for cooperatives." },
      { type: "Documents and data entry", text: "Assemble export records and check them for gaps." },
    ],
    academy: "Cooperative staff learn to turn field notes and records into reports.",
    linked: true,
    faqs: [...commonFaq, { question: "Can a phone photo diagnose a crop disease?", answer: "A photo-based system can flag a possible issue for review. A person should confirm the result before taking action." }],
  },
  {
    slug: "legal", name: "Legal", shortName: "Legal",
    title: "AI for Law Firms in Rwanda | NovaCore hub",
    description: "How AI can help law firms in Rwanda search documents, compare contracts and draft first versions. A lawyer reviews everything.",
    intro: "Law firms and legal teams read, compare and draft documents all day. AI can search a firm's own documents with sources shown, compare contract versions, draft first versions for a lawyer to review, and transcribe meetings. A lawyer reviews everything. Workshops cover safe use, including what never goes into a public AI tool.",
    examples: [
      { type: "Search and Q&A", text: "Search and summarize a firm's own documents with sources shown." },
      { type: "Documents and data entry", text: "Compare contract versions." },
      { type: "Text and chat", text: "Draft first versions for a lawyer to review." },
      { type: "Voice and speech", text: "Transcribe meetings and hearings." },
      { type: "Prediction", text: "Track upcoming deadlines across cases for review." },
    ],
    academy: "Lawyers and clerks learn safe use of AI for drafting and research, including what never goes into a public tool.",
    linked: true,
    faqs: [...commonFaq, { question: "Can AI provide legal advice?", answer: "AI outputs need review by a qualified lawyer. They do not replace legal advice." }],
  },
  {
    slug: "hospitality", name: "Hospitality and tourism", shortName: "Hospitality",
    title: "AI for Hotels and Tourism in Rwanda | NovaCore hub",
    description: "How AI can help hotels, lodges and tour operators in Rwanda: guest questions, demand forecasts, reviews and itineraries.",
    intro: "Hotels, lodges and tour operators in Rwanda compete on service and response time. AI can answer guest questions from the property's own information, forecast demand, analyze reviews, tag photos for listings and plan itineraries. NovaCore hub already builds booking systems for hospitality and can add AI pilots on top.",
    examples: [
      { type: "Search and Q&A", text: "Answer guest questions from the property's own information." },
      { type: "Prediction", text: "Forecast demand and suggest prices for staff review." },
      { type: "Text and chat", text: "Analyze guest reviews and summarize common themes." },
      { type: "Images and video", text: "Tag and describe property photos for listings." },
      { type: "Optimization", text: "Plan itineraries for guests." },
    ],
    academy: "Front desk and marketing staff learn to write guest messages and listings faster.",
    linked: true,
    faqs: [...commonFaq, { question: "Can AI answer guest questions?", answer: "A pilot can be scoped to answer from approved property information, with staff able to review or take over." }],
  },
  {
    slug: "education", name: "Education and universities", shortName: "Education",
    title: "AI in Education in Rwanda | NovaCore hub",
    description: "How AI can help universities and schools in Rwanda: study assistants, feedback drafts, timetables and student support.",
    intro: "Universities and schools in Rwanda support many students with limited staff time. AI can power study assistants that answer from course material, draft rubric-based feedback for teachers to edit, help build timetables and flag students who may need support. Staff always follow up. NovaCore Academy runs workshops for staff and one-on-one research and capstone clinics.",
    examples: [
      { type: "Search and Q&A", text: "Answer questions using approved course material." },
      { type: "Text and chat", text: "Draft feedback against a rubric for a teacher to edit." },
      { type: "Optimization", text: "Build timetables around agreed constraints." },
      { type: "Prediction", text: "Flag students who may need staff support." },
      { type: "Voice and speech", text: "Practice language skills with speech exercises." },
    ],
    academy: "Staff and student teams learn AI methods for research, plus one-on-one capstone clinics.",
    linked: true,
    faqs: [...commonFaq, { question: "Does AI complete student assignments?", answer: "NovaCore Academy gives guidance through clinics. Students do their own work." }],
  },
  {
    slug: "ngos", name: "NGOs", shortName: "NGOs",
    title: "AI for NGOs in Rwanda | NovaCore hub",
    description: "How AI can help NGOs in Rwanda with donor reports, survey analysis, translation and data checks.",
    intro: "NGOs in Rwanda turn field forms, surveys and reports into donor reports again and again. AI can draft those reports for staff to review, code survey answers into themes, translate materials, check beneficiary records for errors and monitor project sites from satellite images. NovaCore Academy trains programme teams to do this themselves.",
    examples: [
      { type: "Documents and data entry", text: "Turn field forms and reports into draft donor reports." },
      { type: "Text and chat", text: "Code open-ended survey answers into themes." },
      { type: "Images and video", text: "Monitor project sites from satellite images." },
      { type: "Anomaly detection", text: "Check beneficiary records for errors and duplicates." },
      { type: "Text and chat", text: "Translate materials for staff review." },
    ],
    academy: "Programme teams learn AI for reporting, translation and data cleaning.",
    linked: true,
    faqs: [...commonFaq, { question: "Can AI write donor reports?", answer: "AI can draft from approved information. Staff review and approve any report before it is sent." }],
  },
  {
    slug: "sme-retail", name: "SMEs and retail", shortName: "SMEs",
    title: "AI for Small Businesses in Rwanda | NovaCore hub",
    description: "How AI can help small businesses and shops in Rwanda: demand forecasts, customer questions, invoices and marketing drafts.",
    intro: "Small businesses in Rwanda do much of their work by phone and by hand: orders, stock, invoices and customer questions. AI can forecast demand and stock, answer customer questions, read supplier invoices, count stock from shelf photos and draft marketing in local languages. NovaCore hub builds systems and trains owners and managers.",
    examples: [
      { type: "Prediction", text: "Forecast demand and stock." },
      { type: "Prediction", text: "Recommend products to customers." },
      { type: "Text and chat", text: "Answer customer questions using approved product information." },
      { type: "Images and video", text: "Count stock from shelf photos." },
      { type: "Documents and data entry", text: "Read supplier invoices." },
      { type: "Text and chat", text: "Draft marketing messages for review." },
    ],
    academy: "Owners and managers learn to apply AI to daily admin, marketing and customer replies.",
    linked: true,
    faqs: [...commonFaq, { question: "Can AI reply to customers?", answer: "A pilot can draft or answer replies from approved information, with a person able to review them." }],
  },
  {
    slug: "logistics", name: "Logistics and trade", shortName: "Logistics",
    title: "AI and Customs Pre-Clearance for Logistics in Rwanda | NovaCore hub",
    description: "Explore document review and shipment pre-clearance support for Rwanda importers, clearing agents and logistics teams.",
    intro: "Importers, clearing agents and logistics teams coordinate shipment records and customs paperwork. NovaCore Pre-Clearance is a sample-data demo that extracts fields from invoices, packing lists, bills of lading and permits so a person can review mismatches and missing details before preparing a declaration.",
    examples: [
      { type: "Documents and data entry", text: "Extract shipment details from invoices, packing lists and bills of lading." },
      { type: "Documents and data entry", text: "Compare shipment documents and highlight missing or inconsistent fields." },
      { type: "Search and Q&A", text: "Check HS-code suggestions against the included demo tariff table for reviewer confirmation." },
      { type: "Documents and data entry", text: "Prepare a review report and a simulated ReSW form preview." },
      { type: "Optimization", text: "Help logistics teams organize document review before the next clearance step." },
    ],
    academy: "Operations staff learn to review extracted fields and confirm customs documentation using sample data.",
    linked: true,
    faqs: [
      ...commonFaq,
      { question: "Does the pre-clearance demo file a customs declaration?", answer: "No. ReSW is simulated and the auto-fill preview stops before submission. It is not connected to ReSW or ASYCUDA." },
      { question: "Are its Rwanda customs rates and permit rules verified?", answer: "No. Rates and permit rules in the demo are unverified and should be confirmed with the relevant authorities before filing." },
    ],
  },
  {
    slug: "public-services", name: "Public services", shortName: "Public services",
    title: "Public services",
    description: "AI capabilities for public service teams.",
    intro: "Public service teams manage policy information, case routing and service demand. AI systems can support staff while keeping decisions with people.",
    examples: [
      { type: "Search and Q&A", text: "Answer questions from official policies with sources shown." },
      { type: "Text and chat", text: "Help staff route cases to the right office." },
      { type: "Prediction", text: "Forecast demand for services." },
      { type: "Anomaly detection", text: "Spot unusual claims for review." },
    ],
    academy: "Teams learn how to evaluate AI tools before adopting them.",
    linked: false, faqs: commonFaq,
  },
  {
    slug: "energy", name: "Energy and utilities", shortName: "Energy",
    title: "Energy and utilities",
    description: "AI capabilities for energy and utility operations.",
    intro: "Energy and utility teams monitor demand, equipment, meters and maintenance. AI systems can help analyze operational data for staff review.",
    examples: [
      { type: "Prediction", text: "Forecast electricity demand." },
      { type: "Prediction", text: "Predict outages and equipment failures." },
      { type: "Anomaly detection", text: "Spot unusual meter readings or usage." },
      { type: "Optimization", text: "Schedule maintenance crews." },
    ],
    academy: "Technical teams learn to read and question forecasts.",
    linked: false, faqs: commonFaq,
  },
  {
    slug: "construction-real-estate", name: "Construction and real estate", shortName: "Construction",
    title: "Construction and real estate",
    description: "AI capabilities for construction and real estate teams.",
    intro: "Construction and property teams work with site records, tenders, material estimates and listings. AI systems can help organize information for professional review.",
    examples: [
      { type: "Images and video", text: "Track site progress from photos and drone images." },
      { type: "Prediction", text: "Estimate material and cost needs." },
      { type: "Documents and data entry", text: "Read tender documents and flag requirements." },
      { type: "Prediction", text: "Support property valuation with comparable listings." },
    ],
    academy: "Project managers learn to apply AI to planning and reporting.",
    linked: false, faqs: commonFaq,
  },
  {
    slug: "manufacturing", name: "Manufacturing", shortName: "Manufacturing",
    title: "Manufacturing",
    description: "AI capabilities for manufacturing teams.",
    intro: "Manufacturers manage quality checks, machine maintenance, production plans and technical manuals. AI systems can support staff working with these records.",
    examples: [
      { type: "Images and video", text: "Inspect product quality from camera images." },
      { type: "Prediction", text: "Predict machine maintenance needs." },
      { type: "Optimization", text: "Schedule production." },
      { type: "Search and Q&A", text: "Answer technicians' questions from manuals." },
    ],
    academy: "Supervisors learn to read quality and maintenance data.",
    linked: false, faqs: commonFaq,
  },
  {
    slug: "media", name: "Media and creative", shortName: "Media",
    title: "Media and creative",
    description: "AI capabilities for media and creative teams.",
    intro: "Media teams work with audio, video, images and written content. AI systems can assist with transcription, translation, tagging and first drafts.",
    examples: [
      { type: "Voice and speech", text: "Transcribe and subtitle audio and video." },
      { type: "Text and chat", text: "Translate and adapt content for review." },
      { type: "Images and video", text: "Tag and search photo and video libraries." },
      { type: "Text and chat", text: "Draft scripts and captions for an editor." },
    ],
    academy: "Creative teams learn practical and responsible AI use.",
    linked: false, faqs: commonFaq,
  },
  {
    slug: "telecom", name: "Telecom", shortName: "Telecom",
    title: "Telecom",
    description: "AI capabilities for telecommunications teams.",
    intro: "Telecommunications teams handle network data and customer support. AI systems can help staff identify patterns and find information.",
    examples: [
      { type: "Prediction", text: "Identify customers who may need support." },
      { type: "Search and Q&A", text: "Support agents with answers from an approved knowledge base." },
      { type: "Anomaly detection", text: "Detect network faults and unusual activity." },
      { type: "Voice and speech", text: "Summarize support calls for an agent." },
    ],
    academy: "Support teams learn to work with AI assistants.",
    linked: false, faqs: commonFaq,
  },
  {
    slug: "insurance", name: "Insurance", shortName: "Insurance",
    title: "Insurance",
    description: "AI capabilities for insurance teams.",
    intro: "Insurance teams review claims, policy questions and supporting records. AI systems can help organize information for staff review.",
    examples: [
      { type: "Documents and data entry", text: "Triage claims and flag missing information." },
      { type: "Anomaly detection", text: "Flag possible irregularities for investigators." },
      { type: "Images and video", text: "Summarize damage photos for an adjuster to confirm." },
      { type: "Text and chat", text: "Answer policy questions using approved information." },
    ],
    academy: "Claims teams learn where AI can help and where a person must decide.",
    linked: false, faqs: commonFaq,
  },
  {
    slug: "environment", name: "Environment", shortName: "Environment",
    title: "Environment",
    description: "AI capabilities for environmental teams.",
    intro: "Environmental teams work with satellite images, camera-trap photos and sensor readings. AI systems can help monitor changes and flag patterns.",
    examples: [
      { type: "Images and video", text: "Monitor forest cover from satellite images." },
      { type: "Images and video", text: "Identify wildlife from camera-trap photos." },
      { type: "Prediction", text: "Forecast flood and drought risk." },
      { type: "Anomaly detection", text: "Analyze sensor readings for unusual changes." },
    ],
    academy: "Programme teams learn to use open data and open-source tools.",
    linked: false, faqs: commonFaq,
  },
];
