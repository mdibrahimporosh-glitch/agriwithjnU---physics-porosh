import { pick, type SubFormulaGenerator } from '../quizCore';

// অধ্যায় ২: পর্যায়বৃত্ত গতি (#6–#10, #31) — জবি 'ক' ও কৃষি গুচ্ছের সমন্বিত MCQ জেনারেটর
export const GEN_CH2_PERIODIC_MOTION: Record<number, SubFormulaGenerator[]> = {
  // #6: SHM সর্বোচ্চ গতিশক্তি ও মোট শক্তি (১০টি MCQ)
  6: [
    {
      formulaLabel: 'সূত্র ১: মোট শক্তি ও সর্বোচ্চ গতিশক্তি ($\\frac{1}{2}kA^2 = \\frac{1}{2}m\\omega^2 A^2$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'both-jnu17',
            q: 'সরল ছন্দিত স্পন্দনরত কণার **সর্বোচ্চ গতিশক্তি** কোনটি? [JnU A 17-18]',
            ans: '$\\dfrac{1}{2}kA^2$ ও $\\dfrac{1}{2}m\\omega^2 A^2$ উভয়ই',
            d: ['শুধু $\\dfrac{1}{2}kA^2$', 'শুধু $\\dfrac{1}{2}m\\omega^2 A^2$', '$kA$'],
            formula: '$E_{k(\\max)} = \\dfrac{1}{2}kA^2 = \\dfrac{1}{2}m\\omega^2 A^2 \\quad (k = m\\omega^2)$',
            why: 'বল ধ্রুবক $k$ এবং $m\\omega^2$ পরস্পর সমান হওয়ায় $\\frac{1}{2}kA^2$ ও $\\frac{1}{2}m\\omega^2 A^2$ দুটি ভিন্ন নয়, একই শক্তির সমতুল্য রূপ।',
            step: 'যেহেতু $k = m\\omega^2$, তাই $\\frac{1}{2}kA^2$ এবং $\\frac{1}{2}m\\omega^2 A^2$ উভয়ই সমতুল্য ও সঠিক',
          },
          {
            sig: 'amp-2x-jnu16',
            q: 'সরল ছন্দিত স্পন্দনরত কণার বিস্তার দ্বিগুণ ($2A$) করলে মোট যান্ত্রিক শক্তি কত গুণ হবে? [JnU A 16-17]',
            ans: '$4$ গুণ',
            d: ['$2$ গুণ', '$8$ গুণ', 'অর্ধেক'],
            formula: '$E = \\dfrac{1}{2}kA^2 \\implies E \\propto A^2$',
            why: 'মোট শক্তি বিস্তারের বর্গের সমানুপাতিক হওয়ায় বিস্তার $2$ গুণ হলে শক্তি $2^2 = 4$ গুণ হয়।',
            step: '$E = \\frac{1}{2}kA^2 \\implies E \\propto A^2 \\implies 2^2 = 4$ গুণ',
          },
          {
            sig: 'amp-3x',
            q: 'একটি সরল ছন্দিত দোলকের বিস্তার তিনগুণ ($3A$) করলে সর্বোচ্চ গতিশক্তি কত গুণ হবে?',
            ans: '$9$ গুণ',
            d: ['$3$ গুণ', '$6$ গুণ', '$27$ গুণ'],
            formula: '$E_{k(\\max)} = \\dfrac{1}{2}kA^2 \\implies E_{k(\\max)} \\propto A^2$',
            why: 'সর্বোচ্চ গতিশক্তি বিস্তারের বর্গের সমানুপাতিক হওয়ায় বিস্তার $3$ গুণ করলে শক্তি $3^2 = 9$ গুণ হয়।',
            step: '$E_{k(\\max)} \\propto A^2 \\implies 3^2 = 9$ গুণ',
          },
          {
            sig: 'num-kA2',
            q: '$k = 200\\,\\text{N m}^{-1}$ বল ধ্রুবক ও $A = 0.1\\,\\text{m}$ বিস্তারবিশিষ্ট স্পন্দনরত কণার মোট শক্তি কত?',
            ans: '$1\\,\\text{J}$',
            d: ['$10\\,\\text{J}$', '$2\\,\\text{J}$', '$0.5\\,\\text{J}$'],
            formula: '$E = \\dfrac{1}{2}kA^2$',
            why: 'বিস্তার $(0.1)^2 = 0.01\\,\\text{m}^2$-কে $\\frac{1}{2}k = 100$ দিয়ে গুণ করলে সরাসরি $1\\,\\text{J}$ পাওয়া যায়।',
            step: '$E = \\dfrac{1}{2}kA^2 = \\dfrac{1}{2}\\times 200 \\times (0.1)^2 = 100 \\times 0.01 = 1\\,\\text{J}$',
          },
          {
            sig: 'where-ek-max',
            q: 'সরল ছন্দিত স্পন্দনরত কণার কোন অবস্থানে গতিশক্তি সর্বোচ্চ এবং বিভবশক্তি শূন্য হয়?',
            ans: 'সাম্যাবস্থানে ($x = 0$)',
            d: ['বিস্তার অবস্থানে ($x = \\pm A$)', '$x = A/2$ অবস্থানে', '$x = A/\\sqrt{2}$ অবস্থানে'],
            formula: '$E_k = \\dfrac{1}{2}k(A^2 - x^2), \\quad E_p = \\dfrac{1}{2}kx^2$',
            why: 'সাম্যাবস্থানে সরণ $x = 0$ হওয়ায় $E_p = 0$ হয় এবং পুরো যান্ত্রিক শক্তি গতিশক্তি রূপে সর্বোচ্চ মান ($\\frac{1}{2}kA^2$) ধারণ করে।',
            step: 'সাম্যাবস্থানে ($x=0$) বেগ সর্বোচ্চ ও সরণ শূন্য হওয়ায় $E_k$ সর্বোচ্চ এবং $E_p = 0$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `6-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: $x$ সরণে $E_k, E_p$ ও সমশক্তি অবস্থান',
      generate: (rng) => {
        const cases = [
          {
            sig: 'ek-eq-ep',
            q: 'সাম্যাবস্থান থেকে কত সরণে সরল ছন্দিত কণার গতিশক্তি ও বিভবশক্তি পরস্পর সমান ($E_k = E_p$) হয়?',
            ans: '$x = \\pm\\dfrac{A}{\\sqrt{2}}$',
            d: ['$x = \\pm\\dfrac{A}{2}$', '$x = \\pm\\dfrac{A}{4}$', '$x = \\pm A$'],
            formula: '$E_p = E_k \\implies \\dfrac{1}{2}kx^2 = \\dfrac{1}{2}k(A^2 - x^2)$',
            why: 'সমীকরণটি সমাধান করলে $2x^2 = A^2$ পাওয়া যায়; তাই $x = \\pm\\frac{A}{\\sqrt{2}}$ অবস্থানে মোট শক্তির অর্ধেক গতি ও অর্ধেক বিভবশক্তি থাকে।',
            step: '$\\frac{1}{2}kx^2 = \\frac{1}{2}E = \\frac{1}{4}kA^2 \\implies x = \\pm\\dfrac{A}{\\sqrt{2}}$',
          },
          {
            sig: 'half-amp-ep',
            q: 'বিস্তারের অর্ধেক সরণে ($x = A/2$) বিভবশক্তি মোট শক্তির কত অংশ?',
            ans: '$\\dfrac{1}{4}$ অংশ',
            d: ['$\\dfrac{1}{2}$ অংশ', '$\\dfrac{3}{4}$ অংশ', '$\\dfrac{1}{8}$ অংশ'],
            formula: '$\\dfrac{E_p}{E} = \\dfrac{x^2}{A^2}$',
            why: 'বিভবশক্তি সরণের বর্গের সমানুপাতিক; তাই $x = A/2$ হলে অনুপাত $\\left(\\frac{1}{2}\\right)^2 = \\frac{1}{4}$ অংশ হয়।',
            step: '$\\dfrac{E_p}{E} = \\dfrac{x^2}{A^2} = \\left(\\dfrac{1}{2}\\right)^2 = \\dfrac{1}{4}$',
          },
          {
            sig: 'half-amp-ek',
            q: 'বিস্তারের অর্ধেক সরণে ($x = A/2$) গতিশক্তি মোট শক্তির কত অংশ?',
            ans: '$\\dfrac{3}{4}$ অংশ',
            d: ['$\\dfrac{1}{4}$ অংশ', '$\\dfrac{1}{2}$ অংশ', '$\\dfrac{3}{8}$ অংশ'],
            formula: '$\\dfrac{E_k}{E} = 1 - \\dfrac{x^2}{A^2}$',
            why: '$x = A/2$ সরণে বিভবশক্তি $\\frac{1}{4}$ অংশ হওয়ায় অবশিষ্ট $1 - \\frac{1}{4} = \\frac{3}{4}$ অংশ থাকে গতিশক্তি হিসেবে।',
            step: '$\\dfrac{E_k}{E} = 1 - \\dfrac{x^2}{A^2} = 1 - \\dfrac{1}{4} = \\dfrac{3}{4}$',
          },
          {
            sig: 'energy-freq',
            q: 'সরল ছন্দিত কণার কম্পাঙ্ক $f$ হলে এর গতিশক্তি বা বিভবশক্তির কম্পাঙ্ক কত হবে?',
            ans: '$2f$',
            d: ['$f$', '$f/2$', '$4f$'],
            formula: '$E_p = \\dfrac{1}{2}kA^2\\sin^2(2\\pi ft) = \\dfrac{1}{4}kA^2[1 - \\cos(4\\pi ft)]$',
            why: 'বর্গ রাশি $\\sin^2(\\omega t)$ ও $\\cos^2(\\omega t)$-এর ফলে একটি পূর্ণ দোলনে গতিশক্তি ও বিভবশক্তি দুবার করে সর্বোচ্চ মান পায়; তাই শক্তির কম্পাঙ্ক $2f$।',
            step: 'একটি পূর্ণ দোলনে কণা সাম্যাবস্থান ও বিস্তার দুইবার অতিক্রম করে, তাই শক্তির কম্পাঙ্ক $2f$',
          },
          {
            sig: 'extreme-ep',
            q: 'বিস্তার অবস্থানে ($x = \\pm A$) সরল ছন্দিত কণার গতিশক্তি ও বিভবশক্তি যথাক্রমে কত?',
            ans: '$E_k = 0, \\; E_p = \\dfrac{1}{2}kA^2$',
            d: ['$E_k = \\dfrac{1}{2}kA^2, \\; E_p = 0$', '$E_k = E_p = \\dfrac{1}{4}kA^2$', 'উভয়ই শূন্য'],
            formula: '$E_k = \\dfrac{1}{2}k(A^2 - x^2), \\quad E_p = \\dfrac{1}{2}kx^2$',
            why: 'সর্বোচ্চ বিস্তার $x = \\pm A$ বিন্দুতে কণা মুহূর্তের জন্য থেমে যায় ($v=0$), তাই $E_k = 0$ এবং সমস্ত শক্তি বিভবশক্তি ($\\frac{1}{2}kA^2$) রূপে সঞ্চিত থাকে।',
            step: 'বিস্তার অবস্থানে বেগ $v = 0$ বলে $E_k = 0$ এবং সম্পূর্ণ শক্তি বিভবশক্তি রূপে থাকে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `6-f2-${c.sig}`,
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

  // #7: সরল দোলন গতির সমীকরণ থেকে f, A, v_max, a_max নির্ণয় (১০টি MCQ)
  7: [
    {
      formulaLabel: 'সূত্র ১: $y = A\\sin(\\omega t + \\delta)$ থেকে $A$ ও কম্পাঙ্ক $f$',
      generate: (rng) => {
        const cases = [
          {
            sig: 'jnu18-freq',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সমীকরণে কণাটির রৈখিক কম্পাঙ্ক ($f$) কত? [JnU A 18-19]',
            ans: '$\\dfrac{5}{\\pi}\\,\\text{Hz}$ (প্রায় $1.59\\,\\text{Hz}$)',
            d: ['$10\\,\\text{Hz}$', '$20\\,\\text{Hz}$', '$\\dfrac{10}{\\pi}\\,\\text{Hz}$'],
            formula: '$y = A\\sin(\\omega t + \\delta), \\quad f = \\dfrac{\\omega}{2\\pi}$',
            why: '$t$-এর সহগ $\\omega = 10$ হলো কৌণিক কম্পাঙ্ক; রৈখিক কম্পাঙ্ক পেতে একে $2\\pi$ দিয়ে ভাগ করে $\\frac{10}{2\\pi} = \\frac{5}{\\pi}\\,\\text{Hz}$ বের করতে হয়।',
            step: '$\\omega = 10 \\implies f = \\dfrac{\\omega}{2\\pi} = \\dfrac{10}{2\\pi} = \\dfrac{5}{\\pi} \\approx 1.59\\,\\text{Hz}$',
          },
          {
            sig: 'jnu18-amp',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সরল দোলন গতির সর্বাধিক সরণ (বিস্তার) কত? [JnU A 18-19]',
            ans: '$20$ একক',
            d: ['$10$ একক', '$200$ একক', '$\\pi/6$ একক'],
            formula: '$y = A\\sin(\\omega t + \\delta) \\implies y_{\\max} = A$',
            why: '$\\sin$-এর সর্বোচ্চ মান $+1$ হওয়ায় এর বাইরের সহগটিই সর্বাধিক সরণ বা বিস্তার ($A = 20$); আদি দশা $-\\frac{\\pi}{6}$ বিস্তারে প্রভাব ফেলে না।',
            step: '$y = A\\sin(\\omega t + \\delta)$ তুলনা করে $y_{\\max} = A = 20$ একক',
          },
          {
            sig: 'eq-pi-freq',
            q: '$y = 5\\sin(8\\pi t + \\pi/3)$ সমীকরণে কণাটির কম্পাঙ্ক $f$ ও পর্যায়কাল $T$ যথাক্রমে কত?',
            ans: '$f = 4\\,\\text{Hz}, \\; T = 0.25\\,\\text{s}$',
            d: ['$f = 8\\,\\text{Hz}, \\; T = 0.125\\,\\text{s}$', '$f = 2\\,\\text{Hz}, \\; T = 0.5\\,\\text{s}$', '$f = 8\\pi\\,\\text{Hz}, \\; T = 4\\,\\text{s}$'],
            formula: '$f = \\dfrac{\\omega}{2\\pi}, \\quad T = \\dfrac{1}{f}$',
            why: '$\\omega = 8\\pi$ থেকে $f = \\frac{8\\pi}{2\\pi} = 4\\,\\text{Hz}$ এবং এর বিপরীত রাশি থেকে $T = \\frac{1}{4} = 0.25\\,\\text{s}$ পাওয়া যায়।',
            step: '$\\omega = 8\\pi \\implies f = \\dfrac{8\\pi}{2\\pi} = 4\\,\\text{Hz}$ এবং $T = \\dfrac{1}{4} = 0.25\\,\\text{s}$',
          },
          {
            sig: 'eq-20pi',
            q: '$x = 4\\cos(20\\pi t)$ সমীকরণে কণাটির কম্পাঙ্ক কত?',
            ans: '$10\\,\\text{Hz}$',
            d: ['$20\\,\\text{Hz}$', '$4\\,\\text{Hz}$', '$20\\pi\\,\\text{Hz}$'],
            formula: '$x = A\\cos(\\omega t), \\quad f = \\dfrac{\\omega}{2\\pi}$',
            why: '$\\cos$ সমীকরণেও $t$-এর সহগ কৌণিক কম্পাঙ্ক $\\omega = 20\\pi$; তাই রৈখিক কম্পাঙ্ক $f = \\frac{20\\pi}{2\\pi} = 10\\,\\text{Hz}$।',
            step: '$\\omega = 20\\pi \\implies f = \\dfrac{20\\pi}{2\\pi} = 10\\,\\text{Hz}$',
          },
          {
            sig: 'eq-period',
            q: '$y = 12\\sin(4\\pi t - \\pi/4)$ সমীকরণের পর্যায়কাল ($T$) কত সেকেন্ড?',
            ans: '$0.5\\,\\text{s}$',
            d: ['$2\\,\\text{s}$', '$4\\,\\text{s}$', '$0.25\\,\\text{s}$'],
            formula: '$T = \\dfrac{2\\pi}{\\omega}$',
            why: 'আদর্শ সমীকরণ থেকে $\\omega = 4\\pi$ নিয়ে $2\\pi$-কে ভাগ করলে পর্যায়কাল $T = \\frac{2\\pi}{4\\pi} = 0.5\\,\\text{s}$ পাওয়া যায়।',
            step: '$\\omega = 4\\pi \\implies T = \\dfrac{2\\pi}{\\omega} = \\dfrac{2\\pi}{4\\pi} = 0.5\\,\\text{s}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `7-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: সর্বোচ্চ বেগ ($v_{\\max} = \\omega A$) ও সর্বোচ্চ ত্বরণ ($a_{\\max} = \\omega^2 A$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'jnu18-vmax',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সমীকরণে কণাটির **সর্বোচ্চ গতিবেগ ($v_{\\max}$)** কত? [JnU A 18-19]',
            ans: '$200$ একক',
            d: ['$2000$ একক', '$20$ একক', '$100$ একক'],
            formula: '$v_{\\max} = \\omega A$',
            why: 'এখানে $A = 20$ ও $\\omega = 10$; আদি দশা $-\\frac{\\pi}{6}$ সর্বোচ্চ বেগ বদলায় না, তাই $v_{\\max} = 10\\times 20 = 200$ একক।',
            step: '$A = 20, \\; \\omega = 10 \\implies v_{\\max} = \\omega A = 10 \\times 20 = 200$ একক',
          },
          {
            sig: 'jnu18-amax',
            q: '$y = 20\\sin\\left(10t - \\dfrac{\\pi}{6}\\right)$ সমীকরণে কণাটির **সর্বোচ্চ ত্বরণ ($a_{\\max}$)** কত? [JnU A 18-19]',
            ans: '$2000$ একক',
            d: ['$200$ একক', '$400$ একক', '$1000$ একক'],
            formula: '$a_{\\max} = \\omega^2 A$',
            why: 'ত্বরণে $\\omega$-এর বর্গ থাকায় $10^2 \\times 20 = 2000$ একক হয় ($200$ হলো সর্বোচ্চ বেগ, ত্বরণ নয়)।',
            step: '$a_{\\max} = \\omega^2 A = 10^2 \\times 20 = 2000$ একক',
          },
          {
            sig: 'vmax-2',
            q: '$y = 5\\sin(4t + \\pi/2)$ সমীকরণে সর্বোচ্চ বেগ ও সর্বোচ্চ ত্বরণ যথাক্রমে কত?',
            ans: '$20$ ও $80$ একক',
            d: ['$20$ ও $40$ একক', '$16$ ও $80$ একক', '$10$ ও $40$ একক'],
            formula: '$v_{\\max} = \\omega A, \\quad a_{\\max} = \\omega^2 A$',
            why: '$A = 5$ ও $\\omega = 4$ বসালে সর্বোচ্চ বেগ $4\\times 5 = 20$ এবং সর্বোচ্চ ত্বরণ $4^2\\times 5 = 80$ একক পাওয়া যায়।',
            step: '$v_{\\max} = 4\\times 5 = 20$ এবং $a_{\\max} = 4^2\\times 5 = 80$',
          },
          {
            sig: 'ratio-amax-vmax',
            q: 'কোনো সরল ছন্দিত কণার সর্বোচ্চ ত্বরণ $a_{\\max} = 60\\,\\text{m s}^{-2}$ এবং সর্বোচ্চ বেগ $v_{\\max} = 12\\,\\text{m s}^{-1}$ হলে কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$5\\,\\text{rad s}^{-1}$',
            d: ['$720\\,\\text{rad s}^{-1}$', '$0.2\\,\\text{rad s}^{-1}$', '$10\\,\\text{rad s}^{-1}$'],
            formula: '$a_{\\max} = \\omega\\,v_{\\max} \\implies \\omega = \\dfrac{a_{\\max}}{v_{\\max}}$',
            why: 'সর্বোচ্চ ত্বরণ ($\\omega^2 A$)-কে সর্বোচ্চ বেগ ($\\omega A$) দিয়ে ভাগ করলে $A$ কেটে গিয়ে সরাসরি কৌণিক কম্পাঙ্ক $\\omega = \\frac{60}{12} = 5\\,\\text{rad s}^{-1}$ পাওয়া যায়।',
            step: '$\\omega = \\dfrac{a_{\\max}}{v_{\\max}} = \\dfrac{60}{12} = 5\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'vmax-pi',
            q: 'কোনো কণার বিস্তার $A = 0.5\\,\\text{m}$ এবং $\\omega = 6\\,\\text{rad s}^{-1}$ হলে এর সর্বোচ্চ ত্বরণ কত?',
            ans: '$18\\,\\text{m s}^{-2}$',
            d: ['$3\\,\\text{m s}^{-2}$', '$9\\,\\text{m s}^{-2}$', '$36\\,\\text{m s}^{-2}$'],
            formula: '$a_{\\max} = \\omega^2 A$',
            why: 'সর্বোচ্চ ত্বরণে $\\omega$-এর বর্গ করতে হয়, তাই $6^2 \\times 0.5 = 36 \\times 0.5 = 18\\,\\text{m s}^{-2}$।',
            step: '$a_{\\max} = \\omega^2 A = 6^2 \\times 0.5 = 36 \\times 0.5 = 18\\,\\text{m s}^{-2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `7-f2-${c.sig}`,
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

  // #8: সেকেন্ড দোলক ও পর্যায়কালের সূত্র (জবি + কৃষি গুচ্ছ সুপার হট)
  8: [
    {
      formulaLabel: 'সূত্র ১: সেকেন্ড দোলক ($T = 2\\,\\text{s}, L \\approx 0.993\\,\\text{m}$) ও দৈর্ঘ্য অনুপাত',
      generate: (rng) => {
        const cases = [
          {
            sig: 'sec-len-jnu24',
            q: 'পৃথিবীতে ($g = 9.8\\,\\text{m s}^{-2}$) একটি সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য কত? [JnU A 24-25 S2]',
            ans: '$0.993\\,\\text{m}$',
            d: ['$9.93\\,\\text{m}$', '$0.983\\,\\text{m}$', '$1.986\\,\\text{m}$'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\implies L = \\dfrac{g}{\\pi^2} \\; (T = 2\\,\\text{s})$',
            why: 'সেকেন্ড দোলকের পূর্ণ দোলনকাল $T = 2\\,\\text{s}$ বসালে $2$ কেটে গিয়ে $L = \\frac{9.8}{(3.1416)^2} \\approx 0.993\\,\\text{m}$ হয়।',
            step: '$T = 2\\,\\text{s} \\implies L = \\dfrac{g}{\\pi^2} = \\dfrac{9.8}{9.8696} \\approx 0.993\\,\\text{m}$',
          },
          {
            sig: 'sec-T',
            q: 'একটি সেকেন্ড দোলকের পূর্ণ দোলনকাল ($T$) এবং কম্পাঙ্ক ($f$) যথাক্রমে কত?',
            ans: '$T = 2\\,\\text{s}, \\; f = 0.5\\,\\text{Hz}$',
            d: ['$T = 1\\,\\text{s}, \\; f = 1\\,\\text{Hz}$', '$T = 2\\,\\text{s}, \\; f = 2\\,\\text{Hz}$', '$T = 0.5\\,\\text{s}, \\; f = 2\\,\\text{Hz}$'],
            formula: '$T = 2\\,\\text{s}, \\quad f = \\dfrac{1}{T}$',
            why: 'সেকেন্ড দোলক এক প্রান্ত থেকে অন্য প্রান্তে (অর্ধদোলন) যেতে $1\\,\\text{s}$ নেয়; তাই পূর্ণ দোলনকাল $T = 2\\,\\text{s}$ এবং কম্পাঙ্ক $f = \\frac{1}{2} = 0.5\\,\\text{Hz}$।',
            step: 'সেকেন্ড দোলকের অর্ধদোলন $1\\,\\text{s}$, তাই পূর্ণ দোলনকাল $T = 2\\,\\text{s}$ ও $f = 1/2 = 0.5\\,\\text{Hz}$',
          },
          {
            sig: 'sec-g-pi2',
            q: 'কোনো স্থানে $g = \\pi^2\\,\\text{m s}^{-2}$ হলে সেখানে একটি সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য কত?',
            ans: '$1\\,\\text{m}$',
            d: ['$2\\,\\text{m}$', '$0.5\\,\\text{m}$', '$\\pi\\,\\text{m}$'],
            formula: '$L = \\dfrac{g}{\\pi^2}$',
            why: 'সেকেন্ড দোলকের দৈর্ঘ্য সূত্র $L = \\frac{g}{\\pi^2}$-এ $g = \\pi^2$ বসালে লব ও হর কেটে সরাসরি $1\\,\\text{m}$ আসে।',
            step: '$L = \\dfrac{g}{\\pi^2} = \\dfrac{\\pi^2}{\\pi^2} = 1\\,\\text{m}$',
          },
          {
            sig: 'sec-moon',
            q: 'পৃথিবী থেকে একটি সেকেন্ড দোলককে চাঁদে ($g_m = g/6$) নিয়ে গেলে চাঁদেও সেকেন্ড দোলক রাখতে দৈর্ঘ্য কেমন করতে হবে?',
            ans: 'আদি দৈর্ঘ্যের $\\dfrac{1}{6}$ গুণ',
            d: ['আদি দৈর্ঘ্যের $6$ গুণ', 'অপরিবর্তিত', 'আদি দৈর্ঘ্যের $\\dfrac{1}{\\sqrt{6}}$ গুণ'],
            formula: '$L = \\dfrac{g}{\\pi^2} \\implies L \\propto g$',
            why: 'দোলনকাল স্থির ($T = 2\\,\\text{s}$) রাখতে হলে $\\frac{L}{g}$ অনুপাত ধ্রুবক হতে হবে; তাই চাঁদে $g$ কমে $\\frac{1}{6}$ গুণ হলে $L$-ও $\\frac{1}{6}$ গুণ করতে হবে।',
            step: '$L = \\dfrac{g}{\\pi^2} \\implies L \\propto g$, তাই $g$ হলে $1/6$ গুণ, $L$-ও $1/6$ গুণ করতে হবে',
          },
          {
            sig: 'sec-length-4x',
            q: 'একটি সেকেন্ড দোলকের দৈর্ঘ্য $4$ গুণ করা হলে নতুন দোলনকাল কত হবে?',
            ans: '$4\\,\\text{s}$',
            d: ['$8\\,\\text{s}$', '$2\\,\\text{s}$', '$1\\,\\text{s}$'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\implies T \\propto \\sqrt{L}$',
            why: 'দৈর্ঘ্য $4$ গুণ করলে দোলনকাল $\\sqrt{4} = 2$ গুণ হয়; সেকেন্ড দোলকের আদি দোলনকাল $2\\,\\text{s}$ বলে নতুন দোলনকাল $2\\times 2 = 4\\,\\text{s}$।',
            step: '$T \\propto \\sqrt{L} \\implies T_2 = 2\\sqrt{4} = 2 \\times 2 = 4\\,\\text{s}$',
          },
          {
            sig: 'agri23-L-ratio',
            q: 'দুটি সরল দোলকের দোলনকালের অনুপাত $T_1 : T_2 = 2 : 3$ হলে তাদের কার্যকর দৈর্ঘ্যের অনুপাত $L_1 : L_2$ কত? [AGRI GST 23-24]',
            ans: '$4 : 9$',
            d: ['$2 : 3$', '$9 : 4$', '$\\sqrt{2} : \\sqrt{3}$'],
            formula: '$\\dfrac{L_1}{L_2} = \\left(\\dfrac{T_1}{T_2}\\right)^2$',
            why: 'কার্যকর দৈর্ঘ্য দোলনকালের বর্গের সমানুপাতিক; তাই $T$-এর অনুপাত $2:3$-কে বর্গ করে $L_1:L_2 = 4:9$ পাওয়া যায়।',
            step: '$L \\propto T^2 \\implies \\dfrac{L_1}{L_2} = \\left(\\dfrac{2}{3}\\right)^2 = \\dfrac{4}{9}$',
          },
          {
            sig: 'agri21-pct-inc',
            q: 'একটি সরল দোলকের কার্যকর দৈর্ঘ্য $4\\%$ বৃদ্ধি করলে এর দোলনকাল প্রায় কত শতাংশ বৃদ্ধি পাবে? [AGRI GST 21-22]',
            ans: '$2\\%$',
            d: ['$4\\%$', '$8\\%$', '$1\\%$'],
            formula: '$\\%\\Delta T \\approx \\dfrac{1}{2}(\\%\\Delta L)$',
            why: '$T \\propto L^{1/2}$ হওয়ায় দৈর্ঘ্যের ক্ষুদ্র শতকরা পরিবর্তনে দোলনকাল তার অর্ধেক শতাংশ ($\\%\\Delta L / 2$) পরিবর্তিত হয়।',
            step: 'ক্ষুদ্র পরিবর্তনে $\\%\\Delta T \\approx \\dfrac{1}{2}(\\%\\Delta L) = \\dfrac{4\\%}{2} = 2\\%$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `8-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: $T = 2\\pi\\sqrt{L/g}$ — ভর-নিরপেক্ষতা ও $N$-দোলন সময় ($t \\propto N\\sqrt{L}$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'mass-jnu17',
            q: 'একটি সরল দোলকের ববের ভর দ্বিগুণ ($2m$) করা হলে এর পর্যায়কালের কী পরিবর্তন হবে? [JnU A 17-18]',
            ans: 'অপরিবর্তিত থাকবে',
            d: ['$\\sqrt{2}$ গুণ হবে', 'দ্বিগুণ হবে', 'অর্ধেক হবে'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}}$',
            why: 'সরল দোলকের পর্যায়কালের সূত্রে ববের ভর $m$ অনুপস্থিত; তাই কার্যকর দৈর্ঘ্য $L$ স্থির থাকলে ভর পরিবর্তন করলেও $T$ অপরিবর্তিত থাকে।',
            step: '$T = 2\\pi\\sqrt{L/g}$ সূত্রে ভর $m$ নেই, তাই পর্যায়কাল অপরিবর্তিত থাকে',
          },
          {
            sig: 'agri22-N-osc',
            q: 'কোনো সরল দোলক $10$টি পূর্ণদোলন দিতে $20\\,\\text{s}$ সময় নেয়। দৈর্ঘ্য $4$ গুণ করলে $10$টি পূর্ণদোলন দিতে কত সময় লাগবে? [AGRI GST 22-23]',
            ans: '$40\\,\\text{s}$',
            d: ['$80\\,\\text{s}$', '$20\\,\\text{s}$', '$10\\,\\text{s}$'],
            formula: '$\\dfrac{t_2}{t_1} = \\dfrac{N_2}{N_1}\\sqrt{\\dfrac{L_2}{L_1}}$',
            why: 'দোলনসংখ্যা $N = 10$ অপরিবর্তিত থাকায় সময় $t \\propto \\sqrt{L}$; দৈর্ঘ্য $4$ গুণ হলে সময় $\\sqrt{4} = 2$ গুণ অর্থাৎ $20\\times 2 = 40\\,\\text{s}$ হয়।',
            step: '$t \\propto N\\sqrt{L} \\implies L$ হলে $4$ গুণ, তাই $t_2 = 20\\times\\sqrt{4} = 40\\,\\text{s}$',
          },
          {
            sig: 'agri-N-osc-2',
            q: 'একটি সরল দোলক $5$টি দোলনে $15\\,\\text{s}$ নেয়। দৈর্ঘ্য $9$ গুণ করলে $4$টি দোলনে কত সময় লাগবে?',
            ans: '$36\\,\\text{s}$',
            d: ['$18\\,\\text{s}$', '$45\\,\\text{s}$', '$108\\,\\text{s}$'],
            formula: '$\\dfrac{t_2}{t_1} = \\dfrac{N_2}{N_1}\\sqrt{\\dfrac{L_2}{L_1}}$',
            why: 'দৈর্ঘ্য $9$ গুণ হওয়ায় প্রতিটি দোলনকাল $\\sqrt{9} = 3$ গুণ বেড়ে $9\\,\\text{s}$ হয়; তাই $4$টি দোলনে মোট সময় $4\\times 9 = 36\\,\\text{s}$।',
            step: 'প্রথমে $T_1 = 15/5 = 3\\,\\text{s}$; নতুন $T_2 = 3\\sqrt{9} = 9\\,\\text{s} \\implies 4$ দোলনে $4\\times 9 = 36\\,\\text{s}$',
          },
          {
            sig: 'len-9x',
            q: 'একটি সরল দোলকের কার্যকর দৈর্ঘ্য $9$ গুণ করলে পর্যায়কাল কত গুণ হবে?',
            ans: '$3$ গুণ',
            d: ['$9$ গুণ', '$\\dfrac{1}{3}$ গুণ', '$81$ গুণ'],
            formula: '$T \\propto \\sqrt{L}$',
            why: 'পর্যায়কাল কার্যকর দৈর্ঘ্যের বর্গমূলের সমানুপাতিক হওয়ায় দৈর্ঘ্য $9$ গুণ হলে $T$ বাড়বে $\\sqrt{9} = 3$ গুণ।',
            step: '$T \\propto \\sqrt{L} \\implies \\sqrt{9} = 3$ গুণ',
          },
          {
            sig: 'g-quarter',
            q: 'কোনো গ্রহে অভিকর্ষজ ত্বরণ পৃথিবীর $\\dfrac{1}{4}$ গুণ হলে সেখানে সরল দোলকের পর্যায়কাল পৃথিবীর কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$\\dfrac{1}{2}$ গুণ', '$4$ গুণ', 'অপরিবর্তিত'],
            formula: '$T \\propto \\dfrac{1}{\\sqrt{g}}$',
            why: 'পর্যায়কাল অভিকর্ষজ ত্বরণের বর্গমূলের ব্যস্তানুপাতিক; তাই $g$ কমে $\\frac{1}{4}$ গুণ হলে $T$ বেড়ে $\\sqrt{4} = 2$ গুণ হয়।',
            step: '$T \\propto \\dfrac{1}{\\sqrt{g}} \\implies \\dfrac{T_2}{T_1} = \\sqrt{4} = 2$ গুণ',
          },
          {
            sig: 'space-T',
            q: 'মহাকাশ স্টেশনে ওজনহীন অবস্থায় ($g = 0$) একটি সরল দোলকের পর্যায়কাল কত?',
            ans: 'অসীম ($\\infty$, দুলবে না)',
            d: ['$0\\,\\text{s}$', '$2\\,\\text{s}$', '$1\\,\\text{s}$'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}}$',
            why: 'সূত্রের হরে $g = 0$ বসলে মান অসীম ($\\infty$) হয়; অর্থাৎ প্রত্যয়নী অভিকর্ষ বল না থাকায় দোলক আর ফিরে এসে দুলবে না।',
            step: '$g = 0$ হলে $T = 2\\pi\\sqrt{L/0} = \\infty$, অর্থাৎ দোলক দুলবে না',
          },
          {
            sig: 'summer-clock',
            q: 'গ্রীষ্মকালে ধাতব দণ্ডের দৈর্ঘ্য তাপীয় প্রসারণে সামান্য বেড়ে গেলে দোলক ঘড়ি কেমন চলবে?',
            ans: 'ধীরে চলবে (সময় হারাবে)',
            d: ['দ্রুত চলবে (সময় লাভ করবে)', 'সঠিক সময় দেবে', 'বন্ধ হয়ে যাবে'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\implies T \\propto \\sqrt{L}$',
            why: 'দৈর্ঘ্য $L$ বাড়লে প্রতিটি দোলনে বেশি সময় ($T$ বেশি) লাগে; ফলে ঘড়ির কাঁটা কম ঘোরে অর্থাৎ ঘড়ি ধীরে চলে ও সময় হারায়।',
            step: '$L$ বাড়লে $T = 2\\pi\\sqrt{L/g}$ বাড়ে, অর্থাৎ প্রতিটি দোলনে বেশি সময় নেওয়ায় ঘড়ি ধীরে চলে',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `8-f2-${c.sig}`,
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

  // #9: সরল ছন্দিত স্পন্দনের ব্যবকলনীয় সমীকরণ (১০টি MCQ)
  9: [
    {
      formulaLabel: 'সূত্র ১: আদর্শ ব্যবকলনীয় সমীকরণ ও দশা সম্পর্ক',
      generate: (rng) => {
        const cases = [
          {
            sig: 'diff-jnu15',
            q: 'নিচের কোনটি সরল ছন্দিত স্পন্দনের সঠিক ব্যবকলনীয় সমীকরণ? [JnU A 15-16]',
            ans: '$\\dfrac{d^2x}{dt^2} + \\omega^2 x = 0$',
            d: ['$\\dfrac{d^2x}{dy^2} + \\omega^2 x = 0$', '$\\dfrac{d^2x}{dt^2} + \\omega^2 t = 0$', '$\\dfrac{d^2x}{dt^2} - \\omega^2 x = 0$'],
            formula: '$\\dfrac{d^2x}{dt^2} + \\omega^2 x = 0$',
            why: 'সঠিক রূপে সময়ের সাপেক্ষে দ্বিতীয় অন্তরজ ($dt^2$), ধনাত্মক যোগ চিহ্ন ($+$) এবং শেষে সরণ $x$ থাকে; $dy^2$, $t$ বা $-$ চিহ্নযুক্ত রূপগুলো ভুল।',
            step: 'সময়ের সাপেক্ষে সরণের দ্বিতীয় অন্তরজের সাথে $+\\omega^2 x$ যোগফল শূন্য হয়',
          },
          {
            sig: 'diff-km',
            q: '$m$ ভর ও $k$ বল ধ্রুবকের কণার সরল ছন্দিত স্পন্দনের ব্যবকলনীয় সমীকরণ কোনটি?',
            ans: '$m\\dfrac{d^2x}{dt^2} + kx = 0$',
            d: ['$m\\dfrac{d^2x}{dt^2} - kx = 0$', '$k\\dfrac{d^2x}{dt^2} + mx = 0$', '$m\\dfrac{dx}{dt} + kx = 0$'],
            formula: '$F = m\\dfrac{d^2x}{dt^2} = -kx \\implies m\\dfrac{d^2x}{dt^2} + kx = 0$',
            why: 'প্রত্যয়নী বল $-kx$-কে বাম পাশে আনলে চিহ্ন ধনাত্মক ($+kx$) হয়, এবং ভরের সাথে ত্বরণ ($d^2x/dt^2$) গুণ থাকে।',
            step: '$F = ma = -kx \\implies m\\dfrac{d^2x}{dt^2} + kx = 0$',
          },
          {
            sig: 'acc-prop',
            q: 'সরল ছন্দিত স্পন্দনের ক্ষেত্রে ত্বরণ ($a$) ও সরণ ($x$)-এর সম্পর্ক কোনটি?',
            ans: '$a = -\\omega^2 x$',
            d: ['$a = +\\omega^2 x$', '$a = -\\omega x$', '$a = -\\omega^2 x^2$'],
            formula: '$\\dfrac{d^2x}{dt^2} = a = -\\omega^2 x$',
            why: 'প্রত্যয়নী বল সর্বদা সাম্যাবস্থানের দিকে ক্রিয়া করে বলে ত্বরণ সরণের সমানুপাতিক ও বিপরীতমুখী ($-$ চিহ্ন)।',
            step: 'ত্বরণ সর্বদা সরণের সমানুপাতিক ও সাম্যাবস্থানমুখী ($-$ চিহ্ন)',
          },
          {
            sig: 'phase-x-a',
            q: 'সরল ছন্দিত স্পন্দনে সরণ ($x$) ও ত্বরণ ($a$)-এর মধ্যবর্তী দশা পার্থক্য কত?',
            ans: '$\\pi$ (বা $180^\\circ$)',
            d: ['$\\dfrac{\\pi}{2}$ ($90^\\circ$)', '$0^\\circ$', '$2\\pi$ ($360^\\circ$)'],
            formula: '$x = A\\sin\\omega t, \\; a = -\\omega^2 x = \\omega^2 A\\sin(\\omega t + \\pi)$',
            why: 'ত্বরণের সমীকরণে ঋণাত্মক ($-$) চিহ্ন থাকায় ত্বরণ সর্বদা সরণের ঠিক বিপরীত দশায় থাকে; তাই তাদের দশা পার্থক্য $\\pi$ বা $180^\\circ$।',
            step: '$a = -\\omega^2 x$ হওয়ায় ত্বরণ সর্বদা সরণের বিপরীত দশায় ($180^\\circ$) থাকে',
          },
          {
            sig: 'phase-x-v',
            q: 'সরল ছন্দিত স্পন্দনে সরণ ($x$) ও বেগ ($v$)-এর মধ্যবর্তী দশা পার্থক্য কত?',
            ans: '$\\dfrac{\\pi}{2}$ (বা $90^\\circ$)',
            d: ['$\\pi$ ($180^\\circ$)', '$0^\\circ$', '$\\dfrac{\\pi}{4}$ ($45^\\circ$)'],
            formula: '$x = A\\sin\\omega t, \\; v = \\dfrac{dx}{dt} = \\omega A\\cos\\omega t = \\omega A\\sin\\!\\left(\\omega t + \\dfrac{\\pi}{2}\\right)$',
            why: 'সরণকে একবার অন্তরীকরণ করলে বেগ $\\cos\\omega t$-এ আসে, যা $\\sin\\omega t$-এর চেয়ে $\\frac{\\pi}{2}$ ($90^\\circ$) এগিয়ে থাকে; তাই সরণ ও বেগের দশা পার্থক্য $\\frac{\\pi}{2}$।',
            step: '$x = A\\sin\\omega t$ এবং $v = \\omega A\\cos\\omega t = \\omega A\\sin(\\omega t + \\pi/2)$, তাই দশা পার্থক্য $\\pi/2$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `9-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: $p\\frac{d^2x}{dt^2} + qx = 0$ থেকে $\\omega, T, f$ নির্ণয়',
      generate: (rng) => {
        const cases = [
          {
            sig: 'coeff-4-16',
            q: '$4\\dfrac{d^2x}{dt^2} + 16x = 0$ সমীকরণে কণাটির কৌণিক কম্পাঙ্ক ($\\omega$) কত?',
            ans: '$2\\,\\text{rad s}^{-1}$',
            d: ['$4\\,\\text{rad s}^{-1}$', '$16\\,\\text{rad s}^{-1}$', '$8\\,\\text{rad s}^{-1}$'],
            formula: '$p\\dfrac{d^2x}{dt^2} + qx = 0 \\implies \\omega = \\sqrt{\\dfrac{q}{p}}$',
            why: 'প্রথমে $4$ দিয়ে ভাগ করলে $\\omega^2 = \\frac{16}{4} = 4$ হয়; বর্গমূল নিলে $\\omega = 2\\,\\text{rad s}^{-1}$ ($16$-এর বর্গমূল $4$ নয়!)।',
            step: '$4$ দিয়ে ভাগ করলে $\\frac{d^2x}{dt^2} + 4x = 0 \\implies \\omega = \\sqrt{4} = 2\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'coeff-1-36',
            q: '$\\dfrac{d^2x}{dt^2} + 36x = 0$ সমীকরণে কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$6\\,\\text{rad s}^{-1}$',
            d: ['$36\\,\\text{rad s}^{-1}$', '$18\\,\\text{rad s}^{-1}$', '$3\\,\\text{rad s}^{-1}$'],
            formula: '$\\dfrac{d^2x}{dt^2} + \\omega^2 x = 0$',
            why: 'এখানে $x$-এর সহগ $\\omega^2 = 36$, তাই এর বর্গমূল নিলে কৌণিক কম্পাঙ্ক $\\omega = \\sqrt{36} = 6\\,\\text{rad s}^{-1}$।',
            step: '$\\omega^2 = 36 \\implies \\omega = 6\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'coeff-2-50',
            q: '$2\\dfrac{d^2x}{dt^2} + 50x = 0$ হলে কণাটির কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$5\\,\\text{rad s}^{-1}$',
            d: ['$25\\,\\text{rad s}^{-1}$', '$10\\,\\text{rad s}^{-1}$', '$50\\,\\text{rad s}^{-1}$'],
            formula: '$p\\dfrac{d^2x}{dt^2} + qx = 0 \\implies \\omega = \\sqrt{\\dfrac{q}{p}}$',
            why: 'সহগ $p = 2$ দিয়ে ভাগ করলে $\\omega^2 = \\frac{50}{2} = 25$; বর্গমূল নিলে $\\omega = 5\\,\\text{rad s}^{-1}$ পাওয়া যায়।',
            step: '$\\omega = \\sqrt{\\dfrac{50}{2}} = \\sqrt{25} = 5\\,\\text{rad s}^{-1}$',
          },
          {
            sig: 'coeff-pi2',
            q: '$\\dfrac{d^2x}{dt^2} + 16\\pi^2 x = 0$ হলে কণাটির রৈখিক কম্পাঙ্ক ($f$) কত?',
            ans: '$2\\,\\text{Hz}$',
            d: ['$4\\,\\text{Hz}$', '$16\\,\\text{Hz}$', '$8\\,\\text{Hz}$'],
            formula: '$\\omega = \\sqrt{16\\pi^2}, \\quad f = \\dfrac{\\omega}{2\\pi}$',
            why: 'প্রথমে বর্গমূল নিয়ে কৌণিক কম্পাঙ্ক $\\omega = 4\\pi$ পাওয়া যায়; এরপর রৈখিক কম্পাঙ্ক পেতে $2\\pi$ দিয়ে ভাগ করলে $2\\,\\text{Hz}$ আসে।',
            step: '$\\omega = \\sqrt{16\\pi^2} = 4\\pi \\implies f = \\dfrac{4\\pi}{2\\pi} = 2\\,\\text{Hz}$',
          },
          {
            sig: 'coeff-period',
            q: '$\\dfrac{d^2x}{dt^2} + 4\\pi^2 x = 0$ সমীকরণে কণাটির পর্যায়কাল ($T$) কত?',
            ans: '$1\\,\\text{s}$',
            d: ['$2\\,\\text{s}$', '$0.5\\,\\text{s}$', '$4\\,\\text{s}$'],
            formula: '$\\omega = \\sqrt{4\\pi^2}, \\quad T = \\dfrac{2\\pi}{\\omega}$',
            why: '$x$-এর সহগ $\\omega^2 = 4\\pi^2$ থেকে $\\omega = 2\\pi$ আসে, এবং $T = \\frac{2\\pi}{2\\pi} = 1\\,\\text{s}$।',
            step: '$\\omega = 2\\pi \\implies T = \\dfrac{2\\pi}{2\\pi} = 1\\,\\text{s}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `9-f2-${c.sig}`,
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

  // #10: স্প্রিং-ভর সিস্টেম ও শ্রেণি/সমান্তরাল সমবায় (১০টি MCQ)
  10: [
    {
      formulaLabel: 'সূত্র ১: স্প্রিং-এর পর্যায়কাল ($T = 2\\pi\\sqrt{m/k}$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'spr-moon',
            q: 'একটি স্প্রিং-ভর সিস্টেমকে পৃথিবী থেকে চাঁদে নিয়ে গেলে এর পর্যায়কাল ($T$)-এর কী পরিবর্তন হবে?',
            ans: 'অপরিবর্তিত থাকবে',
            d: ['$\\sqrt{6}$ গুণ হবে', '$6$ গুণ হবে', '$1/\\sqrt{6}$ গুণ হবে'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{m}{k}}$',
            why: 'স্প্রিং-ভর সিস্টেমের পর্যায়কালের সূত্রে অভিকর্ষজ ত্বরণ $g$ নেই; তাই চাঁদে বা মহাকাশে নিয়ে গেলেও $T$ অপরিবর্তিত থাকে।',
            step: 'স্প্রিং-এর $T = 2\\pi\\sqrt{m/k}$ সূত্রে $g$ নেই, তাই চাঁদেও $T$ অপরিবর্তিত থাকে',
          },
          {
            sig: 'spr-m4x',
            q: 'স্প্রিং-এ ঝোলানো বস্তুর ভর $4$ গুণ ($4m$) করলে পর্যায়কাল কত গুণ হবে?',
            ans: '$2$ গুণ',
            d: ['$4$ গুণ', 'অপরিবর্তিত', 'অর্ধেক'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{m}{k}} \\implies T \\propto \\sqrt{m}$',
            why: 'স্প্রিং-এর পর্যায়কাল ভরের বর্গমূলের সমানুপাতিক হওয়ায় ভর $4$ গুণ হলে $T$ বাড়বে $\\sqrt{4} = 2$ গুণ।',
            step: '$T = 2\\pi\\sqrt{m/k} \\implies T \\propto \\sqrt{m} \\implies \\sqrt{4} = 2$ গুণ',
          },
          {
            sig: 'spr-k4x',
            q: 'একই ভরের জন্য স্প্রিং ধ্রুবক $4$ গুণ ($4k$) করা হলে পর্যায়কাল কত গুণ হবে?',
            ans: 'অর্ধেক ($T/2$)',
            d: ['দ্বিগুণ ($2T$)', 'এক-চতুর্থাংশ ($T/4$)', 'অপরিবর্তিত'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{m}{k}} \\implies T \\propto \\dfrac{1}{\\sqrt{k}}$',
            why: 'স্প্রিং ধ্রুবক $k$ হরে বর্গমূলের ভেতরে থাকায় $k$ চারগুণ হলে পর্যায়কাল কমে $\\frac{1}{\\sqrt{4}} = \\frac{1}{2}$ গুণ হয়।',
            step: '$T \\propto \\dfrac{1}{\\sqrt{k}} \\implies \\dfrac{1}{\\sqrt{4}} = \\dfrac{1}{2}$ গুণ',
          },
          {
            sig: 'spr-unit',
            q: 'স্প্রিং ধ্রুবক ($k$)-এর মাত্রা সমীকরণ কোনটি?',
            ans: '$[MT^{-2}]$',
            d: ['$[MLT^{-2}]$', '$[ML^{-1}T^{-2}]$', '$[MT^{-1}]$'],
            formula: '$k = \\dfrac{F}{x} \\implies [k] = \\dfrac{[MLT^{-2}]}{[L]}$',
            why: 'বল ($[MLT^{-2}]$)-কে দৈর্ঘ্য ($[L]$) দিয়ে ভাগ করলে $[L]$ কেটে যায় এবং মাত্রা দাঁড়ায় $[MT^{-2}]$ (পৃষ্ঠটানের সমান)।',
            step: '$k = F/x \\implies [k] = [MLT^{-2}]/[L] = [MT^{-2}]$',
          },
          {
            sig: 'spr-num',
            q: '$k = 100\\,\\text{N m}^{-1}$ স্প্রিং-এ $1\\,\\text{kg}$ ভর ঝোলালে কৌণিক কম্পাঙ্ক $\\omega$ কত?',
            ans: '$10\\,\\text{rad s}^{-1}$',
            d: ['$100\\,\\text{rad s}^{-1}$', '$5\\,\\text{rad s}^{-1}$', '$1\\,\\text{rad s}^{-1}$'],
            formula: '$\\omega = \\sqrt{\\dfrac{k}{m}}$',
            why: 'স্প্রিং ধ্রুবক $k = 100$-কে ভর $m = 1$ দিয়ে ভাগ করে বর্গমূল নিলে সরাসরি $\\omega = \\sqrt{100} = 10\\,\\text{rad s}^{-1}$ পাওয়া যায়।',
            step: '$\\omega = \\sqrt{\\dfrac{k}{m}} = \\sqrt{\\dfrac{100}{1}} = 10\\,\\text{rad s}^{-1}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `10-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: স্প্রিং সমবায় ও স্প্রিং কাটার শর্টকাট ($k_{\\text{part}} = nk$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'spr-parallel',
            q: '$k_1 = 20\\,\\text{N m}^{-1}$ ও $k_2 = 30\\,\\text{N m}^{-1}$ দুটি স্প্রিং **সমান্তরাল** সমবায়ে যুক্ত করলে তুল্য স্প্রিং ধ্রুবক কত?',
            ans: '$50\\,\\text{N m}^{-1}$',
            d: ['$12\\,\\text{N m}^{-1}$', '$25\\,\\text{N m}^{-1}$', '$10\\,\\text{N m}^{-1}$'],
            formula: '$k_p = k_1 + k_2$',
            why: 'সমান্তরাল সমবায়ে দুটি স্প্রিং সমান পরিমাণ প্রসারিত হয় বলে বল ধ্রুবকগুলো সরাসরি যোগ হয় ($20 + 30 = 50$)—রোধের বিপরীত নিয়ম।',
            step: 'সমান্তরালে $k_p = k_1 + k_2 = 20 + 30 = 50\\,\\text{N m}^{-1}$',
          },
          {
            sig: 'spr-series',
            q: '$k_1 = 60\\,\\text{N m}^{-1}$ ও $k_2 = 30\\,\\text{N m}^{-1}$ দুটি স্প্রিং **শ্রেণি** সমবায়ে যুক্ত করলে তুল্য স্প্রিং ধ্রুবক কত?',
            ans: '$20\\,\\text{N m}^{-1}$',
            d: ['$90\\,\\text{N m}^{-1}$', '$45\\,\\text{N m}^{-1}$', '$30\\,\\text{N m}^{-1}$'],
            formula: '$\\dfrac{1}{k_s} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2} \\implies k_s = \\dfrac{k_1 k_2}{k_1 + k_2}$',
            why: 'শ্রেণি সমবায়ে প্রসারণ যোগ হয় বলে তুল্য ধ্রুবক কমে যায় এবং তা গুণফল $\\div$ যোগফল ($1800/90 = 20$) হয়।',
            step: 'শ্রেণিতে $k_s = \\dfrac{k_1 k_2}{k_1 + k_2} = \\dfrac{60\\times 30}{60+30} = 20\\,\\text{N m}^{-1}$',
          },
          {
            sig: 'spr-cut2',
            q: '$k$ বল ধ্রুবকের একটি স্প্রিংকে সমান **২ ভাগে** কাটলে প্রতিটি অংশের বল ধ্রুবক কত হবে?',
            ans: '$2k$',
            d: ['$k/2$', '$k$', '$4k$'],
            formula: '$k_{\\text{part}} = n\\,k \\quad (k \\propto 1/L)$',
            why: 'স্প্রিং-এর বল ধ্রুবক দৈর্ঘ্যের ব্যস্তানুপাতিক; তাই দৈর্ঘ্য অর্ধেক হলে স্প্রিং দ্বিগুণ শক্ত ($2k$) হয়ে যায়।',
            step: 'স্প্রিং $n$ সমান ভাগে কাটলে প্রতিটি অংশের ধ্রুবক $nk \\implies 2k$',
          },
          {
            sig: 'spr-cut4',
            q: '$k$ ধ্রুবকের একটি স্প্রিংকে সমান **৪ টুকরো** করলে প্রতিটি টুকরোর বল ধ্রুবক কত হবে?',
            ans: '$4k$',
            d: ['$k/4$', '$2k$', '$16k$'],
            formula: '$k_{\\text{part}} = n\\,k$',
            why: 'সমান $4$ টুকরো করলে প্রতিটি অংশের দৈর্ঘ্য এক-চতুর্থাংশ হয়, ফলে বল ধ্রুবক $4$ গুণ ($4k$) বেড়ে যায়।',
            step: '$k_{\\text{part}} = nk = 4k$ (দৈর্ঘ্য কমলে স্প্রিং শক্ত হয়!)',
          },
          {
            sig: 'spr-series-same',
            q: '$k$ ধ্রুবকের দুটি অভিন্ন স্প্রিং শ্রেণি সমবায়ে যুক্ত করলে তুল্য বল ধ্রুবক কত হবে?',
            ans: '$\\dfrac{k}{2}$',
            d: ['$2k$', '$k$', '$4k$'],
            formula: '$\\dfrac{1}{k_s} = \\dfrac{1}{k_1} + \\dfrac{1}{k_2}$',
            why: 'দুটি অভিন্ন স্প্রিং শ্রেণিতে যুক্ত করলে মোট প্রসারণ দ্বিগুণ হয়, ফলে তুল্য বল ধ্রুবক অর্ধেক ($k/2$) হয়ে যায়।',
            step: '$\\dfrac{1}{k_s} = \\dfrac{1}{k} + \\dfrac{1}{k} = \\dfrac{2}{k} \\implies k_s = \\dfrac{k}{2}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `10-f2-${c.sig}`,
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

  // #31 (NEW): SHM লেখচিত্র ও দোলক ঘড়ি (কৃষি গুচ্ছ স্পেশাল — ১২টি ইউনিক MCQ)
  31: [
    {
      formulaLabel: 'সূত্র ১: SHM লেখচিত্রের আকৃতি ($v\\text{-}x$, $a\\text{-}x$, $E\\text{-}x$, $T^2\\text{-}L$)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'vx-ellipse-agri',
            q: 'সরল ছন্দিত স্পন্দনরত কণার বেগ ($v$) বনাম সরণ ($x$) লেখচিত্রের আকৃতি কেমন হয়? [AGRI GST 22-23]',
            ans: 'উপবৃত্ত (Ellipse)',
            d: ['সরলরেখা', 'পরাবৃত্ত (Parabola)', 'আয়তাকার অধিবৃত্ত'],
            formula: '$v = \\omega\\sqrt{A^2 - x^2} \\implies \\dfrac{x^2}{A^2} + \\dfrac{v^2}{(\\omega A)^2} = 1$',
            why: 'সমীকরণটি $\\frac{x^2}{a^2} + \\frac{y^2}{b^2} = 1$ আদর্শ উপবৃত্তের আকারে থাকায় $v$ বনাম $x$ লেখচিত্র সর্বদা উপবৃত্ত হয়।',
            step: '$v^2 = \\omega^2(A^2 - x^2) \\implies \\dfrac{x^2}{A^2} + \\dfrac{v^2}{(\\omega A)^2} = 1$, যা একটি উপবৃত্ত',
          },
          {
            sig: 'ax-line',
            q: 'সরল ছন্দিত স্পন্দনে ত্বরণ ($a$) বনাম সরণ ($x$) লেখচিত্রের প্রকৃতি কোনটি? [AGRI GST]',
            ans: 'ঋণাত্মক ঢালবিশিষ্ট মূলবিন্দুগামী সরলরেখা',
            d: ['ধনাত্মক ঢালবিশিষ্ট সরলরেখা', 'উপবৃত্ত', 'পরাবৃত্ত'],
            formula: '$a = -\\omega^2 x$',
            why: 'সমীকরণটি $y = mx$ মূলবিন্দুগামী সরলরেখার সমতুল্য এবং ঢাল $m = -\\omega^2$ ঋণাত্মক বলে রেখাটি ২য় ও ৪র্থ চতুর্ভাগে থাকে।',
            step: '$a = -\\omega^2 x$ সমীকরণটি $y = -mx$ আকারের, তাই এটি ঋণাত্মক ঢালের মূলবিন্দুগামী সরলরেখা',
          },
          {
            sig: 'ep-parabola',
            q: 'সরল ছন্দিত কণার বিভবশক্তি ($E_p$) বনাম সরণ ($x$) লেখচিত্রের আকৃতি কেমন?',
            ans: 'পরাবৃত্ত (উর্ধ্বমুখী Parabola)',
            d: ['উপবৃত্ত (Ellipse)', 'মূলবিন্দুগামী সরলরেখা', 'বৃত্ত'],
            formula: '$E_p = \\dfrac{1}{2}kx^2$',
            why: 'বিভবশক্তি সরণের বর্গের ($x^2$) সমানুপাতিক হওয়ায় সমীকরণটি $y = cx^2$ আকৃতির উর্ধ্বমুখী পরাবৃত্ত নির্দেশ করে।',
            step: '$E_p = \\dfrac{1}{2}kx^2$ হলো $y = cx^2$ আকৃতির উর্ধ্বমুখী পরাবৃত্ত',
          },
          {
            sig: 't2-l-line',
            q: 'সরল দোলকের ক্ষেত্রে $T^2$ বনাম $L$ লেখচিত্রের আকৃতি ও ঢাল যথাক্রমে কী? [AGRI GST 21-22]',
            ans: 'মূলবিন্দুগামী সরলরেখা, ঢাল $= \\dfrac{4\\pi^2}{g}$',
            d: ['পরাবৃত্ত, ঢাল $= \\dfrac{g}{4\\pi^2}$', 'উপবৃত্ত, ঢাল $= 2\\pi$', 'অধিবৃত্ত, ঢাল $= \\dfrac{2\\pi}{g}$'],
            formula: '$T^2 = \\dfrac{4\\pi^2}{g}\\,L$',
            why: '$T^2$ কে $y$ এবং $L$ কে $x$ ধরলে এটি $y = mx$ সরলরেখা হয়, যেখানে $L$-এর সহগ $\\frac{4\\pi^2}{g}$ হলো ঢাল।',
            step: '$T^2 = \\dfrac{4\\pi^2}{g}L \\implies$ এটি $y = mx$ সরলরেখা এবং ঢাল $m = \\dfrac{4\\pi^2}{g}$',
          },
          {
            sig: 't-l-parabola',
            q: 'সরল দোলকের পর্যায়কাল ($T$) বনাম কার্যকর দৈর্ঘ্য ($L$) লেখচিত্রের আকৃতি কেমন?',
            ans: 'পরাবৃত্ত (Parabola)',
            d: ['সরলরেখা', 'উপবৃত্ত', 'অধিবৃত্ত'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\implies T^2 = \\dfrac{4\\pi^2}{g}L$',
            why: '$T$-এর ঘাত $2$ ও $L$-এর ঘাত $1$ হওয়ায় এটি $y^2 = 4ax$ আকারের একটি পরাবৃত্ত (তবে $T^2$ বনাম $L$ সরলরেখা)।',
            step: '$T^2 \\propto L$ হওয়ায় $T$ বনাম $L$ লেখচিত্র একটি পরাবৃত্ত',
          },
          {
            sig: 'total-e-const',
            q: 'সরল ছন্দিত কণার মোট যান্ত্রিক শক্তি ($E$) বনাম সরণ ($x$) লেখচিত্র কেমন হয়?',
            ans: '$x$-অক্ষের সমান্তরাল সরলরেখা',
            d: ['মূলবিন্দুগামী সরলরেখা', 'পরাবৃত্ত', 'উপবৃত্ত'],
            formula: '$E = E_k + E_p = \\dfrac{1}{2}kA^2 \\;(\\text{ধ্রুবক})$',
            why: 'সরণ $x$ পরিবর্তিত হলেও মোট যান্ত্রিক শক্তি সর্বদা ধ্রুবক থাকে, তাই লেখচিত্রটি $x$-অক্ষের সমান্তরাল আনুভূমিক সরলরেখা।',
            step: 'মোট শক্তি $E = \\frac{1}{2}kA^2$ সরণ $x$-এর ওপর নির্ভর করে না (ধ্রুবক), তাই $x$-অক্ষের সমান্তরাল সরলরেখা',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `31-f1-${c.sig}`,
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
      formulaLabel: 'সূত্র ২: দোলক ঘড়ি (পৃথিবীর কেন্দ্র, পাহাড়, শীত-গ্রীষ্ম ও লিফট)',
      generate: (rng) => {
        const cases = [
          {
            sig: 'earth-center-agri',
            q: 'একটি সরল দোলককে পৃথিবীর কেন্দ্রে নিয়ে গেলে এর দোলনকাল ($T$) কত হবে? [AGRI GST 20-21]',
            ans: 'অসীম ($\\infty$)',
            d: ['$0\\,\\text{s}$', '$2\\,\\text{s}$', 'পৃথিবী পৃষ্ঠের অর্ধেক'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\quad (\\text{কেন্দ্রে } g = 0)$',
            why: 'হরে $g = 0$ বসলে ভগ্নাংশের মান শূন্য নয়, অসীম ($\\infty$) হয়; অর্থাৎ প্রত্যয়নী বল না থাকায় দোলক আর দুলবে না।',
            step: 'পৃথিবীর কেন্দ্রে $g = 0 \\implies T = 2\\pi\\sqrt{L/0} = \\infty$ (দোলক থেমে যাবে)',
          },
          {
            sig: 'mountain-clock',
            q: 'পৃথিবী পৃষ্ঠে সঠিক সময় দেওয়া একটি দোলক ঘড়িকে উঁচু পাহাড়ের চূড়ায় নিয়ে গেলে ঘড়িটি কেমন চলবে?',
            ans: 'ধীরে চলবে (সময় হারাবে)',
            d: ['দ্রুত চলবে (সময় লাভ করবে)', 'সঠিক সময় দেবে', 'উল্টো ঘুরবে'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\implies T \\propto \\dfrac{1}{\\sqrt{g}}$',
            why: 'ভূপৃষ্ঠ থেকে উঁচুতে অভিকর্ষজ ত্বরণ $g$ কমে বলে দোলনকাল $T$ বেড়ে যায়; ফলে প্রতিটি দোলনে বেশি সময় নিয়ে ঘড়ি ধীরে চলে।',
            step: 'উচ্চতায় $g$ কমে $\\implies T = 2\\pi\\sqrt{L/g}$ বাড়ে $\\implies$ দোলক ঘড়ি ধীরে চলে',
          },
          {
            sig: 'winter-clock',
            q: 'শীতকালে ধাতব দণ্ড সংকুচিত হয়ে দোলকের দৈর্ঘ্য সামান্য কমে গেলে দোলক ঘড়ি কেমন চলবে?',
            ans: 'দ্রুত চলবে (সময় লাভ করবে)',
            d: ['ধীরে চলবে (সময় হারাবে)', 'সঠিক সময় দেবে', 'বন্ধ হয়ে যাবে'],
            formula: '$T = 2\\pi\\sqrt{\\dfrac{L}{g}} \\implies T \\propto \\sqrt{L}$',
            why: 'শীতকালে $L$ সংকুচিত হয়ে কমে যাওয়ায় দোলনকাল $T$ কমে; ফলে ঘড়ি দ্রুত দোলে ও সময় লাভ করে।',
            step: 'শীতকালে $L$ কমে $\\implies T$ কমে $\\implies$ ঘড়ি দ্রুত চলে (সময় লাভ করে)',
          },
          {
            sig: 'mine-clock',
            q: 'একটি দোলক ঘড়িকে গভীর খনির নিচে নিয়ে গেলে এর দোলনকাল ও চলার গতি কেমন হবে?',
            ans: 'দোলনকাল বাড়বে এবং ঘড়ি ধীরে চলবে',
            d: ['দোলনকাল কমবে এবং ঘড়ি দ্রুত চলবে', 'অপরিবর্তিত থাকবে', 'দোলনকাল শূন্য হবে'],
            formula: "$g' = g\\left(1 - \\dfrac{h}{R}\\right), \\quad T = 2\\pi\\sqrt{\\dfrac{L}{g'}}$",
            why: 'খনির গভীরে কার্যকর অভিকর্ষজ ত্বরণ $g\'$ ভূপৃষ্ঠের চেয়ে কম বলে দোলনকাল বেড়ে যায় এবং ঘড়ি ধীরে চলে।',
            step: 'ভূপৃষ্ঠের নিচে গভীরতা বাড়লে $g\' = g(1 - h/R)$ কমে, তাই $T$ বাড়ে ও ঘড়ি ধীরে চলে',
          },
          {
            sig: 'lift-up-accel',
            q: 'একটি লিফট $a$ সমত্বরণে **উপরে** উঠতে থাকলে লিফটের ভেতরের সরল দোলকের দোলনকালের কী হবে?',
            ans: 'হ্রাস পাবে ($T\' = 2\\pi\\sqrt{\\frac{L}{g+a}}$)',
            d: ['বৃদ্ধি পাবে', 'অপরিবর্তিত থাকবে', 'অসীম হবে'],
            formula: "$g_{\\text{eff}} = g + a, \\quad T' = 2\\pi\\sqrt{\\dfrac{L}{g+a}}$",
            why: 'লিফট $a$ ত্বরণে উপরে উঠলে কার্যকর অভিকর্ষ $g+a$ বৃদ্ধি পায়; হর বড় হওয়ায় দোলনকাল $T\'$ কমে যায়।',
            step: 'উপরে ত্বরণে কার্যকর অভিকর্ষ $g_{\\text{eff}} = g + a$ বাড়ে, তাই দোলনকাল $T\'$ কমে যায়',
          },
          {
            sig: 'clock-1pct-loss',
            q: 'কোনো সেকেন্ড দোলকের দৈর্ঘ্য তাপমাত্রা বৃদ্ধিতে $0.2\\%$ বেড়ে গেলে ঘড়িটি দিনে ($86400\\,\\text{s}$) কত সেকেন্ড ধীরে চলবে?',
            ans: '$86.4\\,\\text{s}$',
            d: ['$172.8\\,\\text{s}$', '$43.2\\,\\text{s}$', '$8.64\\,\\text{s}$'],
            formula: '$\\Delta t_{\\text{day}} = \\dfrac{1}{2}\\left(\\dfrac{\\Delta L}{L}\\right)\\times 86400 = 43200\\left(\\dfrac{\\Delta L}{L}\\right)$',
            why: '$0.2\\% = 0.002$ বসিয়ে $43200$ দিয়ে গুণ করলে $43200 \\times 0.002 = 86.4\\,\\text{s}$ পাওয়া যায় (অর্থাৎ দিনে $86.4\\,\\text{s}$ হারাবে)।',
            step: '$\\Delta t = \\dfrac{1}{2}\\left(\\dfrac{\\Delta L}{L}\\right)\\times 86400 = \\dfrac{1}{2}\\times 0.002 \\times 86400 = 86.4\\,\\text{s}$',
          },
        ];
        const c = pick(cases, rng);
        return {
          signature: `31-f2-${c.sig}`,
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
