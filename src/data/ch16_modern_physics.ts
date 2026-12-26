import type { PhysicsTypeItem } from '../types/physics';

export const CH16_MODERN_PHYSICS: PhysicsTypeItem[] = [
  {
    id: 84,
    chapterId: 'modern_physics',
    title: 'আপেক্ষিকতা — দৈর্ঘ্য সংকোচন, কাল দীর্ঘায়ন ও ভর বৃদ্ধি (ট্রিপলেট হ্যাক!)',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JU A 25-26 Set M, J (৯টি MCQ)', 'JnU A', 'AGRI GST'],
    speedShortcut:
      'লরেন্টজ ফ্যাক্টর $\\sqrt{1 - v^2/c^2}$ মুখস্থ টেবিল: $v = 0.6c \\to 0.8$, $v = 0.8c \\to 0.6$, $v = 0.866c$ ($\\frac{\\sqrt{3}}{2}c$) $\\to 0.5$ ($\\gamma = 2$, অর্থাৎ সময় দ্বিগুণ/দৈর্ঘ্য অর্ধেক/ভর দ্বিগুণ)! দৈর্ঘ্য কমে ($L = L_0\\sqrt{1-v^2/c^2}$), কিন্তু সময় ও ভর বাড়ে ($t = t_0/\\sqrt{1-v^2/c^2}, \\; m = m_0/\\sqrt{1-v^2/c^2}$)!',
    formulas: [
      {
        id: '84-1',
        label: 'দৈর্ঘ্য সংকোচন ($L$), কাল দীর্ঘায়ন ($t$) ও ভর বৃদ্ধি ($m$)',
        latex:
          '\\begin{gathered} L = L_0\\sqrt{1 - \\dfrac{v^2}{c^2}} = \\dfrac{L_0}{\\gamma}, \\quad t = \\dfrac{t_0}{\\sqrt{1 - v^2/c^2}} = \\gamma t_0, \\quad m = \\dfrac{m_0}{\\sqrt{1 - v^2/c^2}} = \\gamma m_0 \\\\[4pt] \\gamma = \\dfrac{1}{\\sqrt{1 - v^2/c^2}} \\ge 1; \\quad \\text{শূন্যস্থানে } c = 3\\times 10^8\\text{ m s}^{-1} \\;(\\text{সকল জড় কাঠামোতে ধ্রুব}) \\end{gathered}',
        note: 'কেবল গতির সমান্তরাল দিকের দৈর্ঘ্য কমে (লম্ব দিকের প্রস্থ স্থির থাকে)! $v \\to c$ হলে $L \\to 0$ ও $m \\to \\infty$',
      },
      {
        id: '84-2',
        label: '১-সেকেন্ড ক্যালকুলেটর-ফ্রি আপেক্ষিকতা ট্রিপলেট টেবিল',
        latex:
          '\\begin{gathered} v = 0.6c \\iff \\sqrt{1 - v^2/c^2} = 0.8; \\quad v = 0.8c \\iff \\sqrt{1 - v^2/c^2} = 0.6 \\\\[4pt] v = \\dfrac{\\sqrt{3}}{2}c \\approx 0.866c \\iff \\sqrt{1 - v^2/c^2} = 0.5 \\;\\;(\\gamma = 2: L = L_0/2, \\; t = 2t_0, \\; m = 2m_0) \\\\[4pt] v = \\dfrac{c}{\\sqrt{2}} \\approx 0.707c \\iff \\gamma = \\sqrt{2}; \\quad v = \\dfrac{2\\sqrt{2}}{3}c \\approx 0.943c \\iff \\gamma = 3 \\end{gathered}',
        note: '$L_0 = 10\\text{ m}, \\; v = 0.8c \\implies L = 10\\times 0.6 = 6\\text{ m}$ [JU A 25-26 Set J]; $\\gamma = 2 \\implies v = \\frac{\\sqrt{3}}{2}c$ [JU A 25-26 Set M]!',
      },
    ],
    whenAndUnits: [
      '$3\\text{–}4\\text{–}5$ সমকোণী ত্রিভুজ মনে রাখবে: বেগ $0.6c$ হলে রুট ফ্যাক্টর $0.8$, আর বেগ $0.8c$ হলে রুট ফ্যাক্টর $0.6$!',
      'প্রশ্নে **"দৈর্ঘ্য অর্ধেক"**, **"ভর দ্বিগুণ"** বা **"মহাশূন্যে ১ দিন = পৃথিবীতে ২ দিন"** ($\\gamma = 2$) বললেই কোনো হিসাব ছাড়াই উত্তর **$v = \\frac{\\sqrt{3}}{2}c \\approx 0.866c$** দাগবে!',
      'দৈর্ঘ্য সবসময় সংকুচিত হয় (গুণ হয়: $L < L_0$), আর সময় ব্যবধান ও ভর সবসময় বৃদ্ধি পায় (ভাগ হয়: $t > t_0, \\; m > m_0$)।',
      'বর্গাকার পাত এক বাহুর সমান্তরালে আলোর কাছাকাছি বেগে চললে গতির দিকে সংকুচিত হয় কিন্তু লম্ব দিকে অপরিবর্তিত থাকে—তাই পাতটি **আয়তাকার** দেখায়।',
    ],
    basicDerivation:
      'বিশেষ আপেক্ষিকতার দুটি স্বীকার্য (১. সকল জড় কাঠামোতে পদার্থবিজ্ঞানের সূত্র অভিন্ন, ২. শূন্যস্থানে আলোর দ্রুতি $c$ ধ্রুব) হতে লরেন্টজ রূপান্তরে $\\gamma = \\frac{1}{\\sqrt{1 - v^2/c^2}}$ আসে। $\\gamma = n$ হলে $\\frac{v}{c} = \\sqrt{1 - \\frac{1}{n^2}}$; তাই $n = 2$ বসালে $v = \\sqrt{1 - 1/4}\\,c = \\frac{\\sqrt{3}}{2}c$ এবং $n = 3$ বসালে $v = \\frac{2\\sqrt{2}}{3}c$।',
    solvedExamples: [
      {
        source: 'JU A 25-26 Set J (MCQ)',
        problem:
          'স্থির দৈর্ঘ্য $L_0 = 10\\text{ m}$ বিশিষ্ট একটি রকেট $0.8c$ বেগে গতিশীল হলে স্থির পর্যবেক্ষকের কাছে এর দৈর্ঘ্য কত হবে?',
        steps: [
          {
            label: 'ধাপ ১ (ট্রিপলেট হ্যাক)',
            content: '$v = 0.8c$ হলে $\\sqrt{1 - v^2/c^2} = \\sqrt{1 - 0.64} = \\sqrt{0.36} = 0.6$।',
          },
          {
            label: 'ধাপ ২ (দৈর্ঘ্য সংকোচন)',
            content: '$L = L_0 \\times 0.6 = 10 \\times 0.6 = 6\\text{ m}$।',
          },
        ],
        answer: '$6\\text{ m}$',
      },
      {
        source: 'JU A 25-26 Set M (MCQ)',
        problem:
          'একটি মহাশূন্যযান কত বেগে চললে মহাশূন্যে অতিবাহিত $1$ দিন পৃথিবীতে $2$ দিনের সমান হবে?',
        steps: [
          {
            label: 'ধাপ ১ (লরেন্টজ গুণক $\\gamma$)',
            content: '$t = 2\\,t_0 \\implies \\gamma = \\dfrac{t}{t_0} = 2 \\implies \\sqrt{1 - \\dfrac{v^2}{c^2}} = \\dfrac{1}{2}$।',
          },
          {
            label: 'ধাপ ২ (বেগ নির্ণয়)',
            content: '$1 - \\dfrac{v^2}{c^2} = \\dfrac{1}{4} \\implies \\dfrac{v^2}{c^2} = \\dfrac{3}{4} \\implies v = \\dfrac{\\sqrt{3}}{2}c \\approx 0.866c$।',
          },
        ],
        answer: '$\\dfrac{\\sqrt{3}}{2}c$ (বা $0.866c$)',
      },
    ],
    jnuTrap:
      'দৈর্ঘ্য সংকোচন ও ভর বৃদ্ধির সূত্র উল্টে ফেলো না: দৈর্ঘ্যে রুট দিয়ে **গুণ** হয় ($10 \\times 0.6 = 6\\text{ m}$), আর ভরে ও সময়ে রুট দিয়ে **ভাগ** হয় ($10 / 0.6 = 16.67$)! গতিশীল ঘড়ি সবসময় **ধীরে চলে**!',
  },
  {
    id: 85,
    chapterId: 'modern_physics',
    title: 'আপেক্ষিক ভর-শক্তি ($E = mc^2$) ও ফোটনের শক্তি-ভরবেগ',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JU A (১০টি MCQ)', 'AGRI GST 24-25', 'JnU A'],
    speedShortcut:
      'মোট শক্তি $E = mc^2$, গতিশক্তি $K = (m - m_0)c^2$, আপেক্ষিক ভরবেগ সম্পর্ক $E^2 = (pc)^2 + (m_0 c^2)^2$! ফোটনের স্থির ভর $m_0 = 0$, শক্তি $E = hf = \\frac{hc}{\\lambda}$, ইলেকট্রন-ভোল্ট শর্টকাট: $E(\\text{eV}) \\approx \\frac{1240}{\\lambda(\\text{nm})}$!',
    formulas: [
      {
        id: '85-1',
        label: 'ভর-শক্তি সমীকরণ ($E = mc^2$), গতিশক্তি ও শক্তি-ভরবেগ সম্পর্ক',
        latex:
          '\\begin{gathered} E = mc^2 = \\gamma m_0 c^2, \\quad E_0 = m_0 c^2, \\quad K = (m - m_0)c^2 = (\\gamma - 1)m_0 c^2 \\\\[4pt] E^2 = (pc)^2 + (m_0 c^2)^2; \\quad \\text{ইলেকট্রনের স্থির শক্তি } m_e c^2 \\approx 0.511\\text{ MeV} \\end{gathered}',
        note: '$1\\text{ kg} \\to 9\\times 10^{16}\\text{ J}$; $1\\text{ g} \\to 9\\times 10^{13}\\text{ J}$ [AGRI GST 24-25]! $K = m_0 c^2 \\implies \\gamma = 2 \\implies v = \\frac{\\sqrt{3}}{2}c$',
      },
      {
        id: '85-2',
        label: 'ফোটনের শক্তি, ভরবেগ ও $1240/\\lambda$ ক্যালকুলেটর-ফ্রি হ্যাক',
        latex:
          '\\begin{gathered} m_0 = 0, \\quad E = hf = \\dfrac{hc}{\\lambda} = pc, \\quad p = \\dfrac{E}{c} = \\dfrac{h}{\\lambda} \\\\[4pt] E(\\text{eV}) \\approx \\dfrac{1240}{\\lambda(\\text{nm})} = \\dfrac{12400}{\\lambda(\\text{\\AA})}; \\quad h = 6.626\\times 10^{-34}\\text{ J s} \\;([ML^2T^{-1}]) \\end{gathered}',
        note: 'প্ল্যাঙ্কের ধ্রুবক $h$-এর একক ($\\text{J s}$) ও মাত্রা **কৌণিক ভরবেগের** ($L = mvr$) সমান!',
      },
    ],
    whenAndUnits: [
      'আপেক্ষিক গতিশক্তি চাইলে ভুলেও $\\frac{1}{2}mv^2$ দাগবে না—সঠিক সমীকরণ $K = (m - m_0)c^2 = (\\gamma - 1)m_0 c^2$!',
      'তরঙ্গদৈর্ঘ্য $\\text{nm}$-এ থাকলে $1240$-কে $\\lambda(\\text{nm})$ দিয়ে ভাগ করলেই সরাসরি $\\text{eV}$-এ ফোটনের শক্তি বেরিয়ে আসে (যেমন $620\\text{ nm} \\to 2\\text{ eV}$); আর $\\text{\\AA}$-এ থাকলে $12400 / \\lambda(\\text{\\AA})$!',
      'ফোটনের স্থির ভর শূন্য ($m_0 = 0$), তাই $E^2 = (pc)^2 + (m_0 c^2)^2$ সূত্রে $m_0 = 0$ বসালে ফোটনের জন্য $E = pc \\implies p = \\frac{E}{c} = \\frac{h}{\\lambda}$।',
      'প্ল্যাঙ্কের ধ্রুবক $h = E/f$-এর একক $\\text{J s}$ এবং মাত্রা $[ML^2T^{-1}]$, যা কৌণিক ভরবেগের মাত্রার অভিন্ন।',
    ],
    basicDerivation:
      '$m = \\frac{m_0}{\\sqrt{1-v^2/c^2}}$ উভয় পক্ষে বর্গ করে $c^4$ দিয়ে গুণ করলে $m^2 c^4 (1 - v^2/c^2) = m_0^2 c^4 \\implies (mc^2)^2 - (mvc)^2 = (m_0 c^2)^2 \\implies E^2 = (pc)^2 + (m_0 c^2)^2$। আবার $hc \\approx 6.626\\times 10^{-34}\\times 3\\times 10^8\\text{ J m} \\approx 1240\\text{ eV}\\cdot\\text{nm}$।',
    solvedExamples: [
      {
        source: 'AGRI GST 24-25 & JU A (MCQ)',
        problem:
          '$1\\text{ g}$ ভরকে সম্পূর্ণরূপে শক্তিতে রূপান্তরিত করলে কত শক্তি পাওয়া যাবে এবং $620\\text{ nm}$ আলোর ফোটনের শক্তি কত $\\text{eV}$?',
        steps: [
          {
            label: 'ধাপ ১ ($1\\text{ g}$ ভরের শক্তি)',
            content: '$m = 1\\text{ g} = 10^{-3}\\text{ kg} \\implies E = 10^{-3} \\times (3\\times 10^8)^2 = 9\\times 10^{13}\\text{ J}$।',
          },
          {
            label: 'ধাপ ২ (ফোটন শক্তি শর্টকাট)',
            content: '$E = \\dfrac{1240}{\\lambda(\\text{nm})} = \\dfrac{1240}{620} = 2\\text{ eV}$।',
          },
        ],
        answer: '$9\\times 10^{13}\\text{ J}$ এবং $2\\text{ eV}$',
      },
    ],
    jnuTrap:
      'ফোটনের স্থির ভর $m_0 = 0$ দেখে অনেকেই ফোটনের **রৈখিক ভরবেগও $p = 0$** দাগিয়ে ফেলে—সাবধান! গতিশীল ফোটনের শক্তি $E = hf$ থাকায় এর ভরবেগ অশূন্য: **$p = \\frac{h}{\\lambda} = \\frac{hf}{c}$**! আর $1\\text{ g}$ ভরে অবশ্যই $10^{-3}\\text{ kg}$ ধরে $9\\times 10^{13}\\text{ J}$ করবে ($9\\times 10^{16}\\text{ J}$ নয়)!',
  },
  {
    id: 86,
    chapterId: 'modern_physics',
    title: 'আলোক-তড়িৎ ক্রিয়া (Photoelectric Effect) ও নিবৃত্তি বিভব ($V_0$)',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JU A (৪টি MCQ)', 'JnU A', 'AGRI GST'],
    speedShortcut:
      '$hf = \\phi_0 + K_{\\max} = \\phi_0 + eV_0$! সোনালি নিয়ম: ইলেকট্রনের সর্বোচ্চ গতিশক্তি ও নিবৃত্তি বিভব শুধু কম্পাঙ্কের ($f$) ওপর নির্ভর করে (তীব্রতার ওপর নয়); আর তড়িৎ প্রবাহ ($I$) শুধু তীব্রতার ওপর নির্ভর করে! $f < f_0$ হলে তীব্রতা যতই হোক কোনো ইলেকট্রন বের হবে না!',
    formulas: [
      {
        id: '86-1',
        label: 'আইনস্টাইনের আলোক-তড়িৎ সমীকরণ ও নিবৃত্তি বিভব ($V_0$)',
        latex:
          '\\begin{gathered} hf = \\phi_0 + K_{\\max} = hf_0 + \\dfrac{1}{2}mv_{\\max}^2 = \\phi_0 + eV_0 \\\\[4pt] \\phi_0 = hf_0 = \\dfrac{hc}{\\lambda_0}, \\quad K_{\\max} = eV_0 = h(f - f_0) \\;\\;(\\text{শর্ত: } f \\ge f_0 \\text{ বা } \\lambda \\le \\lambda_0) \\end{gathered}',
        note: 'নিবৃত্তি বিভব $V_0 = 3\\text{ V}$ হলে সরাসরি $K_{\\max} = 3\\text{ eV}$! আলোক-তড়িৎ ক্রিয়া আলোর **কণা ধর্ম** প্রমাণ করে!',
      },
      {
        id: '86-2',
        label: 'কম্পাঙ্ক ($f$) বনাম তীব্রতার প্রভাব ও লেখচিত্রের ঢাল',
        latex:
          '\\begin{gathered} K_{\\max}, \\; V_0 \\text{ নির্ভর করে কেবল } f \\text{ ও } \\phi_0\\text{-এর ওপর (তীব্রতা নিরপেক্ষ!)} \\\\[4pt] \\text{ফটো-প্রবাহ } (I) \\propto \\text{আলোর তীব্রতা}; \\quad \\text{ঢাল: } (K_{\\max}\\text{–}f) = h, \\; (V_0\\text{–}f) = \\dfrac{h}{e} \\end{gathered}',
        note: '$f < f_0$ হলে আলোর তীব্রতা ১০০ গুণ বাড়ালেও একটিও ইলেকট্রন নির্গত হবে না ($I = 0$)!',
      },
    ],
    whenAndUnits: [
      'ফোটনের শক্তি ও ধাতুর কার্যাপেক্ষক $\\text{eV}$-তে থাকলে বিয়োগ করলেই সরাসরি $\\text{eV}$-তে $K_{\\max}$ এবং ঠিক একই সংখ্যায় ভোল্টে ($\\text{V}$) নিবৃত্তি বিভব $V_0$ পাওয়া যায় (যেমন $3.5\\text{ eV} - 2.0\\text{ eV} = 1.5\\text{ eV} \\implies V_0 = 1.5\\text{ V}$)!',
      'আলোর **তীব্রতা** বাড়ানো মানে প্রতি সেকেন্ডে ফোটনের সংখ্যা বাড়ানো—তাই ($f > f_0$ থাকলে) ফটো-ইলেকট্রনের সংখ্যা তথা **তড়িৎ প্রবাহ বাড়ে**, কিন্তু একেকটি ইলেকট্রনের $K_{\\max}$ বা $V_0$ মোটেও বাড়ে না।',
      'আলোর **কম্পাঙ্ক ($f$)** বাড়ালে প্রতিটি ফোটনের শক্তি $hf$ বাড়ে, তাই $K_{\\max}$ ও নিবৃত্তি বিভব $V_0$ রৈখিকভাবে বৃদ্ধি পায়।',
      '$K_{\\max}$ বনাম $f$ গ্রাফের ঢাল প্ল্যাঙ্কের ধ্রুবক $h$, এবং $V_0$ বনাম $f$ গ্রাফের ঢাল $h/e$।',
    ],
    basicDerivation:
      'একটি ফোটন তার সম্পূর্ণ শক্তি $hf$ একটি ইলেকট্রনকে দেয়; এর মধ্যে ধাতব পৃষ্ঠ থেকে মুক্ত হতে ন্যূনতম শক্তি (কার্যাপেক্ষক $\\phi_0 = hf_0$) ব্যয় হয় এবং অবশিষ্ট শক্তি সর্বোচ্চ গতিশক্তি $K_{\\max} = hf - \\phi_0$ হয়। একে থামাতে অ্যানোডে ঋণাত্মক নিবৃত্তি বিভব $V_0$ দিলে $eV_0 = K_{\\max}$।',
    solvedExamples: [
      {
        source: 'JU A & JnU A স্ট্যান্ডার্ড (MCQ)',
        problem:
          'কোনো ধাতুর কার্যাপেক্ষক $2.0\\text{ eV}$। এর ওপর $3.5\\text{ eV}$ শক্তির ফোটন আপতিত হলে সর্বোচ্চ গতিশক্তি ও নিবৃত্তি বিভব কত?',
        steps: [
          {
            label: 'ধাপ ১ (সর্বোচ্চ গতিশক্তি)',
            content: '$K_{\\max} = E - \\phi_0 = 3.5\\text{ eV} - 2.0\\text{ eV} = 1.5\\text{ eV}$।',
          },
          {
            label: 'ধাপ ২ (নিবৃত্তি বিভব)',
            content: '$eV_0 = 1.5\\text{ eV} \\implies V_0 = 1.5\\text{ V}$।',
          },
        ],
        answer: '$K_{\\max} = 1.5\\text{ eV}$ এবং $V_0 = 1.5\\text{ V}$',
      },
    ],
    jnuTrap:
      'পরীক্ষায় সবচেয়ে বেশি ভুল হয় এই প্রশ্নে: **"আলোর তীব্রতা দ্বিগুণ করলে ইলেকট্রনের সর্বোচ্চ গতিশক্তি কত হবে?"** উত্তর দ্বিগুণ নয়—**অপরিবর্তিত থাকবে**! গতিশক্তি বাড়ে কেবল কম্পাঙ্ক বাড়ালে!',
  },
  {
    id: 87,
    chapterId: 'modern_physics',
    title: 'ডি-ব্রগলি তরঙ্গদৈর্ঘ্য, কম্পটন ক্রিয়া ও হাইজেনবার্গ অনিশ্চয়তা নীতি',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JU A 25-26 Set M, Q (৪টি MCQ)', 'JnU A', 'AGRI GST'],
    speedShortcut:
      'ডি-ব্রগলি $\\lambda = \\frac{h}{mv} = \\frac{h}{\\sqrt{2mK}}$; কম্পটন তরঙ্গদৈর্ঘ্য $\\lambda_c = \\frac{h}{m_0 c} \\propto \\frac{1}{m_0}$ (ভরের ব্যস্তানুপাতিক! নিউট্রনের ভর ইলেকট্রনের $x/y$ গুণ হলে ইলেকট্রনের $\\lambda_c$ নিউট্রনের $x/y$ গুণ)! হাইজেনবার্গ: $\\Delta x \\cdot \\Delta p \\ge \\frac{h}{4\\pi}$ ($\\Delta x$ বাড়লে $\\Delta p$ কমে)!',
    formulas: [
      {
        id: '87-1',
        label: 'ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ($\\lambda$) ও কম্পটন তরঙ্গদৈর্ঘ্য ($\\lambda_c$)',
        latex:
          '\\begin{gathered} \\lambda = \\dfrac{h}{p} = \\dfrac{h}{mv} = \\dfrac{h}{\\sqrt{2mK}} = \\dfrac{h}{\\sqrt{2meV}} \\;\\;\\left(\\text{সমান } K\\text{-তে } \\lambda \\propto \\dfrac{1}{\\sqrt{m}}\\right) \\\\[4pt] \\Delta\\lambda = \\lambda\' - \\lambda = \\dfrac{h}{m_0 c}(1 - \\cos\\phi), \\quad \\lambda_c = \\dfrac{h}{m_0 c} \\propto \\dfrac{1}{m_0} \\;\\;(\\lambda_{c,e} = 0.0243\\text{ \\AA}) \\end{gathered}',
        note: '$\\phi = 180^\\circ \\implies \\Delta\\lambda_{\\max} = 2\\lambda_c = 0.0486\\text{ \\AA}$! কম্পটন বিক্ষেপণে ফোটনের তরঙ্গদৈর্ঘ্য **বাড়ে** ($\\lambda\' > \\lambda$)!',
      },
      {
        id: '87-2',
        label: 'হাইজেনবার্গের অনিশ্চয়তা নীতি (Uncertainty Principle)',
        latex:
          '\\begin{gathered} \\Delta x \\cdot \\Delta p \\ge \\dfrac{\\hbar}{2} = \\dfrac{h}{4\\pi}, \\quad \\Delta E \\cdot \\Delta t \\ge \\dfrac{\\hbar}{2} = \\dfrac{h}{4\\pi} \\quad \\left(\\hbar = \\dfrac{h}{2\\pi}\\right) \\\\[4pt] \\Delta x \\uparrow \\implies \\Delta p \\downarrow; \\quad \\Delta x = 0 \\implies \\Delta p = \\infty \\end{gathered}',
        note: 'অবস্থান-অনিশ্চয়তা বৃদ্ধি পেলে ভরবেগ-অনিশ্চয়তা হ্রাস পায় [JU A 25-26 Set Q]!',
      },
    ],
    whenAndUnits: [
      'একই গতিশক্তি $K$ (বা সমান ত্বরক বিভব $V$) বিশিষ্ট ইলেকট্রন, প্রোটন ও আলফা কণার মধ্যে যার ভর সবচেয়ে কম (**ইলেকট্রন**), তার ডি-ব্রগলি তরঙ্গদৈর্ঘ্য সবচেয়ে বেশি ($\\lambda \\propto 1/\\sqrt{m}$)।',
      'ডেভিসন ও জার্মারের ইলেকট্রন অপবর্তন পরীক্ষার মাধ্যমে সর্বপ্রথম ইলেকট্রনের ডি-ব্রগলি তরঙ্গ ধর্ম প্রমাণিত হয়।',
      'কম্পটন তরঙ্গদৈর্ঘ্য $\\lambda_c = \\frac{h}{m_0 c}$ কণার স্থির ভরের **ব্যস্তানুপাতিক** ($\\frac{\\lambda_{c,e}}{\\lambda_{c,n}} = \\frac{m_n}{m_e}$); ইলেকট্রনের জন্য $\\lambda_c = 0.0243\\text{ \\AA}$।',
      'হাইজেনবার্গের অনিশ্চয়তা নীতিতে ডানপাশে $\\frac{h}{2\\pi}$ নয়, **$\\frac{h}{4\\pi}$** (অর্থাৎ $\\frac{\\hbar}{2}$) থাকে!',
    ],
    basicDerivation:
      'ফোটনের $p = h/\\lambda$ সূত্রটিকে ডি-ব্রগলি বস্তুকণার ক্ষেত্রে সম্প্রসারণ করে $\\lambda = \\frac{h}{mv}$ দেন; $p = \\sqrt{2mK}$ বসালে $\\lambda = \\frac{h}{\\sqrt{2mK}}$। আবার স্থির ইলেকট্রনের সাথে এক্স-রে ফোটনের স্থিতিস্থাপক সংঘর্ষে আপেক্ষিক শক্তি ও ভরবেগ সংরক্ষণ প্রয়োগ করলে $\\lambda\' - \\lambda = \\frac{h}{m_0 c}(1 - \\cos\\phi)$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'JU A 25-26 Set M & Set Q (MCQ)',
        problem:
          'নিউট্রনের ভর ইলেকট্রনের ভরের $\\frac{x}{y}$ গুণ হলে ইলেকট্রনের কম্পটন তরঙ্গদৈর্ঘ্য নিউট্রনের কত গুণ? এবং অবস্থান-অনিশ্চয়তা বাড়লে ভরবেগ-অনিশ্চয়তার কী হয়?',
        steps: [
          {
            label: 'ধাপ ১ (কম্পটন অনুপাত)',
            content:
              '$\\lambda_c = \\dfrac{h}{m_0 c} \\propto \\dfrac{1}{m_0} \\implies \\dfrac{\\lambda_{c,e}}{\\lambda_{c,n}} = \\dfrac{m_n}{m_e} = \\dfrac{x}{y}$ গুণ।',
          },
          {
            label: 'ধাপ ২ (হাইজেনবার্গ সম্পর্ক)',
            content:
              '$\\Delta x \\cdot \\Delta p \\ge \\dfrac{h}{4\\pi}$ অনুসারে $\\Delta x$ বৃদ্ধি পেলে ন্যূনতম ভরবেগ-অনিশ্চয়তা $\\Delta p$ হ্রাস পায়।',
          },
        ],
        answer: '$\\dfrac{x}{y}$ গুণ এবং ভরবেগ-অনিশ্চয়তা হ্রাস পায়',
      },
    ],
    jnuTrap:
      'হাইজেনবার্গের সূত্রে অনেকেই $\\hbar = \\frac{h}{2\\pi}$-এর সাথে গুলিয়ে $\\Delta x\\Delta p \\ge \\frac{h}{2\\pi}$ দাগিয়ে ফেলে—সাবধান! সঠিক মানটি হলো **$\\frac{\\hbar}{2} = \\frac{h}{4\\pi}$**! আর কম্পটন বিক্ষেপণে ফোটন শক্তি হারায় বলে বিক্ষিপ্ত ফোটনের তরঙ্গদৈর্ঘ্য **বাড়ে**!',
  },
  {
    id: 88,
    chapterId: 'modern_physics',
    title: 'এক্স-রে (X-ray) উৎপাদন, ন্যূনতম তরঙ্গদৈর্ঘ্য ও কৃষ্ণবস্তু বিকিরণ',
    tier: 'medium',
    examFocus: 'both',
    examTags: ['JU A (১১টি MCQ)', 'JnU A', 'AGRI GST'],
    speedShortcut:
      'এক্স-রের ন্যূনতম তরঙ্গদৈর্ঘ্য $\\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{12400}{V(\\text{Volt})}\\text{ \\AA}$ (ভোল্টেজ $V$ বাড়ালে $\\lambda_{\\min}$ কমে এবং ভেদন ক্ষমতা বাড়ে)! ভিনের সরণ সূত্র $\\lambda_m T = \\text{ধ্রুবক}$ এবং স্টিফান-বোল্টজম্যান $E = \\sigma T^4$!',
    formulas: [
      {
        id: '88-1',
        label: 'এক্স-রে উৎপাদন ও ন্যূনতম তরঙ্গদৈর্ঘ্য ($\\lambda_{\\min}$)',
        latex:
          '\\begin{gathered} eV = hf_{\\max} = \\dfrac{hc}{\\lambda_{\\min}} \\implies \\lambda_{\\min} = \\dfrac{hc}{eV} \\approx \\dfrac{12400}{V(\\text{Volt})}\\text{ \\AA} \\\\[4pt] V \\uparrow \\implies \\lambda_{\\min} \\downarrow \\implies \\text{ভেদন ক্ষমতা (কঠিনতা)} \\uparrow; \\quad \\text{লক্ষ্যবস্তু: টাংস্টেন / মলিবডেনাম} \\end{gathered}',
        note: 'এক্স-রে আলোক-তড়িৎ ক্রিয়ার বিপরীত প্রক্রিয়া! এটি আধানহীন তড়িৎচৌম্বকীয় তরঙ্গ ($v = c$, $\\lambda \\sim 0.01\\text{–}10\\text{ \\AA}$)',
      },
      {
        id: '88-2',
        label: 'কৃষ্ণবস্তু বিকিরণ — ভিনের সরণ ও স্টিফান-বোল্টজম্যান সূত্র',
        latex:
          '\\begin{gathered} \\text{ভিনের সূত্র: } \\lambda_m T = b = 2.898\\times 10^{-3}\\text{ m K} \\implies \\lambda_{m1} T_1 = \\lambda_{m2} T_2 \\\\[4pt] \\text{স্টিফানের সূত্র: } E = \\sigma T^4 \\implies \\dfrac{E_2}{E_1} = \\left(\\dfrac{T_2}{T_1}\\right)^4 \\;\\;\\left(\\sigma = 5.67\\times 10^{-8}\\text{ W m}^{-2}\\text{K}^{-4}\\right) \\end{gathered}',
        note: 'পরম তাপমাত্রা $T$ দ্বিগুণ করলে বিকিরিত ক্ষমতা $2^4 = 16$ গুণ হয় এবং $\\lambda_m$ অর্ধেক হয়!',
      },
    ],
    whenAndUnits: [
      'এক্স-রে নলের বিভব পার্থক্য $V$ ভোল্টে বসিয়ে $12400$-কে ভাগ করলেই সরাসরি অ্যাংস্ট্রমে ($\\text{\\AA}$) ন্যূনতম তরঙ্গদৈর্ঘ্য পাওয়া যায় (যেমন $12.4\\text{ kV} = 12400\\text{ V} \\implies 1\\text{ \\AA}$)।',
      'এক্স-রে নলের লক্ষ্যবস্তুতে (Target) উচ্চ পারমাণবিক সংখ্যা ও উচ্চ গলনাঙ্কের ধাতু (টাংস্টেন বা মলিবডেনাম) ব্যবহার করা হয়, কারণ ইলেকট্রনের গতিশক্তির প্রায় $99\\%$ তাপে পরিণত হয়।',
      'ভিনের সরণ সূত্র অনুসারে বস্তুর পরম তাপমাত্রা $T$ বাড়লে সর্বাধিক বিকিরণের তরঙ্গদৈর্ঘ্য $\\lambda_m$ ছোট তরঙ্গদৈর্ঘ্যের (লাল $\\to$ হলুদ $\\to$ নীল) দিকে সরে যায়।',
      'স্টিফান-বোল্টজম্যান সূত্রে একক ক্ষেত্রফল হতে প্রতি সেকেন্ডে বিকিরিত শক্তি পরম তাপমাত্রার **চতুর্থ ঘাতের** সমানুপাতিক ($E \\propto T^4$)।',
    ],
    basicDerivation:
      '$V$ বিভবে ত্বরিত ইলেকট্রনের গতিশক্তি $eV$ সম্পূর্ণরূপে একটি এক্স-রে ফোটনে রূপান্তরিত হলে ফোটনের শক্তি সর্বোচ্চ হয়: $eV = hf_{\\max} = \\frac{hc}{\\lambda_{\\min}} \\implies \\lambda_{\\min} = \\frac{hc}{eV} \\approx \\frac{12400}{V}\\text{ \\AA}$।',
    solvedExamples: [
      {
        source: 'JU A (MCQ)',
        problem:
          'একটি এক্স-রে নলে $12.4\\text{ kV}$ বিভব পার্থক্য প্রয়োগ করলে উৎপন্ন এক্স-রের ন্যূনতম তরঙ্গদৈর্ঘ্য কত হবে?',
        steps: [
          {
            label: 'ধাপ ১ (ভোল্টে রূপান্তর)',
            content: '$V = 12.4\\text{ kV} = 12400\\text{ V}$।',
          },
          {
            label: 'ধাপ ২ ($12400/V$ শর্টকাট)',
            content: '$\\lambda_{\\min} \\approx \\dfrac{12400}{12400}\\text{ \\AA} = 1\\text{ \\AA}$ ($10^{-10}\\text{ m}$)।',
          },
        ],
        answer: '$1\\text{ \\AA}$ ($10^{-10}\\text{ m}$)',
      },
    ],
    jnuTrap:
      'এক্স-রের প্রশ্নে ভোল্টেজ প্রায়ই **$\\text{kV}$ (কিলোভোল্ট)**-এ দেওয়া থাকে—ভুলেও $10^3$ গুণ করতে ভুলো না! আর ক্যাথোড রশ্মি ঋণাত্মক ইলেকট্রন প্রবাহ হলেও **এক্স-রে কিন্তু আধানহীন তড়িৎচৌম্বকীয় তরঙ্গ** (চৌম্বক ক্ষেত্রে বেঁকে যায় না)!',
  },
];
