import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ১৪: স্থির তড়িৎ (#73–#77) — জবি 'ক', কৃষি গুচ্ছ ও জাবি 'ক' সেলফ-সাফিশিয়েন্ট MCQ জেনারেটর
export const GEN_CH14_STATIC_ELECTRICITY: Record<number, SubFormulaGenerator[]> = {
  // #73: কুলম্বের সূত্র, তড়িৎ প্রাবল্য (E) ও মধ্যবিন্দুতে শূন্য প্রাবল্য শর্টকাট (১১টি ইউনিক MCQ)
  73: [
    {
      formulaLabel: 'সূত্র ১: কুলম্বের সূত্র $F \\propto q_1q_2/r^2$, মাধ্যমের পরাবৈদ্যুতিক ধ্রুবক ও কোয়ান্টায়ন',
      generate: (rng) => {
        const cases = [
          {
            sig: 'coulomb-400N-2r-100N-ju25',
            q: 'দুটি বিন্দু চার্জের মধ্যবর্তী বিকর্ষণ বল $400\\text{ N}$। তাদের মধ্যবর্তী দূরত্ব দ্বিগুণ করা হলে বিকর্ষণ বলের মান কত হবে? [JU A 25-26 Set M]',
            ans: '$100\\text{ N}$',
            d: ['$200\\text{ N}$', '$800\\text{ N}$', '$1600\\text{ N}$'],
            formula: '$F \\propto \\dfrac{1}{r^2} \\implies F\' = \\dfrac{F}{n^2}$',
            why: 'দূরত্ব দ্বিগুণ ($n = 2$) করলে কুলম্ব বল $1/2^2 = 1/4$ গুণ হয়ে $400 / 4 = 100\\text{ N}$ হয়।',
            step: '$F\' = \\dfrac{400}{2^2} = 100\\text{ N}$',
          },
          {
            sig: 'force-in-water-K80-1N',
            q: 'বায়ুতে দুটি বিন্দু চার্জের মধ্যকার কুলম্ব বল $80\\text{ N}$ হলে পানিতে ($K = 80$) একই দূরত্বে তাদের মধ্যকার বল কত হবে?',
            ans: '$1\\text{ N}$',
            d: ['$80\\text{ N}$', '$6400\\text{ N}$', '$0\\text{ N}$'],
            formula: '$F_{\\text{med}} = \\dfrac{F_{\\text{air}}}{K}$',
            why: 'পরাবৈদ্যুতিক ধ্রুবক $K = 80$ বিশিষ্ট মাধ্যমে তড়িৎ বল $80$ গুণ কমে $80 / 80 = 1\\text{ N}$ হয়।',
            step: '$F_{\\text{water}} = \\dfrac{80}{80} = 1\\text{ N}$',
          },
          {
            sig: 'two-1C-1m-9e9N',
            q: 'বায়ুতে বা শূন্যস্থানে দুটি $1\\text{ C}$ সমমানের বিন্দু চার্জ পরস্পর হতে $1\\text{ m}$ দূরত্বে থাকলে তাদের মধ্যকার বল কত?',
            ans: '$9\\times 10^9\\text{ N}$',
            d: ['$1\\text{ N}$', '$8.854\\times 10^{-12}\\text{ N}$', '$9\\times 10^{-9}\\text{ N}$'],
            formula: '$F = \\dfrac{1}{4\\pi\\varepsilon_0}\\dfrac{q_1 q_2}{r^2} = 9\\times 10^9\\dfrac{1\\times 1}{1^2}$',
            why: '$q_1 = q_2 = 1\\text{ C}$ ও $r = 1\\text{ m}$ বসালে বল সরাসরি কুলম্ব ধ্রুবক $9\\times 10^9\\text{ N}$-এর সমান হয়।',
            step: '$F = 9\\times 10^9\\text{ N}$',
          },
          {
            sig: 'charges-2x-dist-half-16F',
            q: 'দুটি বিন্দু চার্জের প্রত্যেকটির মান দ্বিগুণ এবং মধ্যবর্তী দূরত্ব অর্ধেক করা হলে তড়িৎ বল পূর্বের কত গুণ হবে?',
            ans: '$16$ গুণ',
            d: ['$4$ গুণ', '$8$ গুণ', '$2$ গুণ'],
            formula: '$F\' = F \\cdot \\dfrac{2 \\times 2}{(1/2)^2}$',
            why: 'লবে চার্জ দ্বয়ের গুণফল $2 \\times 2 = 4$ গুণ এবং হরে দূরত্বের বর্গ $1/4$ হওয়ায় মোট বল $4 \\times 4 = 16$ গুণ হয়।',
            step: '$F\' = \\dfrac{4}{1/4}F = 16F$',
          },
          {
            sig: 'electrons-in-1C-6p25e18',
            q: '$1\\text{ C}$ ঋণাত্মক চার্জে কতটি অতিরিক্ত ইলেকট্রন বিদ্যমান থাকে? ($e = 1.6\\times 10^{-19}\\text{ C}$)',
            ans: '$6.25\\times 10^{18}$টি',
            d: ['$1.6\\times 10^{19}$টি', '$6.25\\times 10^{19}$টি', '$6.02\\times 10^{23}$টি'],
            formula: '$q = ne \\implies n = \\dfrac{q}{e}$',
            why: '$1$-কে $1.6\\times 10^{-19}$ দিয়ে ভাগ করলে $\\frac{10}{1.6}\\times 10^{18} = 6.25\\times 10^{18}$টি ইলেকট্রন পাওয়া যায়।',
            step: '$n = \\dfrac{1}{1.6\\times 10^{-19}} = 6.25\\times 10^{18}$টি',
          },
          {
            sig: 'metal-dielectric-constant-inf',
            q: 'ধাতু বা আদর্শ সুপরিবাহী পদার্থের পরাবৈদ্যুতিক ধ্রুবক ($K$)-এর মান কত?',
            ans: 'অসীম ($\\infty$)',
            d: ['$0$', '$1$', '$80$'],
            formula: 'ধাতুর অভ্যন্তরে $E = 0 \\implies K = \\infty$',
            why: 'সুপরিবাহী ধাতুর অভ্যন্তরে স্থির তড়িৎ ক্ষেত্র শূন্য হওয়ায় এর পরাবৈদ্যুতিক ধ্রুবক অসীম ($\\infty$)।',
            step: 'ধাতুর ক্ষেত্রে $K = \\infty$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `73-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: তড়িৎ প্রাবল্য ($E$) ও শূন্য প্রাবল্য বিন্দু $x = d/(1 + \\sqrt{q_2/q_1})$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'null-point-4uC-9uC-10cm-4cm',
            q: '$+4\\,\\mu\\text{C}$ এবং $+9\\,\\mu\\text{C}$ মানের দুটি বিন্দু চার্জ পরস্পর হতে $10\\text{ cm}$ দূরে অবস্থিত। $+4\\,\\mu\\text{C}$ চার্জ হতে কত দূরে লব্ধি তড়িৎ প্রাবল্য শূন্য হবে?',
            ans: '$4\\text{ cm}$',
            d: ['$6\\text{ cm}$', '$5\\text{ cm}$', '$3.08\\text{ cm}$'],
            formula: '$x = \\dfrac{d}{1 + \\sqrt{q_2/q_1}}$',
            why: '$\\sqrt{9/4} = 3/2 = 1.5$; তাই ছোট চার্জ $+4\\,\\mu\\text{C}$ হতে দূরত্ব $x = \\frac{10}{1 + 1.5} = \\frac{10}{2.5} = 4\\text{ cm}$।',
            step: '$x = \\dfrac{10}{1 + 1.5} = 4\\text{ cm}$',
          },
          {
            sig: 'null-point-q-4q-d-by-3',
            q: '$+q$ এবং $+4q$ মানের দুটি বিন্দু চার্জ $d$ দূরত্বে স্থাপিত হলে $+q$ চার্জ হতে কত দূরত্বে তড়িৎ ক্ষেত্র প্রাবল্য শূন্য হবে?',
            ans: '$\\dfrac{d}{3}$',
            d: ['$\\dfrac{d}{2}$', '$\\dfrac{d}{5}$', '$\\dfrac{2d}{3}$'],
            formula: '$x = \\dfrac{d}{1 + \\sqrt{4q/q}}$',
            why: '$\\sqrt{4} = 2$ বসালে ছোট চার্জ $+q$ হতে দূরত্ব সরাসরি $\\frac{d}{1 + 2} = \\frac{d}{3}$ পাওয়া যায়।',
            step: '$x = \\dfrac{d}{1 + 2} = \\dfrac{d}{3}$',
          },
          {
            sig: 'electric-field-si-units',
            q: 'তড়িৎ ক্ষেত্র প্রাবল্য ($E$)-এর সমতুল্য SI একক যুগল নিচের কোনটি?',
            ans: '$\\text{N C}^{-1}$ এবং $\\text{V m}^{-1}$',
            d: ['$\\text{N C}$ এবং $\\text{V m}$', '$\\text{J C}^{-1}$ এবং $\\text{N m}^{-1}$', '$\\text{V C}^{-1}$ এবং $\\text{N m}$'],
            formula: '$E = \\dfrac{F}{q} \\;(\\text{N C}^{-1}) = -\\dfrac{dV}{dr} \\;(\\text{V m}^{-1})$',
            why: '$F/q$ থেকে $\\text{N C}^{-1}$ এবং বিভব নতিমাত্রা $V/r$ থেকে $\\text{V m}^{-1}$—উভয়ই তড়িৎ প্রাবল্যের SI একক।',
            step: '$1\\text{ N C}^{-1} = 1\\text{ V m}^{-1}$',
          },
          {
            sig: 'opposite-equal-midpoint-E-not-zero',
            q: 'দুটি সমান ও **বিপরীতধর্মী** বিন্দু চার্জ ($+q$ ও $-q$)-এর সংযোজক রেখার ঠিক মধ্যবিন্দুতে প্রাবল্য ($E$) ও বিভব ($V$) কেমন হয়?',
            ans: '$E \\neq 0$ (অশূন্য), কিন্তু $V = 0$',
            d: ['$E = 0$ এবং $V = 0$', '$E = 0$, কিন্তু $V \\neq 0$', '$E \\neq 0$ এবং $V \\neq 0$'],
            formula: 'মধ্যবিন্দুতে $V = V_+ + V_- = 0$, কিন্তু $\\vec{E}_+$ ও $\\vec{E}_-$ একই দিকে হওয়ায় $E = 2E_1 \\neq 0$',
            why: '$+q$ ঠেলবে এবং $-q$ নিজের দিকে টানবে—ফলে মধ্যবিন্দুতে উভয় প্রাবল্য একই দিকে যোগ হয়ে দ্বিগুণ হয়, কিন্তু স্কেলার বিভব যোগ হয়ে শূন্য হয়।',
            step: '$V = 0$, কিন্তু $E = 2E_1 \\neq 0$',
          },
          {
            sig: 'field-2uC-at-3m-2000',
            q: 'বায়ুতে $+2\\,\\mu\\text{C}$ মানের একটি বিন্দু চার্জ হতে $3\\text{ m}$ দূরত্বে তড়িৎ প্রাবল্যের মান কত?',
            ans: '$2\\times 10^3\\text{ N C}^{-1}$',
            d: ['$6\\times 10^3\\text{ N C}^{-1}$', '$2\\times 10^9\\text{ N C}^{-1}$', '$1.8\\times 10^4\\text{ N C}^{-1}$'],
            formula: '$E = \\dfrac{9\\times 10^9 \\times q}{r^2}$',
            why: '$r^2 = 3^2 = 9$ হরের $9$-কে কেটে দেয়, ফলে $10^9 \\times 2\\times 10^{-6} = 2\\times 10^3\\text{ N C}^{-1}$ থাকে।',
            step: '$E = \\dfrac{9\\times 10^9 \\times 2\\times 10^{-6}}{9} = 2\\times 10^3\\text{ N C}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `73-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #74: তড়িৎ বিভব (V), বহু-চার্জের কেন্দ্রে শূন্য বিভব ও সমবিভব তল (১১টি ইউনিক MCQ)
  74: [
    {
      formulaLabel: 'সূত্র ১: তড়িৎ বিভব ($V$), কৃতকাজ ও সমদূরবর্তী বিন্দুতে $\\sum q = 0$ শর্টকাট',
      generate: (rng) => {
        const cases = [
          {
            sig: 'square-center-zero-V-minus16C-ju24',
            q: 'একটি বর্গক্ষেত্রের তিনটি কোণে যথাক্রমে $10\\text{ C}, 18\\text{ C}$ ও $-12\\text{ C}$ চার্জ রাখা আছে। কেন্দ্রে বিভব শূন্য করতে চতুর্থ কোণে কত চার্জ স্থাপন করতে হবে? [JU A 24-25 Set 2]',
            ans: '$-16\\text{ C}$',
            d: ['$+16\\text{ C}$', '$-28\\text{ C}$', '$-6\\text{ C}$'],
            formula: 'সমদূরবর্তী শীর্ষের কেন্দ্রে $V = 0 \\iff \\sum q_i = 0$',
            why: '$10 + 18 - 12 + q_4 = 0 \\implies 16 + q_4 = 0 \\implies q_4 = -16\\text{ C}$।',
            step: '$q_4 = -(10 + 18 - 12) = -16\\text{ C}$',
          },
          {
            sig: 'triangle-center-zero-V-minus8uC',
            q: 'একটি সমবাহু ত্রিভুজের দুই শীর্ষে $+5\\,\\mu\\text{C}$ ও $+3\\,\\mu\\text{C}$ চার্জ থাকলে ভরকেন্দ্রে তড়িৎ বিভব শূন্য করতে তৃতীয় শীর্ষে কত চার্জ রাখতে হবে?',
            ans: '$-8\\,\\mu\\text{C}$',
            d: ['$+8\\,\\mu\\text{C}$', '$-2\\,\\mu\\text{C}$', '$+2\\,\\mu\\text{C}$'],
            formula: '$q_1 + q_2 + q_3 = 0$',
            why: 'সমবাহু ত্রিভুজের ভরকেন্দ্র তিনটি শীর্ষ হতে সমদূরবর্তী, তাই $5 + 3 + q_3 = 0 \\implies q_3 = -8\\,\\mu\\text{C}$।',
            step: '$q_3 = -(5 + 3) = -8\\,\\mu\\text{C}$',
          },
          {
            sig: 'work-20V-5C-100J',
            q: 'দুই বিন্দুর তড়িৎ বিভব পার্থক্য $20\\text{ V}$ হলে এক বিন্দু থেকে অপর বিন্দুতে $5\\text{ C}$ আধান স্থানান্তর করতে কৃতকাজ কত?',
            ans: '$100\\text{ J}$',
            d: ['$4\\text{ J}$', '$25\\text{ J}$', '$0.25\\text{ J}$'],
            formula: '$W = q\\,\\Delta V$',
            why: 'কৃতকাজ = চার্জ $\\times$ বিভব পার্থক্য $= 5 \\times 20 = 100\\text{ J}$।',
            step: '$W = 5 \\times 20 = 100\\text{ J}$',
          },
          {
            sig: '1eV-value-unit',
            q: '$1\\text{ eV}$ (ইলেকট্রন-ভোল্ট) সমান কত জুল এবং এটি কোন রাশির একক?',
            ans: '$1.6\\times 10^{-19}\\text{ J}$, কাজ বা শক্তির একক',
            d: [
              '$1.6\\times 10^{-19}\\text{ V}$, বিভবের একক',
              '$9.1\\times 10^{-31}\\text{ J}$, শক্তির একক',
              '$6.25\\times 10^{18}\\text{ J}$, চার্জের একক',
            ],
            formula: '$1\\text{ eV} = e \\times 1\\text{ V} = 1.6\\times 10^{-19}\\text{ C}\\times 1\\text{ V} = 1.6\\times 10^{-19}\\text{ J}$',
            why: '$1\\text{ V}$ বিভব পার্থক্যে একটি ইলেকট্রন যে গতিশক্তি অর্জন করে তাই $1\\text{ eV}$—এটি শক্তির একক, বিভবের নয়!',
            step: '$1\\text{ eV} = 1.6\\times 10^{-19}\\text{ J}$ (শক্তি)',
          },
          {
            sig: 'earth-potential-zero',
            q: 'পৃথিবী বা ভূ-সংযুক্ত কোনো পরিবাহীর তড়িৎ বিভব কত ধরা হয়?',
            ans: 'শূন্য ($0\\text{ V}$)',
            d: ['অসীম ($\\infty$)', '$+1\\text{ V}$', '$-9.8\\text{ V}$'],
            formula: '$V_{\\text{Earth}} = 0\\text{ V}$ (প্রমাণ বিভব)',
            why: 'পৃথিবী বিশাল আধানের আধার হওয়ায় সামান্য চার্জ গ্রহণ বা বর্জনে এর বিভব বদলায় না; তাই প্রমাণ হিসেবে পৃথিবীর বিভব $0\\text{ V}$ ধরা হয়।',
            step: 'পৃথিবীর তড়িৎ বিভব $= 0\\text{ V}$',
          },
          {
            sig: 'point-charge-1nC-9m-1V',
            q: 'বায়ুতে $+10^{-9}\\text{ C}$ ($1\\text{ nC}$) মানের একটি বিন্দু চার্জ হতে $9\\text{ m}$ দূরত্বে তড়িৎ বিভব কত?',
            ans: '$1\\text{ V}$',
            d: ['$9\\text{ V}$', '$0.11\\text{ V}$', '$81\\text{ V}$'],
            formula: '$V = \\dfrac{9\\times 10^9 \\times q}{r}$',
            why: '$9\\times 10^9 \\times 10^{-9} = 9$; একে দূরত্ব $r = 9\\text{ m}$ দিয়ে ভাগ করলে $1\\text{ V}$ হয়।',
            step: '$V = \\dfrac{9\\times 10^9 \\times 10^{-9}}{9} = 1\\text{ V}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `74-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: ফাঁপা গোলক, সমবিভব তল, $E = -dV/dr$ ও চার্জিত ফোঁটার একত্রীকরণ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'hollow-sphere-10cm-50V-inside',
            q: '$10\\text{ cm}$ ব্যাসার্ধের একটি চার্জিত ফাঁপা ধাতব গোলকের পৃষ্ঠে বিভব $50\\text{ V}$ হলে কেন্দ্র হতে $5\\text{ cm}$ দূরে ভেতরে প্রাবল্য ($E$) ও বিভব ($V$) কত?',
            ans: '$E = 0$ এবং $V = 50\\text{ V}$',
            d: ['$E = 0$ এবং $V = 0\\text{ V}$', '$E = 0$ এবং $V = 25\\text{ V}$', '$E = 1000\\text{ V m}^{-1}$ এবং $V = 50\\text{ V}$'],
            formula: 'ফাঁপা গোলকের অভ্যন্তরে: $E = 0, \\quad V = V_{\\text{surface}} = \\text{ধ্রুবক}$',
            why: 'গোলকের ভেতরে প্রাবল্য শূন্য হওয়ায় ভেতরে চার্জ সরাতে কাজ লাগে না; ফলে কেন্দ্রসহ ভেতরের সর্বত্র বিভব পৃষ্ঠের সমান ($50\\text{ V}$) থাকে।',
            step: 'ভেতরে $E = 0$ এবং $V = 50\\text{ V}$',
          },
          {
            sig: 'equipotential-work-zero-90deg',
            q: 'সমবিভব তলের এক বিন্দু হতে অন্য বিন্দুতে চার্জ সরাতে কৃতকাজ কত এবং তড়িৎ বলরেখা সমবিভব তলের সাথে কত কোণ করে?',
            ans: 'কৃতকাজ $0$ এবং কোণ $90^\\circ$ (লম্ব)',
            d: ['কৃতকাজ সর্বাধিক এবং কোণ $0^\\circ$', 'কৃতকাজ $0$ এবং কোণ $0^\\circ$', 'কৃতকাজ $qV$ এবং কোণ $90^\\circ$'],
            formula: '$\\Delta V = 0 \\implies W = q\\,\\Delta V = 0$; বলরেখা $\\perp$ সমবিভব তল ($90^\\circ$)',
            why: 'সমবিভব তলের সকল বিন্দুর বিভব সমান বলে বিভব পার্থক্য ও কৃতকাজ শূন্য এবং বলরেখা তলের সাথে সমকোণে ($90^\\circ$) থাকে।',
            step: '$W = 0$, কোণ $= 90^\\circ$',
          },
          {
            sig: 'E-minus-dV-dr',
            q: 'তড়িৎ ক্ষেত্র প্রাবল্য ($E$) ও তড়িৎ বিভবের ($V$) মধ্যকার সঠিক সম্পর্ক কোনটি?',
            ans: '$E = -\\dfrac{dV}{dr}$',
            d: ['$V = -\\dfrac{dE}{dr}$', '$E = \\dfrac{V}{r^2}$', '$E = V\\cdot r$'],
            formula: '$E = -\\dfrac{dV}{dr}$',
            why: 'তড়িৎ প্রাবল্যের দিকে অগ্রসর হলে বিভব হ্রাস পায়, তাই প্রাবল্য দূরত্বের সাপেক্ষে বিভবের ঋণাত্মক নতিমাত্রার সমান।',
            step: '$E = -\\dfrac{dV}{dr}$',
          },
          {
            sig: '8-drops-5V-merge-20V',
            q: 'সমান ব্যাসার্ধ ও সমান চার্জের $8$টি ক্ষুদ্র পানির ফোঁটা (প্রতিটির বিভব $5\\text{ V}$) মিলিত হয়ে একটি বড় ফোঁটা গঠন করলে বড় ফোঁটার বিভব কত হবে?',
            ans: '$20\\text{ V}$',
            d: ['$40\\text{ V}$', '$10\\text{ V}$', '$5\\text{ V}$'],
            formula: '$V\' = n^{2/3} V$',
            why: '$n = 8$ বসালে $8^{2/3} = (\\sqrt[3]{8})^2 = 2^2 = 4$; তাই বড় ফোঁটার বিভব $4 \\times 5 = 20\\text{ V}$।',
            step: '$V\' = 8^{2/3} \\times 5 = 4 \\times 5 = 20\\text{ V}$',
          },
          {
            sig: '27-drops-capacitance-3C',
            q: 'সমান আকারের $27$টি ক্ষুদ্র পারদ ফোঁটা (প্রতিটির ধারকত্ব $C$) একত্রিত হয়ে একটি বড় ফোঁটায় পরিণত হলে বড় ফোঁটার ধারকত্ব কত হবে?',
            ans: '$3C$',
            d: ['$27C$', '$9C$', '$C$'],
            formula: '$C\' = n^{1/3} C$',
            why: 'গোলকের ধারকত্ব ব্যাসার্ধের সমানুপাতিক ($C \\propto R$) এবং আয়তন সংরক্ষণে $R = 27^{1/3}r = 3r$, তাই ধারকত্ব $3C$।',
            step: '$C\' = 27^{1/3} C = 3C$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `74-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #75: ধারকের শ্রেণি-সমান্তরাল সমবায় ও চার্জ (Q = CV) বণ্টন (১১টি ইউনিক MCQ)
  75: [
    {
      formulaLabel: 'সূত্র ১: ধারকের সমান্তরাল ($C_p = C_1+C_2$) ও শ্রেণি ($1/C_s = \\sum 1/C_i$) সমবায়',
      generate: (rng) => {
        const cases = [
          {
            sig: '6-3-parallel-2-series-18by11-ju25',
            q: '$6\\,\\mu\\text{F}$ ও $3\\,\\mu\\text{F}$ ধারকত্বের দুটি ধারক সমান্তরালে যুক্ত করে তাদের সাথে $2\\,\\mu\\text{F}$ ধারক শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব কত? [JU A 25-26 Set J]',
            ans: '$\\dfrac{18}{11}\\,\\mu\\text{F}$',
            d: ['$4\\,\\mu\\text{F}$', '$11\\,\\mu\\text{F}$', '$\\dfrac{11}{18}\\,\\mu\\text{F}$'],
            formula: '$C_p = 6 + 3 = 9\\,\\mu\\text{F}, \\quad C_{\\text{eq}} = \\dfrac{9 \\times 2}{9 + 2}$',
            why: 'সমান্তরালে $6 + 3 = 9\\,\\mu\\text{F}$ এবং এর সাথে $2\\,\\mu\\text{F}$ শ্রেণিতে থাকায় $\\frac{9\\times 2}{9+2} = \\frac{18}{11}\\,\\mu\\text{F}$।',
            step: '$C_{\\text{eq}} = \\dfrac{9\\times 2}{11} = \\dfrac{18}{11}\\,\\mu\\text{F}$',
          },
          {
            sig: '2-3-6-series-1uF',
            q: '$2\\,\\mu\\text{F}, 3\\,\\mu\\text{F}$ এবং $6\\,\\mu\\text{F}$ ধারকত্বের তিনটি ধারককে শ্রেণি সমবায়ে যুক্ত করলে তুল্য ধারকত্ব কত?',
            ans: '$1\\,\\mu\\text{F}$',
            d: ['$11\\,\\mu\\text{F}$', '$3\\,\\mu\\text{F}$', '$0.5\\,\\mu\\text{F}$'],
            formula: '$\\dfrac{1}{C_s} = \\dfrac{1}{2} + \\dfrac{1}{3} + \\dfrac{1}{6}$',
            why: '$\\frac{3 + 2 + 1}{6} = \\frac{6}{6} = 1 \\implies C_s = 1\\,\\mu\\text{F}$।',
            step: '$\\dfrac{1}{C_s} = 1 \\implies C_s = 1\\,\\mu\\text{F}$',
          },
          {
            sig: '3-equal-caps-Cp-Cs-ratio-9-1',
            q: 'সমান ধারকত্বের $3$টি ধারককে প্রথমে সমান্তরাল এবং পরে শ্রেণি সমবায়ে যুক্ত করলে তুল্য ধারকত্বের অনুপাত ($C_p : C_s$) কত হবে?',
            ans: '$9 : 1$',
            d: ['$1 : 9$', '$3 : 1$', '$1 : 3$'],
            formula: '$\\dfrac{C_p}{C_s} = \\dfrac{nC}{C/n} = n^2$',
            why: '$n = 3$টি সমান ধারকের জন্য সমান্তরাল ও শ্রেণি তুল্য ধারকত্বের অনুপাত $3^2 : 1 = 9 : 1$।',
            step: '$C_p : C_s = 3^2 : 1 = 9 : 1$',
          },
          {
            sig: '4-caps-4uF-series-1uF',
            q: '$4\\,\\mu\\text{F}$ ধারকত্বের চারটি অভিন্ন ধারককে শ্রেণি সমবায়ে যুক্ত করলে তুল্য ধারকত্ব কত হবে?',
            ans: '$1\\,\\mu\\text{F}$',
            d: ['$16\\,\\mu\\text{F}$', '$4\\,\\mu\\text{F}$', '$0.25\\,\\mu\\text{F}$'],
            formula: '$C_s = \\dfrac{C}{n}$',
            why: '$n = 4$টি সমান $4\\,\\mu\\text{F}$ ধারক শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব $4 / 4 = 1\\,\\mu\\text{F}$ হয়।',
            step: '$C_s = \\dfrac{4}{4} = 1\\,\\mu\\text{F}$',
          },
          {
            sig: 'spherical-conductor-capacitance',
            q: 'শূন্যস্থানে $R$ ব্যাসার্ধের একটি বিচ্ছিন্ন গোলাকার পরিবাহীর ধারকত্বের সমীকরণ কোনটি?',
            ans: '$C = 4\\pi\\varepsilon_0 R$',
            d: ['$C = \\dfrac{R}{4\\pi\\varepsilon_0}$', '$C = 4\\pi\\varepsilon_0 R^2$', '$C = \\dfrac{\\varepsilon_0}{4\\pi R}$'],
            formula: '$V = \\dfrac{q}{4\\pi\\varepsilon_0 R} \\implies C = \\dfrac{q}{V} = 4\\pi\\varepsilon_0 R$',
            why: 'গোলকের পৃষ্ঠে বিভব $q / (4\\pi\\varepsilon_0 R)$ হওয়ায় ধারকত্ব ব্যাসার্ধের সমানুপাতিক: $C = 4\\pi\\varepsilon_0 R$।',
            step: '$C = 4\\pi\\varepsilon_0 R$',
          },
          {
            sig: 'two-caps-series2-parallel8-find-4uF',
            q: 'দুটি অভিন্ন ধারককে শ্রেণিতে যুক্ত করলে তুল্য ধারকত্ব $2\\,\\mu\\text{F}$ এবং সমান্তরালে যুক্ত করলে $8\\,\\mu\\text{F}$ হয়। প্রতিটি ধারকের ধারকত্ব কত?',
            ans: '$4\\,\\mu\\text{F}$',
            d: ['$6\\,\\mu\\text{F}$', '$2\\,\\mu\\text{F}$', '$16\\,\\mu\\text{F}$'],
            formula: '$C_s = \\dfrac{C}{2} = 2 \\;\\&\\; C_p = 2C = 8$',
            why: 'দুটি অভিন্ন ধারক হওয়ায় $2C = 8\\,\\mu\\text{F} \\implies C = 4\\,\\mu\\text{F}$।',
            step: '$C = \\dfrac{8}{2} = 4\\,\\mu\\text{F}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `75-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: চার্জ বণ্টন ($Q = CV$) ও ফ্রিকোয়েন্সিতে ধারকের আচরণ ($X_C$)',
      generate: (rng) => {
        const cases = [
          {
            sig: '2-3-6-series-10V-charge-1e-5C-agri24',
            q: '$2\\,\\mu\\text{F}, 3\\,\\mu\\text{F}$ ও $6\\,\\mu\\text{F}$ ধারক শ্রেণিতে যুক্ত করে $10\\text{ V}$ ব্যাটারির সাথে সংযুক্ত করলে প্রতিটি ধারকে চার্জের পরিমাণ কত? [AGRI GST 24-25]',
            ans: '$10^{-5}\\text{ C}$ ($10\\,\\mu\\text{C}$)',
            d: ['$1.1\\times 10^{-4}\\text{ C}$', '$3.33\\times 10^{-6}\\text{ C}$', '$10^{-6}\\text{ C}$'],
            formula: '$C_s = 1\\,\\mu\\text{F}, \\quad Q = C_s V$ (শ্রেণিতে সবার চার্জ সমান)',
            why: 'তুল্য ধারকত্ব $1\\,\\mu\\text{F} = 10^{-6}\\text{ F}$ এবং শ্রেণিতে প্রতিটি ধারকে একই চার্জ $Q = 10^{-6}\\times 10 = 10^{-5}\\text{ C}$ জমা হয়।',
            step: '$Q = 1\\times 10^{-6} \\times 10 = 10^{-5}\\text{ C}$',
          },
          {
            sig: 'high-freq-capacitor-short-jnu25',
            q: 'খুব উচ্চ কম্পাঙ্কের ($f \\to \\infty$) পরিবর্তী প্রবাহে একটি ধারক বর্তনীতে কিসের মতো কাজ করে? [JnU A 25-26]',
            ans: 'শর্ট সার্কিট (Short circuit)',
            d: ['ওপেন সার্কিট (Open circuit)', 'অসীম রোধক', 'একমুখী ডায়োড'],
            formula: '$X_C = \\dfrac{1}{2\\pi f C} \\xrightarrow{f \\to \\infty} 0$',
            why: 'কম্পাঙ্ক অতি উচ্চ হলে ধারকীয় প্রতিঘাত $X_C$ প্রায় শূন্য হয়ে যায়, ফলে ধারকটি শর্ট সার্কিট হিসেবে আচরণ করে।',
            step: '$f \\to \\infty \\implies X_C \\to 0$ (শর্ট সার্কিট)',
          },
          {
            sig: 'dc-steady-state-open-circuit',
            q: 'স্থির মানের একমুখী তড়িৎ প্রবাহে (DC, যেখানে $f = 0$) পূর্ণ আহিত অবস্থায় ধারক কেমন আচরণ করে?',
            ans: 'ওপেন সার্কিট বা খোলা বর্তনী ($X_C = \\infty$)',
            d: ['শর্ট সার্কিট ($X_C = 0$)', 'পরিবাহী তারের ন্যায়', 'বিভব বিবর্ধকের ন্যায়'],
            formula: '$f = 0 \\implies X_C = \\dfrac{1}{2\\pi(0)C} = \\infty$',
            why: 'DC প্রবাহের কম্পাঙ্ক শূন্য বলে প্রতিঘাত অসীম হয়; তাই পূর্ণ আহিত হওয়ার পর ধারক DC প্রবাহ সম্পূর্ণ ব্লক করে দেয়।',
            step: '$f = 0 \\implies X_C = \\infty$ (ওপেন সার্কিট)',
          },
          {
            sig: 'series-3uF-6uF-Q-and-V-ratio',
            q: '$3\\,\\mu\\text{F}$ ও $6\\,\\mu\\text{F}$ দুটি ধারক শ্রেণি সমবায়ে যুক্ত করে আহিত করলে তাদের আধানের অনুপাত ($Q_1 : Q_2$) ও বিভব পার্থক্যের অনুপাত ($V_1 : V_2$) যথাক্রমে কত?',
            ans: '$1 : 1$ এবং $2 : 1$',
            d: ['$1 : 2$ এবং $1 : 1$', '$1 : 1$ এবং $1 : 2$', '$2 : 1$ এবং $1 : 2$'],
            formula: 'শ্রেণিতে $Q_1 = Q_2$, এবং $V = \\dfrac{Q}{C} \\implies \\dfrac{V_1}{V_2} = \\dfrac{C_2}{C_1}$',
            why: 'শ্রেণিতে আধান সমান ($1 : 1$) এবং বিভব ধারকত্বের ব্যস্তানুপাতিক: $V_1 : V_2 = 6 : 3 = 2 : 1$।',
            step: '$Q_1 : Q_2 = 1 : 1; \\quad V_1 : V_2 = 6 : 3 = 2 : 1$',
          },
          {
            sig: 'charge-5uF-100V-5e-4C',
            q: '$5\\,\\mu\\text{F}$ ধারকত্বের একটি ধারকের দুই প্রান্তে $100\\text{ V}$ বিভব পার্থক্য প্রয়োগ করলে সঞ্চিত চার্জ কত হবে?',
            ans: '$5\\times 10^{-4}\\text{ C}$',
            d: ['$5\\times 10^{-2}\\text{ C}$', '$2.5\\times 10^{-2}\\text{ C}$', '$20\\text{ C}$'],
            formula: '$Q = CV$',
            why: '$5\\times 10^{-6}\\text{ F} \\times 100\\text{ V} = 5\\times 10^{-4}\\text{ C}$।',
            step: '$Q = 5\\times 10^{-6} \\times 100 = 5\\times 10^{-4}\\text{ C}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `75-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #76: ধারকে সঞ্চিত শক্তি (U) ও সমান্তরাল পাত ধারকের পরাবৈদ্যুতিক মাধ্যম (K) (১১টি ইউনিক MCQ)
  76: [
    {
      formulaLabel: 'সূত্র ১: ধারকে সঞ্চিত শক্তি $U = \\frac{1}{2}CV^2 = \\frac{1}{2}QV = \\frac{Q^2}{2C}$ ও শক্তি ঘনত্ব',
      generate: (rng) => {
        const cases = [
          {
            sig: 'energy-200uF-10V-0p01J-ju25',
            q: '$200\\,\\mu\\text{F}$ ধারকত্বের একটি ধারককে $10\\text{ V}$ ব্যাটারি দ্বারা আহিত করলে সঞ্চিত তড়িৎ শক্তি কত হবে? [JU A 25-26 Set Q]',
            ans: '$0.01\\text{ J}$',
            d: ['$0.1\\text{ J}$', '$1\\text{ J}$', '$0.001\\text{ J}$'],
            formula: '$U = \\dfrac{1}{2}CV^2$',
            why: '$U = \\frac{1}{2} \\times 200\\times 10^{-6} \\times 10^2 = 100\\times 10^{-6}\\times 100 = 10^{-2} = 0.01\\text{ J}$।',
            step: '$U = 0.5 \\times 2\\times 10^{-4} \\times 100 = 0.01\\text{ J}$',
          },
          {
            sig: 'voltage-double-energy-4x',
            q: 'একটি নির্দিষ্ট ধারকের দুই প্রান্তের বিভব পার্থক্য দ্বিগুণ ($2V$) করা হলে সঞ্চিত শক্তি কত গুণ হবে?',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', '$8$ গুণ', 'অর্ধেক'],
            formula: '$U = \\dfrac{1}{2}CV^2 \\implies U \\propto V^2$',
            why: 'ধারকত্ব $C$ স্থির থাকলে সঞ্চিত শক্তি বিভব পার্থক্যের বর্গের সমানুপাতিক: $2^2 = 4$ গুণ।',
            step: '$U\' = \\dfrac{1}{2}C(2V)^2 = 4U$',
          },
          {
            sig: 'energy-10uF-100V-0p05J',
            q: '$10\\,\\mu\\text{F}$ ধারকত্বের একটি ধারককে $100\\text{ V}$ বিভবে আহিত করলে সঞ্চিত শক্তির পরিমাণ কত?',
            ans: '$0.05\\text{ J}$',
            d: ['$0.5\\text{ J}$', '$0.005\\text{ J}$', '$5\\text{ J}$'],
            formula: '$U = \\dfrac{1}{2}CV^2$',
            why: '$\\frac{1}{2} \\times 10\\times 10^{-6} \\times 10^4 = 5 \\times 10^{-2} = 0.05\\text{ J}$।',
            step: '$U = 0.5 \\times 10^{-5} \\times 10^4 = 0.05\\text{ J}$',
          },
          {
            sig: 'energy-from-Q-and-V-0p1J',
            q: 'কোনো আহিত ধারকে সঞ্চিত আধান $4\\times 10^{-3}\\text{ C}$ এবং বিভব পার্থক্য $50\\text{ V}$ হলে সঞ্চিত শক্তি কত?',
            ans: '$0.1\\text{ J}$',
            d: ['$0.2\\text{ J}$', '$0.01\\text{ J}$', '$1.0\\text{ J}$'],
            formula: '$U = \\dfrac{1}{2}QV$',
            why: 'চার্জ ও বিভব সরাসরি দেওয়া থাকলে $U = \\frac{1}{2}\\times 4\\times 10^{-3}\\times 50 = 100\\times 10^{-3} = 0.1\\text{ J}$।',
            step: '$U = 0.5 \\times 4\\times 10^{-3} \\times 50 = 0.1\\text{ J}$',
          },
          {
            sig: 'energy-density-formula',
            q: 'সমান্তরাল পাত ধারকের তড়িৎ ক্ষেত্রে একক আয়তনে সঞ্চিত শক্তি (শক্তি ঘনত্ব $u$)-এর সমীকরণ কোনটি?',
            ans: '$u = \\dfrac{1}{2}\\varepsilon_0 E^2$',
            d: ['$u = \\dfrac{1}{2}\\varepsilon_0^2 E$', '$u = \\varepsilon_0 E^2$', '$u = \\dfrac{E^2}{2\\varepsilon_0}$'],
            formula: '$u = \\dfrac{U}{Ad} = \\dfrac{\\frac{1}{2}(\\varepsilon_0 A/d)(Ed)^2}{Ad} = \\dfrac{1}{2}\\varepsilon_0 E^2$',
            why: 'মোট শক্তি $\\frac{1}{2}CV^2$-কে আয়তন $Ad$ দিয়ে ভাগ করলে ও $V = Ed$ বসালে শক্তি ঘনত্ব $\\frac{1}{2}\\varepsilon_0 E^2$ পাওয়া যায়।',
            step: '$u = \\dfrac{1}{2}\\varepsilon_0 E^2$',
          },
          {
            sig: 'charge-triple-energy-9x',
            q: 'স্থির ধারকত্বের একটি ধারকে সঞ্চিত আধানের পরিমাণ তিনগুণ ($3Q$) করলে সঞ্চিত শক্তি কত গুণ হবে?',
            ans: '$9$ গুণ',
            d: ['$3$ গুণ', '$6$ গুণ', '$\\dfrac{1}{3}$ গুণ'],
            formula: '$U = \\dfrac{Q^2}{2C} \\implies U \\propto Q^2$',
            why: 'ধারকত্ব $C$ স্থির থাকলে সঞ্চিত শক্তি আধানের বর্গের সমানুপাতিক: $3^2 = 9$ গুণ।',
            step: '$U\' = \\dfrac{(3Q)^2}{2C} = 9U$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `76-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: সমান্তরাল পাত ধারক $C = K\\varepsilon_0 A/d$ ও পরাবৈদ্যুতিক মাধ্যমের প্রভাব',
      generate: (rng) => {
        const cases = [
          {
            sig: 'dielectric-K5-cap-5x',
            q: 'একটি সমান্তরাল পাত বায়ু ধারকের পাতদ্বয়ের মধ্যবর্তী স্থান $K = 5$ পরাবৈদ্যুতিক ধ্রুবকের মাধ্যম দ্বারা পূর্ণ করলে ধারকত্ব কত গুণ হবে?',
            ans: '$5$ গুণ',
            d: ['$\\dfrac{1}{5}$ গুণ', '$25$ গুণ', 'অপরিবর্তিত থাকবে'],
            formula: '$C = \\dfrac{K\\varepsilon_0 A}{d} = K C_0$',
            why: 'পরাবৈদ্যুতিক মাধ্যম প্রবেশ করালে ধারকত্ব সরাসরি $K$ গুণ অর্থাৎ $5$ গুণ বৃদ্ধি পায়।',
            step: '$C\' = 5 C_0$',
          },
          {
            sig: 'area-2x-dist-half-cap-4x',
            q: 'সমান্তরাল পাত ধারকের প্রতিটি পাতের ক্ষেত্রফল দ্বিগুণ ($2A$) এবং মধ্যবর্তী দূরত্ব অর্ধেক ($d/2$) করলে ধারকত্ব কত গুণ হবে?',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', 'অপরিবর্তিত থাকবে', 'অর্ধেক হবে'],
            formula: '$C \\propto \\dfrac{A}{d}$',
            why: 'লবে ক্ষেত্রফল $2$ গুণ এবং হরে দূরত্ব $1/2$ গুণ হওয়ায় ধারকত্ব $2 / (1/2) = 4$ গুণ হয়।',
            step: '$C\' = \\dfrac{2}{1/2} C = 4C$',
          },
          {
            sig: 'battery-disconnected-dielectric-energy-U-by-K',
            q: 'একটি আহিত ধারক থেকে **ব্যাটারি বিচ্ছিন্ন করে** ($Q$ স্থির) পাতদ্বয়ের মাঝে $K$ পরাবৈদ্যুতিক মাধ্যম প্রবেশ করালে সঞ্চিত শক্তির মান কত হবে?',
            ans: '$\\dfrac{U}{K}$ ($\\dfrac{1}{K}$ গুণ কমবে)',
            d: ['$KU$ ($K$ গুণ বাড়বে)', '$K^2 U$', 'অপরিবর্তিত থাকবে ($U$)'],
            formula: '$Q \\text{ স্থির}, \\; C\' = KC \\implies U\' = \\dfrac{Q^2}{2(KC)} = \\dfrac{U}{K}$',
            why: 'ব্যাটারি বিচ্ছিন্ন থাকায় চার্জ $Q$ স্থির থাকে, কিন্তু ধারকত্ব $KC$ হওয়ায় শক্তি $Q^2/(2KC) = U/K$ হয়ে যায়।',
            step: '$U\' = \\dfrac{U}{K}$',
          },
          {
            sig: 'battery-connected-dielectric-energy-KU',
            q: 'একটি ধারকের সাথে **ব্যাটারি সংযুক্ত রেখে** ($V$ স্থির) পাতদ্বয়ের মাঝে $K$ পরাবৈদ্যুতিক মাধ্যম প্রবেশ করালে সঞ্চিত শক্তির মান কত হবে?',
            ans: '$KU$ ($K$ গুণ বাড়বে)',
            d: ['$\\dfrac{U}{K}$', 'অপরিবর্তিত থাকবে ($U$)', '$\\dfrac{U}{K^2}$'],
            formula: '$V \\text{ স্থির}, \\; C\' = KC \\implies U\' = \\dfrac{1}{2}(KC)V^2 = KU$',
            why: 'ব্যাটারি সংযুক্ত থাকায় বিভব $V$ স্থির থাকে এবং ধারকত্ব $K$ গুণ বাড়ে; ফলে সঞ্চিত শক্তি $K$ গুণ বৃদ্ধি পায়।',
            step: '$U\' = K U$',
          },
          {
            sig: 'plate-distance-double-cap-half',
            q: 'অন্যান্য রাশি স্থির রেখে সমান্তরাল পাত ধারকের পাতদ্বয়ের মধ্যবর্তী দূরত্ব দ্বিগুণ ($2d$) করলে ধারকত্ব কত হবে?',
            ans: 'অর্ধেক হবে ($\\dfrac{C}{2}$)',
            d: ['দ্বিগুণ হবে ($2C$)', 'এক-চতুর্থাংশ হবে ($\\dfrac{C}{4}$)', 'চারগুণ হবে ($4C$)'],
            formula: '$C = \\dfrac{\\varepsilon_0 A}{d} \\implies C \\propto \\dfrac{1}{d}$',
            why: 'ধারকত্ব পাতদ্বয়ের দূরত্বের ব্যস্তানুপাতিক ($1/d$, বর্গের নয়!), তাই দূরত্ব দ্বিগুণ করলে ধারকত্ব অর্ধেক হয়।',
            step: '$d\' = 2d \\implies C\' = \\dfrac{C}{2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `76-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],

  // #77: গাউসের সূত্র, তড়িৎ ফ্লাস্ক (Φ) ও তড়িৎ দ্বিমেরু (p) (১০টি ইউনিক MCQ)
  77: [
    {
      formulaLabel: 'সূত্র ১: গাউসের সূত্র $\\Phi = q/\\varepsilon_0 \\approx 1.13\\times 10^{11}q$ ও তড়িৎ ফ্লাস্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'flux-4e-3C-4p5e8-jnu25',
            q: 'একটি আবদ্ধ গোলকের অভ্যন্তরে $4\\times 10^{-3}\\text{ C}$ চার্জ থাকলে গোলকটির পৃষ্ঠ দিয়ে নির্গত মোট তড়িৎ ফ্লাস্ক কত? [JnU A 25-26]',
            ans: '$4.52\\times 10^8\\text{ N m}^2\\text{C}^{-1}$',
            d: ['$3.54\\times 10^{-14}\\text{ N m}^2\\text{C}^{-1}$', '$4.52\\times 10^{11}\\text{ N m}^2\\text{C}^{-1}$', '$1.13\\times 10^8\\text{ N m}^2\\text{C}^{-1}$'],
            formula: '$\\Phi = \\dfrac{q}{\\varepsilon_0} \\approx q \\times 1.13\\times 10^{11}$',
            why: '$\\frac{1}{\\varepsilon_0} \\approx 1.13\\times 10^{11}$ দিয়ে $4\\times 10^{-3}$-কে গুণ করলে সরাসরি $4.52\\times 10^8\\text{ N m}^2\\text{C}^{-1}$ পাওয়া যায়।',
            step: '$\\Phi = 4\\times 10^{-3} \\times 1.13\\times 10^{11} \\approx 4.52\\times 10^8\\text{ N m}^2\\text{C}^{-1}$',
          },
          {
            sig: 'eps0-value-and-unit',
            q: 'শূন্য মাধ্যমের তড়িৎ ভেদনযোগ্যতা ($\\varepsilon_0$)-এর SI মান ও একক কোনটি?',
            ans: '$8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
            d: [
              '$8.854\\times 10^{-12}\\text{ N m}^2\\text{C}^{-2}$',
              '$9\\times 10^9\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
              '$1.13\\times 10^{-11}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
            ],
            formula: '$\\varepsilon_0 = \\dfrac{q_1 q_2}{4\\pi F r^2} = 8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$ (বা $\\text{F m}^{-1}$)',
            why: 'কুলম্বের সূত্রে $\\varepsilon_0$ হরে থাকে বলে এর একক কুলম্ব ধ্রুবকের এককের ঠিক উল্টো: $\\text{C}^2\\text{N}^{-1}\\text{m}^{-2}$।',
            step: '$\\varepsilon_0 = 8.854\\times 10^{-12}\\text{ C}^2\\text{N}^{-1}\\text{m}^{-2}$',
          },
          {
            sig: 'dipole-inside-surface-flux-zero',
            q: 'একটি আবদ্ধ গাউসীয় তলের অভ্যন্তরে একটি তড়িৎ দ্বিমেরু ($+q$ ও $-q$ চার্জ) থাকলে ঐ তলের মধ্য দিয়ে নির্গত মোট তড়িৎ ফ্লাস্ক কত?',
            ans: 'শূন্য ($0$)',
            d: ['$\\dfrac{2q}{\\varepsilon_0}$', '$\\dfrac{q}{\\varepsilon_0}$', '$-\\dfrac{q}{\\varepsilon_0}$'],
            formula: '$\\Phi = \\dfrac{q_{\\text{in}}}{\\varepsilon_0} = \\dfrac{+q + (-q)}{\\varepsilon_0} = 0$',
            why: 'তড়িৎ দ্বিমেরুর মোট আবদ্ধ চার্জের বীজগাণিতিক যোগফল শূন্য, তাই গাউসের সূত্রানুসারে মোট নির্গত ফ্লাস্কও শূন্য।',
            step: '$q_{\\text{in}} = +q - q = 0 \\implies \\Phi = 0$',
          },
          {
            sig: 'flux-independent-of-radius',
            q: 'একটি গোলকের কেন্দ্রে $+q$ চার্জ রেখে গোলকের ব্যাসার্ধ দ্বিগুণ ($2R$) করা হলে গোলক পৃষ্ঠ দিয়ে অতিক্রান্ত মোট তড়িৎ ফ্লাস্ক কত গুণ হবে?',
            ans: 'অপরিবর্তিত থাকবে ($1$ গুণ)',
            d: ['$4$ গুণ হবে', '$2$ গুণ হবে', '$\\dfrac{1}{4}$ গুণ হবে'],
            formula: '$\\Phi = \\dfrac{q_{\\text{in}}}{\\varepsilon_0}$ (আবদ্ধ তলের ব্যাসার্ধ নিরপেক্ষ)',
            why: 'ব্যাসার্ধ দ্বিগুণ করলে পৃষ্ঠের ক্ষেত্রফল ৪ গুণ বাড়ে কিন্তু প্রাবল্য $1/4$ গুণ হয়ে যায়, ফলে মোট ফ্লাস্ক $q/\\varepsilon_0$ অপরিবর্তিত থাকে।',
            step: '$\\Phi = \\dfrac{q}{\\varepsilon_0} = \\text{ধ্রুবক}$',
          },
          {
            sig: 'electric-flux-si-unit',
            q: 'তড়িৎ ফ্লাস্ক ($\\Phi$)-এর SI একক কোনটি?',
            ans: '$\\text{N m}^2\\text{C}^{-1}$ (বা $\\text{V m}$)',
            d: ['$\\text{N C}^{-1}\\text{m}^{-2}$', '$\\text{V m}^{-1}$', '$\\text{Wb}$ (ওয়েবার)'],
            formula: '$\\Phi = EA \\implies (\\text{N C}^{-1})(\\text{m}^2) = \\text{N m}^2\\text{C}^{-1} = (\\text{V m}^{-1})(\\text{m}) = \\text{V m}$',
            why: 'প্রাবল্য ও ক্ষেত্রফলের গুণফল থেকে তড়িৎ ফ্লাস্কের একক $\\text{N m}^2\\text{C}^{-1}$ বা $\\text{V m}$ পাওয়া যায় (ওয়েবার চৌম্বক ফ্লাক্সের একক!)।',
            step: '$\\Phi$-এর একক $= \\text{N m}^2\\text{C}^{-1} = \\text{V m}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `77-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: তড়িৎ দ্বিমেরু ভ্রামক ($p = q\\cdot 2l$), টর্ক ($\\tau = pE\\sin\\theta$) ও প্রাবল্য',
      generate: (rng) => {
        const cases = [
          {
            sig: 'dipole-moment-unit-direction',
            q: 'তড়িৎ দ্বিমেরু ভ্রামক ($\\vec{p}$)-এর SI একক এবং এর দিক কোনটি?',
            ans: 'একক $\\text{C m}$, দিক ঋণাত্মক চার্জ ($-q$) হতে ধনাত্মক চার্জের ($+q$) দিকে',
            d: [
              'একক $\\text{C m}$, দিক ধনাত্মক ($+q$) হতে ঋণাত্মক ($-q$) চার্জের দিকে',
              'একক $\\text{C m}^{-1}$, দিক $-q$ হতে $+q$ এর দিকে',
              'একক $\\text{N m}$, দিক $+q$ হতে $-q$ এর দিকে',
            ],
            formula: '$p = q\\cdot 2l$ ($\\text{C m}$), দিক: $-q \\to +q$',
            why: 'আধান ও মধ্যবর্তী দূরত্বের গুণফল বলে একক $\\text{C m}$ এবং প্রচলিত সংজ্ঞানুসারে ভেক্টর $\\vec{p}$-এর দিক $-q$ থেকে $+q$-এর দিকে।',
            step: 'একক $\\text{C m}$, দিক $-q \\to +q$',
          },
          {
            sig: 'dipole-torque-vector-max90',
            q: 'সুষম তড়িৎ ক্ষেত্র $\\vec{E}$-তে স্থাপিত $\\vec{p}$ দ্বিমেরু ভ্রামকের ওপর ক্রিয়াশীল টর্কের ভেক্টর রূপ এবং সর্বাধিক টর্কের কোণ কত?',
            ans: '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}$ এবং $\\theta = 90^\\circ$',
            d: [
              '$\\vec{\\tau} = \\vec{E}\\times\\vec{p}$ এবং $\\theta = 0^\\circ$',
              '$\\tau = \\vec{p}\\cdot\\vec{E}$ এবং $\\theta = 90^\\circ$',
              '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}$ এবং $\\theta = 0^\\circ$',
            ],
            formula: '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}, \\quad \\tau = pE\\sin\\theta \\xrightarrow{\\theta=90^\\circ} \\tau_{\\max} = pE$',
            why: 'ক্রস গুণনের ক্রম $\\vec{p}\\times\\vec{E}$ এবং $\\sin 90^\\circ = 1$ হওয়ায় ক্ষেত্রের সাথে লম্ব অবস্থানে ($90^\\circ$) টর্ক সর্বাধিক হয়।',
            step: '$\\vec{\\tau} = \\vec{p}\\times\\vec{E}$, সর্বাধিক যখন $\\theta = 90^\\circ$',
          },
          {
            sig: 'dipole-field-distance-r3',
            q: 'একটি ক্ষুদ্র তড়িৎ দ্বিমেরু হতে $r$ দূরত্বে ($r \\gg l$) তড়িৎ ক্ষেত্র প্রাবল্য ($E$) দূরত্বের সাথে কীভাবে পরিবর্তিত হয়?',
            ans: '$E \\propto \\dfrac{1}{r^3}$',
            d: ['$E \\propto \\dfrac{1}{r^2}$', '$E \\propto \\dfrac{1}{r}$', '$E \\propto \\dfrac{1}{r^4}$'],
            formula: '$E_{\\text{dipole}} \\propto \\dfrac{p}{r^3}$',
            why: 'একক বিন্দু চার্জে $E \\propto 1/r^2$ হলেও দ্বিমেরুর দুটি বিপরীত চার্জের আংশিক প্রশমনের ফলে প্রাবল্য দ্রুত কমে $1/r^3$ অনুপাতে পরিবর্তিত হয়।',
            step: 'দ্বিমেরুর ক্ষেত্রে $E \\propto \\dfrac{1}{r^3}$',
          },
          {
            sig: 'dipole-axis-vs-perp-2-1',
            q: 'একটি ক্ষুদ্র তড়িৎ দ্বিমেরুর কেন্দ্র হতে সমান দূরত্ব $r$-এ অক্ষীয় রেখায় প্রাবল্য ($E_{\\text{axis}}$) এবং লম্ব সমদ্বিখণ্ডক রেখায় প্রাবল্যের ($E_{\\text{perp}}$) অনুপাত কত?',
            ans: '$2 : 1$',
            d: ['$1 : 2$', '$1 : 1$', '$4 : 1$'],
            formula: '$E_{\\text{axis}} = 2 E_{\\text{perp}}$',
            why: 'সমদূরত্বে দ্বিমেরুর অক্ষের ওপর তড়িৎ প্রাবল্য লম্ব সমদ্বিখণ্ডকের ওপর তড়িৎ প্রাবল্যের ঠিক দ্বিগুণ।',
            step: '$E_{\\text{axis}} : E_{\\text{perp}} = 2 : 1$',
          },
          {
            sig: 'dipole-5uC-2cm-1e-7',
            q: '$+5\\,\\mu\\text{C}$ এবং $-5\\,\\mu\\text{C}$ মানের দুটি বিন্দু চার্জ পরস্পর হতে $2\\text{ cm}$ ($0.02\\text{ m}$) দূরত্বে অবস্থান করলে তড়িৎ দ্বিমেরু ভ্রামক ($p$) কত?',
            ans: '$1\\times 10^{-7}\\text{ C m}$',
            d: ['$1\\times 10^{-5}\\text{ C m}$', '$2.5\\times 10^{-7}\\text{ C m}$', '$10\\times 10^{-6}\\text{ C m}$'],
            formula: '$p = q \\cdot (2l)$',
            why: 'এখানে চার্জদ্বয়ের মোট মধ্যবর্তী দূরত্বই $2l = 0.02\\text{ m}$ (একে আবার ২ দিয়ে গুণ করবে না!); তাই $p = 5\\times 10^{-6}\\times 0.02 = 10^{-7}\\text{ C m}$।',
            step: '$p = 5\\times 10^{-6} \\times 2\\times 10^{-2} = 1\\times 10^{-7}\\text{ C m}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `77-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: { formulaUsed: c.formula, whyThisValue: c.why, steps: [c.step] },
        };
      },
    },
  ],
};
