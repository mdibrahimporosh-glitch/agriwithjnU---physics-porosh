import type { PhysicsTypeItem } from '../types/physics';

export const CH10_THERMODYNAMICS: PhysicsTypeItem[] = [
  {
    id: 51,
    chapterId: 'thermodynamics',
    title: 'তাপমাত্রা স্কেল রূপান্তর, তাপমাত্রার পরিবর্তন ($\\Delta F = 1.8\\Delta C$) ও ত্রুটিপূর্ণ থার্মোমিটার',
    tier: 'high',
    examFocus: 'both',
    examTags: ['AGRI GST 24-25, 21-22 (২টি MCQ)', 'JnU A (MCQ)'],
    speedShortcut:
      'স্থির পাঠ: $C=F$ হয় $-40^\\circ$-তে; $F=2C \\Rightarrow 320^\\circ\\text{F}$; $F=3C \\Rightarrow 80^\\circ\\text{F}$; $F=K \\Rightarrow 574.25^\\circ$! আর **তাপমাত্রার পরিবর্তন** চাইলে শুধু $\\Delta F = 1.8\\,\\Delta C$ (ভুলেও $+32$ যোগ করবে না!)।',
    formulas: [
      {
        id: '51-1',
        label: 'স্কেল রূপান্তর ও ত্রুটিপূর্ণ থার্মোমিটার',
        latex: '\\begin{gathered} \\dfrac{C}{5} = \\dfrac{F - 32}{9} = \\dfrac{K - 273}{5} \\\\[4pt] \\dfrac{C}{100} = \\dfrac{X - X_{\\text{ice}}}{X_{\\text{steam}} - X_{\\text{ice}}} \\end{gathered}',
        note: 'স্থির পাঠ: $C=F \\to -40^\\circ$, $F=2C \\to 320^\\circ\\text{F}$, $F=3C \\to 80^\\circ\\text{F}$ [AGRI GST 24-25]!',
      },
      {
        id: '51-2',
        label: 'তাপমাত্রার পরিবর্তন (পার্থক্য) শর্টকাট',
        latex: '\\begin{gathered} \\Delta F = 1.8\\,\\Delta C = \\dfrac{9}{5}\\,\\Delta C \\\\[4pt] \\Delta K = \\Delta C, \\quad \\text{পানির ত্রৈধ বিন্দু} = 273.16\\,\\text{K} \\end{gathered}',
        note: '$\\Delta C = 65^\\circ\\text{C} \\implies \\Delta F = 1.8\\times 65 = 117^\\circ\\text{F}$ [AGRI GST 21-22]!',
      },
    ],
    whenAndUnits: [
      'কোনো **নির্দিষ্ট তাপমাত্রা** (যেমন $F=3C$ বা $98.6^\\circ\\text{F}$) রূপান্তর করতে $\\frac{C}{5} = \\frac{F-32}{9}$ বসাবে।',
      'প্রশ্নে **"তাপমাত্রার পরিবর্তন / বৃদ্ধি / হ্রাস / পার্থক্য"** চাইলে $+32$ বা $+273$ ছাড়াই সরাসরি $\\Delta F = 1.8\\,\\Delta C$ এবং $\\Delta K = \\Delta C$ বসাবে।',
      'ত্রুটিপূর্ণ থার্মোমিটারে নিম্ন স্থিরাঙ্ক $X_{\\text{ice}}$ ও ঊর্ধ্ব স্থিরাঙ্ক $X_{\\text{steam}}$ দিলে $\\frac{C}{100} = \\frac{X - X_{\\text{ice}}}{X_{\\text{steam}} - X_{\\text{ice}}}$।',
    ],
    basicDerivation:
      'যেকোনো থার্মোমিটারের পাঠ থেকে বরফবিন্দু বিয়োগ করে মৌলিক ব্যবধান দিয়ে ভাগ করলে অনুপাত সর্বদা সমান থাকে: $\\frac{C-0}{100} = \\frac{F-32}{180} = \\frac{K-273}{100}$। দুটো তাপমাত্রার পার্থক্য নিলে ধ্রুবক $-32$ ও $-273$ কেটে গিয়ে $\\frac{\\Delta C}{5} = \\frac{\\Delta F}{9} = \\frac{\\Delta K}{5}$ হয়।',
    solvedExamples: [
      {
        source: 'AGRI GST 24-25 (MCQ)',
        problem: 'কোন তাপমাত্রায় ফারেনহাইট স্কেলের পাঠ সেলসিয়াস স্কেলের পাঠের তিনগুণ ($F = 3C$) হবে?',
        steps: [
          {
            label: 'ধাপ ১ (সমীকরণ বসানো)',
            content: '$\\dfrac{C}{5} = \\dfrac{3C - 32}{9} \\implies 9C = 15C - 160 \\implies 6C = 160 \\implies C = \\dfrac{80}{3}^\\circ\\text{C}$।',
          },
          {
            label: 'ধাপ ২ (ফারেনহাইট পাঠ)',
            content: '$F = 3C = 3\\times\\dfrac{80}{3} = 80^\\circ\\text{F}$।',
          },
        ],
        answer: '$80^\\circ\\text{F}$ (বা $26.67^\\circ\\text{C}$)',
      },
      {
        source: 'AGRI GST 21-22 (MCQ)',
        problem: 'কোনো বস্তুর তাপমাত্রা $100^\\circ\\text{C}$ থেকে কমে $35^\\circ\\text{C}$ হলে ফারেনহাইট স্কেলে তাপমাত্রার পরিবর্তন কত?',
        steps: [
          {
            label: 'ধাপ ১ (সেলসিয়াস পার্থক্য)',
            content: '$\\Delta C = 100 - 35 = 65^\\circ\\text{C}$।',
          },
          {
            label: 'ধাপ ২ (ফারেনহাইট পার্থক্য)',
            content: '$\\Delta F = 1.8\\times 65 = 117^\\circ\\text{F}$।',
          },
        ],
        answer: '$117^\\circ\\text{F}$',
      },
    ],
    jnuTrap:
      'তাপমাত্রার **পরিবর্তন** ($\\Delta C = 20^\\circ\\text{C}$) চাইলে অনেকেই ভুল করে $\\frac{9}{5}(20)+32 = 68^\\circ\\text{F}$ বা $20+273=293\\,\\text{K}$ দাগিয়ে ফেলে! মনে রাখবে পরিবর্তনে কখনো $+32$ বা $+273$ যোগ হয় না: $\\Delta F = 36^\\circ\\text{F}$ এবং $\\Delta K = 20\\,\\text{K}$!',
  },
  {
    id: 52,
    chapterId: 'thermodynamics',
    title: 'তাপগতিবিদ্যার ১ম সূত্র, সমোষ্ণ বনাম রুদ্ধতাপীয় ও $\\gamma$-এর মান',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JnU A 25-26 (MCQ)', 'AGRI GST 21-22 (MCQ)'],
    speedShortcut:
      'রুদ্ধতাপীয় সমীকরণ: $PV^\\gamma = \\text{ধ্রুবক}$ এবং $TV^{\\gamma-1} = \\text{ধ্রুবক}$ (ঢাল সমোষ্ণের $\\gamma$ গুণ খাড়া)! $\\gamma$ মুখস্থ: একপরমাণুক ($\\text{He, Ne}$) $= 1.67$, দ্বিপরমাণুক ($\\text{O}_2, \\text{N}_2$) $= 1.40$, বহুপরমাণুক ($\\text{CO}_2$) $= 1.33$!',
    formulas: [
      {
        id: '52-1',
        label: '১ম সূত্র ও চারটি তাপগতীয় প্রক্রিয়া',
        latex: '\\begin{gathered} dQ = dU + dW \\;(\\text{শক্তির সংরক্ষণ}) \\\\[4pt] \\text{সমোষ্ণ } (T\\text{ ধ্রুব}): dU=0 \\Rightarrow dQ=dW \\\\[4pt] \\text{রুদ্ধতাপীয় } (dQ=0): dW = -dU; \\quad \\text{সমআয়তন: } dW=0 \\end{gathered}',
        note: 'রুদ্ধতাপীয় প্রসারণে গ্যাস নিজ অন্তঃস্থ শক্তি খরচ করে কাজ করে বলে তাপমাত্রা **কমে**!',
      },
      {
        id: '52-2',
        label: 'রুদ্ধতাপীয় সমীকরণ ও $P$–$V$ ঢাল',
        latex: '\\begin{gathered} PV^\\gamma = \\text{ধ্রুবক}, \\quad TV^{\\gamma-1} = \\text{ধ্রুবক} \\\\[4pt] \\text{রুদ্ধতাপীয় ঢাল} = \\gamma \\times (\\text{সমোষ্ণ ঢাল}) = -\\gamma\\dfrac{P}{V} \\end{gathered}',
        note: 'রুদ্ধতাপীয় লেখ সমোষ্ণ লেখের চেয়ে $\\gamma$ গুণ বেশি খাড়া [JnU A 25-26]!',
      },
      {
        id: '52-3',
        label: 'মোলার আপেক্ষিক তাপের অনুপাত ($\\gamma = C_p/C_v$)',
        latex: '\\begin{gathered} \\gamma = 1 + \\dfrac{2}{f} \\\\[4pt] \\text{একপরমাণুক (He, Ne): } 1.67 \\;\\left(\\tfrac{5}{3}\\right) \\\\[4pt] \\text{দ্বিপরমাণুক (O}_2\\text{, N}_2\\text{): } 1.40 \\;\\left(\\tfrac{7}{5}\\right), \\; \\text{বহুপরমাণুক (CO}_2\\text{): } 1.33 \\end{gathered}',
        note: '$\\text{Ne}$ একপরমাণুক নিষ্ক্রিয় গ্যাস, তাই $\\gamma = 1.67$ [AGRI GST 21-22]!',
      },
    ],
    whenAndUnits: [
      'তাপগতিবিদ্যার ১ম সূত্র ($dQ = dU + dW$) শক্তির সংরক্ষণ নীতিরই রূপ; সরবরাহকৃত তাপ $+dQ$, সিস্টেম কর্তৃক কাজ $+dW$।',
      'রুদ্ধতাপীয় ($dQ=0$) প্রক্রিয়ার সমীকরণ চাইলে $PV^\\gamma = \\text{ধ্রুবক}$ এবং $TV^{\\gamma-1} = \\text{ধ্রুবক}$ বেছে নেবে।',
      'একপরমাণুক ($f=3 \\to 1.67$), দ্বিপরমাণুক ($f=5 \\to 1.40$), এবং বহুপরমাণুক ($f=6 \\to 1.33$) গ্যাসের $\\gamma$ সরাসরি মুখস্থ বসাবে।',
    ],
    basicDerivation:
      'গ্যাসে $dQ$ তাপ দিলে তার একটি অংশ অন্তঃস্থ শক্তি বাড়াতে ($dU = nC_v dT$) এবং বাকি অংশ বাহ্যিক কাজ করতে ($dW = P\\,dV$) ব্যয় হয়। রুদ্ধতাপীয় প্রক্রিয়ায় $dQ = 0$ বসিয়ে সমাকলন করলে $PV^\\gamma = \\text{ধ্রুবক}$ এবং আদর্শ গ্যাস সমীকরণ $PV=nRT$ বসালে $TV^{\\gamma-1} = \\text{ধ্রুবক}$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'JnU A 25-26 & AGRI GST 21-22 (MCQ)',
        problem: 'রুদ্ধতাপীয় প্রক্রিয়ার সঠিক সমীকরণ কোনটি এবং নিয়ন ($\\text{Ne}$) গ্যাসের জন্য $\\gamma$-এর মান কত?',
        steps: [
          {
            label: 'ধাপ ১ (রুদ্ধতাপীয় সমীকরণ)',
            content: '$PV^\\gamma = \\text{ধ্রুবক}$ এবং $TV^{\\gamma-1} = \\text{ধ্রুবক}$।',
          },
          {
            label: 'ধাপ ২ (নিয়নের $\\gamma$)',
            content: 'নিয়ন ($\\text{Ne}$) একটি একপরমাণুক গ্যাস ($f=3$), তাই $\\gamma = 1 + \\frac{2}{3} = \\frac{5}{3} \\approx 1.67$।',
          },
        ],
        answer: '$PV^\\gamma = \\text{ধ্রুবক}$ (বা $TV^{\\gamma-1} = \\text{ধ্রুবক}$) এবং $\\gamma = 1.67$',
      },
    ],
    jnuTrap:
      'অপশনে $TV^\\gamma = \\text{ধ্রুবক}$ ফাঁদ হিসেবে থাকে—সঠিকটি হলো **$TV^{\\gamma-1} = \\text{ধ্রুবক}$**! আর নিয়ন ($\\text{Ne}$), হিলিয়াম ($\\text{He}$), আর্গন ($\\text{Ar}$) একপরমাণুক হওয়ায় এদের $\\gamma = 1.67$, $1.40$ নয়!',
  },
  {
    id: 53,
    chapterId: 'thermodynamics',
    title: 'কার্নো ইঞ্জিনের দক্ষতা ($\\eta$) ও তাপমাত্রা পরিবর্তন শর্টকাট',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JnU A (MCQ)', 'AGRI GST (MCQ)'],
    speedShortcut:
      '$\\eta = \\left(1 - \\frac{T_2}{T_1}\\right)\\times 100\\%$ — সবসময় **কেলভিন** ($t+273$) বসাবে! যেমন $T_2=27^\\circ\\text{C}=300\\,\\text{K}, \\; T_1=327^\\circ\\text{C}=600\\,\\text{K} \\implies \\eta = 50\\%$!',
    formulas: [
      {
        id: '53-1',
        label: 'কার্নো ইঞ্জিনের দক্ষতা ($\\eta$)',
        latex: '\\begin{gathered} \\eta = \\left(1 - \\dfrac{T_2}{T_1}\\right)\\times 100\\% = \\left(1 - \\dfrac{Q_2}{Q_1}\\right)\\times 100\\% \\\\[4pt] W = Q_1 - Q_2, \\quad T_1 > T_2 \\;(\\text{কেলভিনে}) \\end{gathered}',
        note: 'কার্নো চক্রে ২টি সমোষ্ণ ও ২টি রুদ্ধতাপীয় ধাপ থাকে; $\\eta=100\\%$ পেতে $T_2=0\\,\\text{K}$ লাগে (অসম্ভব)',
      },
      {
        id: '53-2',
        label: 'তাপমাত্রা নির্ণয় ও দক্ষতা বৃদ্ধির তুলনা',
        latex: '\\begin{gathered} T_1 = \\dfrac{T_2}{1 - \\eta}, \\quad T_2 = T_1(1 - \\eta) \\\\[4pt] T_2 \\text{ কমানো } > \\; T_1 \\text{ বাড়ানো (বেশি কার্যকর)} \\end{gathered}',
        note: 'সমান পরিমাণ $\\Delta T$ পরিবর্তনে তাপগ্রাহকের তাপমাত্রা $T_2$ কমালে দক্ষতা বেশি বাড়ে!',
      },
    ],
    whenAndUnits: [
      'তাপ উৎস ($T_1$, বড়টি) ও তাপগ্রাহকের ($T_2$, ছোটটি) তাপমাত্রা সেলসিয়াসে থাকলে অবশ্যই $+273$ যোগ করে **কেলভিনে** নিয়ে সূত্রে বসাবে।',
      'ভর্তি পরীক্ষায় কমন কেলভিন মান: $27^\\circ\\text{C}=300\\,\\text{K}$, $127^\\circ\\text{C}=400\\,\\text{K}$, $227^\\circ\\text{C}=500\\,\\text{K}$, $327^\\circ\\text{C}=600\\,\\text{K}$।',
      'গৃহীত তাপ $Q_1$ ও বর্জিত তাপ $Q_2$ দিলে কাজ $W = Q_1 - Q_2$ এবং $\\eta = \\frac{W}{Q_1}\\times 100\\%$।',
    ],
    basicDerivation:
      'কার্নো প্রত্যাবর্তী চক্রে তাপের অনুপাত পরম তাপমাত্রার অনুপাতের সমান: $\\frac{Q_2}{Q_1} = \\frac{T_2}{T_1}$। তাই দক্ষতা $\\eta = \\frac{Q_1 - Q_2}{Q_1} = 1 - \\frac{Q_2}{Q_1} = 1 - \\frac{T_2}{T_1}$।',
    solvedExamples: [
      {
        source: 'ভর্তি পরীক্ষা স্ট্যান্ডার্ড (MCQ)',
        problem: 'একটি কার্নো ইঞ্জিন $227^\\circ\\text{C}$ ও $27^\\circ\\text{C}$ তাপমাত্রার মধ্যে কাজ করলে এর কর্মদক্ষতা কত?',
        steps: [
          {
            label: 'ধাপ ১ (কেলভিনে রূপান্তর)',
            content: '$T_1 = 227 + 273 = 500\\,\\text{K}$ এবং $T_2 = 27 + 273 = 300\\,\\text{K}$।',
          },
          {
            label: 'ধাপ ২ (দক্ষতা নির্ণয়)',
            content: '$\\eta = \\left(1 - \\dfrac{300}{500}\\right)\\times 100\\% = \\dfrac{2}{5}\\times 100\\% = 40\\%$।',
          },
        ],
        answer: '$40\\%$',
      },
    ],
    jnuTrap:
      'কখনোই সরাসরি সেলসিয়াস বসিয়ে $1 - \\frac{27}{327}$ করবে না—তাহলে সম্পূর্ণ ভুল উত্তর আসবে! সবসময় $+273$ যোগ করে কেলভিনে নেবে এবং বড় তাপমাত্রাটি ($T_1$) হরে রাখবে।',
  },
  {
    id: 54,
    chapterId: 'thermodynamics',
    title: 'এনট্রপি ($\\Delta S$) ও কার্নো চক্রে এনট্রপি',
    tier: 'high',
    examFocus: 'both',
    examTags: ['AGRI GST 21-22 (MCQ)', 'JnU A (MCQ)'],
    speedShortcut:
      'কার্নো চক্রে (প্রত্যাবর্তী প্রক্রিয়ায়) মোট এনট্রপি পরিবর্তন $\\Delta S = 0$! অপ্রত্যাবর্তী প্রক্রিয়ায় $\\Delta S > 0$। অবস্থা পরিবর্তনে $\\Delta S = \\frac{mL}{T}$, তাপমাত্রা পরিবর্তনে $\\Delta S = ms\\ln\\frac{T_2}{T_1}$ (একক $\\text{J K}^{-1}$)।',
    formulas: [
      {
        id: '54-1',
        label: 'এনট্রপির সংজ্ঞা ও প্রত্যাবর্তী বনাম অপ্রত্যাবর্তী',
        latex: '\\begin{gathered} \\Delta S = \\dfrac{\\Delta Q}{T} \\;(\\text{একক: } \\text{J K}^{-1}, \\; [ML^2T^{-2}\\Theta^{-1}]) \\\\[4pt] \\text{কার্নো চক্র / প্রত্যাবর্তী রুদ্ধতাপীয়: } \\Delta S = 0 \\\\[4pt] \\text{অপ্রত্যাবর্তী / প্রাকৃতিক প্রক্রিয়া: } \\Delta S > 0 \\end{gathered}',
        note: 'কার্নো চক্রে মোট এনট্রপি পরিবর্তন শূন্য [AGRI GST 21-22]! এনট্রপি = বিশৃঙ্খলার পরিমাপ',
      },
      {
        id: '54-2',
        label: 'অবস্থা পরিবর্তন ও তাপমাত্রা পরিবর্তনে এনট্রপি',
        latex: '\\begin{gathered} \\text{অবস্থা পরিবর্তন (সমতাপ): } \\Delta S = \\dfrac{mL}{T} \\\\[4pt] \\text{তাপমাত্রা পরিবর্তন: } \\Delta S = ms\\ln\\left(\\dfrac{T_2}{T_1}\\right) \\end{gathered}',
        note: '$T$ অবশ্যই কেলভিনে! বিশ্বের এনট্রপি সর্বোচ্চ হলে তাপীয় মৃত্যু (Heat Death) ঘটে',
      },
    ],
    whenAndUnits: [
      'কার্নো চক্র বা যেকোনো **প্রত্যাবর্তী** পূর্ণ চক্রে এবং প্রত্যাবর্তী **রুদ্ধতাপীয়** প্রক্রিয়ায় মোট এনট্রপির পরিবর্তন সর্বদা $\\Delta S = 0$।',
      'সকল প্রাকৃতিক ও **অপ্রত্যাবর্তী** প্রক্রিয়ায় মহাবিশ্বের এনট্রপি ক্রমাগত বৃদ্ধি পায় ($\\Delta S > 0$) এবং সর্বোচ্চ হলে তাপীয় মৃত্যু ঘটে।',
      'স্থির তাপমাত্রায় (যেমন বরফ গলা বা বাষ্পীভবন) তাপ গ্রহণ করলে $\\Delta S = \\frac{\\Delta Q}{T} = \\frac{mL}{T}$; তাপমাত্রা $T_1\\to T_2$ হলে $\\Delta S = ms\\ln(T_2/T_1)$।',
    ],
    basicDerivation:
      'কার্নো চক্রে তাপ উৎস থেকে এনট্রপি বৃদ্ধি $+\\frac{Q_1}{T_1}$ এবং তাপগ্রাহকে এনট্রপি হ্রাস $-\\frac{Q_2}{T_2}$। যেহেতু প্রত্যাবর্তী চক্রে $\\frac{Q_1}{T_1} = \\frac{Q_2}{T_2}$, তাই মোট এনট্রপি পরিবর্তন $\\Delta S = \\frac{Q_1}{T_1} - \\frac{Q_2}{T_2} = 0$।',
    solvedExamples: [
      {
        source: 'AGRI GST 21-22 (MCQ)',
        problem: 'একটি প্রত্যাবর্তী কার্নো চক্রে কার্যনির্বাহী পদার্থের মোট এনট্রপির পরিবর্তন ($\\Delta S$) কত?',
        steps: [
          {
            label: 'ধাপ ১ (এনট্রপি সমীকরণ)',
            content: '$\\Delta S = \\dfrac{Q_1}{T_1} - \\dfrac{Q_2}{T_2}$।',
          },
          {
            label: 'ধাপ ২ (কার্নো শর্ত)',
            content: 'কার্নো চক্রে $\\dfrac{Q_1}{T_1} = \\dfrac{Q_2}{T_2}$, তাই মোট এনট্রপি পরিবর্তন $\\Delta S = 0$।',
          },
        ],
        answer: '$0$ (শূন্য)',
      },
    ],
    jnuTrap:
      'কার্নো চক্রে এনট্রপি পরিবর্তন **$0$**, কিন্তু সকল প্রাকৃতিক/অপ্রত্যাবর্তী প্রক্রিয়ায় এনট্রপি **বাড়ে ($\\Delta S > 0$)**! আর $\\Delta S = \\frac{\\Delta Q}{T}$ সূত্রে $0^\\circ\\text{C}$ থাকলে হরে $0$ নয়, **$273\\,\\text{K}$** বসাবে!',
  },
  {
    id: 55,
    chapterId: 'thermodynamics',
    title: 'রেফ্রিজারেটর (COP / $K$) ও মোলার আপেক্ষিক তাপ ($C_p - C_v = R$)',
    tier: 'medium',
    examFocus: 'both',
    examTags: ['JnU A (MCQ)', 'AGRI GST (MCQ)'],
    speedShortcut:
      '$K = \\frac{Q_2}{W} = \\frac{T_2}{T_1 - T_2}$ (কেলভিন বসাবে!) এবং $K = \\frac{1-\\eta}{\\eta}$; মেয়ারের সম্পর্ক $C_p - C_v = R$, $C_v = \\frac{R}{\\gamma-1}$, $C_p = \\frac{\\gamma R}{\\gamma-1}$।',
    formulas: [
      {
        id: '55-1',
        label: 'রেফ্রিজারেটরের কার্যসম্পাদন সহগ ($K$ / COP)',
        latex: '\\begin{gathered} K = \\dfrac{Q_2}{W} = \\dfrac{Q_2}{Q_1 - Q_2} = \\dfrac{T_2}{T_1 - T_2} \\\\[4pt] K = \\dfrac{1 - \\eta}{\\eta} \\end{gathered}',
        note: 'রেফ্রিজারেটরের $K$-এর মান সাধারণত $1$-এর বেশি হয় (দক্ষতা $\\eta$ সর্বদা $<1$)',
      },
      {
        id: '55-2',
        label: 'মোলার আপেক্ষিক তাপ ($C_p, C_v$) ও মেয়ারের সূত্র',
        latex: '\\begin{gathered} C_p - C_v = R, \\quad \\dfrac{C_p}{C_v} = \\gamma \\\\[4pt] C_v = \\dfrac{R}{\\gamma - 1}, \\quad C_p = \\dfrac{\\gamma R}{\\gamma - 1} \\end{gathered}',
        note: 'একপরমাণুক: $C_v=\\frac{3}{2}R, \\; C_p=\\frac{5}{2}R$; দ্বিপরমাণুক: $C_v=\\frac{5}{2}R, \\; C_p=\\frac{7}{2}R$',
      },
    ],
    whenAndUnits: [
      'রেফ্রিজারেটর শীতল প্রকোষ্ঠ ($T_2$) থেকে $Q_2$ তাপ শোষণ করে বাহ্যিক কাজ $W$ ব্যয়ে উষ্ণ পরিবেশে ($T_1$) $Q_1 = Q_2 + W$ তাপ বর্জন করে।',
      'কার্যসম্পাদন সহগ $K$ চাইলে লবে ছোট তাপমাত্রা $T_2$ (কেলভিনে) এবং হরে পার্থক্য $(T_1 - T_2)$ বসাবে।',
      'স্থির চাপে মোলার আপেক্ষিক তাপ $C_p$ সর্বদা স্থির আয়তনের $C_v$-এর চেয়ে বড় ($C_p - C_v = R$), কারণ স্থির চাপে তাপ দিলে গ্যাস প্রসারণের জন্য অতিরিক্ত কাজও করে।',
    ],
    basicDerivation:
      'রেফ্রিজারেটর হলো কার্নো ইঞ্জিনের বিপরীত প্রক্রিয়া: $K = \\frac{Q_2}{W} = \\frac{Q_2}{Q_1-Q_2} = \\frac{T_2}{T_1-T_2}$। আবার ১ মোল আদর্শ গ্যাসের জন্য ১ম সূত্র থেকে $C_p dT = C_v dT + R dT \\implies C_p - C_v = R$। এর সাথে $C_p = \\gamma C_v$ বসালে $C_v = \\frac{R}{\\gamma-1}$ ও $C_p = \\frac{\\gamma R}{\\gamma-1}$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'ভর্তি পরীক্ষা স্ট্যান্ডার্ড (MCQ)',
        problem: 'একটি আদর্শ রেফ্রিজারেটর $270\\,\\text{K}$ এবং $300\\,\\text{K}$ তাপমাত্রার মধ্যে কাজ করলে এর কার্যসম্পাদন সহগ ($K$) কত?',
        steps: [
          {
            label: 'ধাপ ১ (সূত্র)',
            content: '$K = \\dfrac{T_2}{T_1 - T_2}$।',
          },
          {
            label: 'ধাপ ২ (মান বসানো)',
            content: '$K = \\dfrac{270}{300 - 270} = \\dfrac{270}{30} = 9$।',
          },
        ],
        answer: '$9$',
      },
    ],
    jnuTrap:
      'কার্যসম্পাদন সহগের ($K$) লবে সবসময় **শীতল প্রকোষ্ঠের ($T_2$, ছোট মান)** তাপমাত্রা বসে—ভুল করে $T_1$ বসালে উত্তর ১ বেশি হয়ে যাবে! আর $C_p - C_v = R$ হলো ১ মোল গ্যাসের জন্য (নির্দিষ্ট ভরের জন্য $c_p - c_v = R/M$)।',
  },
];
