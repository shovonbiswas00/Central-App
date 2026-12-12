import { Building, Chamber, Department, Doctor, SerialContact, Specialist, WeeklySchedule } from '../types';

export interface RawScheduleSlot {
  days: number[]; // 0=Sun, 1=Mon, 2=Tue, 3=Wed, 4=Thu, 5=Fri, 6=Sat
  start: string;
  end: string;
  bhaban?: string;
  room?: string;
  lift?: string;
  labelBn: string;
  labelEn: string;
}

export interface RawDoctorEntry {
  deptCode: string;
  shift: 'Morning' | 'Evening' | 'Morning & Evening';
  nameEn: string;
  nameBn?: string;
  specialtyEn: string;
  specialtyBn?: string;
  degrees: string;
  workPlace: string;
  freshVisit: string;
  bhaban: 'bld-1' | 'bld-2' | 'bld-3' | 'bld-4';
  room: string;
  lift: string;
  serialPhone?: string;
  treatedConditionsBn?: string;
  treatedConditionsEn?: string;
  notesEn?: string;
  notesBn?: string;
  slots: RawScheduleSlot[];
}

export const REAL_BUILDINGS: Building[] = [
  { id: 'bld-1', nameBn: 'ভবন ১ (Bhaban 1)', nameEn: 'Bhaban 1', floors: ['Lift 1', 'Lift 2', 'Lift 3'] },
  { id: 'bld-2', nameBn: 'ভবন ২ (Bhaban 2)', nameEn: 'Bhaban 2', floors: ['Lift 1', 'Lift 2'] },
  { id: 'bld-3', nameBn: 'ভবন ৩ (Bhaban 3)', nameEn: 'Bhaban 3', floors: ['Lift 1', 'Lift 2'] },
  { id: 'bld-4', nameBn: 'ভবন ৪ (Bhaban 4)', nameEn: 'Bhaban 4', floors: ['Lift 1', 'Lift 3'] },
];

