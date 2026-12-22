import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ১: চৌম্বক ক্রিয়া ও চৌম্বকত্ব (#1–#5) — জবি 'ক' ও কৃষি গুচ্ছের সমন্বিত MCQ জেনারেটর
export const GEN_CH1_MAGNETISM: Record<number, SubFormulaGenerator[]> = {
  // #1: গতিশীল ও স্থির আধানের উপর চৌম্বক বল ও বৃত্তাকার পথ
  1: [
    {
      formulaLabel: 'সূত্র ১: চৌম্বক বলের ভেক্টর রূপ, শূন্য-বল শর্ত ও বৃত্তাকার পথ ($r, T$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'vec-jnu17',
            q: 'চৌম্বকক্ষেত্রে $\\vec{v}$ বেগে গতিশীল $q$ আধানের ওপর প্রযুক্ত **চৌম্বক বলের** সঠিক সমীকরণ কোনটি? [JnU A 17-18]',
            ans: '$\\vec{F} = q(\\vec{v} \\times \\vec{B})$',
            d: ['$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$', '$\\vec{F} = q(\\vec{B} \\times \\vec{v})$', '$\\vec{F} = q(\\vec{v} \\cdot \\vec{B})$'],
            formula: '$\\vec{F}_m = q(\\vec{v} \\times \\vec{B})$',
            why: 'প্রশ্নে শুধু চৌম্বক বল চাওয়া হয়েছে, তড়িৎক্ষেত্র $\\vec{E}$ নয়; তাই ক্রস গুণনের সঠিক ক্রম হলো $\\vec{v}\\times\\vec{B}$ (উল্টো $\\vec{B}\\times\\vec{v}$ নয়)।',
            step: 'শুধু চৌম্বক বল চাইলে $\\vec{F}_m = q(\\vec{v} \\times \\vec{B})$ ($q(\\vec{E}+\\vec{v}\\times\\vec{B})$ হলো মোট লরেন্টজ বল)',
          },
          {
            sig: 'parallel-jnu25-agri23',
            q: 'একটি আধান $q$ চৌম্বকক্ষেত্র $\\vec{B}$-এর **সমান্তরালে** $v$ বেগে গতিশীল হলে এর ওপর চৌম্বক বল কত? [JnU A 25-26, AGRI GST 23-24]',
            ans: '$0$',
            d: ['$qvB$', '$\\dfrac{qv}{B}$', '$qB$'],
            formula: '$F_m = qvB\\sin\\theta$',
            why: 'আধান ক্ষেত্রের সমান্তরালে চললে মধ্যবর্তী কোণ $\\theta = 0^\\circ$ এবং $\\sin 0^\\circ = 0$, তাই প্রযুক্ত চৌম্বক বল শূন্য হয়।',
            step: 'সমান্তরাল মানে $\\theta = 0^\\circ \\implies F = qvB\\sin 0^\\circ = 0$',
          },
          {
            sig: 'static-jnu15',
            q: 'সুষম চৌম্বকক্ষেত্র $\\vec{B}$-এ একটি **স্থির** আধান $q$ রাখলে এর ওপর ক্রিয়াশীল চৌম্বক বল কত? [JnU A 15-16]',
            ans: '$0$',
            d: ['$qB$', '$qE$', '$\\infty$'],
            formula: '$F_m = qvB\\sin\\theta$',
            why: 'স্থির আধানের বেগ $v = 0$; চৌম্বকক্ষেত্র কেবল গতিশীল আধানের ওপরই বল প্রয়োগ করে বলে বল শূন্য।',
            step: 'স্থির আধানের বেগ $v = 0 \\implies F_m = q(0)B\\sin\\theta = 0$',
          },
          {
            sig: 'antiparallel',
            q: 'একটি ইলেকট্রন চৌম্বকক্ষেত্রের ঠিক বিপরীত দিকে ($180^\\circ$ কোণে) $10^6\\,\\text{m s}^{-1}$ বেগে প্রবেশ করলে চৌম্বক বল কত হবে?',
            ans: '$0\\,\\text{N}$',
            d: ['$1.6\\times 10^{-13}\\,\\text{N}$', 'সর্বোচ্চ হবে', '$-qvB$'],
            formula: '$F_m = qvB\\sin\\theta$',
            why: 'বিপরীত দিকে চলায় মধ্যবর্তী কোণ $\\theta = 180^\\circ$ এবং $\\sin 180^\\circ = 0$, তাই কোনো চৌম্বক বল ক্রিয়া করে না।',
            step: '$\\theta = 180^\\circ \\implies \\sin 180^\\circ = 0 \\implies F_m = 0\\,\\text{N}$',
          },
          {
            sig: 'lorentz-total',
            q: 'একই স্থানে তড়িৎক্ষেত্র $\\vec{E}$ ও চৌম্বকক্ষেত্র $\\vec{B}$ উভয়ই থাকলে গতিশীল $q$ আধানের ওপর **মোট লরেন্টজ বল** কত?',
            ans: '$\\vec{F} = q(\\vec{E} + \\vec{v} \\times \\vec{B})$',
            d: ['$\\vec{F} = q(\\vec{v} \\times \\vec{B})$', '$\\vec{F} = q(\\vec{E} + \\vec{v} \\cdot \\vec{B})$', '$\\vec{F} = q\\vec{E}$'],
            formula: '$\\vec{F} = \\vec{F}_e + \\vec{F}_m = q(\\vec{E} + \\vec{v} \\times \\vec{B})$',
            why: 'তড়িৎক্ষেত্র ও চৌম্বকক্ষেত্র একসাথে থাকলে মোট লরেন্টজ বল হলো তড়িৎ বল ($q\\vec{E}$) এবং চৌম্বক বলের ($q\\vec{v}\\times\\vec{B}$) ভেক্টর যোগফল।',
            step: 'মোট লরেন্টজ বল = তড়িৎ বল ($q\\vec{E}$) + চৌম্বক বল ($q\\vec{v}\\times\\vec{B}$)',
          },
          {
            sig: 'circle-radius',
            q: 'সুষম চৌম্বকক্ষেত্র $\\vec{B}$-এর সাথে লম্বভাবে $v$ বেগে প্রবেশকৃত $m$ ভর ও $q$ আধানের বৃত্তাকার পথের ব্যাসার্ধ ($r$) কত? [AGRI GST]',
            ans: '$r = \\dfrac{mv}{qB}$',
            d: ['$\\dfrac{qB}{mv}$', '$\\dfrac{mv^2}{qB}$', '$\\dfrac{2\\pi m}{qB}$'],
            formula: '$\\dfrac{mv^2}{r} = qvB \\implies r = \\dfrac{mv}{qB}$',
            why: 'লম্বভাবে প্রবেশ করলে চৌম্বক বল $qvB$ প্রয়োজনীয় কেন্দ্রমুখী বল $\\frac{mv^2}{r}$ জোগায়; উভয় পক্ষ থেকে $v$ কেটে $r = \\frac{mv}{qB}$ পাওয়া যায়।',
            step: '$\\dfrac{mv^2}{r} = qvB \\implies r = \\dfrac{mv}{qB}$',
          },
          {
            sig: 'circle-period-indep',
            q: 'সুষম চৌম্বকক্ষেত্রে লম্বভাবে ঘূর্ণায়মান চার্জের বৃত্তাকার আবর্তনের পর্যায়কাল ($T = \\frac{2\\pi m}{qB}$) কোনটির ওপর নির্ভর করে **না**?',
            ans: 'চার্জের বেগ ($v$) ও পথের ব্যাসার্ধ ($r$)',
            d: ['চার্জের ভর ($m$)', 'চৌম্বকক্ষেত্র ($B$)', 'চার্জের মান ($q$)'],
            formula: '$T = \\dfrac{2\\pi r}{v} = \\dfrac{2\\pi m}{qB}$',
            why: 'ব্যাসার্ধ $r = \\frac{mv}{qB}$ বসালে লব ও হর থেকে বেগ $v$ কেটে যায়; ফলে পর্যায়কাল $T$ কেবল $m, q$ ও $B$-এর ওপর নির্ভর করে, $v$ বা $r$-এর ওপর নয়।',
            step: '$T = \\dfrac{2\\pi m}{qB}$ সূত্রে $v$ ও $r$ নেই—অর্থাৎ পর্যায়কাল বেগ-নিরপেক্ষ',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `1-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: $F_m = qvB\\sin\\theta$ গাণিতিক প্রয়োগ ও কৃতকাজ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'num-90-a',
            q: '$2\\,\\text{C}$ আধান $5\\,\\text{m s}^{-1}$ বেগে $4\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে লম্বভাবে ($90^\\circ$) প্রবেশ করলে চৌম্বক বল কত?',
            ans: '$40\\,\\text{N}$',
            d: ['$20\\,\\text{N}$', '$0\\,\\text{N}$', '$10\\,\\text{N}$'],
            formula: '$F_m = qvB\\sin\\theta$',
            why: 'লম্বভাবে প্রবেশ করায় $\\theta = 90^\\circ$ ও $\\sin 90^\\circ = 1$, তাই সর্বোচ্চ বল $F_m = qvB = 2\\times 5\\times 4 = 40\\,\\text{N}$।',
            step: '$F = qvB\\sin 90^\\circ = 2 \\times 5 \\times 4 \\times 1 = 40\\,\\text{N}$',
          },
          {
            sig: 'num-30-a',
            q: '$4\\,\\text{C}$ আধান $10\\,\\text{m s}^{-1}$ বেগে $2\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে $30^\\circ$ কোণে চললে এর ওপর চৌম্বক বল কত?',
            ans: '$40\\,\\text{N}$',
            d: ['$80\\,\\text{N}$', '$20\\,\\text{N}$', '$40\\sqrt{3}\\,\\text{N}$'],
            formula: '$F_m = qvB\\sin\\theta$',
            why: '$\\sin 30^\\circ = \\frac{1}{2}$ হওয়ায় $30^\\circ$ কোণে বল সর্বোচ্চ মান $qvB = 80\\,\\text{N}$-এর ঠিক অর্ধেক অর্থাৎ $40\\,\\text{N}$ হয়।',
            step: '$F = qvB\\sin 30^\\circ = 4 \\times 10 \\times 2 \\times \\frac{1}{2} = 40\\,\\text{N}$',
          },
          {
            sig: 'num-30-b',
            q: '$3\\,\\text{C}$ আধান $8\\,\\text{m s}^{-1}$ বেগে $5\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে $30^\\circ$ কোণে প্রবেশ করলে চৌম্বক বল কত?',
            ans: '$60\\,\\text{N}$',
            d: ['$120\\,\\text{N}$', '$30\\,\\text{N}$', '$60\\sqrt{3}\\,\\text{N}$'],
            formula: '$F_m = qvB\\sin\\theta$',
            why: '$\\sin 30^\\circ = \\frac{1}{2}$ বসালে গুণফল $3\\times 8\\times 5 = 120$-এর অর্ধেক অর্থাৎ $60\\,\\text{N}$ পাওয়া যায়।',
            step: '$F = 3 \\times 8 \\times 5 \\times \\frac{1}{2} = 60\\,\\text{N}$',
          },
          {
            sig: 'max-angle',
            q: 'চৌম্বকক্ষেত্রের সাথে কত কোণে গতিশীল হলে আধানের ওপর প্রযুক্ত চৌম্বক বল **সর্বোচ্চ** হয়?',
            ans: '$90^\\circ$',
            d: ['$0^\\circ$', '$45^\\circ$', '$180^\\circ$'],
            formula: '$F_m = qvB\\sin\\theta$',
            why: '$\\sin\\theta$-এর সর্বোচ্চ মান $+1$, যা $\\theta = 90^\\circ$ কোণে অর্জিত হয়; তাই লম্ব গতিতে চৌম্বক বল সর্বোচ্চ।',
            step: '$\\sin\\theta$-এর সর্বোচ্চ মান $1$ হয় যখন $\\theta = 90^\\circ$',
          },
          {
            sig: 'work-done',
            q: 'সুষম চৌম্বকক্ষেত্রে লম্বভাবে গতিশীল আধানের ওপর চৌম্বক বল দ্বারা কৃতকাজ কত?',
            ans: '$0$ (শূন্য)',
            d: ['$qvB$', '$\\frac{1}{2}mv^2$', '$qVB$'],
            formula: '$W = \\vec{F}_m \\cdot \\vec{s} = F_m s\\cos\\theta$',
            why: 'চৌম্বক বল $\\vec{F}_m = q(\\vec{v}\\times\\vec{B})$ সর্বদা বেগ তথা সরণের সাথে $90^\\circ$ কোণে ক্রিয়া করে এবং $\\cos 90^\\circ = 0$, তাই কৃতকাজ সর্বদা শূন্য।',
            step: 'চৌম্বক বল $\\vec{F}_m$ সর্বদা বেগ $\\vec{v}$-এর লম্ব ($90^\\circ$), তাই কাজ $W = F_m s\\cos 90^\\circ = 0$',
          },
          {
            sig: 'num-half',
            q: 'কোনো চার্জের ওপর সর্বোচ্চ চৌম্বক বল $60\\,\\text{N}$ হলে ক্ষেত্রের সাথে $30^\\circ$ কোণে গতিশীল অবস্থায় বল কত হবে?',
            ans: '$30\\,\\text{N}$',
            d: ['$60\\,\\text{N}$', '$30\\sqrt{3}\\,\\text{N}$', '$15\\,\\text{N}$'],
            formula: '$F = F_{\\max}\\sin\\theta$',
            why: 'যেহেতু $F_{\\max} = qvB$ এবং $\\sin 30^\\circ = \\frac{1}{2}$, তাই $30^\\circ$ কোণে প্রযুক্ত বল $60\\times\\frac{1}{2} = 30\\,\\text{N}$ হয়।',
            step: '$F = F_{\\max}\\sin 30^\\circ = 60 \\times \\frac{1}{2} = 30\\,\\text{N}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `1-f2-${c.sig}`,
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

  // #2: হিস্টেরেসিস লুপ ও চৌম্বক প্রবণতা (১০টি MCQ)
  2: [
    {
      formulaLabel: 'সূত্র ১: হিস্টেরেসিস লুপ, Retentivity ও Coercivity',
      generate: (rng) => {
        const cases = [
          {
            sig: 'hyst-def',
            q: 'চৌম্বক ক্ষেত্রের তীব্রতা ($H$)-এর তুলনায় চৌম্বক আবেশ ($B$) বা চুম্বকায়ন মাত্রার পিছিয়ে পড়ার ঘটনাকে কী বলে? [JnU A 24-25 S1]',
            ans: 'হিস্টেরেসিস (Hysteresis)',
            d: ['স্বকীয় আবেশ', 'চৌম্বক প্রবণতা', 'কুরি ধর্ম'],
            formula: 'হিস্টেরেসিস: $H$-এর পরিবর্তনের তুলনায় $B$-এর পিছিয়ে পড়া',
            why: 'চুম্বকন ক্ষেত্র $H$ পরিবর্তিত হলেও ফেরোচৌম্বক পদার্থের ডোমেইনগুলো তাৎক্ষণিক সাড়া না দিয়ে পিছিয়ে পড়ে—একে হিস্টেরেসিস বলে।',
            step: 'ফেরোচৌম্বক পদার্থে $H$-এর পরিবর্তনের তুলনায় $B$ পিছিয়ে পড়াই হিস্টেরেসিস',
          },
          {
            sig: 'hyst-area',
            q: 'হিস্টেরেসিস লুপের ($B$–$H$ চক্রের) **ক্ষেত্রফল** কী নির্দেশ করে?',
            ans: 'প্রতি চক্রে প্রতি একক আয়তনে তাপশক্তি অপচয়',
            d: ['মোট চৌম্বক ফ্লাক্স', 'চৌম্বক প্রবণতার মান', 'আবিষ্ট তড়িচ্চালক বল'],
            formula: 'লুপ ক্ষেত্রফল $= \\oint H\\,dB =$ একক আয়তনে অপচিত শক্তি',
            why: 'একটি পূর্ণ চুম্বকায়ন-বিচুম্বকায়ন চক্রে $B$–$H$ বদ্ধ লুপের ক্ষেত্রফল প্রতি একক আয়তনে তাপ হিসেবে অপচিত শক্তির সমান।',
            step: 'বদ্ধ $B$–$H$ লুপের ক্ষেত্রফল = প্রতি একক আয়তনে চুম্বকায়ন চক্রে অপচিত তাপশক্তি',
          },
          {
            sig: 'retentivity',
            q: 'চুম্বকায়ন ক্ষেত্র $H = 0$ করার পরেও ফেরোচৌম্বক পদার্থে যে অবশিষ্ট চুম্বকত্ব থেকে যায় তাকে কী বলে?',
            ans: 'ধারণক্ষমতা (Retentivity)',
            d: ['নিগ্রহ বল (Coercivity)', 'চৌম্বক প্রবণতা', 'আপেক্ষিক ভেদ্যতা'],
            formula: '$B_r = B\\big|_{H=0}$ (ধারণক্ষমতা / Retentivity)',
            why: 'বাহ্যিক ক্ষেত্র $H$ শূন্য করার পরও পদার্থের মধ্যে যেটুকু চুম্বক আবেশ $+B_r$ ধরে থাকে, তা-ই তার ধারণক্ষমতা বা Retentivity।',
            step: '$H = 0$ অবস্থায় অবশিষ্ট চুম্বকত্ব ($+B_r$) হলো ধারণক্ষমতা বা Retentivity',
          },
          {
            sig: 'coercivity',
            q: 'অবশিষ্ট চুম্বকত্ব সম্পূর্ণ শূন্য করতে বিপরীত দিকে যে চৌম্বক তীব্রতা ($-H_c$) প্রয়োগ করতে হয় তাকে কী বলে?',
            ans: 'নিগ্রহ বল (Coercivity)',
            d: ['ধারণক্ষমতা (Retentivity)', 'সম্পৃক্ত চুম্বকত্ব', 'লরেন্টজ বল'],
            formula: '$H_c = |H|\\big|_{B=0}$ (নিগ্রহ বল / Coercivity)',
            why: 'অবশিষ্ট চুম্বকত্ব সম্পূর্ণ মুছে ফেলে $B = 0$ করতে বিপরীত দিকে যে মানের ক্ষেত্র $-H_c$ দরকার হয় তাকে নিগ্রহ বল বা Coercivity বলে।',
            step: 'অবশিষ্ট চুম্বকত্ব শূন্য করতে প্রয়োজনীয় বিপরীত $H$-কে নিগ্রহ বল বা Coercivity বলে',
          },
          {
            sig: 'hyst-ferro-only',
            q: 'নিচের কোন শ্রেণির চৌম্বক পদার্থে হিস্টেরেসিস লুপ গঠিত হয়?',
            ans: 'শুধু ফেরোচৌম্বক পদার্থে',
            d: ['শুধু ডায়াচৌম্বক পদার্থে', 'শুধু প্যারাচৌম্বক পদার্থে', 'সকল পদার্থে'],
            formula: 'হিস্টেরেসিস $\\iff$ ফেরোচৌম্বক ডোমেইন কাঠামো',
            why: 'স্থায়ী চৌম্বক ডোমেইন থাকার কারণে কেবল ফেরোচৌম্বক পদার্থেই $H=0$ অবস্থায় অবশিষ্ট চুম্বকত্ব থাকে ও হিস্টেরেসিস লুপ তৈরি হয়।',
            step: 'ডোমেইন কাঠামো থাকার কারণে কেবল ফেরোচৌম্বক পদার্থই হিস্টেরেসিস প্রদর্শন করে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `2-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: চৌম্বক প্রবণতা ($\\chi$) ও নরম লোহা বনাম ইস্পাত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'soft-iron-jnu15',
            q: 'নিচের কোন ফেরোচৌম্বক পদার্থটির **চৌম্বক প্রবণতা ($\\chi$)** সবচেয়ে বেশি? [JnU A 15-16]',
            ans: 'নরম লোহা',
            d: ['শক্ত লোহা (ইস্পাত)', 'নিকেল', 'কোবাল্ট'],
            formula: '$\\chi = \\dfrac{I}{H}, \\quad \\mu_r = 1 + \\chi$',
            why: 'নরম লোহা খুব অল্প চুম্বকন ক্ষেত্রেই সহজে প্রবলভাবে চুম্বকিত হয় বলে ইস্পাত, নিকেল ও কোবাল্টের তুলনায় এর $\\chi$ সর্বাধিক।',
            step: 'নরম লোহার চৌম্বক প্রবণতা ($\\chi$) ও আপেক্ষিক ভেদ্যতা সর্বাধিক',
          },
          {
            sig: 'transformer-core',
            q: 'ট্রান্সফরমারের কোর ও তড়িৎচুম্বক তৈরিতে নরম লোহা ব্যবহার করা হয় কেন?',
            ans: 'চৌম্বক প্রবণতা বেশি ও হিস্টেরেসিস লুপ সরু (কম শক্তি অপচয়)',
            d: ['নিগ্রহ বল খুব বেশি বলে', 'স্থায়ী চুম্বকত্ব ধরে রাখে বলে', 'চৌম্বক প্রবণতা ঋণাত্মক বলে'],
            formula: 'লুপ ক্ষেত্রফল $\\propto$ তাপশক্তি অপচয়',
            why: 'AC প্রবাহে বারবার চুম্বকন-বিচুম্বকনের সময় নরম লোহার লুপ সরু হওয়ায় তাপশক্তি অপচয় কম হয় এবং উচ্চ $\\chi$-এর কারণে শক্তিশালী ফ্লাক্স তৈরি হয়।',
            step: 'নরম লোহার লুপ সরু হওয়ায় প্রতি চক্রে তাপশক্তি অপচয় ন্যূনতম হয়',
          },
          {
            sig: 'permanent-magnet',
            q: 'স্থায়ী চুম্বক (Permanent Magnet) তৈরির জন্য কোন উপাদানটি সবচেয়ে উপযুক্ত?',
            ans: 'ইস্পাত (বেশি নিগ্রহ বল $H_c$)',
            d: ['নরম লোহা (কম $H_c$)', 'তামা (ডায়াচৌম্বক)', 'অ্যালুমিনিয়াম (প্যারাচৌম্বক)'],
            formula: 'স্থায়ী চুম্বক: উচ্চ $B_r$ ও উচ্চ $H_c$',
            why: 'স্থায়ী চুম্বককে সহজে বিচুম্বকিত হতে দেওয়া যাবে না; ইস্পাতের নিগ্রহ বল ($H_c$) বেশি হওয়ায় এটি দীর্ঘদিন চুম্বকত্ব ধরে রাখে।',
            step: 'স্থায়ী চুম্বকের জন্য উচ্চ ধারণক্ষমতা ও উচ্চ নিগ্রহ বল ($H_c$) দরকার—যা ইস্পাতে আছে',
          },
          {
            sig: 'dia-chi',
            q: 'ডায়াচৌম্বক পদার্থের (যেমন বিসমাথ, তামা, পানি) চৌম্বক প্রবণতা ($\\chi$)-এর মান কেমন?',
            ans: 'ক্ষুদ্র ও ঋণাত্মক ($\\chi < 0$)',
            d: ['ক্ষুদ্র ও ধনাত্মক', 'অতি উচ্চ ও ধনাত্মক', 'শূন্য ($0$)'],
            formula: 'ডায়াচৌম্বক: $\\chi < 0, \\quad \\mu_r < 1$',
            why: 'ডায়াচৌম্বক পদার্থে প্রযুক্ত ক্ষেত্রের বিপরীত দিকে ক্ষীণ চুম্বকায়ন তৈরি হয় (বিকর্ষিত হয়), তাই এর $\\chi$ ক্ষুদ্র ও ঋণাত্মক।',
            step: 'ডায়াচৌম্বক পদার্থ চৌম্বকক্ষেত্র দ্বারা ক্ষীণভাবে বিকর্ষিত হয়, তাই $\\chi < 0$',
          },
          {
            sig: 'chi-unit',
            q: 'চৌম্বক প্রবণতা ($\\chi = I/H$)-এর SI একক কোনটি?',
            ans: 'এককহীন (কোনো একক নেই)',
            d: ['$\\text{T}$', '$\\text{A m}^{-1}$', '$\\text{Wb}$'],
            formula: '$\\chi = \\dfrac{I}{H}$',
            why: 'চুম্বকায়ন মাত্রা $I$ ও চৌম্বক তীব্রতা $H$ উভয়েরই SI একক $\\text{A m}^{-1}$; একই এককের অনুপাত হওয়ায় $\\chi$ এককহীন ও মাত্রাহীন।',
            step: '$I$ ও $H$ উভয়ের একক $\\text{A m}^{-1}$ হওয়ায় $\\chi$ এককহীন ও মাত্রাহীন',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `2-f2-${c.sig}`,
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

  // #3: ভূ-চৌম্বকত্বের উপাদান — অনুভূমিক (B cos δ) ও উলম্ব (B sin δ) উভয় ভ্যারিয়েশন (১০টি MCQ)
  3: [
    {
      formulaLabel: 'সূত্র ১: উলম্ব ($V = B\\sin\\delta$) ও অনুভূমিক ($H = B\\cos\\delta$) উপাংশ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'v-jnu17',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্র $B = 50\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 30^\\circ$ হলে **উলম্ব উপাংশ ($V$)** কত? [JnU A 17-18]',
            ans: '$25\\,\\mu\\text{T}$',
            d: ['$43.3\\,\\mu\\text{T}$', '$50\\,\\mu\\text{T}$', '$100\\,\\mu\\text{T}$'],
            formula: '$V = B\\sin\\delta$',
            why: 'প্রশ্নে উলম্ব উপাংশ চেয়েছে তাই $\\sin 30^\\circ = \\frac{1}{2}$ ব্যবহার করতে হবে; ফলে $V = 50 \\times 0.5 = 25\\,\\mu\\text{T}$ ($43.3\\,\\mu\\text{T}$ হলো অনুভূমিক উপাংশ)।',
            step: '$V = B\\sin 30^\\circ = 50 \\times \\frac{1}{2} = 25\\,\\mu\\text{T}$',
          },
          {
            sig: 'h-cos60',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্র $B = 60\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 60^\\circ$ হলে **অনুভূমিক উপাংশ ($H$)** কত?',
            ans: '$30\\,\\mu\\text{T}$',
            d: ['$51.96\\,\\mu\\text{T}$', '$60\\,\\mu\\text{T}$', '$120\\,\\mu\\text{T}$'],
            formula: '$H = B\\cos\\delta$',
            why: 'অনুভূমিক উপাংশের সাথে বিনতি কোণ $\\delta$ থাকে বলে $\\cos 60^\\circ = \\frac{1}{2}$ বসিয়ে $H = 60 \\times 0.5 = 30\\,\\mu\\text{T}$ পাওয়া যায়।',
            step: '$H = B\\cos 60^\\circ = 60 \\times \\frac{1}{2} = 30\\,\\mu\\text{T}$',
          },
          {
            sig: 'h-cos30',
            q: 'কোনো স্থানের মোট ভূ-চৌম্বকক্ষেত্র $B = 40\\,\\mu\\text{T}$ ও বিনতি কোণ $\\delta = 30^\\circ$ হলে **অনুভূমিক উপাংশ ($H$)** কত?',
            ans: '$20\\sqrt{3}\\,\\mu\\text{T}$',
            d: ['$20\\,\\mu\\text{T}$', '$40\\,\\mu\\text{T}$', '$10\\sqrt{3}\\,\\mu\\text{T}$'],
            formula: '$H = B\\cos\\delta$',
            why: 'অনুভূমিক উপাংশে $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2}$ বসালে $H = 40 \\times \\frac{\\sqrt{3}}{2} = 20\\sqrt{3}\\,\\mu\\text{T}$ হয়।',
            step: '$H = B\\cos 30^\\circ = 40 \\times \\frac{\\sqrt{3}}{2} = 20\\sqrt{3}\\,\\mu\\text{T}$',
          },
          {
            sig: 'v-sin60',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্র $B = 80\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 60^\\circ$ হলে **উলম্ব উপাংশ ($V$)** কত?',
            ans: '$40\\sqrt{3}\\,\\mu\\text{T}$',
            d: ['$40\\,\\mu\\text{T}$', '$20\\sqrt{3}\\,\\mu\\text{T}$', '$80\\,\\mu\\text{T}$'],
            formula: '$V = B\\sin\\delta$',
            why: 'উলম্ব উপাংশে $\\sin 60^\\circ = \\frac{\\sqrt{3}}{2}$ বসালে $V = 80 \\times \\frac{\\sqrt{3}}{2} = 40\\sqrt{3}\\,\\mu\\text{T}$ হয়।',
            step: '$V = B\\sin 60^\\circ = 80 \\times \\frac{\\sqrt{3}}{2} = 40\\sqrt{3}\\,\\mu\\text{T}$',
          },
          {
            sig: 'find-B-from-H',
            q: 'কোনো স্থানে ভূ-চৌম্বকক্ষেত্রের অনুভূমিক উপাংশ $H = 20\\,\\mu\\text{T}$ এবং বিনতি কোণ $\\delta = 60^\\circ$ হলে মোট ক্ষেত্র $B$ কত?',
            ans: '$40\\,\\mu\\text{T}$',
            d: ['$10\\,\\mu\\text{T}$', '$20\\sqrt{3}\\,\\mu\\text{T}$', '$80\\,\\mu\\text{T}$'],
            formula: '$B = \\dfrac{H}{\\cos\\delta}$',
            why: '$H = B\\cos 60^\\circ = \\frac{B}{2}$ হওয়ায় মোট ক্ষেত্র $B$ হলো অনুভূমিক উপাংশ $H$-এর দ্বিগুণ ($2\\times 20 = 40\\,\\mu\\text{T}$)।',
            step: '$H = B\\cos 60^\\circ \\implies 20 = B\\times\\frac{1}{2} \\implies B = 40\\,\\mu\\text{T}$',
          },
          {
            sig: 'agri25-dip-26-30',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্রের অনুভূমিক উপাংশ $H = 26\\,\\mu\\text{T}$ এবং মোট ক্ষেত্র $B = 30\\,\\mu\\text{T}$ হলে ওই স্থানের বিনতি কোণ ($\\delta$) প্রায় কত? [AGRI GST 25-26]',
            ans: '$30^\\circ$',
            d: ['$60^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            formula: '$\\cos\\delta = \\dfrac{H}{B}$',
            why: '$\\frac{26}{30} = \\frac{13}{15} \\approx 0.8667$, যা $\\cos 30^\\circ = \\frac{\\sqrt{3}}{2} \\approx 0.866$-এর সমান; তাই বিনতি কোণ $30^\\circ$।',
            step: '$\\cos\\delta = \\dfrac{26}{30} \\approx 0.866 = \\dfrac{\\sqrt{3}}{2} \\implies \\delta = 30^\\circ$',
          },
          {
            sig: 'agri24-h-4e5-60',
            q: 'কোনো স্থানের ভূ-চৌম্বকক্ষেত্র $B = 4\\times 10^{-5}\\,\\text{T}$ এবং বিনতি কোণ $60^\\circ$ হলে অনুভূমিক উপাংশ ($H$) কত? [AGRI GST 24-25]',
            ans: '$2\\times 10^{-5}\\,\\text{T}$',
            d: ['$3.46\\times 10^{-5}\\,\\text{T}$', '$8\\times 10^{-5}\\,\\text{T}$', '$4\\times 10^{-5}\\,\\text{T}$'],
            formula: '$H = B\\cos\\delta$',
            why: 'অনুভূমিক উপাংশ বের করতে $\\cos 60^\\circ = \\frac{1}{2}$ দিয়ে গুণ করতে হয়; ফলে $4\\times 10^{-5}\\,\\text{T}$ অর্ধেক হয়ে $2\\times 10^{-5}\\,\\text{T}$ হয়।',
            step: '$H = B\\cos 60^\\circ = 4\\times 10^{-5}\\times\\dfrac{1}{2} = 2\\times 10^{-5}\\,\\text{T}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `3-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: $\\tan\\delta = V/H$, $B = \\sqrt{H^2+V^2}$ ও মেরু-বিষুব শর্ত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'v-eq-h',
            q: 'কোনো স্থানে ভূ-চৌম্বকক্ষেত্রের অনুভূমিক ($H$) ও উলম্ব ($V$) উপাংশ পরস্পর সমান হলে বিনতি কোণ $\\delta$ কত?',
            ans: '$45^\\circ$',
            d: ['$30^\\circ$', '$60^\\circ$', '$90^\\circ$'],
            formula: '$\\tan\\delta = \\dfrac{V}{H}$',
            why: '$V = H$ হলে অনুপাত $\\frac{V}{H} = 1$, এবং $\\tan 45^\\circ = 1$ হওয়ায় বিনতি কোণ $45^\\circ$।',
            step: '$\\tan\\delta = \\dfrac{V}{H} = 1 \\implies \\delta = 45^\\circ$',
          },
          {
            sig: 'pole-dip',
            q: 'পৃথিবীর চৌম্বক মেরুতে বিনতি কোণ ($\\delta$)-এর মান কত?',
            ans: '$90^\\circ$',
            d: ['$0^\\circ$', '$45^\\circ$', '$180^\\circ$'],
            formula: 'চৌম্বক মেরু: $H = 0, \\; V = B, \\; \\delta = 90^\\circ$',
            why: 'চৌম্বক মেরুতে ভূ-চৌম্বক ক্ষেত্ররেখা অনুভূমিকের সাথে খাড়া (লম্ব) হয়ে প্রবেশ করে, তাই বিনতি কোণ $90^\\circ$।',
            step: 'চৌম্বক মেরুতে ক্ষেত্ররেখা খাড়া (উলম্ব), তাই $H = 0$ এবং $\\delta = 90^\\circ$',
          },
          {
            sig: 'equator-dip',
            q: 'চৌম্বক বিষুবরেখায় বিনতি কোণ ($\\delta$) এবং উলম্ব উপাংশ ($V$)-এর মান কত?',
            ans: '$\\delta = 0^\\circ, \\; V = 0$',
            d: ['$\\delta = 90^\\circ, \\; H = 0$', '$\\delta = 45^\\circ, \\; V = H$', '$\\delta = 0^\\circ, \\; H = 0$'],
            formula: 'চৌম্বক বিষুবরেখা: $\\delta = 0^\\circ, \\; V = B\\sin 0^\\circ = 0$',
            why: 'বিষুবরেখায় ভূ-চৌম্বক ক্ষেত্ররেখা সম্পূর্ণ অনুভূমিক থাকায় বিনতি কোণ $\\delta = 0^\\circ$ এবং উলম্ব উপাংশ $V = 0$ হয়।',
            step: 'বিষুবরেখায় ক্ষেত্ররেখা সম্পূর্ণ অনুভূমিক, তাই $\\delta = 0^\\circ$ এবং $V = B\\sin 0^\\circ = 0$',
          },
          {
            sig: 'pythag-345',
            q: 'কোনো স্থানে $H = 30\\,\\mu\\text{T}$ এবং $V = 40\\,\\mu\\text{T}$ হলে ওই স্থানের মোট ভূ-চৌম্বকক্ষেত্র $B$ কত?',
            ans: '$50\\,\\mu\\text{T}$',
            d: ['$70\\,\\mu\\text{T}$', '$10\\,\\mu\\text{T}$', '$35\\,\\mu\\text{T}$'],
            formula: '$B = \\sqrt{H^2 + V^2}$',
            why: '$H$ ও $V$ পরস্পর লম্ব উপাংশ বলে পিথাগোরাসের ৩-৪-৫ ত্রয়ী অনুযায়ী লব্ধি ক্ষেত্র $\\sqrt{30^2 + 40^2} = 50\\,\\mu\\text{T}$।',
            step: '$B = \\sqrt{H^2 + V^2} = \\sqrt{30^2 + 40^2} = \\sqrt{2500} = 50\\,\\mu\\text{T}$',
          },
          {
            sig: 'v-sqrt3-h',
            q: 'কোনো স্থানে $V = \\sqrt{3}\\,H$ হলে ওই স্থানের বিনতি কোণ $\\delta$ কত?',
            ans: '$60^\\circ$',
            d: ['$30^\\circ$', '$45^\\circ$', '$90^\\circ$'],
            formula: '$\\tan\\delta = \\dfrac{V}{H}$',
            why: '$V = \\sqrt{3}H$ বসালে $\\tan\\delta = \\sqrt{3}$ হয়, এবং $\\tan 60^\\circ = \\sqrt{3}$ বলে বিনতি কোণ $60^\\circ$।',
            step: '$\\tan\\delta = \\dfrac{V}{H} = \\sqrt{3} \\implies \\delta = 60^\\circ$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `3-f2-${c.sig}`,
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

  // #4: স্বকীয় আবেশ গুণাঙ্ক ও চৌম্বক রাশির একক রূপান্তর (১০টি MCQ)
  4: [
    {
      formulaLabel: 'সূত্র ১: হেনরি ($1\\,\\text{H}$) রূপান্তর',
      generate: (rng) => {
        const cases = [
          {
            sig: 'henry-jnu16',
            q: 'স্বকীয় আবেশ গুণাঙ্কের একক $1\\,\\text{Henry (H)}$ নিচের কোনটির সমান? [JnU A 16-17]',
            ans: '$1\\,\\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1}$',
            d: ['$1\\,\\text{V}\\cdot\\text{A}^{-1}\\cdot\\text{s}^{-1}$', '$1\\,\\text{V}\\cdot\\text{A}\\cdot\\text{s}^{-1}$', '$1\\,\\text{V}^{-1}\\cdot\\text{s}\\cdot\\text{A}$'],
            formula: '$\\varepsilon = L\\dfrac{dI}{dt} \\implies L = \\dfrac{\\varepsilon\\,dt}{dI}$',
            why: 'লবে ভোল্ট ও সময়ের একক ($\\text{V}\\cdot\\text{s}$) এবং হরে প্রবাহের একক ($\\text{A}$) থাকায় $\\text{s}$-এর ঘাত $+1$ ও $\\text{A}$-এর ঘাত $-1$ হয়।',
            step: '$\\varepsilon = L\\frac{dI}{dt} \\implies L = \\frac{\\varepsilon\\,dt}{dI} \\implies 1\\,\\text{H} = 1\\,\\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1}$',
          },
          {
            sig: 'henry-ohm',
            q: 'নিচের কোনটি $1\\,\\text{Henry (H)}$-এর সমতুল্য একক?',
            ans: '$1\\,\\Omega\\cdot\\text{s}$',
            d: ['$1\\,\\Omega\\cdot\\text{s}^{-1}$', '$1\\,\\Omega^{-1}\\cdot\\text{s}$', '$1\\,\\text{W}\\cdot\\text{s}$'],
            formula: '$1\\,\\text{H} = 1\\,\\text{V}\\cdot\\text{A}^{-1}\\cdot\\text{s} = 1\\,\\Omega\\cdot\\text{s}$',
            why: 'ওহমের সূত্রানুসারে $\\text{V}/\\text{A} = \\Omega$, তাই $1\\,\\text{V}\\cdot\\text{s}\\cdot\\text{A}^{-1}$ সরাসরি $1\\,\\Omega\\cdot\\text{s}$-এর সমান।',
            step: '$1\\,\\text{H} = (\\text{V}/\\text{A})\\cdot\\text{s} = 1\\,\\Omega\\cdot\\text{s}$',
          },
          {
            sig: 'henry-wb',
            q: '$\\Phi = LI$ সূত্রানুসারে $1\\,\\text{Henry (H)}$ নিচের কোনটির সমান?',
            ans: '$1\\,\\text{Wb}\\cdot\\text{A}^{-1}$',
            d: ['$1\\,\\text{Wb}\\cdot\\text{A}$', '$1\\,\\text{Wb}\\cdot\\text{m}^{-2}$', '$1\\,\\text{Wb}\\cdot\\text{s}^{-1}$'],
            formula: '$\\Phi = LI \\implies L = \\dfrac{\\Phi}{I}$',
            why: 'ফ্লাক্স $\\Phi$-এর একক ওয়েবার ($\\text{Wb}$) ও প্রবাহ $I$-এর একক অ্যাম্পিয়ার ($\\text{A}$), তাই $L = \\Phi/I$-এর একক $\\text{Wb}\\cdot\\text{A}^{-1}$।',
            step: '$L = \\Phi/I \\implies 1\\,\\text{H} = 1\\,\\text{Wb}\\cdot\\text{A}^{-1}$',
          },
          {
            sig: 'ind-emf-calc',
            q: '$2\\,\\text{H}$ স্বকীয় আবেশ গুণাঙ্কের কুণ্ডলীতে প্রবাহের পরিবর্তনের হার $5\\,\\text{A s}^{-1}$ হলে আবিষ্ট তড়িচ্চালক বল কত?',
            ans: '$10\\,\\text{V}$',
            d: ['$2.5\\,\\text{V}$', '$0.4\\,\\text{V}$', '$20\\,\\text{V}$'],
            formula: '$\\varepsilon = L\\dfrac{dI}{dt}$',
            why: 'স্বকীয় আবেশ গুণাঙ্ক $L = 2\\,\\text{H}$-কে প্রবাহ পরিবর্তনের হার $\\frac{dI}{dt} = 5\\,\\text{A s}^{-1}$ দিয়ে গুণ করলেই আবিষ্ট ভোল্টেজ $10\\,\\text{V}$ পাওয়া যায়।',
            step: '$\\varepsilon = L\\dfrac{dI}{dt} = 2 \\times 5 = 10\\,\\text{V}$',
          },
          {
            sig: 'ind-energy',
            q: '$4\\,\\text{H}$ আবেশকের মধ্য দিয়ে $2\\,\\text{A}$ প্রবাহ চললে সঞ্চিত চৌম্বক শক্তি ($U = \\frac{1}{2}LI^2$) কত?',
            ans: '$8\\,\\text{J}$',
            d: ['$16\\,\\text{J}$', '$4\\,\\text{J}$', '$2\\,\\text{J}$'],
            formula: '$U = \\dfrac{1}{2}LI^2$',
            why: 'আবেশকে সঞ্চিত চৌম্বক শক্তি প্রবাহের বর্গের সমানুপাতিক ও সামনে $\\frac{1}{2}$ সহগ থাকে; তাই $\\frac{1}{2}\\times 4\\times 2^2 = 8\\,\\text{J}$।',
            step: '$U = \\dfrac{1}{2}LI^2 = \\dfrac{1}{2} \\times 4 \\times 2^2 = 8\\,\\text{J}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `4-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: টেসলা ($\\text{T}$), ওয়েবার ($\\text{Wb}$) ও গাউস ($\\text{G}$) একক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'tesla-unit',
            q: 'চৌম্বক ক্ষেত্রের একক $1\\,\\text{Tesla (T)}$ নিচের কোনটির সমান?',
            ans: '$1\\,\\text{N A}^{-1}\\text{m}^{-1}$',
            d: ['$1\\,\\text{N A m}^{-1}$', '$1\\,\\text{N A}^{-1}\\text{m}$', '$1\\,\\text{Wb m}^2$'],
            formula: '$F = IlB \\implies B = \\dfrac{F}{Il}$',
            why: 'লবে বল ($\\text{N}$) এবং হরে প্রবাহ ($\\text{A}$) ও দৈর্ঘ্য ($\\text{m}$) থাকায় $1\\,\\text{T} = 1\\,\\text{N A}^{-1}\\text{m}^{-1}$ হয়।',
            step: '$F = IlB \\implies B = \\frac{F}{Il} \\implies 1\\,\\text{T} = 1\\,\\text{N A}^{-1}\\text{m}^{-1}$',
          },
          {
            sig: 'tesla-gauss',
            q: '$1\\,\\text{Tesla (T)}$ সমান কত গাউস ($\\text{Gauss}$)?',
            ans: '$10^4\\,\\text{G}$',
            d: ['$10^{-4}\\,\\text{G}$', '$10^3\\,\\text{G}$', '$10^6\\,\\text{G}$'],
            formula: '$1\\,\\text{T} = 10^4\\,\\text{Gauss (G)}$',
            why: 'টেসলা হলো SI এবং গাউস হলো CGS একক; বড় একক টেসলা থেকে ছোট একক গাউসে যেতে $10^4$ দিয়ে গুণ করতে হয়।',
            step: '$1\\,\\text{T} = 10^4\\,\\text{Gauss}$ (এবং $1\\,\\text{G} = 10^{-4}\\,\\text{T}$)',
          },
          {
            sig: 'weber-unit',
            q: 'চৌম্বক ফ্লাক্সের একক $1\\,\\text{Weber (Wb)}$ নিচের কোনটির সমতুল্য?',
            ans: '$1\\,\\text{T}\\cdot\\text{m}^2$ (বা $1\\,\\text{V}\\cdot\\text{s}$)',
            d: ['$1\\,\\text{T}\\cdot\\text{m}^{-2}$', '$1\\,\\text{V}\\cdot\\text{s}^{-1}$', '$1\\,\\text{A}\\cdot\\text{m}$'],
            formula: '$\\Phi = BA = \\varepsilon\\,dt$',
            why: 'ফ্লাক্স হলো চৌম্বকক্ষেত্র ($\\text{T}$) ও ক্ষেত্রফলের ($\\text{m}^2$) গুণফল, এবং ফ্যারাডের সূত্র থেকে এটি $\\text{V}\\cdot\\text{s}$-এরও সমান।',
            step: '$\\Phi = BA \\implies 1\\,\\text{Wb} = 1\\,\\text{T}\\cdot\\text{m}^2 = 1\\,\\text{V}\\cdot\\text{s}$',
          },
          {
            sig: 'flux-calc',
            q: '$0.5\\,\\text{m}^2$ ক্ষেত্রফলের একটি তলের অভিলম্ব বরাবর $4\\,\\text{T}$ চৌম্বকক্ষেত্র অতিক্রম করলে ফ্লাক্স কত?',
            ans: '$2\\,\\text{Wb}$',
            d: ['$8\\,\\text{Wb}$', '$0\\,\\text{Wb}$', '$1\\,\\text{Wb}$'],
            formula: '$\\Phi = BA\\cos\\theta$',
            why: 'ক্ষেত্ররেখা তলের অভিলম্ব বরাবর গেলে অভিলম্বের সাথে কোণ $\\theta = 0^\\circ$ এবং $\\cos 0^\\circ = 1$, তাই $\\Phi = 4\\times 0.5 = 2\\,\\text{Wb}$।',
            step: 'অভিলম্ব বরাবর $\\theta = 0^\\circ \\implies \\Phi = BA\\cos 0^\\circ = 4 \\times 0.5 = 2\\,\\text{Wb}$',
          },
          {
            sig: 'mu0-unit',
            q: 'শূন্য মাধ্যমের চৌম্বক প্রবেশ্যতা ($\\mu_0$)-এর মান ও একক কোনটি?',
            ans: '$4\\pi \\times 10^{-7}\\,\\text{T m A}^{-1}$',
            d: ['$4\\pi \\times 10^{7}\\,\\text{T m A}^{-1}$', '$8.85 \\times 10^{-12}\\,\\text{T m A}^{-1}$', '$4\\pi \\times 10^{-7}\\,\\text{N m}^2\\text{C}^{-2}$'],
            formula: '$\\mu_0 = 4\\pi \\times 10^{-7}\\,\\text{T m A}^{-1}$',
            why: '$B = \\frac{\\mu_0 I}{2\\pi r}$ থেকে $\\mu_0 = \\frac{2\\pi r B}{I}$-এর একক $\\text{T m A}^{-1}$ এবং নির্দিষ্ট SI মান $4\\pi\\times 10^{-7}$।',
            step: '$\\mu_0 = 4\\pi\\times 10^{-7}\\,\\text{T m A}^{-1}$ (বা $\\text{H m}^{-1}$)',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `4-f2-${c.sig}`,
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

  // #5: বায়োট-স্যাভার্ট সূত্র ও পরিবাহীর উপর চৌম্বক বল (১০টি MCQ)
  5: [
    {
      formulaLabel: 'সূত্র ১: সোজা তার বনাম বৃত্তাকার কুণ্ডলীর চৌম্বকক্ষেত্র',
      generate: (rng) => {
        const cases = [
          {
            sig: 'straight-formula',
            q: 'অসীম লম্বা সোজা তড়িৎবাহী তার ($I$) থেকে $r$ লম্ব দূরত্বে চৌম্বকক্ষেত্রের সূত্র কোনটি?',
            ans: '$B = \\dfrac{\\mu_0 I}{2\\pi r}$',
            d: ['$B = \\dfrac{\\mu_0 I}{2r}$', '$B = \\dfrac{\\mu_0 I}{4\\pi r^2}$', '$B = \\dfrac{\\mu_0 I}{\\pi r}$'],
            formula: '$B = \\dfrac{\\mu_0 I}{2\\pi r}$',
            why: 'অসীম সোজা তারের পাশে বায়োট-স্যাভার্ট সূত্র সমাকলন করলে হরে $2\\pi r$ আসে (বৃত্তাকার কুণ্ডলীর মতো শুধু $2r$ নয়)।',
            step: 'অসীম সোজা তারের পাশে হরে $2\\pi r$ থাকে: $B = \\dfrac{\\mu_0 I}{2\\pi r}$',
          },
          {
            sig: 'coil-formula',
            q: '$N$ পাকবিশিষ্ট $r$ ব্যাসার্ধের বৃত্তাকার কুণ্ডলীর কেন্দ্রে $I$ তড়িৎ প্রবাহের জন্য চৌম্বকক্ষেত্র কত?',
            ans: '$B = \\dfrac{\\mu_0 N I}{2r}$',
            d: ['$B = \\dfrac{\\mu_0 N I}{2\\pi r}$', '$B = \\dfrac{\\mu_0 N I}{4\\pi r}$', '$B = \\dfrac{\\mu_0 I}{2r^2}$'],
            formula: '$B = \\dfrac{\\mu_0 N I}{2r}$',
            why: 'বৃত্তের পরিধি $2\\pi r$ লবের সাথে কাটাকাটি হয়ে $\\pi$ বাদ যায়; তাই কেন্দ্রে হরে শুধু $2r$ এবং লবে পাকসংখ্যা $N$ গুণ থাকে।',
            step: 'বৃত্তাকার কুণ্ডলীর কেন্দ্রে হরে $\\pi$ থাকে না: $B = \\dfrac{\\mu_0 N I}{2r}$',
          },
          {
            sig: 'straight-num',
            q: 'একটি লম্বা সোজা তারে $5\\,\\text{A}$ তড়িৎ প্রবাহিত হলে তার থেকে $0.1\\,\\text{m}$ দূরে চৌম্বকক্ষেত্র কত?',
            ans: '$10^{-5}\\,\\text{T}$',
            d: ['$10^{-6}\\,\\text{T}$', '$2\\times 10^{-5}\\,\\text{T}$', '$5\\times 10^{-7}\\,\\text{T}$'],
            formula: '$B = \\dfrac{\\mu_0 I}{2\\pi r} = \\dfrac{2\\times 10^{-7} I}{r}$',
            why: '$\\frac{\\mu_0}{2\\pi} = 2\\times 10^{-7}$ বসালে $\\frac{2\\times 10^{-7}\\times 5}{0.1} = \\frac{10^{-6}}{0.1} = 10^{-5}\\,\\text{T}$ হয়।',
            step: '$B = \\dfrac{2\\times 10^{-7} I}{r} = \\dfrac{2\\times 10^{-7}\\times 5}{0.1} = 10^{-5}\\,\\text{T}$',
          },
          {
            sig: 'coil-num',
            q: '$10$ পাক ও $\\pi\\,\\text{cm}$ ব্যাসার্ধের বৃত্তাকার কুণ্ডলীতে $1\\,\\text{A}$ প্রবাহ চললে কেন্দ্রে চৌম্বকক্ষেত্র কত?',
            ans: '$2\\times 10^{-4}\\,\\text{T}$',
            d: ['$2\\times 10^{-6}\\,\\text{T}$', '$4\\pi\\times 10^{-4}\\,\\text{T}$', '$10^{-4}\\,\\text{T}$'],
            formula: '$B = \\dfrac{\\mu_0 N I}{2r}$',
            why: '$\\mu_0 = 4\\pi\\times 10^{-7}$ এবং ব্যাসার্ধ $r = \\pi\\times 10^{-2}\\,\\text{m}$ বসালে লব ও হর থেকে $\\pi$ কেটে গিয়ে $2\\times 10^{-4}\\,\\text{T}$ আসে।',
            step: '$B = \\dfrac{4\\pi\\times 10^{-7} \\times 10 \\times 1}{2 \\times \\pi \\times 10^{-2}} = 2\\times 10^{-4}\\,\\text{T}$',
          },
          {
            sig: 'dist-double',
            q: 'একটি লম্বা সোজা তার থেকে দূরত্ব দ্বিগুণ ($2r$) করলে চৌম্বকক্ষেত্র $B$ কত গুণ হবে?',
            ans: 'অর্ধেক ($B/2$)',
            d: ['এক-চতুর্থাংশ ($B/4$)', 'দ্বিগুণ ($2B$)', 'অপরিবর্তিত'],
            formula: '$B = \\dfrac{\\mu_0 I}{2\\pi r} \\implies B \\propto \\dfrac{1}{r}$',
            why: 'অসীম সোজা তারের জন্য $B$ দূরত্বের বর্গের নয়, শুধু দূরত্ব $r$-এর ব্যস্তানুপাতিক; তাই দূরত্ব দ্বিগুণ হলে ক্ষেত্র অর্ধেক হয়।',
            step: 'সোজা তারের জন্য $B \\propto \\frac{1}{r}$, তাই $r$ দ্বিগুণ হলে $B$ অর্ধেক হয়',
          },
          {
            sig: 'solenoid-formula',
            q: 'প্রতি একক দৈর্ঘ্যে $n$ পাকসংখ্যা ও $I$ প্রবাহবিশিষ্ট লম্বা সলিনয়েডের অভ্যন্তরে চৌম্বকক্ষেত্রের সূত্র কোনটি? [AGRI GST]',
            ans: '$B = \\mu_0 n I$',
            d: ['$B = \\dfrac{\\mu_0 n I}{2\\pi}$', '$B = \\dfrac{\\mu_0 I}{2r}$', '$B = \\mu_0 n^2 I$'],
            formula: '$B = \\mu_0 n I = \\dfrac{\\mu_0 N I}{l}$',
            why: 'অ্যাম্পিয়ারের বদ্ধপথ সূত্র থেকে দীর্ঘ সলিনয়েডের ভেতরে সুষম চৌম্বকক্ষেত্র পাওয়া যায় $B = \\mu_0 n I$, যা ব্যাসার্ধ-নিরপেক্ষ।',
            step: 'অসীম লম্বা সলিনয়েডের ভেতরে সুষম চৌম্বকক্ষেত্র $B = \\mu_0 n I$ (যেখানে $n = N/l$)',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `5-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: প্রবাহী তারের ওপর বল ($F = IlB\\sin\\theta$) ও সমান্তরাল তার ($F/L$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'wire-vec',
            q: 'চৌম্বকক্ষেত্র $\\vec{B}$-এ স্থাপিত $I$ প্রবাহী $\\vec{l}$ দৈর্ঘ্যের তারের ওপর চৌম্বক বলের সূত্র কোনটি?',
            ans: '$\\vec{F} = I(\\vec{l} \\times \\vec{B})$',
            d: ['$\\vec{F} = I(\\vec{B} \\times \\vec{l})$', '$\\vec{F} = I(\\vec{l} \\cdot \\vec{B})$', '$\\vec{F} = \\dfrac{Il}{B}$'],
            formula: '$\\vec{F} = I(\\vec{l} \\times \\vec{B})$',
            why: 'প্রবাহের দিক বরাবর দৈর্ঘ্য ভেক্টর $\\vec{l}$ এবং চৌম্বকক্ষেত্র $\\vec{B}$-এর ক্রস গুণনের সঠিক ক্রম হলো $\\vec{l}\\times\\vec{B}$।',
            step: 'প্রবাহী পরিবাহীর ওপর চৌম্বক বল $\\vec{F} = I(\\vec{l}\\times\\vec{B})$',
          },
          {
            sig: 'wire-90',
            q: '$2\\,\\text{m}$ লম্বা তারে $3\\,\\text{A}$ প্রবাহ চলার সময় $0.5\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে লম্বভাবে রাখলে বল কত?',
            ans: '$3\\,\\text{N}$',
            d: ['$6\\,\\text{N}$', '$1.5\\,\\text{N}$', '$0\\,\\text{N}$'],
            formula: '$F = IlB\\sin\\theta$',
            why: 'তারটি লম্বভাবে থাকায় $\\theta = 90^\\circ$ ও $\\sin 90^\\circ = 1$; তাই $F = 3 \\times 2 \\times 0.5 = 3\\,\\text{N}$।',
            step: '$F = IlB\\sin 90^\\circ = 3 \\times 2 \\times 0.5 \\times 1 = 3\\,\\text{N}$',
          },
          {
            sig: 'wire-30',
            q: '$4\\,\\text{m}$ তারে $5\\,\\text{A}$ প্রবাহ $2\\,\\text{T}$ চৌম্বকক্ষেত্রের সাথে $30^\\circ$ কোণে থাকলে বল কত?',
            ans: '$20\\,\\text{N}$',
            d: ['$40\\,\\text{N}$', '$10\\,\\text{N}$', '$20\\sqrt{3}\\,\\text{N}$'],
            formula: '$F = IlB\\sin\\theta$',
            why: '$\\sin 30^\\circ = \\frac{1}{2}$ হওয়ায় $30^\\circ$ কোণে বল সর্বোচ্চ মান $IlB = 40\\,\\text{N}$-এর অর্ধেক অর্থাৎ $20\\,\\text{N}$ হয়।',
            step: '$F = IlB\\sin 30^\\circ = 5 \\times 4 \\times 2 \\times \\frac{1}{2} = 20\\,\\text{N}$',
          },
          {
            sig: 'parallel-same',
            q: 'দুটি সমান্তরাল পরিবাহী তারের মধ্য দিয়ে **একই দিকে** তড়িৎ প্রবাহিত হলে তার দুটি পরস্পরকে কী করবে?',
            ans: 'আকর্ষণ করবে',
            d: ['বিকর্ষণ করবে', 'কোনো বল ক্রিয়া করবে না', 'ঘুরতে থাকবে'],
            formula: '$\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ (একইমুখী প্রবাহ = আকর্ষণ)',
            why: 'একইমুখী প্রবাহের ক্ষেত্রে একটি তারের চৌম্বকক্ষেত্র অন্য তারের ওপর ডানহাতি নিয়মে ভেতরের দিকে বল প্রয়োগ করে, ফলে তারা পরস্পরকে আকর্ষণ করে।',
            step: 'সমান্তরাল তারে একইমুখী প্রবাহ পরস্পরকে আকর্ষণ করে এবং বিপরীতমুখী প্রবাহ বিকর্ষণ করে',
          },
          {
            sig: 'parallel-opp',
            q: 'দুটি সমান্তরাল তারে **বিপরীত দিকে** তড়িৎ প্রবাহ চললে তাদের মধ্যকার চৌম্বক বল কেমন হবে?',
            ans: 'বিকর্ষণধর্মী',
            d: ['আকর্ষণধর্মী', 'শূন্য', 'স্পর্শকীয়'],
            formula: '$\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$ (বিপরীতমুখী প্রবাহ = বিকর্ষণ)',
            why: 'বিপরীতমুখী প্রবাহে তার দুটির মধ্যবর্তী স্থানে একইমুখী চৌম্বকক্ষেত্র তৈরি হয়, যা পরস্পরকে বাইরের দিকে ঠেলে দেয় (বিকর্ষণ)।',
            step: 'বিপরীতমুখী তড়িৎ প্রবাহী সমান্তরাল তার দুটি পরস্পরকে বিকর্ষণ করে',
          },
          {
            sig: 'parallel-force-len',
            q: '$1\\,\\text{m}$ ব্যবধানে অবস্থিত দুটি লম্বা সমান্তরাল তারে $1\\,\\text{A}$ করে প্রবাহ চললে প্রতি মিটার দৈর্ঘ্যে বল কত?',
            ans: '$2\\times 10^{-7}\\,\\text{N m}^{-1}$',
            d: ['$4\\pi\\times 10^{-7}\\,\\text{N m}^{-1}$', '$10^{-7}\\,\\text{N m}^{-1}$', '$2\\pi\\times 10^{-7}\\,\\text{N m}^{-1}$'],
            formula: '$\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d}$',
            why: '$\\frac{\\mu_0}{2\\pi} = 2\\times 10^{-7}$ এবং $I_1 = I_2 = 1\\,\\text{A},\\; d = 1\\,\\text{m}$ বসালে সরাসরি $2\\times 10^{-7}\\,\\text{N m}^{-1}$ পাওয়া যায় (এটাই ১ অ্যাম্পিয়ারের সংজ্ঞা)।',
            step: '$\\dfrac{F}{L} = \\dfrac{\\mu_0 I_1 I_2}{2\\pi d} = \\dfrac{2\\times 10^{-7}\\times 1\\times 1}{1} = 2\\times 10^{-7}\\,\\text{N m}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `5-f2-${c.sig}`,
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
