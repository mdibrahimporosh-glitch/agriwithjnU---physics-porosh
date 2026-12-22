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
