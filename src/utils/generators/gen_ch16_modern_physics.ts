import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ১৬: আধুনিক পদার্থবিজ্ঞানের সূচনা (#84–#88) — জবি 'ক', কৃষি গুচ্ছ ও জাবি 'ক' সেলফ-সাফিশিয়েন্ট MCQ জেনারেটর
export const GEN_CH16_MODERN_PHYSICS: Record<number, SubFormulaGenerator[]> = {
  // #84: আপেক্ষিকতা — দৈর্ঘ্য সংকোচন, কাল দীর্ঘায়ন ও ভর বৃদ্ধি (১১টি ইউনিক MCQ)
  84: [
    {
      formulaLabel: 'সূত্র ১: দৈর্ঘ্য সংকোচন ($L$), কাল দীর্ঘায়ন ($t$) ও ভর বৃদ্ধি ($m$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'length-10m-0p8c-6m-ju25',
            q: '$10\\text{ m}$ স্থির দৈর্ঘ্যের একটি রকেট $0.8c$ বেগে গতিশীল হলে স্থির পর্যবেক্ষকের সাপেক্ষে এর দৈর্ঘ্য কত হবে? [JU A 25-26 Set J]',
            ans: '$6\\text{ m}$',
            d: ['$8\\text{ m}$', '$16.67\\text{ m}$', '$3.6\\text{ m}$'],
            formula: '$L = L_0\\sqrt{1 - \\dfrac{v^2}{c^2}}$',
            why: '$v = 0.8c$ হলে রুট ফ্যাক্টর $\\sqrt{1 - 0.64} = 0.6$; তাই গতিশীল দৈর্ঘ্য সংকুচিত হয়ে $10 \\times 0.6 = 6\\text{ m}$ হয়।',
            step: '$L = 10 \\times 0.6 = 6\\text{ m}$',
          },
          {
            sig: 'mass-0p6c-1p25m0',
            q: 'একটি কণা $0.6c$ বেগে গতিশীল হলে এর আপেক্ষিক ভর স্থির ভরের ($m_0$) কত গুণ হবে?',
            ans: '$1.25$ গুণ ($\\dfrac{5}{4}m_0$)',
            d: ['$0.8$ গুণ', '$1.67$ গুণ', '$2$ গুণ'],
            formula: '$m = \\dfrac{m_0}{\\sqrt{1 - v^2/c^2}}$',
            why: '$v = 0.6c$ হলে হরে রুট ফ্যাক্টর $0.8 = 4/5$ বসে; তাই ভর $m_0 / 0.8 = 1.25\\,m_0$ হয়।',
            step: '$m = \\dfrac{m_0}{0.8} = 1.25\\,m_0$',
          },
          {
            sig: 'time-dilation-6h-0p8c-10h',
            q: '$0.8c$ বেগে গতিশীল মহাশূন্যযানের ঘড়িতে $6$ ঘণ্টা অতিবাহিত হলে পৃথিবীতে অবস্থিত পর্যবেক্ষকের ঘড়িতে কত সময় অতিবাহিত হবে?',
            ans: '$10$ ঘণ্টা',
            d: ['$3.6$ ঘণ্টা', '$4.8$ ঘণ্টা', '$12$ ঘণ্টা'],
            formula: '$t = \\dfrac{t_0}{\\sqrt{1 - v^2/c^2}}$',
            why: 'কাল দীর্ঘায়নে সময় বাড়ে: $v = 0.8c$-তে হরে $0.6$ বসায় $t = 6 / 0.6 = 10$ ঘণ্টা।',
            step: '$t = \\dfrac{6}{0.6} = 10$ ঘণ্টা',
          },
          {
            sig: 'second-postulate-c-constant',
            q: 'আইনস্টাইনের বিশেষ আপেক্ষিকতা তত্ত্বের দ্বিতীয় স্বীকার্য অনুসারে সকল জড় প্রসঙ্গ কাঠামোতে কোন রাশিটির মান সর্বদা ধ্রুবক?',
            ans: 'শূন্যস্থানে আলোর দ্রুতি ($c = 3\\times 10^8\\text{ m s}^{-1}$)',
            d: ['বস্তুর ভর ($m$)', 'সময়ের ব্যবধান ($\\Delta t$)', 'বস্তুর দৈর্ঘ্য ($L$)'],
            formula: 'সকল জড় কাঠামোতে শূন্যস্থানে আলোর বেগ $c = \\text{ধ্রুবক}$',
            why: 'আপেক্ষিকতায় স্থান, কাল ও ভর আপেক্ষিক হলেও শূন্যস্থানে আলোর দ্রুতি $c$ উৎস বা পর্যবেক্ষকের গতির ওপর নির্ভর করে না।',
            step: '$c = 3\\times 10^8\\text{ m s}^{-1} = \\text{ধ্রুবক}$',
          },
          {
            sig: 'moving-square-looks-rectangular',
            q: 'একটি বর্গাকার পাত তার এক বাহুর সমান্তরালে আলোর বেগের কাছাকাছি বেগে চললে স্থির পর্যবেক্ষকের কাছে পাতটির আকৃতি কেমন দেখাবে?',
            ans: 'আয়তাকার',
            d: ['বর্গাকারই থাকবে', 'বৃত্তাকার', 'ত্রিভুজাকার'],
            formula: '$L_{\\parallel} = L_0\\sqrt{1 - v^2/c^2} < L_0, \\quad L_{\\perp} = L_0$',
            why: 'গতির সমান্তরাল বাহু সংকুচিত হয়ে ছোট হয় কিন্তু লম্ব বাহু অপরিবর্তিত থাকে, ফলে বর্গক্ষেত্রটি আয়তাকার দেখায়।',
            step: 'সমান্তরাল বাহু কমে, লম্ব বাহু স্থির $\\implies$ আয়তাকার।',
          },
          {
            sig: 'at-speed-c-length-0-mass-inf',
            q: 'কোনো বস্তুকণার বেগ তাত্ত্বিকভাবে আলোর বেগের সমান ($v = c$) হলে এর গতিশীল দৈর্ঘ্য ($L$) ও আপেক্ষিক ভর ($m$) কত হবে?',
            ans: 'দৈর্ঘ্য শূন্য ($0$) এবং ভর অসীম ($\\infty$)',
            d: ['দৈর্ঘ্য অসীম এবং ভর শূন্য', 'উভয়ই শূন্য', 'উভয়ই স্থির মানের অর্ধেক'],
            formula: '$v = c \\implies \\sqrt{1 - v^2/c^2} = 0 \\implies L = 0, \\; m = \\infty$',
            why: 'রুট ফ্যাক্টর শূন্য হয়ে যাওয়ায় দৈর্ঘ্য $L_0 \\times 0 = 0$ এবং ভর $m_0 / 0 = \\infty$ হয় (তাই ভরযুক্ত কণা $c$ বেগে চলতে পারে না)।',
            step: '$v = c \\implies L = 0, \\; m = \\infty$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `84-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $\\gamma = 2, \\sqrt{2}, 3$ ট্রিপলেট হ্যাক ($v = \\frac{\\sqrt{3}}{2}c \\approx 0.866c$)',
      generate: (rng) => {
        const cases = [
          {
            sig: '1day-space-2days-earth-ju25',
            q: 'একটি মহাশূন্যযান কত বেগে চললে মহাশূন্যে অতিবাহিত $1$ দিন পৃথিবীতে $2$ দিনের সমান হবে? [JU A 25-26 Set M]',
            ans: '$\\dfrac{\\sqrt{3}}{2}c$ ($0.866c$)',
            d: ['$0.5c$', '$\\dfrac{c}{\\sqrt{2}}$ ($0.707c$)', '$0.8c$'],
            formula: '$t = 2t_0 \\implies \\sqrt{1 - \\dfrac{v^2}{c^2}} = \\dfrac{1}{2} \\implies v = \\dfrac{\\sqrt{3}}{2}c$',
            why: 'সময় দ্বিগুণ ($\\gamma = 2$) হতে হলে $1 - v^2/c^2 = 1/4 \\implies v = (\\sqrt{3}/2)c \\approx 0.866c$ হতে হয়।',
            step: '$\\gamma = 2 \\implies v = \\dfrac{\\sqrt{3}}{2}c \\approx 0.866c$',
          },
          {
            sig: 'length-half-0p866c',
            q: 'কত বেগে গতিশীল হলে একটি মিটার স্কেলের দৈর্ঘ্য সংকুচিত হয়ে স্থির দৈর্ঘ্যের অর্ধেক ($0.5\\text{ m}$) হবে?',
            ans: '$\\dfrac{\\sqrt{3}}{2}c$ ($0.866c$)',
            d: ['$0.5c$', '$0.6c$', '$\\dfrac{c}{2\\sqrt{2}}$'],
            formula: '$L = \\dfrac{L_0}{2} \\implies \\sqrt{1 - \\dfrac{v^2}{c^2}} = 0.5$',
            why: 'দৈর্ঘ্য অর্ধেক হওয়া মানেও $\\gamma = 2$, তাই বেগ $v = \\frac{\\sqrt{3}}{2}c \\approx 0.866c$।',
            step: '$\\sqrt{1 - v^2/c^2} = \\dfrac{1}{2} \\implies v = \\dfrac{\\sqrt{3}}{2}c$',
          },
          {
            sig: 'mass-double-0p866c',
            q: 'একটি কণা কত বেগে চললে এর গতিশীল ভর স্থির ভরের দ্বিগুণ ($m = 2m_0$) হবে?',
            ans: '$\\dfrac{\\sqrt{3}}{2}c$ ($0.866c$)',
            d: ['$0.5c$', '$0.707c$', '$2c$'],
            formula: '$m = 2m_0 \\implies \\gamma = 2 \\implies v = \\dfrac{\\sqrt{3}}{2}c$',
            why: 'ভর দ্বিগুণ হওয়ার শর্তও $\\gamma = 2$, যার জন্য বেগ সরাসরি $\\frac{\\sqrt{3}}{2}c \\approx 0.866c$।',
            step: '$m = 2m_0 \\implies v = \\dfrac{\\sqrt{3}}{2}c$',
          },
          {
            sig: 'speed-c-by-sqrt2-length',
            q: 'কোনো মহাশূন্যযান $v = \\dfrac{c}{\\sqrt{2}}$ বেগে গতিশীল হলে এর গতিশীল দৈর্ঘ্য স্থির দৈর্ঘ্যের ($L_0$) কত গুণ হবে?',
            ans: '$\\dfrac{1}{\\sqrt{2}}$ গুণ ($0.707\\,L_0$)',
            d: ['$\\dfrac{1}{2}$ গুণ', '$\\sqrt{2}$ গুণ', '$\\dfrac{\\sqrt{3}}{2}$ গুণ'],
            formula: '$L = L_0\\sqrt{1 - \\dfrac{(c/\\sqrt{2})^2}{c^2}} = L_0\\sqrt{1 - \\dfrac{1}{2}}$',
            why: '$v^2/c^2 = 1/2$ বসালে $\\sqrt{1 - 1/2} = 1/\\sqrt{2}$ গুণ হয়।',
            step: '$L = \\dfrac{L_0}{\\sqrt{2}}$',
          },
          {
            sig: 'gamma-3-speed-2sqrt2-by-3-c',
            q: 'কোনো গতিশীল কণার আপেক্ষিক ভর স্থির ভরের $3$ গুণ ($m = 3m_0$) হলে কণাটির বেগ কত?',
            ans: '$\\dfrac{2\\sqrt{2}}{3}c$ ($\\approx 0.943c$)',
            d: ['$\\dfrac{\\sqrt{3}}{2}c$', '$\\dfrac{1}{3}c$', '$\\dfrac{\\sqrt{8}}{2}c$'],
            formula: '$\\gamma = 3 \\implies v = c\\sqrt{1 - \\dfrac{1}{3^2}} = c\\sqrt{\\dfrac{8}{9}}$',
            why: '$\\sqrt{8/9} = \\frac{2\\sqrt{2}}{3}$, তাই বেগ $\\frac{2\\sqrt{2}}{3}c \\approx 0.943c$।',
            step: '$v = c\\sqrt{1 - \\dfrac{1}{9}} = \\dfrac{2\\sqrt{2}}{3}c$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `84-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #85: আপেক্ষিক ভর-শক্তি (E = mc^2) ও ফোটনের শক্তি-ভরবেগ (১১টি ইউনিক MCQ)
  85: [
    {
      formulaLabel: 'সূত্র ১: ভর-শক্তি সমীকরণ ($E = mc^2$), আপেক্ষিক গতিশক্তি ও শক্তি-ভরবেগ সম্পর্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: '1g-mass-energy-9e13J-agri24',
            q: '$1\\text{ g}$ ভরকে সম্পূর্ণরূপে শক্তিতে রূপান্তরিত করলে কত জুল শক্তি পাওয়া যাবে? [AGRI GST 24-25 / JU A]',
            ans: '$9\\times 10^{13}\\text{ J}$',
            d: ['$9\\times 10^{16}\\text{ J}$', '$3\\times 10^{8}\\text{ J}$', '$3\\times 10^{5}\\text{ J}$'],
            formula: '$E = mc^2$ ($m = 1\\text{ g} = 10^{-3}\\text{ kg}$)',
            why: 'SI এককে $1\\text{ g} = 10^{-3}\\text{ kg}$ এবং $c^2 = 9\\times 10^{16}$; গুণ করলে $9\\times 10^{13}\\text{ J}$ ($9\\times 10^{16}\\text{ J}$ হলো $1\\text{ kg}$-এর জন্য, ফাঁদ!)।',
            step: '$E = 10^{-3} \\times (3\\times 10^8)^2 = 9\\times 10^{13}\\text{ J}$',
          },
          {
            sig: '1kg-mass-energy-9e16J',
            q: '$1\\text{ kg}$ ভরের পদার্থ সম্পূর্ণরূপে শক্তিতে রূপান্তরিত হলে উৎপন্ন শক্তির পরিমাণ কত?',
            ans: '$9\\times 10^{16}\\text{ J}$',
            d: ['$9\\times 10^{13}\\text{ J}$', '$3\\times 10^{16}\\text{ J}$', '$9\\times 10^{8}\\text{ J}$'],
            formula: '$E = mc^2 = 1 \\times (3\\times 10^8)^2$',
            why: '$m = 1\\text{ kg}$ এবং $c = 3\\times 10^8\\text{ m s}^{-1}$ বসালে সরাসরি $9\\times 10^{16}\\text{ J}$ পাওয়া যায়।',
            step: '$E = 1 \\times 9\\times 10^{16} = 9\\times 10^{16}\\text{ J}$',
          },
          {
            sig: 'relativistic-kinetic-energy-eq',
            q: 'বিশেষ আপেক্ষিকতা তত্ত্বানুসারে কোনো গতিশীল কণার গতিশক্তির ($K$) সঠিক সমীকরণ কোনটি?',
            ans: '$K = (m - m_0)c^2$',
            d: ['$K = \\dfrac{1}{2}m_0 c^2$', '$K = (m + m_0)c^2$', '$K = mc^2$'],
            formula: '$K = E - E_0 = mc^2 - m_0 c^2 = (m - m_0)c^2$',
            why: 'মোট আপেক্ষিক শক্তি $mc^2$ থেকে স্থির শক্তি $m_0 c^2$ বিয়োগ করলে আপেক্ষিক গতিশক্তি পাওয়া যায়।',
            step: '$K = (m - m_0)c^2$',
          },
          {
            sig: 'energy-momentum-invariant-relation',
            q: 'কোনো কণার মোট আপেক্ষিক শক্তি ($E$), রৈখিক ভরবেগ ($p$) ও স্থির ভরের ($m_0$) মধ্যকার সঠিক সম্পর্ক কোনটি?',
            ans: '$E^2 = p^2 c^2 + m_0^2 c^4$',
            d: ['$E^2 = p^2 c^2 - m_0^2 c^4$', '$E = pc + m_0 c^2$', '$E^2 = p^2 c^4 + m_0^2 c^2$'],
            formula: '$E^2 = (pc)^2 + (m_0 c^2)^2$',
            why: 'আপেক্ষিক তত্ত্বে $E$, $pc$ ও $m_0 c^2$ সমকোণী ত্রিভুজের অতিভুজ ও দুই বাহুর মতো সম্পর্ক মেনে চলে।',
            step: '$E^2 = p^2 c^2 + m_0^2 c^4$',
          },
          {
            sig: 'electron-rest-mass-energy-0p511MeV',
            q: 'একটি ইলেকট্রনের স্থির ভরের ($m_0 = 9.11\\times 10^{-31}\\text{ kg}$) সমতুল্য শক্তি ($m_0 c^2$) প্রায় কত?',
            ans: '$0.511\\text{ MeV}$',
            d: ['$931.5\\text{ MeV}$', '$1.022\\text{ MeV}$', '$13.6\\text{ eV}$'],
            formula: '$E_0 = m_e c^2 \\approx 0.511\\text{ MeV}$',
            why: '$9.11\\times 10^{-31} \\times 9\\times 10^{16}\\text{ J}$-কে $1.6\\times 10^{-13}\\text{ J/MeV}$ দিয়ে ভাগ করলে $0.511\\text{ MeV}$ হয়।',
            step: '$E_{0,e} \\approx 0.511\\text{ MeV}$',
          },
          {
            sig: 'kinetic-equals-rest-energy-speed',
            q: 'কোনো কণার গতিশক্তি এর স্থির শক্তির সমান হলে ($K = m_0 c^2$) কণাটির বেগ কত?',
            ans: '$\\dfrac{\\sqrt{3}}{2}c$ ($0.866c$)',
            d: ['$c$', '$\\dfrac{c}{\\sqrt{2}}$', '$0.5c$'],
            formula: '$K = (\\gamma - 1)m_0 c^2 = m_0 c^2 \\implies \\gamma = 2$',
            why: 'গতিশক্তি স্থির শক্তির সমান হলে মোট শক্তি দ্বিগুণ ($\\gamma = 2$) হয়, তাই বেগ $\\frac{\\sqrt{3}}{2}c \\approx 0.866c$।',
            step: '$\\gamma - 1 = 1 \\implies \\gamma = 2 \\implies v = \\dfrac{\\sqrt{3}}{2}c$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `85-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: ফোটনের শক্তি $E = hf = 1240/\\lambda(\\text{nm})$, ভরবেগ ও প্ল্যাঙ্ক ধ্রুবক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'photon-rest-mass-charge-zero',
            q: 'একটি ফোটন কণার স্থির ভর ($m_0$) ও তড়িৎ আধান ($q$) যথাক্রমে কত?',
            ans: 'স্থির ভর $0$ এবং আধান $0$',
            d: ['স্থির ভর $9.11\\times 10^{-31}\\text{ kg}$ এবং আধান $0$', 'স্থির ভর $0$ এবং আধান $-e$', 'স্থির ভর $hf/c^2$ এবং আধান $+e$'],
            formula: 'ফোটনের জন্য: $m_0 = 0, \\quad q = 0$',
            why: 'ফোটন আলোর কোয়ান্টাম কণা যা সর্বদা $c$ বেগে চলে; এর স্থির ভর এবং তড়িৎ আধান উভয়ই শূন্য।',
            step: '$m_0 = 0, \\; q = 0$',
          },
          {
            sig: 'photon-momentum-h-by-lambda',
            q: '$\\lambda$ তরঙ্গদৈর্ঘ্যের একটি ফোটনের রৈখিক ভরবেগ ($p$) কত?',
            ans: '$p = \\dfrac{h}{\\lambda}$',
            d: ['$p = 0$', '$p = \\dfrac{hc}{\\lambda}$', '$p = h\\lambda$'],
            formula: '$E = pc = \\dfrac{hc}{\\lambda} \\implies p = \\dfrac{h}{\\lambda}$',
            why: 'ফোটনের স্থির ভর শূন্য হলেও শক্তি থাকায় এর রৈখিক ভরবেগ অশূন্য এবং মান $p = E/c = h/\\lambda$।',
            step: '$p = \\dfrac{E}{c} = \\dfrac{h}{\\lambda}$',
          },
          {
            sig: 'photon-620nm-2eV',
            q: '$620\\text{ nm}$ তরঙ্গদৈর্ঘ্যের লাল আলোর একটি ফোটনের শক্তি ইলেকট্রন-ভোল্ট ($\\text{eV}$) এককে প্রায় কত?',
            ans: '$2\\text{ eV}$',
            d: ['$4\\text{ eV}$', '$0.5\\text{ eV}$', '$6.2\\text{ eV}$'],
            formula: '$E(\\text{eV}) \\approx \\dfrac{1240}{\\lambda(\\text{nm})}$',
            why: '$hc \\approx 1240\\text{ eV}\\cdot\\text{nm}$ হওয়ায় $1240 / 620 = 2\\text{ eV}$ ১ সেকেন্ডে বের হয়।',
            step: '$E = \\dfrac{1240}{620} = 2\\text{ eV}$',
          },
          {
            sig: 'photon-3100A-4eV',
            q: '$3100\\text{ \\AA}$ তরঙ্গদৈর্ঘ্যের অতিবেগুনি আলোর একটি ফোটনের শক্তি প্রায় কত?',
            ans: '$4\\text{ eV}$',
            d: ['$2\\text{ eV}$', '$0.4\\text{ eV}$', '$40\\text{ eV}$'],
            formula: '$E(\\text{eV}) \\approx \\dfrac{12400}{\\lambda(\\text{\\AA})}$',
            why: 'অ্যাংস্ট্রম এককে লবে $12400$ বসালে $12400 / 3100 = 4\\text{ eV}$।',
            step: '$E = \\dfrac{12400}{3100} = 4\\text{ eV}$',
          },
          {
            sig: 'planck-constant-same-dim-angular-momentum',
            q: 'প্ল্যাঙ্কের ধ্রুবক ($h = 6.626\\times 10^{-34}\\text{ J s}$)-এর মাত্রা সমীকরণ কোন ভৌত রাশির মাত্রার সমান?',
            ans: 'কৌণিক ভরবেগ ($[ML^2T^{-1}]$)',
            d: ['রৈখিক ভরবেগ ($[MLT^{-1}]$)', 'শক্তি ($[ML^2T^{-2}]$)', 'ক্ষমতা ($[ML^2T^{-3}]$)'],
            formula: '$[h] = [E][T] = [ML^2T^{-2}][T] = [ML^2T^{-1}] = [mvr]$',
            why: 'জুল-সেকেন্ড ($\\text{J s}$) এবং কৌণিক ভরবেগ $L = nh/2\\pi$ উভয়েরই মাত্রা $[ML^2T^{-1}]$।',
            step: '$[h] = [L] = [ML^2T^{-1}]$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `85-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #86: আলোক-তড়িৎ ক্রিয়া (Photoelectric Effect) ও নিবৃত্তি বিভব (V_0) (১১টি ইউনিক MCQ)
  86: [
    {
      formulaLabel: 'সূত্র ১: আইনস্টাইনের সমীকরণ $hf = \\phi_0 + K_{\\max} = \\phi_0 + eV_0$ ও সূচন কম্পাঙ্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'work2eV-photon3p5eV-K1p5-V1p5',
            q: 'কোনো ধাতুর কার্যাপেক্ষক $2.0\\text{ eV}$। এর ওপর $3.5\\text{ eV}$ শক্তির ফোটন আপতিত হলে নিঃসৃত ইলেকট্রনের সর্বোচ্চ গতিশক্তি ও নিবৃত্তি বিভব কত?',
            ans: '$1.5\\text{ eV}$ এবং $1.5\\text{ V}$',
            d: ['$5.5\\text{ eV}$ এবং $5.5\\text{ V}$', '$1.5\\text{ eV}$ এবং $3.5\\text{ V}$', '$2.0\\text{ eV}$ এবং $1.5\\text{ V}$'],
            formula: '$K_{\\max} = hf - \\phi_0, \\quad eV_0 = K_{\\max}$',
            why: '$3.5 - 2.0 = 1.5\\text{ eV}$ গতিশক্তি এবং একে থামাতে নিবৃত্তি বিভব $V_0 = 1.5\\text{ V}$ লাগে।',
            step: '$K_{\\max} = 1.5\\text{ eV} \\implies V_0 = 1.5\\text{ V}$',
          },
          {
            sig: 'stopping-potential-3V-K3eV',
            q: 'কোনো আলোক-তড়িৎ ক্রিয়া পরীক্ষায় নিবৃত্তি বিভবের (Stopping potential) মান $3\\text{ V}$ হলে নিঃসৃত ইলেকট্রনের সর্বোচ্চ গতিশক্তি কত?',
            ans: '$3\\text{ eV}$ ($4.8\\times 10^{-19}\\text{ J}$)',
            d: ['$1.5\\text{ eV}$', '$6\\text{ eV}$', '$3\\text{ J}$'],
            formula: '$K_{\\max} = eV_0$',
            why: 'নিবৃত্তি বিভব $3\\text{ V}$ হলে সর্বোচ্চ গতিশক্তি সরাসরি $3\\text{ eV} = 3 \\times 1.6\\times 10^{-19} = 4.8\\times 10^{-19}\\text{ J}$।',
            step: '$K_{\\max} = e(3\\text{ V}) = 3\\text{ eV}$',
          },
          {
            sig: 'freq-2f0-Kmax-hf0',
            q: 'একটি ধাতব পৃষ্ঠের সূচন কম্পাঙ্ক $f_0$। এর ওপর $2f_0$ কম্পাঙ্কের আলো আপতিত হলে নিঃসৃত ইলেকট্রনের সর্বোচ্চ গতিশক্তি কত হবে?',
            ans: '$hf_0$',
            d: ['$2hf_0$', '$\\dfrac{1}{2}hf_0$', '$3hf_0$'],
            formula: '$K_{\\max} = h(f - f_0)$',
            why: '$f = 2f_0$ বসালে $K_{\\max} = h(2f_0 - f_0) = hf_0$।',
            step: '$K_{\\max} = 2hf_0 - hf_0 = hf_0$',
          },
          {
            sig: 'threshold-620nm-work-2eV',
            q: 'কোনো ধাতুর সূচন তরঙ্গদৈর্ঘ্য $\\lambda_0 = 620\\text{ nm}$ হলে ধাতুটির কার্যাপেক্ষক ($\\phi_0$) কত?',
            ans: '$2\\text{ eV}$',
            d: ['$4\\text{ eV}$', '$1.5\\text{ eV}$', '$3.1\\text{ eV}$'],
            formula: '$\\phi_0 = \\dfrac{hc}{\\lambda_0} \\approx \\dfrac{1240}{\\lambda_0(\\text{nm})}\\text{ eV}$',
            why: '$1240$-কে সূচন তরঙ্গদৈর্ঘ্য $620\\text{ nm}$ দিয়ে ভাগ করলে কার্যাপেক্ষক $2\\text{ eV}$ পাওয়া যায়।',
            step: '$\\phi_0 = \\dfrac{1240}{620} = 2\\text{ eV}$',
          },
          {
            sig: 'photoelectric-proves-particle-nature',
            q: 'আলোক-তড়িৎ ক্রিয়া (Photoelectric effect) আলোর কোন প্রকৃতি বা ধর্মকে প্রমাণ করে?',
            ans: 'আলোর কণা বা কোয়ান্টাম প্রকৃতি',
            d: ['আলোর তরঙ্গ প্রকৃতি', 'আলোর অনুপ্রস্থ তরঙ্গ ধর্ম', 'আলোর সমবর্তন ধর্ম'],
            formula: 'ফোটন-ইলেকট্রন এক-এক সংঘর্ষ $\\implies$ কণা (কোয়ান্টাম) তত্ত্ব',
            why: 'চিরায়ত তরঙ্গ তত্ত্ব দিয়ে সূচন কম্পাঙ্ক ও তাৎক্ষণিক নিঃসরণ ব্যাখ্যা করা যায় না; প্ল্যাঙ্ক-আইনস্টাইনের ফোটন কণা তত্ত্বই এটি প্রমাণ করে।',
            step: 'আলোক-তড়িৎ ক্রিয়া $\\implies$ কণা প্রকৃতি।',
          },
          {
            sig: 'emission-condition-f-ge-f0',
            q: 'ধাতব পৃষ্ঠ হতে আলোক-ইলেকট্রন নিঃসরণের আবশ্যিক শর্ত কোনটি?',
            ans: '$f \\ge f_0$ (বা $\\lambda \\le \\lambda_0$)',
            d: ['$f \\le f_0$ (বা $\\lambda \\ge \\lambda_0$)', 'আলোর তীব্রতা খুব বেশি হতে হবে', '$f < f_0$ এবং উচ্চ বিভব'],
            formula: '$hf \\ge \\phi_0 \\implies f \\ge f_0 \\iff \\lambda \\le \\lambda_0$',
            why: 'আপতিত ফোটনের কম্পাঙ্ক সূচন কম্পাঙ্কের সমান বা বেশি (অর্থাৎ তরঙ্গদৈর্ঘ্য সূচন তরঙ্গদৈর্ঘ্যের সমান বা কম) হতে হয়।',
            step: '$f \\ge f_0$ বা $\\lambda \\le \\lambda_0$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `86-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: কম্পাঙ্ক বনাম তীব্রতার প্রভাব ও লেখচিত্রের ঢাল ($h$ ও $h/e$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'intensity-double-current-double-K-same',
            q: 'আপতিত আলোর কম্পাঙ্ক স্থির রেখে ($f > f_0$) আলোর **তীব্রতা দ্বিগুণ** করলে নিচের কোনটি ঘটবে?',
            ans: 'আলোক-তড়িৎ প্রবাহ দ্বিগুণ হবে, কিন্তু সর্বোচ্চ গতিশক্তি অপরিবর্তিত থাকবে',
            d: [
              'সর্বোচ্চ গতিশক্তি ও নিবৃত্তি বিভব দ্বিগুণ হবে',
              'আলোক-তড়িৎ প্রবাহ অপরিবর্তিত থাকবে, গতিশক্তি দ্বিগুণ হবে',
              'প্রবাহ ও গতিশক্তি উভয়ই চারগুণ হবে',
            ],
            formula: '$I_{\\text{current}} \\propto \\text{তীব্রতা}, \\quad K_{\\max} = hf - \\phi_0$ (তীব্রতা নিরপেক্ষ)',
            why: 'তীব্রতা দ্বিগুণ করলে ফোটন সংখ্যা দ্বিগুণ হয় বলে নিঃসৃত ইলেকট্রন ও প্রবাহ দ্বিগুণ হয়, কিন্তু প্রতি ফোটনের শক্তি $hf$ এক থাকায় $K_{\\max}$ বদলায় না।',
            step: 'প্রবাহ ২ গুণ, $K_{\\max}$ ও $V_0$ অপরিবর্তিত।',
          },
          {
            sig: 'Kmax-depends-only-on-freq',
            q: 'নিঃসৃত ফটো-ইলেকট্রনের সর্বোচ্চ গতিশক্তি ($K_{\\max}$) ও নিবৃত্তি বিভব ($V_0$) নিচের কোনটির ওপর নির্ভর করে?',
            ans: 'আপতিত আলোর কম্পাঙ্ক ($f$) ও ধাতুর কার্যাপেক্ষকের ওপর',
            d: [
              'আপতিত আলোর তীব্রতার ওপর',
              'আলো আপতনের সময়কালের ওপর',
              'ধাতব পাতের ক্ষেত্রফলের ওপর',
            ],
            formula: '$K_{\\max} = eV_0 = hf - \\phi_0$',
            why: 'সমীকরণে কেবল কম্পাঙ্ক $f$ এবং ধাতুর নিজস্ব কার্যাপেক্ষক $\\phi_0$ বিদ্যমান; তীব্রতা বা ক্ষেত্রফল নেই।',
            step: '$K_{\\max}$ ও $V_0$ নির্ভর করে $f$ ও $\\phi_0$-এর ওপর।',
          },
          {
            sig: 'below-threshold-high-intensity-zero-current',
            q: 'আপতিত আলোর কম্পাঙ্ক সূচন কম্পাঙ্ক অপেক্ষা কম ($f < f_0$) রেখে আলোর তীব্রতা ১০ গুণ বাড়ালে ফটো-তড়িৎ প্রবাহ কত হবে?',
            ans: 'শূন্য ($0$, কোনো ইলেকট্রন নির্গত হবে না)',
            d: ['$10$ গুণ বৃদ্ধি পাবে', '$100$ গুণ বৃদ্ধি পাবে', 'সামান্য প্রবাহ পাওয়া যাবে'],
            formula: '$f < f_0 \\implies hf < \\phi_0 \\implies$ নিঃসরণ অসম্ভব ($I = 0$)',
            why: 'একটি ফোটনের শক্তি কার্যাপেক্ষকের চেয়ে কম হলে ফোটনের সংখ্যা (তীব্রতা) যতই বাড়ানো হোক, একটিও ইলেকট্রন মুক্ত হতে পারে না।',
            step: '$f < f_0 \\implies I = 0$',
          },
          {
            sig: 'slope-Kmax-vs-f-is-h',
            q: 'ফটো-ইলেকট্রনের সর্বোচ্চ গতিশক্তি ($K_{\\max}$) বনাম আপতিত আলোর কম্পাঙ্ক ($f$) লেখচিত্রের ঢাল কোন ধ্রুবকের সমান?',
            ans: 'প্ল্যাঙ্কের ধ্রুবক ($h$)',
            d: ['$\\dfrac{h}{e}$', 'কার্যাপেক্ষক ($\\phi_0$)', 'ইলেকট্রনের আধান ($e$)'],
            formula: '$K_{\\max} = h f - \\phi_0 \\;\\; (y = mx + c \\implies m = h)$',
            why: '$y$-অক্ষে $K_{\\max}$ ও $x$-অক্ষে $f$ বসালে সরলরেখার ঢাল $m = h$ হয়।',
            step: '$K_{\\max}\\text{–}f$ রেখার ঢাল $= h$',
          },
          {
            sig: 'slope-V0-vs-f-is-h-by-e',
            q: 'নিবৃত্তি বিভব ($V_0$) বনাম আপতিত আলোর কম্পাঙ্ক ($f$) সরলরেখার ঢাল কত?',
            ans: '$\\dfrac{h}{e}$',
            d: ['$h$', '$e\\,h$', '$\\dfrac{e}{h}$'],
            formula: '$eV_0 = hf - \\phi_0 \\implies V_0 = \\left(\\dfrac{h}{e}\\right)f - \\dfrac{\\phi_0}{e}$',
            why: 'সমীকরণকে $e$ দিয়ে ভাগ করলে $V_0$ বনাম $f$ সরলরেখার ঢাল $h/e$ পাওয়া যায়।',
            step: '$V_0\\text{–}f$ রেখার ঢাল $= \\dfrac{h}{e}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `86-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #87: ডি-ব্রগলি তরঙ্গদৈর্ঘ্য, কম্পটন ক্রিয়া ও হাইজেনবার্গ অনিশ্চয়তা নীতি (১১টি ইউনিক MCQ)
  87: [
    {
      formulaLabel: 'সূত্র ১: ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ($\\lambda = h/p$) ও কম্পটন তরঙ্গদৈর্ঘ্য ($\\lambda_c = h/m_0c$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'compton-ratio-neutron-electron-x-by-y-ju25',
            q: 'নিউট্রনের ভর ইলেকট্রনের ভরের $\\dfrac{x}{y}$ গুণ হলে ইলেকট্রনের কম্পটন তরঙ্গদৈর্ঘ্য নিউট্রনের কম্পটন তরঙ্গদৈর্ঘ্যের কত গুণ? [JU A 25-26 Set M]',
            ans: '$\\dfrac{x}{y}$ গুণ',
            d: ['$\\dfrac{y}{x}$ গুণ', '$\\sqrt{\\dfrac{x}{y}}$ গুণ', '$\\left(\\dfrac{x}{y}\\right)^2$ গুণ'],
            formula: '$\\lambda_c = \\dfrac{h}{m_0 c} \\propto \\dfrac{1}{m_0} \\implies \\dfrac{\\lambda_{c,e}}{\\lambda_{c,n}} = \\dfrac{m_n}{m_e}$',
            why: 'কম্পটন তরঙ্গদৈর্ঘ্য স্থির ভরের ব্যস্তানুপাতিক; তাই $m_n / m_e = x/y$ হলে $\\lambda_{c,e} / \\lambda_{c,n} = x/y$ গুণ হয়।',
            step: '$\\dfrac{\\lambda_{c,e}}{\\lambda_{c,n}} = \\dfrac{m_n}{m_e} = \\dfrac{x}{y}$',
          },
          {
            sig: 'electron-compton-wavelength-0p0243A',
            q: 'একটি ইলেকট্রনের কম্পটন তরঙ্গদৈর্ঘ্য ($\\lambda_c = h/m_e c$)-এর মান কত?',
            ans: '$0.0243\\text{ \\AA}$ ($2.43\\times 10^{-12}\\text{ m}$)',
            d: ['$0.53\\text{ \\AA}$', '$2.43\\text{ \\AA}$', '$0.0486\\text{ \\AA}$'],
            formula: '$\\lambda_c = \\dfrac{h}{m_e c} \\approx 2.43\\times 10^{-12}\\text{ m} = 0.0243\\text{ \\AA}$',
            why: '$h$, ইলেকট্রনের ভর $m_e$ এবং $c$-এর মান বসালে ইলেকট্রনের কম্পটন তরঙ্গদৈর্ঘ্য $0.0243\\text{ \\AA}$ পাওয়া যায়।',
            step: '$\\lambda_{c,e} = 0.0243\\text{ \\AA}$',
          },
          {
            sig: 'compton-max-shift-180deg-2lambdac',
            q: 'কম্পটন বিক্ষেপণে বিক্ষেপণ কোণ $\\phi = 180^\\circ$ হলে ফোটনের তরঙ্গদৈর্ঘ্যের সর্বাধিক পরিবর্তন ($\\Delta\\lambda_{\\max}$) কত হয়?',
            ans: '$\\dfrac{2h}{m_0 c}$ ($0.0486\\text{ \\AA}$)',
            d: ['$\\dfrac{h}{m_0 c}$ ($0.0243\\text{ \\AA}$)', 'শূন্য ($0$)', '$\\dfrac{h}{2m_0 c}$'],
            formula: '$\\Delta\\lambda = \\dfrac{h}{m_0 c}(1 - \\cos 180^\\circ) = \\dfrac{2h}{m_0 c}$',
            why: '$\\cos 180^\\circ = -1$ বসালে $1 - (-1) = 2$, ফলে সর্বাধিক পরিবর্তন $2\\lambda_c = 0.0486\\text{ \\AA}$।',
            step: '$\\Delta\\lambda_{\\max} = 2\\lambda_c = \\dfrac{2h}{m_0 c}$',
          },
          {
            sig: 'same-K-max-de-broglie-electron',
            q: 'একটি ইলেকট্রন, একটি প্রোটন এবং একটি আলফা কণার **গতিশক্তি ($K$) সমান** হলে কোনটির ডি-ব্রগলি তরঙ্গদৈর্ঘ্য সবচেয়ে বেশি হবে?',
            ans: 'ইলেকট্রনের',
            d: ['আলফা কণার', 'প্রোটনের', 'তিনটিরই সমান হবে'],
            formula: '$\\lambda = \\dfrac{h}{\\sqrt{2mK}} \\implies \\lambda \\propto \\dfrac{1}{\\sqrt{m}}$ (যখন $K$ সমান)',
            why: 'সমান গতিশক্তিতে ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ভরের বর্গমূলের ব্যস্তানুপাতিক; ইলেকট্রনের ভর সবচেয়ে কম বলে এর $\\lambda$ সবচেয়ে বেশি।',
            step: '$m_e < m_p < m_\\alpha \\implies \\lambda_e$ সর্বাধিক।',
          },
          {
            sig: 'de-broglie-momentum-double-half',
            q: 'কোনো গতিশীল কণার রৈখিক ভরবেগ দ্বিগুণ ($2p$) করা হলে এর ডি-ব্রগলি তরঙ্গদৈর্ঘ্য কত হবে?',
            ans: 'অর্ধেক হবে ($\\dfrac{\\lambda}{2}$)',
            d: ['দ্বিগুণ হবে ($2\\lambda$)', 'এক-চতুর্থাংশ হবে ($\\dfrac{\\lambda}{4}$)', 'অপরিবর্তিত থাকবে'],
            formula: '$\\lambda = \\dfrac{h}{p} \\implies \\lambda \\propto \\dfrac{1}{p}$',
            why: 'ডি-ব্রগলি তরঙ্গদৈর্ঘ্য ভরবেগের ব্যস্তানুপাতিক, তাই ভরবেগ দ্বিগুণ করলে তরঙ্গদৈর্ঘ্য অর্ধেক হয়।',
            step: '$p\' = 2p \\implies \\lambda\' = \\dfrac{\\lambda}{2}$',
          },
          {
            sig: 'compton-scattered-wavelength-increases',
            q: 'কম্পটন ক্রিয়ায় মুক্ত ইলেকট্রনের সাথে সংঘর্ষের পর বিক্ষিপ্ত এক্স-রে ফোটনের তরঙ্গদৈর্ঘ্য ও কম্পাঙ্কের কী পরিবর্তন ঘটে?',
            ans: 'তরঙ্গদৈর্ঘ্য বৃদ্ধি পায় এবং কম্পাঙ্ক হ্রাস পায়',
            d: [
              'তরঙ্গদৈর্ঘ্য হ্রাস পায় এবং কম্পাঙ্ক বৃদ্ধি পায়',
              'তরঙ্গদৈর্ঘ্য ও কম্পাঙ্ক উভয়ই অপরিবর্তিত থাকে',
              'তরঙ্গদৈর্ঘ্য ও কম্পাঙ্ক উভয়ই বৃদ্ধি পায়',
            ],
            formula: '$E\' < E \\implies f\' < f \\implies \\lambda\' > \\lambda$',
            why: 'সংঘর্ষে ফোটন তার কিছু শক্তি ইলেকট্রনকে দিয়ে দেয়, ফলে বিক্ষিপ্ত ফোটনের শক্তি ও কম্পাঙ্ক কমে এবং তরঙ্গদৈর্ঘ্য বাড়ে।',
            step: '$\\lambda\' > \\lambda$ এবং $f\' < f$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `87-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: হাইজেনবার্গের অনিশ্চয়তা নীতি ($\\Delta x\\Delta p \\ge h/4\\pi$) ও বস্তুতরঙ্গ পরীক্ষা',
      generate: (rng) => {
        const cases = [
          {
            sig: 'position-uncertainty-up-momentum-down-ju25',
            q: 'হাইজেনবার্গের অনিশ্চয়তা নীতি অনুসারে কণার অবস্থান-অনিশ্চয়তা ($\\Delta x$) বৃদ্ধি পেলে ন্যূনতম ভরবেগ-অনিশ্চয়তার ($\\Delta p$) কী পরিবর্তন হয়? [JU A 25-26 Set Q]',
            ans: 'হ্রাস পায়',
            d: ['বৃদ্ধি পায়', 'অপরিবর্তিত থাকে', 'শূন্য হয়ে যায়'],
            formula: '$(\\Delta p)_{\\min} = \\dfrac{h}{4\\pi\\,\\Delta x} \\implies \\Delta p \\propto \\dfrac{1}{\\Delta x}$',
            why: 'অবস্থান ও ভরবেগের ন্যূনতম অনিশ্চয়তার গুণফল ধ্রুবক ($h/4\\pi$), তাই একটি বৃদ্ধি পেলে অপরটি ব্যস্তানুপাতে হ্রাস পায়।',
            step: '$\\Delta x \\uparrow \\implies \\Delta p \\downarrow$',
          },
          {
            sig: 'heisenberg-formula-h-by-4pi',
            q: 'কণার অবস্থান ও ভরবেগ নির্ণয়ে হাইজেনবার্গের অনিশ্চয়তা নীতির সঠিক গাণিতিক রূপ কোনটি?',
            ans: '$\\Delta x \\cdot \\Delta p \\ge \\dfrac{h}{4\\pi}$',
            d: ['$\\Delta x \\cdot \\Delta p \\ge \\dfrac{h}{2\\pi}$', '$\\Delta x \\cdot \\Delta p \\le \\dfrac{h}{4\\pi}$', '$\\Delta x \\cdot \\Delta p = h$'],
            formula: '$\\Delta x \\cdot \\Delta p \\ge \\dfrac{\\hbar}{2} = \\dfrac{h}{4\\pi}$',
            why: '$\\hbar = h/2\\pi$ হওয়ায় $\\hbar / 2 = h / 4\\pi$—হরে অবশ্যই $4\\pi$ থাকে ($2\\pi$ নয়!)।',
            step: '$\\Delta x \\cdot \\Delta p \\ge \\dfrac{h}{4\\pi}$',
          },
          {
            sig: 'exact-position-infinite-momentum-uncertainty',
            q: 'কোনো গতিশীল কণার অবস্থান যদি শতভাগ নির্ভুলভাবে ($\\Delta x = 0$) পরিমাপ করা হয়, তবে এর ভরবেগের অনিশ্চয়তা ($\\Delta p$) কত হবে?',
            ans: 'অসীম ($\\infty$)',
            d: ['শূন্য ($0$)', '$\\dfrac{h}{4\\pi}$', '$1$'],
            formula: '$\\Delta p \\ge \\dfrac{h}{4\\pi \\cdot 0} = \\infty$',
            why: '$\\Delta x = 0$ হলে হরে শূন্য বসায় ভরবেগ নির্ণয়ের অনিশ্চয়তা অসীম হয়ে যায়।',
            step: '$\\Delta x = 0 \\implies \\Delta p = \\infty$',
          },
          {
            sig: 'energy-time-uncertainty-relation',
            q: 'শক্তি ($\\Delta E$) ও সময় ($\\Delta t$) পরিমাপের ক্ষেত্রে হাইজেনবার্গের অনিশ্চয়তা সম্পর্ক কোনটি?',
            ans: '$\\Delta E \\cdot \\Delta t \\ge \\dfrac{h}{4\\pi}$',
            d: ['$\\Delta E \\cdot \\Delta t = 0$', '$\\dfrac{\\Delta E}{\\Delta t} \\ge \\dfrac{h}{4\\pi}$', '$\\Delta E \\cdot \\Delta t \\le h$'],
            formula: '$\\Delta E \\cdot \\Delta t \\ge \\dfrac{\\hbar}{2} = \\dfrac{h}{4\\pi}$',
            why: 'অবস্থান-ভরবেগের মতো শক্তি ও সময়ের যুগপৎ পরিমাপের ন্যূনতম অনিশ্চয়তার গুণফলও $h/4\\pi$-এর সমান বা বড়।',
            step: '$\\Delta E \\cdot \\Delta t \\ge \\dfrac{h}{4\\pi}$',
          },
          {
            sig: 'davisson-germer-electron-diffraction',
            q: 'ইলেকট্রনের ডি-ব্রগলি তরঙ্গ ধর্ম সর্বপ্রথম কোন পরীক্ষার মাধ্যমে প্রত্যক্ষভাবে প্রমাণিত হয়?',
            ans: 'ডেভিসন ও জার্মারের ইলেকট্রন অপবর্তন পরীক্ষা',
            d: ['মাইকেলসন-মর্লির পরীক্ষা', 'মিলিকানের তৈলবিন্দু পরীক্ষা', 'রাদারফোর্ডের আলফা কণা বিচ্ছুরণ পরীক্ষা'],
            formula: 'নিকেল কেলাসে ইলেকট্রন অপবর্তন $\\implies$ ডেভিসন-জার্মার পরীক্ষা',
            why: 'ডেভিসন ও জার্মার নিকেল কেলাস দ্বারা ইলেকট্রন রশ্মির অপবর্তন ঘটিয়ে ডি-ব্রগলির বস্তুতরঙ্গ তত্ত্ব প্রমাণ করেন।',
            step: 'ইলেকট্রনের তরঙ্গ ধর্ম প্রমাণ = ডেভিসন-জার্মার পরীক্ষা।',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `87-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #88: এক্স-রে (X-ray) উৎপাদন, ন্যূনতম তরঙ্গদৈর্ঘ্য ও কৃষ্ণবস্তু বিকিরণ (১০টি ইউনিক MCQ)
  88: [
    {
      formulaLabel: 'সূত্র ১: এক্স-রে উৎপাদন ও ন্যূনতম তরঙ্গদৈর্ঘ্য $\\lambda_{\\min} \\approx 12400/V\\text{ \\AA}$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'xray-12p4kV-1A-ju',
            q: 'একটি এক্স-রে নলে $12.4\\text{ kV}$ বিভব পার্থক্য প্রয়োগ করলে উৎপন্ন এক্স-রের ন্যূনতম তরঙ্গদৈর্ঘ্য ($\\lambda_{\\min}$) প্রায় কত হবে? [JU A]',
            ans: '$1\\text{ \\AA}$ ($10^{-10}\\text{ m}$)',
            d: ['$10\\text{ \\AA}$', '$0.1\\text{ \\AA}$', '$1000\\text{ \\AA}$'],
            formula: '$\\lambda_{\\min} \\approx \\dfrac{12400}{V(\\text{Volt})}\\text{ \\AA}$',
            why: '$12.4\\text{ kV} = 12400\\text{ V}$ বসালে $\\lambda_{\\min} = 12400 / 12400 = 1\\text{ \\AA}$।',
            step: '$\\lambda_{\\min} = \\dfrac{12400}{12400} = 1\\text{ \\AA}$',
          },
          {
            sig: 'xray-31kV-0p4A',
            q: 'একটি এক্স-রে নলে $31\\text{ kV}$ বিভব পার্থক্য প্রয়োগ করলে নির্গত এক্স-রের ন্যূনতম তরঙ্গদৈর্ঘ্য প্রায় কত হবে?',
            ans: '$0.4\\text{ \\AA}$',
            d: ['$4\\text{ \\AA}$', '$2.5\\text{ \\AA}$', '$0.04\\text{ \\AA}$'],
            formula: '$\\lambda_{\\min} \\approx \\dfrac{12400}{V}\\text{ \\AA}$',
            why: '$V = 31000\\text{ V}$; যেহেতু $31 \\times 4 = 124$, তাই $12400 / 31000 = 12.4 / 31 = 0.4\\text{ \\AA}$।',
            step: '$\\lambda_{\\min} = \\dfrac{12400}{31000} = 0.4\\text{ \\AA}$',
          },
          {
            sig: 'xray-voltage-double-lambda-half-penetrating-up',
            q: 'এক্স-রে নলের ত্বরক বিভব পার্থক্য ($V$) দ্বিগুণ করা হলে উৎপন্ন এক্স-রের ন্যূনতম তরঙ্গদৈর্ঘ্য ও ভেদন ক্ষমতার কী পরিবর্তন ঘটবে?',
            ans: 'ন্যূনতম তরঙ্গদৈর্ঘ্য অর্ধেক হবে এবং ভেদন ক্ষমতা বৃদ্ধি পাবে',
            d: [
              'ন্যূনতম তরঙ্গদৈর্ঘ্য দ্বিগুণ হবে এবং ভেদন ক্ষমতা হ্রাস পাবে',
              'ন্যূনতম তরঙ্গদৈর্ঘ্য অর্ধেক হবে এবং ভেদন ক্ষমতা হ্রাস পাবে',
              'উভয়ই অপরিবর্তিত থাকবে',
            ],
            formula: '$\\lambda_{\\min} = \\dfrac{hc}{eV} \\propto \\dfrac{1}{V}$',
            why: 'বিভব দ্বিগুণ করলে সর্বোচ্চ কম্পাঙ্ক দ্বিগুণ ও ন্যূনতম তরঙ্গদৈর্ঘ্য অর্ধেক হয়, ফলে কঠিন এক্স-রে তৈরি হয়ে ভেদন ক্ষমতা বাড়ে।',
            step: '$V \\to 2V \\implies \\lambda_{\\min} \\to \\dfrac{\\lambda_{\\min}}{2}$, ভেদন ক্ষমতা বাড়ে।',
          },
          {
            sig: 'xray-nature-inverse-photoelectric',
            q: 'এক্স-রে (X-ray) মূলত কী এবং এর উৎপাদন কোন ভৌত প্রক্রিয়ার ঠিক বিপরীত ঘটনা?',
            ans: 'আধানহীন তড়িৎচৌম্বকীয় তরঙ্গ; আলোক-তড়িৎ ক্রিয়ার বিপরীত প্রক্রিয়া',
            d: [
              'ঋণাত্মক ইলেকট্রন প্রবাহ; কম্পটন ক্রিয়ার বিপরীত',
              'ধনাত্মক আয়ন প্রবাহ; নিউক্লিয়ার ফিশনের বিপরীত',
              'যান্ত্রিক তরঙ্গ; আলোক-তড়িৎ ক্রিয়ার অনুরূপ',
            ],
            formula: 'ইলেকট্রন $\\to$ ফোটন (এক্স-রে) $\\equiv$ আলোক-তড়িৎ ক্রিয়ার বিপরীত',
            why: 'আলোক-তড়িৎ ক্রিয়ায় ফোটন পড়ে ইলেকট্রন বের হয়, আর এক্স-রে নলে দ্রুতগামী ইলেকট্রন ধাতুতে আঘাত করে এক্স-রে ফোটন তৈরি করে।',
            step: 'এক্স-রে = আধানহীন তড়িৎচৌম্বকীয় তরঙ্গ (আলোক-তড়িৎ ক্রিয়ার বিপরীত)।',
          },
          {
            sig: 'xray-target-tungsten-high-Z-melting',
            q: 'এক্স-রে নলের লক্ষ্যবস্তু (Target) তৈরিতে টাংস্টেন বা মলিবডেনাম ধাতু ব্যবহৃত হয় কেন?',
            ans: 'এদের পারমাণবিক সংখ্যা ও গলনাঙ্ক উভয়ই অনেক বেশি বলে',
            d: [
              'এদের পারমাণবিক সংখ্যা কম ও গলনাঙ্ক কম বলে',
              'এদের কার্যাপেক্ষক শূন্য বলে',
              'এরা কক্ষ তাপমাত্রায় তেজস্ক্রিয় বলে',
            ],
            formula: 'উপযুক্ত এক্স-রে লক্ষ্যবস্তু: উচ্চ $Z$ + উচ্চ গলনাঙ্ক',
            why: 'ইলেকট্রনের শক্তি দক্ষভাবে এক্স-রেতে নিতে উচ্চ পারমাণবিক সংখ্যা এবং উৎপন্ন প্রচণ্ড তাপে না গলার জন্য উচ্চ গলনাঙ্ক প্রয়োজন।',
            step: 'টাংস্টেন: উচ্চ পারমাণবিক সংখ্যা ও উচ্চ গলনাঙ্ক।',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `88-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: কৃষ্ণবস্তু বিকিরণ — ভিনের সরণ ($\\lambda_m T = b$) ও স্টিফানের সূত্র ($E = \\sigma T^4$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'wien-displacement-law',
            q: 'কৃষ্ণবস্তুর সর্বাধিক বিকিরণের তরঙ্গদৈর্ঘ্য ($\\lambda_m$) ও পরম তাপমাত্রার ($T$) সম্পর্ক বা **ভিনের সরণ সূত্র** কোনটি?',
            ans: '$\\lambda_m T = \\text{ধ্রুবক}$ ($2.898\\times 10^{-3}\\text{ m K}$)',
            d: ['$\\dfrac{\\lambda_m}{T} = \\text{ধ্রুবক}$', '$\\lambda_m T^4 = \\text{ধ্রুবক}$', '$\\lambda_m^2 T = \\text{ধ্রুবক}$'],
            formula: '$\\lambda_m T = b = 2.898\\times 10^{-3}\\text{ m K}$',
            why: 'ভিনের সরণ সূত্রানুসারে কৃষ্ণবস্তুর সর্বাধিক শক্তির তরঙ্গদৈর্ঘ্য তার পরম তাপমাত্রার ব্যস্তানুপাতিক ($\\lambda_m T = \\text{ধ্রুবক}$)।',
            step: '$\\lambda_m T = \\text{ধ্রুবক}$',
          },
          {
            sig: 'stefan-temp-double-16x',
            q: 'কোনো কৃষ্ণবস্তুর পরম তাপমাত্রা দ্বিগুণ ($2T$) করা হলে একক ক্ষেত্রফল হতে প্রতি সেকেন্ডে বিকিরিত শক্তি কত গুণ হবে?',
            ans: '$16$ গুণ',
            d: ['$4$ গুণ', '$8$ গুণ', '$2$ গুণ'],
            formula: '$E = \\sigma T^4 \\implies \\dfrac{E_2}{E_1} = \\left(\\dfrac{2T}{T}\\right)^4$',
            why: 'স্টিফান-বোল্টজম্যান সূত্রানুসারে বিকিরিত ক্ষমতা পরম তাপমাত্রার চতুর্থ ঘাতের সমানুপাতিক: $2^4 = 16$ গুণ।',
            step: '$E\' = 2^4 E = 16E$',
          },
          {
            sig: 'wien-1000K-to-2000K-lambda-half',
            q: '$1000\\text{ K}$ তাপমাত্রার কৃষ্ণবস্তুর সর্বাধিক বিকিরণের তরঙ্গদৈর্ঘ্য $\\lambda_m$ হলে $2000\\text{ K}$ তাপমাত্রায় সর্বাধিক বিকিরণের তরঙ্গদৈর্ঘ্য কত হবে?',
            ans: '$\\dfrac{\\lambda_m}{2}$',
            d: ['$2\\lambda_m$', '$\\dfrac{\\lambda_m}{16}$', '$\\dfrac{\\lambda_m}{4}$'],
            formula: '$\\lambda_{m1} T_1 = \\lambda_{m2} T_2$',
            why: 'পরম তাপমাত্রা দ্বিগুণ ($1000\\text{ K} \\to 2000\\text{ K}$) হওয়ায় $\\lambda_m$ অর্ধেক হয়ে $\\lambda_m / 2$ হয়।',
            step: '$\\lambda_{m2} = \\lambda_m \\times \\dfrac{1000}{2000} = \\dfrac{\\lambda_m}{2}$',
          },
          {
            sig: 'stefan-constant-unit',
            q: 'স্টিফান-বোল্টজম্যান ধ্রুবক ($\\sigma = 5.67\\times 10^{-8}$)-এর SI একক কোনটি?',
            ans: '$\\text{W m}^{-2}\\text{K}^{-4}$',
            d: ['$\\text{J m}^{-2}\\text{K}^{-4}$', '$\\text{W m}^2\\text{K}^{-4}$', '$\\text{W m}^{-2}\\text{K}^{-1}$'],
            formula: '$\\sigma = \\dfrac{E}{T^4} = \\dfrac{\\text{W m}^{-2}}{\\text{K}^4} = \\text{W m}^{-2}\\text{K}^{-4}$',
            why: 'একক ক্ষেত্রফলে প্রতি সেকেন্ডে বিকিরিত শক্তি ($\\text{J s}^{-1}\\text{m}^{-2} = \\text{W m}^{-2}$)-কে $T^4$ দিয়ে ভাগ করলে একক $\\text{W m}^{-2}\\text{K}^{-4}$ হয়।',
            step: '$\\sigma$-এর একক $= \\text{W m}^{-2}\\text{K}^{-4}$',
          },
          {
            sig: 'stefan-temp-ratio-1-3-power-1-81',
            q: 'দুটি কৃষ্ণবস্তুর পরম তাপমাত্রার অনুপাত $1 : 3$ হলে তাদের একক ক্ষেত্রফল হতে বিকিরিত ক্ষমতার অনুপাত ($E_1 : E_2$) কত?',
            ans: '$1 : 81$',
            d: ['$1 : 9$', '$1 : 27$', '$1 : 3$'],
            formula: '$E_1 : E_2 = T_1^4 : T_2^4$',
            why: '$1^4 : 3^4 = 1 : 81$।',
            step: '$E_1 : E_2 = 1^4 : 3^4 = 1 : 81$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `88-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],
};
