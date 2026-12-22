import type { PhysicsTypeItem } from '../types/physics';

export const CH7_VECTOR: PhysicsTypeItem[] = [
  {
    id: 35,
    chapterId: 'vector',
    title: 'স্কেলার (ডট) ও ভেক্টর (ক্রস) গুণন এবং একক ভেক্টর',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JnU A 25-26, 24-25 S1 (MCQ)', 'AGRI GST (MCQ)'],
    speedShortcut:
      '$\\vec{A}\\cdot\\hat{A} = |\\vec{A}|$! লম্ব হলে ডট গুণফল $= 0$, সমান্তরাল হলে $\\frac{A_x}{B_x}=\\frac{A_y}{B_y}=\\frac{A_z}{B_z}$! চক্র: $\\hat{i}\\to\\hat{j}\\to\\hat{k}$ ($+$), উল্টো ($-$), তাই $\\hat{i}\\times(\\hat{i}\\times\\hat{j}) = \\hat{i}\\times\\hat{k} = -\\hat{j}$!',
    formulas: [
      {
        id: '35-1',
        label: 'একক ভেক্টর ও ডট গুণন ($\\vec{A}\\cdot\\hat{A} = |\\vec{A}|$)',
        latex: '\\begin{gathered} \\hat{A} = \\dfrac{\\vec{A}}{|\\vec{A}|}, \\quad \\vec{A}\\cdot\\hat{A} = |\\vec{A}| \\\\[4pt] \\vec{A}\\cdot\\vec{B} = A_xB_x + A_yB_y + A_zB_z = AB\\cos\\theta \\end{gathered}',
        note: 'যেকোনো ভেক্টর ও তার একক ভেক্টরের ডট গুণফল = ভেক্টরটির মান [JnU A 25-26]!',
      },
      {
        id: '35-2',
        label: 'লম্ব ও সমান্তরাল হওয়ার শর্ত',
        latex: '\\begin{gathered} \\text{লম্ব: } \\vec{A}\\cdot\\vec{B} = 0 \\\\[4pt] \\text{সমান্তরাল: } \\vec{A}\\times\\vec{B} = \\vec{0} \\iff \\dfrac{A_x}{B_x}=\\dfrac{A_y}{B_y}=\\dfrac{A_z}{B_z} \\end{gathered}',
        note: 'অজানা $m$ বের করতে লম্ব বললে $\\vec{A}\\cdot\\vec{B}=0$, সমান্তরাল বললে সহগের অনুপাত সমান!',
      },
      {
        id: '35-3',
        label: 'আয়ত একক ভেক্টরের চক্রাকার ক্রস গুণন',
        latex: '\\begin{gathered} \\hat{i}\\times\\hat{j}=\\hat{k}, \\quad \\hat{j}\\times\\hat{k}=\\hat{i}, \\quad \\hat{k}\\times\\hat{i}=\\hat{j} \\\\[4pt] \\hat{i}\\times\\hat{i}=\\vec{0}, \\quad |\\vec{A}\\cdot\\vec{B}|=|\\vec{A}\\times\\vec{B}| \\Rightarrow \\theta=45^\\circ \\end{gathered}',
        note: 'উল্টো চক্রে ঋণাত্মক ($\\hat{i}\\times\\hat{k}=-\\hat{j}$) [JnU A 24-25 S1]!',
      },
    ],
    whenAndUnits: [
      'কোনো ভেক্টর $\\vec{r}$ ও তার নিজের একক ভেক্টর $\\hat{r}$-এর স্কেলার গুণফল চাইলে দীর্ঘ হিসাব না করে সরাসরি $|\\vec{r}| = \\sqrt{x^2+y^2+z^2}$ বসাবে।',
      'দুটি ভেক্টর **পরস্পর লম্ব** বলে অজানা মান ($m$ বা $a$) চাইলে সরাসরি $A_xB_x + A_yB_y + A_zB_z = 0$ সমীকরণ লিখবে।',
      'দুটি ভেক্টর **সমান্তরাল** হলে নির্ণায়ক না ভেঙে সহগগুলোর অনুপাত $\\frac{A_x}{B_x} = \\frac{A_y}{B_y} = \\frac{A_z}{B_z}$ সমান করলেই ৫ সেকেন্ডে উত্তর।',
      'একাধিক ক্রস গুণন যেমন $\\hat{i}\\times(\\hat{i}\\times\\hat{j})$ থাকলে আগে ব্র্যাকেটের ভেতরের অংশ ($\\hat{i}\\times\\hat{j}=\\hat{k}$) বের করে তারপর বাইরের গুণন করবে।',
      'যদি $|\\vec{A}\\cdot\\vec{B}| = |\\vec{A}\\times\\vec{B}|$ হয় তবে $\\cos\\theta = \\sin\\theta \\implies \\tan\\theta = 1 \\implies \\theta = 45^\\circ$।',
    ],
    basicDerivation:
      'একক ভেক্টরের সংজ্ঞানুসারে $\\hat{A} = \\frac{\\vec{A}}{|\\vec{A}|}$। তাই $\\vec{A}\\cdot\\hat{A} = \\frac{\\vec{A}\\cdot\\vec{A}}{|\\vec{A}|} = \\frac{|\\vec{A}|^2}{|\\vec{A}|} = |\\vec{A}|$। ডট গুণনে $\\cos 90^\\circ = 0$ হওয়ায় লম্ব ভেক্টরের ডট গুণফল শূন্য এবং ক্রস গুণনে $\\sin 0^\\circ = 0$ হওয়ায় সমান্তরাল ভেক্টরের ক্রস গুণফল শূন্য। ডানহাতি স্ক্রু নিয়মে $\\hat{i}\\to\\hat{j}\\to\\hat{k}$ ঘড়ির কাঁটার বিপরীতে ধনাত্মক ও উল্টো ক্রমে ঋণাত্মক হয়।',
    solvedExamples: [
      {
        source: 'JnU A 25-26 (MCQ)',
        problem: '$\\vec{r} = 5\\hat{i} + 2\\hat{j} + 3\\hat{k}$ এবং এর একক ভেক্টর $\\hat{r}$-এর স্কেলার গুণফল কত?',
        steps: [
          {
            label: 'ধাপ ১ (১০-সেকেন্ড শর্টকাট)',
            content: '$\\vec{r}\\cdot\\hat{r} = |\\vec{r}|$।',
          },
          {
            label: 'ধাপ ২ (মান নির্ণয়)',
            content: '$|\\vec{r}| = \\sqrt{5^2 + 2^2 + 3^2} = \\sqrt{25 + 4 + 9} = \\sqrt{38}$।',
          },
        ],
        answer: '$\\sqrt{38}$',
      },
      {
        source: 'JnU A 24-25 S1 (MCQ)',
        problem: '$\\hat{i}\\times(\\hat{i}\\times\\hat{j})$-এর মান কত?',
        steps: [
          {
            label: 'ধাপ ১ (ব্র্যাকেটের ভেতর)',
            content: 'চক্র অনুযায়ী $\\hat{i}\\times\\hat{j} = \\hat{k}$।',
          },
          {
            label: 'ধাপ ২ (বাইরের ক্রস গুণন)',
            content: '$\\hat{i}\\times\\hat{k} = -\\hat{j}$ (উল্টো চক্র তাই মাইনাস)।',
          },
        ],
        answer: '$-\\hat{j}$',
      },
    ],
    jnuTrap:
      'ক্রস গুণন বিনিময় বিধি মানে না ($\\hat{i}\\times\\hat{k} = -\\hat{j}$, $+\\hat{j}$ নয়!), আর ব্র্যাকেটের অবস্থান বদলালে উত্তর বদলে যায়: $(\\hat{i}\\times\\hat{i})\\times\\hat{j} = \\vec{0}$ কিন্তু $\\hat{i}\\times(\\hat{i}\\times\\hat{j}) = -\\hat{j}$!',
  },
  {
    id: 36,
    chapterId: 'vector',
    title: 'ভেক্টরের লব্ধি ($R$), সর্বোচ্চ-সর্বনিম্ন লব্ধি ও কোণ শর্টকাট',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JnU A (MCQ)', 'AGRI GST (MCQ)'],
    speedShortcut:
      'সমান মানের দুটি ভেক্টর ($P=Q$) হলে $R = 2P\\cos(\\alpha/2)$ — মুখস্থ টেবিল: $0^\\circ \\to 2P$, $60^\\circ \\to \\sqrt{3}P$, $90^\\circ \\to \\sqrt{2}P$, $120^\\circ \\to P$, $180^\\circ \\to 0$!',
    formulas: [
      {
        id: '36-1',
        label: 'সামান্তরিক সূত্র ও সমান ভেক্টরের শর্টকাট',
        latex: '\\begin{gathered} R = \\sqrt{P^2 + Q^2 + 2PQ\\cos\\alpha} \\\\[4pt] P=Q \\implies R = 2P\\cos\\left(\\dfrac{\\alpha}{2}\\right) \\end{gathered}',
        note: '$P=Q=R$ হলে কোনো হিসাব ছাড়াই $\\alpha = 120^\\circ$!',
      },
      {
        id: '36-2',
        label: 'সর্বোচ্চ-সর্বনিম্ন লব্ধি ও সম্ভাব্য সীমা',
        latex: '\\begin{gathered} R_{\\max} = P+Q, \\quad R_{\\min} = |P-Q| \\\\[4pt] P = \\dfrac{R_{\\max}+R_{\\min}}{2}, \\quad Q = \\dfrac{R_{\\max}-R_{\\min}}{2} \\end{gathered}',
        note: 'যেকোনো লব্ধি অবশ্যই $|P-Q| \\le R \\le P+Q$ সীমার ভেতরে থাকতে হবে!',
      },
      {
        id: '36-3',
        label: 'লব্ধির দিক ও লম্ব লব্ধির শর্ত',
        latex: '\\begin{gathered} \\tan\\theta = \\dfrac{Q\\sin\\alpha}{P + Q\\cos\\alpha} \\\\[4pt] R \\perp P \\;(\\theta=90^\\circ) \\implies \\cos\\alpha = -\\dfrac{P}{Q} \\end{gathered}',
        note: 'সমান ভেক্টরের ($P=Q$) লব্ধি মধ্যবর্তী কোণকে সমদ্বিখণ্ডিত করে ($\\theta = \\alpha/2$)',
      },
    ],
    whenAndUnits: [
      'দুটি সমান মানের ভেক্টর ($P = Q$) দেওয়া থাকলে বড় বর্গমূলে না গিয়ে সরাসরি $0^\\circ \\to 2P, \\; 60^\\circ \\to \\sqrt{3}P, \\; 90^\\circ \\to \\sqrt{2}P, \\; 120^\\circ \\to P, \\; 180^\\circ \\to 0$ টেবিল ব্যবহার করবে।',
      'সর্বোচ্চ ও সর্বনিম্ন লব্ধি দেওয়া থাকলে যোগ করে ২ দিয়ে ভাগ করলে বড় ভেক্টর ($P$) এবং বিয়োগ করে ২ দিয়ে ভাগ করলে ছোট ভেক্টর ($Q$) মিলবে।',
      'নিচের কোন মানটি লব্ধি হতে পারে না—এমন প্রশ্নে $|P-Q|$ ও $P+Q$ সীমার বাইরের অপশনটি বেছে নেবে।',
      'লব্ধি ক্ষুদ্রতর ভেক্টর $P$-এর সাথে লম্ব ($\\theta=90^\\circ$) হলে হর শূন্য হয়: $P+Q\\cos\\alpha = 0 \\implies \\cos\\alpha = -\\frac{P}{Q}$।',
    ],
    basicDerivation:
      'সামান্তরিক সূত্র থেকে $R^2 = P^2 + Q^2 + 2PQ\\cos\\alpha$। যখন $P=Q$, তখন $R^2 = 2P^2(1+\\cos\\alpha) = 4P^2\\cos^2(\\alpha/2) \\implies R = 2P\\cos(\\alpha/2)$। $\\cos\\alpha$-এর সর্বোচ্চ মান $+1$ ($\\alpha=0^\\circ$) ও সর্বনিম্ন মান $-1$ ($\\alpha=180^\\circ$) বসালে যথাক্রমে $R_{\\max}=P+Q$ ও $R_{\\min}=|P-Q|$ পাওয়া যায়।',
    solvedExamples: [
      {
        source: 'ভর্তি পরীক্ষা স্ট্যান্ডার্ড (MCQ)',
        problem: 'দুটি ভেক্টরের সর্বোচ্চ লব্ধি $17\\,\\text{N}$ এবং সর্বনিম্ন লব্ধি $7\\,\\text{N}$। ভেক্টর দুটি পরস্পর লম্বভাবে ক্রিয়া করলে লব্ধি কত?',
        steps: [
          {
            label: 'ধাপ ১ (ভেক্টর দুটি বের করা)',
            content: '$P = \\dfrac{17+7}{2} = 12\\,\\text{N}$ এবং $Q = \\dfrac{17-7}{2} = 5\\,\\text{N}$।',
          },
          {
            label: 'ধাপ ২ (লম্ব লব্ধি)',
            content: '$\\alpha = 90^\\circ \\implies R = \\sqrt{12^2 + 5^2} = \\sqrt{169} = 13\\,\\text{N}$।',
          },
        ],
        answer: '$13\\,\\text{N}$',
      },
    ],
    jnuTrap:
      '$P = Q = R$ হলে মধ্যবর্তী কোণ $60^\\circ$ নয়, **$120^\\circ$**! কারণ $2P\\cos(120^\\circ/2) = 2P\\cos 60^\\circ = P$। আর $\\tan\\theta$ সূত্রে যার সাথে কোণ চাওয়া হয়েছে, সেই ভেক্টর ($P$) নিচে একা বসে!',
  },
  {
    id: 37,
    chapterId: 'vector',
    title: 'নদী-নৌকা (ন্যূনতম সময় বনাম দূরত্ব) ও বৃষ্টি-ছাতা আপেক্ষিক বেগ',
    tier: 'high',
    examFocus: 'both',
    examTags: ['JnU A (MCQ)', 'AGRI GST (MCQ)'],
    speedShortcut:
      'ন্যূনতম সময়: স্রোতের সাথে $90^\\circ$ কোণে ($t_{\\min}=d/v$); ন্যূনতম দূরত্ব (সোজাসুজি): $\\cos\\alpha = -u/v$ (যেমন $u = v/2 \\Rightarrow \\alpha = 120^\\circ$!), সময় $t = \\frac{d}{\\sqrt{v^2-u^2}}$; ছাতা $\\tan\\theta = \\frac{v_{\\text{man}}}{v_{\\text{rain}}}$!',
    formulas: [
      {
        id: '37-1',
        label: 'ন্যূনতম সময়ে নদী পার (Shortest Time)',
        latex: '\\begin{gathered} \\alpha = 90^\\circ, \\quad t_{\\min} = \\dfrac{d}{v} \\\\[4pt] \\text{পার্শ্ব সরণ (Drift): } x = u \\cdot t_{\\min} = \\dfrac{ud}{v} \\end{gathered}',
        note: 'ন্যূনতম সময়ের ক্ষেত্রে স্রোতের বেগ $u$-এর ওপর সময় $t_{\\min}$ নির্ভর করে না!',
      },
      {
        id: '37-2',
        label: 'ন্যূনতম দূরত্বে (সোজাসুজি) নদী পার',
        latex: '\\begin{gathered} \\cos\\alpha = -\\dfrac{u}{v} \\;(v > u \\text{ শর্ত}) \\\\[4pt] t = \\dfrac{d}{\\sqrt{v^2 - u^2}} \\end{gathered}',
        note: '$u = \\frac{v}{2} \\Rightarrow \\alpha = 120^\\circ$, $u = \\frac{v}{\\sqrt{2}} \\Rightarrow \\alpha = 135^\\circ$!',
      },
      {
        id: '37-3',
        label: 'বৃষ্টি-ছাতা ও আপেক্ষিক বেগ',
        latex: '\\begin{gathered} \\tan\\theta = \\dfrac{v_{\\text{man}}}{v_{\\text{rain}}} \\;(\\text{উলম্বের সাথে}) \\\\[4pt] v_{\\text{rel}} = \\sqrt{v_{\\text{rain}}^2 + v_{\\text{man}}^2} \\end{gathered}',
        note: 'বিপরীতমুখী দুটি গাড়ির আপেক্ষিক বেগ $v_1 + v_2$, একইমুখী হলে $|v_1 - v_2|$',
      },
    ],
    whenAndUnits: [
      'প্রশ্নে **"ন্যূনতম সময়ে"** নদী পার হতে বললে স্রোতের সাথে কোণ সর্বদা $\\alpha = 90^\\circ$, সময় $t_{\\min} = d/v$ এবং পার্শ্ব সরণ $x = u \\cdot t_{\\min}$।',
      'প্রশ্নে **"ন্যূনতম দূরত্বে"** বা **"ঠিক সোজাসুজি অপর পাড়ে"** পৌঁছাতে বললে স্রোতের অনুভূমিক উপাংশ কাটতে হবে: $u + v\\cos\\alpha = 0 \\implies \\cos\\alpha = -u/v$ (শর্ত: নৌকার বেগ $v >$ স্রোতের বেগ $u$)।',
      'বৃষ্টি খাড়া নিচে পড়ার সময় হাঁটতে বা সাইকেল চালাতে গেলে **উলম্বের সাথে** ছাতা ধরার কোণ $\\tan\\theta = \\frac{v_{\\text{man}}}{v_{\\text{rain}}}$।',
      'সব বেগ একই এককে ($\\text{m s}^{-1}$ বা $\\text{km h}^{-1}$) রেখে অনুপাত নেবে।',
    ],
    basicDerivation:
      'নদীর প্রস্থ $d$ বরাবর নৌকার লম্ব বেগ উপাংশ $v\\sin\\alpha$, তাই পারাপারের সময় $t = \\frac{d}{v\\sin\\alpha}$। $\\sin\\alpha$ সর্বোচ্চ ($=1$) হলে সময় ন্যূনতম হয়, অর্থাৎ $\\alpha = 90^\\circ$। আবার সোজাসুজি পৌঁছাতে স্রোত বরাবর মোট বেগ শূন্য হতে হয়: $u + v\\cos\\alpha = 0 \\implies \\cos\\alpha = -u/v$, তখন লম্ব বেগ $\\sqrt{v^2-u^2}$। বৃষ্টির ক্ষেত্রে আপেক্ষিক বেগ $\\vec{v}_{rm} = \\vec{v}_r - \\vec{v}_m$ হওয়ায় উলম্বের সাথে কোণ $\\tan\\theta = v_m/v_r$।',
    solvedExamples: [
      {
        source: 'ভর্তি পরীক্ষা স্ট্যান্ডার্ড (MCQ)',
        problem: 'স্রোতের বেগ $4\\,\\text{km h}^{-1}$ এবং স্থির পানিতে নৌকার বেগ $8\\,\\text{km h}^{-1}$। ঠিক সোজাসুজি অপর পাড়ে যেতে স্রোতের সাথে কত কোণে নৌকা চালাতে হবে?',
        steps: [
          {
            label: 'ধাপ ১ (সোজাসুজি পারাপারের শর্ত)',
            content: '$\\cos\\alpha = -\\dfrac{u}{v} = -\\dfrac{4}{8} = -\\dfrac{1}{2}$।',
          },
          {
            label: 'ধাপ ২ (কোণ নির্ণয়)',
            content: '$\\cos 120^\\circ = -\\dfrac{1}{2}$, তাই স্রোতের সাথে $\\alpha = 120^\\circ$ কোণে চালাতে হবে।',
          },
        ],
        answer: '$120^\\circ$',
      },
    ],
    jnuTrap:
      '**"ন্যূনতম সময়"** ($90^\\circ$, এতে নৌকা ভাটিতে ভেসে যায়) আর **"ন্যূনতম দূরত্ব / সোজাসুজি"** ($\\alpha > 90^\\circ$, $\\cos\\alpha = -u/v$)—এই দুটি শব্দ প্রশ্নে খুব মন দিয়ে পড়বে! আর ছাতার কোণে উলম্বের সাথে বললে $\\frac{v_{\\text{man}}}{v_{\\text{rain}}}$ (অনুভূমিকের সাথে বললে উল্টে যায়)।',
  },
  {
    id: 38,
    chapterId: 'vector',
    title: 'লম্ব অভিক্ষেপ (Projection), সামান্তরিক-ত্রিভুজের ক্ষেত্রফল ও উপাংশ',
    tier: 'medium',
    examFocus: 'both',
    examTags: ['JnU A (MCQ)', 'AGRI GST (MCQ)'],
    speedShortcut:
      'যার ওপর অভিক্ষেপ, তার মান নিচে! $\\vec{B}$-এর ওপর $\\vec{A}$-এর অভিক্ষেপ $= \\frac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|}$; সামান্তরিকের ক্ষেত্রফল $= |\\vec{A}\\times\\vec{B}|$, ত্রিভুজ $= \\frac{1}{2}|\\vec{A}\\times\\vec{B}|$!',
    formulas: [
      {
        id: '38-1',
        label: 'লম্ব অভিক্ষেপ (Scalar Projection)',
        latex: '\\begin{gathered} \\vec{B}\\text{-এর ওপর } \\vec{A}\\text{-এর অভিক্ষেপ} = A\\cos\\theta = \\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{B}|} \\\\[4pt] \\vec{A}\\text{-এর ওপর } \\vec{B}\\text{-এর অভিক্ষেপ} = \\dfrac{\\vec{A}\\cdot\\vec{B}}{|\\vec{A}|} \\end{gathered}',
        note: 'সহজ মন্ত্র: "যার ওপর (on/along), তার মান ($|\\cdot|$) হরে বসবে!"',
      },
      {
        id: '38-2',
        label: 'সামান্তরিক ও ত্রিভুজের ক্ষেত্রফল',
        latex: '\\begin{gathered} \\text{সন্নিহিত বাহু } \\vec{A},\\vec{B} \\Rightarrow \\text{সামান্তরিক} = |\\vec{A}\\times\\vec{B}| = AB\\sin\\theta \\\\[4pt] \\text{ত্রিভুজ} = \\dfrac{1}{2}|\\vec{A}\\times\\vec{B}|, \\quad \\text{কর্ণ } \\vec{d}_1,\\vec{d}_2 \\Rightarrow \\text{সামান্তরিক} = \\dfrac{1}{2}|\\vec{d}_1\\times\\vec{d}_2| \\end{gathered}',
        note: 'বাহু দিলে $|\\vec{A}\\times\\vec{B}|$, কিন্তু কর্ণ দিলে সামনে $\\frac{1}{2}$ বসে!',
      },
      {
        id: '38-3',
        label: 'অক্ষের সাথে কোণ ও উপাংশ বিভাজন',
        latex: '\\begin{gathered} F_x = F\\cos\\theta, \\quad F_y = F\\sin\\theta \\\\[4pt] \\cos\\theta_x = \\dfrac{A_x}{|\\vec{A}|} \\end{gathered}',
        note: '$X$-অক্ষের ($\\hat{i}$) ওপর $\\vec{A}$-এর অভিক্ষেপ = শুধু $A_x$',
      },
    ],
    whenAndUnits: [
      'এক ভেক্টরের ওপর অন্য ভেক্টরের **লম্ব অভিক্ষেপ** চাইলে ডট গুণফলকে সবসময় *"যার ওপর"* অভিক্ষেপ বলা হয়েছে তার মান দিয়ে ভাগ করবে।',
      'সামান্তরিকের দুটি **সন্নিহিত বাহু** দেওয়া থাকলে ক্ষেত্রফল $= |\\vec{A}\\times\\vec{B}|$; আর দুটি **কর্ণ** দেওয়া থাকলে বা **ত্রিভুজের** ক্ষেত্রফল চাইলে $\\frac{1}{2}|\\vec{A}\\times\\vec{B}|$।',
      '$X$-অক্ষের সাথে কোনো ভেক্টর $\\vec{A}$-এর কোণ চাইলে $\\cos\\theta_x = \\frac{A_x}{|\\vec{A}|}$ বসাবে।',
    ],
    basicDerivation:
      'ডট গুণন $\\vec{A}\\cdot\\vec{B} = AB\\cos\\theta$ থেকে $\\vec{B}$-এর দিকে $\\vec{A}$-এর উপাংশ বা লম্ব অভিক্ষেপ $A\\cos\\theta = \\frac{\\vec{A}\\cdot\\vec{B}}{B}$। অন্যদিকে $\\vec{A}$ ও $\\vec{B}$ সন্নিহিত বাহু হলে সামান্তরিকের ভূমি $A$ ও উচ্চতা $B\\sin\\theta$, ফলে ক্ষেত্রফল $= AB\\sin\\theta = |\\vec{A}\\times\\vec{B}|$, আর কর্ণ দিয়ে সামান্তরিক দুটি সমান ত্রিভুজে ভাগ হয় বলে ত্রিভুজের ক্ষেত্রফল এর অর্ধেক।',
    solvedExamples: [
      {
        source: 'ভর্তি পরীক্ষা স্ট্যান্ডার্ড (MCQ)',
        problem: '$\\vec{B} = 6\\hat{i} - 3\\hat{j} + 2\\hat{k}$-এর ওপর $\\vec{A} = 2\\hat{i} + 2\\hat{j} + \\hat{k}$-এর লম্ব অভিক্ষেপ কত?',
        steps: [
          {
            label: 'ধাপ ১ (ডট গুণফল)',
            content: '$\\vec{A}\\cdot\\vec{B} = (2)(6) + (2)(-3) + (1)(2) = 12 - 6 + 2 = 8$।',
          },
          {
            label: 'ধাপ ২ (যার ওপর তার মান)',
            content: '$|\\vec{B}| = \\sqrt{6^2 + (-3)^2 + 2^2} = \\sqrt{49} = 7 \\implies \\text{অভিক্ষেপ} = \\dfrac{8}{7}$।',
          },
        ],
        answer: '$\\dfrac{8}{7}$',
      },
    ],
    jnuTrap:
      'অভিক্ষেপের প্রশ্নে লবে ডট গুণফল ঠিক করলেও অনেকেই হরে ভুল ভেক্টরের মান বসিয়ে দেয়! মনে রাখবে: **যার ওপর অভিক্ষেপ**, তার মান নিচে বসবে। আর সামান্তরিকের **কর্ণ** দেওয়া থাকলে $\\frac{1}{2}$ গুণ করতে ভুলবে না!',
  },
  {
    id: 39,
    chapterId: 'vector',
    title: 'ভেক্টর ক্যালকুলাস — গ্রেডিয়েন্ট, ডাইভারজেন্স ও কার্ল',
    tier: 'medium',
    examFocus: 'jnu',
    examTags: ['JnU A (MCQ)', 'ভেক্টর অপারেটর কমন কনসেপ্ট'],
    speedShortcut:
      'গ্রেডিয়েন্ট ($\\nabla\\phi$): স্কেলার $\\to$ ভেক্টর; ডাইভারজেন্স ($\\nabla\\cdot\\vec{V}=0$): **সলিনয়ডাল** (অসংকোচনীয়); কার্ল ($\\nabla\\times\\vec{V}=\\vec{0}$): **অঘূর্ণনশীল ও সংরক্ষণশীল**!',
    formulas: [
      {
        id: '39-1',
        label: 'নাবলা ($\\nabla$) অপারেটর ও গ্রেডিয়েন্ট',
        latex: '\\begin{gathered} \\vec{\\nabla} = \\hat{i}\\dfrac{\\partial}{\\partial x} + \\hat{j}\\dfrac{\\partial}{\\partial y} + \\hat{k}\\dfrac{\\partial}{\\partial z} \\\\[4pt] \\text{grad}\\,\\phi = \\vec{\\nabla}\\phi \\;(\\text{স্কেলার} \\to \\text{ভেক্টর}) \\end{gathered}',
        note: 'গ্রেডিয়েন্ট স্কেলার ক্ষেত্রের সর্বোচ্চ পরিবর্তনের হার ও দিক নির্দেশ করে',
      },
      {
        id: '39-2',
        label: 'ডাইভারজেন্স ও সলিনয়ডাল শর্ত',
        latex: '\\begin{gathered} \\text{div}\\,\\vec{V} = \\vec{\\nabla}\\cdot\\vec{V} = \\dfrac{\\partial V_x}{\\partial x}+\\dfrac{\\partial V_y}{\\partial y}+\\dfrac{\\partial V_z}{\\partial z} \\\\[4pt] \\vec{\\nabla}\\cdot\\vec{V} = 0 \\iff \\text{সলিনয়ডাল (অসংকোচনীয়)} \\\\[4pt] \\vec{\\nabla}\\cdot\\vec{r} = 3 \\end{gathered}',
        note: '$\\vec{\\nabla}\\cdot\\vec{V}$ একটি **স্কেলার** রাশি; $>0$ হলে প্রসারণ, $<0$ হলে সংকোচন',
      },
      {
        id: '39-3',
        label: 'কার্ল ও অঘূর্ণনশীল / সংরক্ষণশীল শর্ত',
        latex: '\\begin{gathered} \\text{curl}\\,\\vec{V} = \\vec{\\nabla}\\times\\vec{V} \\;(\\text{ভেক্টর রাশি}) \\\\[4pt] \\vec{\\nabla}\\times\\vec{V} = \\vec{0} \\iff \\text{অঘূর্ণনশীল ও সংরক্ষণশীল} \\\\[4pt] \\vec{\\nabla}\\times\\vec{r} = \\vec{0}, \\quad \\vec{\\nabla}\\times(\\vec{\\nabla}\\phi) = \\vec{0} \\end{gathered}',
        note: 'অবস্থান ভেক্টর $\\vec{r}=x\\hat{i}+y\\hat{j}+z\\hat{k}$-এর ডাইভারজেন্স $3$ এবং কার্ল $\\vec{0}$!',
      },
    ],
    whenAndUnits: [
      'কোনো ভেক্টর ক্ষেত্র **সলিনয়ডাল (Solenoidal)** বা অসংকোচনীয় বলে অজানা ধ্রুবক চাইলে $\\frac{\\partial V_x}{\\partial x} + \\frac{\\partial V_y}{\\partial y} + \\frac{\\partial V_z}{\\partial z} = 0$ বসাবে।',
      '**অঘূর্ণনশীল (Irrotational)** বা **সংরক্ষণশীল (Conservative)** বললে শর্ত হলো কার্ল শূন্য ($\\vec{\\nabla}\\times\\vec{V} = \\vec{0}$)।',
      'আংশিক অন্তরীকরণে $\\frac{\\partial}{\\partial x}$ করার সময় $y$ ও $z$-কে ধ্রুবক ধরে নেবে।',
      'ভেক্টর অভেদ মনে রাখবে: $\\vec{\\nabla}\\cdot\\vec{r} = 3$, $\\vec{\\nabla}\\times\\vec{r} = \\vec{0}$, এবং $\\vec{\\nabla}\\times(\\vec{\\nabla}\\phi) = \\vec{0}$।',
    ],
    basicDerivation:
      'ভেক্টর ডিফারেনশিয়াল অপারেটর $\\vec{\\nabla}$ স্কেলার ক্ষেত্র $\\phi$-এর ওপর ক্রিয়া করে গ্রেডিয়েন্ট ($\\vec{\\nabla}\\phi$, ভেক্টর) দেয়। ভেক্টর ক্ষেত্র $\\vec{V}$-এর সাথে ডট গুণনে ডাইভারজেন্স ($\\vec{\\nabla}\\cdot\\vec{V}$, স্কেলার) পাওয়া যায় যা একক আয়তনে ফ্লাক্সের নেট নির্গমন বোঝায়; এটি শূন্য হলে ক্ষেত্রটি সলিনয়ডাল। ক্রস গুণনে কার্ল ($\\vec{\\nabla}\\times\\vec{V}$, ভেক্টর) পাওয়া যায় যা ঘূর্ণন প্রবণতা বোঝায়; এটি শূন্য হলে ক্ষেত্রটি অঘূর্ণনশীল ও সংরক্ষণশীল।',
    solvedExamples: [
      {
        source: 'ভর্তি পরীক্ষা স্ট্যান্ডার্ড (MCQ)',
        problem: '$a$-এর মান কত হলে $\\vec{V} = ax\\hat{i} + 2y\\hat{j} - 5z\\hat{k}$ ভেক্টর ক্ষেত্রটি সলিনয়ডাল হবে?',
        steps: [
          {
            label: 'ধাপ ১ (সলিনয়ডাল শর্ত)',
            content: '$\\vec{\\nabla}\\cdot\\vec{V} = \\dfrac{\\partial(ax)}{\\partial x} + \\dfrac{\\partial(2y)}{\\partial y} + \\dfrac{\\partial(-5z)}{\\partial z} = 0$।',
          },
          {
            label: 'ধাপ ২ (সমাধান)',
            content: '$a + 2 - 5 = 0 \\implies a = 3$।',
          },
        ],
        answer: '$3$',
      },
    ],
    jnuTrap:
      'ডাইভারজেন্স শূন্য = **সলিনয়ডাল** আর কার্ল শূন্য = **অঘূর্ণনশীল/সংরক্ষণশীল**—এই দুটি কখনোই গুলিয়ে ফেলবে না! আরেকটি কমন ফাঁদ: ডাইভারজেন্সের ফলাফল একটি **স্কেলার** রাশি, কিন্তু গ্রেডিয়েন্ট ও কার্ল উভয়ই **ভেক্টর** রাশি।',
  },
];