export const REAL_DEPARTMENTS: Department[] = [
  { id: 'dept-med', code: 'MED', nameBn: 'Medicine (মেডিসিন বিভাগ)', nameEn: 'Medicine (মেডিসিন)', descriptionBn: 'জ্বর, ডায়াবেটিস, উচ্চ রক্তচাপ ও অভ্যন্তরীণ রোগ চিকিৎসা', descriptionEn: 'Internal Medicine, Rheumatology & Critical Care' },
  { id: 'dept-card', code: 'CARD', nameBn: 'Cardiology (হৃদরোগ বিভাগ)', nameEn: 'Cardiology (হৃদরোগ)', descriptionBn: 'হৃদরোগ, উচ্চ রক্তচাপ ও ডায়াবেটোলজি চিকিৎসা', descriptionEn: 'Cardiology, Hypertension & Diabetology' },
  { id: 'dept-gyn', code: 'GYN', nameBn: 'Gynecology & Obs (গাইনি ও প্রসূতি)', nameEn: 'Gynecology & Obs (গাইনি ও প্রসূতি)', descriptionBn: 'প্রসূতি, স্ত্রীরোগ, বন্ধ্যাত্ব ও ল্যাপারোস্কপি', descriptionEn: 'Obs, Gynae, Infertility & Oncology' },
  { id: 'dept-ped', code: 'PED', nameBn: 'Paediatrics (শিশু ও নবজাতক)', nameEn: 'Paediatrics (শিশু ও নবজাতক)', descriptionBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ', descriptionEn: 'Neonate, Infant & Child Health' },
  { id: 'dept-gast', code: 'GAST', nameBn: 'Gastroenterology & Hepatology (গ্যাস্ট্রো ও লিভার)', nameEn: 'Gastroenterology & Hepatology (গ্যাস্ট্রো ও লিভার)', descriptionBn: 'পাকস্থলী, গ্যাস্ট্রিক, লিভার ও পরিপাকতন্ত্র', descriptionEn: 'Gastrointestinal & Liver Diseases' },
  { id: 'dept-endo', code: 'ENDO', nameBn: 'Endocrinology & Diabetology (ডায়াবেটিস ও হরমোন)', nameEn: 'Endocrinology & Diabetology (ডায়াবেটিস ও হরমোন)', descriptionBn: 'ডায়াবেটিস, থাইরয়েড ও হরমোন চিকিৎসা', descriptionEn: 'Diabetes, Thyroid & Hormone Disorders' },
  { id: 'dept-surg', code: 'SURG', nameBn: 'General Surgery (জেনারেল সার্জারি)', nameEn: 'General Surgery (জেনারেল সার্জারি)', descriptionBn: 'জেনারেল, ব্রেস্ট, কলোরেক্টাল ও ল্যাপারোস্কপিক সার্জারি', descriptionEn: 'General, Breast, Colorectal & Laparoscopy' },
  { id: 'dept-orth', code: 'ORTH', nameBn: 'Orthopedics Surgery (হাড় ও জয়েন্ট)', nameEn: 'Orthopedics Surgery (হাড় ও জয়েন্ট)', descriptionBn: 'হাড় ভাঙা, জয়েন্ট, স্পাইন ও ট্রমা সার্জারি', descriptionEn: 'Orthopedics, Spine, Arthroscopy & Trauma' },
  { id: 'dept-ent', code: 'ENT', nameBn: 'ENT (নাক, কান ও গলা)', nameEn: 'ENT (নাক, কান ও গলা)', descriptionBn: 'নাক, কান, গলা ও হেড-নেক সার্জারি', descriptionEn: 'ENT & Head-Neck Surgery' },
  { id: 'dept-derm', code: 'DERM', nameBn: 'Dermatology & Skin (চর্ম ও যৌন রোগ)', nameEn: 'Dermatology & Skin (চর্ম ও যৌন রোগ)', descriptionBn: 'চর্ম, এলার্জি, লেজার ও যৌন রোগ', descriptionEn: 'Skin, Venereal, Laser & Allergy' },
  { id: 'dept-neph', code: 'NEPH', nameBn: 'Nephrology (কিডনি মেডিসিন)', nameEn: 'Nephrology (কিডনি মেডিসিন)', descriptionBn: 'কিডনি ও উচ্চ রক্তচাপ চিকিৎসা', descriptionEn: 'Kidney Diseases & Hypertension' },
  { id: 'dept-neur', code: 'NEUR', nameBn: 'Neurology (স্নায়ুরোগ)', nameEn: 'Neurology (স্নায়ুরোগ)', descriptionBn: 'নিউরোমেডিসিন, স্ট্রোক ও মাথা ব্যথা', descriptionEn: 'Neurology & Neuromedicine' },
  { id: 'dept-chest', code: 'CHES', nameBn: 'Chest Medicine (বক্ষব্যাধি ও হাঁপানি)', nameEn: 'Chest Medicine (বক্ষব্যাধি ও হাঁপানি)', descriptionBn: 'শ্বাসতন্ত্র, অ্যাজমা ও থোরাসিক সার্জারি', descriptionEn: 'Respiratory Medicine & Thoracic Surgery' },
  { id: 'dept-urol', code: 'UROL', nameBn: 'Urology Surgery (ইউরোলজি ও মূত্রনালী)', nameEn: 'Urology Surgery (ইউরোলজি ও মূত্রনালী)', descriptionBn: 'কিডনি, মূত্রনালী, প্রোস্টেট ও এন্ডোইউরোলজি', descriptionEn: 'Urology, Endourology & Andrology' },
  { id: 'dept-eye', code: 'EYE', nameBn: 'Ophthalmology / Eye (চক্ষু বিভাগ)', nameEn: 'Ophthalmology / Eye (চক্ষু বিভাগ)', descriptionBn: 'চোখের ছানি, গ্লুকোমা ও ফ্যাকো সার্জারি', descriptionEn: 'Glaucoma & Phaco Surgery' },
  { id: 'dept-colo', code: 'COLO', nameBn: 'Colorectal & Laparoscopy (কলোরেক্টাল ও পাইলস)', nameEn: 'Colorectal & Laparoscopy (কলোরেক্টাল ও পাইলস)', descriptionBn: 'পাইলস, ফিশার, ফিস্টুলা ও পেলভিক ফ্লোর সার্জারি', descriptionEn: 'Colorectal, Breast & Pelvic Floor Surgery' },
  { id: 'dept-phys', code: 'PHYS', nameBn: 'Physical Medicine & Physio (বাত, ব্যথা ও ফিজিও)', nameEn: 'Physical Medicine & Physio (বাত, ব্যথা ও ফিজিও)', descriptionBn: 'বাত, ব্যথা, প্যারালাইসিস ও পুনর্বাসন চিকিৎসা', descriptionEn: 'Physical Medicine & Rehabilitation' },
  { id: 'dept-dent', code: 'DENT', nameBn: 'Dental Surgery (দাঁত ও অর্থোডন্টিক্স)', nameEn: 'Dental Surgery (দাঁত ও অর্থোডন্টিক্স)', descriptionBn: 'দাঁত, মাড়ি ও অর্থোডন্টিক্স সার্জারি', descriptionEn: 'Dentistry & Orthodontics' },
  { id: 'dept-psyc', code: 'PSYC', nameBn: 'Psychiatry (মনোরোগ বিভাগ)', nameEn: 'Psychiatry (মনোরোগ বিভাগ)', descriptionBn: 'মানসিক স্বাস্থ্য, অনিদ্রা ও সেক্সুয়াল মেডিসিন', descriptionEn: 'Psychiatry & Mental Health' },
  { id: 'dept-nsurg', code: 'NSUR', nameBn: 'Neuro Surgery (ব্রেইন ও স্পাইন সার্জারি)', nameEn: 'Neuro Surgery (ব্রেইন ও স্পাইন সার্জারি)', descriptionBn: 'ব্রেইন টিউমার ও স্পাইন সার্জারি', descriptionEn: 'Brain & Spine Surgery' },
  { id: 'dept-hpb', code: 'HPB', nameBn: 'Hepatobiliary & Pancreatic (লিভার ও পিত্তথলি সার্জারি)', nameEn: 'Hepatobiliary & Pancreatic (লিভার ও পিত্তথলি সার্জারি)', descriptionBn: 'লিভার, পিত্তথলি ও অগ্ন্যাশয় সার্জারি', descriptionEn: 'General & Hepatobiliary Surgery' },
  { id: 'dept-onc', code: 'ONC', nameBn: 'Oncology (ক্যান্সার বিভাগ)', nameEn: 'Oncology (ক্যান্সার বিভাগ)', descriptionBn: 'মেডিকেল ও সার্জিক্যাল অনকোলজি', descriptionEn: 'Clinical & Surgical Oncology' },
  { id: 'dept-haem', code: 'HAEM', nameBn: 'Haematology (রক্তরোগ বিভাগ)', nameEn: 'Haematology (রক্তরোগ বিভাগ)', descriptionBn: 'রক্তরোগ ও থ্যালাসেমিয়া বিশেষজ্ঞ', descriptionEn: 'Blood Disorders & Thalassemia' },
  { id: 'dept-cneph', code: 'CNEP', nameBn: 'Child Nephrology (শিশু কিডনি রোগ)', nameEn: 'Child Nephrology (শিশু কিডনি রোগ)', descriptionBn: 'শিশুদের কিডনি ও প্রস্রাবের রোগ', descriptionEn: 'Pediatric Kidney Medicine' },
  { id: 'dept-chaem', code: 'CHAE', nameBn: 'Child Haematology & Oncology (শিশু রক্তরোগ ও ক্যান্সার)', nameEn: 'Child Haematology & Oncology (শিশু রক্তরোগ ও ক্যান্সার)', descriptionBn: 'শিশু রক্তরোগ, থ্যালাসেমিয়া ও ক্যান্সার', descriptionEn: 'Paediatric Haematology & Oncology' },
  { id: 'dept-psurg', code: 'PSUR', nameBn: 'Paediatric Surgery (শিশু সার্জারি)', nameEn: 'Paediatric Surgery (শিশু সার্জারি)', descriptionBn: 'শিশু ও নবজাতক সার্জারি', descriptionEn: 'Pediatric & Neonatal Surgery' },
  { id: 'dept-plast', code: 'PLAS', nameBn: 'Plastic & Aesthetic Surgery (প্লাস্টিক ও বার্ন সার্জারি)', nameEn: 'Plastic & Aesthetic Surgery (প্লাস্টিক ও বার্ন সার্জারি)', descriptionBn: 'প্লাস্টিক, বার্ন ও কসমেটিক সার্জারি', descriptionEn: 'Plastic, Burn & Reconstructive Surgery' },
  { id: 'dept-vasc', code: 'VASC', nameBn: 'Vascular Surgery (রক্তনালী সার্জারি)', nameEn: 'Vascular Surgery (রক্তনালী সার্জারি)', descriptionBn: 'রক্তনালী, ভেরিকোজ ভেইন ও হার্ট সার্জারি', descriptionEn: 'Vascular & Cardiac Surgery' },
];

const HOTLINE_NUMBER = '10651';
const FULL_HOTLINE_NUMBER = '09610910651';

const DEPT_PHONE_MAP: Record<string, string> = {
  CARD: HOTLINE_NUMBER,
  DERM: HOTLINE_NUMBER,
  ENDO: HOTLINE_NUMBER,
  ENT: HOTLINE_NUMBER,
  HPB: HOTLINE_NUMBER,
  GAST: HOTLINE_NUMBER,
  GYN: HOTLINE_NUMBER,
  HAEM: HOTLINE_NUMBER,
  MED: HOTLINE_NUMBER,
  PHYS: HOTLINE_NUMBER,
  NEPH: HOTLINE_NUMBER,
  NEUR: HOTLINE_NUMBER,
  NSUR: HOTLINE_NUMBER,
  ONC: HOTLINE_NUMBER,
  EYE: HOTLINE_NUMBER,
  ORTH: HOTLINE_NUMBER,
  PED: HOTLINE_NUMBER,
  CNEP: HOTLINE_NUMBER,
  CHAE: HOTLINE_NUMBER,
  PSUR: HOTLINE_NUMBER,
  PLAS: HOTLINE_NUMBER,
  PSYC: HOTLINE_NUMBER,
  CHES: HOTLINE_NUMBER,
  SURG: HOTLINE_NUMBER,
  COLO: '01409967444',
  UROL: HOTLINE_NUMBER,
  VASC: HOTLINE_NUMBER,
  DENT: HOTLINE_NUMBER,
};

export const REAL_SERIAL_CONTACTS: SerialContact[] = [
  {
    id: 'sc-hotline',
    labelBn: 'DCIMCH হটলাইন (০৯৬১০৯১০৬৫১)',
    labelEn: 'DCIMCH Central Hotline (09610910651)',
    phone: FULL_HOTLINE_NUMBER,
    departmentId: 'dept-med',
    notesBn: 'কেন্দ্রীয় কল সেন্টার হটলাইন — সাধারণ সিরিয়াল ও তথ্যের জন্য',
    notesEn: 'Central Call Centre Hotline for general doctor serials and hospital info',
  },
  {
    id: 'sc-hotline-short',
    labelBn: 'শর্ট কোড ১০৬৫১ (বাকি সকল ডাক্তার)',
    labelEn: 'Short Code 10651 (All Other Doctors)',
    phone: HOTLINE_NUMBER,
    departmentId: 'dept-med',
    notesBn: 'আলাদা নম্বর না থাকা বাকি সকল ডাক্তারের সিরিয়ালের জন্য ১০৬৫১',
    notesEn: 'Dial 10651 for all remaining doctors without a dedicated serial line',
  },
  {
    id: 'sc-ambulance-milon',
    labelBn: 'অ্যাম্বুলেন্স সার্ভিস — মিলন ড্রাইভার',
    labelEn: 'Ambulance Service — Milon Driver',
    phone: '01409967531',
    departmentId: 'dept-med',
    notesBn: '২৪ ঘণ্টা জরুরি অ্যাম্বুলেন্স সেবার জন্য সরাসরি মিলন ড্রাইভারকে কল করুন',
    notesEn: 'Direct line for Milon Driver — 24/7 DCIMCH Ambulance Service',
  },
  {
    id: 'sc-mbbs-admission',
    labelBn: 'এমবিবিএস ভর্তি অফিস (MBBS Admission)',
    labelEn: 'MBBS Admission Office',
    phone: '01409967343',
    departmentId: 'dept-med',
    notesBn: 'ঢাকা সেন্ট্রাল ইন্টারন্যাশনাল মেডিকেল কলেজ MBBS ভর্তি তথ্য',
    notesEn: 'Dhaka Central International Medical College MBBS Admission desk',
  },
  {
    id: 'sc-nursing-1',
    labelBn: 'নার্সিং কলেজ (লাইন ১)',
    labelEn: 'Nursing College (Line 1)',
    phone: '01409967400',
    departmentId: 'dept-med',
    notesBn: 'নার্সিং কলেজ ভর্তি ও একাডেমিক তথ্য ডেস্ক',
    notesEn: 'Nursing College admission & academic information desk',
  },
  {
    id: 'sc-nursing-2',
    labelBn: 'নার্সিং কলেজ (লাইন ২)',
    labelEn: 'Nursing College (Line 2)',
    phone: '01409967476',
    departmentId: 'dept-med',
    notesBn: 'নার্সিং কলেজ বিকল্প যোগাযোগ নম্বর',
    notesEn: 'Nursing College alternate contact desk',
  },
  {
    id: 'sc-colorectal-all',
    labelBn: 'সকল কলোরেক্টাল ডাক্তার সিরিয়াল',
    labelEn: 'All Colorectal Doctors Serial',
    phone: '01409967444',
    departmentId: 'dept-colo',
    notesBn: 'কলোরেক্টাল ও ল্যাপারোস্কপি বিভাগের সকল ডাক্তারের সিরিয়াল ডেস্ক',
    notesEn: 'Dedicated serial desk for all Colorectal & Laparoscopy specialists',
  },
  {
    id: 'sc-doc-saika',
    labelBn: 'ডা. সাইকা শাহীদ (গাইনি)',
    labelEn: 'Dr. Saika Shaheed (Gynae)',
    phone: '01763100567',
    departmentId: 'dept-gyn',
    notesBn: 'সোম ও বৃহস্পতিবার সকাল ১০:০০ – ১২:০০টা এবং নিয়মিত চেম্বার সিরিয়াল',
    notesEn: 'Mon & Thurs 10:00 am – 12:00 pm & regular evening chamber serials',
  },
  {
    id: 'sc-doc-tanjida',
    labelBn: 'ডা. তানজিদা (ফিজিও)',
    labelEn: 'Dr. Tanjida (Physio)',
    phone: '01785087916',
    departmentId: 'dept-phys',
    notesBn: 'ফিজিওথেরাপি ও ফিজিক্যাল মেডিসিন সিরিয়াল',
    notesEn: 'Physical Medicine & Physiotherapy serial desk',
  },
  {
    id: 'sc-doc-sourov',
    labelBn: 'অধ্যাপক ডা. সোহরাব হোসেন সৌরভ (ইউরোলজি)',
    labelEn: 'Dr. Sourov (Urology)',
    phone: '01306443133',
    departmentId: 'dept-urol',
    notesBn: 'Prof. Dr. Shohrab Hossain Sourav — ইউরোলজি সিরিয়াল',
    notesEn: 'Prof. Dr. Shohrab Hossain Sourav — Urology direct serial',
  },
  {
    id: 'sc-doc-fazal-1',
    labelBn: 'অধ্যাপক ডা. মো. ফজল নাসের (ইউরোলজি — নম্বর ১)',
    labelEn: 'Dr. Fazal (Urology — Line 1)',
    phone: '01409967330',
    departmentId: 'dept-urol',
    notesBn: 'Prof. Dr. Md. Fazal Naser — প্রাথমিক সিরিয়াল নম্বর',
    notesEn: 'Prof. Dr. Md. Fazal Naser — Primary serial line',
  },
  {
    id: 'sc-doc-fazal-2',
    labelBn: 'অধ্যাপক ডা. মো. ফজল নাসের (ইউরোলজি — নম্বর ২)',
    labelEn: 'Dr. Fazal (Urology — Line 2)',
    phone: '01314882833',
    departmentId: 'dept-urol',
    notesBn: 'Prof. Dr. Md. Fazal Naser — দ্বিতীয় সিরিয়াল নম্বর',
    notesEn: 'Prof. Dr. Md. Fazal Naser — Secondary serial line',
  },
  {
    id: 'sc-doc-adil',
    labelBn: 'ডা. মোস্তফা আদিল (মেডিসিন)',
    labelEn: 'Dr. Mostafa Adil (Medicine)',
    phone: '01346751510',
    departmentId: 'dept-med',
    notesBn: 'Assoc. Prof. Dr. Mostofa Kamal Chowdhury Adil — মেডিসিন সিরিয়াল',
    notesEn: 'Assoc. Prof. Dr. Mostofa Kamal Chowdhury Adil — Medicine serial',
  },
  {
    id: 'sc-doc-helena',
    labelBn: 'অধ্যাপক ডা. হেলেনা বেগম (শিশু)',
    labelEn: 'Dr. Helena Begum (Child)',
    phone: '01707956311',
    departmentId: 'dept-ped',
    notesBn: 'Prof. Dr. Helena Begum — শিশু রোগ সিরিয়াল',
    notesEn: 'Prof. Dr. Helena Begum — Paediatrics serial',
  },
  {
    id: 'sc-doc-shirin',
    labelBn: 'অধ্যাপক ডা. শিরিন আক্তার (গাইনি)',
    labelEn: 'Dr. Shirin Akter (Gynae)',
    phone: '01400399504',
    departmentId: 'dept-gyn',
    notesBn: 'Prof. Dr. Shirin Akhter — গাইনি ও প্রসূতি সিরিয়াল',
    notesEn: 'Prof. Dr. Shirin Akhter — Obs & Gynae serial',
  },
  {
    id: 'sc-doc-jinnat',
    labelBn: 'ডা. জিন্নাত আরা ইসলাম (গাইনি)',
    labelEn: 'Dr. Jinnat Ara (Gynae)',
    phone: '01314387155',
    departmentId: 'dept-gyn',
    notesBn: 'Assoc. Prof. Dr. Jinnat Ara Islam — গাইনি সিরিয়াল',
    notesEn: 'Assoc. Prof. Dr. Jinnat Ara Islam — Obs & Gynae serial',
  },
  {
    id: 'sc-doc-roksana',
    labelBn: 'ডা. রোকসানা আফরোজ (সার্জারি ও ইউরোলজি)',
    labelEn: 'Dr. Roksana (Surgery / Urology)',
    phone: '01973470844',
    departmentId: 'dept-urol',
    notesBn: 'Asst. Prof. Dr. Roksana Afroj — সার্জারি ও ইউরোলজি সিরিয়াল',
    notesEn: 'Asst. Prof. Dr. Roksana Afroj — Surgery & Urology serial',
  },
  {
    id: 'sc-doc-marium',
    labelBn: 'অধ্যাপক ডা. মরিয়ম বেগম (শিশু)',
    labelEn: 'Dr. Marium (Child)',
    phone: '01710070691',
    departmentId: 'dept-ped',
    notesBn: 'Prof. Dr. Marium Begum — শিশু ও নবজাতক সিরিয়াল',
    notesEn: 'Prof. Dr. Marium Begum — Child & Paediatrics serial',
  },
  {
    id: 'sc-doc-karim',
    labelBn: 'অধ্যাপক ডা. করিম রেজা (অর্থোপেডিক্স)',
    labelEn: 'Dr. Karim Reza (Ortho)',
    phone: '01315895018',
    departmentId: 'dept-orth',
    notesBn: 'Prof. Dr. Md. Rezaul Karim Reza — স্পাইন ও অর্থো সিরিয়াল',
    notesEn: 'Prof. Dr. Md. Rezaul Karim Reza — Orthopedics serial',
  },
  {
    id: 'sc-doc-yousuf',
    labelBn: 'ডা. আ. ইউসুফ (গ্যাস্ট্রোএন্টারোলজি)',
    labelEn: 'Dr. Ab. Yousuf (Gastro)',
    phone: '01728880645',
    departmentId: 'dept-gast',
    notesBn: 'Assoc. Prof. Dr. Abdullah Al Yeusuf — গ্যাস্ট্রো ও লিভার সিরিয়াল',
    notesEn: 'Assoc. Prof. Dr. Abdullah Al Yeusuf — Gastroenterology serial',
  },
  {
    id: 'sc-yusuf-vai',
    labelBn: 'ইউসুফ ভাই (কল সেন্টার · ৫০৫)',
    labelEn: 'Yusuf Vai (Call Centre · 505)',
    phone: '01409967580',
    departmentId: 'dept-med',
    notesBn: 'কল সেন্টার ও হাসপাতাল সমন্বয় যোগাযোগ (এক্সটেনশন ৫০৫)',
    notesEn: 'Call Centre & hospital coordination contact (Ext. 505)',
  },
];

const SAT_THU = [6, 0, 1, 2, 3, 4];
const SAT_WED = [6, 0, 1, 2, 3];

export const RAW_DOCTORS: RawDoctorEntry[] = [
  // Cardiology
  {
    deptCode: 'CARD', shift: 'Morning', nameEn: 'Prof. Dr. Mohammad Ali',
    specialtyEn: 'Cardiology & Diabetology', specialtyBn: 'কার্ডিওলজি ও ডায়াবেটোলজি বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS, MCPS, D-Card, MESC, MACP (USA) Gold Medalist, Certified Course on Diabetology (BIRDEM), Professor, Dept. of Medicine. Medicine, Cardiology, Rheumatology & Diabetes Specialist.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '307', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '10:00', end: '14:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },
  {
    deptCode: 'CARD', shift: 'Evening', nameEn: 'Prof. Dr. Udoy Shankar Roy',
    specialtyEn: 'Cardiology', specialtyBn: 'অধ্যাপক ও বিভাগীয় প্রধান, কার্ডিওলজি',
    degrees: 'MBBS, MD (Cardiology, NICVD), Professor & Head of The Dept. Cardiology, Specialist Cardiologist',
    workPlace: 'ShSMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '307', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '20:00', end: '22:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CARD', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Rashid Ahmed',
    specialtyEn: 'Cardiology & Medicine Specialist', specialtyBn: 'কার্ডিওলজি ও মেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS (CMS), BCS (Health), D-Card (NICVD), MD (NICVD), Associate Professor, Dept. of Cardiology, Cardiology & Medicine Specialist.',
    workPlace: '—', freshVisit: '700/=', bhaban: 'bld-3', room: '208', lift: 'Lift 1',
    slots: [{ days: [6, 0, 2, 3, 4], start: '20:00', end: '22:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CARD', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Md. Al-Amin',
    specialtyEn: 'Clinical & Interventional Cardiologist', specialtyBn: 'ক্লিনিক্যাল ও ইন্টারভেনশনাল কার্ডিওলজিস্ট',
    degrees: 'MBBS (DMC), BCS (Health), MRCP (UK), MD (Cardiology), Assistant Professor, Dept. of Cardiology, Cardiology Clinical & Interventional Cardiologist',
    workPlace: 'NICVD', freshVisit: '600/=', bhaban: 'bld-1', room: '304', lift: 'Lift 2',
    slots: [{ days: SAT_WED, start: '17:00', end: '18:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CARD', shift: 'Evening', nameEn: 'Dr. Gokul Chandra Datta',
    specialtyEn: 'Cardiology', specialtyBn: 'কার্ডিওলজি বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), MACP, MD',
    workPlace: 'NICVD', freshVisit: '700/=', bhaban: 'bld-1', room: '304', lift: 'Lift 2',
    slots: [{ days: [6, 0, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CARD', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Md. Mostafa Al Rasel',
    specialtyEn: 'Clinical & Interventional Cardiology', specialtyBn: 'ক্লিনিক্যাল ও ইন্টারভেনশনাল কার্ডিওলজিস্ট',
    degrees: 'MBBS, BCS (Health), DG Awarded, MCPS (Medicine), MD (Cardiology), FCPS. Assistant Professor, Dept. of Clinical & Interventional Cardiology',
    workPlace: 'NICVD', freshVisit: '700/=', bhaban: 'bld-1', room: '304', lift: 'Lift 2',
    slots: [{ days: [6, 1, 2, 4], start: '18:00', end: '20:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CARD', shift: 'Evening', nameEn: 'Dr. Umme Habiba Ferdaushi',
    specialtyEn: 'Clinical & Interventional Cardiologist', specialtyBn: 'ক্লিনিক্যাল ও ইন্টারভেনশনাল কার্ডিওলজিস্ট',
    degrees: 'MBBS, BCS (Health), FCPS (Cardiology), FSCAI (USA), Fellowship Electrophysiology & Cardiac Pacing, Consultant. Dept. of Cardiology & Medicine. Clinical, Interventional Cardiologists',
    workPlace: 'NICVD', freshVisit: '700/=', bhaban: 'bld-1', room: '301', lift: 'Lift 2',
    slots: [{ days: [6, 2, 4], start: '15:30', end: '17:30', labelBn: 'বিকাল শিফট', labelEn: 'Afternoon Shift' }],
  },

  // Skin & Dermatology
  {
    deptCode: 'DERM', shift: 'Morning & Evening', nameEn: 'Prof. Dr. Shahadat Hossain',
    specialtyEn: 'Skin, Venereal, Laser & Dermato Surgeon', specialtyBn: 'চর্ম, যৌন, এলার্জি ও লেজার সার্জন',
    degrees: 'MBBS, DDV, FCPS (Skin & Sex), FRCP (UK), MACP (USA), Laser & Dermato Surgeon (Thailand, South Korea, Italy & India). Ex-Professor & Head, Dept. of Dermatology & Venereology.',
    workPlace: 'ShSMCH (Ex) DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '316 / 303', lift: 'Lift 2',
    slots: [
      { days: SAT_THU, start: '09:00', end: '13:00', bhaban: 'bld-1', room: 'M_316', lift: 'Lift 2', labelBn: 'সকাল শিফট (রুম M_316)', labelEn: 'Morning (Room M_316)' },
      { days: [6, 1], start: '19:00', end: '21:00', bhaban: 'bld-1', room: 'E_303', lift: 'Lift 2', labelBn: 'সন্ধ্যা শিফট (রুম E_303)', labelEn: 'Evening (Room E_303)' },
    ],
  },
  {
    deptCode: 'DERM', shift: 'Morning', nameEn: 'Prof. Dr. Md. Shahid Ullah',
    specialtyEn: 'Skin & Dermatology', specialtyBn: 'চর্ম ও যৌন রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, DDV (DU), DD (Thailand) Ex. Professor, Dept. of Dermatology & Venereology.',
    workPlace: '(Ex) DMCH (DCIMCH)', freshVisit: '1000/=', bhaban: 'bld-3', room: '206', lift: 'Lift 1',
    slots: [{ days: [6, 0, 2, 4], start: '11:00', end: '13:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },
  {
    deptCode: 'DERM', shift: 'Morning', nameEn: 'Dr. Yasmin Ara Zaman',
    specialtyEn: 'Dermatology & Laser Specialist', specialtyBn: 'চর্মরোগ ও লেজার বিশেষজ্ঞ',
    degrees: 'MBBS, DDV, FCPS (SKIN VD), Fellowship Anesthetic Medicine (Germany). Consultant, Dept. of Dermatology & Venereology. Laser Specialist.',
    workPlace: '(DCIMCH)', freshVisit: '800/=', bhaban: 'bld-3', room: '208', lift: 'Lift 1',
    slots: [{ days: [6, 1, 3], start: '10:00', end: '13:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },
  {
    deptCode: 'DERM', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Sumaiya Parvin',
    specialtyEn: 'Dermatosurgery, Skin-VD & Allergy', specialtyBn: 'চর্ম, এলার্জি ও ডার্মাটোসার্জারি বিশেষজ্ঞ',
    degrees: 'MBBS (SSMC), BCS (Health), DDV (BSMMU), Assistant Professor, Dept. of Dermatology, Trained in Dermatosurgery, Skin-VD & Allergy Diseases Specialist',
    workPlace: 'SSMCH Mitford', freshVisit: '700/=', bhaban: 'bld-3', room: '207', lift: 'Lift 1',
    slots: [{ days: SAT_THU, start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },

  // Endocrinology & Diabetology
  {
    deptCode: 'ENDO', shift: 'Morning & Evening', nameEn: 'Assoc. Prof. Dr. Sazia Afrin Eva',
    specialtyEn: 'Diabetes, Thyroid & Hormone Specialist', specialtyBn: 'ডায়াবেটিস, থাইরয়েড ও হরমোন বিশেষজ্ঞ',
    degrees: 'MBBS, MD (Endocrinology), Associate Professor, Dept. of Endocrinology, Diabetes, Thyroid & Hormone Specialist. BMDC Reg: A-62901',
    workPlace: 'DCIMCH', freshVisit: 'M - 500/= | E - 700/=', bhaban: 'bld-3', room: '202', lift: 'Lift 1',
    slots: [
      { days: SAT_THU, start: '09:00', end: '13:00', labelBn: 'সকাল শিফট (৫০০/=)', labelEn: 'Morning (500/=)' },
      { days: [6, 1, 3], start: '19:30', end: '21:00', labelBn: 'সন্ধ্যা শিফট (৭০০/=)', labelEn: 'Evening (700/=)' },
    ],
  },
  {
    deptCode: 'ENDO', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Ruchita Aman',
    specialtyEn: 'Endocrinology & Diabetology', specialtyBn: 'হরমোন ও ডায়াবেটিস বিশেষজ্ঞ',
    degrees: 'MBBS (SSMC) FCPS (Endocrinology)',
    workPlace: 'DCIMCH', freshVisit: 'M - 500/= | E - 700/=', bhaban: 'bld-1', room: '318', lift: 'Lift 1',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট (৫০০/=)', labelEn: 'Morning (500/=)' },
      { days: SAT_WED, start: '18:00', end: '20:00', labelBn: 'সন্ধ্যা শিফট (৭০০/=)', labelEn: 'Evening (700/=)' },
    ],
  },

  // ENT
  {
    deptCode: 'ENT', shift: 'Morning', nameEn: 'Asst. Prof. Dr. Md. Mamunur Rashid',
    specialtyEn: 'ENT Specialist & Head-Neck Surgeon', specialtyBn: 'নাক-কান-গলা ও হেড-নেক সার্জন',
    degrees: 'MBBS. DLO (ENT). ENT Specialist & Head-Neck Surgeon. Consultant, Dept. of ENT & Head-Neck Surgery. BMDC Reg. No: A-99544',
    workPlace: 'DCIMCH', freshVisit: '500/=', bhaban: 'bld-3', room: '201', lift: 'Lift 1',
    slots: [{ days: SAT_WED, start: '10:00', end: '13:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },
  {
    deptCode: 'ENT', shift: 'Evening', nameEn: 'Dr. Md. Shafiqul Islam',
    specialtyEn: 'ENT & Head-Neck Surgery', specialtyBn: 'নাক-কান-গলা বিশেষজ্ঞ',
    degrees: 'MBBS, CCD (BIRDEM), MCPS (ENT), DLO (BSMMU). Consultant, Dept. of ENT, Specialist in ENT & Head-Neck Surgery.',
    workPlace: 'DCIMCH', freshVisit: '700/=', bhaban: 'bld-3', room: '201', lift: 'Lift 1',
    slots: [{ days: SAT_WED, start: '18:00', end: '20:30', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'ENT', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Md. Shafiqul Islam',
    specialtyEn: 'Head of Dept: ENT & Head-Neck Surgeon', specialtyBn: 'বিভাগীয় প্রধান (ENT ও হেড-নেক সার্জারি)',
    degrees: 'MBBS, MS (DMC), (ENT & Head-Neck Surgery), Assistant Professor, Head of Dep: ENT. Ear, Nose, Throat Specialist & Head-Neck Surgeon',
    workPlace: 'DCIMCH', freshVisit: 'M - 600/= | E - 1000/=', bhaban: 'bld-3', room: '204', lift: 'Lift 1',
    slots: [
      { days: [6, 4], start: '10:00', end: '13:00', labelBn: 'সকাল শিফট (শনি ও বৃহঃ)', labelEn: 'Morning (Sat & Thu)' },
      { days: [6, 0, 1, 3, 4], start: '18:30', end: '20:30', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' },
    ],
  },

  // Hepatobiliary & Pancreatic Surgery
  {
    deptCode: 'HPB', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Akhter Ahmed Shuvo',
    specialtyEn: 'Hepatobiliary & Liver Transplant Surgeon', specialtyBn: 'হেপাটোবিলিয়ারি ও লিভার ট্রান্সপ্ল্যান্ট সার্জন',
    degrees: 'MBBS, BCS, FIBS, FCPS (Surgery), FACS (USA), MS (Hepatobiliary & Pancreatic Surgery), Liver Transplant Surgeon (India), Associate Professor & Head of The Dept.',
    workPlace: 'ShSMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '310', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '20:00', end: '22:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Gastroenterology & Hepatology
  {
    deptCode: 'GAST', shift: 'Morning & Evening', nameEn: 'Assoc. Prof. Dr. Abdullah Al Yeusuf',
    specialtyEn: 'Gastrointestinal, Liver & Pancreatic Specialist', specialtyBn: 'পরিপাকতন্ত্র, লিভার ও প্যানক্রিয়াস বিশেষজ্ঞ',
    degrees: 'MBBS, MD (Hepatology) (Gastroliver), P.G.T-Medicine (BSMMU), Member of APASL (India). Associate Professor, Dept. of Hepatology & Gastroenterology.',
    workPlace: 'DCIMCH', freshVisit: 'M - 500/= | E - 800/=', bhaban: 'bld-2', room: '302', lift: 'Lift 2',
    serialPhone: '01728880645',
    slots: [
      { days: SAT_WED, start: '11:00', end: '14:00', labelBn: 'সকাল শিফট (৫০০/=)', labelEn: 'Morning (500/=)' },
      { days: [6, 1, 4], start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট (৮০০/=)', labelEn: 'Evening (800/=)' },
    ],
  },
  {
    deptCode: 'GAST', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Narwana Khaleque',
    specialtyEn: 'Hepatology & Digestive Specialist', specialtyBn: 'লিভার ও পরিপাকতন্ত্র বিশেষজ্ঞ',
    degrees: 'MBBS (CMC), BCS (Health), MD (Hepatology), Ex (PG Hospital), Assistant Professor, Dept. of Hepatology. BMDC Reg. No. A-40004',
    workPlace: 'National Gastroliver Institute & Hospital Dhaka', freshVisit: '800/=', bhaban: 'bld-1', room: '309', lift: 'Lift 2',
    slots: [{ days: [0, 2, 4], start: '18:00', end: '20:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Gynecology
  {
    deptCode: 'GYN', shift: 'Morning', nameEn: 'Asst. Prof. Dr. Ismat Jahan',
    specialtyEn: 'Gynecology-Infertility & Colposcopy', specialtyBn: 'গাইনি, ইনফার্টিলিটি ও কলপোস্কপি বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Obs & Gynae), CCD, ADMU. Assistant Professor, Dept. of Obs & Gynae. Trained in Infertility & Colposcopy.',
    workPlace: 'DCIMCH', freshVisit: '500/=', bhaban: 'bld-1', room: '317', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Morning & Evening', nameEn: 'Prof. Dr. Shirin Akhter',
    specialtyEn: 'Gynecology & Laparoscopic Surgeon', specialtyBn: 'গাইনি ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, FCPS (Obs & Gynae), Professor & Head of the Dept. Obs & Gynae. Obs-Gynae & Laparoscopic Surgeon Specialist',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '301', lift: 'Lift 2',
    serialPhone: '01400399504',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' },
      { days: [6, 1, 3], start: '18:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' },
    ],
  },
  {
    deptCode: 'GYN', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Sifat Ara Khanam',
    specialtyEn: 'Obs & Gynae Specialist', specialtyBn: 'প্রসূতি ও স্ত্রীরোগ বিশেষজ্ঞ',
    degrees: 'MBBS (DU), MCPS (Obs & Gynae), FCPS (Obs & Gynae), Assistant Professor, Dept. of Obs & Gynae.',
    workPlace: 'DCIMCH', freshVisit: '500/=', bhaban: 'bld-3', room: '209', lift: 'Lift 1',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' },
      { days: [0, 2], start: '21:00', end: '22:00', labelBn: 'রাত শিফট', labelEn: 'Evening Shift' },
    ],
  },
  {
    deptCode: 'GYN', shift: 'Morning & Evening', nameEn: 'Assoc. Prof. Dr. Saika Shaheed',
    specialtyEn: 'Infertility & Laparoscopic Surgeon', specialtyBn: 'ইনফার্টিলিটি ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, FCPS (Obs & Gynae), Diploma in Reproductive Medicine (Germany). Associate Professor, Dept. of Obs & Gynae.',
    workPlace: 'DCIMCH', freshVisit: '1200/=', bhaban: 'bld-2', room: '305', lift: 'Lift 2',
    serialPhone: '01763100567',
    notesEn: 'Mon & Thurs: 10:00 am – 12:00 pm · Fresh Visit: 1200/=',
    notesBn: 'সোম ও বৃহঃ: সকাল ১০:০০ – দুপুর ১২:০০টা · ভিজিট: ১২০০/=',
    slots: [
      { days: [1, 4], start: '10:00', end: '12:00', labelBn: 'সকাল (সোম ও বৃহঃ)', labelEn: 'Morning (Mon & Thu)' },
      { days: [6, 0, 2], start: '16:00', end: '22:00', labelBn: 'বিকাল ও রাত (শনি, রবি, মঙ্গল)', labelEn: 'Sat, Sun, Tue' },
      { days: [3], start: '12:00', end: '16:00', labelBn: 'দুপুর (বুধবার)', labelEn: 'Wed Afternoon' },
    ],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Prof. Dr. Ummul Nusrat Jahan',
    specialtyEn: 'Obs & Gynae Specialist', specialtyBn: 'প্রসূতি ও স্ত্রীরোগ বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS, MRCOG (England), Higher Training in Laparoscopy & Infertility (India), Professor, Dept. of Obs & Gynae, BMDC Reg: A-36222',
    workPlace: 'BBMC (DCIMCH)', freshVisit: '1000/=', bhaban: 'bld-3', room: '209', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Jinnat Ara Islam',
    specialtyEn: 'Infertility & Laparoscopic Surgeon', specialtyBn: 'ইনফার্টিলিটি ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, DGO, FCPS (Obs & Gynae), Diploma in ART (India). FACS, Associate Professor, Dept. of Obs & Gynae.',
    workPlace: 'ShSMCH', freshVisit: '800/=', bhaban: 'bld-1', room: '305', lift: 'Lift 2',
    serialPhone: '01314387155',
    slots: [{ days: [6, 1, 2, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Prof. Dr. Alpana Adhikary',
    specialtyEn: 'Obs & Gynae Specialist', specialtyBn: 'প্রসূতি ও স্ত্রীরোগ বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), FCPS (Obs & Gynae). Professor, Dept. of Obs & Gynae',
    workPlace: 'ShSMCH', freshVisit: '1000/=', bhaban: 'bld-3', room: '210', lift: 'Lift 1',
    slots: [{ days: [0, 2, 4], start: '17:00', end: '21:00', labelBn: 'বিকাল-সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Dr. Dilruba Yasmin Deena',
    specialtyEn: 'Gynae Oncology & Cancer Surgeon', specialtyBn: 'গাইনি অনকোলজি ও ক্যান্সার সার্জন',
    degrees: 'MBBS, FCPS (Obs & Gynae), Specially Trained in Gynae Oncology, Cancer Surgery & Colposcopy. Consultant, Dept. of Gynae Oncology.',
    workPlace: 'NICRH', freshVisit: '1000/=', bhaban: 'bld-3', room: '205', lift: 'Lift 1',
    slots: [{ days: [6, 2, 3], start: '20:00', end: '21:00', labelBn: 'রাত শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Zakia Sultana (Nahid)',
    specialtyEn: 'Gynae Oncology', specialtyBn: 'গাইনি অনকোলজি বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), MCPS, FCPS (Gynae & Obst), FCPS (Gynaecological Oncology), Assistant Professor, Dept. of Gynae Oncology',
    workPlace: 'BSMMU (PG)', freshVisit: '800/=', bhaban: 'bld-3', room: '202', lift: 'Lift 1',
    slots: [{ days: [0, 2, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Nighat Sultana Ania',
    specialtyEn: 'Reproductive Endocrinology & Infertility', specialtyBn: 'ইনফার্টিলিটি ও প্রজনন হরমোন বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), FCPS (Obs & Gynae), FCPS (Reproductive Endocrinology & Infertility), Trained in Laparoscopic Surgery.',
    workPlace: 'ShSMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '314', lift: 'Lift 2',
    notesEn: 'Tuesday Off', notesBn: 'মঙ্গলবার বন্ধ',
    slots: [
      { days: [6, 0, 1, 3, 4], start: '17:00', end: '18:00', labelBn: 'বিকাল শিফট (মঙ্গলবার বন্ধ)', labelEn: 'Evening (Tuesday Off)' },
      { days: [0], start: '21:00', end: '22:00', labelBn: 'শুধু রবিবার রাত', labelEn: 'Only Sunday Night' },
    ],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Ayesa Parveen Tripty',
    specialtyEn: 'Gynae Laparoscopic & Hysteroscopy Surgeon', specialtyBn: 'গাইনি ল্যাপারোস্কপি ও হিস্টেরোস্কপি সার্জন',
    degrees: 'MBBS, BCS (Health), MPH, DGO, FCPS (Obs & Gynae), FMAS (India). Special Training in Infertility & Hysteroscopy.',
    workPlace: 'ShSMCH', freshVisit: '800/=', bhaban: 'bld-1', room: '314', lift: 'Lift 2',
    slots: [{ days: [6, 1, 2, 3, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Farzana Rabee Choudhury',
    specialtyEn: 'Gynecology', specialtyBn: 'প্রসূতি ও স্ত্রীরোগ বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Gynae & Obs), DGO, BCS (Health), Assistant Professor, Dept. of Gynae & Obs',
    workPlace: 'MUGDA M.C', freshVisit: '800/=', bhaban: 'bld-1', room: '317', lift: 'Lift 2',
    slots: [{ days: [6, 0, 1, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Fahmida Sharmin (Joty)',
    specialtyEn: 'Obs, Gynae, Infertility & IVF Specialist', specialtyBn: 'গাইনি, ইনফার্টিলিটি ও আইভিএফ বিশেষজ্ঞ',
    degrees: 'MBBS, DGO, FCPS, Laparoscopic and Hysteroscopic Surgeon, Trained in Infertility & Reproductive Medicine. BMDC Reg: A-41156',
    workPlace: 'Bangladesh MC', freshVisit: '800/=', bhaban: 'bld-3', room: '210', lift: 'Lift 1',
    slots: [{ days: [6, 1, 3], start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'GYN', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Shahnaz Akthar',
    specialtyEn: 'Department of Obs & Gynae', specialtyBn: 'প্রসূতি ও স্ত্রীরোগ বিশেষজ্ঞ',
    degrees: 'MBBS (DMC), FCPS, Associate Professor, Dept of Obs & Gynae',
    workPlace: 'Ad-din MCH, Dhaka', freshVisit: '800/=', bhaban: 'bld-1', room: '305', lift: 'Lift 2',
    slots: [{ days: [5, 6], start: '17:00', end: '19:00', labelBn: 'শুক্র ও শনিবার', labelEn: 'Friday & Saturday' }],
  },

  // Haematology
  {
    deptCode: 'HAEM', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Farzana Rahman',
    specialtyEn: 'Haematology (Blood)', specialtyBn: 'রক্তরোগ বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Haematology)',
    workPlace: 'BSMMU', freshVisit: '1000/=', bhaban: 'bld-2', room: '203', lift: 'Lift 1',
    slots: [{ days: [1, 3], start: '21:00', end: '22:00', labelBn: 'সোম ও বুধবার রাত', labelEn: 'Mon & Wed Night' }],
  },

  // Medicine
  {
    deptCode: 'MED', shift: 'Morning', nameEn: 'Prof. Dr. Md. GKM Shahiduzzaman',
    specialtyEn: 'Internal Medicine Specialist', specialtyBn: 'অধ্যাপক ও বিভাগীয় প্রধান, মেডিসিন',
    degrees: 'MBBS (Dhaka), FCPS (Medicine), FACP (USA), Professor & Head, Dept. of Medicine. Medicine Specialist.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '309', lift: 'Lift 2',
    slots: [{ days: SAT_WED, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },
  {
    deptCode: 'MED', shift: 'Morning & Evening', nameEn: 'Assoc. Prof. Dr. Md. Monoarul Alam',
    specialtyEn: 'Medicine & Critical Care Medicine', specialtyBn: 'মেডিসিন, বাতরোগ ও ক্রিটিক্যাল কেয়ার বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Medicine), MACP (USA), Special Trained in Rheumatology. Associate Professor, Dept. of Medicine.',
    workPlace: 'DCIMCH', freshVisit: 'M - 600/= | E - 800/=', bhaban: 'bld-1', room: '319', lift: 'Lift 2',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট (৬০০/=)', labelEn: 'Morning (600/=)' },
      { days: [6, 0, 1, 2, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট (৮০০/=)', labelEn: 'Evening (800/=)' },
    ],
  },
  {
    deptCode: 'MED', shift: 'Evening', nameEn: 'Prof. Dr. Meherunnesa',
    specialtyEn: 'Internal Medicine Specialist', specialtyBn: 'মেডিসিন, ডায়াবেটিস, হাঁপানি ও উচ্চ রক্তচাপ বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Medicine), MACP (USA). Professor, Dept. of Medicine. Experienced in Fever, DM, Asthma, Allergy, HTN & Hypothyroidism.',
    workPlace: 'Ad-Din (Jossor)', freshVisit: '1000/=', bhaban: 'bld-1', room: '320', lift: 'Lift 2',
    slots: [
      { days: [6, 0, 2, 3, 4], start: '21:00', end: '22:00', labelBn: 'শনি, রবি, মঙ্গল, বুধ, বৃহঃ রাত', labelEn: 'Sat, Sun, Tue, Wed, Thu' },
      { days: [5], start: '20:00', end: '21:00', labelBn: 'শুক্রবার রাত', labelEn: 'Friday Night' },
    ],
  },
  {
    deptCode: 'MED', shift: 'Morning & Evening', nameEn: 'Assoc. Prof. Dr. A. E. Md. Muhiuddin Osmani',
    specialtyEn: 'Internal Medicine & Rheumatology', specialtyBn: 'মেডিসিন ও রিউমাটোলজি বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Medicine), PGT (Thailand). Associate Professor, Dept. of Medicine. Medicine & Rheumatology Specialist.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '301 / 308', lift: 'Lift 2',
    slots: [
      { days: [5], start: '09:00', end: '11:00', bhaban: 'bld-1', room: '301', lift: 'Lift 2', labelBn: 'শুক্রবার সকাল (রুম ৩০১)', labelEn: 'Fri Morning (Room 301)' },
      { days: SAT_WED, start: '19:00', end: '21:00', bhaban: 'bld-1', room: '308', lift: 'Lift 2', labelBn: 'সন্ধ্যা (রুম ৩০৮)', labelEn: 'Evening (Room 308)' },
    ],
  },
  {
    deptCode: 'MED', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Mostofa Kamal Chowdhury Adil',
    specialtyEn: 'Medicine, Endocrinology & Palliative Care', specialtyBn: 'মেডিসিন, ডায়াবেটিস, থাইরয়েড ও হরমোন বিশেষজ্ঞ',
    degrees: 'MBBS (DMC), FCPS (Medicine), MCPS (Medicine), Trained in Advanced Endocrinology. Associate Professor, Dept. of Medicine.',
    workPlace: 'BSMMU', freshVisit: '1000/=', bhaban: 'bld-1', room: '303', lift: 'Lift 2',
    serialPhone: '01346751510',
    slots: [{ days: [6, 0, 2, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'MED', shift: 'Evening', nameEn: 'Dr. Rafath Latif',
    specialtyEn: 'Medicine & Critical Care Medicine', specialtyBn: 'মেডিসিন ও ক্রিটিক্যাল কেয়ার বিশেষজ্ঞ',
    degrees: 'MBBS (DMC), DTCD, FCCP (USA), Consultant, Dept. of Critical Care Medicine.',
    workPlace: 'DCIMCH', freshVisit: '600/=', bhaban: 'bld-1', room: '309', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '20:00', end: '22:00', labelBn: 'রাত শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'MED', shift: 'Evening', nameEn: 'Dr. Sharmind Meher',
    specialtyEn: 'Medicine Specialist', specialtyBn: 'মেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS (Dhaka), BCS (Health), MRCP (UK), Member, Royal College of Physicians, London.',
    workPlace: 'Kuwait Bangladesh Friendship Government Hospital, Dhaka', freshVisit: '600/=', bhaban: 'bld-2', room: '206', lift: 'Lift 1',
    slots: [{ days: [6, 1, 3], start: '18:00', end: '20:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'MED', shift: 'Evening', nameEn: 'Dr. Maynul Islam',
    specialtyEn: 'Medicine & Clinical Cardiology', specialtyBn: 'মেডিসিন ও কার্ডিওলজি বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), FCPS (Medicine), Fellowship in Clinical Cardiology (NICVD), Consultant. Dept. of Medicine.',
    workPlace: 'NICVD', freshVisit: '600/=', bhaban: 'bld-3', room: '205 / 320', lift: 'Lift 1 / Lift 2',
    slots: [
      { days: [1], start: '18:00', end: '20:00', bhaban: 'bld-3', room: '205', lift: 'Lift 1', labelBn: 'সোমবার (ভবন ৩, রুম ২০৫)', labelEn: 'Monday (Bhaban 3, Room 205)' },
      { days: [5], start: '18:00', end: '20:00', bhaban: 'bld-1', room: '320', lift: 'Lift 2', labelBn: 'শুক্রবার (ভবন ১, রুম ৩২০)', labelEn: 'Friday (Bhaban 1, Room 320)' },
    ],
  },

  // Physical Medicine & Rheumatology
  {
    deptCode: 'PHYS', shift: 'Evening', nameEn: 'Dr. AKM Asad-Ud-Doza',
    specialtyEn: 'Physical Medicine Specialist', specialtyBn: 'ফিজিক্যাল মেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Physical Medicine), Physical Medicine Specialist',
    workPlace: 'BIRDEM General Hospital', freshVisit: '800/=', bhaban: 'bld-1', room: '316', lift: 'Lift 2',
    slots: [{ days: [0, 2, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'PHYS', shift: 'Evening', nameEn: 'Dr. A.B.M. Mehedi',
    specialtyEn: 'Physical Medicine', specialtyBn: 'ফিজিক্যাল মেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), FCPS (Physical Medicine)',
    workPlace: 'NITOR', freshVisit: '600/=', bhaban: 'bld-3', room: '204', lift: 'Lift 1',
    slots: [{ days: [0, 2, 4], start: '21:00', end: '22:00', labelBn: 'রাত শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'PHYS', shift: 'Morning', nameEn: 'Dr. Tanjida', nameBn: 'ডা. তানজিদা (ফিজিও)',
    specialtyEn: 'Physical Medicine & Physiotherapy', specialtyBn: 'ফিজিক্যাল মেডিসিন ও ফিজিওথেরাপি',
    degrees: 'Physiotherapy & Physical Medicine Specialist',
    workPlace: 'DCIMCH', freshVisit: '—', bhaban: 'bld-1', room: '—', lift: 'Lift 1',
    serialPhone: '01785087916',
    notesEn: 'Call 01785087916 for serial & physiotherapy schedule',
    notesBn: 'ফিজিওথেরাপি ও সিরিয়ালের সময়ের জন্য 01785087916 নম্বরে কল করুন',
    slots: [],
  },

  // Nephrology
  {
    deptCode: 'NEPH', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Ariful Islam Mujumder',
    specialtyEn: 'Medicine & Kidney Diseases Specialist', specialtyBn: 'মেডিসিন ও কিডনি রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), MD (Nephrology). Assistant Professor, Dept of Nephrology.',
    workPlace: 'NIKDU', freshVisit: '1000/=', bhaban: 'bld-1', room: '320', lift: 'Lift 2',
    slots: [{ days: [0, 2, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'NEPH', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Salauddin Feroz',
    specialtyEn: 'Medicine, Kidney & Hypertension', specialtyBn: 'কিডনি ও উচ্চ রক্তচাপ বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), MD (Nephrology). Assistant Professor, Dept. of Nephrology, Member, International Society of Nephrology.',
    workPlace: 'NIKDU', freshVisit: '600/=', bhaban: 'bld-1', room: '320', lift: 'Lift 2',
    slots: [{ days: [6, 1, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'NEPH', shift: 'Evening', nameEn: 'Dr. Md. Saiful Ahammad Sarker',
    specialtyEn: 'Nephrology / Kidney Medicine', specialtyBn: 'কিডনি রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), CCD (BIRDEM), MD (Nephrology) (PG Hospital)',
    workPlace: 'NIKDU', freshVisit: '600/=', bhaban: 'bld-1', room: '312', lift: 'Lift 2',
    slots: [{ days: SAT_WED, start: '18:00', end: '20:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'NEPH', shift: 'Evening', nameEn: 'Dr. Golam Faisal',
    specialtyEn: 'Nephrology / Kidney', specialtyBn: 'কনসালটেন্ট, নেফ্রোলজি',
    degrees: 'MBBS, MD (Nephrology). Consultant, Dept. of Nephrology',
    workPlace: '—', freshVisit: '700/=', bhaban: 'bld-1', room: '—', lift: 'Lift 2',
    slots: [{ days: [4, 5], start: '19:00', end: '21:00', labelBn: 'বৃহঃ ও শুক্রবার', labelEn: 'Thu & Fri Evening' }],
  },

  // Neurology
  {
    deptCode: 'NEUR', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Md. Merazul Islam Sheikh (Meraz)',
    specialtyEn: 'Neuromedicine & Medicine Specialist', specialtyBn: 'নিউরোমেডিসিন ও মেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), FCPS (Medicine), FCPS (Neurology). Assistant Professor, Dept. of Neurology.',
    workPlace: 'NINSH', freshVisit: '1000/=', bhaban: 'bld-3', room: '206', lift: 'Lift 1',
    slots: [{ days: [6, 1, 3], start: '20:00', end: '22:00', labelBn: 'রাত শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'NEUR', shift: 'Evening', nameEn: 'Dr. Md. Ashrafuzzaman Khan',
    specialtyEn: 'Neuromedicine Specialist', specialtyBn: 'নিউরোমেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS, MD (Neurology). Consultant. Dept. of Neurology, Neuromedicine Specialist.',
    workPlace: 'NINSH', freshVisit: '800/=', bhaban: 'bld-3', room: '206', lift: 'Lift 1',
    slots: [{ days: [0, 2, 4], start: '18:00', end: '20:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Neuro Surgery
  {
    deptCode: 'NSUR', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Md. Rashidul Hasan',
    specialtyEn: 'Brain & Spine Surgeon', specialtyBn: 'ব্রেইন ও স্পাইন সার্জন',
    degrees: 'MBBS, MS (Neurosurgery), Fellowship in Anterior Skull Base, WSBF (India). Assistant Professor, Dept. of Neurosurgery. BMDC Reg: A-35496',
    workPlace: 'DMCH', freshVisit: '1000/=', bhaban: 'bld-3', room: '204', lift: 'Lift 1',
    slots: [{ days: [0, 2], start: '17:00', end: '18:00', labelBn: 'রবি ও মঙ্গলবার', labelEn: 'Sun & Tue' }],
  },

  // Oncology
  {
    deptCode: 'ONC', shift: 'Evening', nameEn: 'Prof. Dr. M Sofiul Alam',
    specialtyEn: 'Clinical Oncology', specialtyBn: 'ক্যান্সার ও অনকোলজি বিশেষজ্ঞ',
    degrees: 'MBBS, DMRT',
    workPlace: 'MMCH', freshVisit: '1000/=', bhaban: 'bld-3', room: '207', lift: 'Lift 1',
    notesEn: 'Also available On Call', notesBn: 'অন-কল সুবিধা রয়েছে',
    slots: [{ days: [4, 5, 6], start: '18:00', end: '21:00', labelBn: 'বৃহঃ, শুক্র, শনি ও অন-কল', labelEn: 'Thu, Fri, Sat & On Call' }],
  },
  {
    deptCode: 'ONC', shift: 'Evening', nameEn: 'Dr. Md. Ashraful Alam',
    specialtyEn: 'Clinical Oncologist', specialtyBn: 'ক্লিনিক্যাল অনকোলজিস্ট',
    degrees: 'MBBS, BCS (Health), MD (Oncology), Clinical Oncologist',
    workPlace: 'IDH, Mohakhali, Dhaka', freshVisit: '700/=', bhaban: 'bld-1', room: '317', lift: 'Lift 2',
    slots: [{ days: [6, 1, 3], start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'ONC', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Ashrafur Rahman',
    specialtyEn: 'Surgical Oncologist', specialtyBn: 'সার্জিক্যাল অনকোলজিস্ট (ক্যান্সার সার্জন)',
    degrees: 'Surgical Oncologist, FCPS (Surgery), MS (Surgical Oncology), Assistant Professor (Surgery)',
    workPlace: 'NICRH', freshVisit: '800/=', bhaban: 'bld-3', room: '204', lift: 'Lift 1',
    notesEn: 'Friday & Govt. Holiday Closed', notesBn: 'শুক্রবার ও সরকারি ছুটির দিন বন্ধ',
    slots: [{ days: [6, 1, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Eye
  {
    deptCode: 'EYE', shift: 'Morning', nameEn: 'Prof. Dr. Md. Musharaf Hossain',
    specialtyEn: 'Glaucoma & Phaco Surgeon', specialtyBn: 'গ্লুকোমা ও ফ্যাকো সার্জন (চক্ষু)',
    degrees: 'MBBS, FCPS (Ophthalmology), MS (Ophthalmology), Glaucoma Fellow, Trained in Phaco. Professor & Head of Dept. Ophthalmology.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '308', lift: 'Lift 2',
    notesEn: '+ Prof. Dr. Utpal Kumar Kundo', notesBn: '+ অধ্যাপক ডা. উৎপল কুমার কুন্ডু',
    slots: [{ days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },

  // Orthopedics Surgery
  {
    deptCode: 'ORTH', shift: 'Morning', nameEn: 'Prof. Dr. Md. Mohiuddin',
    specialtyEn: 'Head, Dept. of Orthopedics (Hand & Hip)', specialtyBn: 'অর্থোপেডিক্স, হ্যান্ড ও হিপ সার্জন',
    degrees: 'MBBS, BCS (Health), MS (Ortho), FRCS (Glasgow), FACS (USA), Fellow-Hand and Microsurgery (India), Hip Surgery (Austria & America). Professor & Head.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-2', room: '210', lift: 'Lift 1',
    slots: [{ days: SAT_THU, start: '09:00', end: '13:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' }],
  },
  {
    deptCode: 'ORTH', shift: 'Morning & Evening', nameEn: 'Prof. Dr. Pervez Ahsan',
    specialtyEn: 'Hip, Knee Replacement & Arthroscopic Surgeon', specialtyBn: 'হিপ, নি রিপ্লেসমেন্ট ও আর্থ্রোস্কপিক সার্জন',
    degrees: 'MBBS, D-Ortho (DU), MS (Ortho Surgery), A.O. Trauma (India), Fellow Arthroscopy & Arthroplasty (Japan), Chief Consultant Arthroscopy & Arthroplasty.',
    workPlace: 'DCIMCH', freshVisit: 'M - 1000/= | E - 1000/=', bhaban: 'bld-2', room: '208', lift: 'Lift 1',
    slots: [
      { days: SAT_THU, start: '10:00', end: '13:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' },
      { days: SAT_THU, start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' },
    ],
  },
  {
    deptCode: 'ORTH', shift: 'Evening', nameEn: 'Prof. Dr. Md. Rezaul Karim Reza',
    specialtyEn: 'Spine & Orthopedic Surgeon', specialtyBn: 'স্পাইন ও অর্থোপেডিক সার্জন',
    degrees: 'MBBS, MS (Ortho), FACS (USA), Fellow Spinal Surgery (UK, Japan & Thailand), AOSPINE Scoliosis Course (India).',
    workPlace: 'NITOR', freshVisit: '1000/=', bhaban: 'bld-1', room: '306', lift: 'Lift 2',
    serialPhone: '01315895018',
    slots: [{ days: SAT_WED, start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'ORTH', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Asif Ahmed Kabir',
    specialtyEn: 'Hand, Trauma Plastic & Microsurgery', specialtyBn: 'অর্থোপেডিক, হ্যান্ড ও মাইক্রোসার্জারি বিশেষজ্ঞ',
    degrees: 'MBBS, MS (Ortho Surgery), NITOR. Fellow in Hand, Trauma Plastic & Microsurgery (India), Assistant Professor, Dept. of Orthopedics.',
    workPlace: 'Shahid Tajuddin', freshVisit: '800/=', bhaban: 'bld-1', room: '315', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '18:30', end: '20:30', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'ORTH', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Md. Aminul Haque Pathan',
    specialtyEn: 'Orthopedics & Arthroscopic Surgeon', specialtyBn: 'অর্থোপেডিক্স ও আর্থ্রোস্কপিক সার্জন',
    degrees: 'MBBS, MS (Ortho Surgery), FACS (USA). Fellow Arthroscopy & Arthroplasty (India), Associate Professor, Dept. of Ortho Surgery.',
    workPlace: 'NITOR', freshVisit: '1000/=', bhaban: 'bld-3', room: '208', lift: 'Lift 1',
    slots: [{ days: [6, 1, 3], start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'ORTH', shift: 'Evening', nameEn: 'Prof. Dr. Md. Faruque Quasem',
    specialtyEn: 'Trauma & Arthroplasty Surgeon', specialtyBn: 'ট্রমা ও আর্থ্রোপ্লাস্টি সার্জন',
    degrees: 'MBBS, MS (Ortho Surgery), A O Fellow, Professor, Dept. of Orthopedic Surgery. BMDC Reg: A-16245',
    workPlace: 'Police Hospital', freshVisit: '1000/=', bhaban: 'bld-1', room: '316', lift: 'Lift 2',
    slots: [{ days: [6, 0, 2, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Child / Paediatrics
  {
    deptCode: 'PED', shift: 'Morning & Evening', nameEn: 'Prof. Dr. Marium Begum',
    specialtyEn: 'Neonate, Infant & Child Specialist', specialtyBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, DCH, MD (Paediatrics), Professor & Head, Dept. of Paediatrics.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-2', room: '303', lift: 'Lift 2',
    serialPhone: '01710070691',
    slots: [
      { days: SAT_WED, start: '11:00', end: '13:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' },
      { days: SAT_THU, start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' },
    ],
  },
  {
    deptCode: 'PED', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Rubana Mahjabin (Asha)',
    specialtyEn: 'Neonate & Child Specialist', specialtyBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, MD (Paediatrics), Assistant Professor, Dept. of Paediatrics.',
    workPlace: 'DCIMCH', freshVisit: '500/=', bhaban: 'bld-3', room: '203', lift: 'Lift 1',
    slots: [
      { days: SAT_THU, start: '09:00', end: '13:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' },
      { days: SAT_THU, start: '19:30', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' },
    ],
  },
  {
    deptCode: 'PED', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Shamiha Seraj',
    specialtyEn: 'Neonate & Child Specialist', specialtyBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Paediatrics), Assistant Professor, Dept. of Paediatrics.',
    workPlace: 'DCIMCH', freshVisit: 'M - 500/= | E - 600/=', bhaban: 'bld-1', room: '302', lift: 'Lift 2',
    slots: [
      { days: SAT_THU, start: '09:00', end: '13:00', labelBn: 'সকাল শিফট (৫০০/=)', labelEn: 'Morning (500/=)' },
      { days: [6, 0, 2, 4], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট (৬০০/=)', labelEn: 'Evening (600/=)' },
    ],
  },
  {
    deptCode: 'PED', shift: 'Evening', nameEn: 'Prof. Dr. Helena Begum',
    specialtyEn: 'Neonate, Child & Paediatric Haematology', specialtyBn: 'নবজাতক, শিশু ও শিশু রক্তরোগ বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Paediatrics), Fellow Haematology (India, USA). Professor & Head, Dept. of Paediatrics.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '305', lift: 'Lift 2',
    serialPhone: '01707956311',
    slots: [{ days: SAT_THU, start: '14:00', end: '16:00', labelBn: 'দুপুর-বিকাল শিফট', labelEn: 'Afternoon Shift' }],
  },
  {
    deptCode: 'PED', shift: 'Evening', nameEn: 'Prof. Dr. Abu Tayab',
    specialtyEn: 'Neonate & Child Diseases Specialist', specialtyBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, DCH, MD (Paediatrics), Professor, Dept. of Paediatric Medicine.',
    workPlace: 'Dhaka Shisu Hospital', freshVisit: '1000/=', bhaban: 'bld-3', room: '210', lift: 'Lift 1',
    slots: [{ days: [6, 1, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'PED', shift: 'Evening', nameEn: 'Prof. Dr. Mirza Md. Ziaul Islam',
    specialtyEn: 'Neonate & Child Specialist', specialtyBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, MD (Paediatrics), Professor, Head of Dept. Paediatric Medicine.',
    workPlace: 'Dhaka Shisu Hospital', freshVisit: '1000/=', bhaban: 'bld-2', room: '206', lift: 'Lift 1',
    notesEn: 'On Call', notesBn: 'অন-কল',
    slots: [{ days: [6, 1, 3], start: '14:00', end: '16:00', labelBn: 'বিকাল (অন-কল)', labelEn: 'Afternoon (On Call)' }],
  },
  {
    deptCode: 'PED', shift: 'Evening', nameEn: 'Dr. Tahmida Ferdousi',
    specialtyEn: 'Neonate & Child Specialist', specialtyBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), FCPS (Paediatrics), Consultant, Dept. of Paediatrics',
    workPlace: 'ShSMCH', freshVisit: '600/=', bhaban: 'bld-1', room: '314', lift: 'Lift 2',
    slots: [{ days: [0, 2, 4], start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'PED', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Shayla Imam Kanta',
    specialtyEn: 'Paediatrics, Neonatology & Paediatric Neurology', specialtyBn: 'শিশু স্নায়ু ও বিকাশ বিশেষজ্ঞ',
    degrees: 'MBBS, MCPS, MD (Paediatrics), Associate Professor, Dept. of Paediatric Neuroscience & Child Development Center',
    workPlace: 'Dhaka Shisu Hospital', freshVisit: '1200/=', bhaban: 'bld-3', room: '205', lift: 'Lift 1',
    slots: [{ days: SAT_THU, start: '14:30', end: '17:00', labelBn: 'বিকাল শিফট', labelEn: 'Afternoon Shift' }],
  },
  {
    deptCode: 'PED', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Tania Ferdous',
    specialtyEn: 'Child Specialist', specialtyBn: 'শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, FCPS (Paediatrics), Assistant Professor, Dept. of Paediatrics',
    workPlace: '—', freshVisit: '700/=', bhaban: 'bld-1', room: '302', lift: 'Lift 2',
    slots: [{ days: [5], start: '09:00', end: '11:00', labelBn: 'শুক্রবার সকাল', labelEn: 'Friday Morning' }],
  },
  {
    deptCode: 'PED', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Md. Atikur Rahman',
    specialtyEn: 'Newborn & Child Disease Specialist', specialtyBn: 'নবজাতক ও শিশু রোগ বিশেষজ্ঞ',
    degrees: 'MBBS (Dhaka), CCD (BIRDEM), DCH (Child) - BSMMU, Assistant Professor – Department of Pediatrics',
    workPlace: 'IMCH', freshVisit: '600/=', bhaban: 'bld-1', room: '302', lift: 'Lift 2',
    notesEn: 'Closed on Tuesday', notesBn: 'মঙ্গলবার বন্ধ',
    slots: [{ days: [6, 0, 1, 3, 4], start: '17:00', end: '19:00', labelBn: 'বিকাল (মঙ্গলবার বন্ধ)', labelEn: 'Evening (Tue Closed)' }],
  },

  // Child Nephrology
  {
    deptCode: 'CNEP', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. A.N.M Saiful Hasan',
    specialtyEn: 'Child Nephrology & Child Specialist', specialtyBn: 'শিশু কিডনি রোগ বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), MD (Nephrology), Associate Professor, Dept. of Child Nephrology & Child Specialist',
    workPlace: '—', freshVisit: '700/=', bhaban: 'bld-1', room: '—', lift: 'Lift 2',
    slots: [{ days: [4, 5], start: '18:00', end: '20:00', labelBn: 'বৃহঃ ও শুক্রবার', labelEn: 'Thu & Fri Evening' }],
  },

  // Child Haematology & Oncology
  {
    deptCode: 'CHAE', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Manifa Afrin',
    specialtyEn: 'Pediatrics, Haematology & Oncology', specialtyBn: 'শিশু, রক্তরোগ ও এনআইসিইউ বিশেষজ্ঞ',
    degrees: 'MBBS, DCH, MD (Pediatric), Higher Training in PICU (India), Associate Professor, Dept. of Paediatrics. BMDC Reg: A-32719',
    workPlace: 'UMC, Dhaka', freshVisit: '800/=', bhaban: 'bld-1', room: '309', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CHAE', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Umme Nusrat Ara',
    specialtyEn: 'Paediatric Haematology & Oncology', specialtyBn: 'শিশু রক্তরোগ ও ক্যান্সার বিশেষজ্ঞ',
    degrees: 'MBBS, MD (Paediatric Haematology & Oncology), Assistant Professor. BMDC Reg: A-64844',
    workPlace: 'Dhaka Shisu Hospital (DCIMCH)', freshVisit: '700/=', bhaban: 'bld-1', room: '309', lift: 'Lift 2',
    slots: [
      { days: [5], start: '14:30', end: '15:30', labelBn: 'শুক্রবার দুপুর', labelEn: 'Friday Afternoon' },
      { days: [0, 2, 4], start: '14:00', end: '15:00', labelBn: 'রবি, মঙ্গল, বৃহঃ দুপুর', labelEn: 'Sun, Tue, Thu' },
    ],
  },

  // Paediatric Surgery
  {
    deptCode: 'PSUR', shift: 'Morning & Evening', nameEn: 'Assoc. Prof. Dr. Md. Shamsuzzaman Khan',
    specialtyEn: 'Paediatric Surgery', specialtyBn: 'শিশু সার্জারি বিশেষজ্ঞ',
    degrees: 'MBBS, MS (Paediatric Surgery), Associate Professor, Dept. of Paediatric Surgery.',
    workPlace: 'DCIMCH', freshVisit: '800/=', bhaban: 'bld-1', room: '320', lift: 'Lift 2',
    notesEn: 'Friday & Govt. Holiday Closed', notesBn: 'শুক্রবার ও সরকারি ছুটির দিন বন্ধ',
    slots: [
      { days: SAT_THU, start: '09:00', end: '13:30', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' },
      { days: [0, 2, 4], start: '17:00', end: '18:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' },
    ],
  },
  {
    deptCode: 'PSUR', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Samiul Hasan',
    specialtyEn: 'Pediatric Surgery & Pediatric Urology', specialtyBn: 'শিশু ও নবজাতক সার্জারি এবং ইউরোলজি বিশেষজ্ঞ',
    degrees: 'MBBS, MS (Pediatric Surgery), Associate Professor, Dept. of Pediatric and Neonatal Surgery.',
    workPlace: 'BD Shisu Hospital', freshVisit: '1000/=', bhaban: 'bld-3', room: '203', lift: 'Lift 1',
    slots: [{ days: SAT_THU, start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },

  // Plastic & Aesthetic Surgery
  {
    deptCode: 'PLAS', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. M. A. Hamid (Palash)',
    specialtyEn: 'Plastic, Burn & Cosmetic Surgery', specialtyBn: 'প্লাস্টিক, বার্ন ও কসমেটিক সার্জন',
    degrees: 'MBBS (DMC), BCS (Health), FCPS (Plastic Surgery), Fellowship in Microsurgery & Cancer Reconstruction (Japan).',
    workPlace: 'SHNI of Burn & Plastic Surgery', freshVisit: '700/=', bhaban: 'bld-1', room: '322', lift: 'Lift 2',
    slots: [{ days: [6, 0, 2, 3], start: '17:00', end: '20:00', labelBn: 'বিকাল-সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Psychiatry
  {
    deptCode: 'PSYC', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Rubaiyat Ferdush',
    specialtyEn: 'Psychiatry & Sexual Medicine', specialtyBn: 'মনোরোগ ও সেক্সুয়াল মেডিসিন বিশেষজ্ঞ',
    degrees: 'MBBS, MCPS, FCPS (Psychiatry), Special Training in Sexual Medicine (India), Assistant Professor, Dept. of Psychiatry.',
    workPlace: 'DCIMCH', freshVisit: 'M - 500/= | E - 1000/=', bhaban: 'bld-3', room: '202', lift: 'Lift 1',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট (৫০০/=)', labelEn: 'Morning (500/=)' },
      { days: [6, 1, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট (১০০০/=)', labelEn: 'Evening (1000/=)' },
    ],
  },

  // Chest Medicine
  {
    deptCode: 'CHES', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Md. Ruhul Alam Tarek',
    specialtyEn: 'Chest Diseases & Interventional Pulmonology', specialtyBn: 'বক্ষব্যাধি ও পালমোনোলজি বিশেষজ্ঞ',
    degrees: 'MBBS (Dhaka), BCS (Health), MD (Chest Diseases). Associate Professor, Dept of Respiratory Medicine.',
    workPlace: 'NIDCH', freshVisit: '1000/=', bhaban: 'bld-3', room: '205', lift: 'Lift 1',
    slots: [{ days: SAT_WED, start: '20:30', end: '21:30', labelBn: 'রাত শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CHES', shift: 'Evening', nameEn: 'Dr. Arefin Khan',
    specialtyEn: 'Chest, TB & Allergy Immunotherapy', specialtyBn: 'বক্ষব্যাধি, যক্ষ্মা ও এলার্জি বিশেষজ্ঞ',
    degrees: 'MBBS, BCS (Health), DTCD, FCCP (USA), Consultant, Dept. of Pulmonology, Trained in Allergy Immunotherapy (India).',
    workPlace: 'NIDCH', freshVisit: '700/=', bhaban: 'bld-1', room: '313', lift: 'Lift 2',
    slots: [{ days: [0, 2, 4], start: '20:00', end: '21:30', labelBn: 'রাত শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'CHES', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Md. Nazmul Islam',
    specialtyEn: 'Thoracic Surgery Specialist', specialtyBn: 'থোরাসিক সার্জারি বিশেষজ্ঞ (অন-কল)',
    degrees: 'MBBS, BCS, MS (Thoracic Surgery), Assistant Professor, Dept. of Thoracic Surgery.',
    workPlace: 'NIDCH', freshVisit: '700/=', bhaban: 'bld-1', room: '318', lift: 'Lift 2',
    notesEn: 'Available On Call', notesBn: 'অন-কল ভিত্তিতে উপস্থিত',
    slots: [{ days: SAT_THU, start: '18:00', end: '21:00', labelBn: 'অন-কল', labelEn: 'On Call' }],
  },

  // General Surgery
  {
    deptCode: 'SURG', shift: 'Morning', nameEn: 'Prof. Dr. A.B.M Abdul Matin',
    specialtyEn: 'General, Colorectal & Laparoscopic Surgeon', specialtyBn: 'জেনারেল, কলোরেক্টাল ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, FCPS (Surgery), Professor, Dept. of Surgery.',
    workPlace: 'DCIMCH', freshVisit: '1000/=', bhaban: 'bld-1', room: '303', lift: 'Lift 2',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট', labelEn: 'Morning Shift' },
      { days: [1, 2], start: '16:00', end: '18:00', labelBn: 'বিকাল (সোম ও মঙ্গল)', labelEn: 'Mon & Tue Afternoon' },
    ],
  },
  {
    deptCode: 'SURG', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Tasnim Binte Siddique',
    specialtyEn: 'General, Breast, Colorectal & Laparoscopy', specialtyBn: 'জেনারেল, ব্রেস্ট, কলোরেক্টাল ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, MS (Surgery), Assistant Professor, Dept. of Surgery.',
    workPlace: 'DCIMCH', freshVisit: '500/=', bhaban: 'bld-1', room: '315 / 210', lift: 'Lift 2 / Lift 1',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', bhaban: 'bld-1', room: '315', lift: 'Lift 2', labelBn: 'সকাল (ভবন ১, রুম ৩১৫)', labelEn: 'Morning (Bhaban 1, Room 315)' },
      { days: [6, 1, 3], start: '18:00', end: '20:00', bhaban: 'bld-2', room: '210', lift: 'Lift 1', labelBn: 'সন্ধ্যা (ভবন ২, রুম ২১০)', labelEn: 'Evening (Bhaban 2, Room 210)' },
    ],
  },
  {
    deptCode: 'SURG', shift: 'Morning & Evening', nameEn: 'Asst. Prof. Dr. Sadique Salehin',
    specialtyEn: 'General & Laparoscopic Surgery', specialtyBn: 'জেনারেল ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, BCS (Health), FCPS (Surgery), Consultant, Dept. of Surgery. BMDC No: A-49098',
    workPlace: 'ShSMCH', freshVisit: 'M - 500/= | E - 600/=', bhaban: 'bld-1', room: '318', lift: 'Lift 2',
    slots: [
      { days: SAT_THU, start: '09:00', end: '14:00', labelBn: 'সকাল শিফট (৫০০/=)', labelEn: 'Morning (500/=)' },
      { days: SAT_THU, start: '17:00', end: '20:30', labelBn: 'বিকাল-সন্ধ্যা (৬০০/=)', labelEn: 'Evening (600/=)' },
    ],
  },
  {
    deptCode: 'SURG', shift: 'Evening', nameEn: 'Prof. Dr. Syed Khalid Hasan',
    specialtyEn: 'General & Colorectal Surgery', specialtyBn: 'জেনারেল ও কলোরেক্টাল সার্জন',
    degrees: 'MBBS, MRCS (England), FCPS, FACS, Highly trained in Colorectal Surgery (Singapore), Professor, Dept. of Surgery',
    workPlace: 'Bangladesh Medical College & Hospital, Dhaka', freshVisit: '1000/=', bhaban: 'bld-2', room: '207', lift: 'Lift 1',
    notesEn: 'Closed on Fridays & Govt. Holidays', notesBn: 'শুক্রবার ও সরকারি ছুটির দিন বন্ধ',
    slots: [{ days: SAT_THU, start: '17:30', end: '20:00', labelBn: 'বিকাল-সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'SURG', shift: 'Evening', nameEn: 'Dr. A.S.M Farhad Ul Hasan',
    specialtyEn: 'General, Breast, Colorectal & Laparoscopy', specialtyBn: 'জেনারেল, ব্রেস্ট ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, BCS (Health), FCPS (Surgery), MS (Surgery), Consultant, Dept. of Surgery.',
    workPlace: 'ShSMCH', freshVisit: '700/=', bhaban: 'bld-4', room: '405', lift: 'Lift 3',
    slots: [{ days: [6, 0, 1, 3], start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Colorectal & Laparoscopy
  {
    deptCode: 'COLO', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Most. Bilkis Fatema',
    specialtyEn: 'Breast, Colorectal & Pelvic Floor Surgeon', specialtyBn: 'ব্রেস্ট, কলোরেক্টাল ও পেলভিক ফ্লোর সার্জন',
    degrees: 'MBBS, FCPS (Surgery), MCPS (Surgery), MS (Colorectal Surgery), Trained in Pelvic Floor Disorder (USA), BMDC Reg: A-38627',
    workPlace: 'DMC Hospital', freshVisit: '700/=', bhaban: 'bld-3', room: '301', lift: 'Lift 2',
    notesEn: 'Thursday emergency on-call 8:00 pm - 9:00 pm', notesBn: 'বৃহস্পতিবার রাত ৮-৯টা শুধুমাত্র জরুরি অন-কল',
    slots: [
      { days: [6, 1, 3], start: '17:00', end: '20:00', labelBn: 'শনি, সোম, বুধ সন্ধ্যা', labelEn: 'Sat, Mon, Wed Evening' },
      { days: [4], start: '20:00', end: '21:00', labelBn: 'বৃহঃ (জরুরি অন-কল)', labelEn: 'Thu (Emergency On Call)' },
    ],
  },
  {
    deptCode: 'COLO', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Fowzia Sultana',
    specialtyEn: 'Breast, Colorectal & Pelvic Floor', specialtyBn: 'জেনারেল, ব্রেস্ট ও কলোরেক্টাল সার্জন',
    degrees: 'MBBS, FCPS (Surgery), Assistant Professor, Dept. of Surgery.',
    workPlace: 'Delta Medical College & Hospital', freshVisit: '700/=', bhaban: 'bld-3', room: '310', lift: 'Lift 2',
    slots: [{ days: [0, 2], start: '18:00', end: '20:00', labelBn: 'রবি ও মঙ্গলবার', labelEn: 'Sun & Tue Evening' }],
  },
  {
    deptCode: 'COLO', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Krishna Pada Saha',
    specialtyEn: 'Laparoscopic, Colorectal & Cancer Surgeon', specialtyBn: 'ল্যাপারোস্কপিক, কলোরেক্টাল ও ক্যান্সার সার্জন',
    degrees: 'MBBS, BCS (Health), FCPS (Surgery), MS (Colorectal Surgery), FACS (USA), BMDC Reg: A-39758',
    workPlace: 'BSMMU PG Hospital', freshVisit: '700/=', bhaban: 'bld-3', room: '302', lift: 'Lift 2',
    slots: [{ days: SAT_WED, start: '18:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'COLO', shift: 'Evening', nameEn: 'Dr. Md. Nahid Reza (Ripon)',
    specialtyEn: 'General, Breast, Colorectal & Laparoscopy', specialtyBn: 'কলোরেক্টাল ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS, BCS (Health), MS (General Surgery), FCPS (Colorectal Surgery)',
    workPlace: '—', freshVisit: '600/=', bhaban: 'bld-3', room: '310', lift: 'Lift 2',
    slots: [{ days: [6, 1], start: '18:00', end: '20:00', labelBn: 'শনি ও সোমবার', labelEn: 'Sat & Mon Evening' }],
  },

  // Urology
  {
    deptCode: 'UROL', shift: 'Morning & Evening', nameEn: 'Prof. Dr. Shohrab Hossain Sourav',
    specialtyEn: 'Urology, Endourology & Andrologist', specialtyBn: 'ইউরোলজি, এন্ডোইউরোলজি ও এন্ড্রোলজিস্ট',
    degrees: 'MBBS, MS (Urology), WHO Fellow (Singapore, Malaysia), Professor & Head, Dept. of Urology. Chairman, ACKU.',
    workPlace: 'DCIMCH', freshVisit: '1200/=', bhaban: 'bld-2', room: '201', lift: 'Lift 1',
    serialPhone: '01306443133',
    slots: [
      { days: [1, 3], start: '10:00', end: '17:00', labelBn: 'সোম ও বুধবার সকাল-বিকাল', labelEn: 'Mon & Wed (10am–5pm)' },
      { days: [6, 4], start: '15:00', end: '20:00', labelBn: 'শনি ও বৃহস্পতিবার বিকাল-রাত', labelEn: 'Sat & Thu (3pm–8pm)' },
    ],
  },
  {
    deptCode: 'UROL', shift: 'Evening', nameEn: 'Prof. Dr. Md. Fazal Naser',
    specialtyEn: 'Urology, Renal Transplant & Andrologist', specialtyBn: 'ইউরোলজি ও রেনাল ট্রান্সপ্ল্যান্ট সার্জন',
    degrees: 'MBBS (DMC), FCPS (Surgery), MS (Urology), FRCS (Glasgow), MRCS (Edin), FACS (USA), WHO Fellow Urology & Renal Transplant.',
    workPlace: 'NIKDU', freshVisit: '1200/=', bhaban: 'bld-2', room: '202', lift: 'Lift 1',
    serialPhone: '01409967330',
    notesEn: 'Work Place: NIKDU · Fresh Visit: 1200/= · Alt Serial: 01314882833',
    notesBn: 'কর্মস্থল: NIKDU · ভিজিট: ১২০০/= · বিকল্প সিরিয়াল: 01314882833',
    slots: [{ days: [6, 0, 2, 3], start: '15:00', end: '19:00', labelBn: 'বিকাল-সন্ধ্যা শিফট', labelEn: 'Afternoon Shift' }],
  },
  {
    deptCode: 'UROL', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Mominul Haydar',
    specialtyEn: 'Urology', specialtyBn: 'ইউরোলজি বিশেষজ্ঞ',
    degrees: 'MBBS, MS (Urology)',
    workPlace: 'ShSMCH', freshVisit: '1000/=', bhaban: 'bld-2', room: '204', lift: 'Lift 1',
    slots: [{ days: SAT_THU, start: '17:00', end: '19:00', labelBn: 'বিকাল শিফট', labelEn: 'Evening Shift' }],
  },
  {
    deptCode: 'UROL', shift: 'Evening', nameEn: 'Asst. Prof. Dr. Roksana Afroj',
    specialtyEn: 'Urology, General & Laparoscopic Surgeon', specialtyBn: 'ইউরোলজি ও ল্যাপারোস্কপিক সার্জন',
    degrees: 'MBBS (Gold Medalist), BCS (Health), FCPS (Surgery), MS (Urology), Fellowship in Minimal Access Surgery (India).',
    workPlace: 'Police Hospital', freshVisit: '1000/=', bhaban: 'bld-2', room: '204', lift: 'Lift 1',
    serialPhone: '01973470844',
    slots: [
      { days: [6, 3], start: '18:00', end: '20:00', labelBn: 'শনি ও বুধবার সন্ধ্যা', labelEn: 'Sat & Wed (6–8pm)' },
      { days: [1, 4], start: '19:30', end: '21:30', labelBn: 'সোম ও বৃহঃ রাত', labelEn: 'Mon & Thu (7:30–9:30pm)' },
    ],
  },
  {
    deptCode: 'UROL', shift: 'Evening', nameEn: 'Dr. Shudip Kumar Dey',
    specialtyEn: 'Urology', specialtyBn: 'ইউরোলজি বিশেষজ্ঞ',
    degrees: 'MBBS, MS (Urology), Assistant Registrar (Urology), Sir Salimullah Medical College & Mitford Hospital, Reg. No – A-51358',
    workPlace: 'Sir SMCH', freshVisit: '1000/=', bhaban: 'bld-2', room: '204', lift: 'Lift 1',
    slots: [{ days: [6, 0, 2, 3], start: '15:00', end: '19:00', labelBn: 'বিকাল-সন্ধ্যা শিফট', labelEn: 'Afternoon Shift' }],
  },

  // Vascular Surgery
  {
    deptCode: 'VASC', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Anisuzzaman',
    specialtyEn: 'Vascular, Cardiac & Endovascular Specialist', specialtyBn: 'ভাস্কুলার, হার্ট ও এন্ডোভাস্কুলার সার্জন',
    degrees: 'MBBS (DMC), MS (BSMMU), FACS (USA), WHO Fellow (Delhi), BCS (Health). Associate Professor, Dept. of Cardiovascular Surgery.',
    workPlace: 'NICVD', freshVisit: '1000/=', bhaban: 'bld-1', room: '322', lift: 'Lift 2',
    slots: [{ days: SAT_THU, start: '19:00', end: '21:00', labelBn: 'সন্ধ্যা শিফট', labelEn: 'Evening Shift' }],
  },

  // Dental Surgery
  {
    deptCode: 'DENT', shift: 'Evening', nameEn: 'Assoc. Prof. Dr. Hasan Md. Rizvi',
    specialtyEn: 'Dentist & Orthodontics', specialtyBn: 'ডেন্টাল ও অর্থোডন্টিক্স সার্জন',
    degrees: 'BDS, BCS (Health), FCPS (Orthodontics), Associate Professor, Dept. of Orthodontics',
    workPlace: 'ShSMCH (DCIMCH)', freshVisit: '1000/=', bhaban: 'bld-4', room: '203', lift: 'Lift 1',
    slots: [{ days: SAT_THU, start: '17:00', end: '21:00', labelBn: 'বিকাল-রাত শিফট', labelEn: 'Evening Shift' }],
  },
];

function resolveTreatedConditions(raw: RawDoctorEntry): { bn: string; en: string } {
  if (raw.treatedConditionsBn && raw.treatedConditionsEn) {
    return { bn: raw.treatedConditionsBn, en: raw.treatedConditionsEn };
  }

  const spec = `${raw.specialtyEn} ${raw.degrees}`.toLowerCase();

  switch (raw.deptCode) {
    case 'CARD':
      if (spec.includes('electrophysiology') || spec.includes('pacing')) {
        return {
          bn: 'অনিয়মিত হৃদস্পন্দন (অ্যারিথমিয়া), পেসমেকার চেকআপ ও স্থাপন, বুক ব্যথা ও ধড়ফড় করা, হার্ট ব্লক, উচ্চ রক্তচাপ, হার্ট ফেইলিউর',
          en: 'Arrhythmia & Palpitations, Pacemaker & Cardiac Pacing, Heart Block, Chest Pain, Hypertension, Heart Failure',
        };
      }
      if (spec.includes('interventional')) {
        return {
          bn: 'হার্ট অ্যাটাক ও বুকে ব্যথা, করোনারি এনজিওগ্রাম ও রিং (স্টেন্ট) পরানো, হার্ট ব্লক, উচ্চ রক্তচাপ, হার্ট ফেইলিউর, ভাল্বের সমস্যা',
          en: 'Chest Pain & Heart Attack, Coronary Angiogram & Stenting, Heart Block, Hypertension, Heart Failure, Valve Disease',
        };
      }
      if (spec.includes('diabetology') || spec.includes('diabetes')) {
        return {
          bn: 'বুক ব্যথা ও হৃদরোগ, উচ্চ রক্তচাপ, কোলেস্টেরল, ডায়াবেটিস, বাতজ্বরজনিত হৃদরোগ, শ্বাসকষ্ট ও বুক ধড়ফড় করা',
          en: 'Chest Pain & Heart Disease, Hypertension, High Cholesterol, Diabetes, Rheumatic Heart Disease, Palpitations',
        };
      }
      return {
        bn: 'বুক ব্যথা, হার্ট ব্লক ও হার্ট অ্যাটাক, উচ্চ রক্তচাপ, বুক ধড়ফড় করা, হার্ট ফেইলিউর, শ্বাসকষ্ট, পা ফুলে যাওয়া, রক্তে চর্বি (কোলেস্টেরল) ও হৃদরোগ',
        en: 'Chest Pain, Heart Attack & Blockage, Hypertension, Palpitations, Heart Failure, Shortness of Breath, High Cholesterol',
      };

    case 'DERM':
      if (spec.includes('dermatosurgery')) {
        return {
          bn: 'চর্মরোগ, এলার্জি ও একজিমা, ত্বকের টিউমার বা আঁচিল অপসারণ (ডার্মাটোসার্জারি), ব্রণ ও দাগ, শ্বেতী, দাদ, খোসপাঁচড়া, ছত্রাক ও যৌন রোগ',
          en: 'Skin Allergy & Eczema, Dermatosurgery (Mole/Cyst/Wart Removal), Acne & Scars, Vitiligo, Fungal Infection, Scabies & Venereal Disease',
        };
      }
      if (spec.includes('laser')) {
        return {
          bn: 'ব্রণ ও মেছতা, চর্ম এলার্জি ও একজিমা, লেজার চিকিৎসা (ত্বক ও অবাঞ্ছিত লোম), চুল পড়া, খুশকি, নখ ও ছত্রাক সংক্রমণ, শ্বেতী ও যৌন রোগ',
          en: 'Acne & Melasma, Laser Skin Treatment, Skin Allergy & Eczema, Hair Fall & Dandruff, Fungal Nail/Skin Infection, Vitiligo & STD',
        };
      }
      return {
        bn: 'চর্মরোগ, এলার্জি, একজিমা ও সোরিয়াসিস, দাদ, খোসপাঁচড়া ও ছত্রাক সংক্রমণ, ব্রণ ও মেছতা, চুল পড়া, নখের রোগ ও যৌন রোগ',
        en: 'Skin Allergy, Eczema, Psoriasis, Ringworm & Fungal Infections, Scabies, Acne, Hair Loss, Nail Disorders & Venereal Diseases',
      };

    case 'ENDO':
      return {
        bn: 'ডায়াবেটিস (টাইপ ১ ও ২), থাইরয়েড (হাইপো/হাইপারথাইরয়েডিজম ও গলগণ্ড), গর্ভকালীন ডায়াবেটিস, হরমোনজনিত অনিয়মিত মাসিক ও পিসিওএস (PCOS), অতিরিক্ত ওজন, উচ্চতা না বাড়া ও বন্ধ্যাত্ব হরমোন',
        en: 'Diabetes, Thyroid & Goiter Disorders, Gestational Diabetes, PCOS & Hormonal Imbalance, Obesity, Growth & Pituitary Disorders',
      };

    case 'ENT':
      return {
        bn: 'কানে ব্যথা ও পুঁজ পড়া, কানে কম শোনা ও ভোঁ ভোঁ শব্দ, নাক বন্ধ ও পলিপ, সাইনোসাইটিস ও মাথা ব্যথা, টনসিল ও গলা ব্যথা, কণ্ঠস্বর পরিবর্তন, নাক ডাকা ও থাইরয়েড টিউমার সার্জারি',
        en: 'Ear Pain & Discharge, Hearing Loss & Tinnitus, Nasal Polyp & Sinusitis, Tonsillitis, Sore Throat & Hoarseness, Snoring, Head-Neck & Thyroid Surgery',
      };

    case 'HPB':
      return {
        bn: 'পিত্তথলি ও পিত্তনালীর পাথর, লিভার টিউমার ও ক্যান্সার, অগ্ন্যাশয়ের (প্যানক্রিয়াস) প্রদাহ ও টিউমার, জন্ডিস, লিভার ফোঁড়া ও ল্যাপারোস্কপিক সার্জারি',
        en: 'Gallbladder & Bile Duct Stones, Liver Tumor & Cancer, Pancreatic Diseases, Obstructive Jaundice, Liver Abscess & Hepatobiliary Surgery',
      };

    case 'GAST':
      return {
        bn: 'গ্যাস্ট্রিক ও আলসার, বুক জ্বালাপোড়া (GERD) ও অ্যাসিডিটি, আইবিএস (IBS) ও পেট ফাঁপা, দীর্ঘমেয়াদি ডায়রিয়া ও কোষ্ঠকাঠিন্য, ফ্যাটি লিভার, হেপাটাইটিস বি/সি ও জন্ডিস, রক্তবমি, এন্ডোস্কপি ও কোলনোস্কপি',
        en: 'Gastric Ulcer & Acid Reflux, IBS & Bloating, Chronic Diarrhea/Constipation, Fatty Liver, Hepatitis B/C & Jaundice, GI Bleeding, Endoscopy & Colonoscopy',
      };

    case 'GYN':
      if (spec.includes('oncology') || spec.includes('cancer')) {
        return {
          bn: 'জরায়ুমুখ ও ডিম্বাশয়ের ক্যান্সার, স্ত্রীরোগজনিত টিউমার ও সিস্ট, কলপোস্কপি ও ভায়া (VIA) পরীক্ষা, অনিয়মিত রক্তপাত, জরায়ু অপারেশন ও গাইনি সার্জারি',
          en: 'Cervical & Ovarian Cancer, Gynaecologic Tumors & Cysts, Colposcopy Screening, Abnormal Uterine Bleeding, Gynae Cancer Surgery',
        };
      }
      if (spec.includes('infertility') || spec.includes('ivf') || spec.includes('reproductive')) {
        return {
          bn: 'বন্ধ্যাত্ব (Infertility), আইভিএফ (IVF) ও আইইউআই (IUI), প্রজনন হরমোন চিকিৎসা, পিসিওএস (PCOS), ডিম্বাশয়ের সিস্ট, জরায়ুর টিউমার, ল্যাপারোস্কপিক ও হিস্টেরোস্কপিক সার্জারি, প্রসূতি ও ডেলিভারি',
          en: 'Infertility, IVF & IUI, Reproductive Hormones & PCOS, Ovarian Cyst, Fibroids, Laparoscopy & Hysteroscopy, Pregnancy & Delivery',
        };
      }
      if (spec.includes('hysteroscopy') || spec.includes('laparoscopic')) {
        return {
          bn: 'গর্ভাবস্থা ও ডেলিভারি (নরমাল/সিজারিয়ান), জরায়ু টিউমার ও ডিম্বাশয়ের সিস্ট, মাসিকের সমস্যা, তলপেটে ব্যথা, ল্যাপারোস্কপিক ও হিস্টেরোস্কপিক সার্জারি, বন্ধ্যাত্ব',
          en: 'Pregnancy & Childbirth, Uterine Fibroids & Ovarian Cyst, Menstrual Disorders, Pelvic Pain, Laparoscopic & Hysteroscopic Surgery, Infertility',
        };
      }
      return {
        bn: 'গর্ভবতী মায়ের চেকআপ ও প্রসবপূর্ব সেবা, নরমাল ও সিজারিয়ান ডেলিভারি, অনিয়মিত মাসিক, সাদাস্রাব ও সংক্রমণ, তলপেটে ব্যথা, জরায়ু টিউমার ও ডিম্বাশয়ের সিস্ট',
        en: 'Pregnancy & Antenatal Care, Normal & Cesarean Delivery, Menstrual Disorders, Leucorrhea & Pelvic Infections, Fibroids & Ovarian Cysts',
      };

    case 'HAEM':
      return {
        bn: 'রক্তশূন্যতা (অ্যানিমিয়া), থ্যালাসেমিয়া, ব্লাড ক্যান্সার (লিউকেমিয়া ও লিম্ফোমা), প্লেটলেট কমে যাওয়া ও রক্তক্ষরণজনিত সমস্যা, রক্ত জমাট বাঁধা রোগ ও বোন ম্যারো পরীক্ষা',
        en: 'Anemia, Thalassemia, Blood Cancers (Leukemia & Lymphoma), Low Platelets & Bleeding Disorders, Clotting Disorders & Bone Marrow Care',
      };

    case 'MED':
      if (spec.includes('rheumatology')) {
        return {
          bn: 'সব ধরনের জ্বর (ডেঙ্গু, টাইফয়েড), বাতব্যথা ও রিউমাটয়েড আর্থ্রাইটিস, ইউরিক অ্যাসিড, কোমর ও গিঁট ব্যথা, ডায়াবেটিস, উচ্চ রক্তচাপ ও অভ্যন্তরীণ মেডিসিন',
          en: 'Fever (Dengue, Typhoid), Rheumatoid Arthritis & Joint Pain, Gout/Uric Acid, Autoimmune Disorders, Diabetes, Hypertension & General Medicine',
        };
      }
      if (spec.includes('endocrinology')) {
        return {
          bn: 'ডায়াবেটিস, থাইরয়েড ও হরমোন সমস্যা, জ্বর, উচ্চ রক্তচাপ, শ্বাসকষ্ট ও গ্যাস্ট্রিক, দীর্ঘমেয়াদি ও প্যালিয়েটিভ মেডিসিন সেবা',
          en: 'Diabetes, Thyroid & Hormone Disorders, Fever, Hypertension, Asthma, Gastric & Palliative Medicine Care',
        };
      }
      if (spec.includes('cardiology')) {
        return {
          bn: 'জ্বর, বুক ব্যথা ও উচ্চ রক্তচাপ, ডায়াবেটিস, কোলেস্টেরল, শ্বাসকষ্ট, দুর্বলতা ও সাধারণ মেডিসিন রোগ',
          en: 'Fever, Chest Pain & Hypertension, Diabetes, Cholesterol, Breathing Difficulty & General Internal Medicine',
        };
      }
      if (spec.includes('critical care')) {
        return {
          bn: 'তীব্র জ্বর ও সংক্রমণ (সেপসিস), শ্বাসকষ্ট ও নিউমোনিয়া, জটিল আইসিইউ/ক্রিটিক্যাল রোগ, ডায়াবেটিস, উচ্চ রক্তচাপ ও অভ্যন্তরীণ মেডিসিন',
          en: 'Severe Fever & Sepsis, Pneumonia & Respiratory Distress, ICU/Critical Care, Diabetes, Hypertension & Internal Medicine',
        };
      }
      return {
        bn: 'সকল ধরনের জ্বর (ডেঙ্গু, টাইফয়েড, চিকুনগুনিয়া), ডায়াবেটিস, উচ্চ রক্তচাপ, হাঁপানি ও শ্বাসকষ্ট, গ্যাস্ট্রিক, জন্ডিস, রক্তস্বল্পতা, শরীর ব্যথা ও সাধারণ মেডিসিন',
        en: 'Fever (Dengue, Typhoid, Chikungunya), Diabetes, Hypertension, Asthma & Cough, Gastric, Jaundice, Anemia & General Internal Medicine',
      };

    case 'PHYS':
      return {
        bn: 'কোমর, ঘাড় ও হাঁটু ব্যথা, বাত ও আর্থ্রাইটিস, স্ট্রোক পরবর্তী প্যারালাইসিস পুনর্বাসন, হাড় ও মাংসপেশির আঘাত, স্লিপ ডিস্ক (PLID), ফ্রোজেন শোল্ডার ও ফিজিওথেরাপি',
        en: 'Back, Neck & Knee Pain, Arthritis, Post-Stroke Paralysis Rehab, Disc Prolapse (PLID), Frozen Shoulder, Sports Injury & Physiotherapy',
      };

    case 'NEPH':
      return {
        bn: 'কিডনি রোগ ও ক্রিয়েটিনিন বৃদ্ধি, দীর্ঘমেয়াদি কিডনি ফেইলিউর ও ডায়ালাইসিস, প্রস্রাবে প্রোটিন বা রক্ত যাওয়া, শরীর ফুলে যাওয়া, মূত্রনালীর সংক্রমণ (UTI), অনিয়ন্ত্রিত উচ্চ রক্তচাপ',
        en: 'Kidney Disease & High Creatinine, Chronic Kidney Failure & Dialysis, Protein/Blood in Urine, Body Swelling, UTI & Resistant Hypertension',
      };

    case 'CNEP':
      return {
        bn: 'শিশুদের কিডনি রোগ, নেফ্রোটিক সিনড্রোম (শরীর ও মুখ ফুলে যাওয়া), শিশুদের প্রস্রাবে ইনফেকশন (UTI), প্রস্রাবে রক্ত, জন্মগত কিডনি সমস্যা ও উচ্চ রক্তচাপ',
        en: 'Pediatric Kidney Disease, Nephrotic Syndrome (Swelling), Childhood UTI, Hematuria, Congenital Kidney Disorders & Hypertension',
      };

    case 'NEUR':
      return {
        bn: 'স্ট্রোক ও প্যারালাইসিস, তীব্র মাথা ব্যথা ও মাইগ্রেন, মাথা ঘোরা (ভার্টিগো), মৃগী রোগ (খিঁচুনি), হাত-পা ঝিনঝিন ও স্নায়ু দুর্বলতা, পারকিনসন, স্মৃতিশক্তি লোপ ও ঘাড়-কোমরের স্নায়ু ব্যথা',
        en: 'Stroke & Paralysis, Migraine & Headache, Vertigo/Dizziness, Epilepsy & Seizures, Neuropathy & Numbness, Parkinson’s, Memory & Nerve Disorders',
      };

    case 'NSUR':
      return {
        bn: 'ব্রেন টিউমার, মাথায় আঘাত ও রক্তক্ষরণ, স্ট্রোক অপারেশন, মেরুদণ্ডের হাড় সরে যাওয়া (PLID/স্পাইন সার্জারি), স্নায়ু ও স্কাল বেস সার্জারি',
        en: 'Brain Tumor, Head Injury & Brain Hemorrhage, Stroke Surgery, Spine & Disc Prolapse (PLID), Skull Base Neurosurgery',
      };

    case 'ONC':
      if (spec.includes('surgical')) {
        return {
          bn: 'স্তন ক্যান্সার ও টিউমার অপারেশন, পরিপাকতন্ত্র ও কোলন ক্যান্সার, মুখ ও গলার ক্যান্সার, নরম টিস্যু ও শরীরের যেকোনো টিউমার সার্জারি',
          en: 'Breast Cancer & Tumor Surgery, Colorectal & GI Cancer Surgery, Head-Neck Cancer, Soft Tissue Tumor Resection',
        };
      }
      return {
        bn: 'স্তন, ফুসফুস, পাকস্থলী, জরায়ু ও মুখগহ্বরের ক্যান্সার, কেমোথেরাপি, রেডিওথেরাপি পরামর্শ, টার্গেটেড থেরাপি ও ক্যান্সার ফলো-আপ',
        en: 'Breast, Lung, Stomach, Cervical & Oral Cancers, Chemotherapy, Radiotherapy Guidance, Targeted Therapy & Cancer Follow-up',
      };

    case 'EYE':
      return {
        bn: 'চোখের ছানি ও ফ্যাকো অপারেশন, গ্লুকোমা (চোখের চাপ বৃদ্ধি), চোখে ঝাপসা দেখা ও চশমার পাওয়ার পরীক্ষা, চোখ লাল হওয়া, এলার্জি, চোখের পানি পড়া ও ডায়াবেটিক রেটিনা পরীক্ষা',
        en: 'Cataract & Phaco Surgery, Glaucoma (High Eye Pressure), Blurred Vision & Refraction, Red Eye, Allergy, Watering & Diabetic Eye Screening',
      };

    case 'ORTH':
      if (spec.includes('spine')) {
        return {
          bn: 'মেরুদণ্ডের বাঁকা বা আঘাত (স্কোলিওসিস), কোমর ও ঘাড়ের ডিস্ক প্রোল্যাপ্স (PLID), স্পাইন সার্জারি, হাড় ভাঙা ও জয়েন্ট ব্যথা',
          en: 'Spine Injury & Scoliosis, Cervical/Lumbar Disc Prolapse (PLID), Spine Surgery, Fractures & Joint Disorders',
        };
      }
      if (spec.includes('hand') || spec.includes('microsurgery')) {
        return {
          bn: 'হাত ও আঙুলের আঘাত, রগ ও স্নায়ু কাটা (মাইক্রোসার্জারি), হাড় ভাঙা ও জোড়া লাগানো, জয়েন্ট ব্যথা ও প্লাস্টিক ট্রমা কেয়ার',
          en: 'Hand & Finger Trauma, Tendon & Nerve Repair (Microsurgery), Bone Fractures, Joint Pain & Orthopedic Trauma',
        };
      }
      if (spec.includes('hip') || spec.includes('knee') || spec.includes('arthroscop')) {
        return {
          bn: 'হাঁটু ও হিপ জয়েন্ট প্রতিস্থাপন (Replacement), লিগামেন্ট ও মেনিস্কাস ইনজুরি (আর্থ্রোস্কপি), হাড় ক্ষয় ও আর্থ্রাইটিস, হাড় ভাঙা',
          en: 'Hip & Knee Joint Replacement, ACL/Meniscus Tear (Arthroscopy), Osteoarthritis, Bone Fractures & Trauma',
        };
      }
      return {
        bn: 'হাড় ভাঙা ও দুর্ঘটনাজনিত আঘাত (ট্রমা), কোমর-ঘাড়-হাঁটু ব্যথা, বাত ও আর্থ্রাইটিস, ইউরিক অ্যাসিড ও হাড় ক্ষয়, লিগামেন্ট ইনজুরি, জয়েন্ট প্রতিস্থাপন ও অর্থোপেডিক সার্জারি',
        en: 'Bone Fractures & Trauma, Back, Neck & Knee Pain, Arthritis, Osteoporosis, Ligament Injury, Joint Replacement & Orthopedic Surgery',
      };

    case 'PED':
      if (spec.includes('neurology') || spec.includes('neuroscience')) {
        return {
          bn: 'শিশুদের খিঁচুনি ও মৃগী রোগ, শিশুর কথা বলা বা হাঁটায় দেরি, অটিজম ও বিকাশজনিত সমস্যা, সেরিব্রাল পালসি, শিশুদের মাথা ব্যথা ও স্নায়ুরোগ',
          en: 'Childhood Seizures & Epilepsy, Developmental Delay & Autism, Cerebral Palsy, Pediatric Headache & Nerve Disorders',
        };
      }
      if (spec.includes('haematology')) {
        return {
          bn: 'নবজাতক ও শিশুদের জ্বর, কাশি, ডায়রিয়া ও নিউমোনিয়া, শিশুদের রক্তশূন্যতা ও থ্যালাসেমিয়া, টিকা ও পুষ্টি পরামর্শ',
          en: 'Newborn & Child Fever, Pneumonia & Diarrhea, Pediatric Anemia & Thalassemia, Vaccination & Nutrition',
        };
      }
      return {
        bn: 'নবজাতকের জন্ডিস ও সংক্রমণ, শিশুদের জ্বর, সর্দি-কাশি, নিউমোনিয়া, ব্রঙ্কিওলাইটিস ও শ্বাসকষ্ট, ডায়রিয়া, বমি, কৃমি, খিঁচুনি, অপুষ্টি, ওজন না বাড়া ও শিশু টিকা',
        en: 'Newborn Jaundice & Care, Child Fever, Cough, Pneumonia, Bronchiolitis & Asthma, Diarrhea, Worms, Growth/Nutrition & Child Immunization',
      };

    case 'CHAE':
      return {
        bn: 'শিশুদের থ্যালাসেমিয়া ও রক্তশূন্যতা, শিশু ব্লাড ক্যান্সার (লিউকেমিয়া), প্লেটলেট ও রক্তক্ষরণ সমস্যা, এনআইসিইউ/পিআইসিইউ পরবর্তী শিশু রোগ',
        en: 'Pediatric Thalassemia & Anemia, Childhood Leukemia/Cancer, Platelet & Bleeding Disorders, PICU & Pediatric Blood Care',
      };

    case 'PSUR':
      if (spec.includes('urology')) {
        return {
          bn: 'নবজাতক ও শিশুদের জন্মগত ত্রুটি সার্জারি, শিশুদের হার্নিয়া, হাইড্রোসিল ও অণ্ডকোষের সমস্যা, শিশু মূত্রনালী ও কিডনির সার্জারি, খৎনা ও অ্যাপেনডিক্স',
          en: 'Pediatric Congenital Defects, Child Hernia, Hydrocele & Undescended Testis, Pediatric Urology Surgery, Appendicitis & Circumcision',
        };
      }
      return {
        bn: 'নবজাতক ও শিশুদের জন্মগত ত্রুটি, শিশুদের হার্নিয়া, হাইড্রোসিল, অ্যাপেনডিসাইটিস, খৎনা, পেটের টিউমার ও জরুরি শিশু সার্জারি',
        en: 'Neonatal & Congenital Surgery, Child Hernia, Hydrocele, Appendicitis, Circumcision, Pediatric Tumors & General Child Surgery',
      };

    case 'PLAS':
      return {
        bn: 'পোড়া রোগী ও পোড়াজনিত চামড়া টান (কনট্র্যাকচার), ঠোঁট কাটা ও তালু কাটা, ক্ষত ও ঘা পুনর্গঠন, কাটা দাগ ও কেলয়েড, কসমেটিক ও মাইক্রোসার্জারি',
        en: 'Burn Injury & Contracture Release, Cleft Lip & Palate, Scar/Keloid Revision, Wound Reconstruction & Cosmetic Surgery',
      };

    case 'PSYC':
      return {
        bn: 'বিষণ্নতা (ডিপ্রেশন) ও দুশ্চিন্তা (অ্যাংজাইটি), ঘুমের সমস্যা (অনিদ্রা), শুচিবাই (OCD), প্যানিক অ্যাটাক, মাইগ্রেন/টেনশন, মাদকাসক্তি ও মানসিক চাপ, দাম্পত্য ও সেক্সুয়াল মেডিসিন',
        en: 'Depression & Anxiety, Insomnia & Sleep Disorders, OCD & Panic Attacks, Addiction & Stress, Sexual Medicine & Behavioral Health',
      };

    case 'CHES':
      if (spec.includes('thoracic')) {
        return {
          bn: 'ফুসফুসে পানি বা পুঁজ জমা, বুকের টিউমার ও ফুসফুস ক্যান্সার সার্জারি, বুকে আঘাত, প্লিউরাল ইফিউশন ও থোরাসিক সার্জারি',
          en: 'Pleural Effusion & Empyema, Lung Tumor & Thoracic Cancer Surgery, Chest Trauma & Cardiothoracic Procedures',
        };
      }
      if (spec.includes('allergy')) {
        return {
          bn: 'অ্যাজমা (হাঁপানি) ও শ্বাসকষ্ট, দীর্ঘমেয়াদি কাশি, যক্ষ্মা (TB), সিওপিডি (COPD), ফুসফুস সংক্রমণ এবং নাক-চর্ম-শ্বাসতন্ত্রের এলার্জি ইমিউনোথেরাপি',
          en: 'Asthma & Wheezing, Chronic Cough, Tuberculosis (TB), COPD, Lung Infections & Allergy Immunotherapy',
        };
      }
      return {
        bn: 'হাঁপানি (অ্যাজমা) ও শ্বাসকষ্ট, সিওপিডি (COPD), নিউমোনিয়া, ব্রঙ্কাইটিস, যক্ষ্মা (TB), ফুসফুসে পানি জমা, দীর্ঘমেয়াদি কাশি, নাক ডাকা ও ঘুমের শ্বাসরোগ',
        en: 'Asthma & Breathlessness, COPD, Pneumonia, Bronchitis, Tuberculosis (TB), Pleural Effusion, Chronic Cough & Sleep Apnea',
      };

    case 'SURG':
      return {
        bn: 'পিত্তথলির পাথর (ল্যাপারোস্কপি), হার্নিয়া ও হাইড্রোসিল, অ্যাপেনডিসাইটিস, স্তনের চাকা বা টিউমার, ফোঁড়া, সিস্ট ও শরীরের বিভিন্ন টিউমার, পাইলস-ফিস্টুলা সার্জারি',
        en: 'Gallbladder Stones (Laparoscopy), Hernia & Hydrocele, Appendicitis, Breast Lump, Abscess & Tumor Excision, Piles & Fistula',
      };

    case 'COLO':
      return {
        bn: 'পাইলস (অর্শ), এনাল ফিশার ও ফিস্টুলা, মলদ্বারে রক্তপাত ও ব্যথা, কোষ্ঠকাঠিন্য, কোলন ও রেকটাম টিউমার/ক্যান্সার, পেলভিক ফ্লোর সমস্যা, স্তন ও ল্যাপারোস্কপিক সার্জারি',
        en: 'Piles (Hemorrhoids), Anal Fissure & Fistula, Rectal Bleeding, Chronic Constipation, Colorectal Cancer, Pelvic Floor Disorders, Breast & Laparoscopy',
      };

    case 'UROL':
      if (spec.includes('transplant')) {
        return {
          bn: 'কিডনি ও মূত্রনালীর পাথর (লেজার/এন্ডোইউরোলজি), প্রোস্টেট বড় হওয়া, প্রস্রাব আটকে যাওয়া বা জ্বালাপোড়া, কিডনি প্রতিস্থাপন ও পুরুষ বন্ধ্যাত্ব/যৌন স্বাস্থ্য',
          en: 'Kidney & Ureteric Stones (Endourology), Prostate Enlargement, Urinary Obstruction/UTI, Renal Transplant & Male Andrology',
        };
      }
      return {
        bn: 'কিডনি, মূত্রনালী ও মূত্রথলির পাথর, প্রোস্টেট সমস্যা, ঘনঘন প্রস্রাব বা জ্বালাপোড়া, প্রস্রাবে রক্ত, অণ্ডকোষের ব্যথা/ফোলা, পুরুষ বন্ধ্যাত্ব ও এন্ডোইউরোলজি সার্জারি',
        en: 'Kidney, Ureter & Bladder Stones, Prostate Disorders, Urinary Tract Symptoms, Hematuria, Male Infertility & Endourology',
      };

    case 'VASC':
      return {
        bn: 'পায়ে আঁকাবাঁকা শিরা ফুলে যাওয়া (ভেরিকোজ ভেইন), হাত-পায়ের রক্তনালী ব্লক, ডায়াবেটিক পায়ের ক্ষত, ডায়ালাইসিস ফিস্টুলা (AVF) ও হার্ট-রক্তনালী সার্জারি',
        en: 'Varicose Veins, Peripheral Arterial Blockage, Diabetic Foot Vascular Care, Dialysis AV Fistula & Endovascular Surgery',
      };

    case 'DENT':
      return {
        bn: 'আঁকাবাঁকা দাঁত সোজা করা (ব্রেসেস ও অর্থোডন্টিক্স), দাঁতে ব্যথা ও শিরশির করা, মাড়ি ফোলা ও রক্তপাত, আক্কেল দাঁত ও রুট ক্যানাল চিকিৎসা, স্কেলিং ও ক্যাভিটি ফিলিং',
        en: 'Braces & Orthodontics, Jaw Alignment, Toothache & Root Canal, Gum Disease, Wisdom Tooth, Scaling & Oral Surgery',
      };

    default:
      return {
        bn: 'বিশেষায়িত রোগ নির্ণয় ও পরামর্শ',
        en: 'Specialized Consultation & Clinical Care',
      };
  }
}

export function buildRealDcimchCatalog(): {
  departments: Department[];
  specialists: Specialist[];
  buildings: Building[];
  chambers: Chamber[];
  serialContacts: SerialContact[];
  doctors: Doctor[];
  weeklySchedules: WeeklySchedule[];
} {
  const specialists: Specialist[] = [];
  const specMap = new Map<string, Specialist>();
  const doctors: Doctor[] = [];
  const weeklySchedules: WeeklySchedule[] = [];
  const chambersMap = new Map<string, Chamber>();

  RAW_DOCTORS.forEach((raw, idx) => {
    const dept = REAL_DEPARTMENTS.find((d) => d.code === raw.deptCode)!;
    const specKey = `${dept.id}::${raw.specialtyEn}`;
    let spec = specMap.get(specKey);
    if (!spec) {
      spec = {
        id: `spec-${specialists.length + 1}`,
        departmentId: dept.id,
        titleBn: raw.specialtyBn || raw.specialtyEn,
        titleEn: raw.specialtyEn,
      };
      specMap.set(specKey, spec);
      specialists.push(spec);
    }

    const docId = `doc-${idx + 1}`;
    const docCode = `DCIM-${String(101 + idx)}`;
    const serialPhone = raw.serialPhone || DEPT_PHONE_MAP[raw.deptCode] || HOTLINE_NUMBER;

    // Extract clean designation from degrees or name prefix
    let designationEn = 'Consultant';
    let designationBn = 'কনসালটেন্ট';
    if (raw.nameEn.startsWith('Prof.')) {
      designationEn = 'Professor';
      designationBn = 'অধ্যাপক';
    } else if (raw.nameEn.startsWith('Assoc. Prof.')) {
      designationEn = 'Associate Professor';
      designationBn = 'সহযোগী অধ্যাপক';
    } else if (raw.nameEn.startsWith('Asst. Prof.')) {
      designationEn = 'Assistant Professor';
      designationBn = 'সহকারী অধ্যাপক';
    }

    const treated = resolveTreatedConditions(raw);

    doctors.push({
      id: docId,
      doctorCode: docCode,
      nameBn: raw.nameBn || raw.nameEn,
      nameEn: raw.nameEn,
      photoUrl: '',
      departmentId: dept.id,
      specialistId: spec.id,
      degrees: raw.degrees,
      designationBn,
      designationEn,
      experienceYears: raw.nameEn.startsWith('Prof.') ? 20 : raw.nameEn.startsWith('Assoc.') ? 14 : 10,
      buildingId: raw.bhaban,
      floor: raw.lift,
      roomNumber: raw.room,
      liftLevel: raw.lift,
      workPlace: raw.workPlace,
      freshVisitFee: raw.freshVisit,
      shiftLabel: raw.shift,
      serialPhone,
      advanceSerialAvailable: true,
      sameDaySerialAvailable: true,
      walkInSerialAvailable: true,
      isActive: true,
      treatedConditionsBn: treated.bn,
      treatedConditionsEn: treated.en,
      notesBn: raw.notesBn || '',
      notesEn: raw.notesEn || '',
    });

    raw.slots.forEach((slot, sIdx) => {
      const bldId = slot.bhaban || raw.bhaban;
      const lift = slot.lift || raw.lift;
      const room = slot.room || raw.room;

      const chKey = `${bldId}|${lift}|${room}`;
      if (!chambersMap.has(chKey) && room && room !== '—') {
        chambersMap.set(chKey, {
          id: `ch-${chambersMap.size + 1}`,
          buildingId: bldId,
          floor: lift,
          roomNumber: room,
          labelBn: `রুম ${room} (${lift})`,
          labelEn: `Room ${room} (${lift})`,
        });
      }

      slot.days.forEach((dayIdx) => {
        weeklySchedules.push({
          id: `ws-${docId}-${sIdx}-${dayIdx}`,
          doctorId: docId,
          chamberLabelBn: slot.labelBn,
          chamberLabelEn: slot.labelEn,
          buildingId: bldId,
          floor: lift,
          roomNumber: room,
          dayOfWeek: dayIdx,
          startTime: slot.start,
          endTime: slot.end,
          validFrom: '2026-01-01',
          validUntil: '2028-12-31',
          isActive: true,
        });
      });
    });
  });

  const deptIdsWithDoctors = new Set(doctors.map((d) => d.departmentId));
  const departments = REAL_DEPARTMENTS.filter((d) => deptIdsWithDoctors.has(d.id));
  const deptPriorityMap = new Map(departments.map((d, i) => [d.id, i]));

  doctors.sort((a, b) => {
    const pa = deptPriorityMap.get(a.departmentId) ?? 999;
    const pb = deptPriorityMap.get(b.departmentId) ?? 999;
    if (pa !== pb) return pa - pb;
    return a.id.localeCompare(b.id, undefined, { numeric: true });
  });

  return {
    departments,
    specialists,
    buildings: REAL_BUILDINGS,
    chambers: Array.from(chambersMap.values()),
    serialContacts: REAL_SERIAL_CONTACTS,
    doctors,
    weeklySchedules,
  };
}
