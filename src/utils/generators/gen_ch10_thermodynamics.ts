import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ১০: তাপগতিবিদ্যা (#51–#55) — জবি 'ক' ও কৃষি গুচ্ছের সেলফ-সাফিশিয়েন্ট MCQ জেনারেটর
export const GEN_CH10_THERMODYNAMICS: Record<number, SubFormulaGenerator[]> = {
  // #51: তাপমাত্রা স্কেল রূপান্তর, তাপমাত্রার পরিবর্তন ও ত্রুটিপূর্ণ থার্মোমিটার (১১টি ইউনিক MCQ)
  51: [
    {
      formulaLabel: 'সূত্র ১: স্কেল রূপান্তর ($C/5 = (F-32)/9$), স্থির পাঠ ও ত্রুটিপূর্ণ থার্মোমিটার',
      generate: (rng) => {
        const cases = [
          {
            sig: 'f-eq-3c-agri24',
            q: 'কোন তাপমাত্রায় ফারেনহাইট স্কেলের পাঠ সেলসিয়াস স্কেলের পাঠের **তিনগুণ** ($F = 3C$) হয়? [AGRI GST 24-25]',
            ans: '$80^\\circ\\text{F}$',
            d: ['$320^\\circ\\text{F}$', '$-40^\\circ\\text{F}$', '$160^\\circ\\text{F}$'],
            formula: '$\\dfrac{C}{5} = \\dfrac{3C - 32}{9}$',
            why: '$9C = 15C - 160 \\implies C = \\frac{80}{3}^\\circ\\text{C}$, ফলে ফারেনহাইট পাঠ $F = 3C = 80^\\circ\\text{F}$।',
            step: '$6C = 160 \\implies C = \\dfrac{80}{3}^\\circ\\text{C} \\implies F = 80^\\circ\\text{F}$',
          },
          {
            sig: 'c-eq-f-minus40',
            q: 'কোন তাপমাত্রায় সেলসিয়াস এবং ফারেনহাইট স্কেলে একই পাঠ পাওয়া যায়?',
            ans: '$-40^\\circ$',
            d: ['$40^\\circ$', '$-273^\\circ$', '$0^\\circ$'],
            formula: '$\\dfrac{x}{5} = \\dfrac{x - 32}{9} \\implies 4x = -160$',
            why: 'উভয় স্কেলে $x$ বসিয়ে সমাধান করলে $x = -40^\\circ$ পাওয়া যায়।',
            step: '$9x = 5x - 160 \\implies x = -40^\\circ$',
          },
          {
            sig: 'f-eq-2c-320',
            q: 'কোন তাপমাত্রায় ফারেনহাইট স্কেলের পাঠ সেলসিয়াস স্কেলের পাঠের **দ্বিগুণ** ($F = 2C$) হয়?',
            ans: '$320^\\circ\\text{F}$ ($160^\\circ\\text{C}$)',
            d: ['$80^\\circ\\text{F}$', '$160^\\circ\\text{F}$', '$-40^\\circ\\text{F}$'],
            formula: '$\\dfrac{C}{5} = \\dfrac{2C - 32}{9}$',
            why: '$9C = 10C - 160 \\implies C = 160^\\circ\\text{C}$, তাই ফারেনহাইট পাঠ $F = 2C = 320^\\circ\\text{F}$।',
            step: '$C = 160^\\circ\\text{C} \\implies F = 320^\\circ\\text{F}$',
          },
          {
            sig: 'f-eq-k-574',
            q: 'কোন তাপমাত্রায় ফারেনহাইট ও কেলভিন স্কেলে একই পাঠ পাওয়া যায়?',
            ans: '$574.25^\\circ$',
            d: ['$-40^\\circ$', '$320^\\circ$', '$273.16^\\circ$'],
            formula: '$\\dfrac{x - 32}{9} = \\dfrac{x - 273}{5}$',
            why: '$5x - 160 = 9x - 2457 \\implies 4x = 2297 \\implies x = 574.25^\\circ$।',
            step: '$4x = 2297 \\implies x = 574.25^\\circ$',
          },
          {
            sig: 'body-temp-37',
            q: 'সুস্থ মানুষের দেহের স্বাভাবিক তাপমাত্রা $98.6^\\circ\\text{F}$ সেলসিয়াস স্কেলে কত?',
            ans: '$37^\\circ\\text{C}$',
            d: ['$36^\\circ\\text{C}$', '$38^\\circ\\text{C}$', '$35^\\circ\\text{C}$'],
            formula: '$C = \\dfrac{5}{9}(F - 32)$',
            why: '$98.6 - 32 = 66.6$; একে $9$ দিয়ে ভাগ করলে $7.4$ এবং $5$ দিয়ে গুণ করলে $37^\\circ\\text{C}$।',
            step: '$C = \\dfrac{5}{9}(98.6 - 32) = 5\\times 7.4 = 37^\\circ\\text{C}$',
          },
          {
            sig: 'faulty-thermo-50',
            q: 'একটি ত্রুটিপূর্ণ থার্মোমিটারের বরফবিন্দু $2^\\circ$ এবং বাষ্পবিন্দু $98^\\circ$। থার্মোমিটারটি $50^\\circ$ পাঠ দিলে প্রকৃত তাপমাত্রা সেলসিয়াস স্কেলে কত?',
            ans: '$50^\\circ\\text{C}$',
            d: ['$48^\\circ\\text{C}$', '$52^\\circ\\text{C}$', '$49^\\circ\\text{C}$'],
            formula: '$\\dfrac{C}{100} = \\dfrac{X - X_{\\text{ice}}}{X_{\\text{steam}} - X_{\\text{ice}}}$',
            why: '$\\frac{50 - 2}{98 - 2} = \\frac{48}{96} = \\frac{1}{2}$, ফলে $C = \\frac{1}{2}\\times 100 = 50^\\circ\\text{C}$।',
            step: '$C = \\dfrac{50 - 2}{98 - 2}\\times 100 = \\dfrac{48}{96}\\times 100 = 50^\\circ\\text{C}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `51-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: তাপমাত্রার পরিবর্তন ($\\Delta F = 1.8\\,\\Delta C, \\; \\Delta K = \\Delta C$) ও ত্রৈধ বিন্দু',
      generate: (rng) => {
        const cases = [
          {
            sig: 'delta-f-117-agri21',
            q: 'কোনো বস্তুর তাপমাত্রা $100^\\circ\\text{C}$ থেকে কমে $35^\\circ\\text{C}$ হলে ফারেনহাইট স্কেলে তাপমাত্রার পরিবর্তন কত? [AGRI GST 21-22]',
            ans: '$117^\\circ\\text{F}$',
            d: ['$149^\\circ\\text{F}$', '$65^\\circ\\text{F}$', '$36^\\circ\\text{F}$'],
            formula: '$\\Delta F = 1.8\\,\\Delta C$',
            why: 'তাপমাত্রার পার্থক্য $\\Delta C = 65^\\circ\\text{C}$; পরিবর্তনের ক্ষেত্রে $+32$ যোগ হয় না, সরাসরি $1.8\\times 65 = 117^\\circ\\text{F}$।',
            step: '$\\Delta C = 65^\\circ\\text{C} \\implies \\Delta F = 1.8\\times 65 = 117^\\circ\\text{F}$',
          },
          {
            sig: 'delta-c20-f36',
            q: 'কোনো বস্তুর তাপমাত্রা $20^\\circ\\text{C}$ বৃদ্ধি করলে ফারেনহাইট স্কেলে তাপমাত্রা কত বৃদ্ধি পাবে?',
            ans: '$36^\\circ\\text{F}$',
            d: ['$68^\\circ\\text{F}$', '$20^\\circ\\text{F}$', '$52^\\circ\\text{F}$'],
            formula: '$\\Delta F = 1.8\\,\\Delta C$',
            why: 'এখানে বৃদ্ধি ($\\Delta C$) চাওয়া হয়েছে, নির্দিষ্ট তাপমাত্রা নয়; তাই $1.8\\times 20 = 36^\\circ\\text{F}$ ($68^\\circ\\text{F}$ ফাঁদ!)।',
            step: '$\\Delta F = 1.8\\times 20 = 36^\\circ\\text{F}$',
          },
          {
            sig: 'delta-f45-c25',
            q: 'ফারেনহাইট স্কেলে তাপমাত্রার পার্থক্য $45^\\circ\\text{F}$ হলে সেলসিয়াস স্কেলে পার্থক্য কত?',
            ans: '$25^\\circ\\text{C}$',
            d: ['$7.2^\\circ\\text{C}$', '$81^\\circ\\text{C}$', '$45^\\circ\\text{C}$'],
            formula: '$\\Delta C = \\dfrac{5}{9}\\,\\Delta F = \\dfrac{\\Delta F}{1.8}$',
            why: '$45$-কে $9$ দিয়ে ভাগ করলে $5$ এবং $5$ দিয়ে গুণ করলে $25^\\circ\\text{C}$।',
            step: '$\\Delta C = \\dfrac{5}{9}\\times 45 = 25^\\circ\\text{C}$',
          },
          {
            sig: 'delta-c30-k30',
            q: 'একটি বস্তুর তাপমাত্রা $30^\\circ\\text{C}$ বৃদ্ধি করলে কেলভিন স্কেলে তাপমাত্রা কত বৃদ্ধি পাবে?',
            ans: '$30\\,\\text{K}$',
            d: ['$303\\,\\text{K}$', '$54\\,\\text{K}$', '$243\\,\\text{K}$'],
            formula: '$\\Delta K = \\Delta C$',
            why: 'সেলসিয়াস ও কেলভিন উভয় স্কেলে ১ ঘরের মান সমান, তাই পার্থক্য সবসময় সমান ($30\\,\\text{K}$, ভুলেও $+273$ করবে না!)।',
            step: '$\\Delta K = \\Delta C = 30\\,\\text{K}$',
          },
          {
            sig: 'triple-point',
            q: 'পানির ত্রৈধ বিন্দুর (Triple Point) তাপমাত্রা কেলভিন স্কেলে কত?',
            ans: '$273.16\\,\\text{K}$',
            d: ['$273\\,\\text{K}$', '$0\\,\\text{K}$', '$373.16\\,\\text{K}$'],
            formula: 'পানির ত্রৈধ বিন্দু $= 273.16\\,\\text{K}$ ($0.01^\\circ\\text{C}$)',
            why: 'এই নির্দিষ্ট তাপমাত্রা ও চাপে পানির কঠিন, তরল ও বাষ্পীয় তিন দশাই সাম্যাবস্থায় থাকে।',
            step: 'পানির ত্রৈধ বিন্দু $= 273.16\\,\\text{K}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `51-f2-${c.sig}`,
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

  // #52: তাপগতিবিদ্যার ১ম সূত্র, সমোষ্ণ বনাম রুদ্ধতাপীয় ও γ-এর মান (১১টি ইউনিক MCQ)
  52: [
    {
      formulaLabel: 'সূত্র ১: রুদ্ধতাপীয় সমীকরণ, ঢাল ও ১ম সূত্র',
      generate: (rng) => {
        const cases = [
          {
            sig: 'adiabatic-eq-jnu25',
            q: 'রুদ্ধতাপীয় প্রক্রিয়ার ক্ষেত্রে তাপমাত্রা ($T$) ও আয়তনের ($V$) সঠিক সম্পর্ক কোনটি? [JnU A 25-26]',
            ans: '$TV^{\\gamma-1} = \\text{ধ্রুবক}$',
            d: ['$TV^\\gamma = \\text{ধ্রুবক}$', '$PV^{\\gamma-1} = \\text{ধ্রুবক}$', '$TP^{\\gamma-1} = \\text{ধ্রুবক}$'],
            formula: '$PV^\\gamma = \\text{ধ্রুবক}$ এবং $TV^{\\gamma-1} = \\text{ধ্রুবক}$',
            why: '$PV^\\gamma = \\text{ধ্রুবক}$-এ $P = nRT/V$ বসালে $V$-এর ঘাত $\\gamma - 1$ হয়ে যায়।',
            step: '$PV^\\gamma = \\text{ধ্রুবক} \\implies TV^{\\gamma-1} = \\text{ধ্রুবক}$',
          },
          {
            sig: 'adiabatic-slope',
            q: '$P$–$V$ লেখচিত্রে রুদ্ধতাপীয় রেখার ঢাল সমোষ্ণ রেখার ঢালের কত গুণ?',
            ans: '$\\gamma$ গুণ',
            d: ['$\\dfrac{1}{\\gamma}$ গুণ', 'সমান', '$\\gamma^2$ গুণ'],
            formula: 'রুদ্ধতাপীয় ঢাল $= -\\gamma\\dfrac{P}{V} = \\gamma \\times (\\text{সমোষ্ণ ঢাল})$',
            why: '$\\gamma > 1$ হওয়ায় রুদ্ধতাপীয় লেখ সর্বদা সমোষ্ণ লেখের তুলনায় $\\gamma$ গুণ বেশি খাড়া হয়।',
            step: 'রুদ্ধতাপীয় ঢাল / সমোষ্ণ ঢাল $= \\gamma$',
          },
          {
            sig: 'first-law-conservation',
            q: 'তাপগতিবিদ্যার প্রথম সূত্র ($dQ = dU + dW$) কোন ভৌত সংরক্ষণ নীতির বিবৃতি?',
            ans: 'শক্তির সংরক্ষণ নীতি',
            d: ['ভরবেগের সংরক্ষণ নীতি', 'ভরের সংরক্ষণ নীতি', 'এনট্রপির সংরক্ষণ নীতি'],
            formula: '$dQ = dU + dW$',
            why: 'তাপ ও কাজ পরস্পর রূপান্তরযোগ্য শক্তি; সরবরাহকৃত তাপ অন্তঃস্থ শক্তি বৃদ্ধি ও বাহ্যিক কাজের যোগফলের সমান।',
            step: 'তাপগতিবিদ্যার ১ম সূত্র = শক্তির সংরক্ষণ নীতি',
          },
          {
            sig: 'isothermal-du-zero',
            q: 'আদর্শ গ্যাসের **সমোষ্ণ (Isothermal)** প্রক্রিয়ায় কোন রাশিটির পরিবর্তন শূন্য হয়?',
            ans: 'অন্তঃস্থ শক্তি ($dU = 0$)',
            d: ['কৃতকাজ ($dW = 0$)', 'তাপ বিনিময় ($dQ = 0$)', 'আয়তন ($dV = 0$)'],
            formula: 'সমোষ্ণ ($dT=0$) $\\implies dU = 0 \\implies dQ = dW$',
            why: 'আদর্শ গ্যাসের অন্তঃস্থ শক্তি কেবল তাপমাত্রার ওপর নির্ভর করে; $T$ স্থির থাকলে $dU = 0$।',
            step: '$dT = 0 \\implies dU = 0 \\implies dQ = dW$',
          },
          {
            sig: 'adiabatic-expansion-cool',
            q: 'রুদ্ধতাপীয় প্রসারণে (Adiabatic Expansion) গ্যাসের তাপমাত্রার কী পরিবর্তন ঘটে?',
            ans: 'তাপমাত্রা হ্রাস পায় (গ্যাস শীতল হয়)',
            d: ['তাপমাত্রা বৃদ্ধি পায়', 'তাপমাত্রা স্থির থাকে', 'অন্তঃস্থ শক্তি বৃদ্ধি পায়'],
            formula: '$dQ = 0 \\implies dU = -dW$',
            why: 'বাইরে থেকে তাপ প্রবেশ না করায় প্রসারণের কাজ গ্যাস নিজের অন্তঃস্থ শক্তি খরচ করে সম্পন্ন করে, তাই তাপমাত্রা কমে।',
            step: 'রুদ্ধতাপীয় প্রসারণ ($dW > 0$) $\\implies dU < 0 \\implies$ তাপমাত্রা কমে',
          },
          {
            sig: 'first-law-num-300',
            q: 'কোনো তাপগতীয় সিস্টেমে $500\\,\\text{J}$ তাপ সরবরাহ করায় সিস্টেমটি $200\\,\\text{J}$ বাহ্যিক কাজ সম্পাদন করল। অন্তঃস্থ শক্তির পরিবর্তন কত?',
            ans: '$300\\,\\text{J}$',
            d: ['$700\\,\\text{J}$', '$-300\\,\\text{J}$', '$200\\,\\text{J}$'],
            formula: '$\\Delta U = \\Delta Q - \\Delta W$',
            why: '$\\Delta Q = 500\\,\\text{J}$ থেকে কাজ $\\Delta W = 200\\,\\text{J}$ বাদ দিলে অন্তঃস্থ শক্তি বৃদ্ধি $300\\,\\text{J}$।',
            step: '$\\Delta U = 500 - 200 = 300\\,\\text{J}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `52-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: বিভিন্ন গ্যাসের $\\gamma$-এর মান ও সমআয়তন প্রক্রিয়া',
      generate: (rng) => {
        const cases = [
          {
            sig: 'gamma-ne-agri21',
            q: 'নিয়ন ($\\text{Ne}$) গ্যাসের ক্ষেত্রে $\\gamma = C_p/C_v$-এর মান কত? [AGRI GST 21-22]',
            ans: '$1.67$',
            d: ['$1.40$', '$1.33$', '$1.20$'],
            formula: 'একপরমাণুক গ্যাস ($f=3$): $\\gamma = 1 + \\dfrac{2}{3} = 1.67$',
            why: 'নিয়ন ($\\text{Ne}$) একটি একপরমাণুক নিষ্ক্রিয় গ্যাস, তাই এর $\\gamma = 5/3 \\approx 1.67$।',
            step: 'একপরমাণুক গ্যাসের $\\gamma = \\dfrac{5}{3} = 1.67$',
          },
          {
            sig: 'gamma-diatomic',
            q: 'দ্বিপরমাণুক গ্যাস (যেমন $\\text{O}_2, \\text{N}_2, \\text{H}_2$)-এর জন্য $\\gamma$-এর মান কত?',
            ans: '$1.40$',
            d: ['$1.67$', '$1.33$', '$1.50$'],
            formula: 'দ্বিপরমাণুক গ্যাস ($f=5$): $\\gamma = 1 + \\dfrac{2}{5} = 1.40$',
            why: 'দ্বিপরমাণুক গ্যাসের স্বাধীনতার মাত্রা $f = 5$, তাই $\\gamma = 7/5 = 1.40$।',
            step: '$\\gamma = \\dfrac{7}{5} = 1.40$',
          },
          {
            sig: 'gamma-polyatomic',
            q: 'বহুপরমাণুক গ্যাস (যেমন $\\text{CO}_2, \\text{CH}_4$)-এর জন্য $\\gamma$-এর মান কত?',
            ans: '$1.33$',
            d: ['$1.67$', '$1.40$', '$1.80$'],
            formula: 'বহুপরমাণুক গ্যাস ($f=6$): $\\gamma = 1 + \\dfrac{2}{6} = 1.33$',
            why: '$f = 6$ বসালে $\\gamma = 8/6 = 4/3 \\approx 1.33$।',
            step: '$\\gamma = \\dfrac{4}{3} \\approx 1.33$',
          },
          {
            sig: 'gamma-dof-formula',
            q: 'কোনো গ্যাসের স্বাধীনতার মাত্রা $f$ হলে $\\gamma$-এর সাথে এর সম্পর্ক কোনটি?',
            ans: '$\\gamma = 1 + \\dfrac{2}{f}$',
            d: ['$\\gamma = 1 + \\dfrac{f}{2}$', '$\\gamma = \\dfrac{2}{f}$', '$\\gamma = 1 - \\dfrac{2}{f}$'],
            formula: '$\\gamma = 1 + \\dfrac{2}{f}$',
            why: '$C_v = \\frac{f}{2}R$ ও $C_p = (\\frac{f}{2}+1)R$ অনুপাত নিলে $\\gamma = 1 + \\frac{2}{f}$ পাওয়া যায়।',
            step: '$\\gamma = \\dfrac{C_p}{C_v} = 1 + \\dfrac{2}{f}$',
          },
          {
            sig: 'isochoric-dw-zero',
            q: 'সমআয়তন (Isochoric) প্রক্রিয়ায় নিচের কোন শর্তটি সত্য?',
            ans: '$dW = 0$ এবং $dQ = dU$',
            d: ['$dU = 0$ এবং $dQ = dW$', '$dQ = 0$ এবং $dW = -dU$', '$dP = 0$'],
            formula: 'সমআয়তন ($dV = 0$) $\\implies dW = P\\,dV = 0 \\implies dQ = dU$',
            why: 'আয়তনের পরিবর্তন শূন্য হলে কোনো যান্ত্রিক কাজ হয় না ($dW=0$), ফলে সম্পূর্ণ তাপ অন্তঃস্থ শক্তি বাড়ায়।',
            step: '$dV = 0 \\implies dW = 0 \\implies dQ = dU$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `52-f2-${c.sig}`,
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

  // #53: কার্নো ইঞ্জিনের দক্ষতা ও তাপমাত্রা পরিবর্তন (১১টি ইউনিক MCQ)
  53: [
    {
      formulaLabel: 'সূত্র ১: কার্নো দক্ষতা $\\eta = (1 - T_2/T_1)\\times 100\\%$ (কেলভিনে)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'carnot-50pct',
            q: 'একটি কার্নো ইঞ্জিন $327^\\circ\\text{C}$ এবং $27^\\circ\\text{C}$ তাপমাত্রার মধ্যে কাজ করলে এর দক্ষতা কত?',
            ans: '$50\\%$',
            d: ['$91.7\\%$', '$25\\%$', '$60\\%$'],
            formula: '$\\eta = \\left(1 - \\dfrac{T_2}{T_1}\\right)\\times 100\\%$',
            why: 'কেলভিনে $T_1 = 600\\,\\text{K}$ এবং $T_2 = 300\\,\\text{K}$; তাই $(1 - 300/600)\\times 100\\% = 50\\%$।',
            step: '$T_1 = 600\\,\\text{K}, \\; T_2 = 300\\,\\text{K} \\implies \\eta = 50\\%$',
          },
          {
            sig: 'carnot-25pct',
            q: '$127^\\circ\\text{C}$ ও $27^\\circ\\text{C}$ তাপমাত্রার মধ্যে কার্যরত কার্নো ইঞ্জিনের কর্মদক্ষতা কত?',
            ans: '$25\\%$',
            d: ['$75\\%$', '$40\\%$', '$78.7\\%$'],
            formula: '$\\eta = \\left(1 - \\dfrac{T_2}{T_1}\\right)\\times 100\\%$',
            why: '$T_1 = 400\\,\\text{K}, T_2 = 300\\,\\text{K} \\implies (1 - 3/4)\\times 100\\% = 25\\%$।',
            step: '$\\eta = \\left(1 - \\dfrac{300}{400}\\right)\\times 100\\% = 25\\%$',
          },
          {
            sig: 'carnot-40pct',
            q: '$227^\\circ\\text{C}$ এবং $27^\\circ\\text{C}$ তাপমাত্রার মধ্যে কার্যরত কার্নো ইঞ্জিনের দক্ষতা কত?',
            ans: '$40\\%$',
            d: ['$60\\%$', '$50\\%$', '$88\\%$'],
            formula: '$\\eta = \\left(1 - \\dfrac{T_2}{T_1}\\right)\\times 100\\%$',
            why: '$T_1 = 500\\,\\text{K}, T_2 = 300\\,\\text{K} \\implies \\frac{200}{500}\\times 100\\% = 40\\%$।',
            step: '$\\eta = \\left(1 - \\dfrac{300}{500}\\right)\\times 100\\% = 40\\%$',
          },
          {
            sig: 'carnot-60pct',
            q: 'একটি কার্নো ইঞ্জিনের তাপ উৎসের তাপমাত্রা $500\\,\\text{K}$ এবং তাপগ্রাহকের তাপমাত্রা $200\\,\\text{K}$ হলে এর দক্ষতা কত?',
            ans: '$60\\%$',
            d: ['$40\\%$', '$30\\%$', '$75\\%$'],
            formula: '$\\eta = \\left(1 - \\dfrac{T_2}{T_1}\\right)\\times 100\\%$',
            why: 'তাপমাত্রা সরাসরি কেলভিনে দেওয়া আছে: $(1 - 200/500)\\times 100\\% = 60\\%$।',
            step: '$\\eta = \\dfrac{500 - 200}{500}\\times 100\\% = 60\\%$',
          },
          {
            sig: 'carnot-100-cond',
            q: 'কোনো কার্নো ইঞ্জিনের কর্মদক্ষতা তাত্ত্বিকভাবে $100\\%$ হতে হলে তাপগ্রাহকের তাপমাত্রা ($T_2$) কত হতে হবে?',
            ans: '$0\\,\\text{K}$ ($-273^\\circ\\text{C}$)',
            d: ['$0^\\circ\\text{C}$', '$273\\,\\text{K}$', '$T_2 = T_1$'],
            formula: '$\\eta = 1 - \\dfrac{T_2}{T_1} = 1 \\implies T_2 = 0\\,\\text{K}$',
            why: '$\\frac{T_2}{T_1} = 0$ হতে হলে তাপগ্রাহককে পরম শূন্য তাপমাত্রায় ($0\\,\\text{K}$) থাকতে হবে, যা বাস্তবে অসম্ভব।',
            step: '$T_2 = 0\\,\\text{K}$ হলে $\\eta = 100\\%$',
          },
          {
            sig: 'carnot-heat-40pct',
            q: 'একটি তাপ ইঞ্জিন প্রতি চক্রে $500\\,\\text{J}$ তাপ গ্রহণ করে এবং $300\\,\\text{J}$ তাপ বর্জন করে। ইঞ্জিনটির দক্ষতা কত?',
            ans: '$40\\%$',
            d: ['$60\\%$', '$20\\%$', '$50\\%$'],
            formula: '$\\eta = \\dfrac{Q_1 - Q_2}{Q_1}\\times 100\\%$',
            why: 'কৃতকাজ $W = 500 - 300 = 200\\,\\text{J}$, ফলে দক্ষতা $(200/500)\\times 100\\% = 40\\%$।',
            step: '$\\eta = \\dfrac{500 - 300}{500}\\times 100\\% = 40\\%$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `53-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: $T_1, T_2$ নির্ণয়, দক্ষতা বৃদ্ধি ও কার্নো চক্রের ধাপ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'find-t1-327c',
            q: 'একটি কার্নো ইঞ্জিনের তাপগ্রাহকের তাপমাত্রা $27^\\circ\\text{C}$ এবং দক্ষতা $50\\%$ হলে তাপ উৎসের তাপমাত্রা কত?',
            ans: '$327^\\circ\\text{C}$ ($600\\,\\text{K}$)',
            d: ['$54^\\circ\\text{C}$', '$600^\\circ\\text{C}$', '$227^\\circ\\text{C}$'],
            formula: '$T_1 = \\dfrac{T_2}{1 - \\eta}$',
            why: '$T_2 = 300\\,\\text{K}$ এবং $1 - 0.5 = 0.5 \\implies T_1 = 600\\,\\text{K} = 327^\\circ\\text{C}$।',
            step: '$T_1 = \\dfrac{300}{0.5} = 600\\,\\text{K} = 327^\\circ\\text{C}$',
          },
          {
            sig: 'raise-t1-100k',
            q: 'তাপগ্রাহক $300\\,\\text{K}$-এ রেখে কোনো কার্নো ইঞ্জিনের দক্ষতা $40\\%$ থেকে বাড়িয়ে $50\\%$ করতে হলে উৎসের তাপমাত্রা কত বাড়াতে হবে?',
            ans: '$100\\,\\text{K}$',
            d: ['$50\\,\\text{K}$', '$200\\,\\text{K}$', '$600\\,\\text{K}$'],
            formula: '$T_1 = \\dfrac{T_2}{1-\\eta}$',
            why: '$40\\%$ দক্ষতায় $T_1 = 300/0.6 = 500\\,\\text{K}$ এবং $50\\%$ দক্ষতায় $T_1' + "' = 300/0.5 = 600\\,\\text{K}$; বৃদ্ধি $100\\,\\text{K}$।",
            step: '$T_1 = 500\\,\\text{K} \\to 600\\,\\text{K} \\implies \\Delta T_1 = 100\\,\\text{K}$',
          },
          {
            sig: 'find-t2-300k',
            q: 'একটি কার্নো ইঞ্জিনের উৎসের তাপমাত্রা $400\\,\\text{K}$ এবং দক্ষতা $25\\%$ হলে তাপগ্রাহকের তাপমাত্রা কত?',
            ans: '$300\\,\\text{K}$ ($27^\\circ\\text{C}$)',
            d: ['$100\\,\\text{K}$', '$200\\,\\text{K}$', '$350\\,\\text{K}$'],
            formula: '$T_2 = T_1(1 - \\eta)$',
            why: '$400\\times (1 - 0.25) = 400\\times 0.75 = 300\\,\\text{K} = 27^\\circ\\text{C}$।',
            step: '$T_2 = 400\\times 0.75 = 300\\,\\text{K}$',
          },
          {
            sig: 'lower-t2-better',
            q: 'একটি কার্নো ইঞ্জিনের দক্ষতা বেশি বাড়াতে সমপরিমাণ ($\\Delta T$) তাপমাত্রা কোনভাবে পরিবর্তন করা সবচেয়ে কার্যকর?',
            ans: 'তাপগ্রাহকের তাপমাত্রা ($T_2$) কমানো',
            d: ['তাপ উৎসের তাপমাত্রা ($T_1$) বাড়ানো', 'উভয় ক্ষেত্রেই সমান দক্ষতা বাড়ে', 'উভয়ের তাপমাত্রা সমান বাড়ানো'],
            formula: '$\\eta = 1 - \\dfrac{T_2}{T_1}$',
            why: '$T_2$ কমালে লব কমে ($\\Delta\\eta = \\frac{\\Delta T}{T_1}$), যা $T_1$ বাড়ানোর পরিবর্তনের চেয়ে বেশি কার্যকর।',
            step: 'তাপগ্রাহকের তাপমাত্রা $T_2$ কমানো বেশি কার্যকর',
          },
          {
            sig: 'carnot-4-steps',
            q: 'একটি কার্নো চক্রে মোট চারটি ধাপ কী কী নিয়ে গঠিত?',
            ans: '২টি সমোষ্ণ ও ২টি রুদ্ধতাপীয় প্রক্রিয়া',
            d: ['২টি সমচাপ ও ২টি সমআয়তন প্রক্রিয়া', '৩টি সমোষ্ণ ও ১টি রুদ্ধতাপীয় প্রক্রিয়া', '৪টিই সমোষ্ণ প্রক্রিয়া'],
            formula: 'কার্নো চক্র = সমোষ্ণ প্রসারণ + রুদ্ধতাপীয় প্রসারণ + সমোষ্ণ সংকোচন + রুদ্ধতাপীয় সংকোচন',
            why: 'কার্নো চক্রে পর্যায়ক্রমে দুটি সমোষ্ণ এবং দুটি রুদ্ধতাপীয় ধাপ থাকে।',
            step: 'কার্নো চক্র = ২টি সমোষ্ণ + ২টি রুদ্ধতাপীয় ধাপ',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `53-f2-${c.sig}`,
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

  // #54: এনট্রপি ও কার্নো চক্রে এনট্রপি (১১টি ইউনিক MCQ)
  54: [
    {
      formulaLabel: 'সূত্র ১: কার্নো চক্র, প্রত্যাবর্তী-অপ্রত্যাবর্তী প্রক্রিয়া ও একক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'carnot-ds-zero-agri21',
            q: 'একটি কার্নো চক্রে (প্রত্যাবর্তী প্রক্রিয়ায়) মোট এনট্রপির পরিবর্তন ($\\Delta S$) কত? [AGRI GST 21-22]',
            ans: 'শূন্য ($0$)',
            d: ['ধনাত্মক ($>0$)', 'ঋণাত্মক ($<0$)', 'অসীম'],
            formula: '$\\Delta S_{\\text{Carnot}} = \\dfrac{Q_1}{T_1} - \\dfrac{Q_2}{T_2} = 0$',
            why: 'কার্নো চক্রে $\\frac{Q_1}{T_1} = \\frac{Q_2}{T_2}$ হওয়ায় পুরো চক্রে মোট এনট্রপির পরিবর্তন শূন্য।',
            step: 'প্রত্যাবর্তী কার্নো চক্রে $\\Delta S = 0$',
          },
          {
            sig: 'irrev-ds-pos',
            q: 'সকল প্রাকৃতিক ও অপ্রত্যাবর্তী প্রক্রিয়ায় মহাবিশ্বের এনট্রপির কী পরিবর্তন ঘটে?',
            ans: 'এনট্রপি বৃদ্ধি পায় ($\\Delta S > 0$)',
            d: ['এনট্রপি হ্রাস পায় ($\\Delta S < 0$)', 'এনট্রপি স্থির থাকে ($\\Delta S = 0$)', 'এনট্রপি শূন্য হয়'],
            formula: 'অপ্রত্যাবর্তী প্রক্রিয়া: $\\Delta S > 0$',
            why: 'তাপগতিবিদ্যার ২য় সূত্রানুসারে প্রতিটি স্বতঃস্ফূর্ত ও অপ্রত্যাবর্তী প্রক্রিয়ায় বিশৃঙ্খলা তথা এনট্রপি বাড়ে।',
            step: 'অপ্রত্যাবর্তী প্রক্রিয়ায় $\\Delta S > 0$',
          },
          {
            sig: 'adiabatic-isentropic',
            q: 'প্রত্যাবর্তী **রুদ্ধতাপীয়** প্রক্রিয়ায় কোন তাপগতীয় রাশিটি সর্বদা স্থির থাকে?',
            ans: 'এনট্রপি ($\\Delta S = 0$)',
            d: ['তাপমাত্রা ($T$)', 'চাপ ($P$)', 'অন্তঃস্থ শক্তি ($U$)'],
            formula: '$dQ = 0 \\implies dS = \\dfrac{dQ}{T} = 0$',
            why: 'রুদ্ধতাপীয় প্রক্রিয়ায় তাপের আদান-প্রদান শূন্য ($dQ=0$) হওয়ায় এনট্রপি স্থির থাকে; একে সমএনট্রপি প্রক্রিয়াও বলে।',
            step: '$dQ = 0 \\implies dS = 0$ (এনট্রপি স্থির)',
          },
          {
            sig: 'entropy-unit',
            q: 'এনট্রপির ($\\Delta S$) SI একক কোনটি?',
            ans: '$\\text{J K}^{-1}$',
            d: ['$\\text{J K}$', '$\\text{J kg}^{-1}\\text{K}^{-1}$', '$\\text{W K}^{-1}$'],
            formula: '$\\Delta S = \\dfrac{\\Delta Q}{T}$',
            why: 'তাপ $\\Delta Q$-এর একক জুল ($\\text{J}$) এবং পরম তাপমাত্রার একক কেলভিন ($\\text{K}$), তাই একক $\\text{J K}^{-1}$।',
            step: '$\\Delta S = \\dfrac{\\Delta Q}{T} \\implies$ একক $\\text{J K}^{-1}$',
          },
          {
            sig: 'entropy-disorder',
            q: 'তাপগতিবিদ্যায় এনট্রপি (Entropy) মূলত কোনো সিস্টেমের কিসের পরিমাপ?',
            ans: 'বিশৃঙ্খলা (Disorder) ও রূপান্তর অযোগ্য শক্তির',
            d: ['মোট অভ্যন্তরীণ শক্তির', 'তাপ ধারণক্ষমতার', 'সর্বোচ্চ যান্ত্রিক কাজের'],
            formula: 'এনট্রপি $\\equiv$ সিস্টেমের বিশৃঙ্খলার পরিমাপ',
            why: 'অণুগুলোর এলোমেলো গতি বা বিশৃঙ্খলা যত বাড়ে, এনট্রপির মান তত বাড়ে।',
            step: 'এনট্রপি সিস্টেমের বিশৃঙ্খলার পরিমাপ',
          },
          {
            sig: 'heat-death-max',
            q: 'মহাবিশ্বের তাপীয় মৃত্যু (Heat Death) ঘটবে যখন মহাবিশ্বের এনট্রপি—',
            ans: 'সর্বোচ্চ হবে',
            d: ['শূন্য হবে', 'সর্বনিম্ন হবে', 'ঋণাত্মক হবে'],
            formula: 'তাপীয় মৃত্যু $\\iff$ মহাবিশ্বের এনট্রপি সর্বোচ্চ',
            why: 'সর্বত্র তাপমাত্রা সমান হয়ে গেলে আর কোনো তাপ ইঞ্জিন কাজ করতে পারবে না এবং এনট্রপি সর্বোচ্চ সীমায় পৌঁছাবে।',
            step: 'এনট্রপি সর্বোচ্চ হলে মহাবিশ্বের তাপীয় মৃত্যু ঘটে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `54-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: $\\Delta S = \\frac{\\Delta Q}{T}$, $\\frac{mL}{T}$ ও $ms\\ln(T_2/T_1)$ গণনা',
      generate: (rng) => {
        const cases = [
          {
            sig: 'ds-600-300',
            q: '$27^\\circ\\text{C}$ স্থির তাপমাত্রায় কোনো সিস্টেম $600\\,\\text{J}$ তাপ গ্রহণ করলে এনট্রপির পরিবর্তন কত?',
            ans: '$2\\,\\text{J K}^{-1}$',
            d: ['$22.2\\,\\text{J K}^{-1}$', '$0.5\\,\\text{J K}^{-1}$', '$3\\,\\text{J K}^{-1}$'],
            formula: '$\\Delta S = \\dfrac{\\Delta Q}{T}$',
            why: '$T = 27 + 273 = 300\\,\\text{K}$; ফলে $\\Delta S = 600/300 = 2\\,\\text{J K}^{-1}$।',
            step: '$\\Delta S = \\dfrac{600}{300} = 2\\,\\text{J K}^{-1}$',
          },
          {
            sig: 'ds-ice-273',
            q: '$0^\\circ\\text{C}$ তাপমাত্রার বরফ গলনের সময় $273\\,\\text{J}$ তাপ শোষণ করলে এনট্রপির পরিবর্তন কত?',
            ans: '$1\\,\\text{J K}^{-1}$',
            d: ['$0\\,\\text{J K}^{-1}$', '$273\\,\\text{J K}^{-1}$', '$\\infty$'],
            formula: '$\\Delta S = \\dfrac{\\Delta Q}{T}$ ($0^\\circ\\text{C} = 273\\,\\text{K}$)',
            why: 'বরফ গলনের তাপমাত্রা কেলভিনে $273\\,\\text{K}$, তাই $\\Delta S = 273/273 = 1\\,\\text{J K}^{-1}$।',
            step: '$\\Delta S = \\dfrac{273}{273} = 1\\,\\text{J K}^{-1}$',
          },
          {
            sig: 'ds-temp-change-formula',
            q: '$m$ ভর ও $s$ আপেক্ষিক তাপের কোনো বস্তুর তাপমাত্রা $T_1$ থেকে $T_2$ করলে এনট্রপির পরিবর্তন কোনটি?',
            ans: '$ms\\ln\\left(\\dfrac{T_2}{T_1}\\right)$',
            d: ['$ms(T_2 - T_1)$', '$\\dfrac{ms}{T_2 - T_1}$', '$ms\\ln(T_2 - T_1)$'],
            formula: '$\\Delta S = \\int_{T_1}^{T_2}\\dfrac{ms\\,dT}{T} = ms\\ln\\left(\\dfrac{T_2}{T_1}\\right)$',
            why: 'তাপমাত্রা পরিবর্তিত হওয়ায় $\\frac{dT}{T}$ সমাকলন করলে প্রাকৃতিক লগারিদম $\\ln(T_2/T_1)$ আসে।',
            step: '$\\Delta S = ms\\ln\\left(\\dfrac{T_2}{T_1}\\right)$',
          },
          {
            sig: 'ds-double-t-ln2',
            q: '$m$ ভর ও $s$ আপেক্ষিক তাপের কোনো তরলের পরম তাপমাত্রা $T$ থেকে দ্বিগুণ ($2T$) করলে এনট্রপির পরিবর্তন কত?',
            ans: '$ms\\ln 2$',
            d: ['$2ms$', '$ms\\ln T$', '$\\dfrac{ms}{2}$'],
            formula: '$\\Delta S = ms\\ln\\left(\\dfrac{2T}{T}\\right) = ms\\ln 2$',
            why: 'অনুপাত $T_2/T_1 = 2T/T = 2$ বসালে সরাসরি $ms\\ln 2$ পাওয়া যায়।',
            step: '$\\Delta S = ms\\ln(2T/T) = ms\\ln 2$',
          },
          {
            sig: 'ds-1500-500',
            q: '$227^\\circ\\text{C}$ স্থির তাপমাত্রায় কোনো বস্তু $1500\\,\\text{J}$ তাপ গ্রহণ করলে এনট্রপি কত বাড়বে?',
            ans: '$3\\,\\text{J K}^{-1}$',
            d: ['$6.6\\,\\text{J K}^{-1}$', '$5\\,\\text{J K}^{-1}$', '$1.5\\,\\text{J K}^{-1}$'],
            formula: '$\\Delta S = \\dfrac{\\Delta Q}{T}$',
            why: '$T = 227 + 273 = 500\\,\\text{K}$, তাই $\\Delta S = 1500/500 = 3\\,\\text{J K}^{-1}$।',
            step: '$\\Delta S = \\dfrac{1500}{500} = 3\\,\\text{J K}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `54-f2-${c.sig}`,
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

  // #55: রেফ্রিজারেটর (COP / K) ও মোলার আপেক্ষিক তাপ (১০টি ইউনিক MCQ)
  55: [
    {
      formulaLabel: 'সূত্র ১: রেফ্রিজারেটরের কার্যসম্পাদন সহগ ($K = Q_2/W = T_2/(T_1-T_2)$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'cop-q2-w-3',
            q: 'একটি রেফ্রিজারেটর $200\\,\\text{J}$ কাজ ব্যয় করে ভেতর থেকে $600\\,\\text{J}$ তাপ অপসারণ করলে এর কার্যসম্পাদন সহগ ($K$) কত?',
            ans: '$3$',
            d: ['$4$', '$0.33$', '$2$'],
            formula: '$K = \\dfrac{Q_2}{W}$',
            why: 'অপসারিত তাপ $600\\,\\text{J}$-কে কৃতকাজ $200\\,\\text{J}$ দিয়ে ভাগ করলে $K = 3$।',
            step: '$K = \\dfrac{600}{200} = 3$',
          },
          {
            sig: 'cop-270-300',
            q: 'একটি আদর্শ রেফ্রিজারেটর $270\\,\\text{K}$ এবং $300\\,\\text{K}$ তাপমাত্রার মধ্যে কাজ করলে এর কার্যসম্পাদন সহগ ($K$) কত?',
            ans: '$9$',
            d: ['$10$', '$0.9$', '$3$'],
            formula: '$K = \\dfrac{T_2}{T_1 - T_2}$',
            why: 'লবে শীতল তাপমাত্রা $270\\,\\text{K}$ ও হরে পার্থক্য $300-270 = 30\\,\\text{K}$; ভাগ করলে $9$।',
            step: '$K = \\dfrac{270}{300 - 270} = \\dfrac{270}{30} = 9$',
          },
          {
            sig: 'cop-7c-27c',
            q: '$7^\\circ\\text{C}$ এবং $27^\\circ\\text{C}$ তাপমাত্রার মধ্যে কার্যরত আদর্শ রেফ্রিজারেটরের কার্যসম্পাদন সহগ ($K$) কত?',
            ans: '$14$',
            d: ['$15$', '$0.35$', '$7$'],
            formula: '$K = \\dfrac{T_2}{T_1 - T_2}$',
            why: 'কেলভিনে $T_2 = 280\\,\\text{K}, T_1 = 300\\,\\text{K}$; ফলে $K = 280/20 = 14$।',
            step: '$K = \\dfrac{280}{300 - 280} = \\dfrac{280}{20} = 14$',
          },
          {
            sig: 'cop-from-eta',
            q: 'একটি প্রত্যাবর্তী কার্নো ইঞ্জিনের দক্ষতা $20\\%$ ($\\eta = 0.2$)। একে উল্টোভাবে রেফ্রিজারেটর হিসেবে চালালে এর $K$ কত হবে?',
            ans: '$4$',
            d: ['$5$', '$0.8$', '$0.25$'],
            formula: '$K = \\dfrac{1 - \\eta}{\\eta}$',
            why: '$\\eta = 0.2$ বসালে $K = \\frac{1 - 0.2}{0.2} = \\frac{0.8}{0.2} = 4$।',
            step: '$K = \\dfrac{0.8}{0.2} = 4$',
          },
          {
            sig: 'cop-q1-q2-4',
            q: 'একটি রেফ্রিজারেটর ভেতর থেকে $400\\,\\text{J}$ তাপ শোষণ করে বাইরের ঘরে $500\\,\\text{J}$ তাপ বর্জন করলে এর $K$ কত?',
            ans: '$4$',
            d: ['$5$', '$0.8$', '$1.25$'],
            formula: '$K = \\dfrac{Q_2}{Q_1 - Q_2}$',
            why: 'কৃতকাজ $W = 500 - 400 = 100\\,\\text{J}$, তাই $K = 400/100 = 4$।',
            step: '$K = \\dfrac{400}{500 - 400} = 4$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `55-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: মেয়ারের সম্পর্ক ($C_p - C_v = R$) ও $C_p, C_v$ নির্ণয়',
      generate: (rng) => {
        const cases = [
          {
            sig: 'mayer-relation',
            q: '১ মোল আদর্শ গ্যাসের স্থির চাপে ($C_p$) ও স্থির আয়তনে ($C_v$) মোলার আপেক্ষিক তাপের সম্পর্ক (মেয়ারের সমীকরণ) কোনটি?',
            ans: '$C_p - C_v = R$',
            d: ['$C_v - C_p = R$', '$C_p + C_v = R$', '$C_p \\cdot C_v = R$'],
            formula: '$C_p - C_v = R$ (এবং সর্বদা $C_p > C_v$)',
            why: 'স্থির চাপে তাপ দিলে গ্যাস প্রসারণের জন্য অতিরিক্ত $R$ পরিমাণ কাজ করে, তাই $C_p$ সর্বদা $C_v$-এর চেয়ে $R$ বেশি।',
            step: 'মেয়ারের সম্পর্ক: $C_p - C_v = R$',
          },
          {
            sig: 'cv-gamma-formula',
            q: 'মোলার গ্যাস ধ্রুবক $R$ ও $\\gamma$-এর মাধ্যমে $C_v$-এর সঠিক প্রকাশ কোনটি?',
            ans: '$C_v = \\dfrac{R}{\\gamma - 1}$',
            d: ['$\\dfrac{\\gamma R}{\\gamma - 1}$', '$\\dfrac{R}{\\gamma + 1}$', '$(\\gamma - 1)R$'],
            formula: '$C_p - C_v = R$ ও $C_p = \\gamma C_v \\implies C_v = \\dfrac{R}{\\gamma - 1}$',
            why: '$(\\gamma - 1)C_v = R$ থেকে সরাসরি $C_v = \\frac{R}{\\gamma - 1}$ পাওয়া যায়।',
            step: '$C_v = \\dfrac{R}{\\gamma - 1}$',
          },
          {
            sig: 'cp-gamma-formula',
            q: 'মোলার গ্যাস ধ্রুবক $R$ ও $\\gamma$-এর মাধ্যমে $C_p$-এর সঠিক প্রকাশ কোনটি?',
            ans: '$C_p = \\dfrac{\\gamma R}{\\gamma - 1}$',
            d: ['$\\dfrac{R}{\\gamma - 1}$', '$\\dfrac{\\gamma R}{\\gamma + 1}$', '$\\dfrac{R}{\\gamma}$'],
            formula: '$C_p = \\gamma C_v = \\dfrac{\\gamma R}{\\gamma - 1}$',
            why: '$C_v = \\frac{R}{\\gamma-1}$-কে $\\gamma$ দিয়ে গুণ করলেই $C_p$ পাওয়া যায়।',
            step: '$C_p = \\dfrac{\\gamma R}{\\gamma - 1}$',
          },
          {
            sig: 'mono-cv-cp',
            q: 'একপরমাণুক আদর্শ গ্যাসের ($\\gamma = 5/3$) জন্য $C_v$ এবং $C_p$-এর মান যথাক্রমে কত?',
            ans: '$\\dfrac{3}{2}R$ এবং $\\dfrac{5}{2}R$',
            d: ['$\\dfrac{5}{2}R$ এবং $\\dfrac{7}{2}R$', '$\\dfrac{5}{2}R$ এবং $\\dfrac{3}{2}R$', '$R$ এবং $2R$'],
            formula: '$C_v = \\dfrac{R}{5/3 - 1} = \\dfrac{3}{2}R, \\quad C_p = C_v + R = \\dfrac{5}{2}R$',
            why: 'একপরমাণুক গ্যাসে $\\gamma - 1 = 2/3$, তাই $C_v = \\frac{3}{2}R$ এবং $C_p = \\frac{5}{2}R$।',
            step: '$C_v = \\dfrac{3}{2}R, \\; C_p = \\dfrac{5}{2}R$',
          },
          {
            sig: 'diatomic-cv-cp',
            q: 'দ্বিপরমাণুক আদর্শ গ্যাসের ($\\gamma = 7/5$) জন্য $C_v$ এবং $C_p$-এর মান যথাক্রমে কত?',
            ans: '$\\dfrac{5}{2}R$ এবং $\\dfrac{7}{2}R$',
            d: ['$\\dfrac{3}{2}R$ এবং $\\dfrac{5}{2}R$', '$\\dfrac{7}{2}R$ এবং $\\dfrac{5}{2}R$', '$3R$ এবং $4R$'],
            formula: '$C_v = \\dfrac{R}{7/5 - 1} = \\dfrac{5}{2}R, \\quad C_p = C_v + R = \\dfrac{7}{2}R$',
            why: 'দ্বিপরমাণুক গ্যাসে $\\gamma - 1 = 2/5$, ফলে $C_v = \\frac{5}{2}R$ এবং $C_p = \\frac{7}{2}R$।',
            step: '$C_v = \\dfrac{5}{2}R, \\; C_p = \\dfrac{7}{2}R$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `55-f2-${c.sig}`,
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
