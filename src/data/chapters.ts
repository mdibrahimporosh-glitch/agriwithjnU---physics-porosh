import type { ChapterMeta, ExamFocus, PriorityTier } from '../types/physics';

export const CHAPTERS: ChapterMeta[] = [
  {
    id: 'magnetism',
    nameBn: 'চৌম্বক ক্রিয়া ও চৌম্বকত্ব',
    nameEn: 'Magnetic Effects & Magnetism',
    paperInfo: '২য় পত্র, অধ্যায় ৪',
    examHighlight: 'জবি ৭টি + কৃষি ৩টি = ১০টি প্রশ্ন',
    typeCount: 5,
    shortDesc:
      'চৌম্বক বল, হিস্টেরেসিস লুপ ও প্রবণতা, ভূ-চৌম্বকত্ব (বিনতি কোণ শর্টকাট), স্বকীয় আবেশ একক ও বায়োট-স্যাভার্ট সূত্র।',
  },
  {
    id: 'periodic_motion',
    nameBn: 'পর্যায়বৃত্ত গতি',
    nameEn: 'Periodic Motion',
    paperInfo: '১ম পত্র, অধ্যায় ৮',
    examHighlight: 'জবি ৬টি + কৃষি ৭টি = ১৩টি প্রশ্ন',
    typeCount: 6,
    shortDesc:
      'SHM শক্তি, সমীকরণ থেকে f-A-v-a, সেকেন্ড দোলক ও দোলনসংখ্যা শর্টকাট, ব্যবকলনীয় সমীকরণ, স্প্রিং সমবায় ও SHM লেখচিত্র।',
  },
  {
    id: 'ideal_gas',
    nameBn: 'আদর্শ গ্যাস',
    nameEn: 'Ideal Gas & Kinetic Theory',
    paperInfo: '১ম পত্র, অধ্যায় ১০',
    examHighlight: 'জবি ৬টি + কৃষি ৭টি = ১৩টি প্রশ্ন',
    typeCount: 6,
    shortDesc:
      'বয়েল-চার্লস-চাপের সূত্র (সেলসিয়াস ফাঁদ), মূল গড় বর্গ বেগ বেঞ্চমার্ক, গ্যাসের চাপ, গড় মুক্ত পথ, আর্দ্রতামিতি ও গতিশক্তি-R।',
  },
  {
    id: 'matter_properties',
    nameBn: 'পদার্থের গাঠনিক ধর্ম',
    nameEn: 'Structural Properties of Matter',
    paperInfo: '১ম পত্র, অধ্যায় ৭',
    examHighlight: 'জবি ৫টি + কৃষি ৫টি = ১০টি প্রশ্ন',
    typeCount: 6,
    shortDesc:
      'ইয়ং-পয়সনের মাত্রা/GPa/আইসোট্রপিক, সান্দ্রতা, সংসক্তি-আসঞ্জন-স্পর্শকোণ, পৃষ্ঠটান, স্টোকস ও ইয়ং বিকৃতি-কৃতকাজ ম্যাথ।',
  },
  {
    id: 'physical_optics',
    nameBn: 'ভৌত আলোকবিজ্ঞান',
    nameEn: 'Physical Optics',
    paperInfo: '২য় পত্র, অধ্যায় ৭',
    examHighlight: 'জবি ৫টি + কৃষি ৩টি = ৮টি প্রশ্ন',
    typeCount: 5,
    shortDesc:
      'দশা-পথ পার্থক্য ১-সেকেন্ড হ্যাক, ইয়ং দ্বি-চির বনাম অপবর্তন, আলোর তরঙ্গ তত্ত্ব, তড়িৎচৌম্বকীয় বর্ণালি ও ব্রুস্টার।',
  },
  {
    id: 'semiconductor',
    nameBn: 'সেমিকন্ডাক্টর ও ইলেকট্রনিক্স',
    nameEn: 'Semiconductor & Electronics',
    paperInfo: '২য় পত্র, অধ্যায় ১০',
    examHighlight: 'জবি ৫টি + কৃষি ৫টি = ১০টি প্রশ্ন',
    typeCount: 6,
    shortDesc:
      'বিশুদ্ধ-বহির্জাত ডোপিং (SiAs ফাঁদ), তাপমাত্রায় রোধ, বাইনারি-হেক্সাডেসিমেল, CE ট্রানজিস্টর, ডায়োড ও গতীয় রোধ-ক্ষমতা ম্যাথ।',
  },
  {
    id: 'vector',
    nameBn: 'ভেক্টর',
    nameEn: 'Vector',
    paperInfo: '১ম পত্র, অধ্যায় ২',
    examHighlight: 'জবি (২৫-২৬, ২৪-২৫) + কৃষি কমন টপিক',
    typeCount: 5,
    shortDesc:
      'ডট-ক্রস গুণন ও একক ভেক্টর, লব্ধি-কোণ শর্টকাট, নদী-নৌকা ও বৃষ্টি-ছাতা, লম্ব অভিক্ষেপ-ক্ষেত্রফল এবং গ্রেডিয়েন্ট-ডাইভারজেন্স-কার্ল।',
  },
  {
    id: 'newtonian_mechanics',
    nameBn: 'নিউটনীয় বলবিদ্যা',
    nameEn: 'Newtonian Mechanics',
    paperInfo: '১ম পত্র, অধ্যায় ৪',
    examHighlight: 'জবি (২৫-২৬, ২৪-২৫) + কৃষি (২৪-২৫, ২১-২২)',
    typeCount: 6,
    shortDesc:
      '৩ডি ভেক্টর বল থেকে ত্বরণ, কৌণিক বেগ ও ঘড়ির কাঁটা ৭২০:৬০:১, কেন্দ্রমুখী বল ও ব্যাংকিং, জড়তার ভ্রামক, টর্ক-L ও ভরবেগ সংরক্ষণ।',
  },
  {
    id: 'work_energy_power',
    nameBn: 'কাজ, শক্তি ও ক্ষমতা',
    nameEn: 'Work, Energy & Power',
    paperInfo: '১ম পত্র, অধ্যায় ৫',
    examHighlight: 'জবি (২৫-২৬, ২৪-২৫) + কৃষি (২৪-২৫, ২১-২২)',
    typeCount: 5,
    shortDesc:
      'পাম্প-মোটর ক্ষমতা ও কর্মদক্ষতা, পড়ন্ত বস্তুর Ek=nEp শর্টকাট, কাজের অভিকর্ষীয় একক ও স্প্রিং, Ek-p শতকরা হ্যাক ও বুলেট-তক্তা।',
  },
  {
    id: 'thermodynamics',
    nameBn: 'তাপগতিবিদ্যা',
    nameEn: 'Thermodynamics',
    paperInfo: '২য় পত্র, অধ্যায় ১',
    examHighlight: 'জবি (২৫-২৬) + কৃষি (২৪-২৫, ২১-২২)',
    typeCount: 5,
    shortDesc:
      'তাপমাত্রা স্কেল ও ΔF=1.8ΔC, ১ম সূত্র-রুদ্ধতাপীয়-γ মান, কার্নো ইঞ্জিনের দক্ষতা, এনট্রপি ও রেফ্রিজারেটর COP।',
  },
  {
    id: 'current_electricity',
    nameBn: 'চল তড়িৎ',
    nameEn: 'Current Electricity',
    paperInfo: '২য় পত্র, অধ্যায় ৩',
    examHighlight: 'জবি (২৫-২৬) + কৃষি (২৪-২৫, ২১-২২)',
    typeCount: 6,
    shortDesc:
      'রোধ ও ব্যাস-দৈর্ঘ্য অনুপাত, কোষের অভ্যন্তরীণ রোধ r, কার্বন রোধক কালার কোড, বিদ্যুৎ বিল kWh ও বাল্ব, শান্ট-মিটার ব্রিজ এবং কির্শফ।',
  },
  {
    id: 'gravitation',
    nameBn: 'মহাকর্ষ ও অভিকর্ষ',
    nameEn: 'Gravitation & Gravity',
    paperInfo: '১ম পত্র, অধ্যায় ৬',
    examHighlight: 'জবি ৮ + কৃষি ৬ + জাবি ৫০ = ৬৪টি প্রশ্ন',
    typeCount: 5,
    shortDesc:
      'উচ্চতা-গভীরতায় g শর্টকাট, মুক্তিবেগ ও পতন বেগ, কেপলারের সূত্র ও কৃত্রিম উপগ্রহ, মহাকর্ষীয় প্রাবল্য-বিভব এবং ভূ-স্থির উপগ্রহ।',
  },
  {
    id: 'geometric_optics',
    nameBn: 'জ্যামিতিক আলোকবিজ্ঞান',
    nameEn: 'Geometric Optics',
    paperInfo: '২য় পত্র, অধ্যায় ৬',
    examHighlight: 'জবি ৫ + কৃষি ৭ + জাবি ৫০ = ৬২টি প্রশ্ন',
    typeCount: 6,
    shortDesc:
      'লেন্সের ক্ষমতা ও তুল্য ফোকাস, বিবর্ধন শর্টকাট, প্রতিসরণাঙ্ক-বেগ-আপাত গভীরতা, প্রিজম বিচ্যুতি, সংকট কোণ ও চোখের ত্রুটি-দূরবীক্ষণ।',
  },
  {
    id: 'static_electricity',
    nameBn: 'স্থির তড়িৎ',
    nameEn: 'Static Electricity',
    paperInfo: '২য় পত্র, অধ্যায় ২',
    examHighlight: 'জবি ৩ + কৃষি ৫ + জাবি ৫২ = ৬০টি প্রশ্ন',
    typeCount: 5,
    shortDesc:
      'কুলম্বের সূত্র ও শূন্য প্রাবল্য বিন্দু, বহু-চার্জের কেন্দ্রে শূন্য বিভব, ধারক সমবায় ও Q=CV, সঞ্চিত শক্তি ও গাউসের ফ্লাস্ক।',
  },
  {
    id: 'nuclear_physics',
    nameBn: 'পরমাণু ও নিউক্লিয়ার পদার্থবিজ্ঞান',
    nameEn: 'Atomic & Nuclear Physics',
    paperInfo: '২য় পত্র, অধ্যায় ৯',
    examHighlight: 'জবি ১১ + কৃষি ৯ + জাবি ৩৯ = ৫৯টি প্রশ্ন',
    typeCount: 6,
    shortDesc:
      'অর্ধায়ু ও গড় আয়ু শর্টকাট, বোর মডেল ব্যাসার্ধ-বেগ-শক্তি, ভরত্রুটি ও a.m.u., আইসোটোপ-আইসোটোন, কুরি-বেকেরেল ও ফিশন-ফিউশন।',
  },
  {
    id: 'modern_physics',
    nameBn: 'আধুনিক পদার্থবিজ্ঞানের সূচনা',
    nameEn: 'Introduction to Modern Physics',
    paperInfo: '২য় পত্র, অধ্যায় ৮',
    examHighlight: 'জবি ৬ + কৃষি ২ + জাবি ৪৫ = ৫৩টি প্রশ্ন',
    typeCount: 5,
    shortDesc:
      'আপেক্ষিকতা ট্রিপলেট হ্যাক, ভর-শক্তি ও ফোটন 1240/λ, আলোক-তড়িৎ ক্রিয়া, ডি-ব্রগলি-কম্পটন-অনিশ্চয়তা ও এক্স-রে।',
  },
];

export const TIER_LABELS: Record<PriorityTier, string> = {
  high: 'সর্বোচ্চ',
  medium: 'মাঝারি',
  low: 'কম',
};

export const EXAM_FOCUS_LABELS: Record<ExamFocus, string> = {
  both: 'জবি + কৃষি কমন',
  jnu: 'জবি',
  agri: 'কৃষি গুচ্ছ',
};

const BN_DIGITS = ['০', '১', '২', '৩', '৪', '৫', '৬', '৭', '৮', '৯'];

export function toBnDigits(input: number | string): string {
  return String(input).replace(/\d/g, (d) => BN_DIGITS[Number(d)] ?? d);
}
