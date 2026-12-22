import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ৮: নিউটনীয় বলবিদ্যা (#40–#45) — জবি 'ক' ও কৃষি গুচ্ছের সেলফ-সাফিশিয়েন্ট MCQ জেনারেটর
export const GEN_CH8_NEWTONIAN: Record<number, SubFormulaGenerator[]> = {
  // #40: নিউটনের গতিসূত্র, ৩ডি ভেক্টর বল থেকে ত্বরণ ও বলের ঘাত (১১টি ইউনিক MCQ)
  40: [
    {
      formulaLabel: 'সূত্র ১: নিউটনের গতিসূত্র ও ৩ডি ভেক্টর বল থেকে ত্বরণ ($a = |\\vec{F}|/m$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'vec-f-agri24',
            q: '$7\\,\\text{kg}$ ভরের একটি বস্তুর ওপর $\\vec{F} = 2\\hat{i} - 3\\hat{j} + 6\\hat{k}\\,\\text{N}$ বল প্রযুক্ত হলে ত্বরণের মান কত? [AGRI GST 24-25]',
            ans: '$1.0\\,\\text{m s}^{-2}$',
            d: ['$7.0\\,\\text{m s}^{-2}$', '$0.5\\,\\text{m s}^{-2}$', '$2.0\\,\\text{m s}^{-2}$'],
            formula: '$a = \\dfrac{|\\vec{F}|}{m} = \\dfrac{\\sqrt{F_x^2+F_y^2+F_z^2}}{m}$',
            why: '$(2,3,6)$ ৩ডি ট্রিপলেটের মান $\\sqrt{4+9+36} = 7\\,\\text{N}$; একে ভর $7\\,\\text{kg}$ দিয়ে ভাগ করলে ত্বরণ $1.0\\,\\text{m s}^{-2}$।',
            step: '$|\\vec{F}| = \\sqrt{4+9+36} = 7\\,\\text{N} \\implies a = \\dfrac{7}{7} = 1.0\\,\\text{m s}^{-2}$',
          },
          {
            sig: 'net-zero-jnu25',
            q: 'কোনো বস্তুর ওপর প্রযুক্ত বাহ্যিক বলের লব্ধি শূন্য ($\\sum\\vec{F}=0$) হলে নিচের কোনটি অবশ্যই সত্য? [JnU A 25-26]',
            ans: 'বস্তুর ত্বরণ শূন্য ($\\vec{a} = \\vec{0}$)',
            d: ['বস্তুর বেগ সর্বদা শূন্য', 'বস্তুর ভরবেগ সর্বদা শূন্য', 'বস্তু বৃত্তাকার পথে ঘোরে'],
            formula: '$\\sum\\vec{F} = m\\vec{a} = \\vec{0} \\implies \\vec{a} = \\vec{0}$',
            why: 'লব্ধি বল শূন্য হলে বস্তু স্থির থাকতে পারে অথবা সমবেগে চলতে পারে—তাই বেগ শূন্য নাও হতে পারে, তবে ত্বরণ অবশ্যই শূন্য।',
            step: '$\\sum\\vec{F} = 0 \\implies \\vec{a} = 0$ (সমবেগ বা স্থির অবস্থা)',
          },
          {
            sig: 'vec-f-3412',
            q: '$5\\,\\text{kg}$ ভরের বস্তুর ওপর $\\vec{F} = 3\\hat{i} + 4\\hat{j} + 12\\hat{k}\\,\\text{N}$ বল প্রযুক্ত হলে ত্বরণ কত?',
            ans: '$2.6\\,\\text{m s}^{-2}$',
            d: ['$3.8\\,\\text{m s}^{-2}$', '$13\\,\\text{m s}^{-2}$', '$1.3\\,\\text{m s}^{-2}$'],
            formula: '$a = \\dfrac{|\\vec{F}|}{m}$',
            why: '$(3,4,12)$ ট্রিপলেটের মান $\\sqrt{9+16+144} = 13\\,\\text{N}$; ফলে $a = 13/5 = 2.6\\,\\text{m s}^{-2}$।',
            step: '$|\\vec{F}| = 13\\,\\text{N} \\implies a = \\dfrac{13}{5} = 2.6\\,\\text{m s}^{-2}$',
          },
          {
            sig: 'vec-f-244',
            q: '$3\\,\\text{kg}$ ভরের বস্তুর ওপর $\\vec{F} = 2\\hat{i} + 4\\hat{j} - 4\\hat{k}\\,\\text{N}$ বল ক্রিয়া করলে ত্বরণ কত?',
            ans: '$2\\,\\text{m s}^{-2}$',
            d: ['$6\\,\\text{m s}^{-2}$', '$3\\,\\text{m s}^{-2}$', '$1\\,\\text{m s}^{-2}$'],
            formula: '$|\\vec{F}| = \\sqrt{2^2+4^2+(-4)^2}, \\; a = |\\vec{F}|/m$',
            why: '$(2,4,4)$ ট্রিপলেটের মান $\\sqrt{4+16+16} = 6\\,\\text{N}$, তাই $a = 6/3 = 2\\,\\text{m s}^{-2}$।',
            step: '$|\\vec{F}| = \\sqrt{36} = 6\\,\\text{N} \\implies a = \\dfrac{6}{3} = 2\\,\\text{m s}^{-2}$',
          },
          {
            sig: 'vec-f-68',
            q: '$2\\,\\text{kg}$ ভরের বস্তুর ওপর $\\vec{F} = 6\\hat{i} - 8\\hat{j}\\,\\text{N}$ বল প্রযুক্ত হলে ত্বরণের মান কত?',
            ans: '$5\\,\\text{m s}^{-2}$',
            d: ['$10\\,\\text{m s}^{-2}$', '$7\\,\\text{m s}^{-2}$', '$1\\,\\text{m s}^{-2}$'],
            formula: '$a = \\dfrac{\\sqrt{F_x^2+F_y^2}}{m}$',
            why: '$|\\vec{F}| = \\sqrt{36+64} = 10\\,\\text{N}$, একে $m = 2\\,\\text{kg}$ দিয়ে ভাগ করলে ত্বরণ $5\\,\\text{m s}^{-2}$।',
            step: '$|\\vec{F}| = 10\\,\\text{N} \\implies a = \\dfrac{10}{2} = 5\\,\\text{m s}^{-2}$',
          },
          {
            sig: 'first-law-inertia',
            q: 'নিউটনের কোন গতিসূত্র থেকে **জড়তা** এবং **বলের গুণগত সংজ্ঞা** পাওয়া যায়?',
            ans: 'প্রথম সূত্র',
            d: ['দ্বিতীয় সূত্র', 'তৃতীয় সূত্র', 'মহাকর্ষ সূত্র'],
            formula: '১ম সূত্র = জড়তা ও বলের গুণগত সংজ্ঞা; ২য় সূত্র = বলের পরিমাপ',
            why: 'বাহ্যিক বল ছাড়া বস্তুর স্থির বা সমবেগে থাকার প্রবণতা (জড়তা) নিউটনের প্রথম সূত্রেই সংজ্ঞায়িত।',
            step: 'নিউটনের ১ম সূত্র জড়তা ও বলের সংজ্ঞা দেয়',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `40-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: বলের ঘাত ($J = F\\Delta t = \\Delta p$) ও দেয়ালে ধাক্কা',
      generate: (rng) => {
        const cases = [
          {
            sig: 'impulse-ft-10',
            q: '$20\\,\\text{N}$ বল কোনো বস্তুর ওপর $0.5\\,\\text{s}$ ধরে ক্রিয়া করলে বলের ঘাত ($J$) কত?',
            ans: '$10\\,\\text{N}\\cdot\\text{s}$',
            d: ['$40\\,\\text{N}\\cdot\\text{s}$', '$20\\,\\text{N}\\cdot\\text{s}$', '$5\\,\\text{N}\\cdot\\text{s}$'],
            formula: '$J = F\\Delta t$',
            why: 'বল ও এর ক্রিয়াকালের গুণফলই বলের ঘাত: $20\\times 0.5 = 10\\,\\text{N}\\cdot\\text{s}$।',
            step: '$J = 20\\times 0.5 = 10\\,\\text{N}\\cdot\\text{s}$',
          },
          {
            sig: 'impulse-dp-10',
            q: '$2\\,\\text{kg}$ ভরের বস্তুর বেগ একই দিকে $3\\,\\text{m s}^{-1}$ থেকে বৃদ্ধি পেয়ে $8\\,\\text{m s}^{-1}$ হলে বলের ঘাত কত?',
            ans: '$10\\,\\text{kg m s}^{-1}$',
            d: ['$22\\,\\text{kg m s}^{-1}$', '$5\\,\\text{kg m s}^{-1}$', '$16\\,\\text{kg m s}^{-1}$'],
            formula: '$J = \\Delta p = m(v - u)$',
            why: 'বলের ঘাত ভরবেগের পরিবর্তনের সমান: $2\\times (8 - 3) = 10\\,\\text{kg m s}^{-1}$।',
            step: '$J = 2\\times(8 - 3) = 10\\,\\text{kg m s}^{-1}$',
          },
          {
            sig: 'impulse-rebound-2mv',
            q: '$0.5\\,\\text{kg}$ ভরের একটি বল $10\\,\\text{m s}^{-1}$ বেগে দেয়ালে লম্বভাবে ধাক্কা খেয়ে একই বেগে বিপরীত দিকে ফিরে এলে বলের ঘাতের মান কত?',
            ans: '$10\\,\\text{N}\\cdot\\text{s}$',
            d: ['$0\\,\\text{N}\\cdot\\text{s}$', '$5\\,\\text{N}\\cdot\\text{s}$', '$20\\,\\text{N}\\cdot\\text{s}$'],
            formula: '$|\\Delta p| = m|v - (-v)| = 2mv$',
            why: 'বেগের দিক ঠিক উল্টে যাওয়ায় পরিবর্তন $0$ নয় বরং $2v$; ফলে $|\\Delta p| = 2\\times 0.5\\times 10 = 10\\,\\text{N}\\cdot\\text{s}$।',
            step: '$J = 2mv = 2\\times 0.5\\times 10 = 10\\,\\text{N}\\cdot\\text{s}$',
          },
          {
            sig: 'impulse-dim',
            q: 'বলের ঘাত ($J$)-এর মাত্রা নিচের কোন ভৌত রাশির মাত্রার সমান?',
            ans: 'রৈখিক ভরবেগ ($[MLT^{-1}]$)',
            d: ['কাজ ও শক্তি ($[ML^2T^{-2}]$)', 'বল ($[MLT^{-2}]$)', 'ক্ষমতা ($[ML^2T^{-3}]$)'],
            formula: '$J = F\\Delta t = \\Delta p \\implies [J] = [MLT^{-1}]$',
            why: 'বলের ঘাত ভরবেগের পরিবর্তনের সমান হওয়ায় এর একক ($\\text{N}\\cdot\\text{s} = \\text{kg m s}^{-1}$) ও মাত্রা রৈখিক ভরবেগের সমান।',
            step: '$[J] = [F][t] = [MLT^{-2}][T] = [MLT^{-1}]$',
          },
          {
            sig: 'ft-graph-area',
            q: 'বল বনাম সময় ($F$–$t$) লেখচিত্রের নিচের ক্ষেত্রফল কী নির্দেশ করে?',
            ans: 'বলের ঘাত বা ভরবেগের পরিবর্তন',
            d: ['কৃতকাজ', 'ত্বরণ', 'ক্ষমতা'],
            formula: '$J = \\int F\\,dt = \\Delta p$',
            why: '$F$ ও $t$-এর গুণফল $F\\Delta t$ হলো বলের ঘাত, যা $F$–$t$ লেখচিত্রের ক্ষেত্রফলের সমান।',
            step: '$F$–$t$ লেখের ক্ষেত্রফল $= F\\Delta t =$ বলের ঘাত ($\\Delta p$)',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `40-f2-${c.sig}`,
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

  // #41: কৌণিক বেগ, ঘড়ির কাঁটার অনুপাত ও রৈখিক-কৌণিক সম্পর্ক (১১টি ইউনিক MCQ)
  41: [
    {
      formulaLabel: 'সূত্র ১: $\\omega = \\frac{\\pi N}{30}$ ও ঘড়ির কাঁটার অনুপাত ($720:60:1$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'rpm30-agri21',
            q: 'একটি বস্তু প্রতি মিনিটে $30$ বার ঘুরলে এর কৌণিক বেগ ($\\omega$) কত? [AGRI GST 21-22]',
            ans: '$\\pi\\,\\text{rad s}^{-1}$',
            d: ['$2\\pi\\,\\text{rad s}^{-1}$', '$60\\pi\\,\\text{rad s}^{-1}$', '$0.5\\pi\\,\\text{rad s}^{-1}$'],
            formula: '$\\omega = \\dfrac{\\pi N}{30}\\,\\text{rad s}^{-1}$',
            why: 'মিনিটে $N = 30$ বার ঘুরলে শর্টকাট সূত্রে $30$ কেটে গিয়ে সরাসরি $\\pi\\,\\text{rad s}^{-1}$ পাওয়া যায়।',
            step: '$\\omega = \\dfrac{\\pi\\times 30}{30} = \\pi\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'rpm60',
            q: 'একটি পাখা প্রতি মিনিটে $60$ বার আবর্তন করলে এর কৌণিক বেগ কত?',
            ans: '$2\\pi\\,\\text{rad s}^{-1}$',
            d: ['$\\pi\\,\\text{rad s}^{-1}$', '$4\\pi\\,\\text{rad s}^{-1}$', '$120\\pi\\,\\text{rad s}^{-1}$'],
            formula: '$\\omega = \\dfrac{\\pi N}{30}$',
            why: 'মিনিটে ৬০ বার মানে প্রতি সেকেন্ডে ১ বার ($f=1\\,\\text{Hz}$), তাই $\\omega = 2\\pi f = 2\\pi\\,\\text{rad s}^{-1}$।',
            step: '$\\omega = \\dfrac{\\pi\\times 60}{30} = 2\\pi\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'rpm120',
            q: 'একটি চাকা মিনিটে $120$ বার ঘুরলে এর কৌণিক বেগ কত?',
            ans: '$4\\pi\\,\\text{rad s}^{-1}$',
            d: ['$2\\pi\\,\\text{rad s}^{-1}$', '$8\\pi\\,\\text{rad s}^{-1}$', '$6\\pi\\,\\text{rad s}^{-1}$'],
            formula: '$\\omega = \\dfrac{\\pi N}{30}$',
            why: '$N = 120$ বসালে $\\frac{120\\pi}{30} = 4\\pi\\,\\text{rad s}^{-1}$।',
            step: '$\\omega = \\dfrac{120\\pi}{30} = 4\\pi\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'clock-720-agri21',
            q: 'একটি ঘড়ির সেকেন্ড, মিনিট ও ঘণ্টার কাঁটার কৌণিক বেগের অনুপাত কত? [AGRI GST 21-22]',
            ans: '$720 : 60 : 1$',
            d: ['$1440 : 60 : 1$', '$360 : 60 : 1$', '$60 : 12 : 1$'],
            formula: '$\\omega \\propto \\dfrac{1}{T} \\implies \\omega_s : \\omega_m : \\omega_h = 720 : 60 : 1$',
            why: 'পর্যায়কালের অনুপাত $T_s:T_m:T_h = 1\\,\\text{min} : 60\\,\\text{min} : 720\\,\\text{min}$ (১২ ঘণ্টা); ব্যস্তানুপাত নিলে $720 : 60 : 1$।',
            step: '$\\dfrac{1}{1} : \\dfrac{1}{60} : \\dfrac{1}{720} = 720 : 60 : 1$',
          },
          {
            sig: 'clock-min-hr',
            q: 'ঘড়ির মিনিটের কাঁটা ও ঘণ্টার কাঁটার কৌণিক বেগের অনুপাত কত?',
            ans: '$12 : 1$',
            d: ['$60 : 1$', '$24 : 1$', '$1 : 12$'],
            formula: '$\\dfrac{\\omega_m}{\\omega_h} = \\dfrac{T_h}{T_m} = \\dfrac{12\\,\\text{h}}{1\\,\\text{h}}$',
            why: 'ঘণ্টার কাঁটা ১২ ঘণ্টায় ১ বার আর মিনিটের কাঁটা ১ ঘণ্টায় ১ বার ঘোরে, তাই অনুপাত $12 : 1$।',
            step: '$\\omega_m : \\omega_h = 60 : 5 = 12 : 1$',
          },
          {
            sig: 'clock-sec-w',
            q: 'একটি ঘড়ির সেকেন্ডের কাঁটার কৌণিক বেগ কত?',
            ans: '$\\dfrac{\\pi}{30}\\,\\text{rad s}^{-1}$',
            d: ['$\\dfrac{\\pi}{60}\\,\\text{rad s}^{-1}$', '$\\dfrac{\\pi}{1800}\\,\\text{rad s}^{-1}$', '$2\\pi\\,\\text{rad s}^{-1}$'],
            formula: '$\\omega = \\dfrac{2\\pi}{T}$',
            why: 'সেকেন্ডের কাঁটার পর্যায়কাল $T = 60\\,\\text{s}$, তাই $\\omega = \\frac{2\\pi}{60} = \\frac{\\pi}{30}\\,\\text{rad s}^{-1}$।',
            step: '$\\omega = \\dfrac{2\\pi}{60} = \\dfrac{\\pi}{30}\\,\\text{rad s}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `41-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: রৈখিক-কৌণিক সম্পর্ক ($v=\\omega r, \\; a=\\alpha r$) ও মাত্রা',
      generate: (rng) => {
        const cases = [
          {
            sig: 'r-from-a-alpha-agri21',
            q: 'বৃত্তাকার পথে ঘূর্ণায়মান কোনো কণার রৈখিক ত্বরণ $10\\,\\text{m s}^{-2}$ এবং কৌণিক ত্বরণ $2\\,\\text{rad s}^{-2}$ হলে বৃত্তাকার পথের ব্যাসার্ধ কত? [AGRI GST 21-22]',
            ans: '$5\\,\\text{m}$',
            d: ['$20\\,\\text{m}$', '$0.2\\,\\text{m}$', '$8\\,\\text{m}$'],
            formula: '$a = \\alpha r \\implies r = \\dfrac{a}{\\alpha}$',
            why: 'রৈখিক ত্বরণকে কৌণিক ত্বরণ দিয়ে ভাগ করলেই ব্যাসার্ধ পাওয়া যায়: $10 / 2 = 5\\,\\text{m}$।',
            step: '$r = \\dfrac{a}{\\alpha} = \\dfrac{10}{2} = 5\\,\\text{m}$',
          },
          {
            sig: 'v-wr-2',
            q: '$0.5\\,\\text{m}$ ব্যাসার্ধের বৃত্তাকার পথে $4\\,\\text{rad s}^{-1}$ কৌণিক বেগে ঘূর্ণায়মান কণার রৈখিক বেগ কত?',
            ans: '$2\\,\\text{m s}^{-1}$',
            d: ['$8\\,\\text{m s}^{-1}$', '$4\\,\\text{m s}^{-1}$', '$0.125\\,\\text{m s}^{-1}$'],
            formula: '$v = \\omega r$',
            why: 'রৈখিক বেগ = কৌণিক বেগ $\\times$ ব্যাসার্ধ $= 4\\times 0.5 = 2\\,\\text{m s}^{-1}$।',
            step: '$v = 4\\times 0.5 = 2\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'v-vec-order',
            q: 'রৈখিক বেগ ($\\vec{v}$), কৌণিক বেগ ($\\vec{\\omega}$) এবং ব্যাসার্ধ ভেক্টর ($\\vec{r}$)-এর সঠিক ভেক্টর সম্পর্ক কোনটি?',
            ans: '$\\vec{v} = \\vec{\\omega}\\times\\vec{r}$',
            d: ['$\\vec{v} = \\vec{r}\\times\\vec{\\omega}$', '$\\vec{v} = \\vec{\\omega}\\cdot\\vec{r}$', '$\\vec{\\omega} = \\vec{v}\\times\\vec{r}$'],
            formula: '$\\vec{v} = \\vec{\\omega}\\times\\vec{r}$',
            why: 'ডানহাতি নিয়মে কৌণিক বেগ প্রথমে ও ব্যাসার্ধ ভেক্টর পরে বসে ($\\vec{\\omega}\\times\\vec{r}$); উল্টো করলে দিক বিপরীত হয়ে যায়।',
            step: 'সঠিক ভেক্টর ক্রম: $\\vec{v} = \\vec{\\omega}\\times\\vec{r}$',
          },
          {
            sig: 'omega-dim',
            q: 'কৌণিক বেগ ($\\omega$)-এর মাত্রা সমীকরণ কোনটি?',
            ans: '$[T^{-1}]$',
            d: ['$[LT^{-1}]$', '$[T^{-2}]$', '$[MLT^{-1}]$'],
            formula: '$\\omega = \\dfrac{\\theta}{t}$ (রেডিয়ান মাত্রাহীন)',
            why: 'কোণ $\\theta$ একটি মাত্রাহীন রাশি, তাই সময় দিয়ে ভাগ করলে $\\omega$-এর মাত্রা কেবল $[T^{-1}]$ হয়।',
            step: '$[\\omega] = \\dfrac{[1]}{[T]} = [T^{-1}]$',
          },
          {
            sig: 'alpha-calc-2',
            q: 'স্থির অবস্থা থেকে একটি পাখা $5\\,\\text{s}$-এ $10\\,\\text{rad s}^{-1}$ কৌণিক বেগ অর্জন করলে এর কৌণিক ত্বরণ কত?',
            ans: '$2\\,\\text{rad s}^{-2}$',
            d: ['$50\\,\\text{rad s}^{-2}$', '$0.5\\,\\text{rad s}^{-2}$', '$5\\,\\text{rad s}^{-2}$'],
            formula: '$\\alpha = \\dfrac{\\omega - \\omega_0}{t}$',
            why: 'কৌণিক বেগের পরিবর্তনের হারই কৌণিক ত্বরণ: $(10 - 0)/5 = 2\\,\\text{rad s}^{-2}$।',
            step: '$\\alpha = \\dfrac{10 - 0}{5} = 2\\,\\text{rad s}^{-2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `41-f2-${c.sig}`,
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

  // #42: কেন্দ্রমুখী ত্বরণ-বল ও রাস্তার ব্যাংকিং কোণ (১১টি ইউনিক MCQ)
  42: [
    {
      formulaLabel: 'সূত্র ১: কেন্দ্রমুখী ত্বরণ ($a_c = v^2/r = \\omega^2 r$) ও কেন্দ্রমুখী বল',
      generate: (rng) => {
        const cases = [
          {
            sig: 'ac-formula-jnu24',
            q: '$r$ ব্যাসার্ধের বৃত্তাকার পথে $v$ সুষম দ্রুতিতে ঘূর্ণায়মান কণার কেন্দ্রমুখী ত্বরণের সূত্র কোনটি? [JnU A 24-25 S1]',
            ans: '$a_c = \\dfrac{v^2}{r}$',
            d: ['$\\dfrac{v}{r^2}$', '$\\dfrac{r}{v^2}$', '$vr$'],
            formula: '$a_c = \\dfrac{v^2}{r} = \\omega^2 r$',
            why: 'বৃত্তাকার পথে দিক পরিবর্তনের ফলে কেন্দ্র বরাবর সৃষ্ট ত্বরণ বেগের বর্গের সমানুপাতিক ও ব্যাসার্ধের ব্যস্তানুপাতিক।',
            step: 'কেন্দ্রমুখী ত্বরণ $a_c = \\dfrac{v^2}{r} = \\omega^2 r$',
          },
          {
            sig: 'ac-num-5',
            q: '$20\\,\\text{m}$ ব্যাসার্ধের বৃত্তাকার পথে $10\\,\\text{m s}^{-1}$ বেগে ঘূর্ণায়মান গাড়ির কেন্দ্রমুখী ত্বরণ কত?',
            ans: '$5\\,\\text{m s}^{-2}$',
            d: ['$0.5\\,\\text{m s}^{-2}$', '$2\\,\\text{m s}^{-2}$', '$200\\,\\text{m s}^{-2}$'],
            formula: '$a_c = \\dfrac{v^2}{r}$',
            why: 'বেগের বর্গ $10^2 = 100$-কে ব্যাসার্ধ $20$ দিয়ে ভাগ করলে $5\\,\\text{m s}^{-2}$ পাওয়া যায়।',
            step: '$a_c = \\dfrac{10^2}{20} = \\dfrac{100}{20} = 5\\,\\text{m s}^{-2}$',
          },
          {
            sig: 'fc-num-24',
            q: '$2\\,\\text{kg}$ ভরের বস্তু $3\\,\\text{m}$ ব্যাসার্ধের বৃত্তে $6\\,\\text{m s}^{-1}$ বেগে ঘুরলে কেন্দ্রমুখী বল কত?',
            ans: '$24\\,\\text{N}$',
            d: ['$12\\,\\text{N}$', '$4\\,\\text{N}$', '$36\\,\\text{N}$'],
            formula: '$F_c = \\dfrac{mv^2}{r}$',
            why: '$m=2, v=6, r=3$ বসালে $\\frac{2\\times 36}{3} = 2\\times 12 = 24\\,\\text{N}$।',
            step: '$F_c = \\dfrac{2\\times 6^2}{3} = 24\\,\\text{N}$',
          },
          {
            sig: 'fc-v-double',
            q: 'ব্যাসার্ধ স্থির রেখে ঘূর্ণায়মান বস্তুর বেগ দ্বিগুণ করলে কেন্দ্রমুখী বল কত গুণ হবে?',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', 'অর্ধেক', '$8$ গুণ'],
            formula: '$F_c = \\dfrac{mv^2}{r} \\implies F_c \\propto v^2$',
            why: 'কেন্দ্রমুখী বল বেগের বর্গের সমানুপাতিক, তাই বেগ ২ গুণ হলে বল $2^2 = 4$ গুণ হয়।',
            step: '$F_c \\propto v^2 \\implies (2)^2 = 4$ গুণ',
          },
          {
            sig: 'ac-w2r-10',
            q: '$0.4\\,\\text{m}$ ব্যাসার্ধের বৃত্তাকার পথে $5\\,\\text{rad s}^{-1}$ কৌণিক বেগে ঘূর্ণায়মান কণার কেন্দ্রমুখী ত্বরণ কত?',
            ans: '$10\\,\\text{m s}^{-2}$',
            d: ['$2\\,\\text{m s}^{-2}$', '$20\\,\\text{m s}^{-2}$', '$2.5\\,\\text{m s}^{-2}$'],
            formula: '$a_c = \\omega^2 r$',
            why: '$\\omega^2 = 25$ এবং $r = 0.4$ গুণ করলে $25\\times 0.4 = 10\\,\\text{m s}^{-2}$।',
            step: '$a_c = 5^2\\times 0.4 = 25\\times 0.4 = 10\\,\\text{m s}^{-2}$',
          },
          {
            sig: 'fc-work-zero',
            q: 'সুষম বৃত্তাকার গতিতে ঘূর্ণায়মান বস্তুর ওপর কেন্দ্রমুখী বল দ্বারা কৃতকাজ কত?',
            ans: '$0$ (শূন্য)',
            d: ['$F_c\\cdot 2\\pi r$', '$\\dfrac{1}{2}mv^2$', '$mv^2$'],
            formula: '$W = F_c s \\cos 90^\\circ = 0$',
            why: 'কেন্দ্রমুখী বল সবসময় সরণের (স্পর্শকের) সাথে $90^\\circ$ কোণে ক্রিয়া করে এবং $\\cos 90^\\circ = 0$, তাই কাজ শূন্য।',
            step: 'কেন্দ্রমুখী বল $\\perp$ বেগ ($90^\\circ$) $\\implies$ কৃতকাজ $= 0$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `42-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: রাস্তার ব্যাংকিং কোণ ($\\tan\\theta = \\frac{v^2}{rg} = \\frac{h}{d}$) ও $v_{\\max}$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'bank-indep-m',
            q: 'বাঁকা রাস্তার ব্যাংকিং কোণ ($\\theta$) নিচের কোনটির ওপর নির্ভর করে **না**?',
            ans: 'গাড়ির ভর ($m$)',
            d: ['গাড়ির বেগ ($v$)', 'বাঁকের ব্যাসার্ধ ($r$)', 'অভিকর্ষজ ত্বরণ ($g$)'],
            formula: '$\\tan\\theta = \\dfrac{v^2}{rg}$',
            why: 'ব্যাংকিং কোণের সমীকরণে $m$ কাটাকাটি হয়ে যায়; তাই ভারী ট্রাক ও হালকা সাইকেলের জন্য একই বেগে ব্যাংকিং কোণ এক।',
            step: '$\\tan\\theta = \\dfrac{v^2}{rg}$ সূত্রে ভর $m$ নেই',
          },
          {
            sig: 'bank-45',
            q: '$10\\,\\text{m}$ ব্যাসার্ধের বাঁকে $10\\,\\text{m s}^{-1}$ বেগে নিরাপদে চলার জন্য রাস্তার ব্যাংকিং কোণ কত? ($g = 10\\,\\text{m s}^{-2}$)',
            ans: '$45^\\circ$',
            d: ['$30^\\circ$', '$60^\\circ$', '$0^\\circ$'],
            formula: '$\\tan\\theta = \\dfrac{v^2}{rg}$',
            why: '$\\tan\\theta = \\frac{100}{10\\times 10} = 1$, এবং $\\tan 45^\\circ = 1$ হওয়ায় ব্যাংকিং কোণ $45^\\circ$।',
            step: '$\\tan\\theta = \\dfrac{10^2}{10\\times 10} = 1 \\implies \\theta = 45^\\circ$',
          },
          {
            sig: 'bank-height-1m',
            q: '$5\\,\\text{m}$ প্রশস্ত ও $50\\,\\text{m}$ ব্যাসার্ধের বাঁকে $10\\,\\text{m s}^{-1}$ বেগের জন্য বাইরের প্রান্ত ভেতরের প্রান্তের চেয়ে কতটুকু উঁচু ($h$) করতে হবে? ($g=10\\,\\text{m s}^{-2}$)',
            ans: '$1\\,\\text{m}$',
            d: ['$0.5\\,\\text{m}$', '$2\\,\\text{m}$', '$5\\,\\text{m}$'],
            formula: '$\\dfrac{h}{d} = \\dfrac{v^2}{rg} \\implies h = \\dfrac{v^2 d}{rg}$',
            why: '$v^2 d = 100\\times 5 = 500$ এবং $rg = 50\\times 10 = 500$; ভাগ করলে $h = 1\\,\\text{m}$।',
            step: '$h = \\dfrac{10^2\\times 5}{50\\times 10} = \\dfrac{500}{500} = 1\\,\\text{m}$',
          },
          {
            sig: 'flat-vmax-10',
            q: 'একটি সমতল বাঁকের ব্যাসার্ধ $20\\,\\text{m}$ এবং রাস্তা ও টায়ারের ঘর্ষণ গুণাঙ্ক $\\mu = 0.5$ হলে নিরাপদে বাঁক নেওয়ার সর্বোচ্চ বেগ কত? ($g=10\\,\\text{m s}^{-2}$)',
            ans: '$10\\,\\text{m s}^{-1}$',
            d: ['$20\\,\\text{m s}^{-1}$', '$5\\,\\text{m s}^{-1}$', '$100\\,\\text{m s}^{-1}$'],
            formula: '$v_{\\max} = \\sqrt{\\mu r g}$',
            why: '$\\mu r g = 0.5\\times 20\\times 10 = 100$, যার বর্গমূল $10\\,\\text{m s}^{-1}$।',
            step: '$v_{\\max} = \\sqrt{0.5\\times 20\\times 10} = \\sqrt{100} = 10\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'bank-v-double',
            q: 'একই ব্যাসার্ধের বাঁকে গাড়ির বেগ দ্বিগুণ করলে ব্যাংকিং কোণের ট্যানজেন্ট ($\\tan\\theta$) কত গুণ করতে হবে?',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', 'অর্ধেক', 'অপরিবর্তিত'],
            formula: '$\\tan\\theta = \\dfrac{v^2}{rg} \\implies \\tan\\theta \\propto v^2$',
            why: '$\\tan\\theta$ বেগের বর্গের সমানুপাতিক হওয়ায় বেগ দ্বিগুণ করলে $\\tan\\theta$ ৪ গুণ হয়।',
            step: '$\\tan\\theta \\propto v^2 \\implies 2^2 = 4$ গুণ',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `42-f2-${c.sig}`,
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

  // #43: জড়তার ভ্রামক (I), চক্রগতির ব্যাসার্ধ (K) ও অক্ষ উপপাদ্য (১১টি ইউনিক MCQ)
  43: [
    {
      formulaLabel: 'সূত্র ১: সুষম বস্তুর জড়তার ভ্রামক ($I$) ও একক-মাত্রা',
      generate: (rng) => {
        const cases = [
          {
            sig: 'rod-end',
            q: '$M$ ভর ও $l$ দৈর্ঘ্যের সরু সুষম দণ্ডের **এক প্রান্ত** দিয়ে গমনকারী লম্ব অক্ষের সাপেক্ষে জড়তার ভ্রামক কত?',
            ans: '$\\dfrac{1}{3}Ml^2$',
            d: ['$\\dfrac{1}{12}Ml^2$', '$\\dfrac{1}{2}Ml^2$', '$Ml^2$'],
            formula: 'দণ্ড (প্রান্তে): $I = \\dfrac{1}{3}Ml^2$, দণ্ড (মাঝে): $I = \\dfrac{1}{12}Ml^2$',
            why: 'মধ্যবিন্দুতে $\\frac{1}{12}Ml^2$ এবং প্রান্তে সমান্তরাল অক্ষ উপপাদ্যে $\\frac{1}{12}Ml^2 + M(l/2)^2 = \\frac{1}{3}Ml^2$।',
            step: 'সরু দণ্ডের প্রান্তগামী লম্ব অক্ষে $I = \\dfrac{1}{3}Ml^2$',
          },
          {
            sig: 'ring-i',
            q: '$M$ ভর ও $R$ ব্যাসার্ধের পাতলা বৃত্তাকার রিং-এর কেন্দ্রগামী ও তলের লম্ব অক্ষের সাপেক্ষে জড়তার ভ্রামক কত?',
            ans: '$MR^2$',
            d: ['$\\dfrac{1}{2}MR^2$', '$\\dfrac{2}{5}MR^2$', '$\\dfrac{2}{3}MR^2$'],
            formula: 'বৃত্তাকার রিং: $I = MR^2$',
            why: 'রিং-এর সম্পূর্ণ ভর কেন্দ্র থেকে সমান $R$ দূরত্বে থাকে, তাই $I = MR^2$।',
            step: 'পাতলা রিং-এর ক্ষেত্রে $I = MR^2$',
          },
          {
            sig: 'solid-sphere-i',
            q: '$M$ ভর ও $R$ ব্যাসার্ধের **নিরেট গোলকের** ব্যাসের সাপেক্ষে জড়তার ভ্রামক কত?',
            ans: '$\\dfrac{2}{5}MR^2$',
            d: ['$\\dfrac{2}{3}MR^2$', '$\\dfrac{1}{2}MR^2$', '$\\dfrac{7}{5}MR^2$'],
            formula: 'নিরেট গোলক: $I = \\dfrac{2}{5}MR^2$ (ফাঁপা গোলক: $\\dfrac{2}{3}MR^2$)',
            why: 'নিরেট গোলকে ভর ভেতর জুড়ে ছড়ানো থাকে বলে ব্যাসের সাপেক্ষে $I = \\frac{2}{5}MR^2$ (ফাঁপা গোলকের চেয়ে কম)।',
            step: 'নিরেট গোলকের ব্যাসের সাপেক্ষে $I = \\dfrac{2}{5}MR^2$',
          },
          {
            sig: 'hollow-sphere-i',
            q: '$M$ ভর ও $R$ ব্যাসার্ধের পাতলা **ফাঁপা গোলকের** ব্যাসের সাপেক্ষে জড়তার ভ্রামক কত?',
            ans: '$\\dfrac{2}{3}MR^2$',
            d: ['$\\dfrac{2}{5}MR^2$', '$\\dfrac{1}{2}MR^2$', '$MR^2$'],
            formula: 'ফাঁপা গোলক: $I = \\dfrac{2}{3}MR^2$',
            why: 'ফাঁপা গোলকের সব ভর ব্যাসার্ধ $R$ পৃষ্ঠে থাকায় এর জড়তার ভ্রামক নিরেট গোলকের চেয়ে বেশি ($\\frac{2}{3}MR^2$)।',
            step: 'ফাঁপা গোলকের ব্যাসের সাপেক্ষে $I = \\dfrac{2}{3}MR^2$',
          },
          {
            sig: 'disc-num-8',
            q: '$4\\,\\text{kg}$ ভর ও $2\\,\\text{m}$ ব্যাসার্ধের নিরেট চাকতির কেন্দ্রগামী লম্ব অক্ষের সাপেক্ষে জড়তার ভ্রামক কত? [AGRI GST স্ট্যান্ডার্ড]',
            ans: '$8\\,\\text{kg m}^2$',
            d: ['$16\\,\\text{kg m}^2$', '$4\\,\\text{kg m}^2$', '$32\\,\\text{kg m}^2$'],
            formula: 'চাকতি: $I = \\dfrac{1}{2}MR^2$',
            why: '$M=4\\,\\text{kg}$ ও $R=2\\,\\text{m}$ বসালে $\\frac{1}{2}\\times 4\\times 4 = 8\\,\\text{kg m}^2$।',
            step: '$I = \\dfrac{1}{2}\\times 4\\times 2^2 = 8\\,\\text{kg m}^2$',
          },
          {
            sig: 'i-dim-unit',
            q: 'জড়তার ভ্রামক ($I$)-এর SI একক ও মাত্রা কোনটি?',
            ans: '$\\text{kg m}^2$ ও $[ML^2]$',
            d: ['$\\text{kg m}$ ও $[ML]$', '$\\text{kg m}^2\\text{s}^{-1}$ ও $[ML^2T^{-1}]$', '$\\text{N}\\cdot\\text{m}$ ও $[ML^2T^{-2}]$'],
            formula: '$I = \\sum m r^2$',
            why: 'ভর ($\\text{kg}$) ও দূরত্বের বর্গের ($\\text{m}^2$) গুণফল হওয়ায় একক $\\text{kg m}^2$ এবং মাত্রা $[ML^2]$।',
            step: '$I = mr^2 \\implies$ একক $\\text{kg m}^2$, মাত্রা $[ML^2]$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `43-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: চক্রগতির ব্যাসার্ধ ($K = \\sqrt{I/M}$) ও সমান্তরাল-লম্ব অক্ষ উপপাদ্য',
      generate: (rng) => {
        const cases = [
          {
            sig: 'k-rod-end',
            q: '$l$ দৈর্ঘ্যের একটি সরু সুষম দণ্ডের এক প্রান্তগামী লম্ব অক্ষের সাপেক্ষে **চক্রগতির ব্যাসার্ধ ($K$)** কত?',
            ans: '$\\dfrac{l}{\\sqrt{3}}$',
            d: ['$\\dfrac{l}{3}$', '$\\dfrac{l}{\\sqrt{12}}$', '$\\dfrac{l}{2}$'],
            formula: '$K = \\sqrt{\\dfrac{I}{M}}$ এবং $I = \\dfrac{1}{3}Ml^2$',
            why: '$I/M = l^2/3$-এর বর্গমূল নিলে $K = l/\\sqrt{3}$ পাওয়া যায়।',
            step: '$K = \\sqrt{\\dfrac{1}{3}l^2} = \\dfrac{l}{\\sqrt{3}}$',
          },
          {
            sig: 'k-disc',
            q: '$R$ ব্যাসার্ধের নিরেট চাকতির কেন্দ্রগামী লম্ব অক্ষের সাপেক্ষে চক্রগতির ব্যাসার্ধ ($K$) কত?',
            ans: '$\\dfrac{R}{\\sqrt{2}}$',
            d: ['$\\dfrac{R}{2}$', '$R$', '$\\sqrt{2}R$'],
            formula: '$K = \\sqrt{\\dfrac{I}{M}} = \\sqrt{\\dfrac{\\frac{1}{2}MR^2}{M}}$',
            why: 'চাকতির $I = \\frac{1}{2}MR^2$ থেকে $M$ বাদ দিয়ে বর্গমূল নিলে $K = R/\\sqrt{2}$।',
            step: '$K = \\sqrt{\\dfrac{R^2}{2}} = \\dfrac{R}{\\sqrt{2}}$',
          },
          {
            sig: 'k-num-3',
            q: '$2\\,\\text{kg}$ ভরের কোনো বস্তুর জড়তার ভ্রামক $18\\,\\text{kg m}^2$ হলে এর চক্রগতির ব্যাসার্ধ কত?',
            ans: '$3\\,\\text{m}$',
            d: ['$9\\,\\text{m}$', '$6\\,\\text{m}$', '$4.5\\,\\text{m}$'],
            formula: '$K = \\sqrt{\\dfrac{I}{M}}$',
            why: '$I/M = 18/2 = 9$, যার বর্গমূল $3\\,\\text{m}$।',
            step: '$K = \\sqrt{\\dfrac{18}{2}} = \\sqrt{9} = 3\\,\\text{m}$',
          },
          {
            sig: 'parallel-sphere-tan',
            q: '$M$ ভর ও $R$ ব্যাসার্ধের নিরেট গোলকের কোনো **স্পর্শকের** সাপেক্ষে জড়তার ভ্রামক কত?',
            ans: '$\\dfrac{7}{5}MR^2$',
            d: ['$\\dfrac{2}{5}MR^2$', '$\\dfrac{5}{3}MR^2$', '$\\dfrac{3}{2}MR^2$'],
            formula: 'সমান্তরাল অক্ষ উপপাদ্য: $I = I_{\\text{cm}} + Md^2$',
            why: 'স্পর্শক ব্যাসের সমান্তরাল ও $d = R$ দূরে অবস্থিত; তাই $\\frac{2}{5}MR^2 + MR^2 = \\frac{7}{5}MR^2$।',
            step: '$I = \\dfrac{2}{5}MR^2 + MR^2 = \\dfrac{7}{5}MR^2$',
          },
          {
            sig: 'perp-axis-lamina',
            q: 'লম্ব অক্ষ উপপাদ্য ($I_z = I_x + I_y$) নিচের কোন ধরনের বস্তুর ক্ষেত্রে প্রযোজ্য?',
            ans: 'কেবল দ্বিমাত্রিক পাতলা পাত (Lamina)',
            d: ['যেকোনো ত্রিমাত্রিক নিরেট গোলক', 'যেকোনো সিলিন্ডার', 'সকল ঘনবস্তু'],
            formula: 'লম্ব অক্ষ উপপাদ্য: $I_z = I_x + I_y$ (শুধু দ্বিমাত্রিক পাত)',
            why: 'সমস্ত কণার $z = 0$ (একই সমতলে) থাকলেই কেবল $r^2 = x^2 + y^2$ থেকে $I_z = I_x + I_y$ প্রযোজ্য হয়।',
            step: 'লম্ব অক্ষ উপপাদ্য কেবল সমতল বা দ্বিমাত্রিক পাতলা পাতের জন্য প্রযোজ্য',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `43-f2-${c.sig}`,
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

  // #44: টর্ক (τ), কৌণিক ভরবেগ (L) ও ঘূর্ণন গতিশক্তি (১১টি ইউনিক MCQ)
  44: [
    {
      formulaLabel: 'সূত্র ১: টর্ক ($\\tau = rF\\sin\\theta = I\\alpha$) ও কৌণিক ভরবেগ ($L = I\\omega$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'tau-rf-sin30',
            q: 'ঘূর্ণন অক্ষ থেকে $2\\,\\text{m}$ দূরে অবস্থান ভেক্টরের সাথে $30^\\circ$ কোণে $10\\,\\text{N}$ বল প্রয়োগ করলে টর্ক কত?',
            ans: '$10\\,\\text{N}\\cdot\\text{m}$',
            d: ['$20\\,\\text{N}\\cdot\\text{m}$', '$10\\sqrt{3}\\,\\text{N}\\cdot\\text{m}$', '$5\\,\\text{N}\\cdot\\text{m}$'],
            formula: '$\\tau = rF\\sin\\theta$',
            why: '$\\sin 30^\\circ = \\frac{1}{2}$ বসালে $\\tau = 2\\times 10\\times 0.5 = 10\\,\\text{N}\\cdot\\text{m}$।',
            step: '$\\tau = 2\\times 10\\times\\sin 30^\\circ = 10\\,\\text{N}\\cdot\\text{m}$',
          },
          {
            sig: 'tau-ialpha-12',
            q: '$4\\,\\text{kg m}^2$ জড়তার ভ্রামকের একটি চাকায় $3\\,\\text{rad s}^{-2}$ কৌণিক ত্বরণ সৃষ্টি করতে কত টর্ক লাগবে?',
            ans: '$12\\,\\text{N}\\cdot\\text{m}$',
            d: ['$7\\,\\text{N}\\cdot\\text{m}$', '$1.33\\,\\text{N}\\cdot\\text{m}$', '$24\\,\\text{N}\\cdot\\text{m}$'],
            formula: '$\\tau = I\\alpha$',
            why: 'টর্ক হলো জড়তার ভ্রামক ও কৌণিক ত্বরণের গুণফল: $4\\times 3 = 12\\,\\text{N}\\cdot\\text{m}$।',
            step: '$\\tau = I\\alpha = 4\\times 3 = 12\\,\\text{N}\\cdot\\text{m}$',
          },
          {
            sig: 'l-iw-20',
            q: '$5\\,\\text{kg m}^2$ জড়তার ভ্রামকবিশিষ্ট বস্তু $4\\,\\text{rad s}^{-1}$ কৌণিক বেগে ঘুরলে এর কৌণিক ভরবেগ ($L$) কত?',
            ans: '$20\\,\\text{kg m}^2\\text{s}^{-1}$',
            d: ['$40\\,\\text{kg m}^2\\text{s}^{-1}$', '$10\\,\\text{kg m}^2\\text{s}^{-1}$', '$1.25\\,\\text{kg m}^2\\text{s}^{-1}$'],
            formula: '$L = I\\omega$',
            why: 'কৌণিক ভরবেগ $L = I\\omega = 5\\times 4 = 20\\,\\text{kg m}^2\\text{s}^{-1}$।',
            step: '$L = 5\\times 4 = 20\\,\\text{kg m}^2\\text{s}^{-1}$',
          },
          {
            sig: 'l-planck-match',
            q: 'কৌণিক ভরবেগ ($L$)-এর একক ($\\text{J}\\cdot\\text{s}$) ও মাত্রা ($[ML^2T^{-1}]$) নিচের কোন ধ্রুবকের সমান?',
            ans: 'প্ল্যাঙ্ক ধ্রুবক ($h$)',
            d: ['বোল্টজম্যান ধ্রুবক ($k$)', 'মহাকর্ষীয় ধ্রুবক ($G$)', 'মোলার গ্যাস ধ্রুবক ($R$)'],
            formula: '$[L] = [h] = [ML^2T^{-1}]$ (একক $\\text{J}\\cdot\\text{s}$)',
            why: '$E = hf \\implies h = E/f$-এর একক $\\text{J}\\cdot\\text{s}$, যা কৌণিক ভরবেগ $L$-এর একক ও মাত্রার হুবহু সমান।',
            step: 'কৌণিক ভরবেগ $L$ ও প্ল্যাঙ্ক ধ্রুবক $h$ উভয়ের একক $\\text{J}\\cdot\\text{s}$',
          },
          {
            sig: 'dldt-torque',
            q: 'কৌণিক ভরবেগের পরিবর্তনের হার ($\\dfrac{dL}{dt}$) নিচের কোন রাশির সমান?',
            ans: 'টর্ক ($\\tau$)',
            d: ['কৌণিক ত্বরণ ($\\alpha$)', 'জড়তার ভ্রামক ($I$)', 'ঘূর্ণন শক্তি ($E_r$)'],
            formula: '$\\tau = \\dfrac{dL}{dt}$',
            why: 'যেমন রৈখিক ভরবেগের পরিবর্তনের হার বল ($F = dp/dt$), তেমনি কৌণিক ভরবেগের পরিবর্তনের হার টর্ক।',
            step: '$\\dfrac{dL}{dt} = I\\dfrac{d\\omega}{dt} = I\\alpha = \\tau$',
          },
          {
            sig: 'l-conserve-double',
            q: 'বাহ্যিক টর্ক শূন্য থাকা অবস্থায় ঘূর্ণায়মান কোনো স্কেটার হাত গুটিয়ে জড়তার ভ্রামক অর্ধেক করলে তার কৌণিক বেগ কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['অর্ধেক', '$4$ গুণ', 'অপরিবর্তিত'],
            formula: '$I_1\\omega_1 = I_2\\omega_2$',
            why: '$L = I\\omega$ ধ্রুবক থাকায় $I$ অর্ধেক হলে $\\omega$ দ্বিগুণ হবে।',
            step: '$I\\omega_1 = \\dfrac{I}{2}\\omega_2 \\implies \\omega_2 = 2\\omega_1$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `44-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: ঘূর্ণন গতিশক্তি ($E_r = \\frac{1}{2}I\\omega^2 = \\frac{L^2}{2I}$) ও মাত্রা',
      generate: (rng) => {
        const cases = [
          {
            sig: 'er-iw2-50',
            q: '$4\\,\\text{kg m}^2$ জড়তার ভ্রামকের একটি বস্তু $5\\,\\text{rad s}^{-1}$ কৌণিক বেগে ঘুরলে এর ঘূর্ণন গতিশক্তি কত?',
            ans: '$50\\,\\text{J}$',
            d: ['$100\\,\\text{J}$', '$20\\,\\text{J}$', '$25\\,\\text{J}$'],
            formula: '$E_r = \\dfrac{1}{2}I\\omega^2$',
            why: '$\\frac{1}{2}\\times 4\\times 5^2 = 2\\times 25 = 50\\,\\text{J}$।',
            step: '$E_r = \\dfrac{1}{2}\\times 4\\times 25 = 50\\,\\text{J}$',
          },
          {
            sig: 'er-l2-2i-6',
            q: 'কোনো ঘূর্ণায়মান বস্তুর কৌণিক ভরবেগ $L = 6\\,\\text{J}\\cdot\\text{s}$ এবং জড়তার ভ্রামক $I = 3\\,\\text{kg m}^2$ হলে ঘূর্ণন গতিশক্তি কত?',
            ans: '$6\\,\\text{J}$',
            d: ['$12\\,\\text{J}$', '$18\\,\\text{J}$', '$3\\,\\text{J}$'],
            formula: '$E_r = \\dfrac{L^2}{2I}$',
            why: '$L^2 = 36$-কে $2I = 6$ দিয়ে ভাগ করলে $6\\,\\text{J}$ পাওয়া যায়।',
            step: '$E_r = \\dfrac{6^2}{2\\times 3} = \\dfrac{36}{6} = 6\\,\\text{J}$',
          },
          {
            sig: 'er-i-half-l-const',
            q: 'কৌণিক ভরবেগ ($L$) অপরিবর্তিত রেখে জড়তার ভ্রামক ($I$) অর্ধেক করলে ঘূর্ণন গতিশক্তি কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['অর্ধেক', '$4$ গুণ', 'অপরিবর্তিত'],
            formula: '$E_r = \\dfrac{L^2}{2I} \\implies E_r \\propto \\dfrac{1}{I}$ ($L$ ধ্রুবক)',
            why: '$L$ ধ্রুবক থাকলে ঘূর্ণন গতিশক্তি $I$-এর ব্যস্তানুপাতিক, তাই $I$ অর্ধেক হলে $E_r$ ২ গুণ হয়।',
            step: '$E_r \\propto \\dfrac{1}{I} \\implies I$ অর্ধেক হলে $E_r$ হবে $2$ গুণ',
          },
          {
            sig: 'er-unit-w',
            q: 'একক কৌণিক বেগে ($\\omega = 1\\,\\text{rad s}^{-1}$) ঘূর্ণায়মান কোনো বস্তুর ঘূর্ণন গতিশক্তি $15\\,\\text{J}$ হলে এর জড়তার ভ্রামক কত?',
            ans: '$30\\,\\text{kg m}^2$',
            d: ['$15\\,\\text{kg m}^2$', '$7.5\\,\\text{kg m}^2$', '$60\\,\\text{kg m}^2$'],
            formula: '$E_r = \\dfrac{1}{2}I(1)^2 \\implies I = 2E_r$',
            why: 'একক কৌণিক বেগে জড়তার ভ্রামক ঘূর্ণন গতিশক্তির দ্বিগুণ ($2\\times 15 = 30\\,\\text{kg m}^2$)।',
            step: '$I = 2E_r = 2\\times 15 = 30\\,\\text{kg m}^2$',
          },
          {
            sig: 'tau-work-dim',
            q: 'টর্ক ($\\tau$)-এর মাত্রা $[ML^2T^{-2}]$ নিচের কোন স্কেলার রাশির মাত্রার সাথে মিলে যায়?',
            ans: 'কাজ ও শক্তি',
            d: ['ক্ষমতা', 'ভরবেগ', 'চাপ'],
            formula: '$[\\tau] = [r][F] = [L][MLT^{-2}] = [ML^2T^{-2}]$',
            why: 'টর্ক এবং কাজ উভয়েরই মাত্রা $[ML^2T^{-2}]$, যদিও টর্ক ভেক্টর এবং কাজ স্কেলার রাশি।',
            step: 'টর্ক ও কাজ উভয়েরই মাত্রা $[ML^2T^{-2}]$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `44-f2-${c.sig}`,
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

  // #45: ভরবেগের সংরক্ষণ, বন্দুকের পশ্চাৎ বেগ ও সংঘর্ষ (১১টি ইউনিক MCQ)
  45: [
    {
      formulaLabel: 'সূত্র ১: বন্দুকের পশ্চাৎ বেগ ($V = -mv/M$) ও রকেট নীতি',
      generate: (rng) => {
        const cases = [
          {
            sig: 'recoil-2',
            q: '$3\\,\\text{kg}$ ভরের বন্দুক থেকে $20\\,\\text{g}$ ভরের গুলি $300\\,\\text{m s}^{-1}$ বেগে ছোড়া হলে বন্দুকের পশ্চাৎ বেগের মান কত?',
            ans: '$2\\,\\text{m s}^{-1}$',
            d: ['$2000\\,\\text{m s}^{-1}$', '$6\\,\\text{m s}^{-1}$', '$0.5\\,\\text{m s}^{-1}$'],
            formula: '$|V| = \\dfrac{mv}{M}$',
            why: '$m = 20\\,\\text{g} = 0.02\\,\\text{kg}$ বসালে $|V| = \\frac{0.02\\times 300}{3} = 2\\,\\text{m s}^{-1}$।',
            step: '$|V| = \\dfrac{0.02\\times 300}{3} = \\dfrac{6}{3} = 2\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'recoil-1',
            q: '$4\\,\\text{kg}$ ভরের রাইফেল থেকে $10\\,\\text{g}$ ভরের গুলি $400\\,\\text{m s}^{-1}$ বেগে বের হলে রাইফেলের পশ্চাৎ বেগ কত?',
            ans: '$1\\,\\text{m s}^{-1}$',
            d: ['$4\\,\\text{m s}^{-1}$', '$10\\,\\text{m s}^{-1}$', '$0.4\\,\\text{m s}^{-1}$'],
            formula: '$|V| = \\dfrac{mv}{M}$',
            why: '$m = 0.01\\,\\text{kg}$ বসালে $mv = 4\\,\\text{kg m s}^{-1}$; একে $M = 4\\,\\text{kg}$ দিয়ে ভাগ করলে $1\\,\\text{m s}^{-1}$।',
            step: '$|V| = \\dfrac{0.01\\times 400}{4} = 1\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'recoil-5',
            q: '$2\\,\\text{kg}$ ভরের বন্দুক থেকে $50\\,\\text{g}$ ভরের গুলি $200\\,\\text{m s}^{-1}$ বেগে ছোড়া হলে পশ্চাৎ বেগ কত?',
            ans: '$5\\,\\text{m s}^{-1}$',
            d: ['$10\\,\\text{m s}^{-1}$', '$2.5\\,\\text{m s}^{-1}$', '$50\\,\\text{m s}^{-1}$'],
            formula: '$|V| = \\dfrac{mv}{M}$',
            why: '$m = 0.05\\,\\text{kg}$ এবং $mv = 0.05\\times 200 = 10$; $M = 2\\,\\text{kg}$ দিয়ে ভাগ করলে $5\\,\\text{m s}^{-1}$।',
            step: '$|V| = \\dfrac{0.05\\times 200}{2} = \\dfrac{10}{2} = 5\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'ke-ratio-gun-bullet',
            q: 'বন্দুক থেকে গুলি ছোড়ার পর গুলি ও বন্দুকের গতিশক্তির অনুপাত ($E_{\\text{bullet}} : E_{\\text{gun}}$) কোনটির সমান?',
            ans: '$M : m$ (বন্দুকের ভর : গুলির ভর)',
            d: ['$m : M$', '$1 : 1$', '$M^2 : m^2$'],
            formula: '$E_k = \\dfrac{p^2}{2m} \\implies \\dfrac{E_b}{E_g} = \\dfrac{M}{m}$',
            why: 'উভয়ের ভরবেগের মান $p$ সমান হওয়ায় গতিশক্তি ভরের ব্যস্তানুপাতিক; তাই হালকা গুলির গতিশক্তি বেশি।',
            step: '$p$ সমান $\\implies E_b : E_g = M : m$',
          },
          {
            sig: 'rocket-law',
            q: 'মহাশূন্যে রকেটের গতি নিচের কোন সংরক্ষণ নীতির ওপর প্রতিষ্ঠিত?',
            ans: 'রৈখিক ভরবেগের সংরক্ষণ নীতি',
            d: ['শক্তির সংরক্ষণ নীতি', 'কৌণিক ভরবেগের সংরক্ষণ নীতি', 'চার্জের সংরক্ষণ নীতি'],
            formula: '$F = v_r \\dfrac{dm}{dt}$ (ভরবেগের সংরক্ষণ)',
            why: 'গ্যাস পেছন দিকে নির্গত হয়ে যে ভরবেগ লাভ করে, সমান ও বিপরীত ভরবেগ রকেটকে সামনে এগিয়ে নেয়।',
            step: 'রকেটের গতি রৈখিক ভরবেগের সংরক্ষণ নীতি মেনে চলে',
          },
          {
            sig: 'rocket-thrust-2000',
            q: 'একটি রকেট থেকে $1000\\,\\text{m s}^{-1}$ আপেক্ষিক বেগে প্রতি সেকেন্ডে $2\\,\\text{kg}$ গ্যাস নির্গত হলে রকেটের ওপর ঊর্ধ্বমুখী ধাক্কা কত?',
            ans: '$2000\\,\\text{N}$',
            d: ['$500\\,\\text{N}$', '$1000\\,\\text{N}$', '$4000\\,\\text{N}$'],
            formula: '$F = v_r \\dfrac{dm}{dt}$',
            why: 'গ্যাসের আপেক্ষিক বেগ ও ভর নির্গমনের হারের গুণফলই রকেটের ধাক্কা: $1000\\times 2 = 2000\\,\\text{N}$।',
            step: '$F = 1000\\times 2 = 2000\\,\\text{N}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `45-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: স্থিতিস্থাপক ও অস্থিতিস্থাপক সংঘর্ষ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'inelastic-conserve',
            q: 'অস্থিতিস্থাপক সংঘর্ষে নিচের কোনটি সংরক্ষিত থাকে এবং কোনটি সংরক্ষিত থাকে না?',
            ans: 'ভরবেগ সংরক্ষিত থাকে, কিন্তু গতিশক্তি কমে যায়',
            d: ['গতিশক্তি সংরক্ষিত থাকে, ভরবেগ নয়', 'ভরবেগ ও গতিশক্তি উভয়ই সংরক্ষিত থাকে', 'কোনোটিই সংরক্ষিত থাকে না'],
            formula: 'অস্থিতিস্থাপক সংঘর্ষ: $\\Delta p = 0, \\; \\Delta E_k < 0$',
            why: 'অস্থিতিস্থাপক সংঘর্ষে তাপ ও শব্দে কিছু শক্তি ব্যয় হওয়ায় গতিশক্তি কমে, তবে বাহ্যিক বল না থাকায় ভরবেগ সংরক্ষিত থাকে।',
            step: 'ভরবেগ সংরক্ষিত কিন্তু গতিশক্তি অসংরক্ষিত',
          },
          {
            sig: 'elastic-equal-swap',
            q: 'সমান ভরের দুটি বস্তুর মধ্যে একমাত্রিক স্থিতিস্থাপক সংঘর্ষে ১ম বস্তু $8\\,\\text{m s}^{-1}$ বেগে স্থির ২য় বস্তুকে ধাক্কা দিলে সংঘর্ষের পর তাদের বেগ কত হবে?',
            ans: '$v_1 = 0, \\; v_2 = 8\\,\\text{m s}^{-1}$',
            d: ['$v_1 = 4, \\; v_2 = 4\\,\\text{m s}^{-1}$', '$v_1 = 8, \\; v_2 = 0$', '$v_1 = -8, \\; v_2 = 8\\,\\text{m s}^{-1}$'],
            formula: '$m_1 = m_2$ স্থিতিস্থাপক সংঘর্ষে বেগ অদলবদল হয়',
            why: 'সমান ভরের স্থিতিস্থাপক মুখোমুখি সংঘর্ষে ১ম বস্তু স্থির হয়ে যায় এবং নিজের সম্পূর্ণ বেগ ২য় বস্তুকে দিয়ে দেয়।',
            step: 'বেগ বিনিময়: $v_1 = u_2 = 0$, $v_2 = u_1 = 8\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'stick-together-2',
            q: '$2\\,\\text{kg}$ ভরের বস্তু $6\\,\\text{m s}^{-1}$ বেগে স্থির $4\\,\\text{kg}$ ভরের বস্তুকে ধাক্কা দিয়ে একত্রে মিলিত হয়ে চললে মিলিত বেগ কত?',
            ans: '$2\\,\\text{m s}^{-1}$',
            d: ['$3\\,\\text{m s}^{-1}$', '$4\\,\\text{m s}^{-1}$', '$1.5\\,\\text{m s}^{-1}$'],
            formula: '$v = \\dfrac{m_1u_1 + m_2u_2}{m_1 + m_2}$',
            why: 'মোট আদি ভরবেগ $2\\times 6 = 12$-কে মোট ভর $2+4 = 6\\,\\text{kg}$ দিয়ে ভাগ করলে $2\\,\\text{m s}^{-1}$।',
            step: '$v = \\dfrac{2\\times 6 + 0}{2 + 4} = \\dfrac{12}{6} = 2\\,\\text{m s}^{-1}$',
          },
          {
            sig: 'restitution-e',
            q: 'পূর্ণ স্থিতিস্থাপক এবং পূর্ণ অস্থিতিস্থাপক সংঘর্ষের প্রত্যয়নী গুণাঙ্ক ($e$)-এর মান যথাক্রমে কত?',
            ans: '$1$ এবং $0$',
            d: ['$0$ এবং $1$', '$\\infty$ এবং $0$', '$1$ এবং $-1$'],
            formula: 'পূর্ণ স্থিতিস্থাপক: $e = 1$; পূর্ণ অস্থিতিস্থাপক: $e = 0$',
            why: 'স্থিতিস্থাপক সংঘর্ষে আপেক্ষিক অপসারণ ও আগমন বেগ সমান বলে $e = 1$; মিলিত হয়ে গেলে $e = 0$।',
            step: 'স্থিতিস্থাপক $e = 1$, অস্থিতিস্থাপক $e = 0$',
          },
          {
            sig: 'stick-opp-2',
            q: '$3\\,\\text{kg}$ ভরের বস্তু ডানদিকে $4\\,\\text{m s}^{-1}$ এবং $2\\,\\text{kg}$ ভরের বস্তু বামদিকে $1\\,\\text{m s}^{-1}$ বেগে এসে মিলিত হলে মিলিত বেগ কত?',
            ans: '$2\\,\\text{m s}^{-1}$ (ডানদিকে)',
            d: ['$2.8\\,\\text{m s}^{-1}$', '$1\\,\\text{m s}^{-1}$', '$3\\,\\text{m s}^{-1}$'],
            formula: '$v = \\dfrac{m_1u_1 + m_2u_2}{m_1 + m_2}$',
            why: 'বিপরীত দিকের বেগ ঋণাত্মক ($u_2 = -1$); ফলে $\\frac{3(4) + 2(-1)}{3+2} = \\frac{10}{5} = 2\\,\\text{m s}^{-1}$।',
            step: '$v = \\dfrac{12 - 2}{5} = 2\\,\\text{m s}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `45-f2-${c.sig}`,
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
