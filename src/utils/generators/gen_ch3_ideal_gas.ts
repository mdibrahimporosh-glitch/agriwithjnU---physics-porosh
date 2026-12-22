import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ৩: আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব (#11–#15, #32) — জবি 'ক' ও কৃষি গুচ্ছের সমন্বিত MCQ জেনারেটর
export const GEN_CH3_IDEAL_GAS: Record<number, SubFormulaGenerator[]> = {
  // #11: গ্যাসের সূত্রাবলি (চাপের সূত্র ও বয়েলের সূত্র + কেলভিন রূপান্তর) (১০টি MCQ)
  11: [
    {
      formulaLabel: 'সূত্র ১: চাপের সূত্র ($P_1/T_1 = P_2/T_2$) ও কেলভিন রূপান্তর',
      generate: (rng) => {
        const cases = [
          {
            sig: 'gl-jnu25',
            q: 'স্থির আয়তনে $27^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $4.5\\times 10^5\\,\\text{Pa}$। তাপমাত্রা বাড়িয়ে $127^\\circ\\text{C}$ করলে চাপ কত হবে? [JnU A 25-26]',
            ans: '$6\\times 10^5\\,\\text{Pa}$',
            d: ['$2.1\\times 10^6\\,\\text{Pa}$', '$3.38\\times 10^5\\,\\text{Pa}$', '$9\\times 10^5\\,\\text{Pa}$'],
            formula: '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}, \\quad T(\\text{K}) = \\theta^\\circ\\text{C} + 273$',
            why: 'সেলসিয়াসকে কেলভিনে নিলে অনুপাত $\\frac{T_2}{T_1} = \\frac{400}{300} = \\frac{4}{3}$ হয়; তাই নতুন চাপ $4.5\\times 10^5 \\times \\frac{4}{3} = 6\\times 10^5\\,\\text{Pa}$।',
            step: '$T_1=300\\,\\text{K}, T_2=400\\,\\text{K} \\implies P_2 = 4.5\\times 10^5 \\times \\frac{400}{300} = 6\\times 10^5\\,\\text{Pa}$',
          },
          {
            sig: 'gl-double',
            q: 'স্থির আয়তনে $27^\\circ\\text{C}$ তাপমাত্রায় কোনো গ্যাসের চাপ $P$ হলে কত তাপমাত্রায় এর চাপ দ্বিগুণ ($2P$) হবে?',
            ans: '$327^\\circ\\text{C}$ ($600\\,\\text{K}$)',
            d: ['$54^\\circ\\text{C}$', '$127^\\circ\\text{C}$', '$600^\\circ\\text{C}$'],
            formula: '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2} \\implies T_2 = 2T_1$',
            why: 'স্থির আয়তনে চাপ দ্বিগুণ করতে পরম (কেলভিন) তাপমাত্রা দ্বিগুণ করতে হয়: $2\\times 300 = 600\\,\\text{K}$, যা সেলসিয়াসে $600 - 273 = 327^\\circ\\text{C}$ ($54^\\circ\\text{C}$ নয়!)।',
            step: '$T_1 = 300\\,\\text{K} \\implies T_2 = 2\\times 300 = 600\\,\\text{K} = 600 - 273 = 327^\\circ\\text{C}$',
          },
          {
            sig: 'gl-0-to-273',
            q: 'স্থির আয়তনে $0^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $2\\,\\text{atm}$। তাপমাত্রা $273^\\circ\\text{C}$ করলে চাপ কত হবে?',
            ans: '$4\\,\\text{atm}$',
            d: ['$2\\,\\text{atm}$', '$1\\,\\text{atm}$', '$6\\,\\text{atm}$'],
            formula: '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}, \\quad T(\\text{K}) = \\theta^\\circ\\text{C} + 273$',
            why: '$0^\\circ\\text{C} = 273\\,\\text{K}$ থেকে $273^\\circ\\text{C} = 546\\,\\text{K}$ হলে পরম তাপমাত্রা ঠিক দ্বিগুণ হয়; ফলে চাপও দ্বিগুণ হয়ে $4\\,\\text{atm}$ হয়।',
            step: '$T_1 = 273\\,\\text{K}, T_2 = 546\\,\\text{K} \\implies P_2 = 2 \\times \\frac{546}{273} = 4\\,\\text{atm}$',
          },
          {
            sig: 'gl-300-450',
            q: 'স্থির আয়তনে $27^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $2\\times 10^5\\,\\text{Pa}$। তাপমাত্রা $177^\\circ\\text{C}$ করলে চাপ কত হবে?',
            ans: '$3\\times 10^5\\,\\text{Pa}$',
            d: ['$1.3\\times 10^6\\,\\text{Pa}$', '$4\\times 10^5\\,\\text{Pa}$', '$1.5\\times 10^5\\,\\text{Pa}$'],
            formula: '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}, \\quad T(\\text{K}) = \\theta^\\circ\\text{C} + 273$',
            why: '$177^\\circ\\text{C} = 450\\,\\text{K}$ ও $27^\\circ\\text{C} = 300\\,\\text{K}$ হওয়ায় তাপমাত্রা $1.5$ গুণ বাড়ে; ফলে চাপ $2\\times 10^5 \\times 1.5 = 3\\times 10^5\\,\\text{Pa}$ হয়।',
            step: '$T_1 = 300\\,\\text{K}, T_2 = 450\\,\\text{K} \\implies P_2 = 2\\times 10^5 \\times \\frac{450}{300} = 3\\times 10^5\\,\\text{Pa}$',
          },
          {
            sig: 'kelvin-trap',
            q: 'স্থির আয়তনে $127^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের চাপ $8\\,\\text{atm}$ হলে $27^\\circ\\text{C}$ তাপমাত্রায় চাপ কত হবে?',
            ans: '$6\\,\\text{atm}$',
            d: ['$1.7\\,\\text{atm}$', '$4\\,\\text{atm}$', '$10.7\\,\\text{atm}$'],
            formula: '$\\dfrac{P_1}{T_1} = \\dfrac{P_2}{T_2}, \\quad T(\\text{K}) = \\theta^\\circ\\text{C} + 273$',
            why: 'তাপমাত্রা $400\\,\\text{K}$ থেকে কমে $300\\,\\text{K}$ (অর্থাৎ $\\frac{3}{4}$ গুণ) হওয়ায় চাপও $8\\times\\frac{3}{4} = 6\\,\\text{atm}$ হবে।',
            step: '$T_1 = 400\\,\\text{K}, T_2 = 300\\,\\text{K} \\implies P_2 = 8 \\times \\frac{300}{400} = 6\\,\\text{atm}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `11-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: বয়েল, চার্লস ও আদর্শ গ্যাস সমীকরণ',
      generate: (rng) => {
        const cases = [
          {
            sig: 'boyle-jnu16',
            q: 'স্থির তাপমাত্রায় নির্দিষ্ট ভরের আদর্শ গ্যাসের জন্য বয়েলের সূত্র কোনটি? [JnU A 16-17]',
            ans: '$PV = K$ (ধ্রুবক)',
            d: ['$P/V = K$', '$V/T = K$', '$P/T = K$'],
            formula: '$P \\propto \\dfrac{1}{V} \\implies PV = K \\;(\\text{স্থির } T)$',
            why: 'বয়েলের সূত্রানুসারে স্থির তাপমাত্রায় নির্দিষ্ট ভরের গ্যাসের চাপ ও আয়তন ব্যস্তানুপাতিক, অর্থাৎ তাদের গুণফল সর্বদা ধ্রুবক।',
            step: 'স্থির তাপমাত্রায় $P \\propto 1/V \\implies PV = K$',
          },
          {
            sig: 'boyle-num',
            q: 'স্থির তাপমাত্রায় $3\\,\\text{atm}$ চাপে গ্যাসের আয়তন $4\\,\\text{L}$। চাপ দ্বিগুণ ($6\\,\\text{atm}$) করলে আয়তন কত হবে?',
            ans: '$2\\,\\text{L}$',
            d: ['$8\\,\\text{L}$', '$1\\,\\text{L}$', '$6\\,\\text{L}$'],
            formula: '$P_1 V_1 = P_2 V_2 \\;(\\text{স্থির } T)$',
            why: 'স্থির তাপমাত্রায় চাপ ও আয়তন ব্যস্তানুপাতিক হওয়ায় চাপ দ্বিগুণ করলে আয়তন অর্ধেক হয়ে $4/2 = 2\\,\\text{L}$ হয়।',
            step: '$P_1V_1 = P_2V_2 \\implies 3\\times 4 = 6\\times V_2 \\implies V_2 = 2\\,\\text{L}$',
          },
          {
            sig: 'boyle-graph',
            q: 'বয়েলের সূত্রে স্থির তাপমাত্রায় $P$ বনাম $V$ লেখচিত্রের আকৃতি কেমন হয়?',
            ans: 'আয়তাকার অধিবৃত্ত (Rectangular hyperbola)',
            d: ['মূলবিন্দুগামী সরলরেখা', 'বৃত্ত', 'অক্ষের সমান্তরাল সরলরেখা'],
            formula: '$PV = K \\;(\\text{আকার: } xy = c)$',
            why: '$xy = c$ আকারের সমীকরণ জ্যামিতিকভাবে একটি আয়তাকার অধিবৃত্ত (সমোষ্ণ রেখা) নির্দেশ করে।',
            step: '$PV = K$ সমীকরণের $P$ বনাম $V$ লেখচিত্র আয়তাকার অধিবৃত্ত (সমোষ্ণ রেখা)',
          },
          {
            sig: 'charles-zero',
            q: 'চার্লসের সূত্রানুসারে পরম শূন্য তাপমাত্রা ($0\\,\\text{K}$)-এর মান সেলসিয়াস স্কেলে কত?',
            ans: '$-273.15^\\circ\\text{C}$',
            d: ['$0^\\circ\\text{C}$', '$273.15^\\circ\\text{C}$', '$-100^\\circ\\text{C}$'],
            formula: '$V_\\theta = V_0\\left(1 + \\dfrac{\\theta}{273.15}\\right), \\quad T(\\text{K}) = \\theta^\\circ\\text{C} + 273.15$',
            why: '$\\theta = -273.15^\\circ\\text{C}$ বসালে তাত্ত্বিকভাবে আদর্শ গ্যাসের আয়তন শূন্য ($V = 0$) হয়; এই তাপমাত্রাই পরম শূন্য ($0\\,\\text{K}$)।',
            step: '$0\\,\\text{K} = -273.15^\\circ\\text{C}$ তাপমাত্রায় তাত্ত্বিকভাবে আদর্শ গ্যাসের আয়তন শূন্য হয়',
          },
          {
            sig: 'r-value',
            q: 'সর্বজনীন গ্যাস ধ্রুবক $R$-এর SI এককে মান কত?',
            ans: '$8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$',
            d: ['$0.0821\\,\\text{J mol}^{-1}\\text{K}^{-1}$', '$1.38\\times 10^{-23}\\,\\text{J mol}^{-1}\\text{K}^{-1}$', '$6.02\\times 10^{23}\\,\\text{J mol}^{-1}\\text{K}^{-1}$'],
            formula: '$PV = nRT \\implies R = \\dfrac{PV}{nT}$',
            why: 'STP-তে SI এককে ($P = 1.013\\times 10^5\\,\\text{Pa},\\; V = 22.414\\times 10^{-3}\\,\\text{m}^3,\\; T = 273.15\\,\\text{K}$) হিসাব করলে $R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$ হয় ($0.0821$ হলো L-atm এককে)।',
            step: 'SI এককে $R = 8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$ (লিটার-অ্যাটমস্ফিয়ার এককে $0.0821$)',
          },
          {
            sig: 'charles-agri21',
            q: 'স্থির চাপে $0^\\circ\\text{C}$ তাপমাত্রার নির্দিষ্ট গ্যাসের আয়তন দ্বিগুণ করতে হলে তাপমাত্রা কত ডিগ্রি সেলসিয়াস করতে হবে? [AGRI GST 21-22]',
            ans: '$273^\\circ\\text{C}$',
            d: ['$546^\\circ\\text{C}$', '$100^\\circ\\text{C}$', '$0^\\circ\\text{C}$'],
            formula: '$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2} \\;(\\text{স্থির } P)$',
            why: 'স্থির চাপে আয়তন দ্বিগুণ করতে পরম তাপমাত্রা $273\\,\\text{K}$-কে দ্বিগুণ করে $546\\,\\text{K}$ করতে হয়; সেলসিয়াসে তা $546 - 273 = 273^\\circ\\text{C}$।',
            step: '$T_1 = 273\\,\\text{K} \\implies T_2 = 2\\times 273 = 546\\,\\text{K} = 546 - 273 = 273^\\circ\\text{C}$',
          },
          {
            sig: 'charles-27-double',
            q: 'স্থির চাপে $27^\\circ\\text{C}$ তাপমাত্রায় কোনো গ্যাসের আয়তন $V$ হলে কত তাপমাত্রায় আয়তন দ্বিগুণ ($2V$) হবে?',
            ans: '$327^\\circ\\text{C}$',
            d: ['$54^\\circ\\text{C}$', '$600^\\circ\\text{C}$', '$273^\\circ\\text{C}$'],
            formula: '$\\dfrac{V_1}{T_1} = \\dfrac{V_2}{T_2} \\;(\\text{স্থির } P)$',
            why: '$27^\\circ\\text{C} = 300\\,\\text{K}$ হওয়ায় আয়তন দ্বিগুণ করতে $T_2 = 600\\,\\text{K}$ লাগে, যা সেলসিয়াস স্কেলে $600 - 273 = 327^\\circ\\text{C}$।',
            step: '$T_1 = 300\\,\\text{K} \\implies T_2 = 600\\,\\text{K} = 600 - 273 = 327^\\circ\\text{C}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `11-f2-${c.sig}`,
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

  // #12: মূল গড় বর্গ বেগ (c_rms) ও তাপমাত্রার সম্পর্ক (১০টি MCQ)
  12: [
    {
      formulaLabel: 'সূত্র ১: $c_{\\text{rms}} = \\sqrt{3RT/M} = \\sqrt{3P/\\rho}$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'crms-jnu25',
            q: 'পরম তাপমাত্রা $T$ ও মোলার ভর $M$-এর সাপেক্ষে গ্যাসের মূল গড় বর্গ বেগ ($c_{\\text{rms}}$)-এর সমীকরণ কোনটি? [JnU A 25-26]',
            ans: '$\\sqrt{\\dfrac{3RT}{M}}$',
            d: ['$\\sqrt{\\dfrac{3RT}{2M}}$', '$\\sqrt{\\dfrac{3RT}{4M}}$', '$\\dfrac{3}{2}RT$'],
            formula: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$',
            why: 'চাপের সূত্র $P = \\frac{1}{3}\\rho c^2$ ও $PV = RT$ একত্র করে বর্গমূল নিলে $c_{\\text{rms}} = \\sqrt{\\frac{3RT}{M}}$ আসে (হরে শুধু $M$ থাকে)।',
            step: 'মোলার ভর $M$-এর সাপেক্ষে $c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$',
          },
          {
            sig: 'crms-rho',
            q: 'চাপ $P$ এবং ঘনত্ব $\\rho$-এর মাধ্যমে আদর্শ গ্যাসের $c_{\\text{rms}}$ কোনটি?',
            ans: '$\\sqrt{\\dfrac{3P}{\\rho}}$',
            d: ['$\\sqrt{\\dfrac{2P}{\\rho}}$', '$\\dfrac{3P}{\\rho}$', '$\\sqrt{\\dfrac{P}{3\\rho}}$'],
            formula: '$P = \\dfrac{1}{3}\\rho c_{\\text{rms}}^2 \\implies c_{\\text{rms}} = \\sqrt{\\dfrac{3P}{\\rho}}$',
            why: 'গ্যাসের চাপ সমীকরণ থেকে $c_{\\text{rms}}^2 = \\frac{3P}{\\rho}$ পাওয়া যায়; উভয় পাশে বর্গমূল নিলে $\\sqrt{\\frac{3P}{\\rho}}$ আসে।',
            step: '$P = \\frac{1}{3}\\rho c^2 \\implies c_{\\text{rms}} = \\sqrt{\\dfrac{3P}{\\rho}}$',
          },
          {
            sig: 'crms-vs-ke',
            q: '$\\dfrac{3}{2}RT$ রাশিটি ১ মোল আদর্শ গ্যাসের কী নির্দেশ করে?',
            ans: 'মোট গড় গতিশক্তি',
            d: ['মূল গড় বর্গ বেগ ($c_{\\text{rms}}$)', 'গড় মুক্ত পথ', 'গ্যাসের চাপ'],
            formula: '$E_k = \\dfrac{1}{2}Mc_{\\text{rms}}^2 = \\dfrac{3}{2}RT$',
            why: '১ মোল আদর্শ গ্যাসের রৈখিক গড় গতিশক্তিই হলো $\\frac{3}{2}RT$; বেগ নয় (বেগে বর্গমূল ও হরে $M$ থাকে)।',
            step: '১ মোল আদর্শ গ্যাসের গড় রৈখিক গতিশক্তি $E_k = \\dfrac{3}{2}RT$ (বেগ নয়!)',
          },
          {
            sig: 'crms-molar',
            q: 'একই তাপমাত্রায় $\\text{H}_2$ ($M=2$) ও $\\text{O}_2$ ($M=32$) গ্যাসের $c_{\\text{rms}}$-এর অনুপাত কত?',
            ans: '$4 : 1$',
            d: ['$1 : 4$', '$16 : 1$', '$2 : 1$'],
            formula: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} \\implies \\dfrac{c_{\\text{H}_2}}{c_{\\text{O}_2}} = \\sqrt{\\dfrac{M_{\\text{O}_2}}{M_{\\text{H}_2}}}$',
            why: 'মোলার ভরের বর্গমূলের ব্যস্তানুপাতিক বলে হালকা গ্যাস $\\text{H}_2$-এর বেগ ভারী $\\text{O}_2$-এর চেয়ে $\\sqrt{\\frac{32}{2}} = \\sqrt{16} = 4$ গুণ বেশি।',
            step: '$c_{\\text{rms}} \\propto \\dfrac{1}{\\sqrt{M}} \\implies \\dfrac{c_{\\text{H}_2}}{c_{\\text{O}_2}} = \\sqrt{\\dfrac{32}{2}} = \\sqrt{16} = 4:1$',
          },
          {
            sig: 'crms-kbt',
            q: 'বোল্টজম্যান ধ্রুবক $k_B$ ও একটি অণুর ভর $m$-এর মাধ্যমে $c_{\\text{rms}}$ কত?',
            ans: '$\\sqrt{\\dfrac{3k_B T}{m}}$',
            d: ['$\\sqrt{\\dfrac{2k_B T}{m}}$', '$\\dfrac{3}{2}k_B T$', '$\\sqrt{\\dfrac{k_B T}{3m}}$'],
            formula: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}} = \\sqrt{\\dfrac{3(R/N_A)T}{M/N_A}} = \\sqrt{\\dfrac{3k_B T}{m}}$',
            why: 'লব ও হরকে অ্যাভোগ্যাড্রো সংখ্যা $N_A$ দিয়ে ভাগ করলে $R/N_A = k_B$ এবং $M/N_A = m$ (একটি অণুর ভর) পাওয়া যায়।',
            step: '$\\frac{R}{M} = \\frac{k_B}{m} \\implies c_{\\text{rms}} = \\sqrt{\\dfrac{3k_B T}{m}}$',
          },
          {
            sig: 'crms-o2-agri20',
            q: '$27^\\circ\\text{C}$ তাপমাত্রায় অক্সিজেন ($\\text{O}_2, M = 32\\,\\text{g/mol}$) অণুর মূল গড় বর্গ বেগ ($c_{\\text{rms}}$) প্রায় কত? [AGRI GST 20-21]',
            ans: '$483.5\\,\\text{m s}^{-1}$',
            d: ['$517\\,\\text{m s}^{-1}$', '$1930\\,\\text{m s}^{-1}$', '$332\\,\\text{m s}^{-1}$'],
            formula: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3RT}{M}}$',
            why: 'SI এককে $T = 300\\,\\text{K}$ ও $M = 0.032\\,\\text{kg/mol}$ বসালে $\\frac{86.5}{\\sqrt{0.032}} \\approx 483.5\\,\\text{m s}^{-1}$ আসে ($517$ হলো $\\text{N}_2$ এবং $1930$ হলো $\\text{H}_2$-এর)।',
            step: '$c_{\\text{rms}} = \\sqrt{\\dfrac{3\\times 8.314\\times 300}{32\\times 10^{-3}}} \\approx 483.5\\,\\text{m s}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `12-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: তাপমাত্রা পরিবর্তনে $c_{\\text{rms}} \\propto \\sqrt{T}$ (কেলভিন ফাঁদ)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'crms-half-agri21',
            q: 'স্বাভাবিক তাপমাত্রায় ($0^\\circ\\text{C}$) কোনো গ্যাসের মূল গড় বর্গ বেগ **অর্ধেক** করতে হলে তাপমাত্রা কত করতে হবে? [AGRI GST 21-22]',
            ans: '$-204.75^\\circ\\text{C}$ ($68.25\\,\\text{K}$)',
            d: ['$-136.5^\\circ\\text{C}$', '$68.25^\\circ\\text{C}$', '$-273^\\circ\\text{C}$'],
            formula: '$c_{\\text{rms}} \\propto \\sqrt{T} \\implies T_2 = n^2 T_1$',
            why: 'বেগ অর্ধেক ($n = \\frac{1}{2}$) করতে পরম তাপমাত্রা $\\frac{1}{4}$ গুণ করতে হয়: $\\frac{273}{4} = 68.25\\,\\text{K}$, যা সেলসিয়াসে $-204.75^\\circ\\text{C}$।',
            step: '$c_2 = \\frac{1}{2}c_1 \\implies T_2 = \\dfrac{T_1}{4} = \\dfrac{273}{4} = 68.25\\,\\text{K} = 68.25 - 273 = -204.75^\\circ\\text{C}$',
          },
          {
            sig: 'crms-2x-0c',
            q: 'স্বাভাবিক তাপমাত্রা ($0^\\circ\\text{C}$) থেকে কত তাপমাত্রায় উন্নীত করলে গ্যাসের $c_{\\text{rms}}$ **দ্বিগুণ** হবে?',
            ans: '$819^\\circ\\text{C}$ ($1092\\,\\text{K}$)',
            d: ['$546^\\circ\\text{C}$', '$273^\\circ\\text{C}$', '$1092^\\circ\\text{C}$'],
            formula: '$T_2 = n^2 T_1 \\; (n = 2)$',
            why: 'বেগ দ্বিগুণ করতে পরম তাপমাত্রা $2^2 = 4$ গুণ করতে হয়: $4\\times 273 = 1092\\,\\text{K} = 1092 - 273 = 819^\\circ\\text{C}$।',
            step: '$T_1 = 273\\,\\text{K} \\implies T_2 = 4\\times 273 = 1092\\,\\text{K} = 1092 - 273 = 819^\\circ\\text{C}$',
          },
          {
            sig: 'crms-2x-27c',
            q: '$27^\\circ\\text{C}$ তাপমাত্রায় গ্যাসের $c_{\\text{rms}}$ দ্বিগুণ করতে হলে তাপমাত্রা কত করতে হবে?',
            ans: '$927^\\circ\\text{C}$ ($1200\\,\\text{K}$)',
            d: ['$54^\\circ\\text{C}$', '$327^\\circ\\text{C}$', '$1200^\\circ\\text{C}$'],
            formula: '$T_2 = n^2 T_1 \\; (n = 2)$',
            why: '$27^\\circ\\text{C} = 300\\,\\text{K}$-কে $4$ গুণ করলে $1200\\,\\text{K}$ হয়, যা সেলসিয়াসে $1200 - 273 = 927^\\circ\\text{C}$।',
            step: '$T_1 = 300\\,\\text{K} \\implies T_2 = 4\\times 300 = 1200\\,\\text{K} = 927^\\circ\\text{C}$',
          },
          {
            sig: 'crms-T-4x',
            q: 'কোনো গ্যাসের পরম তাপমাত্রা $4$ গুণ করা হলে এর মূল গড় বর্গ বেগ কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$4$ গুণ', '$16$ গুণ', 'অর্ধেক'],
            formula: '$\\dfrac{c_2}{c_1} = \\sqrt{\\dfrac{T_2}{T_1}}$',
            why: 'মূল গড় বর্গ বেগ পরম তাপমাত্রার বর্গমূলের সমানুপাতিক হওয়ায় $T$ চারগুণ হলে বেগ $\\sqrt{4} = 2$ গুণ হয়।',
            step: '$c_{\\text{rms}} \\propto \\sqrt{T} \\implies \\sqrt{4} = 2$ গুণ',
          },
          {
            sig: 'crms-T-9x',
            q: 'কোনো গ্যাসের পরম তাপমাত্রা $9$ গুণ বাড়লে $c_{\\text{rms}}$ কত গুণ হবে?',
            ans: '$3$ গুণ',
            d: ['$9$ গুণ', '$81$ গুণ', '$4.5$ গুণ'],
            formula: '$\\dfrac{c_2}{c_1} = \\sqrt{\\dfrac{T_2}{T_1}}$',
            why: 'পরম তাপমাত্রা $9$ গুণ হলে বর্গমূল নিয়ে মূল গড় বর্গ বেগ $\\sqrt{9} = 3$ গুণ বৃদ্ধি পায়।',
            step: '$c_{\\text{rms}} \\propto \\sqrt{T} \\implies \\sqrt{9} = 3$ গুণ',
          },
          {
            sig: 'crms-ratio-100-400',
            q: '$100\\,\\text{K}$ এবং $400\\,\\text{K}$ তাপমাত্রায় একই গ্যাসের $c_{\\text{rms}}$-এর অনুপাত কত?',
            ans: '$1 : 2$',
            d: ['$1 : 4$', '$2 : 1$', '$4 : 1$'],
            formula: '$\\dfrac{c_1}{c_2} = \\sqrt{\\dfrac{T_1}{T_2}}$',
            why: 'তাপমাত্রার অনুপাত $100:400 = 1:4$; বর্গমূল নিলে বেগের অনুপাত $1:2$ হয়।',
            step: '$\\dfrac{c_1}{c_2} = \\sqrt{\\dfrac{100}{400}} = \\dfrac{1}{2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `12-f2-${c.sig}`,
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

  // #13: আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপের সমীকরণ (১০টি MCQ)
  13: [
    {
      formulaLabel: 'সূত্র ১: $P = \\frac{1}{3}\\rho c^2$ ও সহগ-ঘাত যাচাই',
      generate: (rng) => {
        const cases = [
          {
            sig: 'p-jnu24',
            q: 'ঘনত্ব $\\rho$ ও মূল গড় বর্গ বেগ $c$-এর মাধ্যমে আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপের সমীকরণ কোনটি? [JnU A 24-25 S1]',
            ans: '$P = \\dfrac{1}{3}\\rho c^2$',
            d: ['$P = \\dfrac{1}{2}\\rho c^2$', '$P = \\dfrac{1}{3}\\rho c^3$', '$P = \\dfrac{2}{3}\\rho c^2$'],
            formula: '$P = \\dfrac{1}{3}\\rho c^2$',
            why: 'তিনটি লম্ব অক্ষ ($x, y, z$) বরাবর অণুগুলো সমানভাবে ছোটাছুটি করে বলে সহগ $\\frac{1}{3}$ (গতিশক্তির $\\frac{1}{2}$ নয়) এবং বেগের ঘাত $c^2$।',
            step: 'গ্যাসের গতিতত্ত্ব অনুসারে চাপের মৌলিক সমীকরণ $P = \\dfrac{1}{3}\\rho c^2$',
          },
          {
            sig: 'p-mNV',
            q: '$V$ আয়তনে $m$ ভরের $N$টি অণু $c$ মূল গড় বর্গ বেগে গতিশীল হলে প্রযুক্ত চাপ কত?',
            ans: '$P = \\dfrac{1}{3}\\dfrac{mN}{V}c^2$',
            d: ['$P = \\dfrac{1}{2}\\dfrac{mN}{V}c^2$', '$P = \\dfrac{1}{3}\\dfrac{mN}{V}c$', '$P = \\dfrac{2}{3}\\dfrac{mN}{V}c^2$'],
            formula: '$P = \\dfrac{1}{3}\\rho c^2, \\quad \\rho = \\dfrac{mN}{V}$',
            why: 'মোট ভর $mN$-কে আয়তন $V$ দিয়ে ভাগ করলে ঘনত্ব $\\rho$ পাওয়া যায়; তা $P = \\frac{1}{3}\\rho c^2$ সূত্রে বসালে এই রূপ আসে।',
            step: 'ঘনত্ব $\\rho = \\dfrac{mN}{V}$ বসালে $P = \\dfrac{1}{3}\\dfrac{mN}{V}c^2$',
          },
          {
            sig: 'p-num-1',
            q: 'কোনো গ্যাসের ঘনত্ব $\\rho = 1.5\\,\\text{kg m}^{-3}$ এবং $c_{\\text{rms}} = 400\\,\\text{m s}^{-1}$ হলে গ্যাসটির চাপ কত?',
            ans: '$8\\times 10^4\\,\\text{Pa}$',
            d: ['$1.2\\times 10^5\\,\\text{Pa}$', '$2.4\\times 10^5\\,\\text{Pa}$', '$4\\times 10^4\\,\\text{Pa}$'],
            formula: '$P = \\dfrac{1}{3}\\rho c_{\\text{rms}}^2$',
            why: '$\\frac{1}{3}\\times 1.5 = 0.5$ এবং $(400)^2 = 1.6\\times 10^5$; গুণ করলে চাপ $8\\times 10^4\\,\\text{Pa}$ পাওয়া যায়।',
            step: '$P = \\dfrac{1}{3}\\times 1.5 \\times (400)^2 = 0.5 \\times 160000 = 8\\times 10^4\\,\\text{Pa}$',
          },
          {
            sig: 'p-c-double',
            q: 'স্থির ঘনত্বে গ্যাস অণুগুলোর মূল গড় বর্গ বেগ দ্বিগুণ ($2c$) হলে প্রযুক্ত চাপ কত গুণ হবে?',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', '$8$ গুণ', 'অর্ধেক'],
            formula: '$P = \\dfrac{1}{3}\\rho c^2 \\implies P \\propto c^2$',
            why: 'স্থির ঘনত্বে চাপ মূল গড় বর্গ বেগের বর্গের সমানুপাতিক; তাই বেগ দ্বিগুণ হলে চাপ $2^2 = 4$ গুণ হয়।',
            step: '$P = \\frac{1}{3}\\rho c^2 \\implies P \\propto c^2 \\implies 2^2 = 4$ গুণ',
          },
          {
            sig: 'p-rho-double',
            q: 'স্থির তাপমাত্রায় (স্থির $c$) গ্যাসের ঘনত্ব দ্বিগুণ করা হলে চাপ কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$4$ গুণ', 'অর্ধেক', 'অপরিবর্তিত'],
            formula: '$P = \\dfrac{1}{3}\\rho c^2 \\implies P \\propto \\rho \\;(\\text{স্থির } c)$',
            why: 'তাপমাত্রা স্থির থাকলে $c^2$ ধ্রুবক থাকে, তাই চাপ ঘনত্বের সরাসরি সমানুপাতিক (ঘনত্ব $2$ গুণ $\\implies$ চাপ $2$ গুণ)।',
            step: '$P = \\frac{1}{3}\\rho c^2 \\implies$ স্থির $c$-এ $P \\propto \\rho$, তাই চাপ $2$ গুণ',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `13-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: চাপ ও একক আয়তনের গতিশক্তি ($P = \\frac{2}{3}E_v$) ও স্বাধীনতার মাত্রা',
      generate: (rng) => {
        const cases = [
          {
            sig: 'p-ev-rel',
            q: 'একক আয়তনে আদর্শ গ্যাসের গতিশক্তি $E_v$ হলে গ্যাসের চাপ $P$-এর সাথে এর সম্পর্ক কোনটি?',
            ans: '$P = \\dfrac{2}{3}E_v$',
            d: ['$P = \\dfrac{1}{3}E_v$', '$P = \\dfrac{3}{2}E_v$', '$P = \\dfrac{1}{2}E_v$'],
            formula: '$P = \\dfrac{1}{3}\\rho c^2 = \\dfrac{2}{3}\\left(\\dfrac{1}{2}\\rho c^2\\right) = \\dfrac{2}{3}E_v$',
            why: 'একক আয়তনের গতিশক্তি $E_v = \\frac{1}{2}\\rho c^2$-এর সাথে $\\frac{2}{3}$ গুণ করলে $\\frac{1}{3}\\rho c^2 = P$ পাওয়া যায়।',
            step: '$E_v = \\frac{1}{2}\\rho c^2$ এবং $P = \\frac{1}{3}\\rho c^2 = \\dfrac{2}{3}\\left(\\frac{1}{2}\\rho c^2\\right) = \\dfrac{2}{3}E_v$',
          },
          {
            sig: 'p-ev-num',
            q: 'একক আয়তনে কোনো আদর্শ গ্যাসের গতিশক্তি $300\\,\\text{J m}^{-3}$ হলে গ্যাসটির চাপ কত?',
            ans: '$200\\,\\text{Pa}$',
            d: ['$450\\,\\text{Pa}$', '$100\\,\\text{Pa}$', '$150\\,\\text{Pa}$'],
            formula: '$P = \\dfrac{2}{3}E_v$',
            why: 'গ্যাসের চাপ একক আয়তনের গতিশক্তির দুই-তৃতীয়াংশ হওয়ায় $P = \\frac{2}{3}\\times 300 = 200\\,\\text{Pa}$।',
            step: '$P = \\dfrac{2}{3}E_v = \\dfrac{2}{3}\\times 300 = 200\\,\\text{Pa}$',
          },
          {
            sig: 'ev-from-p',
            q: 'কোনো আদর্শ গ্যাসের চাপ $10^5\\,\\text{Pa}$ হলে এর প্রতি একক আয়তনে গতিশক্তি কত?',
            ans: '$1.5\\times 10^5\\,\\text{J m}^{-3}$',
            d: ['$6.67\\times 10^4\\,\\text{J m}^{-3}$', '$3\\times 10^5\\,\\text{J m}^{-3}$', '$0.5\\times 10^5\\,\\text{J m}^{-3}$'],
            formula: '$E_v = \\dfrac{3}{2}P$',
            why: '$P = \\frac{2}{3}E_v$ সমীকরণটি উল্টে লিখলে $E_v = \\frac{3}{2}P = 1.5\\times 10^5\\,\\text{J m}^{-3}$ পাওয়া যায়।',
            step: '$E_v = \\dfrac{3}{2}P = 1.5 \\times 10^5\\,\\text{J m}^{-3}$',
          },
          {
            sig: 'dof-mono',
            q: 'এক-পারমাণবিক আদর্শ গ্যাসের (যেমন $\\text{He}, \\text{Ne}$) স্বাধীনতার মাত্রা ($f$) কত?',
            ans: '$3$',
            d: ['$5$', '$6$', '$2$'],
            formula: 'এক-পারমাণবিক গ্যাস: $f = 3$ (রৈখিক ৩টি)',
            why: 'একটি বিন্দু-সদৃশ পরমাণু কেবল $x, y, z$ তিনটি অক্ষ বরাবর রৈখিক গতিতে চলতে পারে; তাই স্বাধীনতার মাত্রা $f = 3$।',
            step: 'এক-পারমাণবিক গ্যাসের শুধু ৩টি রৈখিক গতির মাত্রা থাকে ($f = 3$; দ্বি-পারমাণবিক $5$)',
          },
          {
            sig: 'dof-diatomic',
            q: 'সাধারণ তাপমাত্রায় দ্বি-পারমাণবিক গ্যাসের ($\\text{O}_2, \\text{N}_2$) স্বাধীনতার মাত্রা এবং প্রতি অণুর গড় শক্তি কত?',
            ans: '$f = 5, \\; E = \\dfrac{5}{2}k_B T$',
            d: ['$f = 3, \\; E = \\dfrac{3}{2}k_B T$', '$f = 6, \\; E = 3k_B T$', '$f = 2, \\; E = k_B T$'],
            formula: '$E = \\dfrac{f}{2}k_B T \\quad (\\text{দ্বি-পারমাণবিক: } f = 5)$',
            why: 'সাধারণ তাপমাত্রায় দ্বি-পারমাণবিক অণুর ৩টি রৈখিক ও ২টি ঘূর্ণন মোট $5$টি স্বাধীনতার মাত্রা থাকে, এবং প্রতি মাত্রায় $\\frac{1}{2}k_B T$ শক্তি হিসেবে মোট শক্তি $\\frac{5}{2}k_B T$।',
            step: 'দ্বি-পারমাণবিক গ্যাসে ৩টি রৈখিক + ২টি ঘূর্ণন = ৫টি স্বাধীনতার মাত্রা, শক্তি $\\frac{5}{2}k_B T$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `13-f2-${c.sig}`,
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

  // #14: গড় মুক্ত পথ (λ) ও ঘনত্ব/চাপের সম্পর্ক (১০টি MCQ)
  14: [
    {
      formulaLabel: 'সূত্র ১: গড় মুক্ত পথের সাথে ঘনত্ব ($\\rho$) ও ব্যাসের ($d$) সম্পর্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'mfp-jnu16',
            q: 'গ্যাস অণুর গড় মুক্ত পথ ($\\lambda$) গ্যাসের **ঘনত্বের ($\\rho$)** সাথে কীভাবে সম্পর্কিত? [JnU A 16-17]',
            ans: 'ব্যস্তানুপাতিক ($\\lambda \\propto 1/\\rho$)',
            d: ['বর্গের ব্যস্তানুপাতিক ($\\lambda \\propto 1/\\rho^2$)', 'সমানুপাতিক ($\\lambda \\propto \\rho$)', 'বর্গের সমানুপাতিক'],
            formula: '$\\lambda = \\dfrac{m}{\\sqrt{2}\\pi d^2 \\rho} \\implies \\lambda \\propto \\dfrac{1}{\\rho}$',
            why: 'সূত্রের হরে ঘনত্বের ঘাত ১ ($\\rho^1$); তাই $\\lambda$ ঘনত্বের শুধু ব্যস্তানুপাতিক (বর্গের ব্যস্তানুপাতিক সম্পর্কটি ব্যাস $d$-এর জন্য)।',
            step: '$\\lambda = \\dfrac{m}{\\sqrt{2}\\pi d^2 \\rho} \\implies \\lambda \\propto \\dfrac{1}{\\rho}$ (বর্গ নয়!)',
          },
          {
            sig: 'mfp-diam',
            q: 'গ্যাস অণুর গড় মুক্ত পথ ($\\lambda$) অণুর **ব্যাসের ($d$)** সাথে কীভাবে সম্পর্কিত?',
            ans: 'বর্গের ব্যস্তানুপাতিক ($\\lambda \\propto 1/d^2$)',
            d: ['ব্যস্তানুপাতিক ($\\lambda \\propto 1/d$)', 'সমানুপাতিক ($\\lambda \\propto d$)', 'বর্গের সমানুপাতিক'],
            formula: '$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n} \\implies \\lambda \\propto \\dfrac{1}{d^2}$',
            why: 'অণুর সংঘর্ষ প্রস্থচ্ছেদ $\\pi d^2$ হরে থাকায় গড় মুক্ত পথ ব্যাসের বর্গের ব্যস্তানুপাতিক হয়।',
            step: 'সূত্রে হরে $d^2$ থাকায় $\\lambda \\propto \\dfrac{1}{d^2}$',
          },
          {
            sig: 'mfp-maxwell',
            q: 'ম্যাক্সওয়েলের সূত্রানুসারে গড় মুক্ত পথের সঠিক সমীকরণ কোনটি?',
            ans: '$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}$',
            d: ['$\\lambda = \\dfrac{1}{\\pi d^2 n}$', '$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d n}$', '$\\lambda = \\dfrac{\\sqrt{2}}{\\pi d^2 n}$'],
            formula: 'ম্যাক্সওয়েলের সূত্র: $\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}$',
            why: 'সব অণুকে গতিশীল ধরে আপেক্ষিক গড় বেগ হিসাব করলে হরে অতিরিক্ত $\\sqrt{2}$ উৎপাদকটি আসে; ক্লসিয়াসের সূত্রে $\\sqrt{2}$ থাকে না।',
            step: 'সব অণু গতিশীল ধরে ম্যাক্সওয়েলের সূত্রে হরে $\\sqrt{2}$ আসে: $\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}$',
          },
          {
            sig: 'mfp-rho-2x',
            q: 'কোনো গ্যাসের ঘনত্ব দ্বিগুণ ($2\\rho$) করা হলে অণুগুলোর গড় মুক্ত পথ কত গুণ হবে?',
            ans: 'অর্ধেক ($\\lambda/2$)',
            d: ['এক-চতুর্থাংশ ($\\lambda/4$)', 'দ্বিগুণ ($2\\lambda$)', 'অপরিবর্তিত'],
            formula: '$\\lambda \\propto \\dfrac{1}{\\rho}$',
            why: 'ঘনত্বের সাথে ব্যস্তানুপাতিক সম্পর্ক হওয়ায় ঘনত্ব দ্বিগুণ করলে সংঘর্ষ ঘন হয় এবং গড় মুক্ত পথ ঠিক অর্ধেক হয়।',
            step: '$\\lambda \\propto \\dfrac{1}{\\rho}$, তাই ঘনত্ব দ্বিগুণ হলে গড় মুক্ত পথ অর্ধেক হয়',
          },
          {
            sig: 'mfp-d-2x',
            q: 'একই ঘনত্বে অণুর ব্যাস দ্বিগুণ ($2d$) হলে গড় মুক্ত পথ কত গুণ হবে?',
            ans: 'এক-চতুর্থাংশ ($\\lambda/4$)',
            d: ['অর্ধেক ($\\lambda/2$)', 'চারগুণ ($4\\lambda$)', 'দ্বিগুণ ($2\\lambda$)'],
            formula: '$\\lambda \\propto \\dfrac{1}{d^2}$',
            why: 'গড় মুক্ত পথ ব্যাসের বর্গের ব্যস্তানুপাতিক বলে ব্যাস দ্বিগুণ করলে $\\lambda$ কমে $\\frac{1}{2^2} = \\frac{1}{4}$ গুণ হয়।',
            step: '$\\lambda \\propto \\dfrac{1}{d^2} \\implies \\dfrac{1}{2^2} = \\dfrac{1}{4}$ গুণ',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `14-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: চাপ ($P$) ও তাপমাত্রার ($T$) সাথে $\\lambda$-এর সম্পর্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'mfp-p',
            q: 'স্থির তাপমাত্রায় গ্যাসের চাপ ($P$) বাড়ালে গড় মুক্ত পথ ($\\lambda$)-এর কী পরিবর্তন হবে?',
            ans: 'হ্রাস পাবে ($\\lambda \\propto 1/P$)',
            d: ['বৃদ্ধি পাবে', 'অপরিবর্তিত থাকবে', 'বর্গের সমানুপাতে বাড়বে'],
            formula: '$\\lambda = \\dfrac{k_B T}{\\sqrt{2}\\pi d^2 P} \\implies \\lambda \\propto \\dfrac{1}{P}$',
            why: 'স্থির তাপমাত্রায় চাপ বাড়ালে অণুগুলো কাছাকাছি আসে ও ঘনত্ব বাড়ে; ফলে পরপর সংঘর্ষের মধ্যবর্তী দূরত্ব $\\lambda$ কমে যায়।',
            step: 'স্থির তাপমাত্রায় $\\lambda = \\dfrac{k_B T}{\\sqrt{2}\\pi d^2 P} \\implies \\lambda \\propto \\dfrac{1}{P}$',
          },
          {
            sig: 'mfp-t',
            q: 'স্থির চাপে গ্যাসের পরম তাপমাত্রা ($T$) দ্বিগুণ করলে গড় মুক্ত পথ ($\\lambda$) কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['অর্ধেক', '$4$ গুণ', '$\\sqrt{2}$ গুণ'],
            formula: '$\\lambda = \\dfrac{k_B T}{\\sqrt{2}\\pi d^2 P} \\implies \\lambda \\propto T \\;(\\text{স্থির } P)$',
            why: 'স্থির চাপে তাপমাত্রা দ্বিগুণ করলে গ্যাসের আয়তন দ্বিগুণ হয় ও ঘনত্ব অর্ধেক হয়; ফলে গড় মুক্ত পথও দ্বিগুণ ($2$ গুণ) হয়।',
            step: 'স্থির চাপে $\\lambda \\propto T$, তাই পরম তাপমাত্রা দ্বিগুণ করলে $\\lambda$ দ্বিগুণ হয়',
          },
          {
            sig: 'mfp-clausius',
            q: 'ক্লসিয়াসের (Clausius) গড় মুক্ত পথের সমীকরণ কোনটি (একটি অণু গতিশীল ও বাকিগুলো স্থির ধরে)?',
            ans: '$\\lambda = \\dfrac{1}{\\pi d^2 n}$',
            d: ['$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}$', '$\\lambda = \\dfrac{3}{4\\pi d^2 n}$', '$\\lambda = \\dfrac{1}{2\\pi d^2 n}$'],
            formula: 'ক্লসিয়াস: $\\lambda = \\dfrac{1}{\\pi d^2 n}$',
            why: 'বাকি অণুগুলো স্থির ধরায় ক্লসিয়াসের সূত্রে কোনো $\\sqrt{2}$ বা $\\frac{3}{4}$ ধ্রুবক থাকে না (বোল্টজম্যানে $\\frac{3}{4}$ এবং ম্যাক্সওয়েলে $\\frac{1}{\\sqrt{2}}$ থাকে)।',
            step: 'ক্লসিয়াসের সূত্রে $\\sqrt{2}$ থাকে না, বোল্টজম্যানে $\\frac{3}{4}$ এবং ম্যাক্সওয়েলে $\\frac{1}{\\sqrt{2}}$ থাকে',
          },
          {
            sig: 'mfp-def',
            q: 'পরপর দুটি সংঘর্ষের মধ্যবর্তী গড় দূরত্বকে কী বলে?',
            ans: 'গড় মুক্ত পথ ($\\lambda$)',
            d: ['তরঙ্গদৈর্ঘ্য', 'বিস্তার', 'দশা পার্থক্য'],
            formula: '$\\lambda = \\dfrac{\\text{মোট অতিক্রান্ত দূরত্ব}}{\\text{মোট সংঘর্ষ সংখ্যা}}$',
            why: 'অণু দুটি ক্রমিক সংঘর্ষের মাঝে মুক্তভাবে সরলরেখায় গড়ে যে দূরত্ব অতিক্রম করে তাকে গড় মুক্ত পথ ($\\lambda$) বলে।',
            step: 'দুটি ক্রমিক সংঘর্ষের মধ্যবর্তী গড় অতিক্রান্ত দূরত্বই গড় মুক্ত পথ',
          },
          {
            sig: 'mfp-const-v',
            q: 'আবদ্ধ পাত্রে (স্থির আয়তন ও স্থির $n$) গ্যাসের তাপমাত্রা বাড়ালে গড় মুক্ত পথের কী হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            d: ['বৃদ্ধি পাবে', 'হ্রাস পাবে', 'শূন্য হবে'],
            formula: '$\\lambda = \\dfrac{1}{\\sqrt{2}\\pi d^2 n}, \\quad n = \\dfrac{N}{V}$',
            why: 'আবদ্ধ পাত্রে আয়তন $V$ ও অণুর সংখ্যা $N$ স্থির থাকায় একক আয়তনে অণুর সংখ্যা $n$ বদলায় না; ফলে তাপমাত্রা বাড়লেও $\\lambda$ অপরিবর্তিত থাকে।',
            step: 'স্থির আয়তনে $n = N/V$ ধ্রুবক থাকায় $\\lambda = \\frac{1}{\\sqrt{2}\\pi d^2 n}$ অপরিবর্তিত থাকে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `14-f2-${c.sig}`,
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

  // #15: আর্দ্রতামিতি ও পরিমাপক যন্ত্র (১০টি MCQ)
  15: [
    {
      formulaLabel: 'সূত্র ১: হাইগ্রোমিটার বনাম হাইড্রোমিটার ও আবহাওয়ার পূর্বাভাস',
      generate: (rng) => {
        const cases = [
          {
            sig: 'hygro-jnu24',
            q: 'বায়ুতে জলীয় বাষ্পের পরিমাণ বা আর্দ্রতা পরিমাপক যন্ত্রের নাম কী? [JnU A 24-25 S2]',
            ans: 'হাইগ্রোমিটার (Hygrometer)',
            d: ['হাইড্রোমিটার (Hydrometer)', 'ব্যারোমিটার (Barometer)', 'ম্যানোমিটার (Manometer)'],
            formula: 'হাইগ্রোমিটার (Hygrometer) $\\Rightarrow$ বায়ুর আর্দ্রতা',
            why: 'হাইগ্রোমিটার দিয়ে বায়ুতে জলীয় বাষ্প বা আর্দ্রতা মাপা হয়; আর হাইড্রোমিটার দিয়ে তরলের আপেক্ষিক গুরুত্ব মাপা হয়।',
            step: 'বায়ুর আর্দ্রতা মাপার যন্ত্র হলো হাইগ্রোমিটার',
          },
          {
            sig: 'hydro-trap',
            q: 'তরলের আপেক্ষিক গুরুত্ব বা ঘনত্ব পরিমাপক যন্ত্র কোনটি?',
            ans: 'হাইড্রোমিটার (Hydrometer)',
            d: ['হাইগ্রোমিটার (Hygrometer)', 'পাইরোমিটার', 'অ্যানিমোমিটার'],
            formula: 'হাইড্রোমিটার (Hydrometer) $\\Rightarrow$ তরলের আপেক্ষিক গুরুত্ব/ঘনত্ব',
            why: '"হাইড্রো" (Hydro) শব্দের অর্থ পানি/তরল; তাই তরলের ঘনত্ব মাপতে হাইড্রোমিটার ব্যবহৃত হয়।',
            step: 'হাইড্রোমিটার (Hydro = তরল/পানি) তরলের ঘনত্ব/আপেক্ষিক গুরুত্ব মাপে',
          },
          {
            sig: 'bulb-small-diff',
            q: 'শুষ্ক ও সিক্ত বাল্ব হাইগ্রোমিটারে দুই থার্মোমিটারের পাঠের পার্থক্য খুব **কম** হলে কী বোঝায়?',
            ans: 'বায়ুর আপেক্ষিক আর্দ্রতা খুব বেশি (বৃষ্টি/ভ্যাপসা আবহাওয়া)',
            d: ['বায়ু খুব শুষ্ক', 'আপেক্ষিক আর্দ্রতা শূন্য', 'আবহাওয়া সম্পূর্ণ পরিষ্কার থাকবে'],
            formula: '$\\theta = \\theta_1 - G(\\theta_1 - \\theta_2)$',
            why: 'পাঠের পার্থক্য $(\\theta_1 - \\theta_2)$ কম মানে সিক্ত বাল্ব থেকে পানি বাষ্পীভূত হচ্ছে না—অর্থাৎ বায়ু ইতোমধ্যেই প্রায় সম্পৃক্ত ও আর্দ্রতা খুব বেশি।',
            step: 'পার্থক্য কম মানে বাষ্পীভবন কম হচ্ছে $\\implies$ বায়ু জলীয় বাষ্পে প্রায় সম্পৃক্ত (উচ্চ আর্দ্রতা)',
          },
          {
            sig: 'bulb-zero-diff',
            q: 'শুষ্ক ও সিক্ত বাল্বের তাপমাত্রা সমান ($\\theta_1 = \\theta_2$) হলে আপেক্ষিক আর্দ্রতা কত?',
            ans: '$100\\%$',
            d: ['$0\\%$', '$50\\%$', '$75\\%$'],
            formula: '$\\theta_1 = \\theta_2 \\implies$ শিশিরাঙ্ক $\\theta = \\theta_1 \\implies f = F$',
            why: 'বাষ্পীভবন সম্পূর্ণ বন্ধ থাকায় বায়ুর তাপমাত্রাই শিশিরাঙ্কের সমান ($f = F$); ফলে $R = \\frac{f}{F}\\times 100\\% = 100\\%$।',
            step: '$\\theta_1 = \\theta_2$ হলে বায়ু সম্পূর্ণ সম্পৃক্ত, তাই আপেক্ষিক আর্দ্রতা $100\\%$',
          },
          {
            sig: 'baro-sudden',
            q: 'ব্যারোমিটারের পারদ স্তম্ভের উচ্চতা হঠাৎ দ্রুত নেমে গেলে কী পূর্বাভাস পাওয়া যায়?',
            ans: 'ঝড়ের সম্ভাবনা',
            d: ['শুষ্ক ও রৌদ্রোজ্জ্বল আবহাওয়া', 'তীব্র শীত', 'কোনো পরিবর্তন নয়'],
            formula: 'ব্যারোমিটার পাঠ হঠাৎ হ্রাস $\\Rightarrow$ নিম্নচাপ ও ঝড়ের পূর্বাভাস',
            why: 'বায়ুমণ্ডলীয় চাপ হঠাৎ কমে গেলে গভীর নিম্নচাপ সৃষ্টি হয় এবং আশপাশ থেকে প্রবল বেগে বাতাস ছুটে আসে—যা ঝড়ের সংকেত।',
            step: 'বায়ুচাপ হঠাৎ কমে গেলে নিম্নচাপ ও ঝড়ের পূর্বাভাস পাওয়া যায়',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `15-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: আপেক্ষিক আর্দ্রতা ($R = \\frac{f}{F}\\times 100\\%$) ও শিশিরাঙ্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'rh-num-1',
            q: 'কোনো দিন শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপ $f = 12\\,\\text{mm Hg}$ এবং বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $F = 20\\,\\text{mm Hg}$ হলে আপেক্ষিক আর্দ্রতা কত?',
            ans: '$60\\%$',
            d: ['$40\\%$', '$80\\%$', '$166\\%$'],
            formula: '$R = \\dfrac{f}{F}\\times 100\\%$',
            why: 'লবে ছোট মান (শিশিরাঙ্কে বাষ্পচাপ $f = 12$) ও হরে বড় মান ($F = 20$) বসালে $\\frac{12}{20}\\times 100\\% = 60\\%$ আসে।',
            step: '$R = \\dfrac{f}{F}\\times 100\\% = \\dfrac{12}{20}\\times 100\\% = 60\\%$',
          },
          {
            sig: 'rh-num-2',
            q: '$f = 15\\,\\text{mm Hg}$ এবং $F = 25\\,\\text{mm Hg}$ হলে ওই দিনের আপেক্ষিক আর্দ্রতা কত?',
            ans: '$60\\%$',
            d: ['$75\\%$', '$50\\%$', '$40\\%$'],
            formula: '$R = \\dfrac{f}{F}\\times 100\\%$',
            why: '$\\frac{15}{25} = \\frac{3}{5} = 0.6$, যা শতকরায় প্রকাশ করলে $60\\%$ হয়।',
            step: '$R = \\dfrac{15}{25}\\times 100\\% = 60\\%$',
          },
          {
            sig: 'rh-num-3',
            q: 'কোনো স্থানের আপেক্ষিক আর্দ্রতা $50\\%$ এবং বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $18\\,\\text{mm Hg}$ হলে শিশিরাঙ্কে বাষ্পচাপ ($f$) কত?',
            ans: '$9\\,\\text{mm Hg}$',
            d: ['$36\\,\\text{mm Hg}$', '$12\\,\\text{mm Hg}$', '$6\\,\\text{mm Hg}$'],
            formula: '$R = \\dfrac{f}{F}\\times 100\\% \\implies f = \\dfrac{R\\cdot F}{100\\%}$',
            why: 'আপেক্ষিক আর্দ্রতা $50\\%$ মানে উপস্থিত বাষ্পচাপ সম্পৃক্ত মানের অর্ধেক; তাই $f = \\frac{18}{2} = 9\\,\\text{mm Hg}$।',
            step: '$f = R\\times F = 0.5 \\times 18 = 9\\,\\text{mm Hg}$',
          },
          {
            sig: 'dew-point-def',
            q: 'যে তাপমাত্রায় কোনো নির্দিষ্ট আয়তনের বায়ু এর ভেতরের জলীয় বাষ্প দ্বারা সম্পৃক্ত হয় তাকে কী বলে?',
            ans: 'শিশিরাঙ্ক (Dew Point)',
            d: ['সংকট তাপমাত্রা', 'ত্রৈধ বিন্দু', 'পরম শূন্য তাপমাত্রা'],
            formula: 'শিশিরাঙ্ক: যে তাপমাত্রায় $R = 100\\%$ ($f = F$)',
            why: 'তাপমাত্রা কমাতে কমাতে যে বিন্দুতে বায়ু জলীয় বাষ্পে সম্পৃক্ত হয়ে শিশির জমতে শুরু করে তাকেই শিশিরাঙ্ক বলে।',
            step: 'যে তাপমাত্রায় বায়ু সম্পৃক্ত হয়ে শিশির জমতে শুরু করে তাই শিশিরাঙ্ক',
          },
          {
            sig: 'rh-temp-rise',
            q: 'বায়ুতে জলীয় বাষ্পের পরিমাণ ($f$) স্থির রেখে তাপমাত্রা বাড়ালে আপেক্ষিক আর্দ্রতা ($R$)-এর কী হবে?',
            ans: 'হ্রাস পাবে',
            d: ['বৃদ্ধি পাবে', 'অপরিবর্তিত থাকবে', '$100\\%$ হবে'],
            formula: '$R = \\dfrac{f}{F}\\times 100\\%$',
            why: 'তাপমাত্রা বাড়লে বায়ুর বাষ্প ধারণক্ষমতা অর্থাৎ হরের $F$ বেড়ে যায়; লব $f$ স্থির থাকায় অনুপাত $R$ কমে যায়।',
            step: 'তাপমাত্রা বাড়লে হরের $F$ বাড়ে, তাই $R = \\frac{f}{F}\\times 100\\%$ কমে যায়',
          },
          {
            sig: 'rh-glaisher-agri23',
            q: 'শুষ্ক ও সিক্ত বাল্ব হাইগ্রোমিটারের পাঠ $\\theta_1, \\theta_2$ এবং গ্লেইসারের উৎপাদক $G$ হলে শিশিরাঙ্ক ($\\theta$) নির্ণয়ের সূত্র কোনটি? [AGRI GST 23-24]',
            ans: '$\\theta = \\theta_1 - G(\\theta_1 - \\theta_2)$',
            d: ['$\\theta = \\theta_1 + G(\\theta_1 - \\theta_2)$', '$\\theta = \\theta_2 - G(\\theta_1 - \\theta_2)$', '$\\theta = G(\\theta_1 + \\theta_2)$'],
            formula: '$\\theta = \\theta_1 - G(\\theta_1 - \\theta_2)$',
            why: 'শিশিরাঙ্ক সর্বদা শুষ্ক বাল্বের তাপমাত্রা $\\theta_1$-এর চেয়ে কম বা সমান থাকে, তাই $\\theta_1$ থেকে $G(\\theta_1 - \\theta_2)$ বিয়োগ করতে হয়।',
            step: 'গ্লেইসারের সূত্রানুসারে শিশিরাঙ্ক $\\theta = \\theta_1 - G(\\theta_1 - \\theta_2)$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `15-f2-${c.sig}`,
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

  // #32 (NEW): গ্যাসের গতিশক্তি, স্বাধীনতার মাত্রা ও R-এর একক-মান (কৃষি গুচ্ছ স্পেশাল — ১২টি ইউনিক MCQ)
  32: [
    {
      formulaLabel: 'সূত্র ১: গতিশক্তি ($E_k = \\frac{f}{2}nRT$) ও স্বাধীনতার মাত্রা ($f = 3, 5, 6$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'ke-mono-agri',
            q: '$27^\\circ\\text{C}$ ($300\\,\\text{K}$) তাপমাত্রায় $2$ মোল এক-পারমাণবিক আদর্শ গ্যাসের ($f=3$) মোট গতিশক্তি কত ($R = 8.31\\,\\text{J mol}^{-1}\\text{K}^{-1}$)? [AGRI GST]',
            ans: '$7479\\,\\text{J}$ ($900R$)',
            d: ['$3739.5\\,\\text{J}$ ($450R$)', '$2493\\,\\text{J}$ ($300R$)', '$12465\\,\\text{J}$ ($1500R$)'],
            formula: '$E_k = \\dfrac{f}{2}nRT = \\dfrac{3}{2}nRT$',
            why: 'এক-পারমাণবিক গ্যাসে $f = 3$, মোল সংখ্যা $n = 2$ ও $T = 300\\,\\text{K}$ বসালে $\\frac{3}{2}\\times 2\\times 300\\,R = 900R = 7479\\,\\text{J}$।',
            step: '$E_k = \\dfrac{3}{2}nRT = \\dfrac{3}{2}\\times 2 \\times 8.31 \\times 300 = 900 \\times 8.31 = 7479\\,\\text{J}$',
          },
          {
            sig: 'ke-diatomic-agri',
            q: 'সাধারণ তাপমাত্রায় $1$ মোল দ্বি-পারমাণবিক গ্যাসের ($\\text{O}_2, \\text{N}_2$) স্বাধীনতার মাত্রা $f$ এবং মোট গতিশক্তি কত? [AGRI GST 23-24]',
            ans: '$f = 5, \\; E_k = \\dfrac{5}{2}RT$',
            d: ['$f = 3, \\; E_k = \\dfrac{3}{2}RT$', '$f = 6, \\; E_k = 3RT$', '$f = 7, \\; E_k = \\dfrac{7}{2}RT$'],
            formula: '$E_k = \\dfrac{f}{2}nRT \\quad (\\text{দ্বি-পারমাণবিক: } f = 5)$',
            why: 'দ্বি-পারমাণবিক অণুর ৩টি রৈখিক ও ২টি ঘূর্ণন মোট $5$টি স্বাধীনতার মাত্রা থাকায় $1$ মোলের মোট শক্তি $\\frac{5}{2}RT$।',
            step: 'দ্বি-পারমাণবিক গ্যাসে ৩ রৈখিক + ২ ঘূর্ণন = ৫টি স্বাধীনতার মাত্রা $\\implies E_k = \\dfrac{5}{2}RT$',
          },
          {
            sig: 'ke-polyatomic',
            q: 'অ-রৈখিক বহু-পারমাণবিক গ্যাসের (যেমন $\\text{CH}_4, \\text{H}_2\\text{O}$) স্বাধীনতার মাত্রা ($f$) সাধারণত কত?',
            ans: '$6$',
            d: ['$3$', '$5$', '$2$'],
            formula: 'অ-রৈখিক বহু-পারমাণবিক গ্যাস: $f = 3\\,(\\text{রৈখিক}) + 3\\,(\\text{ঘূর্ণন}) = 6$',
            why: 'অ-রৈখিক বহু-পারমাণবিক অণু তিনটি অক্ষ বরাবর সরতে এবং তিনটি অক্ষ ঘিরে ঘুরতে পারে; তাই স্বাধীনতার মাত্রা $6$।',
            step: 'অ-রৈখিক বহু-পারমাণবিক গ্যাসে ৩ রৈখিক + ৩ ঘূর্ণন = ৬টি স্বাধীনতার মাত্রা ($E_k = 3nRT$)',
          },
          {
            sig: 'ke-temp-only',
            q: 'একই তাপমাত্রায় $1$ মোল $\\text{H}_2$ এবং $1$ মোল $\\text{O}_2$ গ্যাসের গড় রৈখিক গতিশক্তির অনুপাত কত?',
            ans: '$1 : 1$ (সমান)',
            d: ['$16 : 1$', '$4 : 1$', '$1 : 16$'],
            formula: '$E_{k(\\text{trans})} = \\dfrac{3}{2}nRT$',
            why: 'রৈখিক গড় গতিশক্তির সূত্রে মোলার ভর $M$ নেই; তাই একই তাপমাত্রায় যেকোনো দুটি গ্যাসের রৈখিক গতিশক্তি সমান ($1:1$)।',
            step: 'রৈখিক গতিশক্তি $E_k = \\dfrac{3}{2}RT$ কেবল তাপমাত্রার ওপর নির্ভর করে—মোলার ভরের ওপর নয়!',
          },
          {
            sig: 'gamma-diatomic',
            q: 'স্বাধীনতার মাত্রা $f = 5$ বিশিষ্ট দ্বি-পারমাণবিক গ্যাসের মোলার আপেক্ষিক তাপের অনুপাত ($\\gamma = 1 + \\frac{2}{f}$) কত?',
            ans: '$1.40$ ($\\frac{7}{5}$)',
            d: ['$1.67$ ($\\frac{5}{3}$)', '$1.33$ ($\\frac{4}{3}$)', '$1.50$ ($\\frac{3}{2}$)'],
            formula: '$\\gamma = 1 + \\dfrac{2}{f}$',
            why: 'দ্বি-পারমাণবিক গ্যাসের জন্য $f = 5$ বসালে $\\gamma = 1 + \\frac{2}{5} = \\frac{7}{5} = 1.40$ পাওয়া যায় ($1.67$ এক-পারমাণবিকের, $1.33$ বহু-পারমাণবিকের)।',
            step: '$\\gamma = 1 + \\dfrac{2}{5} = 1.40$',
          },
          {
            sig: 'ke-single-mol',
            q: 'প্রতি স্বাধীনতার মাত্রায় প্রতিটি গ্যাস অণুর গড় গতিশক্তি (শক্তির সমবিভাজন নীতি অনুযায়ী) কত?',
            ans: '$\\dfrac{1}{2}k_B T$',
            d: ['$\\dfrac{3}{2}k_B T$', '$k_B T$', '$\\dfrac{1}{2}RT$'],
            formula: 'শক্তির সমবিভাজন নীতি: $E_{\\text{প্রতি মাত্রা}} = \\dfrac{1}{2}k_B T$',
            why: 'তাপীয় সাম্যাবস্থায় একটি অণুর প্রতিটি স্বাধীনতার মাত্রায় সমান পরিমাণ $\\frac{1}{2}k_B T$ গড় শক্তি বণ্টিত থাকে ($\\frac{1}{2}RT$ হলো ১ মোলের জন্য)।',
            step: 'শক্তির সমবিভাজন নীতি: প্রতিটি অণুর প্রতি স্বাধীনতার মাত্রায় গড় শক্তি $= \\dfrac{1}{2}k_B T$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `32-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: সর্বজনীন গ্যাস ধ্রুবক ($R$) ও বোল্টজম্যান ধ্রুবক ($k_B$)-এর মান-একক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'r-latm-agri',
            q: 'লিটার-অ্যাটমস্ফিয়ার এককে সর্বজনীন গ্যাস ধ্রুবক $R$-এর মান কত? [AGRI GST 22-23]',
            ans: '$0.0821\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$',
            d: ['$8.314\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$', '$1.987\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$', '$8.314\\times 10^7\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$'],
            formula: '$R = \\dfrac{PV}{nT} = \\dfrac{1\\,\\text{atm}\\times 22.414\\,\\text{L}}{1\\,\\text{mol}\\times 273.15\\,\\text{K}}$',
            why: 'STP-তে লিটার ও অ্যাটমস্ফিয়ার এককে মান বসালে $0.0821$ পাওয়া যায়; $8.314$ হলো জুল (SI) এককে।',
            step: 'L-atm এককে $R = 0.0821\\,\\text{L atm mol}^{-1}\\text{K}^{-1}$',
          },
          {
            sig: 'r-cal-agri',
            q: 'ক্যালরি এককে সর্বজনীন গ্যাস ধ্রুবক $R$-এর মান প্রায় কত?',
            ans: '$1.987 \\approx 2\\,\\text{cal mol}^{-1}\\text{K}^{-1}$',
            d: ['$8.314\\,\\text{cal mol}^{-1}\\text{K}^{-1}$', '$0.0821\\,\\text{cal mol}^{-1}\\text{K}^{-1}$', '$4.2\\,\\text{cal mol}^{-1}\\text{K}^{-1}$'],
            formula: '$R_{\\text{cal}} = \\dfrac{R_{\\text{J}}}{4.184}$',
            why: '$1\\,\\text{cal} \\approx 4.184\\,\\text{J}$ হওয়ায় $8.314\\,\\text{J}$-কে $4.184$ দিয়ে ভাগ করলে প্রায় $1.987 \\approx 2\\,\\text{cal mol}^{-1}\\text{K}^{-1}$ আসে।',
            step: '$R = \\dfrac{8.314}{4.184} \\approx 1.987 \\approx 2\\,\\text{cal mol}^{-1}\\text{K}^{-1}$',
          },
          {
            sig: 'r-cgs',
            q: 'CGS এককে সর্বজনীন গ্যাস ধ্রুবক $R$-এর মান কোনটি?',
            ans: '$8.314\\times 10^7\\,\\text{erg mol}^{-1}\\text{K}^{-1}$',
            d: ['$8.314\\times 10^5\\,\\text{erg mol}^{-1}\\text{K}^{-1}$', '$8.314\\times 10^{-7}\\,\\text{erg mol}^{-1}\\text{K}^{-1}$', '$0.0821\\,\\text{erg mol}^{-1}\\text{K}^{-1}$'],
            formula: '$1\\,\\text{J} = 10^7\\,\\text{erg}$',
            why: 'SI মান $8.314\\,\\text{J mol}^{-1}\\text{K}^{-1}$-কে $10^7$ দিয়ে গুণ করলেই সরাসরি CGS এককে $8.314\\times 10^7\\,\\text{erg mol}^{-1}\\text{K}^{-1}$ পাওয়া যায়।',
            step: '$1\\,\\text{J} = 10^7\\,\\text{erg} \\implies R = 8.314\\times 10^7\\,\\text{erg mol}^{-1}\\text{K}^{-1}$',
          },
          {
            sig: 'kb-value',
            q: 'বোল্টজম্যান ধ্রুবক ($k_B = R/N_A$)-এর SI মান ও একক কোনটি? [AGRI GST 20-21]',
            ans: '$1.38\\times 10^{-23}\\,\\text{J K}^{-1}$',
            d: ['$8.314\\,\\text{J K}^{-1}$', '$6.023\\times 10^{23}\\,\\text{J K}^{-1}$', '$1.38\\times 10^{23}\\,\\text{J K}^{-1}$'],
            formula: '$k_B = \\dfrac{R}{N_A}$',
            why: 'প্রতি মোলের গ্যাস ধ্রুবক $R = 8.314$-কে অ্যাভোগ্যাড্রো সংখ্যা $6.023\\times 10^{23}$ দিয়ে ভাগ করলে প্রতি অণুর ধ্রুবক $k_B = 1.38\\times 10^{-23}\\,\\text{J K}^{-1}$ পাওয়া যায়।',
            step: '$k_B = \\dfrac{8.314}{6.023\\times 10^{23}} = 1.38\\times 10^{-23}\\,\\text{J K}^{-1}$',
          },
          {
            sig: 'r-dimension',
            q: 'সর্বজনীন গ্যাস ধ্রুবক $R$-এর মাত্রা সমীকরণ কোনটি?',
            ans: '$[ML^2T^{-2}N^{-1}\\Theta^{-1}]$',
            d: ['$[MLT^{-2}\\Theta^{-1}]$', '$[ML^2T^{-2}\\Theta^{-1}]$', '$[ML^{-1}T^{-2}]$'],
            formula: '$R = \\dfrac{PV}{nT} = \\dfrac{\\text{কাজ}}{\\text{মোল}\\times\\text{তাপমাত্রা}}$',
            why: 'লবে কাজ/শক্তি $[ML^2T^{-2}]$ এবং হরে মোল $[N]$ ও তাপমাত্রা $[\\Theta]$ থাকায় মাত্রা দাঁড়ায় $[ML^2T^{-2}N^{-1}\\Theta^{-1}]$।',
            step: '$R = \\dfrac{PV}{nT} \\implies [ML^2T^{-2}N^{-1}\\Theta^{-1}]$',
          },
          {
            sig: 'r-meaning',
            q: 'সর্বজনীন গ্যাস ধ্রুবক $R$ কী নির্দেশ করে?',
            ans: '$1$ মোল আদর্শ গ্যাসের তাপমাত্রা $1\\,\\text{K}$ বাড়ালে স্থির চাপে কৃতকাজ',
            d: ['$1$টি অণুর গতিশক্তি', '$1\\,\\text{kg}$ গ্যাসের অভ্যন্তরীণ শক্তি', 'গ্যাসের ঘনত্ব'],
            formula: '$W = P\\Delta V = nR\\Delta T$',
            why: 'স্থির চাপে $n = 1$ মোল এবং তাপমাত্রা বৃদ্ধি $\\Delta T = 1\\,\\text{K}$ বসালে কৃতকাজ $W = R$ হয়—এটাই $R$-এর ভৌত তাৎপর্য।',
            step: '$W = P\\Delta V = nR\\Delta T$; $n=1, \\Delta T=1\\,\\text{K}$ হলে $W = R$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `32-f2-${c.sig}`,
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
