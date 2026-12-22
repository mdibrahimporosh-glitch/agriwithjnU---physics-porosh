import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ৭: ভেক্টর (#35–#39) — জবি 'ক' ও কৃষি গুচ্ছের সেলফ-সাফিশিয়েন্ট MCQ জেনারেটর
export const GEN_CH7_VECTOR: Record<number, SubFormulaGenerator[]> = {
  // #35: স্কেলার (ডট) ও ভেক্টর (ক্রস) গুণন এবং একক ভেক্টর (১১টি ইউনিক MCQ)
  35: [
    {
      formulaLabel: 'সূত্র ১: একক ভেক্টর, $\\vec{A}\\cdot\\hat{A}=|\\vec{A}|$ এবং লম্ব-সমান্তরাল শর্ত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'r-dot-rhat-jnu25',
            q: '$\\vec{r} = 5\\hat{i} + 2\\hat{j} + 3\\hat{k}$ এবং এর একক ভেক্টর $\\hat{r}$-এর স্কেলার গুণফল কত? [JnU A 25-26]',
            ans: '$\\sqrt{38}$',
            d: ['$38$', '$10$', '$\\sqrt{30}$'],
            formula: '$\\vec{r}\\cdot\\hat{r} = |\\vec{r}|$',
            why: 'যেকোনো ভেক্টর ও তার নিজের একক ভেক্টরের ডট গুণফল সরাসরি ভেক্টরটির মানের সমান: $\\sqrt{5^2+2^2+3^2} = \\sqrt{38}$।',
            step: '$\\vec{r}\\cdot\\hat{r} = |\\vec{r}| = \\sqrt{25 + 4 + 9} = \\sqrt{38}$',
          },
          {
            sig: 'a-dot-ahat-13',
            q: '$\\vec{A} = 3\\hat{i} - 4\\hat{j} + 12\\hat{k}$ এবং এর একক ভেক্টর $\\hat{A}$-এর ডট গুণফল কত?',
            ans: '$13$',
            d: ['$169$', '$11$', '$19$'],
            formula: '$\\vec{A}\\cdot\\hat{A} = |\\vec{A}| = \\sqrt{A_x^2+A_y^2+A_z^2}$',
            why: 'ভেক্টর ও তার একক ভেক্টরের ডট গুণফল মানেই ভেক্টরটির মান; $(3,4,12)$ ত্রয়ীর বর্গমূল সরাসরি $13$।',
            step: '$|\\vec{A}| = \\sqrt{3^2 + (-4)^2 + 12^2} = \\sqrt{9 + 16 + 144} = \\sqrt{169} = 13$',
          },
          {
            sig: 'unit-vec-34',
            q: '$\\vec{A} = 3\\hat{i} + 4\\hat{j}$ ভেক্টরটির সমান্তরাল একক ভেক্টর ($\\hat{A}$) কোনটি?',
            ans: '$\\dfrac{3\\hat{i}+4\\hat{j}}{5}$',
            d: ['$\\dfrac{3\\hat{i}+4\\hat{j}}{7}$', '$\\dfrac{3\\hat{i}+4\\hat{j}}{25}$', '$\\dfrac{4\\hat{i}+3\\hat{j}}{5}$'],
            formula: '$\\hat{A} = \\dfrac{\\vec{A}}{|\\vec{A}|}$',
            why: '$|\\vec{A}| = \\sqrt{3^2+4^2} = 5$; তাই ভেক্টরটিকে তার মান $5$ দিয়ে ভাগ করলেই একক ভেক্টর পাওয়া যায়।',
            step: '$|\\vec{A}| = \\sqrt{9+16} = 5 \\implies \\hat{A} = \\dfrac{3\\hat{i}+4\\hat{j}}{5}$',
          },
          {
            sig: 'perp-m-3',
            q: '$m$-এর মান কত হলে $\\vec{A} = 2\\hat{i} + m\\hat{j} + \\hat{k}$ এবং $\\vec{B} = 4\\hat{i} - 2\\hat{j} - 2\\hat{k}$ পরস্পর লম্ব হবে?',
            ans: '$3$',
            d: ['$-3$', '$5$', '$2$'],
            formula: 'লম্ব শর্ত: $\\vec{A}\\cdot\\vec{B} = A_xB_x + A_yB_y + A_zB_z = 0$',
            why: 'দুটি ভেক্টর লম্ব হলে তাদের ডট গুণফল শূন্য হয়; $(2)(4) + m(-2) + (1)(-2) = 0$ সমাধান করলে $m = 3$।',
            step: '$8 - 2m - 2 = 0 \\implies 2m = 6 \\implies m = 3$',
          },
          {
            sig: 'perp-a-4',
            q: '$a$-এর মান কত হলে $\\vec{A} = 3\\hat{i} + a\\hat{j} + 2\\hat{k}$ এবং $\\vec{B} = 2\\hat{i} - 3\\hat{j} + 3\\hat{k}$ পরস্পর লম্ব হবে?',
            ans: '$4$',
            d: ['$-4$', '$2$', '$6$'],
            formula: 'লম্ব শর্ত: $\\vec{A}\\cdot\\vec{B} = 0$',
            why: 'ডট গুণন শূন্য বসিয়ে $(3)(2) + a(-3) + (2)(3) = 0 \\implies 12 - 3a = 0 \\implies a = 4$।',
            step: '$6 - 3a + 6 = 0 \\implies 3a = 12 \\implies a = 4$',
          },
          {
            sig: 'parallel-m-6',
            q: '$m$-এর মান কত হলে $\\vec{A} = 2\\hat{i} + 3\\hat{j} - 4\\hat{k}$ এবং $\\vec{B} = 4\\hat{i} + m\\hat{j} - 8\\hat{k}$ পরস্পর সমান্তরাল হবে?',
            ans: '$6$',
            d: ['$-6$', '$3$', '$12$'],
            formula: 'সমান্তরাল শর্ত: $\\dfrac{A_x}{B_x} = \\dfrac{A_y}{B_y} = \\dfrac{A_z}{B_z}$',
            why: 'ভেক্টর দুটি সমান্তরাল হলে অনুরূপ উপাংশের অনুপাত সমান হয়; এখানে $\\vec{B}$ হলো $\\vec{A}$-এর দ্বিগুণ, তাই $m = 3\\times 2 = 6$।',
            step: '$\\dfrac{2}{4} = \\dfrac{3}{m} = \\dfrac{-4}{-8} \\implies \\dfrac{1}{2} = \\dfrac{3}{m} \\implies m = 6$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `35-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: আয়ত একক ভেক্টরের চক্রাকার ক্রস গুণন ও $|\\vec{A}\\cdot\\vec{B}|=|\\vec{A}\\times\\vec{B}|$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'cross-i-ij-jnu24',
            q: '$\\hat{i}\\times(\\hat{i}\\times\\hat{j})$-এর মান নিচের কোনটি? [JnU A 24-25 S1]',
            ans: '$-\\hat{j}$',
            d: ['$\\hat{j}$', '$\\vec{0}$', '$\\hat{k}$'],
            formula: '$\\hat{i}\\times\\hat{j}=\\hat{k}$ এবং $\\hat{i}\\times\\hat{k}=-\\hat{j}$',
            why: 'আগে ব্র্যাকেটের ভেতরে $\\hat{i}\\times\\hat{j} = \\hat{k}$ বের করে পরে উল্টো চক্রে $\\hat{i}\\times\\hat{k} = -\\hat{j}$ পাওয়া যায়।',
            step: '$\\hat{i}\\times(\\hat{i}\\times\\hat{j}) = \\hat{i}\\times\\hat{k} = -\\hat{j}$',
          },
          {
            sig: 'cross-j-jk',
            q: '$\\hat{j}\\times(\\hat{j}\\times\\hat{k})$-এর মান কত?',
            ans: '$-\\hat{k}$',
            d: ['$\\hat{k}$', '$\\hat{i}$', '$\\vec{0}$'],
            formula: '$\\hat{j}\\times\\hat{k}=\\hat{i}$ এবং $\\hat{j}\\times\\hat{i}=-\\hat{k}$',
            why: 'ব্র্যাকেটের ভেতরে $\\hat{j}\\times\\hat{k}=\\hat{i}$; এরপর উল্টো চক্রে $\\hat{j}\\times\\hat{i}=-\\hat{k}$।',
            step: '$\\hat{j}\\times(\\hat{j}\\times\\hat{k}) = \\hat{j}\\times\\hat{i} = -\\hat{k}$',
          },
          {
            sig: 'cross-k-ij',
            q: '$\\hat{k}\\times(\\hat{i}\\times\\hat{j})$-এর মান কত?',
            ans: '$\\vec{0}$',
            d: ['$1$', '$\\hat{k}$', '$-\\hat{k}$'],
            formula: '$\\hat{i}\\times\\hat{j}=\\hat{k}$ এবং $\\hat{k}\\times\\hat{k}=\\vec{0}$',
            why: 'ব্র্যাকেটের ভেতর থেকে $\\hat{k}$ আসে; একই একক ভেক্টরের নিজের সাথে ক্রস গুণফল সর্বদা শূন্য ভেক্টর ($\\vec{0}$)।',
            step: '$\\hat{k}\\times(\\hat{i}\\times\\hat{j}) = \\hat{k}\\times\\hat{k} = \\vec{0}$',
          },
          {
            sig: 'scalar-triple-ijk',
            q: '$(\\hat{i}\\times\\hat{j})\\cdot\\hat{k}$-এর মান কত?',
            ans: '$1$',
            d: ['$0$', '$-1$', '$\\hat{k}$'],
            formula: '$\\hat{i}\\times\\hat{j}=\\hat{k}$ এবং $\\hat{k}\\cdot\\hat{k}=1$',
            why: '$\\hat{i}\\times\\hat{j}=\\hat{k}$ বসালে $\\hat{k}\\cdot\\hat{k}$ হয়, যার মান $1\\times 1\\times\\cos 0^\\circ = 1$।',
            step: '$(\\hat{i}\\times\\hat{j})\\cdot\\hat{k} = \\hat{k}\\cdot\\hat{k} = 1$',
          },
          {
            sig: 'dot-eq-cross-45',
            q: 'দুটি অশূন্য ভেক্টর $\\vec{A}$ ও $\\vec{B}$-এর জন্য $|\\vec{A}\\cdot\\vec{B}| = |\\vec{A}\\times\\vec{B}|$ হলে তাদের মধ্যবর্তী কোণ কত?',
            ans: '$45^\\circ$',
            d: ['$90^\\circ$', '$60^\\circ$', '$30^\\circ$'],
            formula: '$AB\\cos\\theta = AB\\sin\\theta \\implies \\tan\\theta = 1$',
            why: 'ডট ও ক্রস গুণফলের মান সমান হলে $\\cos\\theta = \\sin\\theta \\implies \\tan\\theta = 1$, যা $\\theta = 45^\\circ$ কোণে সত্য।',
            step: '$\\tan\\theta = 1 \\implies \\theta = 45^\\circ$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `35-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #36: ভেক্টরের লব্ধি (R), সর্বোচ্চ-সর্বনিম্ন লব্ধি ও কোণ শর্টকাট (১১টি ইউনিক MCQ)
  36: [
    {
      formulaLabel: 'সূত্র ১: সমান ভেক্টরের শর্টকাট ($R = 2P\\cos\\frac{\\alpha}{2}$) ও সামান্তরিক সূত্র',
      generate: (rng) => {
        const cases = [
          {
            sig: 'equal-R-eq-P',
            q: 'দুটি সমান মানের ভেক্টরের লব্ধির মান যেকোনো একটির মানের সমান ($R=P=Q$) হলে তাদের মধ্যবর্তী কোণ কত?',
            ans: '$120^\\circ$',
            d: ['$60^\\circ$', '$90^\\circ$', '$180^\\circ$'],
            formula: '$R = 2P\\cos\\left(\\dfrac{\\alpha}{2}\\right)$',
            why: '$R=P$ বসালে $\\cos(\\alpha/2) = 1/2 = \\cos 60^\\circ \\implies \\alpha/2 = 60^\\circ \\implies \\alpha = 120^\\circ$।',
            step: '$P = 2P\\cos(\\alpha/2) \\implies \\cos(\\alpha/2) = \\frac{1}{2} \\implies \\alpha = 120^\\circ$',
          },
          {
            sig: 'equal-60-10',
            q: '$10\\,\\text{N}$ মানের দুটি সমান বল $60^\\circ$ কোণে ক্রিয়া করলে তাদের লব্ধি কত?',
            ans: '$10\\sqrt{3}\\,\\text{N}$',
            d: ['$10\\sqrt{2}\\,\\text{N}$', '$10\\,\\text{N}$', '$20\\,\\text{N}$'],
            formula: '$P=Q, \\; \\alpha=60^\\circ \\implies R = \\sqrt{3}P$',
            why: 'সমান ভেক্টরের শর্টকাট টেবিল অনুযায়ী $60^\\circ$ কোণে লব্ধি $2P\\cos 30^\\circ = \\sqrt{3}P = 10\\sqrt{3}\\,\\text{N}$।',
            step: '$R = \\sqrt{3}P = 10\\sqrt{3}\\,\\text{N}$',
          },
          {
            sig: 'equal-90-8',
            q: '$8\\,\\text{N}$ মানের দুটি সমান বল পরস্পর লম্বভাবে ($90^\\circ$) ক্রিয়া করলে লব্ধি কত?',
            ans: '$8\\sqrt{2}\\,\\text{N}$',
            d: ['$8\\sqrt{3}\\,\\text{N}$', '$16\\,\\text{N}$', '$8\\,\\text{N}$'],
            formula: '$P=Q, \\; \\alpha=90^\\circ \\implies R = \\sqrt{2}P$',
            why: 'সমকোণে দুটি সমান ভেক্টরের লব্ধি $\\sqrt{P^2+P^2} = \\sqrt{2}P = 8\\sqrt{2}\\,\\text{N}$।',
            step: '$R = \\sqrt{2}P = 8\\sqrt{2}\\,\\text{N}$',
          },
          {
            sig: 'equal-120-6',
            q: '$6\\,\\text{N}$ মানের দুটি সমান বল $120^\\circ$ কোণে ক্রিয়া করলে লব্ধির মান কত?',
            ans: '$6\\,\\text{N}$',
            d: ['$6\\sqrt{3}\\,\\text{N}$', '$12\\,\\text{N}$', '$0\\,\\text{N}$'],
            formula: '$P=Q, \\; \\alpha=120^\\circ \\implies R = P$',
            why: '$120^\\circ$ কোণে দুটি সমান বলের লব্ধি ঠিক একটি বলের সমান, অর্থাৎ $6\\,\\text{N}$।',
            step: '$R = 2\\times 6\\times\\cos 60^\\circ = 12\\times\\frac{1}{2} = 6\\,\\text{N}$',
          },
          {
            sig: 'perp-6-8',
            q: '$6\\,\\text{N}$ ও $8\\,\\text{N}$ মানের দুটি বল পরস্পর লম্বভাবে ক্রিয়া করলে লব্ধি বল কত?',
            ans: '$10\\,\\text{N}$',
            d: ['$14\\,\\text{N}$', '$2\\,\\text{N}$', '$12\\,\\text{N}$'],
            formula: '$R = \\sqrt{P^2 + Q^2}$ ($\\alpha=90^\\circ$)',
            why: 'লম্ব হওয়ায় $\\cos 90^\\circ = 0$; $(6,8,10)$ পিথাগোরাস ত্রয়ী থেকে লব্ধি সরাসরি $10\\,\\text{N}$।',
            step: '$R = \\sqrt{6^2 + 8^2} = \\sqrt{36 + 64} = 10\\,\\text{N}$',
          },
          {
            sig: 'angle60-3-5',
            q: '$3\\,\\text{N}$ ও $5\\,\\text{N}$ মানের দুটি বল $60^\\circ$ কোণে ক্রিয়া করলে লব্ধির মান কত?',
            ans: '$7\\,\\text{N}$',
            d: ['$8\\,\\text{N}$', '$\\sqrt{34}\\,\\text{N}$', '$6\\,\\text{N}$'],
            formula: '$R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\alpha}$',
            why: '$\\cos 60^\\circ = \\frac{1}{2}$ বসালে $2PQ\\cos 60^\\circ = PQ = 15$; ফলে $\\sqrt{9+25+15} = \\sqrt{49} = 7\\,\\text{N}$।',
            step: '$R = \\sqrt{3^2 + 5^2 + 2(3)(5)(0.5)} = \\sqrt{9 + 25 + 15} = \\sqrt{49} = 7\\,\\text{N}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `36-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $R_{\\max}, R_{\\min}$ সীমা এবং লব্ধির দিক ও লম্ব শর্ত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'rmax-rmin-14-2',
            q: 'দুটি ভেক্টরের সর্বোচ্চ লব্ধি $14\\,\\text{N}$ এবং সর্বনিম্ন লব্ধি $2\\,\\text{N}$ হলে ভেক্টর দুটির মান কত?',
            ans: '$8\\,\\text{N}$ ও $6\\,\\text{N}$',
            d: ['$10\\,\\text{N}$ ও $4\\,\\text{N}$', '$9\\,\\text{N}$ ও $5\\,\\text{N}$', '$7\\,\\text{N}$ ও $7\\,\\text{N}$'],
            formula: '$P = \\dfrac{R_{\\max}+R_{\\min}}{2}, \\quad Q = \\dfrac{R_{\\max}-R_{\\min}}{2}$',
            why: 'সর্বোচ্চ ও সর্বনিম্ন লব্ধির গড় বড় ভেক্টর ($8\\,\\text{N}$) এবং অন্তরের অর্ধেক ছোট ভেক্টর ($6\\,\\text{N}$)।',
            step: '$P = \\dfrac{14+2}{2} = 8\\,\\text{N}$, $Q = \\dfrac{14-2}{2} = 6\\,\\text{N}$',
          },
          {
            sig: 'impossible-resultant',
            q: '$5\\,\\text{N}$ এবং $7\\,\\text{N}$ মানের দুটি বলের লব্ধি নিচের কোনটি হওয়া **অসম্ভব**?',
            ans: '$14\\,\\text{N}$',
            d: ['$2\\,\\text{N}$', '$10\\,\\text{N}$', '$12\\,\\text{N}$'],
            formula: '$|P-Q| \\le R \\le P+Q$',
            why: 'সর্বনিম্ন লব্ধি $|7-5|=2\\,\\text{N}$ এবং সর্বোচ্চ লব্ধি $7+5=12\\,\\text{N}$; $14\\,\\text{N}$ এই সীমার বাইরে বলে অসম্ভব।',
            step: 'সম্ভাব্য সীমা $2\\,\\text{N} \\le R \\le 12\\,\\text{N}$; তাই $14\\,\\text{N}$ অসম্ভব',
          },
          {
            sig: 'rmax17-rmin7-perp',
            q: 'দুটি বলের সর্বোচ্চ লব্ধি $17\\,\\text{N}$ ও সর্বনিম্ন লব্ধি $7\\,\\text{N}$। বল দুটি পরস্পর লম্ব হলে লব্ধি কত?',
            ans: '$13\\,\\text{N}$',
            d: ['$12\\,\\text{N}$', '$10\\,\\text{N}$', '$15\\,\\text{N}$'],
            formula: '$P=\\dfrac{17+7}{2}=12, \\; Q=\\dfrac{17-7}{2}=5, \\; R=\\sqrt{P^2+Q^2}$',
            why: 'বল দুটি $12\\,\\text{N}$ ও $5\\,\\text{N}$; সমকোণে $(5,12,13)$ পিথাগোরাস ত্রয়ী অনুযায়ী লব্ধি $13\\,\\text{N}$।',
            step: '$P=12, \\; Q=5 \\implies R = \\sqrt{12^2+5^2} = 13\\,\\text{N}$',
          },
          {
            sig: 'r-perp-p-120',
            q: '$5\\,\\text{N}$ ও $10\\,\\text{N}$ মানের দুটি বলের লব্ধি $5\\,\\text{N}$ বলের সাথে লম্ব হলে বল দুটির মধ্যবর্তী কোণ কত?',
            ans: '$120^\\circ$',
            d: ['$90^\\circ$', '$150^\\circ$', '$60^\\circ$'],
            formula: '$R \\perp P \\implies P + Q\\cos\\alpha = 0 \\implies \\cos\\alpha = -\\dfrac{P}{Q}$',
            why: 'লব্ধি $P$-এর ওপর লম্ব হলে $\\tan 90^\\circ = \\infty$ অর্থাৎ হর $P+Q\\cos\\alpha=0$; ফলে $\\cos\\alpha = -5/10 = -1/2 \\implies 120^\\circ$।',
            step: '$\\cos\\alpha = -\\dfrac{5}{10} = -\\dfrac{1}{2} \\implies \\alpha = 120^\\circ$',
          },
          {
            sig: 'equal-bisect',
            q: 'সমান মানের দুটি ভেক্টর পরস্পর $60^\\circ$ কোণে ক্রিয়া করলে লব্ধি যেকোনো একটি ভেক্টরের সাথে কত কোণ উৎপন্ন করবে?',
            ans: '$30^\\circ$',
            d: ['$60^\\circ$', '$45^\\circ$', '$15^\\circ$'],
            formula: '$P = Q \\implies \\theta = \\dfrac{\\alpha}{2}$',
            why: 'সমান মানের দুটি ভেক্টরের লব্ধি সবসময় তাদের মধ্যবর্তী কোণকে সমান দুই ভাগে ভাগ করে, তাই $60^\\circ/2 = 30^\\circ$।',
            step: '$\\theta = \\dfrac{\\alpha}{2} = \\dfrac{60^\\circ}{2} = 30^\\circ$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `36-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #37: নদী-নৌকা ও বৃষ্টি-ছাতা আপেক্ষিক বেগ (১১টি ইউনিক MCQ)
  37: [
    {
      formulaLabel: 'সূত্র ১: নদী-নৌকা — ন্যূনতম সময় ($90^\\circ$) বনাম ন্যূনতম দূরত্ব ($\\cos\\alpha=-u/v$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'min-time-100s',
            q: '$500\\,\\text{m}$ প্রস্থের নদীতে স্থির পানিতে নৌকার বেগ $5\\,\\text{m s}^{-1}$ এবং স্রোতের বেগ $3\\,\\text{m s}^{-1}$। ন্যূনতম কত সময়ে নৌকাটি নদী পার হবে?',
            ans: '$100\\,\\text{s}$',
            d: ['$125\\,\\text{s}$', '$62.5\\,\\text{s}$', '$250\\,\\text{s}$'],
            formula: '$t_{\\min} = \\dfrac{d}{v}$ ($\\alpha = 90^\\circ$)',
            why: 'ন্যূনতম সময়ের জন্য স্রোতের সাথে $90^\\circ$ কোণে চালাতে হয় এবং সময় স্রোতের বেগের ওপর নির্ভর করে না: $500/5 = 100\\,\\text{s}$।',
            step: '$t_{\\min} = \\dfrac{d}{v} = \\dfrac{500}{5} = 100\\,\\text{s}$',
          },
          {
            sig: 'min-dist-120',
            q: 'স্রোতের বেগ $4\\,\\text{km h}^{-1}$ এবং স্থির পানিতে নৌকার বেগ $8\\,\\text{km h}^{-1}$। ঠিক সোজাসুজি অপর পাড়ে যেতে স্রোতের সাথে কত কোণে নৌকা চালাতে হবে?',
            ans: '$120^\\circ$',
            d: ['$90^\\circ$', '$60^\\circ$', '$150^\\circ$'],
            formula: '$\\cos\\alpha = -\\dfrac{u}{v}$',
            why: 'সোজাসুজি পৌঁছাতে স্রোতের বেগ কাটতে $\\cos\\alpha = -4/8 = -1/2$ হতে হবে, যার মান $\\alpha = 120^\\circ$।',
            step: '$\\cos\\alpha = -\\dfrac{4}{8} = -\\dfrac{1}{2} \\implies \\alpha = 120^\\circ$',
          },
          {
            sig: 'min-dist-135',
            q: 'স্থির পানিতে নৌকার বেগ স্রোতের বেগের $\\sqrt{2}$ গুণ ($v = \\sqrt{2}u$) হলে ন্যূনতম দূরত্বে নদী পার হতে স্রোতের সাথে কত কোণে রওনা দিতে হবে?',
            ans: '$135^\\circ$',
            d: ['$120^\\circ$', '$150^\\circ$', '$45^\\circ$'],
            formula: '$\\cos\\alpha = -\\dfrac{u}{v}$',
            why: '$u/v = 1/\\sqrt{2}$ হওয়ায় $\\cos\\alpha = -1/\\sqrt{2}$, অর্থাৎ স্রোতের সাথে কোণ $135^\\circ$।',
            step: '$\\cos\\alpha = -\\dfrac{1}{\\sqrt{2}} \\implies \\alpha = 135^\\circ$',
          },
          {
            sig: 'min-dist-time-100',
            q: '$400\\,\\text{m}$ প্রস্থের নদীতে নৌকার বেগ $5\\,\\text{m s}^{-1}$ ও স্রোতের বেগ $3\\,\\text{m s}^{-1}$। সোজাসুজি (ন্যূনতম দূরত্বে) নদী পার হতে কত সময় লাগবে?',
            ans: '$100\\,\\text{s}$',
            d: ['$80\\,\\text{s}$', '$50\\,\\text{s}$', '$200\\,\\text{s}$'],
            formula: '$t = \\dfrac{d}{\\sqrt{v^2 - u^2}}$',
            why: 'সোজাসুজি পারাপারে প্রস্থ বরাবর কার্যকর বেগ $\\sqrt{5^2-3^2} = 4\\,\\text{m s}^{-1}$, তাই সময় $400/4 = 100\\,\\text{s}$।',
            step: '$t = \\dfrac{400}{\\sqrt{5^2-3^2}} = \\dfrac{400}{4} = 100\\,\\text{s}$',
          },
          {
            sig: 'min-time-drift-40',
            q: '$100\\,\\text{m}$ প্রস্থের নদীতে $v=5\\,\\text{m s}^{-1}$ বেগে স্রোতের সাথে লম্বভাবে ($90^\\circ$) নৌকা চালালে স্রোতের বেগ $u=2\\,\\text{m s}^{-1}$ হলে অপর পাড়ে কত দূরে (পার্শ্ব সরণ) পৌঁছাবে?',
            ans: '$40\\,\\text{m}$',
            d: ['$20\\,\\text{m}$', '$50\\,\\text{m}$', '$0\\,\\text{m}$'],
            formula: '$t_{\\min} = \\dfrac{d}{v}, \\quad x = u \\cdot t_{\\min}$',
            why: 'পার হতে সময় লাগে $100/5 = 20\\,\\text{s}$; এই সময়ে স্রোত নৌকাকে ভাটিতে $2\\times 20 = 40\\,\\text{m}$ সরিয়ে নেবে।',
            step: '$t = \\dfrac{100}{5} = 20\\,\\text{s} \\implies x = 2\\times 20 = 40\\,\\text{m}$',
          },
          {
            sig: 'straight-cond',
            q: 'স্রোতস্বিনী নদী ঠিক সোজাসুজি (ন্যূনতম দূরত্বে) পার হওয়ার জন্য কোন শর্তটি অবশ্যই পূরণ হতে হবে?',
            ans: 'নৌকার বেগ স্রোতের বেগের চেয়ে বড় ($v > u$)',
            d: ['নৌকার বেগ স্রোতের বেগের সমান ($v = u$)', 'স্রোতের বেগ নৌকার চেয়ে বড় ($u > v$)', 'স্রোতের সাথে $90^\\circ$ কোণে চালানো'],
            formula: '$\\cos\\alpha = -\\dfrac{u}{v}$ ও $t = \\dfrac{d}{\\sqrt{v^2-u^2}}$',
            why: 'বর্গমূল $\\sqrt{v^2-u^2}$ বাস্তব ও ধনাত্মক হতে এবং $|\\cos\\alpha| < 1$ থাকতে অবশ্যই $v > u$ হতে হবে।',
            step: '$v > u$ না হলে স্রোতের অনুভূমিক উপাংশ কাটানো সম্ভব নয়',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `37-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: বৃষ্টি-ছাতা ($\\tan\\theta = v_{\\text{man}}/v_{\\text{rain}}$) ও আপেক্ষিক বেগ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'rain-45',
            q: 'বৃষ্টি খাড়া নিচে $10\\,\\text{m s}^{-1}$ বেগে পড়ছে। একজন লোক $10\\,\\text{m s}^{-1}$ বেগে অনুভূমিক রাস্তায় হাঁটলে উলম্বের সাথে কত কোণে ছাতা ধরতে হবে?',
            ans: '$45^\\circ$',
            d: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            formula: '$\\tan\\theta = \\dfrac{v_{\\text{man}}}{v_{\\text{rain}}}$',
            why: 'ব্যক্তি ও বৃষ্টির বেগ সমান হওয়ায় $\\tan\\theta = 10/10 = 1$, অর্থাৎ উলম্বের সাথে $45^\\circ$ কোণে ছাতা ধরতে হবে।',
            step: '$\\tan\\theta = \\dfrac{10}{10} = 1 \\implies \\theta = 45^\\circ$',
          },
          {
            sig: 'rain-30',
            q: 'বৃষ্টি খাড়া নিচে $6\\sqrt{3}\\,\\text{m s}^{-1}$ বেগে পড়ছে। $6\\,\\text{m s}^{-1}$ বেগে চলা সাইকেল আরোহীকে উলম্বের সাথে কত কোণে ছাতা ধরতে হবে?',
            ans: '$30^\\circ$',
            d: ['$60^\\circ$', '$45^\\circ$', '$0^\\circ$'],
            formula: '$\\tan\\theta = \\dfrac{v_{\\text{man}}}{v_{\\text{rain}}}$',
            why: '$\\tan\\theta = \\frac{6}{6\\sqrt{3}} = \\frac{1}{\\sqrt{3}}$, যা $\\tan 30^\\circ$-এর মান।',
            step: '$\\tan\\theta = \\dfrac{6}{6\\sqrt{3}} = \\dfrac{1}{\\sqrt{3}} \\implies \\theta = 30^\\circ$',
          },
          {
            sig: 'rain-60',
            q: 'বৃষ্টি খাড়া নিচে $4\\,\\text{m s}^{-1}$ বেগে পড়ছে এবং একজন ব্যক্তি $4\\sqrt{3}\\,\\text{m s}^{-1}$ বেগে দৌড়াচ্ছেন। উলম্বের সাথে ছাতা ধরার কোণ কত?',
            ans: '$60^\\circ$',
            d: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            formula: '$\\tan\\theta = \\dfrac{v_{\\text{man}}}{v_{\\text{rain}}}$',
            why: '$\\tan\\theta = \\frac{4\\sqrt{3}}{4} = \\sqrt{3} = \\tan 60^\\circ$, তাই কোণ $60^\\circ$।',
            step: '$\\tan\\theta = \\dfrac{4\\sqrt{3}}{4} = \\sqrt{3} \\implies \\theta = 60^\\circ$',
          },
          {
            sig: 'rain-rel-mag-10',
            q: 'বৃষ্টি খাড়া নিচে $8\\,\\text{m s}^{-1}$ বেগে পড়ছে। একজন লোক $6\\,\\text{m s}^{-1}$ বেগে হাঁটলে তার সাপেক্ষে বৃষ্টির আপেক্ষিক বেগের মান কত?',
            ans: '$10\\,\\text{m s}^{-1}$',
            d: ['$14\\,\\text{m s}^{-1}$', '$2\\,\\text{m s}^{-1}$', '$7\\,\\text{m s}^{-1}$'],
            formula: '$v_{\\text{rel}} = \\sqrt{v_{\\text{rain}}^2 + v_{\\text{man}}^2}$',
            why: 'বৃষ্টির বেগ ও ব্যক্তির বেগ পরস্পর লম্ব হওয়ায় পিথাগোরাসের সূত্র থেকে $\\sqrt{8^2+6^2} = 10\\,\\text{m s}^{-1}$।',
            step: '$v_{\\text{rel}} = \\sqrt{8^2 + 6^2} = \\sqrt{100} = 10\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'cars-opp-100',
            q: 'দুটি গাড়ি পরস্পরের বিপরীত দিকে যথাক্রমে $40\\,\\text{km h}^{-1}$ এবং $60\\,\\text{km h}^{-1}$ বেগে চললে একটির সাপেক্ষে অপরটির আপেক্ষিক বেগ কত?',
            ans: '$100\\,\\text{km h}^{-1}$',
            d: ['$20\\,\\text{km h}^{-1}$', '$50\\,\\text{km h}^{-1}$', '$80\\,\\text{km h}^{-1}$'],
            formula: 'বিপরীতমুখী আপেক্ষিক বেগ: $v_{\\text{rel}} = v_1 + v_2$',
            why: 'বিপরীত দিকে চললে দুটি বেগ যোগ হয় ($40 + 60 = 100\\,\\text{km h}^{-1}$), আর একই দিকে চললে বিয়োগ হয়।',
            step: '$v_{\\text{rel}} = 40 + 60 = 100\\,\\text{km h}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `37-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #38: লম্ব অভিক্ষেপ, সামান্তরিক-ত্রিভুজের ক্ষেত্রফল ও উপাংশ (১১টি ইউনিক MCQ)
  38: [
    {
      formulaLabel: 'সূত্র ১: লম্ব অভিক্ষেপ ($\\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$) ও উপাংশ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'proj-8-7',
            q: '$\\vec{B} = 6\\hat{i} - 3\\hat{j} + 2\\hat{k}$-এর ওপর $\\vec{A} = 2\\hat{i} + 2\\hat{j} + \\hat{k}$-এর লম্ব অভিক্ষেপ কত?',
            ans: '$\\dfrac{8}{7}$',
            d: ['$\\dfrac{8}{3}$', '$\\dfrac{7}{8}$', '$8$'],
            formula: '$\\vec{B}$-এর ওপর $\\vec{A}$-এর অভিক্ষেপ $= \\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$',
            why: 'ডট গুণফল $12-6+2=8$, আর যার ওপর অভিক্ষেপ সেই $\\vec{B}$-এর মান $\\sqrt{36+9+4}=7$; তাই অনুপাত $8/7$।',
            step: '$\\vec{A}\\cdot\\vec{B} = 8, \\; |\\vec{B}| = 7 \\implies \\text{অভিক্ষেপ} = \\dfrac{8}{7}$',
          },
          {
            sig: 'proj-xaxis',
            q: '$X$-অক্ষের ($\\hat{i}$) ওপর $\\vec{A} = 3\\hat{i} + 4\\hat{j} - 5\\hat{k}$ ভেক্টরটির লম্ব অভিক্ষেপ কত?',
            ans: '$3$',
            d: ['$4$', '$5$', '$\\sqrt{50}$'],
            formula: '$X$-অক্ষের ওপর অভিক্ষেপ $= \\vec{A}\\cdot\\hat{i} = A_x$',
            why: '$X$-অক্ষের একক ভেক্টর $\\hat{i}$-এর সাথে ডট গুণন করলে শুধু $\\hat{i}$-এর সহগ $A_x = 3$ পাওয়া যায়।',
            step: '$\\vec{A}\\cdot\\hat{i} = 3$',
          },
          {
            sig: 'proj-b-on-a',
            q: '$\\vec{A} = 3\\hat{i} + 4\\hat{j}$-এর ওপর $\\vec{B} = 2\\hat{i} + 3\\hat{j} + 6\\hat{k}$-এর লম্ব অভিক্ষেপ কত?',
            ans: '$3.6$',
            d: ['$\\dfrac{18}{7}$', '$18$', '$2.5$'],
            formula: '$\\vec{A}$-এর ওপর $\\vec{B}$-এর অভিক্ষেপ $= \\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|}$',
            why: '$\\vec{A}\\cdot\\vec{B} = 6+12+0=18$ এবং যার ওপর অভিক্ষেপ সেই $|\\vec{A}| = \\sqrt{9+16} = 5$; ফলে $18/5 = 3.6$।',
            step: '$\\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|} = \\dfrac{6+12}{5} = \\dfrac{18}{5} = 3.6$',
          },
          {
            sig: 'angle-x-45',
            q: '$\\vec{A} = \\hat{i} + \\hat{j}$ ভেক্টরটি $X$-অক্ষের সাথে কত কোণ উৎপন্ন করে?',
            ans: '$45^\\circ$',
            d: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            formula: '$\\cos\\theta_x = \\dfrac{A_x}{|\\vec{A}|}$',
            why: 'এখানে $A_x = 1$ এবং $|\\vec{A}| = \\sqrt{1^2+1^2} = \\sqrt{2}$, তাই $\\cos\\theta_x = 1/\\sqrt{2} \\implies 45^\\circ$।',
            step: '$\\cos\\theta_x = \\dfrac{1}{\\sqrt{2}} \\implies \\theta_x = 45^\\circ$',
          },
          {
            sig: 'comp-20-60',
            q: 'অনুভূমিকের সাথে $60^\\circ$ কোণে ক্রিয়ারত $20\\,\\text{N}$ বলের অনুভূমিক উপাংশ কত?',
            ans: '$10\\,\\text{N}$',
            d: ['$10\\sqrt{3}\\,\\text{N}$', '$20\\,\\text{N}$', '$5\\,\\text{N}$'],
            formula: '$F_x = F\\cos\\theta$',
            why: 'কোণসংলগ্ন অনুভূমিক উপাংশে $\\cos 60^\\circ = \\frac{1}{2}$ বসে, ফলে $20\\times 0.5 = 10\\,\\text{N}$।',
            step: '$F_x = 20\\cos 60^\\circ = 20\\times\\dfrac{1}{2} = 10\\,\\text{N}$',
          },
          {
            sig: 'proj-formula-trap',
            q: '$\\vec{Q}$ ভেক্টরের ওপর $\\vec{P}$ ভেক্টরের লম্ব অভিক্ষেপের সঠিক সূত্র কোনটি?',
            ans: '$\\dfrac{\\vec{P}\\cdot\\vec{Q}}{|\\vec{Q}|}$',
            d: ['$\\dfrac{\\vec{P}\\cdot\\vec{Q}}{|\\vec{P}|}$', '$\\dfrac{|\\vec{P}\\times\\vec{Q}|}{|\\vec{Q}|}$', '$\\vec{P}\\cdot\\vec{Q}$'],
            formula: 'যার ওপর অভিক্ষেপ তার মান নিচে: $\\dfrac{\\vec{P}\\cdot\\vec{Q}}{|\\vec{Q}|}$',
            why: '$\\vec{Q}$-এর ওপর অভিক্ষেপ চাওয়ায় ডট গুণফলকে $|\\vec{Q}|$ দিয়ে ভাগ করতে হয়।',
            step: '$P\\cos\\theta = \\dfrac{PQ\\cos\\theta}{Q} = \\dfrac{\\vec{P}\\cdot\\vec{Q}}{|\\vec{Q}|}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `38-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: সামান্তরিক ও ত্রিভুজের ক্ষেত্রফল ($|\\vec{A}\\times\\vec{B}|$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'para-3i-4j',
            q: 'একটি সামান্তরিকের দুটি সন্নিহিত বাহু $\\vec{A}=3\\hat{i}$ এবং $\\vec{B}=4\\hat{j}$ হলে সামান্তরিকটির ক্ষেত্রফল কত বর্গ একক?',
            ans: '$12$',
            d: ['$6$', '$7$', '$5$'],
            formula: 'সামান্তরিকের ক্ষেত্রফল $= |\\vec{A}\\times\\vec{B}|$',
            why: '$\\vec{A}\\times\\vec{B} = (3\\hat{i})\\times(4\\hat{j}) = 12\\hat{k}$, যার মান $12$ বর্গ একক।',
            step: '$|\\vec{A}\\times\\vec{B}| = |12\\hat{k}| = 12$ বর্গ একক',
          },
          {
            sig: 'para-2d-det',
            q: 'কোনো সামান্তরিকের সন্নিহিত বাহু দুটি $\\vec{A}=2\\hat{i}+\\hat{j}$ ও $\\vec{B}=\\hat{i}+3\\hat{j}$ হলে এর ক্ষেত্রফল কত বর্গ একক?',
            ans: '$5$',
            d: ['$7$', '$2.5$', '$6$'],
            formula: '$|\\vec{A}\\times\\vec{B}| = |A_xB_y - A_yB_x|$',
            why: 'দ্বিমাত্রিক ক্রস গুণনে $(2\\times 3 - 1\\times 1)\\hat{k} = 5\\hat{k}$, তাই ক্ষেত্রফল $5$ বর্গ একক।',
            step: '$\\vec{A}\\times\\vec{B} = (2\\times 3 - 1\\times 1)\\hat{k} = 5\\hat{k} \\implies \\text{ক্ষেত্রফল} = 5$',
          },
          {
            sig: 'tri-4i-3j',
            q: 'একটি ত্রিভুজের দুটি সন্নিহিত বাহু $\\vec{A}=4\\hat{i}$ এবং $\\vec{B}=3\\hat{j}$ হলে ত্রিভুজটির ক্ষেত্রফল কত বর্গ একক?',
            ans: '$6$',
            d: ['$12$', '$7$', '$24$'],
            formula: 'ত্রিভুজের ক্ষেত্রফল $= \\dfrac{1}{2}|\\vec{A}\\times\\vec{B}|$',
            why: 'ত্রিভুজের ক্ষেত্রফল সামান্তরিকের অর্ধেক: $\\frac{1}{2}\\times |12\\hat{k}| = 6$ বর্গ একক।',
            step: '$\\text{ক্ষেত্রফল} = \\dfrac{1}{2}\\times 4\\times 3 = 6$ বর্গ একক',
          },
          {
            sig: 'para-diags',
            q: 'একটি সামান্তরিকের দুটি **কর্ণ** $\\vec{d}_1 = 4\\hat{i}$ এবং $\\vec{d}_2 = 6\\hat{j}$ হলে সামান্তরিকটির ক্ষেত্রফল কত বর্গ একক?',
            ans: '$12$',
            d: ['$24$', '$10$', '$6$'],
            formula: 'কর্ণ দেওয়া থাকলে ক্ষেত্রফল $= \\dfrac{1}{2}|\\vec{d}_1\\times\\vec{d}_2|$',
            why: 'সন্নিহিত বাহু নয়, কর্ণ দেওয়া থাকলে ক্রস গুণফলের মানের অর্ধেক নিতে হয়: $\\frac{1}{2}\\times 24 = 12$।',
            step: '$\\text{ক্ষেত্রফল} = \\dfrac{1}{2}|(4\\hat{i})\\times(6\\hat{j})| = \\dfrac{24}{2} = 12$ বর্গ একক',
          },
          {
            sig: 'para-5-8-30',
            q: 'একটি সামান্তরিকের সন্নিহিত বাহু দুটির দৈর্ঘ্য $5$ ও $8$ একক এবং মধ্যবর্তী কোণ $30^\\circ$ হলে ক্ষেত্রফল কত?',
            ans: '$20$ বর্গ একক',
            d: ['$40$ বর্গ একক', '$20\\sqrt{3}$ বর্গ একক', '$10$ বর্গ একক'],
            formula: 'ক্ষেত্রফল $= AB\\sin\\theta$',
            why: '$\\sin 30^\\circ = \\frac{1}{2}$ বসালে $5\\times 8\\times\\frac{1}{2} = 20$ বর্গ একক।',
            step: '$\\text{ক্ষেত্রফল} = 5\\times 8\\times\\sin 30^\\circ = 20$ বর্গ একক',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `38-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],

  // #39: ভেক্টর ক্যালকুলাস — গ্রেডিয়েন্ট, ডাইভারজেন্স ও কার্ল (১১টি ইউনিক MCQ)
  39: [
    {
      formulaLabel: 'সূত্র ১: গ্রেডিয়েন্ট, ডাইভারজেন্স ও কার্লের ভৌত অর্থ ও শর্ত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'grad-type',
            q: 'কোনো স্কেলার ক্ষেত্রের গ্রেডিয়েন্ট ($\\vec{\\nabla}\\phi$) কোন ধরনের রাশি?',
            ans: 'ভেক্টর রাশি',
            d: ['স্কেলার রাশি', 'মাত্রাহীন ধ্রুবক', 'সর্বদা শূন্য'],
            formula: '$\\text{grad}\\,\\phi = \\vec{\\nabla}\\phi$ (স্কেলার $\\to$ ভেক্টর)',
            why: 'ভেক্টর অপারেটর $\\vec{\\nabla}$ স্কেলার ক্ষেত্র $\\phi$-এর ওপর ক্রিয়া করলে $\\hat{i},\\hat{j},\\hat{k}$ উপাংশসহ একটি ভেক্টর ক্ষেত্র তৈরি হয়।',
            step: 'গ্রেডিয়েন্ট স্কেলার ক্ষেত্রকে ভেক্টর ক্ষেত্রে রূপান্তর করে',
          },
          {
            sig: 'div-type',
            q: 'কোনো ভেক্টর ক্ষেত্রের ডাইভারজেন্স ($\\vec{\\nabla}\\cdot\\vec{V}$) কোন ধরনের রাশি?',
            ans: 'স্কেলার রাশি',
            d: ['ভেক্টর রাশি', 'একক ভেক্টর', 'সর্বদা অঘূর্ণনশীল'],
            formula: '$\\text{div}\\,\\vec{V} = \\vec{\\nabla}\\cdot\\vec{V}$ (ভেক্টর $\\to$ স্কেলার)',
            why: '$\\vec{\\nabla}$ এবং $\\vec{V}$-এর ডট গুণন হওয়ায় একক ভেক্টরগুলো লোপ পায় এবং ফলাফল একটি স্কেলার রাশি হয়।',
            step: 'ডাইভারজেন্স হলো ডট গুণন, তাই এর মান স্কেলার',
          },
          {
            sig: 'solenoidal-cond',
            q: 'কোনো ভেক্টর ক্ষেত্র $\\vec{V}$ **সলিনয়ডাল (অসংকোচনীয়)** হওয়ার শর্ত কোনটি?',
            ans: '$\\vec{\\nabla}\\cdot\\vec{V} = 0$',
            d: ['$\\vec{\\nabla}\\times\\vec{V} = \\vec{0}$', '$\\vec{\\nabla}\\cdot\\vec{V} > 0$', '$\\vec{\\nabla}\\phi = \\vec{0}$'],
            formula: 'সলিনয়ডাল $\\iff \\vec{\\nabla}\\cdot\\vec{V} = 0$',
            why: 'কোনো বিন্দুতে ফ্লাক্সের নেট নির্গমন শূন্য হলে অর্থাৎ ডাইভারজেন্স শূন্য হলে ক্ষেত্রটিকে সলিনয়ডাল বলে।',
            step: 'ডাইভারজেন্স শূন্য ($\\vec{\\nabla}\\cdot\\vec{V} = 0$) হলে ক্ষেত্রটি সলিনয়ডাল',
          },
          {
            sig: 'irrotational-cond',
            q: 'কোনো ভেক্টর ক্ষেত্র **অঘূর্ণনশীল ও সংরক্ষণশীল** হওয়ার শর্ত কী?',
            ans: '$\\vec{\\nabla}\\times\\vec{V} = \\vec{0}$',
            d: ['$\\vec{\\nabla}\\cdot\\vec{V} = 0$', '$\\vec{\\nabla}\\cdot\\vec{V} = 1$', '$\\vec{\\nabla}\\times\\vec{V} = \\hat{k}$'],
            formula: 'অঘূর্ণনশীল ও সংরক্ষণশীল $\\iff \\vec{\\nabla}\\times\\vec{V} = \\vec{0}$',
            why: 'কার্ল ঘূর্ণন প্রবণতা পরিমাপ করে; কার্ল শূন্য হলে ভেক্টর ক্ষেত্রটি অঘূর্ণনশীল ও সংরক্ষণশীল হয়।',
            step: 'কার্ল শূন্য ($\\vec{\\nabla}\\times\\vec{V} = \\vec{0}$) $\\implies$ অঘূর্ণনশীল ও সংরক্ষণশীল',
          },
          {
            sig: 'div-positive',
            q: 'কোনো প্রবাহীর বেগ ক্ষেত্রের ডাইভারজেন্স ধনাত্মক ($\\vec{\\nabla}\\cdot\\vec{V} > 0$) হলে কী বোঝায়?',
            ans: 'প্রবাহীর আয়তন বৃদ্ধি (প্রসারণ) হচ্ছে',
            d: ['প্রবাহী সংকুচিত হচ্ছে', 'প্রবাহী অসংকোচনীয়', 'প্রবাহী ঘুরছে'],
            formula: '$\\vec{\\nabla}\\cdot\\vec{V} > 0 \\Rightarrow$ উৎস / প্রসারণ',
            why: 'ডাইভারজেন্স ধনাত্মক মানে কোনো বিন্দু থেকে ফ্লাক্স বাইরের দিকে ছড়িয়ে পড়ছে, ফলে আয়তন বাড়ে ও ঘনত্ব কমে।',
            step: '$\\vec{\\nabla}\\cdot\\vec{V} > 0$ মানে প্রবাহীর প্রসারণ (আয়তন বৃদ্ধি)',
          },
          {
            sig: 'curl-of-grad',
            q: 'যেকোনো স্কেলার ক্ষেত্র $\\phi$-এর গ্রেডিয়েন্টের কার্ল $\\vec{\\nabla}\\times(\\vec{\\nabla}\\phi)$-এর মান সর্বদা কত?',
            ans: '$\\vec{0}$ (শূন্য)',
            d: ['$1$', '$3$', '$\\nabla^2\\phi$'],
            formula: '$\\vec{\\nabla}\\times(\\vec{\\nabla}\\phi) = \\vec{0}$',
            why: 'যেকোনো গ্রেডিয়েন্ট ক্ষেত্রই সংরক্ষণশীল ও অঘূর্ণনশীল, তাই এর কার্ল অভেদভাবেই শূন্য ভেক্টর হয়।',
            step: 'ভেক্টর অভেদ: $\\vec{\\nabla}\\times(\\vec{\\nabla}\\phi) = \\vec{0}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `39-f1-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
    {
      formulaLabel: 'সূত্র ২: $\\vec{\\nabla}\\cdot\\vec{r}=3$, $\\vec{\\nabla}\\times\\vec{r}=\\vec{0}$ ও আংশিক অন্তরীকরণ ম্যাথ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'div-r-3',
            q: 'অবস্থান ভেক্টর $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$ হলে $\\vec{\\nabla}\\cdot\\vec{r}$-এর মান কত?',
            ans: '$3$',
            d: ['$0$', '$1$', '$\\vec{r}$'],
            formula: '$\\vec{\\nabla}\\cdot\\vec{r} = \\dfrac{\\partial x}{\\partial x}+\\dfrac{\\partial y}{\\partial y}+\\dfrac{\\partial z}{\\partial z}$',
            why: 'তিনটি অক্ষ বরাবর আংশিক অন্তরজের মান $1+1+1 = 3$।',
            step: '$\\vec{\\nabla}\\cdot\\vec{r} = 1 + 1 + 1 = 3$',
          },
          {
            sig: 'curl-r-0',
            q: 'অবস্থান ভেক্টর $\\vec{r} = x\\hat{i} + y\\hat{j} + z\\hat{k}$-এর কার্ল ($\\vec{\\nabla}\\times\\vec{r}$) কত?',
            ans: '$\\vec{0}$',
            d: ['$3$', '$\\hat{i}+\\hat{j}+\\hat{k}$', '$1$'],
            formula: '$\\vec{\\nabla}\\times\\vec{r} = \\vec{0}$',
            why: '$x, y, z$ উপাংশগুলো একে অপরের ওপর নির্ভর না করায় প্রতিটি ক্রস-অন্তরজ শূন্য হয়; তাই $\\vec{r}$ অঘূর্ণনশীল।',
            step: '$\\vec{\\nabla}\\times\\vec{r} = \\vec{0}$',
          },
          {
            sig: 'solenoidal-a-3',
            q: '$a$-এর মান কত হলে $\\vec{V} = ax\\hat{i} + 2y\\hat{j} - 5z\\hat{k}$ ভেক্টর ক্ষেত্রটি সলিনয়ডাল হবে?',
            ans: '$3$',
            d: ['$-3$', '$7$', '$5$'],
            formula: '$\\vec{\\nabla}\\cdot\\vec{V} = \\dfrac{\\partial V_x}{\\partial x}+\\dfrac{\\partial V_y}{\\partial y}+\\dfrac{\\partial V_z}{\\partial z} = 0$',
            why: 'আংশিক অন্তরীকরণ করে $a + 2 - 5 = 0$ বসালে $a = 3$ পাওয়া যায়।',
            step: '$a + 2 - 5 = 0 \\implies a = 3$',
          },
          {
            sig: 'grad-calc',
            q: '$\\phi = 2x^2 + 3y - z$ স্কেলার ক্ষেত্রের $(1, 1, 1)$ বিন্দুতে গ্রেডিয়েন্ট ($\\vec{\\nabla}\\phi$) কত?',
            ans: '$4\\hat{i} + 3\\hat{j} - \\hat{k}$',
            d: ['$2\\hat{i} + 3\\hat{j} - \\hat{k}$', '$4\\hat{i} + 3\\hat{j} + \\hat{k}$', '$6$'],
            formula: '$\\vec{\\nabla}\\phi = \\dfrac{\\partial\\phi}{\\partial x}\\hat{i}+\\dfrac{\\partial\\phi}{\\partial y}\\hat{j}+\\dfrac{\\partial\\phi}{\\partial z}\\hat{k}$',
            why: '$\\frac{\\partial\\phi}{\\partial x}=4x$, $\\frac{\\partial\\phi}{\\partial y}=3$, $\\frac{\\partial\\phi}{\\partial z}=-1$; বিন্দু $x=1$ বসালে $4\\hat{i}+3\\hat{j}-\\hat{k}$।',
            step: '$\\vec{\\nabla}\\phi = 4x\\hat{i}+3\\hat{j}-\\hat{k} \\xrightarrow{x=1} 4\\hat{i}+3\\hat{j}-\\hat{k}$',
          },
          {
            sig: 'div-calc-7',
            q: '$\\vec{V} = x^2\\hat{i} + 2y\\hat{j} + 3z\\hat{k}$ ভেক্টর ক্ষেত্রের $(1, 2, 3)$ বিন্দুতে ডাইভারজেন্স কত?',
            ans: '$7$',
            d: ['$6$', '$11$', '$5$'],
            formula: '$\\vec{\\nabla}\\cdot\\vec{V} = 2x + 2 + 3$',
            why: 'আংশিক অন্তরীকরণে $2x + 2 + 3$ পাওয়া যায়; $x = 1$ বসালে $2(1) + 5 = 7$।',
            step: '$\\vec{\\nabla}\\cdot\\vec{V} = 2(1) + 2 + 3 = 7$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `39-f2-${c.sig}`,
          prompt: c.q,
          correct: c.ans,
          distractors: c.d,
          explanation: {
            formulaUsed: c.formula,
            whyThisValue: c.why,
            steps: [`ধাপ ১: ${c.step}।`],
          },
        };
      },
    },
  ],
};
