# JnU 'A' + Agri GST Physics — Complete Shortcuts, Formulas & Tips Audit

> Auto-synced directly from `src/data/ch*.ts` (including upgraded `ch4_matter_properties.ts`, `ch5_physical_optics.ts`, and `ch6_semiconductor.ts`).
> Total Coverage: **11 Chapters** | **61 Master Types**

## Chapter Index

| # | File | Chapter (BN) | Paper | Types |
| --- | --- | --- | --- | :---: |
| 1 | `src/data/ch1_magnetism.ts` | চৌম্বক ক্রিয়া ও চৌম্বকত্ব (Magnetic Effects & Magnetism) | ২য় পত্র, অধ্যায় ৪ | 5 |
| 2 | `src/data/ch2_periodic_motion.ts` | পর্যায়বৃত্ত গতি (Periodic Motion) | ১ম পত্র, অধ্যায় ৮ | 6 |
| 3 | `src/data/ch3_ideal_gas.ts` | আদর্শ গ্যাস (Ideal Gas & Kinetic Theory) | ১ম পত্র, অধ্যায় ১০ | 6 |
| 4 | `src/data/ch4_matter_properties.ts` | পদার্থের গাঠনিক ধর্ম (Structural Properties of Matter) | ১ম পত্র, অধ্যায় ৭ | 6 |
| 5 | `src/data/ch5_physical_optics.ts` | ভৌত আলোকবিজ্ঞান (Physical Optics) | ২য় পত্র, অধ্যায় ৭ | 5 |
| 6 | `src/data/ch6_semiconductor.ts` | সেমিকন্ডাক্টর ও ইলেকট্রনিক্স (Semiconductor & Electronics) | ২য় পত্র, অধ্যায় ১০ | 6 |
| 7 | `src/data/ch7_vector.ts` | ভেক্টর (Vector) | ১ম পত্র, অধ্যায় ২ | 5 |
| 8 | `src/data/ch8_newtonian_mechanics.ts` | নিউটনীয় বলবিদ্যা (Newtonian Mechanics) | ১ম পত্র, অধ্যায় ৪ | 6 |
| 9 | `src/data/ch9_work_energy_power.ts` | কাজ, শক্তি ও ক্ষমতা (Work, Energy & Power) | ১ম পত্র, অধ্যায় ৫ | 5 |
| 10 | `src/data/ch10_thermodynamics.ts` | তাপগতিবিদ্যা (Thermodynamics) | ২য় পত্র, অধ্যায় ১ | 5 |
| 11 | `src/data/ch11_current_electricity.ts` | চল তড়িৎ (Current Electricity) | ২য় পত্র, অধ্যায় ৩ | 6 |

---

## Chapter 1: চৌম্বক ক্রিয়া ও চৌম্বকত্ব (Magnetic Effects & Magnetism) — `src/data/ch1_magnetism.ts`

- **Paper:** ২য় পত্র, অধ্যায় ৪
- **Exam Highlight:** জবি ৭টি + কৃষি ৩টি = ১০টি প্রশ্ন
- **Types Count:** 5

### Type #1 (ID: 1) — গতিশীল ও স্থির আধানের উপর চৌম্বক বল ($\vec{F} = q(\vec{v} \times \vec{B})$)

- **File:** `src/data/ch1_magnetism.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26, 17-18, 15-16 (৩টি MCQ), AGRI GST 23-24 (MCQ)

#### Formula Boxes (`formulas`)
1. **[1-1] গতিশীল আধানের উপর চৌম্বক বল (ভেক্টর ও মান)**
   - **Formula:** $\begin{gathered} \vec{F}_m = q(\vec{v} \times \vec{B}) \\[4pt] F_m = qvB\sin\theta \end{gathered}$
   - **Sub-note:** শুধু চৌম্বক বল চাইলে $q(\vec{v}\times\vec{B})$ দাগবে [JnU A 17-18]!
2. **[1-2] চৌম্বক বল শূন্য ($F_m = 0$) হওয়ার শর্ত**
   - **Formula:** $\begin{gathered} v = 0 \;(\text{স্থির আধান}) \\[4pt] \theta = 0^\circ \text{ বা } 180^\circ \;(\text{সমান্তরাল}) \end{gathered}$
   - **Sub-note:** সমান্তরাল/স্থির আধানে $F_m = 0$ [JnU A 25-26, 15-16 · AGRI GST 23-24]!
3. **[1-3] মোট লরেন্টজ বল ও বৃত্তাকার পথে ঘূর্ণন**
   - **Formula:** $\begin{gathered} \vec{F} = q(\vec{E} + \vec{v} \times \vec{B}) \\[4pt] r = \dfrac{mv}{qB} \\[4pt] T = \dfrac{2\pi m}{qB} \end{gathered}$
   - **Sub-note:** লম্বভাবে প্রবেশ করলে বৃত্তাকার পথের পর্যায়কাল $T$ বেগ $v$-এর ওপর নির্ভর করে না!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> স্থির ($v=0$) বা সমান্তরাল ($\theta=0^\circ, 180^\circ$) আধানে $F_m=0$; বৃত্তাকার পথে $r = \frac{mv}{qB}$ এবং পর্যায়কাল $T = \frac{2\pi m}{qB}$ (বেগ $v$-নিরপেক্ষ!)

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- চৌম্বকক্ষেত্রে $\vec{B}$ কোনো আধান $q$ স্থির থাকলে কিংবা $\vec{v}$ বেগে $\theta$ কোণে গতিশীল হয়ে তার ওপর **চৌম্বক বল** চাইলে সূত্র ১ বসাবে।
- প্রশ্নে **"স্থির আধান"**, **"সমান্তরাল"** বা **"বিপরীত দিকে"** বললে কোনো হিসাব ছাড়াই সরাসরি $F_m = 0$ দাগবে।
- লম্বভাবে ($90^\circ$) প্রবেশ করলে কণাটি বৃত্তাকার পথে ঘোরে: ব্যাসার্ধ $r = \frac{mv}{qB}$ এবং পর্যায়কাল $T = \frac{2\pi m}{qB}$ ($v$-নিরপেক্ষ)।
- $q$-এর একক $\text{C}$, $v$-এর একক $\text{m s}^{-1}$, $B$-এর একক $\text{T}$ (টেসলা) এবং $F$-এর একক $\text{N}$।
- চৌম্বক বল $\vec{F}_m$ সর্বদা বেগ $\vec{v}$-এর লম্ব ($90^\circ$) হওয়ায় চৌম্বক বল দ্বারা কৃতকাজ সর্বদা $W = F_m s\cos 90^\circ = 0$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- শুধু **"চৌম্বক বল"** চাইলে $\vec{F} = q(\vec{v}\times\vec{B})$ দাগবে—অপশনে মোট লরেন্টজ বল $q(\vec{E}+\vec{v}\times\vec{B})$ ফাঁদ হিসেবে থাকে! আর সমান্তরালে ($\theta=0^\circ$) চললে তাড়াহুড়োয় $qvB$ নয়, উত্তর হবে **$0$**!

### Type #2 (ID: 2) — চৌম্বক পদার্থের হিস্টেরেসিস লুপ (Hysteresis Loop) ও চৌম্বক প্রবণতা

- **File:** `src/data/ch1_magnetism.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 24-25 S1 (Written), 15-16 (MCQ)

#### Formula Boxes (`formulas`)
1. **[2-1] হিস্টেরেসিস লুপের ৩টি মূল রাশি**
   - **Formula:** $\begin{gathered} B_r = \text{ধারণক্ষমতা (Retentivity)} \\[4pt] H_c = \text{নিগ্রহ বল (Coercivity)} \\[4pt] \text{লুপ ক্ষেত্রফল} \propto \text{তাপশক্তি অপচয়} \end{gathered}$
   - **Sub-note:** $H$-এর তুলনায় $B$-এর পিছিয়ে পড়াই হিস্টেরেসিস [JnU A 24-25 S1]!
2. **[2-2] নরম লোহা বনাম ইস্পাত (জবি প্রিয় তুলনা)**
   - **Formula:** $\begin{gathered} \text{নরম লোহা: } \chi \text{ সর্বাধিক, সরু লুপ} \\[4pt] \text{ইস্পাত: } H_c \text{ বেশি, স্থায়ী চুম্বক} \end{gathered}$
   - **Sub-note:** চৌম্বক প্রবণতা ($\chi$) ও ভেদ্যতা সবচেয়ে বেশি নরম লোহার [JnU A 15-16]!
3. **[2-3] চৌম্বক প্রবণতা ($\chi$) ও আপেক্ষিক ভেদ্যতা ($\mu_r$)**
   - **Formula:** $\begin{gathered} \chi = \dfrac{I}{H}, \quad \mu_r = 1 + \chi \\[4pt] \text{ডায়া: } \chi < 0, \; \text{প্যারা: } \chi > 0 \\[4pt] \text{ফেরো: } \chi \gg 1 \end{gathered}$
   - **Sub-note:** ডায়াচৌম্বকের $\chi$ ঋণাত্মক, ফেরোচৌম্বকের অনেক বেশি ধনাত্মক

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> ট্রান্সফরমার/তড়িৎচুম্বক = **নরম লোহা** ($\chi$ সর্বোচ্চ, সরু লুপ); স্থায়ী চুম্বক = **ইস্পাত** ($H_c$ বেশি)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো ফেরোচৌম্বক পদার্থের **চৌম্বক প্রবণতা ($\chi$)** বা ভেদ্যতা তুলনা করলে (নরম লোহা, ইস্পাত, নিকেল, কোবাল্ট) **নরম লোহা** সর্বাধিক।
- ট্রান্সফরমার কোর বা তড়িৎচুম্বক তৈরিতে **নরম লোহা** (সরু হিস্টেরেসিস লুপ = কম শক্তি অপচয়) এবং স্থায়ী চুম্বকে **ইস্পাত** (বেশি নিগ্রহ বল $H_c$) ব্যবহৃত হয়।
- $H$-এর একক $\text{A m}^{-1}$, $B$-এর একক $\text{T}$, এবং $\chi$ ও $\mu_r$ উভয়েই **এককহীন ও মাত্রাহীন**।
- ডোমেইন কাঠামো থাকায় কেবল **ফেরোচৌম্বক পদার্থেই** হিস্টেরেসিস লুপ গঠিত হয় (ডায়াচৌম্বক উদাহরণ: বিসমাথ, তামা, পানি)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- স্থায়ী চুম্বকের জন্য **ইস্পাত** (বেশি Coercivity $H_c$) আর তড়িৎচুম্বক/ট্রান্সফরমার কোরের জন্য **নরম লোহা** (সর্বাধিক প্রবণতা $\chi$, সরু লুপ ও কম তাপশক্তি অপচয়)—এই দুইটি কখনো উল্টে ফেলবে না!

#### লিখিত টিপ (`writtenTip`)
- JnU A 24-25 Shift-1 Written-এ সরাসরি এসেছে: খাতায় পূর্ণ নম্বর পেতে (১) $H$-এর তুলনায় $B$ পিছিয়ে পড়ার সংজ্ঞা লিখবে, (২) $X$-অক্ষে $H$ ও $Y$-অক্ষে $B$ নিয়ে বদ্ধ $S$-আকৃতির লুপ এঁকে $+B_s$, $+B_r$ (Retentivity), $-H_c$ (Coercivity) ও $-B_s$ স্পষ্টভাবে তীরচিহ্নসহ দেখাবে, এবং (৩) লুপের ক্ষেত্রফল = প্রতি একক আয়তনে তাপশক্তি অপচয় উল্লেখ করবে!

### Type #3 (ID: 3) — ভূ-চৌম্বকত্বের উপাদান (বিনতি কোণ, অনুভূমিক ও উলম্ব উপাংশ)

- **File:** `src/data/ch1_magnetism.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 17-18 (MCQ), AGRI GST 25-26, 24-25 (২টি MCQ)

#### Formula Boxes (`formulas`)
1. **[3-1] অনুভূমিক ($H$) ও উলম্ব ($V$) উপাংশ**
   - **Formula:** $\begin{gathered} H = B\cos\delta \\[4pt] V = B\sin\delta \end{gathered}$
   - **Sub-note:** অনুভূমিকে $\cos\delta$, উলম্বে $\sin\delta$ [JnU A 17-18 · AGRI GST 24-25]!
2. **[3-2] মোট ক্ষেত্র ($B$) ও বিনতি কোণ ($\delta$)**
   - **Formula:** $\begin{gathered} B = \sqrt{H^2 + V^2} \\[4pt] \cos\delta = \dfrac{H}{B}, \quad \tan\delta = \dfrac{V}{H} \end{gathered}$
   - **Sub-note:** $\frac{H}{B} = \frac{26}{30} \approx 0.866 \implies \delta = 30^\circ$ [AGRI GST 25-26]!
3. **[3-3] চৌম্বক মেরু ও বিষুবরেখায় বিনতি কোণ**
   - **Formula:** $\begin{gathered} \text{বিষুবরেখায়: } \delta = 0^\circ \\[2pt] (V = 0, \; H = B) \\[4pt] \text{মেরুতে: } \delta = 90^\circ \\[2pt] (H = 0, \; V = B) \end{gathered}$
   - **Sub-note:** চৌম্বক মেরুতে শলাকা খাড়া ($90^\circ$), বিষুবে অনুভূমিক ($0^\circ$)

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> ক্যালকুলেটর ছাড়া $\cos\delta = \frac{H}{B}$ চিনবে: $0.5 \to 60^\circ$, $0.707 \to 45^\circ$, $0.866 \approx \frac{13}{15} = \frac{26}{30} \to 30^\circ$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো স্থানে ভূ-চৌম্বকক্ষেত্রের মোট মান $B$ এবং বিনতি কোণ $\delta$ দিয়ে **অনুভূমিক উপাংশ ($H$)** বা **উলম্ব উপাংশ ($V$)** চাইলে সূত্র ১ বসাবে।
- $B$ ও $H$ দেওয়া থাকলে $\cos\delta = \frac{H}{B}$ দিয়ে ক্যালকুলেটর ছাড়াই স্ট্যান্ডার্ড কোণ ($30^\circ, 45^\circ, 60^\circ$) চিনে নেবে।
- একক $\mu\text{T}$ বা $\text{T}$ যেটি প্রশ্নে আছে সেটিতেই রাখবে ($\sin 30^\circ = \cos 60^\circ = 0.5$, $\cos 30^\circ = \frac{\sqrt{3}}{2} \approx 0.866$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- প্রশ্নে **উলম্ব উপাংশ ($V = B\sin\delta$)** চাইলেও অনেকেই ভুল করে অনুভূমিক উপাংশ $H = B\cos\delta$ দাগিয়ে ফেলে! আবার $\frac{26}{30} \approx 0.866$ দেখে ক্যালকুলেটর ছাড়া ঘাবড়ে যাবে না—$\frac{\sqrt{3}}{2} = 0.866 \implies 30^\circ$ মনে রাখলেই ৫ সেকেন্ডে উত্তর!

### Type #4 (ID: 4) — স্বকীয় আবেশ গুণাঙ্ক ও চৌম্বক রাশির একক রূপান্তর

- **File:** `src/data/ch1_magnetism.ts` | **Tier:** `medium` | **Focus:** `jnu` | **Tags:** JnU A 16-17 (MCQ)

#### Formula Boxes (`formulas`)
1. **[4-1] স্বকীয় আবেশ গুণাঙ্কের একক — হেনরি ($\text{H}$)**
   - **Formula:** $\begin{gathered} \varepsilon = L\dfrac{dI}{dt} \\[4pt] 1\,\text{H} = 1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1} \\[4pt] = 1\,\Omega\cdot\text{s} = 1\,\text{Wb}\cdot\text{A}^{-1} \end{gathered}$
   - **Sub-note:** সূত্র থেকে $1\,\text{H} = \text{V}\cdot\text{s}\cdot\text{A}^{-1}$ মিলিয়ে নেবে [JnU A 16-17]!
2. **[4-2] চৌম্বক ক্ষেত্র ($\text{T}$) ও ফ্লাক্স ($\text{Wb}$)-এর একক**
   - **Formula:** $\begin{gathered} 1\,\text{T} = 1\,\text{Wb m}^{-2} \\[4pt] = 1\,\text{N A}^{-1}\text{m}^{-1} \\[4pt] = 10^4\,\text{Gauss (G)} \end{gathered}$
   - **Sub-note:** $F = IlB$ থেকে $1\,\text{T} = \text{N A}^{-1}\text{m}^{-1}$ সহজেই বের হয়
3. **[4-3] চৌম্বক ফ্লাক্স, আবেশকে সঞ্চিত শক্তি ও প্রবেশ্যতা**
   - **Formula:** $\begin{gathered} \Phi = BA\cos\theta = LI \\[4pt] U = \dfrac{1}{2}LI^2 \\[4pt] 1\,\text{Wb} = 1\,\text{T}\cdot\text{m}^2 = 1\,\text{V}\cdot\text{s} \end{gathered}$
   - **Sub-note:** $\Phi = LI$ থেকে $1\,\text{H} = 1\,\text{Wb}\cdot\text{A}^{-1}$; শূন্য মাধ্যমে $\mu_0 = 4\pi\times 10^{-7}\,\text{T m A}^{-1}$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $L = \frac{\varepsilon\,dt}{dI} \implies 1\,\text{H} = \text{V}\cdot\text{s}\cdot\text{A}^{-1} = \Omega\cdot\text{s}$ ($\text{s}$-এর ঘাত সবসময় $+1$)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- হেনরি ($\text{H}$), টেসলা ($\text{T}$), ওয়েবার ($\text{Wb}$) বা শূন্য মাধ্যমের প্রবেশ্যতা $\mu_0$-কে অন্য তড়িৎ এককে প্রকাশ করতে বললে সরাসরি মূল সূত্র থেকে একক বসাবে।
- মুখস্থ সূচকে দ্বিধা হলে $\varepsilon = L\frac{\Delta I}{\Delta t}$ বা $F = IlB$ লিখে ১ সেকেন্ডে একক যাচাই করে নেবে।
- $1\,\text{V}\cdot\text{A}^{-1} = 1\,\Omega$ হওয়ায় $1\,\text{H} = 1\,\text{V}\cdot\text{s}\cdot\text{A}^{-1} = 1\,\Omega\cdot\text{s}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- সূচকের চিহ্নে $\text{V A}^{-1}\text{s}^{-1}$ বনাম $\text{V s A}^{-1}$ দেখে দ্রুত চোখ ধাঁধিয়ে যায়! মনে রাখবে $dt$ লবে থাকে, তাই সেকেন্ডের ঘাত অবশ্যই **ধনাত্মক ($+1$)** অর্থাৎ $\text{s}$ হবে, $\text{s}^{-1}$ নয়!

### Type #5 (ID: 5) — বায়োট-স্যাভার্ট সূত্র, সলিনয়েড ও সমান্তরাল পরিবাহী তারের বল

- **File:** `src/data/ch1_magnetism.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** কমন ভর্তি কনসেপ্ট · সোজা তার, কুণ্ডলী, সলিনয়েড ও দুই তারের বল

#### Formula Boxes (`formulas`)
1. **[5-1] সোজা তার ও বৃত্তাকার কুণ্ডলীর চৌম্বকক্ষেত্র**
   - **Formula:** $\begin{gathered} \text{সোজা তার: } B = \dfrac{\mu_0 I}{2\pi r} \\[4pt] \text{কুণ্ডলীর কেন্দ্রে: } B = \dfrac{\mu_0 N I}{2r} \end{gathered}$
   - **Sub-note:** সোজা তারে হরে **$2\pi r$** ($\frac{\mu_0}{2\pi}=2\times 10^{-7}$), কুণ্ডলীতে শুধু **$2r$**!
2. **[5-2] সলিনয়েডের অভ্যন্তরে চৌম্বকক্ষেত্র**
   - **Formula:** $\begin{gathered} B = \mu_0 n I = \dfrac{\mu_0 N I}{l} \\[4pt] n = \dfrac{N}{l} \;(\text{প্রতি মিটারে পাকসংখ্যা}) \end{gathered}$
   - **Sub-note:** সলিনয়েডের কেন্দ্রে ক্ষেত্র সুষম ও ব্যাসার্ধ-নিরপেক্ষ; প্রান্তে অর্ধেক ($\frac{1}{2}\mu_0 nI$)
3. **[5-3] পরিবাহী তারের বল ও সমান্তরাল দুই তারের বল**
   - **Formula:** $\begin{gathered} \vec{F} = I(\vec{l}\times\vec{B}) \\[4pt] F = IlB\sin\theta \\[4pt] \dfrac{F}{L} = \dfrac{\mu_0 I_1 I_2}{2\pi d} \end{gathered}$
   - **Sub-note:** একইমুখী প্রবাহ = **আকর্ষণ**, বিপরীতমুখী প্রবাহ = **বিকর্ষণ**!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> সোজা তারে $B = \frac{2\times 10^{-7} I}{r}$ (হরে $2\pi r$), কুণ্ডলীতে $\pi$ নেই ($2r$), সলিনয়েডে $B = \mu_0 n I$; সমান্তরাল দুই তারে একইমুখী প্রবাহ = আকর্ষণ!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- লম্বা সোজা তড়িৎবাহী তার থেকে $r$ দূরত্বে চৌম্বকক্ষেত্র চাইলে $B = \frac{\mu_0 I}{2\pi r}$ এবং $N$ পাকের বৃত্তাকার কুণ্ডলীর কেন্দ্রে চাইলে $B = \frac{\mu_0 NI}{2r}$ বসাবে।
- সলিনয়েডের প্রতি একক দৈর্ঘ্যে পাকসংখ্যা $n = N/l$ দেওয়া থাকলে কেন্দ্রে চৌম্বকক্ষেত্র $B = \mu_0 n I$।
- সমান্তরাল দুটি তারে প্রতি একক দৈর্ঘ্যে বল চাইলে $\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d} = \frac{2\times 10^{-7} I_1 I_2}{d}$ বসাবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- সোজা তারের সূত্রে হরে **$2\pi r$** থাকে কিন্তু বৃত্তাকার কুণ্ডলীর কেন্দ্রে $\pi$ থাকে না (**$2r$**)—এবং সমান্তরাল দুই তারে **একইমুখী প্রবাহ = আকর্ষণ** (বিপরীতমুখী = বিকর্ষণ), যা স্থির চার্জের সমধর্মী বিকর্ষণের ঠিক উল্টো!

---

## Chapter 2: পর্যায়বৃত্ত গতি (Periodic Motion) — `src/data/ch2_periodic_motion.ts`

- **Paper:** ১ম পত্র, অধ্যায় ৮
- **Exam Highlight:** জবি ৬টি + কৃষি ৭টি = ১৩টি প্রশ্ন
- **Types Count:** 6

### Type #1 (ID: 6) — সরল ছন্দিত স্পন্দনের সর্বোচ্চ গতিশক্তি ও মোট শক্তি

- **File:** `src/data/ch2_periodic_motion.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 17-18, 16-17 (২টি MCQ)

#### Formula Boxes (`formulas`)
1. **[6-1] মোট শক্তি, সর্বোচ্চ গতিশক্তি ও সর্বোচ্চ বিভবশক্তি**
   - **Formula:** $\begin{gathered} E = E_{k(\max)} = E_{p(\max)} \\[4pt] E = \dfrac{1}{2}kA^2 = \dfrac{1}{2}m\omega^2 A^2 \end{gathered}$
   - **Sub-note:** দুইটি রূপই সমতুল্য ($k = m\omega^2$) — অপশনে "উভয়ই" খেয়াল করো [JnU A 17-18]!
2. **[6-2] $x$ সরণে গতিশক্তি ও বিভবশক্তি**
   - **Formula:** $\begin{gathered} E_k = \dfrac{1}{2}k(A^2 - x^2) \\[4pt] E_p = \dfrac{1}{2}kx^2 \end{gathered}$
   - **Sub-note:** সাম্যাবস্থানে ($x=0$) $E_k$ সর্বোচ্চ; বিস্তারে ($x=\pm A$) $E_p$ সর্বোচ্চ
3. **[6-3] গতিশক্তি ও বিভবশক্তি সমান হওয়ার অবস্থান**
   - **Formula:** $E_k = E_p \implies x = \pm\dfrac{A}{\sqrt{2}}$
   - **Sub-note:** বিস্তার $n$ গুণ করলে মোট শক্তি $n^2$ গুণ ($E \propto A^2$); শক্তির কম্পাঙ্ক $2f$!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2$ উভয়ই সমান! বিস্তার $n$ গুণ হলে শক্তি $n^2$ গুণ, আর $x = \pm\frac{A}{\sqrt{2}}$-এ $E_k = E_p$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- সরল ছন্দিত স্পন্দনরত কণার **সর্বোচ্চ গতিশক্তি**, **সর্বোচ্চ বিভবশক্তি** বা **মোট যান্ত্রিক শক্তি** চাইলে সূত্র ১ বসাবে।
- $k = m\omega^2$ এবং $\omega = 2\pi f$ হওয়ায় $E = \frac{1}{2}kA^2 = \frac{1}{2}m\omega^2 A^2 = 2\pi^2 m f^2 A^2$—তিনটিই অভিন্ন।
- $A$-এর একক মিটার ($\text{m}$), $k$-এর একক $\text{N m}^{-1}$ এবং শক্তির একক জুল ($\text{J}$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- অপশন (ক)-তে $\frac{1}{2}kA^2$ দেখেই বাকি অপশন না পড়ে দাগানো সবচেয়ে বড় ভুল—জবিতে $k = m\omega^2$ বসিয়ে অপশন (খ)-তে $\frac{1}{2}m\omega^2 A^2$ দিয়ে **"ক ও খ উভয়ই"** উত্তর রাখা হয়!

### Type #2 (ID: 7) — সরল দোলন গতির সমীকরণ থেকে কম্পাঙ্ক, বিস্তার, সর্বোচ্চ বেগ ও ত্বরণ নির্ণয়

- **File:** `src/data/ch2_periodic_motion.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 18-19 (Written)

#### Formula Boxes (`formulas`)
1. **[7-1] আদর্শ সমীকরণ তুলনা ও কম্পাঙ্ক ($f$)**
   - **Formula:** $\begin{gathered} y = A\sin(\omega t + \delta) \\[4pt] f = \dfrac{\omega}{2\pi}, \quad T = \dfrac{2\pi}{\omega} \end{gathered}$
   - **Sub-note:** $t$-এর সহগ হলো কৌণিক কম্পাঙ্ক $\omega$; রৈখিক কম্পাঙ্ক $f = \omega/2\pi$ [JnU A 18-19]!
2. **[7-2] সর্বাধিক সরণ ও সর্বোচ্চ গতিবেগ ($v_{\max}$)**
   - **Formula:** $\begin{gathered} y_{\max} = A \\[4pt] v_{\max} = \omega A \end{gathered}$
   - **Sub-note:** সাম্যাবস্থানে ($y = 0$) বেগ সর্বোচ্চ হয়: $v_{\max} = \omega A$
3. **[7-3] সর্বোচ্চ ত্বরণ ($a_{\max}$)**
   - **Formula:** $\begin{gathered} a_{\max} = \omega^2 A \\[4pt] a_{\max} = \omega\,v_{\max} \end{gathered}$
   - **Sub-note:** বিস্তার অবস্থানে ($y = \pm A$) ত্বরণের মান সর্বোচ্চ হয়

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $y = A\sin(\omega t + \delta)$ দেখলেই $t$-এর সহগ $\omega$-কে $2\pi$ দিয়ে ভাগ করে $f$, আর $\omega A = v_{\max}$, $\omega^2 A = a_{\max}$ (আদি দশা $\delta$ বাদ দাও)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- প্রশ্নে $y = A\sin(\omega t \pm \delta)$ বা $y = A\cos(\omega t \pm \delta)$ আকারের সমীকরণ দিয়ে **বিস্তার, কম্পাঙ্ক, পর্যায়কাল, সর্বোচ্চ বেগ বা সর্বোচ্চ ত্বরণ** চাইলে সরাসরি সহগ তুলনা করবে।
- $\sin$ বা $\cos$-এর বাইরের গুণিতকটি হলো সর্বাধিক সরণ/বিস্তার $A$, এবং ভেতরে $t$-এর সহগটি হলো $\omega$।
- একক উল্লেখ না থাকলে "একক" লিখবে; SI-তে $A\,(\text{m})$, $\omega\,(\text{rad s}^{-1})$, $f\,(\text{Hz})$, $v_{\max}\,(\text{m s}^{-1})$ ও $a_{\max}\,(\text{m s}^{-2})$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- $t$-এর সহগ $\omega = 10$-কেই ভুল করে রৈখিক কম্পাঙ্ক $f$ লিখে ফেলা সবচেয়ে কমন ভুল—কম্পাঙ্ক $f$ বের করতে অবশ্যই **$2\pi$ দিয়ে ভাগ** করতে হবে ($f = \frac{\omega}{2\pi}$)! আর আদি দশা $-\frac{\pi}{6}$ কখনো $A$, $v_{\max}$ বা $a_{\max}$-এর মানে প্রভাব ফেলে না।

#### লিখিত টিপ (`writtenTip`)
- JnU A 18-19 Written ($y = 20\sin(10t - \pi/6)$): খাতায় প্রথমেই আদর্শ সমীকরণ $y = A\sin(\omega t + \delta)$ লিখে $A = 20$ ও $\omega = 10\,\text{rad s}^{-1}$ আলাদা করে বক্স করবে; এরপর চারটি উপ-অংশ স্পষ্ট সূত্রসহ ($f = \frac{\omega}{2\pi} = \frac{5}{\pi} \approx 1.59\,\text{Hz}$, $y_{\max} = 20$, $v_{\max} = \omega A = 200$, $a_{\max} = \omega^2 A = 2000$) পরপর লিখলে পূর্ণ নম্বর নিশ্চিত!

### Type #3 (ID: 8) — সরল ও সেকেন্ড দোলকের কার্যকর দৈর্ঘ্য, পর্যায়কাল ও দোলনসংখ্যা ম্যাথ

- **File:** `src/data/ch2_periodic_motion.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 24-25 S2, 17-18 (২টি MCQ), AGRI GST 23-24, 22-23, 21-22, 20-21 (৪টি MCQ)

#### Formula Boxes (`formulas`)
1. **[8-1] সরল ও সেকেন্ড দোলক ($T = 2\,\text{s}, \; m$-নিরপেক্ষ)**
   - **Formula:** $\begin{gathered} T = 2\pi\sqrt{\dfrac{L}{g}} \\[4pt] T = 2\,\text{s} \implies L = \dfrac{g}{\pi^2} \\[4pt] L \approx 0.993\,\text{m} \end{gathered}$
   - **Sub-note:** ববের ভর $m$-এ $T$ বদলায় না [JnU A 17-18]; সেকেন্ড দোলকের $L \approx 0.993\,\text{m}$ [JnU A 24-25 S2]!
2. **[8-2] দোলনসংখ্যা + দৈর্ঘ্য সুপার-শর্টকাট**
   - **Formula:** $\dfrac{t_2}{t_1} = \dfrac{N_2}{N_1}\sqrt{\dfrac{L_2}{L_1}}$
   - **Sub-note:** $N$ বার দুলতে সময় $t = NT \propto N\sqrt{L}$ [AGRI GST 21-22]!
3. **[8-3] দৈর্ঘ্য-পর্যায়কাল অনুপাত ও শতকরা পরিবর্তন**
   - **Formula:** $\begin{gathered} \dfrac{L_1}{L_2} = \left(\dfrac{T_1}{T_2}\right)^2 \\[4pt] \%\Delta T \approx \dfrac{1}{2}\%\Delta L \;(\text{ক্ষুদ্র পরিবর্তনে}) \end{gathered}$
   - **Sub-note:** $T_1:T_2 = 2:3 \implies L_1:L_2 = 4:9$ [AGRI GST 23-24, 22-23]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> দোলনসংখ্যা + দৈর্ঘ্য শর্টকাট: $t \propto N\sqrt{L} \implies \frac{t_2}{t_1} = \frac{N_2}{N_1}\sqrt{\frac{L_2}{L_1}}$ এবং ক্ষুদ্র পরিবর্তনে $\%\Delta T \approx \frac{1}{2}\%\Delta L$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- সেকেন্ড দোলকের **কার্যকর দৈর্ঘ্য ($L$)** চাইলে $T = 2\,\text{s}$ বসিয়ে $L = \frac{g}{\pi^2} \approx 0.993\,\text{m}$ ব্যবহার করবে।
- $L_1$ দৈর্ঘ্যে $N_1$ বার দুলতে $t_1$ সময় লাগলে $L_2$ দৈর্ঘ্যে $N_2$ বার দুলতে সময় $t_2 = t_1 \frac{N_2}{N_1}\sqrt{\frac{L_2}{L_1}}$ বসাবে।
- দুটি দোলকের দোলনকালের অনুপাত $T_1:T_2$ দিয়ে দৈর্ঘ্যের অনুপাত চাইলে সরাসরি বর্গ করবে: $L_1:L_2 = T_1^2 : T_2^2$।
- দোলকের **ববের ভর** দ্বিগুণ/অর্ধেক করলে পর্যায়কাল অপরিবর্তিত থাকে (যদি না ভরকেন্দ্র সরে যায়)।
- ওজনহীন অবস্থায় ($g = 0$) পর্যায়কাল অসীম ($\infty$, দুলবে না) এবং গ্রীষ্মে দৈর্ঘ্য $L$ বাড়লে $T$ বেড়ে ঘড়ি ধীরে চলে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- সেকেন্ড দোলকের দোলনকাল ভুল করে $T = 1\,\text{s}$ ধরবে না—পূর্ণ দোলনকাল **$T = 2\,\text{s}$**! আর $T_1:T_2 = 2:3$ থেকে দৈর্ঘ্য অনুপাতে বর্গমূল না করে অবশ্যই **বর্গ ($4:9$)** করবে; দোলনসংখ্যা ও দৈর্ঘ্য একসাথে বদলালে $t \propto N\sqrt{L}$ বসাবে!

### Type #4 (ID: 9) — সরল ছন্দিত স্পন্দনের ব্যবকলনীয় সমীকরণ

- **File:** `src/data/ch2_periodic_motion.ts` | **Tier:** `medium` | **Focus:** `jnu` | **Tags:** JnU A 15-16 (MCQ)

#### Formula Boxes (`formulas`)
1. **[9-1] আদর্শ ব্যবকলনীয় সমীকরণ**
   - **Formula:** $\dfrac{d^2x}{dt^2} + \omega^2 x = 0$
   - **Sub-note:** হরে অবশ্যই $dt^2$ এবং দ্বিতীয় পদে $+\omega^2 x$ থাকবে [JnU A 15-16]!
2. **[9-2] ত্বরণ ও প্রত্যয়নী বলের সম্পর্ক**
   - **Formula:** $\begin{gathered} a = -\omega^2 x \\[4pt] F = -kx \implies \omega = \sqrt{\dfrac{k}{m}} \end{gathered}$
   - **Sub-note:** ত্বরণ সরণের সমানুপাতিক ও সর্বদা সাম্যাবস্থানমুখী ($-$ চিহ্ন)
3. **[9-3] সহগযুক্ত সমীকরণ থেকে $\omega$ ও দশা পার্থক্য**
   - **Formula:** $\begin{gathered} p\dfrac{d^2x}{dt^2} + qx = 0 \\[4pt] \omega = \sqrt{\dfrac{q}{p}} \\[4pt] x\text{–}v: \; \dfrac{\pi}{2}\,(90^\circ) \\[4pt] x\text{–}a: \; \pi\,(180^\circ) \end{gathered}$
   - **Sub-note:** $x = A\sin\omega t$, $v = \omega A\cos\omega t = \omega A\sin(\omega t + \pi/2)$, $a = -\omega^2 x$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> হরে অবশ্যই $dt^2$, মাঝখানে $+$ এবং শেষে $x$ ($\frac{d^2x}{dt^2}+\omega^2 x = 0$); সহগ থাকলে $\omega = \sqrt{q/p}$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- প্রশ্নে সরাসরি **"সরল ছন্দিত স্পন্দনের ব্যবকলনীয় সমীকরণ কোনটি?"** চাইলে সূত্র ১ ($\frac{d^2x}{dt^2} + \omega^2 x = 0$) চিহ্নিত করবে।
- $4\frac{d^2x}{dt^2} + 16x = 0$-জাতীয় সমীকরণ থেকে $\omega$, $f$ বা $T$ চাইলে সূত্র ৩ ($\omega = \sqrt{q/p}$) বসাবে।
- সরণ ($x$) ও বেগের ($v$) দশা পার্থক্য $\frac{\pi}{2}$ ($90^\circ$) এবং সরণ ($x$) ও ত্বরণের ($a$) দশা পার্থক্য $\pi$ ($180^\circ$)।
- এখানে $x$ সরণ, $t$ সময় এবং $\omega$ কৌণিক কম্পাঙ্ক ($\text{rad s}^{-1}$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- তাড়াহুড়োয় অপশনে হরে $dt^2$-এর বদলে **$dy^2$**, কিংবা ডানদিকে $x$-এর বদলে **$t$** অথবা $+$ এর বদলে **$-$** চিহ্ন চোখ এড়িয়ে যায় (JnU A 15-16-এর অপশনগুলো ঠিক এভাবেই সাজানো ছিল)! প্রতিটি অক্ষর মিলিয়ে দাগবে।

### Type #5 (ID: 10) — স্প্রিং-ভর সিস্টেম ও শ্রেণি/সমান্তরাল সমবায়

- **File:** `src/data/ch2_periodic_motion.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** কমন ভর্তি কনসেপ্ট · স্প্রিং পর্যায়কাল, সমবায় ও স্প্রিং কাটা

#### Formula Boxes (`formulas`)
1. **[10-1] স্প্রিং-এর পর্যায়কাল ($g$-নিরপেক্ষ!)**
   - **Formula:** $T = 2\pi\sqrt{\dfrac{m}{k}}$
   - **Sub-note:** চাঁদে বা মহাকাশে নিয়ে গেলেও স্প্রিং-এর $T$ বদলায় না (তবে $m$ বদলালে বদলায়)!
2. **[10-2] সমান্তরাল ও শ্রেণি সমবায় (রোধের উল্টো!)**
   - **Formula:** $\begin{gathered} \text{সমান্তরাল: } k_p = k_1 + k_2 \\[4pt] \text{শ্রেণি: } \dfrac{1}{k_s} = \dfrac{1}{k_1} + \dfrac{1}{k_2} \end{gathered}$
   - **Sub-note:** স্প্রিং সমবায়ের সূত্র ধারকের মতো—রোধের ঠিক বিপরীত!
3. **[10-3] স্প্রিং $n$ সমান ভাগে কাটলে বল ধ্রুবক**
   - **Formula:** $k_{\text{part}} = n\,k$
   - **Sub-note:** একটি স্প্রিং অর্ধেক ($n=2$) করলে প্রতিটি অংশের ধ্রুবক $2k$ হয়!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> স্প্রিং-এর $T = 2\pi\sqrt{m/k}$ ($g$-নিরপেক্ষ, চাঁদে বদলায় না!); সমান্তরালে যোগ ($k_1+k_2$), শ্রেণিতে উল্টো যোগ, আর $n$ টুকরো করলে $k_{\text{part}} = nk$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- স্প্রিং-এ $m$ ভর ঝুলিয়ে পর্যায়কাল চাইলে সূত্র ১ ($T = 2\pi\sqrt{m/k}$) বসাবে; সাম্যবস্থায় প্রসারণ $e$ দেওয়া থাকলে $T = 2\pi\sqrt{e/g}$ ও ব্যবহার করা যায়।
- একাধিক স্প্রিং পাশাপাশি (সমান্তরাল) বা পরপর (শ্রেণি) যুক্ত করলে সূত্র ২ দিয়ে তুল্য স্প্রিং ধ্রুবক বের করবে।
- স্প্রিং কেটে ছোট করলে বল ধ্রুবক বাড়ে ($k \propto 1/L$): $n$ সমান টুকরো করলে প্রতিটি টুকরোর ধ্রুবক $nk$।
- স্প্রিং ধ্রুবক $k = F/x$-এর একক $\text{N m}^{-1}$ এবং মাত্রা $[MT^{-2}]$ (পৃষ্ঠটানের সমান)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- রোধের সূত্রের সাথে স্প্রিং ধ্রুবকের সমবায় সূত্র গুলিয়ে ফেলবে না—**সমান্তরালে $k_p = k_1+k_2$** (যোগ) এবং **শ্রেণিতে $\frac{1}{k_s} = \frac{1}{k_1}+\frac{1}{k_2}$**! আর সরল দোলকের $T$ ভর-নিরপেক্ষ হলেও স্প্রিং-এর $T$ **$g$-নিরপেক্ষ** কিন্তু ভরের ওপর নির্ভরশীল ($T \propto \sqrt{m}$)।

### Type #6 (ID: 31) — সরল ছন্দিত গতির লেখচিত্র (Graphs) ও দোলক ঘড়ি (পৃথিবীর কেন্দ্র/পাহাড়)

- **File:** `src/data/ch2_periodic_motion.ts` | **Tier:** `high` | **Focus:** `agri` | **Tags:** AGRI GST 25-26, 19-20 (২টি MCQ) · কমন কনসেপ্ট

#### Formula Boxes (`formulas`)
1. **[31-1] ৫টি আদর্শ SHM লেখচিত্র (১-সেকেন্ড টেবিল)**
   - **Formula:** $\begin{gathered} v\text{–}x \Rightarrow \text{উপবৃত্ত (Ellipse)} \\[2pt] a\text{–}x \Rightarrow \text{ঋণাত্মক সরলরেখা} \\[2pt] E_k/E_p\text{–}x \Rightarrow \text{পরাবৃত্ত} \\[2pt] T^2\text{–}L \Rightarrow \text{সরলরেখা} \\[2pt] T\text{–}L \Rightarrow \text{পরাবৃত্ত (Parabola)} \end{gathered}$
   - **Sub-note:** মোট শক্তি $E\text{–}x$ হলো $x$-অক্ষের সমান্তরাল সরলরেখা; $T^2\text{–}L$ ঢাল $= \frac{4\pi^2}{g}$ [AGRI GST 25-26, 21-22]!
2. **[31-2] পৃথিবীর কেন্দ্রে ও কৃত্রিম উপগ্রহে ($g = 0$)**
   - **Formula:** $\begin{gathered} g = 0 \implies T = 2\pi\sqrt{\dfrac{L}{0}} = \infty \\[4pt] \text{কম্পাঙ্ক } f = \dfrac{1}{T} = 0 \end{gathered}$
   - **Sub-note:** পৃথিবীর কেন্দ্রে সরল দোলকের দোলনকাল অসীম ($\infty$) [AGRI GST 19-20]!
3. **[31-3] দোলক ঘড়ি দ্রুত/ধীরে, খনি/লিফট ও দৈর্ঘ্য পরিবর্তন**
   - **Formula:** $\begin{gathered} \text{গ্রীষ্মে: } L\uparrow \Rightarrow T\uparrow \Rightarrow \text{ঘড়ি ধীরে} \\[4pt] \text{লিফট}\uparrow: \; g_{\text{eff}} = g + a \\[4pt] \text{খনিতে: } g' = g\!\left(1 - \dfrac{h}{R}\right) \\[4pt] \Delta t_{\text{day}} = 43200\left(\dfrac{\Delta L}{L}\right) \end{gathered}$
   - **Sub-note:** শীতকালে $L\downarrow \Rightarrow T\downarrow \Rightarrow$ ঘড়ি দ্রুত চলে (সময় লাভ করে)!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $v\text{–}x \Rightarrow$ **উপবৃত্ত**, $a\text{–}x \Rightarrow$ **ঋণাত্মক সরলরেখা**, $E_k/E_p\text{–}x \Rightarrow$ **পরাবৃত্ত**, $T^2\text{–}L \Rightarrow$ **সরলরেখা**, কিন্তু $T\text{–}L \Rightarrow$ **পরাবৃত্ত**; আর পৃথিবীর কেন্দ্রে ($g=0$) $T = \infty$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- সরল ছন্দিত স্পন্দনের **বেগ বনাম সরণ ($v\text{–}x$)** লেখচিত্র চাইলে $\frac{x^2}{A^2} + \frac{v^2}{(\omega A)^2} = 1$ থেকে সরাসরি **উপবৃত্ত (Ellipse)** দাগবে; $T^2\text{–}L$ লেখচিত্রের ঢাল $\frac{4\pi^2}{g}$, $T\text{–}L$ পরাবৃত্ত এবং মোট শক্তি $E\text{–}x$ হলো $x$-অক্ষের সমান্তরাল সরলরেখা।
- পৃথিবীর কেন্দ্রে, খনির গভীরে ($g=0$) বা কৃত্রিম উপগ্রহে/মুক্তভাবে পড়ন্ত লিফটে ($g_{\text{eff}}=0$) দোলকের পর্যায়কাল চাইলে **$T = \infty$ (অসীম)** এবং কম্পাঙ্ক **$f = 0$** দাগবে।
- পাহাড়ের চূড়ায় বা খনির গভীরে $g$ কমলে এবং গ্রীষ্মে $L$ বাড়লে ঘড়ি **ধীরে চলে** (সময় হারায়); ১ দিন = $86400\,\text{s}$ বলে দৈর্ঘ্য পরিবর্তনে $\Delta t_{\text{day}} = 43200\frac{\Delta L}{L}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- পৃথিবীর কেন্দ্রে $g = 0$ দেখে অনেকেই তাড়াহুড়োয় $T = 0$ দাগিয়ে ফেলে—হরে $0$ থাকলে মান **$0$ নয়, অসীম ($\infty$)** হয়! আর $v\text{–}x$ গ্রাফকে বৃত্ত নয়, **উপবৃত্ত** এবং $T^2\text{–}L$ গ্রাফকে **মূলবিন্দুগামী সরলরেখা** দাগবে!

---

## Chapter 3: আদর্শ গ্যাস (Ideal Gas & Kinetic Theory) — `src/data/ch3_ideal_gas.ts`

- **Paper:** ১ম পত্র, অধ্যায় ১০
- **Exam Highlight:** জবি ৬টি + কৃষি ৭টি = ১৩টি প্রশ্ন
- **Types Count:** 6

### Type #1 (ID: 11) — গ্যাসের সূত্রাবলি (বয়েল, চার্লস ও চাপের সূত্র — সেলসিয়াস ফাঁদ)

- **File:** `src/data/ch3_ideal_gas.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26, 16-17 (২টি MCQ), AGRI GST 21-22 (MCQ)

#### Formula Boxes (`formulas`)
1. **[11-1] বয়েলের সূত্র (স্থির তাপমাত্রা $T$)**
   - **Formula:** $\begin{gathered} PV = K \;(\text{ধ্রুবক}) \\[4pt] P_1 V_1 = P_2 V_2 \end{gathered}$
   - **Sub-note:** সমোষ্ণ প্রক্রিয়ায় $P \propto 1/V$ [JnU A 16-17]!
2. **[11-2] চার্লসের সূত্র (স্থির $P$) ও চাপের সূত্র (স্থির $V$)**
   - **Formula:** $\begin{gathered} \dfrac{V_1}{T_1} = \dfrac{V_2}{T_2} \;(\text{চার্লস}) \\[4pt] \dfrac{P_1}{T_1} = \dfrac{P_2}{T_2} \;(\text{গে-লুসাক}) \end{gathered}$
   - **Sub-note:** উভয় সূত্রেই $T$ অবশ্যই কেলভিনে নেবে [JnU A 25-26 · AGRI GST 21-22]!
3. **[11-3] কেলভিন রূপান্তর (সবচেয়ে জরুরি ফাঁদ!)**
   - **Formula:** $\begin{gathered} T\,(\text{K}) = \theta^\circ\text{C} + 273 \\[4pt] 27^\circ\text{C} = 300\,\text{K} \\[2pt] 127^\circ\text{C} = 400\,\text{K} \end{gathered}$
   - **Sub-note:** $30^\circ\text{C} \to 60^\circ\text{C}$ হলে $\frac{V_2}{V_1} = \frac{333}{303} \approx 1.1$ গুণ!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> সবসময় $+273$ যোগ করে কেলভিনে নাও! সেলসিয়াস দ্বিগুণ ($30^\circ\text{C} \to 60^\circ\text{C}$) করলে আয়তন দ্বিগুণ নয়, $\frac{333}{303} \approx 1.1$ গুণ হয়!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- স্থির তাপমাত্রায় চাপ-আয়তন সম্পর্কে **বয়েলের সূত্র** ($PV = K$), স্থির চাপে আয়তন-তাপমাত্রায় **চার্লসের সূত্র** ($\frac{V_1}{T_1} = \frac{V_2}{T_2}$) এবং স্থির আয়তনে **চাপের সূত্র** ($\frac{P_1}{T_1} = \frac{P_2}{T_2}$) বসাবে।
- আদর্শ গ্যাসের সমন্বিত সূত্র: $\frac{P_1V_1}{T_1} = \frac{P_2V_2}{T_2}$ এবং $PV = nRT$ ($R = 8.314\,\text{J mol}^{-1}\text{K}^{-1}$)।
- বয়েলের $P\text{–}V$ লেখচিত্র আয়তাকার অধিবৃত্ত এবং চার্লসের সূত্রানুসারে পরম শূন্য তাপমাত্রা $0\,\text{K} = -273.15^\circ\text{C}$।
- চাপের একক $\text{Pa}$ বা $\text{atm}$ দুই পাশে একই রাখলে রূপান্তর লাগে না, তবে $T$ সর্বদা **কেলভিনে ($\text{K}$)** নিতে হবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- সেলসিয়াস স্কেলে তাপমাত্রা দ্বিগুণ ($30^\circ\text{C} \to 60^\circ\text{C}$) দেখে আয়তন দ্বিগুণ ($20\,\text{L}$) দাগানো ভয়ংকর কৃষি ফাঁদ! মনে রাখবে কেলভিনে $+273$ যোগ করতে হয়: $\frac{333}{303} \approx 1.1$ গুণ; আর $27^\circ\text{C}=300\,\text{K}, \; 127^\circ\text{C}=400\,\text{K}, \; 327^\circ\text{C}=600\,\text{K}$।

### Type #2 (ID: 12) — মূল গড় বর্গ বেগ ($c_{\text{rms}}$), তাপমাত্রা অনুপাত ও কক্ষতাপমাত্রা বেঞ্চমার্ক

- **File:** `src/data/ch3_ideal_gas.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26 (MCQ), AGRI GST 23-24, 21-22, 20-21 (৩টি MCQ)

#### Formula Boxes (`formulas`)
1. **[12-1] মূল গড় বর্গ বেগের দুটি মৌলিক সূত্র**
   - **Formula:** $\begin{gathered} c_{\text{rms}} = \sqrt{\dfrac{3RT}{M}} = \sqrt{\dfrac{3P}{\rho}} \\[4pt] = \sqrt{\dfrac{3k_B T}{m}} \end{gathered}$
   - **Sub-note:** লবে $3RT$ ও হরে $M$ (বর্গমূলসহ) [JnU A 25-26 · AGRI GST 23-24]!
2. **[12-2] তাপমাত্রা ও গুণিতক/অর্ধেক বেগ শর্টকাট**
   - **Formula:** $\begin{gathered} \dfrac{c_2}{c_1} = \sqrt{\dfrac{T_2}{T_1}} \implies T_2 = n^2 T_1 \\[4pt] \text{অর্ধেক বেগ: } T_2 = \dfrac{T_1}{4} \end{gathered}$
   - **Sub-note:** STP-র অর্ধেক বেগ $\Rightarrow \frac{273}{4} = 68.25\,\text{K} = -204.75^\circ\text{C}$ [AGRI GST 21-22]!
3. **[12-3] ক্যালকুলেটর ছাড়া $27^\circ\text{C}$ ($300\,\text{K}$) বেঞ্চমার্ক**
   - **Formula:** $\begin{gathered} c_{\text{rms}}(300\,\text{K}) \approx \dfrac{86.5}{\sqrt{M_{\text{kg}}}} \\[4pt] \text{O}_2 \approx 483.5, \; \text{N}_2 \approx 517 \\[2pt] \text{H}_2 \approx 1930\,\text{m/s} \end{gathered}$
   - **Sub-note:** $\text{O}_2$ ($M = 0.032\,\text{kg}$) এ $c_{\text{rms}} \approx 483.5\,\text{m s}^{-1}$ [AGRI GST 20-21]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> কক্ষতাপমাত্রায় ($27^\circ\text{C}$) বেঞ্চমার্ক মুখস্থ রাখো: $\text{O}_2 \approx 483.5\,\text{m/s}$, $\text{N}_2 \approx 517\,\text{m/s}$, $\text{H}_2 \approx 1930\,\text{m/s}$ এবং $T_2 = n^2 T_1$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- প্রশ্নে সরাসরি মূল গড় বর্গ বেগের ($c_{\text{rms}}$) সমীকরণ চাইলে $\sqrt{\frac{3RT}{M}}$ চিহ্নিত করবে ($\frac{3}{2}RT$ নয়—ওটা গতিশক্তি!)।
- কত তাপমাত্রায় $c_{\text{rms}}$ অর্ধেক ($n=1/2$) বা দ্বিগুণ ($n=2$) হবে চাইলে $T_2 = n^2 T_1$ (কেলভিনে বের করে সেলসিয়াসে চাইলে $-273$) বসাবে।
- $27^\circ\text{C}$ ($300\,\text{K}$)-এ $\sqrt{3RT} = \sqrt{3\times 8.314\times 300} \approx 86.5$ মনে রাখলে যেকোনো গ্যাসের বেগ ক্যালকুলেটর ছাড়াই বের হয়।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- মোলার ভর $M$-কে **গ্রামে ($32$)** বসালে উত্তর $\sqrt{1000} \approx 31.6$ গুণ ভুল হবে—অবশ্যই **$\text{kg mol}^{-1}$ ($32\times 10^{-3}$)** বসাবে! আর অপশনে $\frac{3}{2}RT$ (গতিশক্তি) দেখে $c_{\text{rms}}$ ভেবে দাগানো যাবে না।

### Type #3 (ID: 13) — আদর্শ গ্যাস কর্তৃক প্রযুক্ত চাপের সমীকরণ

- **File:** `src/data/ch3_ideal_gas.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 24-25 S1 (MCQ)

#### Formula Boxes (`formulas`)
1. **[13-1] ঘনত্ব ($\rho$) ও $c$-এর মাধ্যমে গ্যাসের চাপ**
   - **Formula:** $P = \dfrac{1}{3}\rho c^2$
   - **Sub-note:** সহগ $\frac{1}{3}$ এবং বেগের ঘাত $c^2$ [JnU A 24-25 S1]!
2. **[13-2] অণুর ভর ($m$) ও সংখ্যা ($N$)-এর মাধ্যমে চাপ**
   - **Formula:** $P = \dfrac{1}{3}\dfrac{mN}{V}c^2$
   - **Sub-note:** এখানে ঘনত্ব $\rho = \dfrac{mN}{V} = \dfrac{M}{V}$
3. **[13-3] চাপ ও একক আয়তনের গতিশক্তি ($E_v$)**
   - **Formula:** $P = \dfrac{2}{3}E_v = \dfrac{2}{3}\left(\dfrac{1}{2}\rho c^2\right)$
   - **Sub-note:** আদর্শ গ্যাসের চাপ = একক আয়তনের গতিশক্তির $\frac{2}{3}$ অংশ!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> ৩টি অক্ষের কারণে চাপে সহগ **$\frac{1}{3}$** ($P = \frac{1}{3}\rho c^2$, $\frac{1}{2}$ নয়!) এবং একক আয়তনের গতিশক্তি $E_v$-এর সাথে $P = \frac{2}{3}E_v$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- আদর্শ গ্যাস কর্তৃক পাত্রের দেয়ালে প্রযুক্ত **চাপের সমীকরণ** চাইলে সূত্র ১ ($P = \frac{1}{3}\rho c^2$) বা সূত্র ২ বসাবে।
- একক আয়তনের গতিশক্তি $E_v$ দিয়ে চাপ চাইলে সূত্র ৩ ($P = \frac{2}{3}E_v$) বসাবে।
- $\rho$-এর একক $\text{kg m}^{-3}$, $c$-এর একক $\text{m s}^{-1}$ এবং চাপ $P$-এর একক $\text{Pa}$ ($\text{N m}^{-2}$)।
- স্বাধীনতার মাত্রা $f$: এক-পারমাণবিক গ্যাসে $f = 3$ ($E = \frac{3}{2}k_B T$) ও দ্বি-পারমাণবিক গ্যাসে $f = 5$ ($E = \frac{5}{2}k_B T$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- গতিশক্তির সহগ $\frac{1}{2}$ ভেবে ভুল করে **$\frac{1}{2}\rho c^2$** কিংবা ঘাত ভুল করে **$\frac{1}{3}\rho c^3$** দাগানো সবচেয়ে কমন ফাঁদ! মনে রাখবে: চাপে সহগ **$\frac{1}{3}$** (৩টি অক্ষ) এবং বেগের ঘাত **$c^2$**।

### Type #4 (ID: 14) — গড় মুক্ত পথ ($\lambda$) ও ঘনত্ব/চাপের সম্পর্ক

- **File:** `src/data/ch3_ideal_gas.ts` | **Tier:** `medium` | **Focus:** `jnu` | **Tags:** JnU A 16-17 (MCQ)

#### Formula Boxes (`formulas`)
1. **[14-1] ম্যাক্সওয়েলের গড় মুক্ত পথের সূত্র**
   - **Formula:** $\begin{gathered} \lambda = \dfrac{1}{\sqrt{2}\pi d^2 n} \\[4pt] = \dfrac{m}{\sqrt{2}\pi d^2 \rho} \end{gathered}$
   - **Sub-note:** $n$ = একক আয়তনে অণুর সংখ্যা, $d$ = অণুর ব্যাস, $\rho$ = ঘনত্ব
2. **[14-2] ঘনত্ব ($\rho$) ও ব্যাসের ($d$) সাথে সম্পর্ক**
   - **Formula:** $\begin{gathered} \lambda \propto \dfrac{1}{\rho} \;(\text{ব্যস্তানুপাতিক}) \\[4pt] \lambda \propto \dfrac{1}{d^2} \;(\text{বর্গের ব্যস্তানুপাতিক}) \end{gathered}$
   - **Sub-note:** ঘনত্বের **ব্যস্তানুপাতিক**—বর্গের নয় [JnU A 16-17]!
3. **[14-3] চাপ ($P$) ও তাপমাত্রার ($T$) সাথে সম্পর্ক**
   - **Formula:** $\begin{gathered} \lambda = \dfrac{k_B T}{\sqrt{2}\pi d^2 P} \\[4pt] \implies \lambda \propto \dfrac{T}{P} \end{gathered}$
   - **Sub-note:** চাপ বাড়লে $\lambda$ কমে; তাপমাত্রা বাড়লে $\lambda$ বাড়ে

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> ঘনত্বে শুধু ব্যস্তানুপাতিক ($\lambda \propto 1/\rho$), ব্যাসে বর্গের ব্যস্তানুপাতিক ($\lambda \propto 1/d^2$), এবং ম্যাক্সওয়েলে হরে $\sqrt{2}$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- গড় মুক্ত পথ $\lambda$-এর সাথে গ্যাসের **ঘনত্ব ($\rho$)**, **অণুর ব্যাস ($d$)**, **চাপ ($P$)** বা **তাপমাত্রার ($T$)** সম্পর্ক চাইলে সূত্র ২ ও ৩ বসাবে।
- কোনো সূত্রের ধ্রুবক চাইলে: ম্যাক্সওয়েলের সূত্রে হরে $\sqrt{2}$ থাকে (ক্লসিয়াসের সূত্রে $\sqrt{2}$ থাকে না, বোল্টজম্যানের সূত্রে $\frac{3}{4}$ থাকে)।
- $\lambda$ ও $d$-এর একক মিটার ($\text{m}$), ঘনত্ব $\rho$ হলো $\text{kg m}^{-3}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- ব্যাসের ($d^2$) সাথে **"বর্গের ব্যস্তানুপাতিক"** সম্পর্ক মনে রেখে অনেকেই ঘনত্বের ($\rho$) ক্ষেত্রেও ভুল করে **"বর্গের ব্যস্তানুপাতিক"** দাগিয়ে ফেলে! মনে রাখবে: ঘনত্বে $\rho^1$ (শুধু ব্যস্তানুপাতিক), আর ব্যাসে $d^2$ (বর্গের ব্যস্তানুপাতিক)।

### Type #5 (ID: 15) — আর্দ্রতামিতি, আপেক্ষিক আর্দ্রতা ($R$) ও পরিমাপক যন্ত্র

- **File:** `src/data/ch3_ideal_gas.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** JnU A 24-25 S2 (MCQ), AGRI GST 23-24 (MCQ)

#### Formula Boxes (`formulas`)
1. **[15-1] আর্দ্রতা বনাম ঘনত্ব পরিমাপক যন্ত্র**
   - **Formula:** $\begin{gathered} \text{হাইগ্রোমিটার} \Rightarrow \text{বায়ুর আর্দ্রতা} \\[4pt] \text{হাইড্রোমিটার} \Rightarrow \text{তরলের ঘনত্ব} \end{gathered}$
   - **Sub-note:** গ = গ্যাস/আর্দ্রতা (হাইগ্রোমিটার) [JnU A 24-25 S2]!
2. **[15-2] আপেক্ষিক আর্দ্রতা ($R$)**
   - **Formula:** $R = \dfrac{f}{F} \times 100\%$
   - **Sub-note:** $f$ = শিশিরাঙ্কে সম্পৃক্ত বাষ্পচাপ, $F$ = বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ [AGRI GST 23-24]!
3. **[15-3] শিশিরাঙ্ক ও গ্লেইসারের সূত্র**
   - **Formula:** $\theta = \theta_1 - G(\theta_1 - \theta_2)$
   - **Sub-note:** শুষ্ক ও সিক্ত বাল্বের পার্থক্য ($\theta_1-\theta_2$) কম হলে আর্দ্রতা বেশি (ঝড়ের পূর্বাভাস)

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> হাই**গ্রো**মিটার = বায়ুর আর্দ্রতা, হাই**ড্রো**মিটার = তরলের ঘনত্ব; আর $R = \frac{f}{F}\times 100\%$ (ছোট বাষ্পচাপ উপরে, বড়টা নিচে)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- বায়ুতে জলীয় বাষ্পের পরিমাণ বা **আর্দ্রতা মাপার যন্ত্র** চাইলে সরাসরি **হাইগ্রোমিটার (Hygrometer)** দাগবে।
- শিশিরাঙ্কে বাষ্পচাপ $f$ এবং বায়ুর তাপমাত্রায় সম্পৃক্ত বাষ্পচাপ $F$ দিয়ে আপেক্ষিক আর্দ্রতা চাইলে $R = \frac{f}{F}\times 100\%$ বসাবে।
- আপেক্ষিক আর্দ্রতা $R$ শতকরা ($%$) এককে প্রকাশিত হয় (কোনো মাত্রা নেই); $R = 100\%$ হলে বায়ু সম্পৃক্ত ($\theta_1 = \theta_2$) এবং ব্যারোমিটার হঠাৎ নামলে ঝড়ের পূর্বাভাস দেয়।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- **হাইগ্রোমিটার** (Hygrometer — বায়ুর আর্দ্রতা) এবং **হাইড্রোমিটার** (Hydrometer — তরলের আপেক্ষিক গুরুত্ব) নামের সামান্য **গ্রো** বনাম **ড্রো** পার্থক্যে প্রচুর ভুল হয়! আর $R = \frac{f}{F}\times 100\%$-এ কখনোই বড় মান $F$-কে লবে বসাবে না (তাহলে $R > 100\%$ হয়ে যাবে)!

### Type #6 (ID: 32) — গ্যাসের গতিশক্তি, স্বাধীনতার মাত্রা ($f$) ও গ্যাস ধ্রুবক ($R$)-এর একক-মান

- **File:** `src/data/ch3_ideal_gas.ts` | **Tier:** `high` | **Focus:** `agri` | **Tags:** AGRI GST 23-24, 21-22 (২টি MCQ) · উচ্চ গুরুত্ব

#### Formula Boxes (`formulas`)
1. **[32-1] গ্যাসের গতিশক্তি ও স্বাধীনতার মাত্রা ($f$)**
   - **Formula:** $\begin{gathered} E_k = \dfrac{f}{2}nRT \\[4pt] \text{১ অণু: } \dfrac{f}{2}k_B T \\[4pt] f = 3\,(\text{এক}), \; 5\,(\text{দ্বি}) \\[2pt] f = 6\,(\text{বহুপরমাণুক}) \end{gathered}$
   - **Sub-note:** একই তাপমাত্রায় সব গ্যাসের রৈখিক গড় গতিশক্তি সমান ($\frac{3}{2}k_B T$), কিন্তু মোট গতিশক্তি $f$-এর ওপর নির্ভর করে [AGRI GST 23-24]!
2. **[32-2] সর্বজনীন গ্যাস ধ্রুবক $R$-এর ৩টি একক-মান**
   - **Formula:** $\begin{gathered} R = 8.314\,\text{J mol}^{-1}\text{K}^{-1} \\[4pt] R = 0.0821\,\text{L atm mol}^{-1}\text{K}^{-1} \\[4pt] R = 1.987 \approx 2\,\text{cal mol}^{-1}\text{K}^{-1} \end{gathered}$
   - **Sub-note:** একক দেখে সঠিক সংখ্যা বাছাই করো [AGRI GST 21-22]!
3. **[32-3] বোল্টজম্যান ধ্রুবক ($k_B$) ও অ্যাভোগ্যাড্রো সংখ্যা ($N_A$)**
   - **Formula:** $\begin{gathered} k_B = \dfrac{R}{N_A} = 1.38 \times 10^{-23}\,\text{J K}^{-1} \\[4pt] [R] = [ML^2T^{-2}\theta^{-1}\text{mol}^{-1}] \end{gathered}$
   - **Sub-note:** $R$ ও $k_B$-এর ভৌত তাৎপর্য: তাপমাত্রা $1\,\text{K}$ বাড়াতে কৃতকাজ

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> স্বাধীনতার মাত্রা $f$: একপরমাণুক $3$, দ্বিপরমাণুক $5$, বহুপরমাণুক $6$ ($E_k = \frac{f}{2}nRT$); আর $R$: SI-তে $8.314$, L-atm-এ $0.0821$, cal-এ $\approx 2$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো গ্যাসের ($\text{He/Ne/Ar}$ একপরমাণুক $f=3$, $\text{O}_2/\text{N}_2/\text{H}_2$ দ্বিপরমাণুক $f=5$, $\text{CO}_2/\text{CH}_4$ বহুপরমাণুক $f=6$) মোট গতিশক্তি চাইলে $E_k = \frac{f}{2}nRT$ এবং কেবল রৈখিক (translational) গতিশক্তি চাইলে $\frac{3}{2}nRT$ বসাবে।
- সর্বজনীন গ্যাস ধ্রুবক $R$-এর মান চাইলে অবশ্যই এককের দিকে তাকাবে: SI ($\text{J mol}^{-1}\text{K}^{-1}$) = $8.314$, লিটার-অ্যাটমস্ফিয়ার = $0.0821$, ক্যালরি = $1.987 \approx 2$, CGS ($\text{erg}$) = $8.314\times 10^7$।
- মোলার আপেক্ষিক তাপের অনুপাত $\gamma = 1 + \frac{2}{f}$: এক-পারমাণবিক $1.67$, দ্বি-পারমাণবিক $1.40$ ($\frac{7}{5}$), বহু-পারমাণবিক $1.33$।
- একই তাপমাত্রায় দুটি ভিন্ন গ্যাসের (যেমন $\text{H}_2$ ও $\text{O}_2$) প্রতি অণুর রৈখিক গড় গতিশক্তির অনুপাত সর্বদা **$1:1$** (মোলার ভর $M$-নিরপেক্ষ!)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- অপশনে $0.0821\,\text{J mol}^{-1}\text{K}^{-1}$ বা $8.314\,\text{L atm mol}^{-1}\text{K}^{-1}$ দিয়ে একক উল্টে ফাঁদ পাতা হয়! মনে রাখবে: **Joule-এ ৮.৩১৪**, **L-atm-এ ০.০৮২১**, আর **cal-এ প্রায় ২**!

---

## Chapter 4: পদার্থের গাঠনিক ধর্ম (Structural Properties of Matter) — `src/data/ch4_matter_properties.ts`

- **Paper:** ১ম পত্র, অধ্যায় ৭
- **Exam Highlight:** জবি ৫টি + কৃষি ৫টি = ১০টি প্রশ্ন
- **Types Count:** 6

### Type #1 (ID: 16) — স্থিতিস্থাপক গুণাঙ্ক ($Y, K, \eta$), একক (GPa), আইসোট্রপিক বস্তু ও পয়সনের অনুপাত

- **File:** `src/data/ch4_matter_properties.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26, 17-18 (২টি MCQ), AGRI GST 25-26 (২টি MCQ)

#### Formula Boxes (`formulas`)
1. **[16-1] ইয়ং ($Y$), আয়তন ($K$), দৃঢ়তা ($\eta$), পীড়ন ও চাপ**
   - **Formula:** $\begin{gathered} [Y] = [K] = [\eta] = [ML^{-1}T^{-2}] \\[4pt] \text{একক: } \text{N m}^{-2} = \text{Pa} \\[2pt] 1\,\text{GPa} = 10^9\,\text{Pa} \end{gathered}$
   - **Sub-note:** মাত্রা $[ML^{-1}T^{-2}]$ [JnU A 25-26]; বড় একক $\text{GPa}$ [AGRI GST 25-26]!
2. **[16-2] পয়সনের অনুপাত ($\sigma$) — মাত্রাহীন ও এককহীন!**
   - **Formula:** $\begin{gathered} \sigma = \dfrac{\text{পার্শ্ব বিকৃতি}}{\text{দৈর্ঘ্য বিকৃতি}} \\[4pt] \text{মাত্রা: নেই } ([M^0L^0T^0]) \\[2pt] -1 < \sigma < 0.5 \end{gathered}$
   - **Sub-note:** পয়সনের অনুপাতের একক/মাত্রা "কোনটিই নয়" [JnU A 17-18]!
3. **[16-3] আইসোট্রপিক (Isotropic) বনাম অ্যানআইসোট্রপিক বস্তু**
   - **Formula:** $\begin{gathered} \text{আইসোট্রপিক: সবদিকে} \\[2pt] \text{স্থিতিস্থাপক বৈশিষ্ট্য সমান} \\[4pt] \text{উদাহরণ: কাচ, ধাতব সংকর} \end{gathered}$
   - **Sub-note:** যে বস্তুর সবদিকে স্থিতিস্থাপক বৈশিষ্ট্য সমান তাকে আইসোট্রপিক বলে [AGRI GST 25-26]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $Y, K, \eta$, পীড়ন ও চাপের মাত্রা $[ML^{-1}T^{-2}]$, একক $\text{Pa/GPa/N m}^{-2}$; সবদিকে সমান স্থিতিস্থাপকতা = **আইসোট্রপিক**; $\sigma$ এককহীন ($-1 < \sigma < 0.5$)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- ইয়ং-এর গুণাঙ্ক ($Y$), আয়তন গুণাঙ্ক ($K$), দৃঢ়তার গুণাঙ্ক ($\eta$), পীড়ন বা চাপের **মাত্রা** চাইলে সরাসরি $[ML^{-1}T^{-2}]$ এবং **একক** $\text{N m}^{-2}$, $\text{Pa}$ বা $\text{GPa}$ ($10^9\,\text{Pa}$) দাগবে।
- যে বস্তুর সবদিকে স্থিতিস্থাপক ধর্ম ও ভৌত বৈশিষ্ট্য সমান তাকে **আইসোট্রপিক (সমদৈশিক)** এবং ভিন্ন দিকে ভিন্ন হলে **অ্যানআইসোট্রপিক** বস্তু বলে।
- **পয়সনের অনুপাত ($\sigma$)** বা যেকোনো **বিকৃতির** একক/মাত্রা চাইলে এটি **এককহীন ও মাত্রাহীন** (অপশনে **"কোনটিই নয়"** থাকলে সেটিই সঠিক উত্তর!)।
- $Y$ কেবল উপাদান ও তাপমাত্রার ধর্ম (দৈর্ঘ্য/ব্যাসার্ধে বদলায় না) এবং একই বিকৃতিতে বেশি বল লাগে বলে ইস্পাতের $Y$ রাবারের চেয়ে বেশি।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- পয়সনের অনুপাতকে ইয়ং-এর গুণাঙ্ক ভেবে $[ML^{-1}T^{-2}]$ বা $\text{N m}^{-2}$ দাগানো এবং ইয়ং-এর গুণাঙ্কের মাত্রায় $[ML^{-1}T^{-1}]$ (যা আসলে **সান্দ্রতা গুণাঙ্কের** মাত্রা!) দাগিয়ে ফেলা—এই দুই ফাঁদ থেকে সাবধান!

### Type #2 (ID: 17) — সান্দ্রতা (Viscosity) ও প্রবাহী তুলনা

- **File:** `src/data/ch4_matter_properties.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 25-26 (MCQ)

#### Formula Boxes (`formulas`)
1. **[17-1] প্রবাহীর সান্দ্রতার ক্রম (জবি স্ট্যান্ডার্ড)**
   - **Formula:** $\begin{gathered} \text{আলকাতরা} > \text{মধু} > \text{গ্লিসারিন} \\[4pt] > \text{পানি} > \text{কেরোসিন} > \text{বাতাস} \end{gathered}$
   - **Sub-note:** পানি, কেরোসিন, গ্লিসারিন, বাতাসের মধ্যে গ্লিসারিনের সান্দ্রতা সর্বাধিক [JnU A 25-26]!
2. **[17-2] তাপমাত্রার বিপরীত প্রভাব (তরল বনাম গ্যাস)**
   - **Formula:** $\begin{gathered} \text{তরলে: } T\uparrow \implies \eta\downarrow \\[4pt] \text{গ্যাসে: } T\uparrow \implies \eta\uparrow \;(\eta \propto \sqrt{T}) \end{gathered}$
   - **Sub-note:** তাপ বাড়ালে তরল পাতলা (সান্দ্রতা কমে) হয়, কিন্তু গ্যাসের সান্দ্রতা বাড়ে!
3. **[17-3] নিউটনের সান্দ্রতা সূত্র ও একক-মাত্রা**
   - **Formula:** $\begin{gathered} F = \eta A\dfrac{dv}{dy} \\[4pt] [\eta] = [ML^{-1}T^{-1}] \\[2pt] \text{একক: } \text{Pa}\cdot\text{s} \end{gathered}$
   - **Sub-note:** $1\,\text{Pa}\cdot\text{s} = 1\,\text{N s m}^{-2} = 10\,\text{Poise}$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> ক্রম: আলকাতরা > মধু > গ্লিসারিন > পানি > কেরোসিন > বাতাস; তাপ বাড়লে তরলের $\eta\downarrow$, গ্যাসের $\eta\uparrow$; $[\eta] = [ML^{-1}T^{-1}]$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- বিভিন্ন প্রবাহীর (পানি, কেরোসিন, গ্লিসারিন, মধু, পারদ, বাতাস) মধ্যে **কার সান্দ্রতা বেশি বা কম** চাইলে সূত্র ১-এর ক্রম ব্যবহার করবে।
- তাপমাত্রা বাড়ালে **তরলের সান্দ্রতা কমে** (আন্তঃআণবিক আকর্ষণ দুর্বল হয়), কিন্তু **গ্যাসের সান্দ্রতা বাড়ে** (অণুর ভরবেগ বিনিময় বাড়ে)।
- সান্দ্রতা গুণাঙ্ক $\eta$-এর SI একক $\text{N s m}^{-2}$ বা $\text{Pa}\cdot\text{s}$, CGS একক Poise ($1\,\text{Pa}\cdot\text{s} = 10\,\text{Poise}$), মাত্রা $[ML^{-1}T^{-1}]$। আদর্শ প্রবাহীর সান্দ্রতা $\eta = 0$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- **"ঘনত্ব বেশি মানেই সান্দ্রতা বেশি"**—এটা মারাত্মক ভুল ধারণা! যেমন **পারদের ঘনত্ব** ($13600\,\text{kg m}^{-3}$) গ্লিসারিনের ($1260\,\text{kg m}^{-3}$) চেয়ে ১০ গুণের বেশি হলেও **গ্লিসারিনের সান্দ্রতা পারদের চেয়ে অনেক বেশি**!

### Type #3 (ID: 18) — আন্তঃআণবিক আকর্ষণ বল (সংসক্তি বনাম আসঞ্জন) ও স্পর্শ কোণ ($\theta$)

- **File:** `src/data/ch4_matter_properties.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 16-17 (MCQ), AGRI GST 25-26 (MCQ)

#### Formula Boxes (`formulas`)
1. **[18-1] সংসক্তি বল (Cohesive Force)**
   - **Formula:** $\begin{gathered} \text{একই পদার্থের অণু} \leftrightarrow \text{অণু} \\[4pt] \text{উদাহরণ: পানি–পানি, পারদ–পারদ} \end{gathered}$
   - **Sub-note:** সমান পদার্থ = সংসক্তি বল [JnU A 16-17]!
2. **[18-2] আসঞ্জন বল (Adhesive Force)**
   - **Formula:** $\begin{gathered} \text{ভিন্ন পদার্থের অণু} \leftrightarrow \text{অণু} \\[4pt] \text{উদাহরণ: পানি–কাচ, কালি–কাগজ} \end{gathered}$
   - **Sub-note:** আসঞ্জন বলের কারণেই চক দিয়ে বোর্ডে লেখা বা আঠা লাগে
3. **[18-3] তরল কঠিন ভেজানোর শর্ত ও স্পর্শ কোণ ($\theta$)**
   - **Formula:** $\begin{gathered} \text{আসঞ্জন} > \text{সংসক্তি} \\[2pt] \Rightarrow \theta < 90^\circ \;(\text{ভেজাবে}) \\[4pt] \text{সংসক্তি} > \text{আসঞ্জন} \\[2pt] \Rightarrow \theta > 90^\circ \;(\text{ভেজাবে না}) \end{gathered}$
   - **Sub-note:** স্পর্শকোণ $> 90^\circ$ (স্থূলকোণ) হলে তরল কঠিনকে ভেজাবে না [AGRI GST 25-26]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> **স**মান পদার্থ = **সং**সক্তি, **আ**লাদা পদার্থ = **আ**সঞ্জন; স্পর্শকোণ $\theta < 90^\circ \Rightarrow$ ভেজাবে, $\theta > 90^\circ \Rightarrow$ ভেজাবে না!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- প্রশ্নে **"একই পদার্থের বিভিন্ন অণুর মধ্যকার পারস্পরিক আকর্ষণ বল"** চাইলে সরাসরি **সংসক্তি বল (Cohesive force)** এবং ভিন্ন পদার্থের হলে **আসঞ্জন বল (Adhesive force)** দাগবে।
- তরল কঠিনকে ভেজাবে না কখন চাইলে **স্পর্শকোণ স্থূলকোণ ($\theta > 90^\circ$)** এবং ভেজাবে কখন চাইলে **সূক্ষ্মকোণ ($\theta < 90^\circ$)** দাগবে।
- বিশুদ্ধ পানি-কাচে $\theta \approx 0^\circ$ (সাধারণ পানি-কাচে $\approx 8^\circ$, অবতল তল); পারদ-কাচে $\theta \approx 140^\circ$ (উত্তল তল, কৈশিক নলে পারদ নিচে নামে)। আণবিক পাল্লা প্রায় $10^{-9}\,\text{m}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- বাংলা পরিভাষা **"সংসক্তি"** আর **"আসঞ্জন"** পরীক্ষার হলে প্রচুর উল্টে যায়! স্থায়ী মনে রাখার কৌশল: **স**মান পদার্থ = **সং**সক্তি (Co-hesive), আর **আ**লাদা পদার্থ = **আ**সঞ্জন (Ad-hesive)। আর না ভেজালে অবশ্যই $\theta > 90^\circ$!

### Type #4 (ID: 19) — পৃষ্ঠটান (তলটান), ফোঁটার গোলাকার আকৃতি ও তাপমাত্রার প্রভাব

- **File:** `src/data/ch4_matter_properties.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 15-16 (MCQ), AGRI GST 19-20 (MCQ)

#### Formula Boxes (`formulas`)
1. **[19-1] পৃষ্ঠটান ($T$)-এর সংজ্ঞা, একক ও মাত্রা**
   - **Formula:** $\begin{gathered} T = \dfrac{F}{L}, \quad [T] = [MT^{-2}] \\[4pt] \text{একক: } \text{N m}^{-1} = \text{J m}^{-2} \end{gathered}$
   - **Sub-note:** ন্যূনতম ক্ষেত্রফল ধরে রাখার চেষ্টায় বৃষ্টির ফোঁটা গোল হয় [AGRI GST 19-20]!
2. **[19-2] তাপমাত্রার সাথে পৃষ্ঠটানের পরিবর্তন**
   - **Formula:** $\begin{gathered} \text{তাপমাত্রা}\uparrow \implies \text{পৃষ্ঠটান}\downarrow \\[4pt] \text{সংকট তাপমাত্রায় } (T_c): \\[2pt] \text{পৃষ্ঠটান} = 0 \end{gathered}$
   - **Sub-note:** তাপমাত্রা বাড়লে সাধারণভাবে হ্রাস পায় [JnU A 15-16]!
3. **[19-3] পৃষ্ঠশক্তি ও কৈশিক নলে উচ্চতা ($h$)**
   - **Formula:** $\begin{gathered} E = T\,\Delta A \\[4pt] h = \dfrac{2T\cos\theta}{r\rho g} \end{gathered}$
   - **Sub-note:** সাবানের বুদবুদের ২টি মুক্ত তল থাকায় $\Delta A = 2\times 4\pi r^2 = 8\pi r^2$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> পানির ফোঁটা গোল হওয়ার কারণ = **পৃষ্ঠটান**; তাপমাত্রা বাড়লে পৃষ্ঠটান **হ্রাস পায়** (সংকট তাপমাত্রায় $0$); মাত্রা $[MT^{-2}]$ (স্প্রিং ধ্রুবকের সমান)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- বৃষ্টির ফোঁটা বা পানির ক্ষুদ্র ফোঁটা **গোলাকার** হওয়ার কারণ চাইলে সরাসরি **পৃষ্ঠটান (Surface tension)** দাগবে।
- তাপমাত্রা বাড়ালে তরলের পৃষ্ঠটান/তলটানের কী হয় চাইলে সরাসরি **"হ্রাস পায়"** দাগবে (আর নির্দিষ্টভাবে **"সংকট তাপমাত্রায়"** বললে শূন্য হয়)।
- জৈব অপদ্রব্য (সাবান, ডিটারজেন্ট, তেল) মেশালে পানির পৃষ্ঠটান কমে, কিন্তু অজৈব দ্রবণীয় লবণ ($\text{NaCl}$) মেশালে পৃষ্ঠটান সামান্য বাড়ে। ভাসমান সূচের দুই পাশে $F = 2TL$ এবং পৃষ্ঠটানের মাত্রা স্প্রিং ধ্রুবকের সমান ($[MT^{-2}]$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- অপশনে **"হ্রাস পায়"**-এর পাশে **"শূন্য হয়"** দেখে বিভ্রান্ত হবে না—তাপমাত্রা বাড়ালে সাধারণভাবে পৃষ্ঠটান **হ্রাস পায়**; কেবল **সংকট তাপমাত্রায় (Critical Temperature)** পৌঁছালেই তা শূন্য হয়!

### Type #5 (ID: 20) — স্টোকসের সূত্র ও প্রান্তিক বেগ

- **File:** `src/data/ch4_matter_properties.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** কমন ভর্তি কনসেপ্ট · স্টোকস বল ও প্রান্তিক বেগ অনুপাত

#### Formula Boxes (`formulas`)
1. **[20-1] স্টোকসের সান্দ্র বলের সূত্র**
   - **Formula:** $F = 6\pi\eta r v$
   - **Sub-note:** গোলকের ওপর বাধাদানকারী সান্দ্র বল $r$ ও $v$-এর সমানুপাতিক
2. **[20-2] প্রান্তিক বেগ ($v_t$)-এর সূত্র**
   - **Formula:** $v_t = \dfrac{2r^2(\rho - \sigma)g}{9\eta}$
   - **Sub-note:** $\rho$ = গোলকের ঘনত্ব, $\sigma$ = প্রবাহীর ঘনত্ব, $\eta$ = সান্দ্রতা গুণাঙ্ক
3. **[20-3] ব্যাসার্ধ ও ফোঁটা যুক্ত হওয়ার বর্গ শর্টকাট**
   - **Formula:** $\begin{gathered} v_t \propto r^2 \implies \dfrac{v_2}{v_1} = \left(\dfrac{r_2}{r_1}\right)^2 \\[4pt] v_{\text{new}} = n^{2/3}v \end{gathered}$
   - **Sub-note:** ঘনমূল $\rightarrow$ স্কয়ার $\rightarrow$ গুণ: $8 \to 4$ গুণ, $27 \to 9$ গুণ, $64 \to 16$ গুণ, $125 \to 25$ গুণ!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> প্রান্তিক বেগ $v_t \propto r^2$ (ব্যাসার্ধ ২ গুণ $\Rightarrow$ বেগ $4$ গুণ; প্রান্তিক বেগে ত্বরণ $a = 0$)! **$n$টি ছোট ফোঁটা মিলে বড় হলে ($v_{\text{new}} = n^{2/3}v$) ৫-সেকেন্ড শর্টকাট (ঘনমূল $\rightarrow$ স্কয়ার $\rightarrow$ গুণ):** আগে $n$-এর ঘনমূল করে নতুন ব্যাসার্ধের গুণক বের করো, তারপর সেটিকে স্কয়ার করে আগের বেগের সাথে গুণ করো! (কমন মান: $8 \to 4$ গুণ, $27 \to 9$ গুণ, $64 \to 16$ গুণ, $125 \to 25$ গুণ)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো সান্দ্র প্রবাহীর মধ্য দিয়ে পড়ন্ত গোলকের ওপর সান্দ্র বল চাইলে সূত্র ১ ($F = 6\pi\eta rv$) বসাবে।
- দুটি বৃষ্টির ফোঁটা বা স্টিল বলের ব্যাসার্ধের অনুপাত দিয়ে **প্রান্তিক বেগের অনুপাত** চাইলে সূত্র ৩ ($v_t \propto r^2$) বসাবে।
- **৫-সেকেন্ড শর্টকাট (ঘনমূল $\rightarrow$ স্কয়ার $\rightarrow$ গুণ):** $n$টি সমান ছোট ফোঁটা মিলে বড় ফোঁটা হলে আগে $n$-এর ঘনমূল ($R = n^{1/3}r$) বের করে সেটিকে স্কয়ার করো ($v_{\text{new}} = n^{2/3}v$): $8 \to 4$ গুণ, $27 \to 9$ গুণ, $64 \to 16$ গুণ, $125 \to 25$ গুণ।
- **রেনল্ডস সংখ্যা ($R_e$)-এর ৩টি অঞ্চল:** $R_e < 2000$: শান্ত/ধারারেখ প্রবাহ (স্টোকসের সূত্র প্রযোজ্য), $2000 < R_e < 3000$: অস্থায়ী/পরিবর্তনের ধাপ, $R_e > 3000$: বিক্ষিপ্ত (Turbulent) প্রবাহ।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- ব্যাসার্ধ দ্বিগুণ করলে প্রান্তিক বেগ দ্বিগুণ ($2v$) না হয়ে **চারগুণ ($2^2 = 4v$)** হয়! আর প্রান্তিক বেগে পৌঁছানোর পর পড়ন্ত বস্তুর **ত্বরণ শূন্য ($a = 0$)** এবং গতি সমবেগ হয়।

### Type #6 (ID: 33) — ইয়ং-এর গুণাঙ্ক গাণিতিক সমস্যা (বিকৃতি, প্রসারণ ও তারে সঞ্চিত কাজ)

- **File:** `src/data/ch4_matter_properties.ts` | **Tier:** `high` | **Focus:** `agri` | **Tags:** AGRI GST 22-23 (MCQ) · উচ্চ গুরুত্ব

#### Formula Boxes (`formulas`)
1. **[33-1] বিকৃতি ও দৈর্ঘ্য প্রসারণ ($l$)**
   - **Formula:** $\begin{gathered} \text{বিকৃতি} = \dfrac{l}{L} = \dfrac{F}{\pi r^2 Y} \\[4pt] l = \dfrac{FL}{\pi r^2 Y} \end{gathered}$
   - **Sub-note:** $F$ = প্রযুক্ত বল, $l$ = দৈর্ঘ্য বৃদ্ধি (আদি দৈর্ঘ্য $L$); $3.14=\pi, 6.28=2\pi, 31.4=10\pi, 62.8=20\pi$ ধরলে $\pi$ সরাসরি কেটে যায় [AGRI GST 22-23]!
2. **[33-2] তার টেনে প্রসারণে কৃতকাজ ও সঞ্চিত শক্তি ($W$)**
   - **Formula:** $\begin{gathered} W = \dfrac{1}{2}Fl = \dfrac{1}{2}Y(\text{বিকৃতি})^2 V \\[4pt] \text{একক আয়তনে শক্তি:} \\[2pt] u = \dfrac{1}{2}\times\text{পীড়ন}\times\text{বিকৃতি} \end{gathered}$
   - **Sub-note:** একক আয়তনে শক্তি $u = \frac{1}{2}\times\text{পীড়ন}\times\text{বিকৃতি}$-এর সাথে আয়তন $V = AL$ গুণ করলেই মোট কাজ $W = \frac{1}{2}Fl$ পাওয়া যায় (শুধু $Fl$ নয়!)
3. **[33-3] ব্যাসার্ধ অনুপাত, $n$ গুণ পীড়ন ও অসহ ভার শর্টকাট**
   - **Formula:** $\begin{gathered} \dfrac{l_2}{l_1} = \dfrac{L_2}{L_1}\left(\dfrac{r_1}{r_2}\right)^2 \\[4pt] L' = nL \implies \text{পীড়ন} = (n - 1)Y \end{gathered}$
   - **Sub-note:** দৈর্ঘ্য দ্বিগুণ ($n=2$) করতে পীড়ন $= Y$; অসহ পীড়ন স্থির কিন্তু অসহ ভার $F \propto r^2$!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> **$k\pi$ শর্টকাট সহজ ব্যাখ্যা:** শুধু $3.14 = \pi$ মনে রাখো—এর ডাবল $6.28 = 2\pi$, আর দশমিক এক ঘর ডানে সরালেই $31.4 = 10\pi$ ও $62.8 = 20\pi$ (ফলে নিচের $\pi r^2$-এর $\pi$ সহজেই কেটে যায়)। **দৈর্ঘ্য $n$ গুণ ট্রিক:** তার টেনে $n$ গুণ করতে প্রয়োজনীয় পীড়ন $= (n-1)Y$ (তাই দ্বিগুণ করতে পীড়ন $= Y$, $2Y$ নয়!)। **অসহ পীড়ন বনাম অসহ ভার:** অসহ পীড়ন ($F/A$) উপাদানের ধর্ম তাই মোটা-চিকনে **অপরিবর্তিত**, কিন্তু অসহ ভার $F \propto r^2$ (ব্যাসার্ধ দ্বিগুণে ভার **৪ গুণ**)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- **প্রতীক পরিচিতি:** $F$ = প্রযুক্ত বল, $l$ = দৈর্ঘ্য বৃদ্ধি, $L$ = আদি দৈর্ঘ্য, $r$ = ব্যাসার্ধ (ব্যাস $d$ দিলে আগে $r = d/2$ ও $1\,\text{mm} = 10^{-3}\,\text{m}$, $r^2 \to 10^{-6}$ করবে)।
- **$k\pi$ শর্টকাট সহজ ব্যাখ্যা:** শুধু $3.14 = \pi$ মনে রাখো—এর ডাবল $6.28 = 2\pi$, আর দশমিক এক ঘর ডানে সরালেই $31.4 = 10\pi$ ও $62.8 = 20\pi$ (ফলে নিচের $\pi r^2$-এর $\pi$ সহজেই কেটে যায়)।
- **দৈর্ঘ্য $n$ গুণ ট্রিক:** তার টেনে $n$ গুণ করতে দৈর্ঘ্য বৃদ্ধি $l = (n-1)L$, তাই প্রয়োজনীয় পীড়ন $= (n-1)Y$ (সুতরাং দ্বিগুণ করতে পীড়ন $= Y$, $2Y$ নয়!)।
- **মোট কাজ ও একক আয়তনে শক্তি:** একক আয়তনে শক্তি $u = \frac{1}{2}\times\text{পীড়ন}\times\text{বিকৃতি}$-এর সাথে আয়তন $V = AL$ গুণ করলেই মোট কাজ $W = \frac{1}{2}Fl$ পাওয়া যায় (একক জুল $\text{J}$)।
- **অসহ পীড়ন বনাম অসহ ভার:** অসহ পীড়ন ($F/A$) শুধু উপাদানের ধর্ম তাই তার মোটা-চিকন করলে **অপরিবর্তিত** থাকে; কিন্তু অসহ ভার ($F$) প্রস্থচ্ছেদের সমানুপাতিক ($F \propto r^2$), তাই ব্যাসার্ধ দ্বিগুণ করলে ভার **৪ গুণ** হয়। (সংনম্যতা $\beta = 1/K$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- তার টেনে দ্বিগুণ করতে পীড়ন $2Y$ নয়—**$(2-1)Y = Y$**! আবার **ব্যাস ($d$)** দিলে তাকেই ব্যাসার্ধ ($r$) বসালে উত্তর $4$ গুণ ভুল হয়, আর অসহ পীড়ন স্থির থাকলেও অসহ ভার $F \propto r^2$!

---

## Chapter 5: ভৌত আলোকবিজ্ঞান (Physical Optics) — `src/data/ch5_physical_optics.ts`

- **Paper:** ২য় পত্র, অধ্যায় ৭
- **Exam Highlight:** জবি ৫টি + কৃষি ৩টি = ৮টি প্রশ্ন
- **Types Count:** 5

### Type #1 (ID: 21) — দশা পার্থক্য ($\Delta\phi$) ও পথ পার্থক্যের ($\Delta x$) সম্পর্ক

- **File:** `src/data/ch5_physical_optics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 24-25 S3, 17-18 (২টি MCQ), AGRI GST 23-24 (MCQ)

#### Formula Boxes (`formulas`)
1. **[21-1] দশা পার্থক্য থেকে পথ পার্থক্য ও বিপরীত**
   - **Formula:** $\begin{gathered} \Delta\phi = \dfrac{2\pi}{\lambda}\Delta x \\[4pt] \Delta x = \dfrac{\lambda}{2\pi}\Delta\phi \end{gathered}$
   - **Sub-note:** পথ $\to$ দশা: $\lambda$-এর বদলে $2\pi$ বসাও; দশা $\to$ পথ: $\pi$ তুলে $\lambda$ বসাও ও সহগ $\div 2$ [JnU A 24-25 S3, 17-18 · AGRI GST 23-24]!
2. **[21-2] জবি + কৃষিতে সবচেয়ে বেশি আসা ১-সেকেন্ড টেবিল**
   - **Formula:** $\begin{gathered} \dfrac{\pi}{2} \iff \dfrac{\lambda}{4}, \qquad \dfrac{\pi}{4} \iff \dfrac{\lambda}{8} \\[4pt] \dfrac{3\pi}{2} \iff \dfrac{3\lambda}{4}, \qquad \pi \iff \dfrac{\lambda}{2} \end{gathered}$
   - **Sub-note:** $\Delta\phi = \frac{3\pi}{2} \iff \Delta x = \frac{3\lambda}{4}$ [AGRI GST 23-24]!
3. **[21-3] গঠনমূলক বনাম ধ্বংসাত্মক ব্যতিচারের শর্ত**
   - **Formula:** $\begin{gathered} \text{উজ্জ্বল: } \Delta x = n\lambda, \; \Delta\phi = 2n\pi \\[4pt] \text{অন্ধকার: } \Delta x = (2n+1)\dfrac{\lambda}{2} \end{gathered}$
   - **Sub-note:** **জোড়-জ্বল** ($\frac{\lambda}{2}$-এর জোড় গুণিতক = উজ্জ্বল), **বিজোড়-অন্ধকার** ($\frac{\lambda}{2}$-এর বিজোড় গুণিতক = অন্ধকার)

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> **পথ $\to$ দশা:** যেকোনো পথ পার্থক্যে $\lambda$-এর জায়গায় সরাসরি $2\pi$ বসালেই দশা পার্থক্য পাবে (যেমন অন্ধকারের $\Delta x = (2n+1)\frac{\lambda}{2} \implies \Delta\phi = (2n+1)\pi$)। **দশা $\to$ পথ:** $\pi$ তুলে $\lambda$ বসাও এবং সহগকে $2$ দিয়ে ভাগ করো। **উজ্জ্বল/অন্ধকার হ্যাক:** **জোড়-জ্বল** ($\frac{\lambda}{2}$-এর জোড় গুণিতক = উজ্জ্বল), **বিজোড়-অন্ধকার** ($\frac{\lambda}{2}$-এর বিজোড় গুণিতক = অন্ধকার)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- **পথ $\to$ দশা:** যেকোনো পথ পার্থক্যে $\lambda$-এর জায়গায় সরাসরি $2\pi$ বসালেই দশা পার্থক্য পাবে (যেমন অন্ধকারের $\Delta x = (2n+1)\frac{\lambda}{2} \implies \Delta\phi = (2n+1)\pi$)।
- **দশা $\to$ পথ:** $\pi$ তুলে $\lambda$ বসাও এবং সহগকে $2$ দিয়ে ভাগ করো ($\Delta x = \frac{\lambda}{2\pi}\Delta\phi$)।
- **উজ্জ্বল/অন্ধকার হ্যাক:** **জোড়-জ্বল** ($\frac{\lambda}{2}$-এর জোড় গুণিতক = উজ্জ্বল), **বিজোড়-অন্ধকার** ($\frac{\lambda}{2}$-এর বিজোড় গুণিতক = অন্ধকার)।
- একক: $\Delta\phi$ রেডিয়ানে ($\text{rad}$) এবং $\Delta x$ তরঙ্গদৈর্ঘ্য $\lambda$-এর এককে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- সূত্রে **$2\pi$**-এর বদলে ভুল করে শুধু **$\pi$** বসালে উত্তর ঠিক দ্বিগুণ হয়ে যায় (যেমন $\frac{3\lambda}{4}$-এর বদলে $\frac{3\lambda}{2}$ বা $\frac{\lambda}{4}$-এর বদলে $\frac{\lambda}{2}$)—যা অপশনেই ফাঁদ হিসেবে থাকে!

### Type #2 (ID: 22) — ইয়ং-এর দ্বি-চির পরীক্ষায় ডোরা প্রস্থ ও ব্যতিচার বনাম অপবর্তন

- **File:** `src/data/ch5_physical_optics.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 25-26 (MCQ)

#### Formula Boxes (`formulas`)
1. **[22-1] ডোরা ব্যবধান ($\Delta x$) ও ডোরা প্রস্থ ($\beta$)**
   - **Formula:** $\begin{gathered} \Delta x = \dfrac{\lambda D}{d} \\[4pt] \beta = \dfrac{\lambda D}{2d} \implies \beta \propto \dfrac{\lambda D}{d} \end{gathered}$
   - **Sub-note:** **বড়-ছোট ট্রিক:** বড় $D$ (পর্দার দূরত্ব, $\text{m}$) সবসময় **উপরে**; ছোট $d$ (দুই চিরের ব্যবধান, $\text{mm}$) সবসময় **নিচে**!
2. **[22-2] পরিবর্তন অনুপাত শর্টকাট ($4$ গুণ ফাঁদ!)**
   - **Formula:** $\dfrac{\beta'}{\beta} = \dfrac{\lambda'}{\lambda}\cdot\dfrac{D'}{D}\cdot\dfrac{d}{d'}$
   - **Sub-note:** $d'=d/2$ ও $D'=2D$ হলে $\frac{\beta'}{\beta} = 2\times 2 = 4$ গুণ [JnU A 25-26]!
3. **[22-3] ভিন্ন মাধ্যমে ($\mu$) ডোরা ও ব্যতিচার বনাম অপবর্তন**
   - **Formula:** $\begin{gathered} \text{ভিন্ন মাধ্যমে: } \beta' = \dfrac{\beta}{\mu} \\[4pt] \text{ব্যতিচার (২টি চির): সব ডোরা } 1\beta \\[4pt] \text{অপবর্তন (১টি চির): কেন্দ্রীয় } 2\beta \end{gathered}$
   - **Sub-note:** **১ ও ২-এর উল্টো খেলা:** ব্যতিচারে ২টি চির $\to$ সব ডোরা সমান ($1\beta$); অপবর্তনে ১টি চির $\to$ কেন্দ্রীয় চরম দ্বিগুণ চওড়া ($2\beta$)!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> **বড়-ছোট ট্রিক:** বড় হাতের $D$ = বড় দূরত্ব (পর্দার দূরত্ব, $\text{m}$ এককে) সবসময় **উপরে**; ছোট হাতের $d$ = ছোট দূরত্ব (দুই চিরের ব্যবধান, $\text{mm}$ এককে) সবসময় **নিচে** ($\frac{\beta'}{\beta} = \frac{\lambda'}{\lambda}\cdot\frac{D'}{D}\cdot\frac{d}{d'}$, $d$ অর্ধেক + $D$ দ্বিগুণ = $4$ গুণ!)। **১ ও ২-এর উল্টো খেলা:** ব্যতিচারে **২টি চির** $\to$ সব ডোরা সমান ($1\beta$); অপবর্তনে **১টি চির** $\to$ কেন্দ্রীয় চরম দ্বিগুণ চওড়া ($2\beta$)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- **বড়-ছোট ট্রিক:** বড় হাতের $D$ = বড় দূরত্ব (পর্দার দূরত্ব, $\text{m}$ এককে) সবসময় **উপরে**; ছোট হাতের $d$ = ছোট দূরত্ব (দুই চিরের ব্যবধান, $\text{mm}$ এককে) সবসময় **নিচে**।
- ইয়ং-এর দ্বি-চির পরীক্ষায় চিরদ্বয়ের দূরত্ব ($d$), পর্দার দূরত্ব ($D$) বা আলোর তরঙ্গদৈর্ঘ্য ($\lambda$) বদলে নতুন **ডোরা প্রস্থ ($\beta = \frac{\lambda D}{2d}$)** বা **ডোরা ব্যবধান ($\Delta x = \frac{\lambda D}{d}$)** চাইলে সূত্র ২ বসাবে।
- **১ ও ২-এর উল্টো খেলা:** ব্যতিচারে **২টি চির** $\to$ সব ডোরা সমান ($1\beta$) ও সমান উজ্জ্বল; অপবর্তনে **১টি চির** $\to$ কেন্দ্রীয় চরম দ্বিগুণ চওড়া ($2\beta$) এবং বাকিগুলো ক্রমশ সরু ও অনুজ্জ্বল।
- **স্থায়ী ব্যতিচার ও সাদা আলো:** স্থায়ী ব্যতিচারের জন্য উৎস দুটি **সুসংগত (Coherent)** হতে হবে; সাদা আলো ব্যবহার করলে কেন্দ্রীয় ডোরা **সাদা** ও দুই পাশে রঙিন ডোরা হয়।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- $d$ অর্ধেক আর $D$ দ্বিগুণ দেখে পরস্পর কাটাকাটি হয়ে **"অপরিবর্তিত থাকবে"** ভেবে দাগানো সবচেয়ে বড় ফাঁদ! যেহেতু $d$ হরে আছে, তাই $d$ অর্ধেক করলে মান $2$ গুণ বাড়ে এবং $D$ দ্বিগুণ করলেও $2$ গুণ বাড়ে $\implies$ মোট $2\times 2 = \mathbf{4}$ গুণ!

### Type #3 (ID: 23) — ইয়ং-এর দ্বি-চির পরীক্ষার তাৎপর্য ও আলোর প্রকৃতি

- **File:** `src/data/ch5_physical_optics.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 15-16 (MCQ)

#### Formula Boxes (`formulas`)
1. **[23-1] আলোর তরঙ্গ তত্ত্ব প্রমাণকারী ঘটনা**
   - **Formula:** $\begin{gathered} \text{ব্যতিচার (ইয়ং দ্বি-চির)} \\[2pt] \text{অপবর্তন ও সমবর্তন} \\[4pt] \implies \text{তরঙ্গ তত্ত্ব} \end{gathered}$
   - **Sub-note:** দ্বি-চির পরীক্ষা **শুধু তরঙ্গ তত্ত্ব** প্রমাণ করে (উভয় নয়) [JnU A 15-16]! অপবর্তন = সোজা পথ ছেড়ে **‘অপ’**থে বেঁকে যাওয়া।
2. **[23-2] আলোর কণা (কোয়ান্টাম) তত্ত্ব প্রমাণকারী ঘটনা**
   - **Formula:** $\begin{gathered} \text{ফটোতড়িৎ ক্রিয়া} \\[4pt] \text{কম্পটন ক্রিয়া ও কৃষ্ণবস্তু বিকিরণ} \end{gathered}$
   - **Sub-note:** তরঙ্গ তত্ত্ব দিয়ে ফটোতড়িৎ, কম্পটন ও কৃষ্ণবস্তু বিকিরণ ব্যাখ্যা করা যায় না
3. **[23-3] সমবর্তন (Polarization) কী প্রমাণ করে?**
   - **Formula:** $\begin{gathered} \text{সমবর্তন} \\[2pt] \implies \text{আলো অনুপ্রস্থ তরঙ্গ} \end{gathered}$
   - **Sub-note:** ফিল্টার/কেলাসে ছেঁকে এক তলে **সমান (‘সম’)** করা — কেবল অনুপ্রস্থ তরঙ্গে হয় (শব্দে হয় না)!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> **তত্ত্ব ফাঁদ:** দ্বি-চির পরীক্ষা **শুধু তরঙ্গ তত্ত্ব** প্রমাণ করে (উভয় নয়); ফটোতড়িৎ/কম্পটন/কৃষ্ণবস্তু = **কণা (কোয়ান্টাম) তত্ত্ব**। **অপবর্তন (Diffraction):** সোজা পথ ছেড়ে **‘অপ’**থে বেঁকে যাওয়া (ধার ঘেঁষে বা সরু ছিদ্রে বাঁকা)। **সমবর্তন (Polarization):** ফিল্টার/কেলাসে ছেঁকে এক তলে **সমান (‘সম’)** করা — এটি কেবল অনুপ্রস্থ তরঙ্গে হয় (শব্দে হয় না)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- **তত্ত্ব ফাঁদ:** দ্বি-চির পরীক্ষা **শুধু তরঙ্গ তত্ত্ব** প্রমাণ করে (উভয় নয়); ফটোতড়িৎ/কম্পটন/কৃষ্ণবস্তু = **কণা (কোয়ান্টাম) তত্ত্ব**।
- **অপবর্তন (Diffraction):** সোজা পথ ছেড়ে **‘অপ’**থে বেঁকে যাওয়া (ধার ঘেঁষে বা সরু ছিদ্রে বাঁকা; শব্দের $\lambda$ বড় বলে সহজে হয়)।
- **সমবর্তন (Polarization):** ফিল্টার/কেলাসে ছেঁকে এক তলে **সমান (‘সম’)** করা — এটি কেবল অনুপ্রস্থ তরঙ্গে হয় (শব্দে হয় না), তাই সমবর্তন প্রমাণ করে আলো অনুপ্রস্থ তরঙ্গ।
- **মূল তত্ত্ব ও সংজ্ঞা:** তরঙ্গ তত্ত্বের প্রবক্তা **হাইগেনস**, তড়িৎচৌম্বকীয় তত্ত্বের প্রবক্তা **ম্যাক্সওয়েল**; ব্যতিচারে শক্তি পুনর্বণ্টিত হয় (সংরক্ষিত থাকে); রশ্মি $\perp$ তরঙ্গমুখ ($90^\circ$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- আলোর দ্বৈত প্রকৃতি (Wave-Particle Duality) মাথায় রেখে অপশন **"কণা ও তরঙ্গ উভয় তত্ত্বকে"** দাগানো সবচেয়ে বড় ফাঁদ—ইয়ং-এর দ্বি-চির পরীক্ষা নির্দিষ্টভাবে কেবল **তরঙ্গ তত্ত্বকে** প্রমাণ করে!

### Type #4 (ID: 24) — তড়িৎচৌম্বকীয় তরঙ্গ শনাক্তকরণ ও বর্ণালি

- **File:** `src/data/ch5_physical_optics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 24-25 S2 (MCQ), AGRI GST 23-24, 19-20 (২টি MCQ)

#### Formula Boxes (`formulas`)
1. **[24-1] ৭টি তড়িৎচৌম্বকীয় তরঙ্গ ("Rich Men In Vegas Use X-ray Gadgets")**
   - **Formula:** $\begin{gathered} \text{Radio} \to \text{Micro} \to \text{IR (অবলোহিত)} \\[4pt] \to \text{Visible (দৃশ্যমান)} \to \text{UV} \\[4pt] \to \text{X-ray} \to \text{Gamma } (\gamma) \end{gathered}$
   - **Sub-note:** বাম থেকে ডানে রশ্মি তত **ভয়ংকর** $\implies f\uparrow, E\uparrow, \lambda\downarrow$! সর্বোচ্চ কম্পাঙ্ক ও শক্তি = গামা ($\gamma$) রশ্মি [AGRI GST 23-24]!
2. **[24-2] কোনগুলো তড়িৎচৌম্বকীয় তরঙ্গ নয়! (জবি ও কৃষি ফাঁদ)**
   - **Formula:** $\begin{gathered} \text{চার্জযুক্ত কণা: } \alpha\,(\text{He}^{2+}),\; \beta\,(e^-) \\[2pt] \text{ও ক্যাথোড রশ্মি} \\[4pt] \text{যান্ত্রিক: শব্দ / আল্ট্রাসাউন্ড} \end{gathered}$
   - **Sub-note:** $\alpha, \beta,$ ক্যাথোড = চার্জযুক্ত কণা (তড়িৎচৌম্বক তরঙ্গ আধানহীন); শব্দ/আল্ট্রাসাউন্ড = যান্ত্রিক তরঙ্গ (মাধ্যম লাগে) [JnU A 24-25 S2 · AGRI GST 19-20]!
3. **[24-3] শূন্যস্থানে তড়িৎচৌম্বকীয় তরঙ্গের বেগ ($c$)**
   - **Formula:** $\begin{gathered} c = \dfrac{1}{\sqrt{\mu_0\varepsilon_0}} = \dfrac{E_0}{B_0} \\[4pt] = 3\times 10^8\,\text{m s}^{-1} \end{gathered}$
   - **Sub-note:** **$c = \frac{E_0}{B_0}$ ট্রিক:** তড়িৎ ($E_0$) আগে তাই উপরে, চৌম্বক ($B_0$) পরে তাই নিচে। **বেতার তরঙ্গ (Radio wave) ফাঁদ:** বেতার তরঙ্গ শব্দ নয়, এটি তড়িৎচৌম্বকীয় তরঙ্গ—তাই শূন্য মাধ্যমে বেতার, দৃশ্যমান আলো, এক্স-রেসহ **সব EM তরঙ্গের বেগ সমান ($3 \times 10^8\,\text{m s}^{-1}$)**। কেবল শব্দ/আল্ট্রাসাউন্ড শূন্য মাধ্যমে চলতে পারে না।

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> **"Rich Men In Vegas Use X-ray Gadgets"** (Radio $\to$ Micro $\to$ Infrared/অবলোহিত $\to$ Visible/দৃশ্যমান $\to$ UV/অতিবেগুনি $\to$ X-ray $\to$ Gamma)—বাম থেকে ডানে যত যাবে রশ্মি তত **ভয়ংকর** হবে $\implies f\uparrow, E\uparrow, \lambda\downarrow$। **$c = \frac{E_0}{B_0}$ ট্রিক:** নামেই উত্তর—**তড়িৎচৌম্বক** $\to$ তড়িৎ ($E_0$) আগে তাই উপরে, চৌম্বক ($B_0$) পরে তাই নিচে। **কেন তড়িৎচৌম্বকীয় নয়:** $\alpha, \beta,$ ক্যাথোড রশ্মি = চার্জযুক্ত কণা (কিন্তু তড়িৎচৌম্বক তরঙ্গ আধানহীন); শব্দ/আল্ট্রাসাউন্ড = যান্ত্রিক তরঙ্গ (মাধ্যম লাগে)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- **বর্ণালি ক্রম ("Rich Men In Vegas Use X-ray Gadgets"):** Radio $\to$ Micro $\to$ Infrared (অবলোহিত) $\to$ Visible (দৃশ্যমান) $\to$ UV (অতিবেগুনি) $\to$ X-ray $\to$ Gamma। বাম থেকে ডানে যত যাবে রশ্মি তত **ভয়ংকর** হবে $\implies$ কম্পাঙ্ক ($f$) ও শক্তি ($E$) বাড়বে, আর তরঙ্গদৈর্ঘ্য ($\lambda$) কমবে।
- **কেন তড়িৎচৌম্বকীয় নয়:** $\alpha, \beta,$ ক্যাথোড রশ্মি = চার্জযুক্ত কণা (কিন্তু তড়িৎচৌম্বক তরঙ্গ আধানহীন); শব্দ/আল্ট্রাসাউন্ড = যান্ত্রিক তরঙ্গ (মাধ্যম লাগে)।
- **বেতার তরঙ্গ (Radio wave) ফাঁদ:** বেতার তরঙ্গ শব্দ নয়, এটি তড়িৎচৌম্বকীয় তরঙ্গ—তাই শূন্য মাধ্যমে বেতার, দৃশ্যমান আলো, এক্স-রেসহ **সব EM তরঙ্গের বেগ সমান ($3 \times 10^8\,\text{m s}^{-1}$)**। কেবল শব্দ/আল্ট্রাসাউন্ড শূন্য মাধ্যমে চলতে পারে না।
- **$c = \frac{E_0}{B_0}$ ট্রিক:** নামেই উত্তর—**তড়িৎচৌম্বক** $\to$ তড়িৎ ($E_0$) আগে তাই উপরে, চৌম্বক ($B_0$) পরে তাই নিচে।
- **"কোনটির কম্পাঙ্ক/শক্তি সর্বোচ্চ?"** চাইলে **গামা ($\gamma$) রশ্মি**, **"কোনটির তরঙ্গদৈর্ঘ্য সর্বোচ্চ?"** চাইলে **রেডিও/বেতার তরঙ্গ** দাগবে। দৃশ্যমান আলোর পাল্লা: প্রায় $380\,\text{nm}$ (বেগুনি) থেকে $780\,\text{nm}$ (লাল)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- আলফা ($\alpha$), বিটা ($\beta$) ও গামা ($\gamma$)—তিনটিই তেজস্ক্রিয় রশ্মি হওয়ায় অনেকে ভুল করে আলফা বা বিটাকেও তড়িৎচৌম্বকীয় ভেবে ফেলে! আবার **আল্ট্রাসাউন্ড (শব্দ)** আর **আল্ট্রাভায়োলেট (UV, তড়িৎচৌম্বকীয়)** নামের মিল দেখেও ভুল করবে না!

### Type #5 (ID: 25) — অপবর্তন গ্রেটিং ও সমবর্তন (ব্রুস্টারের সূত্র)

- **File:** `src/data/ch5_physical_optics.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** কমন ভর্তি কনসেপ্ট · গ্রেটিং ধ্রুবক, ব্রুস্টার কোণ ও ম্যালাস সূত্র

#### Formula Boxes (`formulas`)
1. **[25-1] অপবর্তন গ্রেটিং সমীকরণ ও গ্রেটিং ধ্রুবক ($d$)**
   - **Formula:** $\begin{gathered} d\sin\theta = n\lambda \\[4pt] d = a + b = \dfrac{1}{N} \end{gathered}$
   - **Sub-note:** $N$ = প্রতি একক দৈর্ঘ্যে রেখার সংখ্যা; সর্বোচ্চ ক্রম $n_{\max} \le d/\lambda$
2. **[25-2] ব্রুস্টারের সূত্র (সমবর্তন কোণ $i_p$)**
   - **Formula:** $\begin{gathered} \mu = \tan i_p \\[4pt] i_p + r = 90^\circ \end{gathered}$
   - **Sub-note:** সমবর্তন কোণে প্রতিফলিত ও প্রতিসরিত রশ্মি পরস্পর লম্ব ($90^\circ$)!
3. **[25-3] ম্যালাসের সূত্র ও সমবর্তন শর্ত**
   - **Formula:** $\begin{gathered} I = I_0\cos^2\theta \\[4pt] \text{সমবর্তন: শুধু} \\[2pt] \text{অনুপ্রস্থ তরঙ্গ (আলো)} \end{gathered}$
   - **Sub-note:** অনুদৈর্ঘ্য তরঙ্গের (শব্দ তরঙ্গ) সমবর্তন কখনো ঘটে না!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> গ্রেটিংয়ে $d = 1/N$ ($\text{cm}^{-1} \to \text{m}^{-1}$ অবশ্যই করবে!); ব্রুস্টারে $\mu = \tan i_p$ ও $i_p + r = 90^\circ$; শব্দের সমবর্তন কখনোই হয় না!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- অপবর্তন গ্রেটিং-এর প্রতি সেন্টিমিটারে রেখা সংখ্যা $N$ দিলে আগে $d = \frac{1}{N}$ (মিটারে রূপান্তর করে) বের করে $d\sin\theta = n\lambda$ বসাবে।
- কোনো মাধ্যমের প্রতিসরাঙ্ক $\mu$ দিয়ে সমবর্তন কোণ $i_p$ চাইলে **ব্রুস্টারের সূত্র** $\mu = \tan i_p$ (যেমন $\mu = \sqrt{3} \implies i_p = 60^\circ$, $\mu = 1.5 \implies i_p \approx 56.3^\circ$) বসাবে।
- পোলারয়েড বা অ্যানালাইজারের মধ্য দিয়ে আলোর তীব্রতা চাইলে ম্যালাসের সূত্র $I = I_0\cos^2\theta$ বসাবে।
- **একক চিরের অপবর্তন (অবম):** অন্ধকার বিন্দুর শর্ত **$a\sin\theta = n\lambda$** (ব্যতিচারের ঠিক উল্টো!)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- কেবল **অনুপ্রস্থ তরঙ্গেরই** (যেমন আলো) সমবর্তন ঘটে—**অনুদৈর্ঘ্য তরঙ্গের (শব্দ তরঙ্গ)** সমবর্তন হয় না! আর সমবর্তন কোণে প্রতিফলিত ও প্রতিসরিত রশ্মির মধ্যবর্তী কোণ সর্বদা **$90^\circ$** ($i_p + r = 90^\circ$)।

---

## Chapter 6: সেমিকন্ডাক্টর ও ইলেকট্রনিক্স (Semiconductor & Electronics) — `src/data/ch6_semiconductor.ts`

- **Paper:** ২য় পত্র, অধ্যায় ১০
- **Exam Highlight:** জবি ৫টি + কৃষি ৫টি = ১০টি প্রশ্ন
- **Types Count:** 6

### Type #1 (ID: 26) — বিশুদ্ধ (Intrinsic) বনাম বহির্জাত (Extrinsic) অর্ধপরিবাহী ও ডোপিং

- **File:** `src/data/ch6_semiconductor.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 24-25 S3, 15-16 (২টি MCQ), AGRI GST 19-20 (MCQ)

#### Formula Boxes (`formulas`)
1. **[26-1] বিশুদ্ধ (Intrinsic) অর্ধপরিবাহী (গ্রুপ ১৪)**
   - **Formula:** $\begin{gathered} \text{খাঁটি } \text{Si}, \; \text{Ge} \\[4pt] n_e = n_h \;(\text{ইলেকট্রন = হোল}) \end{gathered}$
   - **Sub-note:** খাঁটি $\text{Si}$ বা $\text{Ge}$ হলো Intrinsic (অপদ্রব্যহীন, ৪-যোজী)
2. **[26-2] বহির্জাত (Extrinsic): p-type বনাম n-type নেমোনিক**
   - **Formula:** $\begin{gathered} \small\text{p-type (৩-যোজী): B, Al, Ga, In, Tl} \\[2pt] \small\text{“বড় আলু গাজর ইন থালা”} \\[5pt] \small\text{n-type (৫-যোজী): N, P, As, Sb, Bi} \\[2pt] \small\text{“নিউজিল্যান্ড পাকিস্তান অস্ট্রেলিয়া} \\[1pt] \small\text{সব বিদায়”} \end{gathered}$
   - **Sub-note:** খাঁটি $\text{Si/Ge}$ হলো ৪-যোজী; **p-type** (Positive/ঘাটতি) = ১ কম (**৩-যোজী**, যেমন $\text{B}$ [AGRI GST 19-20]), **n-type** (Negative/বাড়তি) = ১ বেশি (**৫-যোজী**)। **‘-আম’ শর্টকাট:** বোরন (B) ছাড়া p-type-এর সব ডোপ্যান্টের শেষে **‘-আম’** (অ্যালুমিনিয়াম, গ্যালিয়াম, ইন্ডিয়াম); কিন্তু n-type-এর কারও শেষে ‘-আম’ নেই!
3. **[26-3] জবির সুপার ফাঁদ: SiAs বনাম একক As!**
   - **Formula:** $\begin{gathered} \text{SiAs} \Rightarrow \text{Extrinsic (ডোপিত)} \\[4pt] \text{একক As} \Rightarrow \text{শুধু ডোপ্যান্ট!} \end{gathered}$
   - **Sub-note:** JnU 24-25 S3-এ উত্তর **SiAs**, কিন্তু 15-16-এ উত্তর **"কোনোটিই নয়"**!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> খাঁটি $\text{Si/Ge}$ ৪-যোজী; **p-type (৩-যোজী, ১ কম):** **"বড় আলু গাজর ইন থালা"** ($\text{B, Al, Ga, In, Tl}$); **n-type (৫-যোজী, ১ বেশি):** **"নিউজিল্যান্ড পাকিস্তান অস্ট্রেলিয়া সব বিদায়"** ($\text{N, P, As, Sb, Bi}$); $\text{SiAs}$ = Extrinsic, একক $\text{As}$ = নয়! **চার্জ ফাঁদ:** n-type বা p-type যাই হোক, বহির্জাত অর্ধপরিবাহীর সামগ্রিক তড়িৎ আধান সর্বদা **শূন্য (তড়িৎ নিরপেক্ষ)**।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- অপশনে **বহির্জাত (Extrinsic)** অর্ধপরিবাহী চাইলে এমন একটি ডোপিত সংমিশ্রণ খুঁজবে যেখানে $\text{Si}$ বা $\text{Ge}$-এর সাথে ত্রিযোজী বা পঞ্চযোজী মৌল যুক্ত আছে (যেমন $\text{SiAs}$, $\text{GeB}$, $\text{SiP}$)।
- যদি অপশনে কেবল একক মৌল ($\text{Si}$, $\text{Ge}$, $\text{As}$) ও **"কোনোটিই নয়"** থাকে, তবে $\text{As}$ কখনোই Extrinsic semiconductor নয়—সঠিক উত্তর হবে **"কোনোটিই নয়"**!
- **১-সেকেন্ড লজিক:** খাঁটি $\text{Si/Ge}$ হলো ৪-যোজী; **p-type** (Positive/ঘাটতি) = ১ কম (**৩-যোজী**), আর **n-type** (Negative/বাড়তি) = ১ বেশি (**৫-যোজী**)।
- **ক্লাসিক নেমোনিক:** p-type (৩-যোজী/গ্রহীতা/হোল) = **"বড় আলু গাজর ইন থালা"** ($\text{B, Al, Ga, In, Tl}$); n-type (৫-যোজী/দাতা/ইলেকট্রন) = **"নিউজিল্যান্ড পাকিস্তান অস্ট্রেলিয়া সব বিদায়"** ($\text{N, P, As, Sb, Bi}$)।
- **‘-আম’ শর্টকাট:** বোরন ($\text{B}$) ছাড়া p-type-এর সব ডোপ্যান্টের শেষে **‘-আম’** আছে (অ্যালুমিনিয়াম, গ্যালিয়াম, ইন্ডিয়াম); কিন্তু n-type-এর ($\text{N, P, As, Sb, Bi}$) কারও শেষে ‘-আম’ নেই!
- **চার্জ ফাঁদ:** n-type বা p-type যাই হোক, বহির্জাত অর্ধপরিবাহীর সামগ্রিক তড়িৎ আধান সর্বদা **শূন্য (তড়িৎ নিরপেক্ষ)**।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- একক ডোপ্যান্ট মৌল **$\text{As}$**-কে সরাসরি Extrinsic semiconductor ভেবে দাগানো জবির অন্যতম বিখ্যাত ফাঁদ! **$\text{SiAs}$** থাকলে উত্তর $\text{SiAs}$, কিন্তু শুধু $\text{Si, As, Ge}$ থাকলে উত্তর হবে **"কোনোটিই নয়"**! এছাড়া n-type ও p-type উভয়ই সামগ্রিকভাবে **তড়িৎ নিরপেক্ষ**।

### Type #2 (ID: 27) — তাপমাত্রার সাথে অর্ধপরিবাহীর রোধ ও পরিবাহিতার পরিবর্তন

- **File:** `src/data/ch6_semiconductor.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 25-26 (MCQ)

#### Formula Boxes (`formulas`)
1. **[27-1] অর্ধপরিবাহীতে তাপমাত্রার প্রভাব (ঋণাত্মক সহগ)**
   - **Formula:** $\begin{gathered} T\uparrow \implies R\downarrow, \; \sigma\uparrow \\[4pt] \alpha < 0 \;(\text{ঋণাত্মক সহগ}) \end{gathered}$
   - **Sub-note:** তাপমাত্রা বাড়ালে অর্ধপরিবাহীর রোধ কমে [JnU A 25-26]! $\sigma$ = পরিবাহিতা (রোধের উল্টো), $\alpha$ = রোধের উষ্ণতা সহগ—তাপের সাথে রোধ **উল্টো দিকে** কমলে $\alpha < 0$ (-)।
2. **[27-2] ধাতব পরিবাহী বনাম অর্ধপরিবাহী (তুলনা)**
   - **Formula:** $\begin{gathered} \text{ধাতু: } T\uparrow \implies R\uparrow \;(\alpha > 0) \\[4pt] \text{অর্ধপরিবাহী: } T = 0\,\text{K-এ অন্তরক} \end{gathered}$
   - **Sub-note:** তাপের সাথে রোধ **একই দিকে** বাড়লে (ধাতু) $\alpha > 0$ (+), আর **উল্টো দিকে** কমলে (অর্ধপরিবাহী) $\alpha < 0$ (-); $0\,\text{K}$-এ অর্ধপরিবাহী আদর্শ অন্তরক।
3. **[27-3] নিষিদ্ধ শক্তি ব্যবধান ($E_g$)**
   - **Formula:** $\begin{gathered} \text{Si: } E_g \approx 1.1\,\text{eV} \\[4pt] \text{Ge: } E_g \approx 0.7\,\text{eV} \end{gathered}$
   - **Sub-note:** অন্তরকে $E_g > 3\,\text{eV}$, পরিবাহীতে $E_g \approx 0$ (ওভারল্যাপ)

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> তাপ বাড়লে অর্ধপরিবাহীর রোধ **কমে** ($\alpha < 0$), পরিবাহিতা **বাড়ে** (ধাতুর ঠিক উল্টো!); আর $0\,\text{K}$-এ অর্ধপরিবাহী = আদর্শ অন্তরক!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- তাপমাত্রা বৃদ্ধি পেলে অর্ধপরিবাহীর **রোধ** কী হয় চাইলে **"কমে / হ্রাস পায়"** এবং **পরিবাহিতা** কী হয় চাইলে **"বাড়ে / বৃদ্ধি পায়"** দাগবে।
- **প্রতীক ও চিহ্ন:** $\sigma$ = পরিবাহিতা (রোধের উল্টো), $\alpha$ = রোধের উষ্ণতা সহগ। তাপের সাথে রোধ **একই দিকে** বাড়লে (ধাতু) $\alpha > 0$ (+), আর **উল্টো দিকে** কমলে (অর্ধপরিবাহী) $\alpha < 0$ (-)।
- পরম শূন্য তাপমাত্রায় ($0\,\text{K} = -273^\circ\text{C}$) বিশুদ্ধ অর্ধপরিবাহী **অন্তরক (Insulator)** হিসেবে কাজ করে।
- **ব্যান্ড গ্যাপ ও বন্ধন:** পরিবাহীতে $E_g \approx 0$ (ওভারল্যাপ), অন্তরকে $E_g > 3\,\text{eV}$ (হীরায় $\approx 5.5\,\text{eV}$); বিশুদ্ধ $\text{Si/Ge}$ ক্রিস্টালে **সমযোজী বন্ধন** (৪টি) থাকে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- ধাতব পরিবাহীর নিয়ম ($T\uparrow \implies R\uparrow$) অর্ধপরিবাহীর ওপর প্রয়োগ করে **"বৃদ্ধি পাবে"** দাগানো সবচেয়ে কমন ভুল! এছাড়া প্রশ্নটি **রোধ** চেয়েছে নাকি **পরিবাহিতা** চেয়েছে তা শেষ শব্দ পর্যন্ত পড়ে নেবে।

### Type #3 (ID: 28) — সংখ্যা পদ্ধতি (বাইনারি, হেক্সাডেসিমেল, অক্টাল) ও লজিক গেট

- **File:** `src/data/ch6_semiconductor.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26 (MCQ), AGRI GST 21-22 (২টি MCQ)

#### Formula Boxes (`formulas`)
1. **[28-1] বাইনারি থেকে ডেসিমাল (১৬-৮-৪-২-১ শর্টকাট)**
   - **Formula:** $\begin{gathered} \small 16 \;\; 8 \;\; 4 \;\; 2 \;\; 1 \;\text{(ডান থেকে ডাবল)} \\[4pt] \small (10111)_2 \to 16 + \cancel{8} + 4 + 2 + 1 \\[1pt] \small = (23)_{10} \\[4pt] \small (23)_{10} = 16 + 4 + 2 + 1 \\[1pt] \small \to (10111)_2 \;\text{(লাগল } 1\text{, বাদ } 8 \to 0\text{)} \end{gathered}$
   - **Sub-note:** **বাইনারি $\to$ ডেসিমাল:** ডান দিক থেকে ১, ২, ৪, ৮, ১৬... ডাবল করে বসাও; ০ বাদ দিয়ে শুধু ১-গুলোর মান যোগ করো [JnU A 25-26 · AGRI GST 21-22]। **ডেসিমাল $\to$ বাইনারি:** ১৬-৮-৪-২-১ থেকে যেগুলো লাগল ১, বাকিগুলো ০ বসাও!
2. **[28-2] হেক্সাডেসিমেল (ভিত্তি ১৬) ও অক্টাল (ভিত্তি ৮) পরের সংখ্যা**
   - **Formula:** $\begin{gathered} 0\text{–}9, \; A(10), B(11), C(12) \\[2pt] D(13), E(14), F(15) \\[4pt] (99)_{16} + 1 = (9A)_{16} \\[2pt] (77)_8 + 1 = (100)_8 \end{gathered}$
   - **Sub-note:** $(99)_{16}$-এর পরের সংখ্যা $(9A)_{16}$ — $(100)_{16}$ বা $(A0)_{16}$ নয় [AGRI GST 21-22]!
3. **[28-3] সার্বজনীন লজিক গেট ও ডিমর্গানের উপপাদ্য**
   - **Formula:** $\begin{gathered} \text{সার্বজনীন: NAND, NOR} \\[4pt] \overline{A + B} = \bar{A} \cdot \bar{B} \\[2pt] \overline{A \cdot B} = \bar{A} + \bar{B} \end{gathered}$
   - **Sub-note:** বার ভাঙলে যোগ গুণ হয়, গুণ যোগ হয়!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> হেক্সাডেসিমেলে $9$-এর পর $A$, $F$-এর পর $0$ ও হাতে $1$ ($(99)_{16}\to (9A)_{16}$, $(9F)_{16}\to (A0)_{16}$, $(FF)_{16}\to (100)_{16}$); অক্টালে $7$-এর পর $10$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- **বাইনারি $\to$ ডেসিমাল:** ডান দিক থেকে ১, ২, ৪, ৮, ১৬... ডাবল করে বসাও; ০-এর মান বাদ দিয়ে শুধু ১-গুলোর মান যোগ করো।
- **ডেসিমাল $\to$ বাইনারি:** ১৬-৮-৪-২-১ থেকে কোনগুলো যোগ করলে সংখ্যাটি হয় দেখে নাও; যেগুলো লাগল সেখানে ১, বাকিগুলো ০ বসাও (২ দিয়ে বারবার ভাগ করার দরকার নেই!)।
- হেক্সাডেসিমেল পরের সংখ্যা ($+1$) চাইলে: অঙ্কগুলো $0\text{–}9$ তারপর $A, B, C, D, E, F$। তাই $9+1 = A$, $F+1 = 0$ (হাতে $1$); আর অক্টালে $7+1 = 10$।
- কোন দুটি সার্বজনীন (Universal) গেট চাইলে অবশ্যই **NAND ও NOR** দাগবে।
- **সত্যক সারণি শর্টকাট:** **XOR** (সমান ইনপুটে $0$, ভিন্ন ইনপুটে $1$), **NAND** (উভয় ইনপুট $1$ হলেই কেবল $0$), **NOR** (উভয় ইনপুট $0$ হলেই কেবল $1$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- দশমিকের অভ্যাসবশত $(99)_{16}$-এর পরের সংখ্যা $(100)_{16}$ বা $(A0)_{16}$ দাগানো কৃষি গুচ্ছের সবচেয়ে বড় ফাঁদ—সঠিক উত্তর **$(9A)_{16}$**! আর বাইনারিতে শেষ বিট $1$ হলে ডেসিমাল মান অবশ্যই বিজোড় হবে।

### Type #4 (ID: 29) — ট্রানজিস্টর অ্যামপ্লিফায়ার (কমন এমিটার দশা পার্থক্য ও প্রবাহ লাভ)

- **File:** `src/data/ch6_semiconductor.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 25-26 (MCQ)

#### Formula Boxes (`formulas`)
1. **[29-1] অ্যামপ্লিফায়ারে ইনপুট-আউটপুট দশা পার্থক্য**
   - **Formula:** $\begin{gathered} \text{কমন এমিটার (CE): } 180^\circ \;(\pi\text{ rad}) \\[4pt] \text{কমন বেস (CB) ও CC: } 0^\circ \end{gathered}$
   - **Sub-note:** কমন এমিটার অ্যামপ্লিফায়ারে দশা পার্থক্য সর্বদা $180^\circ$ [JnU A 25-26]!
2. **[29-2] প্রবাহের মূল সমীকরণ ও $\alpha, \beta$ সংজ্ঞা**
   - **Formula:** $\begin{gathered} I_E = I_B + I_C \\[4pt] \alpha = \dfrac{I_C}{I_E} \;(< 1), \quad \beta = \dfrac{I_C}{I_B} \;(\gg 1) \end{gathered}$
   - **Sub-note:** এমিটার প্রবাহ $I_E$ সর্বদা সবচেয়ে বড় এবং বেস প্রবাহ $I_B$ সবচেয়ে ক্ষুদ্র
3. **[29-3] প্রবাহ বিবর্ধন গুণক ($\alpha$) ও প্রবাহ লাভ ($\beta$) সম্পর্ক**
   - **Formula:** $\beta = \dfrac{\alpha}{1 - \alpha}, \qquad \alpha = \dfrac{\beta}{1 + \beta}$
   - **Sub-note:** $\alpha = 0.98 \implies \beta = \frac{0.98}{0.02} = 49$; $\alpha = 0.99 \implies \beta = 99$!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> CE দশা পার্থক্য = **$180^\circ$** (CB/CC = $0^\circ$); $\beta = \frac{\alpha}{1-\alpha}$ ($\alpha=0.98 \Rightarrow \beta=49$, $\alpha=0.99 \Rightarrow \beta=99$)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কমন এমিটার (CE) অ্যামপ্লিফায়ারে ইনপুট ও আউটপুট সিগন্যালের **দশা পার্থক্য** চাইলে সরাসরি **$180^\circ$** (বা $\pi$ রেডিয়ান) দাগবে।
- $\alpha$ দিয়ে $\beta$ চাইলে $\beta = \frac{\alpha}{1-\alpha}$ এবং $\beta$ দিয়ে $\alpha$ চাইলে $\alpha = \frac{\beta}{1+\beta}$ বসাবে।
- $I_E, I_B, I_C$-এর যেকোনো দুটি দিয়ে তৃতীয়টি চাইলে $I_E = I_B + I_C$ ব্যবহার করবে (একক $\text{mA}$ ও $\mu\text{A}$ মিলিয়ে নেবে: $1\,\text{mA} = 1000\,\mu\text{A}$)।
- **অ্যাকটিভ মোড ও গঠন:** অ্যামপ্লিফায়ারে **EB জংশন সম্মুখী (Forward)** ও **CB জংশন বিমুখী (Reverse)** থাকে; **এমিটারে ডোপিং সর্বোচ্চ** এবং **বেস সবচেয়ে পাতলা ও হালকা ডোপিত**।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- কমন বেস (CB) ও কমন কালেক্টর (CC) অ্যামপ্লিফায়ারে দশা পার্থক্য **$0^\circ$**, কিন্তু **কমন এমিটারে (CE)** তা **$180^\circ$**—এই পার্থক্য এবং $\alpha$ বনাম $\beta$-এর হরে $(1-\alpha)$ বনাম $(1+\beta)$ চিহ্ন কখনো উল্টে ফেলবে না!

### Type #5 (ID: 30) — p-n জংশন ডায়োড ও রেকটিফায়ার

- **File:** `src/data/ch6_semiconductor.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** কমন ভর্তি কনসেপ্ট · নী-ভোল্টেজ, বায়াসিং ও ব্রিজ রেকটিফায়ার

#### Formula Boxes (`formulas`)
1. **[30-1] সম্মুখী বনাম বিমুখী ঝোঁক (Biasing)**
   - **Formula:** $\begin{gathered} \text{Forward: প্রস্থ কমে, প্রবাহ চলে} \\[4pt] \text{Reverse: প্রস্থ বাড়ে, প্রবাহ } \approx 0 \end{gathered}$
   - **Sub-note:** সম্মুখী ঝোঁকে বিভব প্রাচীর কমে ও রোধ নগণ্য হয়
2. **[30-2] নী-ভোল্টেজ / বিভব প্রাচীর (Knee Voltage)**
   - **Formula:** $\begin{gathered} \text{সিলিকন (Si): } V_k \approx 0.7\,\text{V} \\[4pt] \text{জার্মেনিয়াম (Ge): } V_k \approx 0.3\,\text{V} \end{gathered}$
   - **Sub-note:** $\text{Si}$-এর জন্য $0.7\,\text{V}$ এবং $\text{Ge}$-এর জন্য $0.3\,\text{V}$!
3. **[30-3] রেকটিফায়ার (AC → DC) ও ডায়োড সংখ্যা**
   - **Formula:** $\begin{gathered} \text{অর্ধ-তরঙ্গ: } 1\text{টি ডায়োড} \\[4pt] \text{সেন্টার-ট্যাপ: } 2\text{টি ডায়োড} \\[2pt] \text{ব্রিজ: } 4\text{টি ডায়োড} \end{gathered}$
   - **Sub-note:** জেনার ডায়োড বিমুখী ঝোঁকে ভোল্টেজ রেগুলেটর হিসেবে কাজ করে!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> নী-ভোল্টেজ: $\text{Si} = 0.7\,\text{V}$, $\text{Ge} = 0.3\,\text{V}$; রেকটিফায়ার ডায়োড: অর্ধ $1$টি, সেন্টার-ট্যাপ $2$টি, ব্রিজ $4$টি; জেনার ডায়োড চলে বিমুখী ঝোঁকে!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- সম্মুখী ঝোঁকে (Forward Bias) নিঃশেষিত অঞ্চল (Depletion layer) সরু হয় ও তড়িৎ প্রবাহ চলে; বিমুখী ঝোঁকে (Reverse Bias) নিঃশেষিত অঞ্চল চওড়া হয় ও প্রবাহ বন্ধ থাকে।
- সিলিকন ($\text{Si}$) ও জার্মেনিয়ামের ($\text{Ge}$) নী-ভোল্টেজ বা বিভব প্রাচীর চাইলে যথাক্রমে **$0.7\,\text{V}$** ও **$0.3\,\text{V}$** দাগবে।
- ডায়োডের একমুখীকরণ (AC $\to$ DC) ধর্মকে রেকটিফিকেশন বলে; ব্রিজ রেকটিফায়ারে **৪টি**, সেন্টার-ট্যাপ পূর্ণ-তরঙ্গে **২টি** এবং অর্ধ-তরঙ্গে **১টি** ডায়োড লাগে।
- **গুরুত্বপূর্ণ তথ্য:** নিঃশেষিত অঞ্চলে কেবল **স্থির (অচল) আয়ন** থাকে; পূর্ণ-তরঙ্গ রেকটিফায়ারে রিপল কম্পাঙ্ক **$2f$**; **LED** সম্মুখী ঝোঁকে ও **ফটোডায়োড** বিমুখী ঝোঁকে চলে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- সিলিকন ($0.7\,\text{V}$) ও জার্মেনিয়ামের ($0.3\,\text{V}$) নী-ভোল্টেজ উল্টে ফেলা এবং **সেন্টার-ট্যাপ পূর্ণ-তরঙ্গ ($2$টি)** বনাম **ব্রিজ রেকটিফায়ার ($4$টি)** গুলিয়ে ফেলা সবচেয়ে কমন ভুল!

### Type #6 (ID: 34) — p-n জংশনের গতীয় রোধ ($r_d$) ও ট্রানজিস্টর ক্ষমতা/ভোল্টেজ লাভ ম্যাথ

- **File:** `src/data/ch6_semiconductor.ts` | **Tier:** `high` | **Focus:** `agri` | **Tags:** AGRI GST 24-25, 19-20 (২টি MCQ) · উচ্চ গুরুত্ব

#### Formula Boxes (`formulas`)
1. **[34-1] p-n জংশনের গতীয় রোধ ($r_d$)**
   - **Formula:** $r_d = \dfrac{\Delta V}{\Delta I} = \dfrac{\Delta V \times 1000}{\Delta I_{\text{mA}}}$
   - **Sub-note:** $\Delta V = 0.1\,\text{V}, \Delta I = 400\,\text{mA} \implies r_d = 0.25\,\Omega$ [AGRI GST 24-25]!
2. **[34-2] ট্রানজিস্টর/সার্কিট তড়িৎ ক্ষমতা ও প্রবাহ**
   - **Formula:** $\begin{gathered} P = VI \implies I = \dfrac{P}{V} \\[4pt] I_{\text{mA}} = \dfrac{P_{\text{mW}}}{V} \end{gathered}$
   - **Sub-note:** $P = 10\,\text{mW}, V = 9\,\text{V} \implies I = \frac{10}{9} \approx 1.11\,\text{mA}$ [AGRI GST 19-20]!
3. **[34-3] ট্রানজিস্টরের ভোল্টেজ লাভ ($A_v$) ও ক্ষমতা লাভ ($A_p$)**
   - **Formula:** $\begin{gathered} A_v = \beta\dfrac{R_L}{R_i} \\[4pt] A_p = \beta A_v = \beta^2\dfrac{R_L}{R_i} \end{gathered}$
   - **Sub-note:** ক্ষমতা লাভ = প্রবাহ লাভ ($\beta$) $\times$ ভোল্টেজ লাভ ($A_v$)

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> মিলি-অ্যাম্পিয়ার শর্টকাট: $r_d = \frac{\Delta V \times 1000}{\Delta I_{\text{mA}}}$ ($\frac{0.1\times 1000}{400} = 0.25\,\Omega$); আর $I_{\text{mA}} = \frac{P_{\text{mW}}}{V}$ ($\frac{10}{9} \approx 1.11\,\text{mA}$)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- p-n জংশনে ভোল্টেজের পরিবর্তন $\Delta V$ এবং তড়িৎ প্রবাহের পরিবর্তন $\Delta I$ ($\text{mA}$-এ) দিলে সরাসরি $r_d = \frac{\Delta V\times 1000}{\Delta I_{\text{mA}}}$ বসিয়ে ওহম ($\Omega$) এককে উত্তর বের করবে।
- ভোল্টেজ $V$ ও ক্ষমতা $P$ ($\text{mW}$-এ) দিয়ে প্রবাহ চাইলে $I_{\text{mA}} = \frac{P_{\text{mW}}}{V}$ (মিলি-ওয়াট $\div$ ভোল্ট = সরাসরি মিলি-অ্যাম্পিয়ার!)।
- লোড রোধ $R_L$, ইনপুট রোধ $R_i$ এবং প্রবাহ লাভ $\beta$ দিয়ে ভোল্টেজ লাভ চাইলে $A_v = \beta\frac{R_L}{R_i}$ এবং ক্ষমতা লাভ চাইলে $A_p = \beta^2\frac{R_L}{R_i}$।
- **লেখচিত্র ও একক:** ডায়োডের $I\text{–}V$ লেখচিত্র **অরৈখিক (Non-ohmic)**; আর $\beta, A_v, A_p$ তিনটিই সমজাতীয় রাশির অনুপাত বলে **এককহীন**।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- $\Delta I = 400\,\text{mA}$-কে অ্যাম্পিয়ারে না নিয়ে সরাসরি $\frac{0.1}{400} = 0.00025\,\Omega$ দাগানো সবচেয়ে বড় একক ফাঁদ! সবসময় $\text{mA}$ দেখলেই লবে $\mathbf{\times 1000}$ বসাবে। আর ক্ষমতা লাভে $\beta$-এর ওপর বর্গ ($\beta^2$) দিতে ভুলবে না!

---

## Chapter 7: ভেক্টর (Vector) — `src/data/ch7_vector.ts`

- **Paper:** ১ম পত্র, অধ্যায় ২
- **Exam Highlight:** জবি (২৫-২৬, ২৪-২৫) + কৃষি কমন টপিক
- **Types Count:** 5

### Type #1 (ID: 35) — স্কেলার (ডট) ও ভেক্টর (ক্রস) গুণন এবং একক ভেক্টর

- **File:** `src/data/ch7_vector.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26, 24-25 S1 (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[35-1] একক ভেক্টর ও ডট গুণন ($\vec{A}\cdot\hat{A} = |\vec{A}|$)**
   - **Formula:** $\begin{gathered} \hat{A} = \dfrac{\vec{A}}{|\vec{A}|}, \quad \vec{A}\cdot\hat{A} = |\vec{A}| \\[4pt] \vec{A}\cdot\vec{B} = A_xB_x + A_yB_y + A_zB_z = AB\cos\theta \end{gathered}$
   - **Sub-note:** যেকোনো ভেক্টর ও তার একক ভেক্টরের ডট গুণফল = ভেক্টরটির মান [JnU A 25-26]!
2. **[35-2] লম্ব ও সমান্তরাল হওয়ার শর্ত**
   - **Formula:** $\begin{gathered} \text{লম্ব: } \vec{A}\cdot\vec{B} = 0 \\[4pt] \text{সমান্তরাল: } \vec{A}\times\vec{B} = \vec{0} \iff \dfrac{A_x}{B_x}=\dfrac{A_y}{B_y}=\dfrac{A_z}{B_z} \end{gathered}$
   - **Sub-note:** অজানা $m$ বের করতে লম্ব বললে $\vec{A}\cdot\vec{B}=0$, সমান্তরাল বললে সহগের অনুপাত সমান!
3. **[35-3] আয়ত একক ভেক্টরের চক্রাকার ক্রস গুণন**
   - **Formula:** $\begin{gathered} \hat{i}\times\hat{j}=\hat{k}, \quad \hat{j}\times\hat{k}=\hat{i}, \quad \hat{k}\times\hat{i}=\hat{j} \\[4pt] \hat{i}\times\hat{i}=\vec{0}, \quad |\vec{A}\cdot\vec{B}|=|\vec{A}\times\vec{B}| \Rightarrow \theta=45^\circ \end{gathered}$
   - **Sub-note:** উল্টো চক্রে ঋণাত্মক ($\hat{i}\times\hat{k}=-\hat{j}$) [JnU A 24-25 S1]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $\vec{A}\cdot\hat{A} = |\vec{A}|$! লম্ব হলে ডট গুণফল $= 0$, সমান্তরাল হলে $\frac{A_x}{B_x}=\frac{A_y}{B_y}=\frac{A_z}{B_z}$! চক্র: $\hat{i}\to\hat{j}\to\hat{k}$ ($+$), উল্টো ($-$), তাই $\hat{i}\times(\hat{i}\times\hat{j}) = \hat{i}\times\hat{k} = -\hat{j}$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো ভেক্টর $\vec{r}$ ও তার নিজের একক ভেক্টর $\hat{r}$-এর স্কেলার গুণফল চাইলে দীর্ঘ হিসাব না করে সরাসরি $|\vec{r}| = \sqrt{x^2+y^2+z^2}$ বসাবে।
- দুটি ভেক্টর **পরস্পর লম্ব** বলে অজানা মান ($m$ বা $a$) চাইলে সরাসরি $A_xB_x + A_yB_y + A_zB_z = 0$ সমীকরণ লিখবে।
- দুটি ভেক্টর **সমান্তরাল** হলে নির্ণায়ক না ভেঙে সহগগুলোর অনুপাত $\frac{A_x}{B_x} = \frac{A_y}{B_y} = \frac{A_z}{B_z}$ সমান করলেই ৫ সেকেন্ডে উত্তর।
- একাধিক ক্রস গুণন যেমন $\hat{i}\times(\hat{i}\times\hat{j})$ থাকলে আগে ব্র্যাকেটের ভেতরের অংশ ($\hat{i}\times\hat{j}=\hat{k}$) বের করে তারপর বাইরের গুণন করবে।
- যদি $|\vec{A}\cdot\vec{B}| = |\vec{A}\times\vec{B}|$ হয় তবে $\cos\theta = \sin\theta \implies \tan\theta = 1 \implies \theta = 45^\circ$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- ক্রস গুণন বিনিময় বিধি মানে না ($\hat{i}\times\hat{k} = -\hat{j}$, $+\hat{j}$ নয়!), আর ব্র্যাকেটের অবস্থান বদলালে উত্তর বদলে যায়: $(\hat{i}\times\hat{i})\times\hat{j} = \vec{0}$ কিন্তু $\hat{i}\times(\hat{i}\times\hat{j}) = -\hat{j}$!

### Type #2 (ID: 36) — ভেক্টরের লব্ধি ($R$), সর্বোচ্চ-সর্বনিম্ন লব্ধি ও কোণ শর্টকাট

- **File:** `src/data/ch7_vector.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[36-1] সামান্তরিক সূত্র ও সমান ভেক্টরের শর্টকাট**
   - **Formula:** $\begin{gathered} R = \sqrt{P^2 + Q^2 + 2PQ\cos\alpha} \\[4pt] P=Q \implies R = 2P\cos\left(\dfrac{\alpha}{2}\right) \end{gathered}$
   - **Sub-note:** $P=Q=R$ হলে কোনো হিসাব ছাড়াই $\alpha = 120^\circ$!
2. **[36-2] সর্বোচ্চ-সর্বনিম্ন লব্ধি ও সম্ভাব্য সীমা**
   - **Formula:** $\begin{gathered} R_{\max} = P+Q, \quad R_{\min} = |P-Q| \\[4pt] P = \dfrac{R_{\max}+R_{\min}}{2}, \quad Q = \dfrac{R_{\max}-R_{\min}}{2} \end{gathered}$
   - **Sub-note:** যেকোনো লব্ধি অবশ্যই $|P-Q| \le R \le P+Q$ সীমার ভেতরে থাকতে হবে!
3. **[36-3] লব্ধির দিক ও লম্ব লব্ধির শর্ত**
   - **Formula:** $\begin{gathered} \tan\theta = \dfrac{Q\sin\alpha}{P + Q\cos\alpha} \\[4pt] R \perp P \;(\theta=90^\circ) \implies \cos\alpha = -\dfrac{P}{Q} \end{gathered}$
   - **Sub-note:** সমান ভেক্টরের ($P=Q$) লব্ধি মধ্যবর্তী কোণকে সমদ্বিখণ্ডিত করে ($\theta = \alpha/2$)

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> সমান মানের দুটি ভেক্টর ($P=Q$) হলে $R = 2P\cos(\alpha/2)$ — মুখস্থ টেবিল: $0^\circ \to 2P$, $60^\circ \to \sqrt{3}P$, $90^\circ \to \sqrt{2}P$, $120^\circ \to P$, $180^\circ \to 0$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- দুটি সমান মানের ভেক্টর ($P = Q$) দেওয়া থাকলে বড় বর্গমূলে না গিয়ে সরাসরি $0^\circ \to 2P, \; 60^\circ \to \sqrt{3}P, \; 90^\circ \to \sqrt{2}P, \; 120^\circ \to P, \; 180^\circ \to 0$ টেবিল ব্যবহার করবে।
- সর্বোচ্চ ও সর্বনিম্ন লব্ধি দেওয়া থাকলে যোগ করে ২ দিয়ে ভাগ করলে বড় ভেক্টর ($P$) এবং বিয়োগ করে ২ দিয়ে ভাগ করলে ছোট ভেক্টর ($Q$) মিলবে।
- নিচের কোন মানটি লব্ধি হতে পারে না—এমন প্রশ্নে $|P-Q|$ ও $P+Q$ সীমার বাইরের অপশনটি বেছে নেবে।
- লব্ধি ক্ষুদ্রতর ভেক্টর $P$-এর সাথে লম্ব ($\theta=90^\circ$) হলে হর শূন্য হয়: $P+Q\cos\alpha = 0 \implies \cos\alpha = -\frac{P}{Q}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- $P = Q = R$ হলে মধ্যবর্তী কোণ $60^\circ$ নয়, **$120^\circ$**! কারণ $2P\cos(120^\circ/2) = 2P\cos 60^\circ = P$। আর $\tan\theta$ সূত্রে যার সাথে কোণ চাওয়া হয়েছে, সেই ভেক্টর ($P$) নিচে একা বসে!

### Type #3 (ID: 37) — নদী-নৌকা (ন্যূনতম সময় বনাম দূরত্ব) ও বৃষ্টি-ছাতা আপেক্ষিক বেগ

- **File:** `src/data/ch7_vector.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[37-1] ন্যূনতম সময়ে নদী পার (Shortest Time)**
   - **Formula:** $\begin{gathered} \alpha = 90^\circ, \quad t_{\min} = \dfrac{d}{v} \\[4pt] \text{পার্শ্ব সরণ (Drift): } x = u \cdot t_{\min} = \dfrac{ud}{v} \end{gathered}$
   - **Sub-note:** ন্যূনতম সময়ের ক্ষেত্রে স্রোতের বেগ $u$-এর ওপর সময় $t_{\min}$ নির্ভর করে না!
2. **[37-2] ন্যূনতম দূরত্বে (সোজাসুজি) নদী পার**
   - **Formula:** $\begin{gathered} \cos\alpha = -\dfrac{u}{v} \;(v > u \text{ শর্ত}) \\[4pt] t = \dfrac{d}{\sqrt{v^2 - u^2}} \end{gathered}$
   - **Sub-note:** $u = \frac{v}{2} \Rightarrow \alpha = 120^\circ$, $u = \frac{v}{\sqrt{2}} \Rightarrow \alpha = 135^\circ$!
3. **[37-3] বৃষ্টি-ছাতা ও আপেক্ষিক বেগ**
   - **Formula:** $\begin{gathered} \tan\theta = \dfrac{v_{\text{man}}}{v_{\text{rain}}} \;(\text{উলম্বের সাথে}) \\[4pt] v_{\text{rel}} = \sqrt{v_{\text{rain}}^2 + v_{\text{man}}^2} \end{gathered}$
   - **Sub-note:** বিপরীতমুখী দুটি গাড়ির আপেক্ষিক বেগ $v_1 + v_2$, একইমুখী হলে $|v_1 - v_2|$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> ন্যূনতম সময়: স্রোতের সাথে $90^\circ$ কোণে ($t_{\min}=d/v$); ন্যূনতম দূরত্ব (সোজাসুজি): $\cos\alpha = -u/v$ (যেমন $u = v/2 \Rightarrow \alpha = 120^\circ$!), সময় $t = \frac{d}{\sqrt{v^2-u^2}}$; ছাতা $\tan\theta = \frac{v_{\text{man}}}{v_{\text{rain}}}$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- প্রশ্নে **"ন্যূনতম সময়ে"** নদী পার হতে বললে স্রোতের সাথে কোণ সর্বদা $\alpha = 90^\circ$, সময় $t_{\min} = d/v$ এবং পার্শ্ব সরণ $x = u \cdot t_{\min}$।
- প্রশ্নে **"ন্যূনতম দূরত্বে"** বা **"ঠিক সোজাসুজি অপর পাড়ে"** পৌঁছাতে বললে স্রোতের অনুভূমিক উপাংশ কাটতে হবে: $u + v\cos\alpha = 0 \implies \cos\alpha = -u/v$ (শর্ত: নৌকার বেগ $v >$ স্রোতের বেগ $u$)।
- বৃষ্টি খাড়া নিচে পড়ার সময় হাঁটতে বা সাইকেল চালাতে গেলে **উলম্বের সাথে** ছাতা ধরার কোণ $\tan\theta = \frac{v_{\text{man}}}{v_{\text{rain}}}$।
- সব বেগ একই এককে ($\text{m s}^{-1}$ বা $\text{km h}^{-1}$) রেখে অনুপাত নেবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- **"ন্যূনতম সময়"** ($90^\circ$, এতে নৌকা ভাটিতে ভেসে যায়) আর **"ন্যূনতম দূরত্ব / সোজাসুজি"** ($\alpha > 90^\circ$, $\cos\alpha = -u/v$)—এই দুটি শব্দ প্রশ্নে খুব মন দিয়ে পড়বে! আর ছাতার কোণে উলম্বের সাথে বললে $\frac{v_{\text{man}}}{v_{\text{rain}}}$ (অনুভূমিকের সাথে বললে উল্টে যায়)।

### Type #4 (ID: 38) — লম্ব অভিক্ষেপ (Projection), সামান্তরিক-ত্রিভুজের ক্ষেত্রফল ও উপাংশ

- **File:** `src/data/ch7_vector.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[38-1] লম্ব অভিক্ষেপ (Scalar Projection)**
   - **Formula:** $\begin{gathered} \vec{B}\text{-এর ওপর } \vec{A}\text{-এর অভিক্ষেপ} = A\cos\theta = \dfrac{\vec{A}\cdot\vec{B}}{|\vec{B}|} \\[4pt] \vec{A}\text{-এর ওপর } \vec{B}\text{-এর অভিক্ষেপ} = \dfrac{\vec{A}\cdot\vec{B}}{|\vec{A}|} \end{gathered}$
   - **Sub-note:** সহজ মন্ত্র: "যার ওপর (on/along), তার মান ($|\cdot|$) হরে বসবে!"
2. **[38-2] সামান্তরিক ও ত্রিভুজের ক্ষেত্রফল**
   - **Formula:** $\begin{gathered} \text{সন্নিহিত বাহু } \vec{A},\vec{B} \Rightarrow \text{সামান্তরিক} = |\vec{A}\times\vec{B}| = AB\sin\theta \\[4pt] \text{ত্রিভুজ} = \dfrac{1}{2}|\vec{A}\times\vec{B}|, \quad \text{কর্ণ } \vec{d}_1,\vec{d}_2 \Rightarrow \text{সামান্তরিক} = \dfrac{1}{2}|\vec{d}_1\times\vec{d}_2| \end{gathered}$
   - **Sub-note:** বাহু দিলে $|\vec{A}\times\vec{B}|$, কিন্তু কর্ণ দিলে সামনে $\frac{1}{2}$ বসে!
3. **[38-3] অক্ষের সাথে কোণ ও উপাংশ বিভাজন**
   - **Formula:** $\begin{gathered} F_x = F\cos\theta, \quad F_y = F\sin\theta \\[4pt] \cos\theta_x = \dfrac{A_x}{|\vec{A}|} \end{gathered}$
   - **Sub-note:** $X$-অক্ষের ($\hat{i}$) ওপর $\vec{A}$-এর অভিক্ষেপ = শুধু $A_x$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> যার ওপর অভিক্ষেপ, তার মান নিচে! $\vec{B}$-এর ওপর $\vec{A}$-এর অভিক্ষেপ $= \frac{\vec{A}\cdot\vec{B}}{|\vec{B}|}$; সামান্তরিকের ক্ষেত্রফল $= |\vec{A}\times\vec{B}|$, ত্রিভুজ $= \frac{1}{2}|\vec{A}\times\vec{B}|$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- এক ভেক্টরের ওপর অন্য ভেক্টরের **লম্ব অভিক্ষেপ** চাইলে ডট গুণফলকে সবসময় *"যার ওপর"* অভিক্ষেপ বলা হয়েছে তার মান দিয়ে ভাগ করবে।
- সামান্তরিকের দুটি **সন্নিহিত বাহু** দেওয়া থাকলে ক্ষেত্রফল $= |\vec{A}\times\vec{B}|$; আর দুটি **কর্ণ** দেওয়া থাকলে বা **ত্রিভুজের** ক্ষেত্রফল চাইলে $\frac{1}{2}|\vec{A}\times\vec{B}|$।
- $X$-অক্ষের সাথে কোনো ভেক্টর $\vec{A}$-এর কোণ চাইলে $\cos\theta_x = \frac{A_x}{|\vec{A}|}$ বসাবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- অভিক্ষেপের প্রশ্নে লবে ডট গুণফল ঠিক করলেও অনেকেই হরে ভুল ভেক্টরের মান বসিয়ে দেয়! মনে রাখবে: **যার ওপর অভিক্ষেপ**, তার মান নিচে বসবে। আর সামান্তরিকের **কর্ণ** দেওয়া থাকলে $\frac{1}{2}$ গুণ করতে ভুলবে না!

### Type #5 (ID: 39) — ভেক্টর ক্যালকুলাস — গ্রেডিয়েন্ট, ডাইভারজেন্স ও কার্ল

- **File:** `src/data/ch7_vector.ts` | **Tier:** `medium` | **Focus:** `jnu` | **Tags:** JnU A (MCQ), ভেক্টর অপারেটর কমন কনসেপ্ট

#### Formula Boxes (`formulas`)
1. **[39-1] নাবলা ($\nabla$) অপারেটর ও গ্রেডিয়েন্ট**
   - **Formula:** $\begin{gathered} \vec{\nabla} = \hat{i}\dfrac{\partial}{\partial x} + \hat{j}\dfrac{\partial}{\partial y} + \hat{k}\dfrac{\partial}{\partial z} \\[4pt] \text{grad}\,\phi = \vec{\nabla}\phi \;(\text{স্কেলার} \to \text{ভেক্টর}) \end{gathered}$
   - **Sub-note:** গ্রেডিয়েন্ট স্কেলার ক্ষেত্রের সর্বোচ্চ পরিবর্তনের হার ও দিক নির্দেশ করে
2. **[39-2] ডাইভারজেন্স ও সলিনয়ডাল শর্ত**
   - **Formula:** $\begin{gathered} \text{div}\,\vec{V} = \vec{\nabla}\cdot\vec{V} = \dfrac{\partial V_x}{\partial x}+\dfrac{\partial V_y}{\partial y}+\dfrac{\partial V_z}{\partial z} \\[4pt] \vec{\nabla}\cdot\vec{V} = 0 \iff \text{সলিনয়ডাল (অসংকোচনীয়)} \\[4pt] \vec{\nabla}\cdot\vec{r} = 3 \end{gathered}$
   - **Sub-note:** $\vec{\nabla}\cdot\vec{V}$ একটি **স্কেলার** রাশি; $>0$ হলে প্রসারণ, $<0$ হলে সংকোচন
3. **[39-3] কার্ল ও অঘূর্ণনশীল / সংরক্ষণশীল শর্ত**
   - **Formula:** $\begin{gathered} \text{curl}\,\vec{V} = \vec{\nabla}\times\vec{V} \;(\text{ভেক্টর রাশি}) \\[4pt] \vec{\nabla}\times\vec{V} = \vec{0} \iff \text{অঘূর্ণনশীল ও সংরক্ষণশীল} \\[4pt] \vec{\nabla}\times\vec{r} = \vec{0}, \quad \vec{\nabla}\times(\vec{\nabla}\phi) = \vec{0} \end{gathered}$
   - **Sub-note:** অবস্থান ভেক্টর $\vec{r}=x\hat{i}+y\hat{j}+z\hat{k}$-এর ডাইভারজেন্স $3$ এবং কার্ল $\vec{0}$!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> গ্রেডিয়েন্ট ($\nabla\phi$): স্কেলার $\to$ ভেক্টর; ডাইভারজেন্স ($\nabla\cdot\vec{V}=0$): **সলিনয়ডাল** (অসংকোচনীয়); কার্ল ($\nabla\times\vec{V}=\vec{0}$): **অঘূর্ণনশীল ও সংরক্ষণশীল**!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো ভেক্টর ক্ষেত্র **সলিনয়ডাল (Solenoidal)** বা অসংকোচনীয় বলে অজানা ধ্রুবক চাইলে $\frac{\partial V_x}{\partial x} + \frac{\partial V_y}{\partial y} + \frac{\partial V_z}{\partial z} = 0$ বসাবে।
- **অঘূর্ণনশীল (Irrotational)** বা **সংরক্ষণশীল (Conservative)** বললে শর্ত হলো কার্ল শূন্য ($\vec{\nabla}\times\vec{V} = \vec{0}$)।
- আংশিক অন্তরীকরণে $\frac{\partial}{\partial x}$ করার সময় $y$ ও $z$-কে ধ্রুবক ধরে নেবে।
- ভেক্টর অভেদ মনে রাখবে: $\vec{\nabla}\cdot\vec{r} = 3$, $\vec{\nabla}\times\vec{r} = \vec{0}$, এবং $\vec{\nabla}\times(\vec{\nabla}\phi) = \vec{0}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- ডাইভারজেন্স শূন্য = **সলিনয়ডাল** আর কার্ল শূন্য = **অঘূর্ণনশীল/সংরক্ষণশীল**—এই দুটি কখনোই গুলিয়ে ফেলবে না! আরেকটি কমন ফাঁদ: ডাইভারজেন্সের ফলাফল একটি **স্কেলার** রাশি, কিন্তু গ্রেডিয়েন্ট ও কার্ল উভয়ই **ভেক্টর** রাশি।

---

## Chapter 8: নিউটনীয় বলবিদ্যা (Newtonian Mechanics) — `src/data/ch8_newtonian_mechanics.ts`

- **Paper:** ১ম পত্র, অধ্যায় ৪
- **Exam Highlight:** জবি (২৫-২৬, ২৪-২৫) + কৃষি (২৪-২৫, ২১-২২)
- **Types Count:** 6

### Type #1 (ID: 40) — নিউটনের গতিসূত্র, ৩ডি ভেক্টর বল থেকে ত্বরণ ও বলের ঘাত

- **File:** `src/data/ch8_newtonian_mechanics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26 (MCQ), AGRI GST 24-25 (MCQ)

#### Formula Boxes (`formulas`)
1. **[40-1] নিউটনের ২য় সূত্র ও ৩ডি ভেক্টর বলের ত্বরণ**
   - **Formula:** $\begin{gathered} \vec{F} = m\vec{a} \implies a = \dfrac{|\vec{F}|}{m} \\[4pt] |\vec{F}| = \sqrt{F_x^2 + F_y^2 + F_z^2} \end{gathered}$
   - **Sub-note:** ট্রিপলেট $(2,3,6)\to 7$: $m=7\,\text{kg}$ হলে $a = 7/7 = 1\,\text{m s}^{-2}$ [AGRI GST 24-25]!
2. **[40-2] নিউটনের ১ম সূত্র ও সাম্যাবস্থা**
   - **Formula:** $\begin{gathered} \sum \vec{F} = \vec{0} \implies \vec{a} = \vec{0} \\[4pt] (\vec{v} = \text{ধ্রুবক বা } 0) \end{gathered}$
   - **Sub-note:** বাহ্যিক বলের লব্ধি শূন্য হলে ত্বরণ শূন্য [JnU A 25-26]! ১ম সূত্র জড়তা ও বলের গুণগত সংজ্ঞা দেয়
3. **[40-3] বলের ঘাত ($J$) ও ভরবেগের পরিবর্তন**
   - **Formula:** $\begin{gathered} J = F\Delta t = \Delta p = m(v - u) \\[4pt] \text{একক: } \text{N}\cdot\text{s} = \text{kg m s}^{-1}, \; [MLT^{-1}] \end{gathered}$
   - **Sub-note:** $F$–$t$ লেখচিত্রের ক্ষেত্রফল = বলের ঘাত; দেয়ালে ধাক্কা খেয়ে ফিরলে $|\Delta p| = 2mv$!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> লব্ধি বল $F=0 \Rightarrow a=0$ (সমবেগ বা স্থির)! ৩ডি ট্রিপলেট মনে রাখো: $(2,3,6)\to 7$, $(1,2,2)\to 3$, $(2,4,4)\to 6$, $(3,4,12)\to 13$, তাই $a = |\vec{F}|/m$ এক সেকেন্ডে!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো বস্তুর ভর $m$ এবং প্রযুক্ত ভেক্টর বল $\vec{F} = F_x\hat{i}+F_y\hat{j}+F_z\hat{k}$ দিয়ে ত্বরণের মান চাইলে আগে $|\vec{F}|$ বের করে $m$ দিয়ে ভাগ করবে।
- প্রযুক্ত বাহ্যিক বলের লব্ধি শূন্য ($\sum\vec{F}=0$) বললে বস্তু স্থির থাকতে পারে অথবা সমবেগে চলতে পারে—উভয় ক্ষেত্রেই ত্বরণ $\vec{a}=0$।
- অল্প সময় $\Delta t$-এ বড় বল $F$ ক্রিয়া করলে বলের ঘাত $J = F\Delta t = m(v-u)$।
- দেয়ালে লম্বভাবে ধাক্কা খেয়ে একই বেগে ফিরে এলে বেগের দিক উল্টে যায় বলে $|\Delta p| = m(v - (-v)) = 2mv$ (ভুলেও $0$ বলবে না!)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- লব্ধি বল শূন্য হলে বস্তু **সর্বদা স্থির** থাকে—এটা ভুল! বস্তু সমবেগেও চলতে পারে, তাই নিশ্চিত সত্য হলো **$\vec{a}=0$**। আর বল দেয়ালে ধাক্কা খেয়ে একই বেগে ফিরলে ভরবেগের পরিবর্তন $0$ নয়, **$2mv$**!

### Type #2 (ID: 41) — কৌণিক বেগ ($\omega$), ঘড়ির কাঁটার অনুপাত ও রৈখিক-কৌণিক সম্পর্ক

- **File:** `src/data/ch8_newtonian_mechanics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 21-22 (৩টি MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[41-1] কৌণিক বেগ ($\omega$) ও rpm শর্টকাট**
   - **Formula:** $\begin{gathered} \omega = \dfrac{2\pi}{T} = 2\pi f = \dfrac{\pi N}{30}\,\text{rad s}^{-1} \\[4pt] \text{মাত্রা: } [T^{-1}], \quad \alpha = \dfrac{\omega - \omega_0}{t} \end{gathered}$
   - **Sub-note:** মিনিটে $30$ বার ঘুরলে $\omega = \frac{30\pi}{30} = \pi\,\text{rad s}^{-1}$ [AGRI GST 21-22]!
2. **[41-2] ঘড়ির কাঁটার কৌণিক বেগের অনুপাত**
   - **Formula:** $\begin{gathered} T_s = 60\,\text{s}, \; T_m = 3600\,\text{s}, \; T_h = 43200\,\text{s} \\[4pt] \omega_s : \omega_m : \omega_h = 720 : 60 : 1 \end{gathered}$
   - **Sub-note:** মিনিট : ঘণ্টা $= 12 : 1$, সেকেন্ড : মিনিট $= 60 : 1$ [AGRI GST 21-22]!
3. **[41-3] রৈখিক ও কৌণিক রাশির সম্পর্ক**
   - **Formula:** $\begin{gathered} v = \omega r \;(\vec{v} = \vec{\omega}\times\vec{r}) \\[4pt] a = \alpha r \implies r = \dfrac{a}{\alpha} \end{gathered}$
   - **Sub-note:** ভেক্টর ক্রম $\vec{\omega}\times\vec{r}$ (উল্টো $\vec{r}\times\vec{\omega}$ নয়!) [AGRI GST 21-22]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> মিনিটে $N$ বার ঘুরলে $\omega = \frac{\pi N}{30}\,\text{rad s}^{-1}$ (যেমন $30\text{ rpm} \to \pi$)! ঘড়ির সেকেন্ড : মিনিট : ঘণ্টা কাঁটার $\omega$ অনুপাত $= 720 : 60 : 1$! রৈখিক = কৌণিক $\times r$ ($v=\omega r, \; a=\alpha r$)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- মিনিটে ঘূর্ণনসংখ্যা ($N\text{ rpm}$) দেওয়া থাকলে ৬০ দিয়ে ভাগ না করেই সরাসরি $\omega = \frac{\pi N}{30}\,\text{rad s}^{-1}$ বসাবে।
- ঘড়ির কাঁটার কৌণিক বেগ বা অনুপাত চাইলে মনে রাখবে: সেকেন্ড কাঁটা $\frac{\pi}{30}\,\text{rad s}^{-1}$, অনুপাত $\omega_s : \omega_m : \omega_h = 720 : 60 : 1$।
- রৈখিক ত্বরণ ($a$) ও কৌণিক ত্বরণ ($\alpha$) দিয়ে ব্যাসার্ধ চাইলে $r = a/\alpha$।
- কৌণিক বেগের একক $\text{rad s}^{-1}$ এবং যেহেতু রেডিয়ান মাত্রাহীন, তাই এর মাত্রা শুধু $[T^{-1}]$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- ঘড়ির কাঁটার অনুপাতে ঘণ্টা কাঁটার পর্যায়কাল ২৪ ঘণ্টা নয়, **১২ ঘণ্টা**! তাই অনুপাত $1440:60:1$ নয়, **$720:60:1$**। আর ভেক্টর রূপে $\vec{v} = \vec{\omega}\times\vec{r}$ হবে, $\vec{r}\times\vec{\omega}$ নয়!

### Type #3 (ID: 42) — কেন্দ্রমুখী ত্বরণ-বল ও রাস্তার ব্যাংকিং কোণ

- **File:** `src/data/ch8_newtonian_mechanics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 24-25 S1 (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[42-1] কেন্দ্রমুখী ত্বরণ ($a_c$) ও কেন্দ্রমুখী বল ($F_c$)**
   - **Formula:** $\begin{gathered} a_c = \dfrac{v^2}{r} = \omega^2 r \\[4pt] F_c = \dfrac{mv^2}{r} = m\omega^2 r \end{gathered}$
   - **Sub-note:** কেন্দ্রমুখী বল বেগের লম্ব হওয়ায় এর দ্বারা কৃতকাজ সর্বদা $0$ [JnU A 24-25 S1]!
2. **[42-2] রাস্তার ব্যাংকিং কোণ ($\theta$) ও উচ্চতা ($h$)**
   - **Formula:** $\begin{gathered} \tan\theta = \dfrac{v^2}{rg} \\[4pt] \sin\theta \approx \tan\theta = \dfrac{h}{d} \implies h = \dfrac{v^2 d}{rg} \end{gathered}$
   - **Sub-note:** ব্যাংকিং কোণ $\theta$ কেবল $v, r, g$-এর ওপর নির্ভর করে—গাড়ির ভর $m$-এর ওপর নয়!
3. **[42-3] সমতল বাঁকে ঘর্ষণজনিত সর্বোচ্চ নিরাপদ বেগ**
   - **Formula:** $v_{\max} = \sqrt{\mu r g}$
   - **Sub-note:** এখানেও সর্বোচ্চ নিরাপদ বেগ গাড়ির ভর $m$-নিরপেক্ষ

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $a_c = \frac{v^2}{r} = \omega^2 r$, $F_c = \frac{mv^2}{r}$; রাস্তার ব্যাংকিং $\tan\theta = \frac{v^2}{rg} = \frac{h}{d}$ — ব্যাংকিং কোণ গাড়ির ভরের ($m$) ওপর নির্ভর করে না!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- বৃত্তাকার পথে ঘূর্ণনের কেন্দ্রমুখী ত্বরণ চাইলে $a_c = v^2/r$ বা $\omega^2 r$, আর কেন্দ্রমুখী বল চাইলে $m$ দিয়ে গুণ করবে।
- রাস্তার ব্যাংকিং কোণ $\theta$ বা বাইরের প্রান্তের উচ্চতা $h$ চাইলে $\tan\theta = \frac{v^2}{rg} = \frac{h}{d}$ বসাবে ($d$ = রাস্তার প্রস্থ)।
- সমতল রাস্তায় ঘর্ষণ গুণাঙ্ক $\mu$ দিয়ে সর্বোচ্চ নিরাপদ বেগ চাইলে $v_{\max} = \sqrt{\mu r g}$।
- বেগ $v$ দ্বিগুণ হলে $F_c$ এবং $\tan\theta$ উভয়ই $2^2 = 4$ গুণ হয়।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- গাড়ির ভর দ্বিগুণ হলে ব্যাংকিং কোণ দ্বিগুণ হবে—এটা বড় ফাঁদ! $\tan\theta = \frac{v^2}{rg}$ সূত্রে ভর $m$ নেই, তাই **ব্যাংকিং কোণ ভর-নিরপেক্ষ**। আর কেন্দ্রমুখী বল দ্বারা কৃতকাজ সর্বদা **$0$**!

### Type #4 (ID: 43) — জড়তার ভ্রামক ($I$), চক্রগতির ব্যাসার্ধ ($K$) ও অক্ষ উপপাদ্য

- **File:** `src/data/ch8_newtonian_mechanics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST 22-23 (MCQ)

#### Formula Boxes (`formulas`)
1. **[43-1] জনপ্রিয় বস্তুর জড়তার ভ্রামক ($I$)**
   - **Formula:** $\begin{gathered} \text{দণ্ড (মাঝে): } \dfrac{1}{12}Ml^2, \quad \text{দণ্ড (প্রান্তে): } \dfrac{1}{3}Ml^2 \\[4pt] \text{রিং: } MR^2, \quad \text{চাকতি/সিলিন্ডার: } \dfrac{1}{2}MR^2 \\[4pt] \text{নিরেট গোলক: } \dfrac{2}{5}MR^2, \quad \text{ফাঁপা গোলক: } \dfrac{2}{3}MR^2 \end{gathered}$
   - **Sub-note:** একক $\text{kg m}^2$, মাত্রা $[ML^2]$ [AGRI GST 22-23]!
2. **[43-2] চক্রগতির ব্যাসার্ধ ($K$)**
   - **Formula:** $\begin{gathered} I = MK^2 \implies K = \sqrt{\dfrac{I}{M}} \\[4pt] \text{দণ্ড (প্রান্তে): } \dfrac{l}{\sqrt{3}}, \quad \text{চাকতি: } \dfrac{R}{\sqrt{2}} \end{gathered}$
   - **Sub-note:** $I$-এর সূত্র থেকে $M$ বাদ দিয়ে বর্গমূল করলেই $K$ মিলে যাবে!
3. **[43-3] সমান্তরাল ও লম্ব অক্ষ উপপাদ্য**
   - **Formula:** $\begin{gathered} \text{সমান্তরাল অক্ষ: } I = I_{\text{cm}} + Md^2 \\[4pt] \text{লম্ব অক্ষ (শুধু পাতলা পাত): } I_z = I_x + I_y \end{gathered}$
   - **Sub-note:** নিরেট গোলকের স্পর্শকের সাপেক্ষে $I = \frac{2}{5}MR^2 + MR^2 = \frac{7}{5}MR^2$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> চক্রগতির ব্যাসার্ধ $K = \sqrt{I/M}$! সরু দণ্ড: প্রান্তে $\frac{1}{3}Ml^2$, মাঝে $\frac{1}{12}Ml^2$; রিং $MR^2$, চাকতি/সিলিন্ডার $\frac{1}{2}MR^2$, নিরেট গোলক $\frac{2}{5}MR^2$, ফাঁপা গোলক $\frac{2}{3}MR^2$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো বস্তুর জড়তার ভ্রামক $I$ দিয়ে চক্রগতির ব্যাসার্ধ চাইলে $K = \sqrt{I/M}$ — অর্থাৎ $I$-এর সূত্র থেকে $M$ বাদ দিয়ে বর্গমূল নেবে।
- সরু দণ্ডের অক্ষ **মাঝে** ($\frac{1}{12}Ml^2$) নাকি **এক প্রান্তে** ($\frac{1}{3}Ml^2$) বলা আছে তা ভালো করে দেখবে।
- সমান্তরাল অক্ষ উপপাদ্য ($I = I_{\text{cm}} + Md^2$) সব ত্রিমাত্রিক ও দ্বিমাত্রিক বস্তুতে চলে, কিন্তু লম্ব অক্ষ উপপাদ্য ($I_z = I_x + I_y$) কেবল **দ্বিমাত্রিক পাতলা পাতের (Lamina)** জন্য প্রযোজ্য।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- নিরেট গোলক ($\frac{2}{5}MR^2$) আর ফাঁপা গোলক ($\frac{2}{3}MR^2$) উল্টে ফেলবে না—ফাঁপা গোলকে সব ভর বাইরের পৃষ্ঠে থাকে বলে এর $I$ বেশি ($\frac{2}{3} > \frac{2}{5}$)! আর লম্ব অক্ষ উপপাদ্য নিরেট গোলকে প্রযোজ্য নয়, শুধু পাতলা পাতে প্রযোজ্য।

### Type #5 (ID: 44) — টর্ক ($\tau$), কৌণিক ভরবেগ ($L$) ও ঘূর্ণন গতিশক্তি

- **File:** `src/data/ch8_newtonian_mechanics.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[44-1] টর্ক ($\tau$) ও কৌণিক ভরবেগের পরিবর্তনের হার**
   - **Formula:** $\begin{gathered} \vec{\tau} = \vec{r}\times\vec{F} = I\alpha = \dfrac{dL}{dt} \\[4pt] \tau = rF\sin\theta, \quad \text{মাত্রা: } [ML^2T^{-2}] \end{gathered}$
   - **Sub-note:** টর্কের মাত্রা কাজ ও শক্তির মাত্রার সমান ($[ML^2T^{-2}]$), কিন্তু টর্ক ভেক্টর!
2. **[44-2] কৌণিক ভরবেগ ($L$) ও সংরক্ষণ সূত্র**
   - **Formula:** $\begin{gathered} L = I\omega = mvr \;(\vec{L} = \vec{r}\times\vec{p}) \\[4pt] \tau = 0 \implies I_1\omega_1 = I_2\omega_2 \end{gathered}$
   - **Sub-note:** $L$-এর একক $\text{J}\cdot\text{s} = \text{kg m}^2\text{s}^{-1}$, মাত্রা $[ML^2T^{-1}]$ (প্ল্যাঙ্ক ধ্রুবক $h$-এর সমান!)
3. **[44-3] ঘূর্ণন গতিশক্তি ($E_r$)**
   - **Formula:** $E_r = \dfrac{1}{2}I\omega^2 = \dfrac{L^2}{2I}$
   - **Sub-note:** $L$ ধ্রুবক রেখে $I$ অর্ধেক হলে $\omega$ দ্বিগুণ ও $E_r$ দ্বিগুণ হয়!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $\vec{\tau} = \vec{r}\times\vec{F} = I\alpha$, $L = I\omega = mvr$, ঘূর্ণন গতিশক্তি $E_r = \frac{1}{2}I\omega^2 = \frac{L^2}{2I}$! একক: $L$-এর একক $\text{J}\cdot\text{s}$ (প্ল্যাঙ্ক ধ্রুবক $h$-এর সমান!)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- দূরত্ব $r$, বল $F$ ও কোণ $\theta$ দিয়ে টর্ক চাইলে $\tau = rF\sin\theta$ (ভেক্টর ক্রম $\vec{r}\times\vec{F}$); আর $I, \alpha$ দিলে $\tau = I\alpha$।
- বাহ্যিক টর্ক শূন্য ($\tau=0$) হলে কৌণিক ভরবেগ সংরক্ষিত থাকে: $I_1\omega_1 = I_2\omega_2$।
- কৌণিক ভরবেগ $L$-এর সাথে প্ল্যাঙ্ক ধ্রুবক $h$-এর একক ($\text{J}\cdot\text{s}$) ও মাত্রা ($[ML^2T^{-1}]$) হুবহু এক—এটি ভর্তি পরীক্ষায় খুব আসে।
- $\omega = 1\,\text{rad s}^{-1}$ (একক কৌণিক বেগ) হলে ঘূর্ণন গতিশক্তি $E_r = \frac{1}{2}I \implies I = 2E_r$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- টর্কের মাত্রা কাজের সমান হলেও টর্কের একক সাধারণত **$\text{N}\cdot\text{m}$** লেখা হয় (জুল নয়), আর কৌণিক ভরবেগের একক **$\text{J}\cdot\text{s}$** যা প্ল্যাঙ্ক ধ্রুবক $h$-এর সাথে মিলে যায়!

### Type #6 (ID: 45) — ভরবেগের সংরক্ষণ, বন্দুকের পশ্চাৎ বেগ ও সংঘর্ষ

- **File:** `src/data/ch8_newtonian_mechanics.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[45-1] বন্দুকের পশ্চাৎ বেগ ও রকেটের ধাক্কা**
   - **Formula:** $\begin{gathered} V = -\dfrac{mv}{M}, \quad \dfrac{E_{\text{bullet}}}{E_{\text{gun}}} = \dfrac{M}{m} \\[4pt] \text{রকেটের ধাক্কা: } F = v_r \dfrac{dm}{dt} \end{gathered}$
   - **Sub-note:** রকেট রৈখিক ভরবেগের সংরক্ষণ নীতিতে চলে; হালকা গুলির গতিশক্তি বন্দুকের চেয়ে $M/m$ গুণ বেশি!
2. **[45-2] স্থিতিস্থাপক বনাম অস্থিতিস্থাপক সংঘর্ষ**
   - **Formula:** $\begin{gathered} m_1u_1 + m_2u_2 = (m_1 + m_2)v \;(\text{মিলিত বেগ}) \\[4pt] \text{স্থিতিস্থাপক: } p \text{ ও } E_k \text{ উভয়ই সংরক্ষিত } (e = 1) \\[4pt] \text{অস্থিতিস্থাপক: } p \text{ সংরক্ষিত, } E_k \text{ কমে } (e = 0) \end{gathered}$
   - **Sub-note:** সমান ভরের ($m_1=m_2$) মুখোমুখি স্থিতিস্থাপক সংঘর্ষে বেগ অদলবদল হয়!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> পশ্চাৎ বেগ $V = -\frac{mv}{M}$; সমান ভরের স্থিতিস্থাপক সংঘর্ষে বেগ অদলবদল হয়; অস্থিতিস্থাপক সংঘর্ষে ভরবেগ সংরক্ষিত কিন্তু গতিশক্তি কমে!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- গুলি ও বন্দুকের ভরবেগ সমান ও বিপরীতমুখী ($MV + mv = 0$), তাই পশ্চাৎ বেগের মান $|V| = \frac{mv}{M}$ (গুলিকে অবশ্যই $\text{g}$ থেকে $\text{kg}$-এ নেবে!)।
- দুটি বস্তু সংঘর্ষের পর একত্রে মিলিত হয়ে চললে (সম্পূর্ণ অস্থিতিস্থাপক) মিলিত বেগ $v = \frac{m_1u_1 + m_2u_2}{m_1+m_2}$ (বিপরীতমুখী বেগে মাইনাস চিহ্ন দেবে)।
- প্রত্যয়নী গুণাঙ্ক (Coefficient of restitution) $e = 1$ হলে পূর্ণ স্থিতিস্থাপক এবং $e = 0$ হলে পূর্ণ অস্থিতিস্থাপক সংঘর্ষ।
- রকেটের গ্যাস নির্গমনের হার $\frac{dm}{dt}$ ও আপেক্ষিক বেগ $v_r$ দিয়ে ধাক্কা চাইলে $F = v_r\frac{dm}{dt}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- গুলির ভর প্রায়ই **গ্রামে ($\text{g}$)** আর বন্দুকের ভর **কেজিতে ($\text{kg}$)** দেওয়া থাকে—$1000$ দিয়ে ভাগ করতে ভুললে উত্তর $1000$ গুণ বড় হয়ে যাবে! আর অস্থিতিস্থাপক সংঘর্ষেও **ভরবেগ অবশ্যই সংরক্ষিত** থাকে, শুধু গতিশক্তি সংরক্ষিত থাকে না।

---

## Chapter 9: কাজ, শক্তি ও ক্ষমতা (Work, Energy & Power) — `src/data/ch9_work_energy_power.ts`

- **Paper:** ১ম পত্র, অধ্যায় ৫
- **Exam Highlight:** জবি (২৫-২৬, ২৪-২৫) + কৃষি (২৪-২৫, ২১-২২)
- **Types Count:** 5

### Type #1 (ID: 46) — পাম্প-মোটরের ক্ষমতা, কর্মদক্ষতা ($\eta$) ও কুয়া খালি করা

- **File:** `src/data/ch9_work_energy_power.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26, 24-25 S1 (MCQ), AGRI GST 24-25 (MCQ)

#### Formula Boxes (`formulas`)
1. **[46-1] ক্ষমতা ($P$) ও পাম্প-মোটরের কর্মদক্ষতা ($\eta$)**
   - **Formula:** $\begin{gathered} P = \dfrac{W}{t} = \dfrac{mgh}{t} = Fv \\[4pt] \eta = \dfrac{P_{\text{out}}}{P_{\text{in}}}\times 100\% \implies P_{\text{in}} = \dfrac{P_{\text{out}}}{\eta} \end{gathered}$
   - **Sub-note:** পাম্পের ইনপুট ক্ষমতা চাইলে $\eta$ (দশমিকে) দিয়ে **ভাগ** করবে [JnU A 25-26, 24-25 · AGRI GST 24-25]!
2. **[46-2] কুয়া খালি করার গড় উচ্চতা ($h_{\text{avg}}$)**
   - **Formula:** $\begin{gathered} \text{পূর্ণ কুয়া খালি করতে: } h_{\text{avg}} = \dfrac{0 + L}{2} = \dfrac{L}{2} \\[4pt] \text{অর্ধপূর্ণ কুয়া খালি করতে: } h_{\text{avg}} = \dfrac{L/2 + L}{2} = \dfrac{3L}{4} \end{gathered}$
   - **Sub-note:** ভারকেন্দ্রের সরণ $h_{\text{avg}}$ বসালেই ১ লাইনে উত্তর!
3. **[46-3] একক রূপান্তর ও মাত্রা**
   - **Formula:** $\begin{gathered} 1\,\text{HP} = 746\,\text{W}, \quad 1\,\text{L পানি} = 1\,\text{kg} \\[4pt] [P] = [ML^2T^{-3}], \quad 1\,\text{W} = 1\,\text{J s}^{-1} \end{gathered}$
   - **Sub-note:** অশ্বক্ষমতা (HP) থেকে ওয়াটে যেতে $746$ দিয়ে গুণ করবে

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $1\,\text{L}$ পানি $= 1\,\text{kg}$, $1\,\text{HP} = 746\,\text{W}$, $P = Fv = \frac{mgh}{t}$, দক্ষতা থাকলে $P_{\text{in}} = \frac{P_{\text{out}}}{\eta}$! পূর্ণ কুয়া খালি করতে গড় উচ্চতা $h_{\text{avg}} = L/2$, অর্ধপূর্ণ কুয়ায় $3L/4$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- প্রতি সেকেন্ডে $m\,\text{L}$ (বা $m\,\text{kg}$) পানি $h$ উচ্চতায় তুলতে কার্যকর ক্ষমতা সরাসরি $P_{\text{out}} = mgh/t$।
- যন্ত্রের **কর্মদক্ষতা ($\eta$)** দেওয়া থাকলে প্রদত্ত (ইনপুট) ক্ষমতা $P_{\text{in}} = \frac{P_{\text{out}}}{\eta}$ (যেমন $80\%$ হলে $0.8$ দিয়ে ভাগ), আর কার্যকর (আউটপুট) ক্ষমতা চাইলে $\eta$ দিয়ে গুণ।
- সমবেগে চলমান গাড়ি বা লিফটের ক্ষমতা চাইলে $P = Fv$ ($\vec{F}\cdot\vec{v}$)।
- কুয়া খালি করার অঙ্কে সম্পূর্ণ গভীরতা $L$ না বসিয়ে পানির ভারকেন্দ্রের গড় উচ্চতা $h_{\text{avg}}$ ($L/2$ বা $3L/4$) বসাবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- প্রশ্নে **প্রদত্ত/ইনপুট ক্ষমতা** চাইলে $P_{\text{out}}$-কে $\eta$ দিয়ে **ভাগ** করবে (গুণ করলে কম উত্তর এসে ভুল হয়ে যাবে!)। আর পূর্ণ কুয়া খালি করতে উচ্চতা $L$ নয়, **$L/2$** বসাবে!

### Type #2 (ID: 47) — পড়ন্ত বস্তুর গতিশক্তি-বিভবশক্তি অনুপাত ($E_k = n E_p$) শর্টকাট

- **File:** `src/data/ch9_work_energy_power.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 24-25 (MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[47-1] ভূমি থেকে উচ্চতা ($h$) বের করার ৩-সেকেন্ড শর্টকাট**
   - **Formula:** $\begin{gathered} E_k = n E_p \implies h = \dfrac{H}{n + 1} \\[4pt] \text{উপর থেকে পতন দূরত্ব: } x = H - h = \dfrac{nH}{n+1} \end{gathered}$
   - **Sub-note:** $H=300\,\text{m}$ ও $E_k = \frac{1}{2}E_p \Rightarrow h = \frac{300}{1.5} = 200\,\text{m}$ [AGRI GST 24-25]!
2. **[47-2] যান্ত্রিক শক্তির সংরক্ষণ ও ভূমি স্পর্শের বেগ**
   - **Formula:** $\begin{gathered} E_{\text{total}} = E_k + E_p = mgH = \text{ধ্রুবক} \\[4pt] v_{\text{ground}} = \sqrt{2gH} \end{gathered}$
   - **Sub-note:** ভূমি স্পর্শের ঠিক আগে সম্পূর্ণ বিভবশক্তি $mgH$ গতিশক্তিতে রূপান্তরিত হয়

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> মুক্তভাবে পড়ন্ত বস্তুর $E_k = n E_p$ হলে ভূমি থেকে উচ্চতা $h = \frac{H}{n+1}$! অর্ধেক ($n=\frac{1}{2}$) $\to \frac{2H}{3}$, সমান ($n=1$) $\to \frac{H}{2}$, দ্বিগুণ ($n=2$) $\to \frac{H}{3}$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- $H$ উচ্চতা থেকে মুক্তভাবে পড়ন্ত (বা ভূমি থেকে নিক্ষিপ্ত) বস্তুর ক্ষেত্রে $E_k = nE_p$ শর্ত দিয়ে **ভূমি থেকে উচ্চতা ($h$)** চাইলে সরাসরি $h = \frac{H}{n+1}$ বসাবে।
- প্রশ্নে যদি $E_p = k E_k$ উল্টো করে দেওয়া থাকে, তবে আগে $E_k = \frac{1}{k}E_p$ লিখে $n = 1/k$ বসাবে।
- খেয়াল করবে প্রশ্নে **ভূমি থেকে উচ্চতা ($h$)** নাকি **উপর থেকে পতন দূরত্ব ($x = H - h$)** চেয়েছে!
- মুক্ত পতনে প্রতিটি বিন্দুতে মোট যান্ত্রিক শক্তি $E_k + E_p = mgH$ ধ্রুবক থাকে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- প্রশ্নে **"গতিশক্তি বিভবশক্তির অর্ধেক"** ($n = 1/2 \Rightarrow h = 2H/3$) নাকি **"বিভবশক্তি গতিশক্তির অর্ধেক"** ($E_k = 2E_p \Rightarrow h = H/3$) এবং **"ভূমি থেকে"** নাকি **"উপর থেকে"** চেয়েছে—এই দুটি শব্দ না পড়লে অপশনের ফাঁদে পড়বে!

### Type #3 (ID: 48) — কাজের একক, ভেক্টর বলের কাজ ($W = \vec{F}\cdot\vec{s}$) ও স্প্রিং শক্তি

- **File:** `src/data/ch9_work_energy_power.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 21-22 (MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[48-1] কৃতকাজ, ভেক্টর ডট গুণন ও একক**
   - **Formula:** $\begin{gathered} W = \vec{F}\cdot\vec{s} = Fs\cos\theta \\[4pt] \text{অভিকর্ষীয় একক: } 1\,\text{kg-m} = 9.8\,\text{J}, \quad 1\,\text{J} = 10^7\,\text{erg} \end{gathered}$
   - **Sub-note:** কাজের অভিকর্ষীয় একক **$\text{kg-m}$** [AGRI GST 21-22]! ঘর্ষণ বল অসংরক্ষণশীল
2. **[48-2] স্প্রিং-এ সঞ্চিত বিভবশক্তি ও স্প্রিং ধ্রুবক ($k$)**
   - **Formula:** $\begin{gathered} U = W = \dfrac{1}{2}kx^2 \implies U \propto x^2 \\[4pt] k\text{-এর একক: } \text{N m}^{-1}, \quad [k] = [MT^{-2}] \end{gathered}$
   - **Sub-note:** প্রসারণ $0\to x$-এ কাজ $W$ হলে $x\to 2x$-এ অতিরিক্ত কাজ $4W - W = 3W$!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> কাজের অভিকর্ষীয় একক $\text{kg-m}$ (পরম একক $\text{J} = \text{N}\cdot\text{m}$); $\theta=90^\circ$ (যেমন কেন্দ্রমুখী বল বা মাথায় বোঝা নিয়ে সমতলে হাঁটা) হলে কাজ $= 0$; স্প্রিং-এ $U = \frac{1}{2}kx^2 \propto x^2$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কাজের **অভিকর্ষীয় একক** চাইলে $\text{kg-m}$ (আর SI পরম একক চাইলে জুল বা $\text{N-m}$)।
- ভেক্টর বল $\vec{F}$ ও সরণ $\vec{s}$ দিলে কাজ একটি স্কেলার রাশি: $W = F_xs_x + F_ys_y + F_zs_z$।
- বল ও সরণের মধ্যবর্তী কোণ $90^\circ$ হলে কাজ সর্বদা শূন্য (শূন্য কাজ: কেন্দ্রমুখী বল, মাথায় বোঝা নিয়ে অনুভূমিক পথে হাঁটা)।
- স্প্রিং-এর প্রসারণ $x$ থেকে $2x$ করতে **অতিরিক্ত** কাজ চাইলে $\frac{1}{2}k(2x)^2 - \frac{1}{2}kx^2 = 3W$ বসাবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- কাজের **অভিকর্ষীয় একক** $\text{kg-m}$ আর **পরম একক** $\text{J}$ ($\text{N-m}$)—প্রশ্নে "অভিকর্ষীয়" শব্দটি থাকলে ভুল করে জুল দাগবে না! আর স্প্রিংকে $x$ থেকে $2x$ করতে **অতিরিক্ত কাজ** $4W$ নয়, **$3W$**!

### Type #4 (ID: 49) — গতিশক্তি ও ভরবেগের সম্পর্ক ($E_k = \frac{p^2}{2m}$) এবং % পরিবর্তন হ্যাক

- **File:** `src/data/ch9_work_energy_power.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[49-1] গতিশক্তি–ভরবেগ সম্পর্ক ও তুলনা**
   - **Formula:** $\begin{gathered} E_k = \dfrac{p^2}{2m}, \quad p = \sqrt{2mE_k} \\[4pt] p \text{ সমান} \Rightarrow E_k \propto \dfrac{1}{m} \;(\text{হালকার } E_k \text{ বেশি}) \\[4pt] E_k \text{ সমান} \Rightarrow p \propto \sqrt{m} \;(\text{ভারীর } p \text{ বেশি}) \end{gathered}$
   - **Sub-note:** মুখস্থ তুলনা: সমান ভরবেগে **হালকা** বস্তুর গতিশক্তি বেশি; সমান গতিশক্তিতে **ভারী** বস্তুর ভরবেগ বেশি!
2. **[49-2] শতকরা পরিবর্তন হ্যাক (সব মানের জন্য নির্ভুল)**
   - **Formula:** $\begin{gathered} \Delta E_k\% = 2x + \dfrac{x^2}{100} \;(\text{যখন } p \text{ বাড়ে } x\%) \\[4pt] 10\%\to 21\%, \; 20\%\to 44\%, \; 50\%\to 125\%, \; 100\%\to 300\% \end{gathered}$
   - **Sub-note:** উল্টোটা: $E_k$ $300\%$ বাড়লে ($4$ গুণ) $p$ বাড়ে $100\%$ ($2$ গুণ); $E_k$ $44\%$ বাড়লে $p$ বাড়ে $20\%$!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> ভরবেগ $x\%$ বাড়লে $E_k$ বাড়ে $(2x + \frac{x^2}{100})\%$! মুখস্থ: $p$ ১০% $\to E_k$ ২১%, $p$ ২০% $\to E_k$ ৪৪%, $p$ ৫০% $\to E_k$ ১২৫%, $p$ ১০০% (দ্বিগুণ) $\to E_k$ ৩০০% (৪ গুণ)! সমান ভরবেগে হালকা বস্তুর $E_k$ বেশি!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো বস্তুর ভরবেগ $x\%$ বাড়লে গতিশক্তি কত শতাংশ বাড়বে—এমন প্রশ্নে সরাসরি $2x + \frac{x^2}{100}$ বসাবে।
- গতিশক্তি $y\%$ বাড়লে ভরবেগের % পরিবর্তন চাইলে $\left(\sqrt{1 + \frac{y}{100}} - 1\right)\times 100\%$ বসাবে।
- হালকা ও ভারী দুটি বস্তুর **ভরবেগ সমান** বললে হালকা বস্তুর $E_k$ বেশি ($E_1:E_2 = m_2:m_1$); আর **গতিশক্তি সমান** বললে ভারী বস্তুর $p$ বেশি ($p_1:p_2 = \sqrt{m_1}:\sqrt{m_2}$)।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- ভরবেগ $100\%$ বাড়লে গতিশক্তি $400\%$ বাড়ে না—গতিশক্তি $4$ গুণ হয়, তাই **বৃদ্ধি** পায় $(4 - 1)\times 100\% = \mathbf{300\%}$! আর ভরবেগ $20\%$ বাড়লে উত্তর $40\%$ নয়, **$44\%$**!

### Type #5 (ID: 50) — কাজ-শক্তি উপপাদ্য ও বুলেট-তক্তা ভেদ শর্টকাট

- **File:** `src/data/ch9_work_energy_power.ts` | **Tier:** `medium` | **Focus:** `jnu` | **Tags:** JnU A (MCQ), কমন গতিশক্তি-বাধাদানকারী বল ম্যাথ

#### Formula Boxes (`formulas`)
1. **[50-1] কাজ-শক্তি উপপাদ্য ও থামার দূরত্ব**
   - **Formula:** $\begin{gathered} W_{\text{net}} = \Delta E_k = \dfrac{1}{2}m(v^2 - u^2) \\[4pt] F\cdot s = \dfrac{1}{2}mv^2 \implies s \propto v^2 \end{gathered}$
   - **Sub-note:** স্থির বাধাদানকারী বলে গাড়ির বেগ দ্বিগুণ করলে থামার দূরত্ব ৪ গুণ হয়!
2. **[50-2] বুলেট–তক্তা ভেদ শর্টকাট**
   - **Formula:** $\begin{gathered} \text{তক্তার সংখ্যা: } n \propto v^2 \implies n_2 = k^2 n_1 \\[4pt] \text{বেগ অর্ধেক হলে বাকি ভেদ দূরত্ব: } s_2 = \dfrac{s_1}{3} \end{gathered}$
   - **Sub-note:** গড় বাধাদানকারী বল $F = \dfrac{mv^2}{2s}$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $W = \Delta E_k = \frac{1}{2}m(v^2-u^2)$; বুলেট তক্তা ভেদ করলে তক্তার সংখ্যা $n \propto v^2$ (বেগ $k$ গুণ হলে $k^2$ গুণ তক্তা ভেদ করবে)! বেগ অর্ধেক হওয়ার পর বাকি ভেদ দূরত্ব $s_2 = s_1/3$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো বস্তুর আদি বেগ $u$ থেকে শেষ বেগ $v$ করতে নিট কৃতকাজ চাইলে সরাসরি $W = \frac{1}{2}m(v^2 - u^2)$।
- একটি বুলেট নির্দিষ্ট বেগে ১টি তক্তা ভেদ করতে পারলে, বেগ $k$ গুণ করলে $k^2$টি তক্তা ভেদ করবে; উল্টোভাবে $N$টি তক্তা ভেদ করতে বেগ $\sqrt{N}$ গুণ করতে হবে।
- কাঠের ব্লকে $s_1$ দূরত্ব ঢোকার পর বুলেটের বেগ **অর্ধেক** হলে, থামার আগে সেটি আর $s_2 = \frac{s_1}{3}$ দূরত্ব প্রবেশ করবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- বেগ ৩ গুণ করলে ৩টি তক্তা নয়, **$3^2 = 9$টি** তক্তা ভেদ করবে! আর বেগ অর্ধেক হলে বাকি ভেদ দূরত্ব $s_1$ নয়, **$s_1/3$** (মোট ভেদ দূরত্ব $\frac{4}{3}s_1$)—প্রশ্নে "আর কতটুকু" নাকি "মোট কতটুকু" চেয়েছে খেয়াল রাখবে!

---

## Chapter 10: তাপগতিবিদ্যা (Thermodynamics) — `src/data/ch10_thermodynamics.ts`

- **Paper:** ২য় পত্র, অধ্যায় ১
- **Exam Highlight:** জবি (২৫-২৬) + কৃষি (২৪-২৫, ২১-২২)
- **Types Count:** 5

### Type #1 (ID: 51) — তাপমাত্রা স্কেল রূপান্তর, তাপমাত্রার পরিবর্তন ($\Delta F = 1.8\Delta C$) ও ত্রুটিপূর্ণ থার্মোমিটার

- **File:** `src/data/ch10_thermodynamics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 24-25, 21-22 (২টি MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[51-1] স্কেল রূপান্তর ও ত্রুটিপূর্ণ থার্মোমিটার**
   - **Formula:** $\begin{gathered} \dfrac{C}{5} = \dfrac{F - 32}{9} = \dfrac{K - 273}{5} \\[4pt] \dfrac{C}{100} = \dfrac{X - X_{\text{ice}}}{X_{\text{steam}} - X_{\text{ice}}} \end{gathered}$
   - **Sub-note:** স্থির পাঠ: $C=F \to -40^\circ$, $F=2C \to 320^\circ\text{F}$, $F=3C \to 80^\circ\text{F}$ [AGRI GST 24-25]!
2. **[51-2] তাপমাত্রার পরিবর্তন (পার্থক্য) শর্টকাট**
   - **Formula:** $\begin{gathered} \Delta F = 1.8\,\Delta C = \dfrac{9}{5}\,\Delta C \\[4pt] \Delta K = \Delta C, \quad \text{পানির ত্রৈধ বিন্দু} = 273.16\,\text{K} \end{gathered}$
   - **Sub-note:** $\Delta C = 65^\circ\text{C} \implies \Delta F = 1.8\times 65 = 117^\circ\text{F}$ [AGRI GST 21-22]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> স্থির পাঠ: $C=F$ হয় $-40^\circ$-তে; $F=2C \Rightarrow 320^\circ\text{F}$; $F=3C \Rightarrow 80^\circ\text{F}$; $F=K \Rightarrow 574.25^\circ$! আর **তাপমাত্রার পরিবর্তন** চাইলে শুধু $\Delta F = 1.8\,\Delta C$ (ভুলেও $+32$ যোগ করবে না!)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোনো **নির্দিষ্ট তাপমাত্রা** (যেমন $F=3C$ বা $98.6^\circ\text{F}$) রূপান্তর করতে $\frac{C}{5} = \frac{F-32}{9}$ বসাবে।
- প্রশ্নে **"তাপমাত্রার পরিবর্তন / বৃদ্ধি / হ্রাস / পার্থক্য"** চাইলে $+32$ বা $+273$ ছাড়াই সরাসরি $\Delta F = 1.8\,\Delta C$ এবং $\Delta K = \Delta C$ বসাবে।
- ত্রুটিপূর্ণ থার্মোমিটারে নিম্ন স্থিরাঙ্ক $X_{\text{ice}}$ ও ঊর্ধ্ব স্থিরাঙ্ক $X_{\text{steam}}$ দিলে $\frac{C}{100} = \frac{X - X_{\text{ice}}}{X_{\text{steam}} - X_{\text{ice}}}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- তাপমাত্রার **পরিবর্তন** ($\Delta C = 20^\circ\text{C}$) চাইলে অনেকেই ভুল করে $\frac{9}{5}(20)+32 = 68^\circ\text{F}$ বা $20+273=293\,\text{K}$ দাগিয়ে ফেলে! মনে রাখবে পরিবর্তনে কখনো $+32$ বা $+273$ যোগ হয় না: $\Delta F = 36^\circ\text{F}$ এবং $\Delta K = 20\,\text{K}$!

### Type #2 (ID: 52) — তাপগতিবিদ্যার ১ম সূত্র, সমোষ্ণ বনাম রুদ্ধতাপীয় ও $\gamma$-এর মান

- **File:** `src/data/ch10_thermodynamics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A 25-26 (MCQ), AGRI GST 21-22 (MCQ)

#### Formula Boxes (`formulas`)
1. **[52-1] ১ম সূত্র ও চারটি তাপগতীয় প্রক্রিয়া**
   - **Formula:** $\begin{gathered} dQ = dU + dW \;(\text{শক্তির সংরক্ষণ}) \\[4pt] \text{সমোষ্ণ } (T\text{ ধ্রুব}): dU=0 \Rightarrow dQ=dW \\[4pt] \text{রুদ্ধতাপীয় } (dQ=0): dW = -dU; \quad \text{সমআয়তন: } dW=0 \end{gathered}$
   - **Sub-note:** রুদ্ধতাপীয় প্রসারণে গ্যাস নিজ অন্তঃস্থ শক্তি খরচ করে কাজ করে বলে তাপমাত্রা **কমে**!
2. **[52-2] রুদ্ধতাপীয় সমীকরণ ও $P$–$V$ ঢাল**
   - **Formula:** $\begin{gathered} PV^\gamma = \text{ধ্রুবক}, \quad TV^{\gamma-1} = \text{ধ্রুবক} \\[4pt] \text{রুদ্ধতাপীয় ঢাল} = \gamma \times (\text{সমোষ্ণ ঢাল}) = -\gamma\dfrac{P}{V} \end{gathered}$
   - **Sub-note:** রুদ্ধতাপীয় লেখ সমোষ্ণ লেখের চেয়ে $\gamma$ গুণ বেশি খাড়া [JnU A 25-26]!
3. **[52-3] মোলার আপেক্ষিক তাপের অনুপাত ($\gamma = C_p/C_v$)**
   - **Formula:** $\begin{gathered} \gamma = 1 + \dfrac{2}{f} \\[4pt] \text{একপরমাণুক (He, Ne): } 1.67 \;\left(\tfrac{5}{3}\right) \\[4pt] \text{দ্বিপরমাণুক (O}_2\text{, N}_2\text{): } 1.40 \;\left(\tfrac{7}{5}\right), \; \text{বহুপরমাণুক (CO}_2\text{): } 1.33 \end{gathered}$
   - **Sub-note:** $\text{Ne}$ একপরমাণুক নিষ্ক্রিয় গ্যাস, তাই $\gamma = 1.67$ [AGRI GST 21-22]!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> রুদ্ধতাপীয় সমীকরণ: $PV^\gamma = \text{ধ্রুবক}$ এবং $TV^{\gamma-1} = \text{ধ্রুবক}$ (ঢাল সমোষ্ণের $\gamma$ গুণ খাড়া)! $\gamma$ মুখস্থ: একপরমাণুক ($\text{He, Ne}$) $= 1.67$, দ্বিপরমাণুক ($\text{O}_2, \text{N}_2$) $= 1.40$, বহুপরমাণুক ($\text{CO}_2$) $= 1.33$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- তাপগতিবিদ্যার ১ম সূত্র ($dQ = dU + dW$) শক্তির সংরক্ষণ নীতিরই রূপ; সরবরাহকৃত তাপ $+dQ$, সিস্টেম কর্তৃক কাজ $+dW$।
- রুদ্ধতাপীয় ($dQ=0$) প্রক্রিয়ার সমীকরণ চাইলে $PV^\gamma = \text{ধ্রুবক}$ এবং $TV^{\gamma-1} = \text{ধ্রুবক}$ বেছে নেবে।
- একপরমাণুক ($f=3 \to 1.67$), দ্বিপরমাণুক ($f=5 \to 1.40$), এবং বহুপরমাণুক ($f=6 \to 1.33$) গ্যাসের $\gamma$ সরাসরি মুখস্থ বসাবে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- অপশনে $TV^\gamma = \text{ধ্রুবক}$ ফাঁদ হিসেবে থাকে—সঠিকটি হলো **$TV^{\gamma-1} = \text{ধ্রুবক}$**! আর নিয়ন ($\text{Ne}$), হিলিয়াম ($\text{He}$), আর্গন ($\text{Ar}$) একপরমাণুক হওয়ায় এদের $\gamma = 1.67$, $1.40$ নয়!

### Type #3 (ID: 53) — কার্নো ইঞ্জিনের দক্ষতা ($\eta$) ও তাপমাত্রা পরিবর্তন শর্টকাট

- **File:** `src/data/ch10_thermodynamics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[53-1] কার্নো ইঞ্জিনের দক্ষতা ($\eta$)**
   - **Formula:** $\begin{gathered} \eta = \left(1 - \dfrac{T_2}{T_1}\right)\times 100\% = \left(1 - \dfrac{Q_2}{Q_1}\right)\times 100\% \\[4pt] W = Q_1 - Q_2, \quad T_1 > T_2 \;(\text{কেলভিনে}) \end{gathered}$
   - **Sub-note:** কার্নো চক্রে ২টি সমোষ্ণ ও ২টি রুদ্ধতাপীয় ধাপ থাকে; $\eta=100\%$ পেতে $T_2=0\,\text{K}$ লাগে (অসম্ভব)
2. **[53-2] তাপমাত্রা নির্ণয় ও দক্ষতা বৃদ্ধির তুলনা**
   - **Formula:** $\begin{gathered} T_1 = \dfrac{T_2}{1 - \eta}, \quad T_2 = T_1(1 - \eta) \\[4pt] T_2 \text{ কমানো } > \; T_1 \text{ বাড়ানো (বেশি কার্যকর)} \end{gathered}$
   - **Sub-note:** সমান পরিমাণ $\Delta T$ পরিবর্তনে তাপগ্রাহকের তাপমাত্রা $T_2$ কমালে দক্ষতা বেশি বাড়ে!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $\eta = \left(1 - \frac{T_2}{T_1}\right)\times 100\%$ — সবসময় **কেলভিন** ($t+273$) বসাবে! যেমন $T_2=27^\circ\text{C}=300\,\text{K}, \; T_1=327^\circ\text{C}=600\,\text{K} \implies \eta = 50\%$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- তাপ উৎস ($T_1$, বড়টি) ও তাপগ্রাহকের ($T_2$, ছোটটি) তাপমাত্রা সেলসিয়াসে থাকলে অবশ্যই $+273$ যোগ করে **কেলভিনে** নিয়ে সূত্রে বসাবে।
- ভর্তি পরীক্ষায় কমন কেলভিন মান: $27^\circ\text{C}=300\,\text{K}$, $127^\circ\text{C}=400\,\text{K}$, $227^\circ\text{C}=500\,\text{K}$, $327^\circ\text{C}=600\,\text{K}$।
- গৃহীত তাপ $Q_1$ ও বর্জিত তাপ $Q_2$ দিলে কাজ $W = Q_1 - Q_2$ এবং $\eta = \frac{W}{Q_1}\times 100\%$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- কখনোই সরাসরি সেলসিয়াস বসিয়ে $1 - \frac{27}{327}$ করবে না—তাহলে সম্পূর্ণ ভুল উত্তর আসবে! সবসময় $+273$ যোগ করে কেলভিনে নেবে এবং বড় তাপমাত্রাটি ($T_1$) হরে রাখবে।

### Type #4 (ID: 54) — এনট্রপি ($\Delta S$) ও কার্নো চক্রে এনট্রপি

- **File:** `src/data/ch10_thermodynamics.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 21-22 (MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[54-1] এনট্রপির সংজ্ঞা ও প্রত্যাবর্তী বনাম অপ্রত্যাবর্তী**
   - **Formula:** $\begin{gathered} \Delta S = \dfrac{\Delta Q}{T} \;(\text{একক: } \text{J K}^{-1}, \; [ML^2T^{-2}\Theta^{-1}]) \\[4pt] \text{কার্নো চক্র / প্রত্যাবর্তী রুদ্ধতাপীয়: } \Delta S = 0 \\[4pt] \text{অপ্রত্যাবর্তী / প্রাকৃতিক প্রক্রিয়া: } \Delta S > 0 \end{gathered}$
   - **Sub-note:** কার্নো চক্রে মোট এনট্রপি পরিবর্তন শূন্য [AGRI GST 21-22]! এনট্রপি = বিশৃঙ্খলার পরিমাপ
2. **[54-2] অবস্থা পরিবর্তন ও তাপমাত্রা পরিবর্তনে এনট্রপি**
   - **Formula:** $\begin{gathered} \text{অবস্থা পরিবর্তন (সমতাপ): } \Delta S = \dfrac{mL}{T} \\[4pt] \text{তাপমাত্রা পরিবর্তন: } \Delta S = ms\ln\left(\dfrac{T_2}{T_1}\right) \end{gathered}$
   - **Sub-note:** $T$ অবশ্যই কেলভিনে! বিশ্বের এনট্রপি সর্বোচ্চ হলে তাপীয় মৃত্যু (Heat Death) ঘটে

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> কার্নো চক্রে (প্রত্যাবর্তী প্রক্রিয়ায়) মোট এনট্রপি পরিবর্তন $\Delta S = 0$! অপ্রত্যাবর্তী প্রক্রিয়ায় $\Delta S > 0$। অবস্থা পরিবর্তনে $\Delta S = \frac{mL}{T}$, তাপমাত্রা পরিবর্তনে $\Delta S = ms\ln\frac{T_2}{T_1}$ (একক $\text{J K}^{-1}$)।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কার্নো চক্র বা যেকোনো **প্রত্যাবর্তী** পূর্ণ চক্রে এবং প্রত্যাবর্তী **রুদ্ধতাপীয়** প্রক্রিয়ায় মোট এনট্রপির পরিবর্তন সর্বদা $\Delta S = 0$।
- সকল প্রাকৃতিক ও **অপ্রত্যাবর্তী** প্রক্রিয়ায় মহাবিশ্বের এনট্রপি ক্রমাগত বৃদ্ধি পায় ($\Delta S > 0$) এবং সর্বোচ্চ হলে তাপীয় মৃত্যু ঘটে।
- স্থির তাপমাত্রায় (যেমন বরফ গলা বা বাষ্পীভবন) তাপ গ্রহণ করলে $\Delta S = \frac{\Delta Q}{T} = \frac{mL}{T}$; তাপমাত্রা $T_1\to T_2$ হলে $\Delta S = ms\ln(T_2/T_1)$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- কার্নো চক্রে এনট্রপি পরিবর্তন **$0$**, কিন্তু সকল প্রাকৃতিক/অপ্রত্যাবর্তী প্রক্রিয়ায় এনট্রপি **বাড়ে ($\Delta S > 0$)**! আর $\Delta S = \frac{\Delta Q}{T}$ সূত্রে $0^\circ\text{C}$ থাকলে হরে $0$ নয়, **$273\,\text{K}$** বসাবে!

### Type #5 (ID: 55) — রেফ্রিজারেটর (COP / $K$) ও মোলার আপেক্ষিক তাপ ($C_p - C_v = R$)

- **File:** `src/data/ch10_thermodynamics.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[55-1] রেফ্রিজারেটরের কার্যসম্পাদন সহগ ($K$ / COP)**
   - **Formula:** $\begin{gathered} K = \dfrac{Q_2}{W} = \dfrac{Q_2}{Q_1 - Q_2} = \dfrac{T_2}{T_1 - T_2} \\[4pt] K = \dfrac{1 - \eta}{\eta} \end{gathered}$
   - **Sub-note:** রেফ্রিজারেটরের $K$-এর মান সাধারণত $1$-এর বেশি হয় (দক্ষতা $\eta$ সর্বদা $<1$)
2. **[55-2] মোলার আপেক্ষিক তাপ ($C_p, C_v$) ও মেয়ারের সূত্র**
   - **Formula:** $\begin{gathered} C_p - C_v = R, \quad \dfrac{C_p}{C_v} = \gamma \\[4pt] C_v = \dfrac{R}{\gamma - 1}, \quad C_p = \dfrac{\gamma R}{\gamma - 1} \end{gathered}$
   - **Sub-note:** একপরমাণুক: $C_v=\frac{3}{2}R, \; C_p=\frac{5}{2}R$; দ্বিপরমাণুক: $C_v=\frac{5}{2}R, \; C_p=\frac{7}{2}R$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $K = \frac{Q_2}{W} = \frac{T_2}{T_1 - T_2}$ (কেলভিন বসাবে!) এবং $K = \frac{1-\eta}{\eta}$; মেয়ারের সম্পর্ক $C_p - C_v = R$, $C_v = \frac{R}{\gamma-1}$, $C_p = \frac{\gamma R}{\gamma-1}$।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- রেফ্রিজারেটর শীতল প্রকোষ্ঠ ($T_2$) থেকে $Q_2$ তাপ শোষণ করে বাহ্যিক কাজ $W$ ব্যয়ে উষ্ণ পরিবেশে ($T_1$) $Q_1 = Q_2 + W$ তাপ বর্জন করে।
- কার্যসম্পাদন সহগ $K$ চাইলে লবে ছোট তাপমাত্রা $T_2$ (কেলভিনে) এবং হরে পার্থক্য $(T_1 - T_2)$ বসাবে।
- স্থির চাপে মোলার আপেক্ষিক তাপ $C_p$ সর্বদা স্থির আয়তনের $C_v$-এর চেয়ে বড় ($C_p - C_v = R$), কারণ স্থির চাপে তাপ দিলে গ্যাস প্রসারণের জন্য অতিরিক্ত কাজও করে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- কার্যসম্পাদন সহগের ($K$) লবে সবসময় **শীতল প্রকোষ্ঠের ($T_2$, ছোট মান)** তাপমাত্রা বসে—ভুল করে $T_1$ বসালে উত্তর ১ বেশি হয়ে যাবে! আর $C_p - C_v = R$ হলো ১ মোল গ্যাসের জন্য (নির্দিষ্ট ভরের জন্য $c_p - c_v = R/M$)।

---

## Chapter 11: চল তড়িৎ (Current Electricity) — `src/data/ch11_current_electricity.ts`

- **Paper:** ২য় পত্র, অধ্যায় ৩
- **Exam Highlight:** জবি (২৫-২৬) + কৃষি (২৪-২৫, ২১-২২)
- **Types Count:** 6

### Type #1 (ID: 56) — রোধ, তারের ব্যাস-দৈর্ঘ্য অনুপাত ($R \propto L/d^2$) ও তার টেনে লম্বা করা

- **File:** `src/data/ch11_current_electricity.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 24-25 (MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[56-1] রোধের সূত্র ও একই রোধে ব্যাস-দৈর্ঘ্য অনুপাত**
   - **Formula:** $\begin{gathered} R = \rho\dfrac{L}{A} = \dfrac{4\rho L}{\pi d^2} \propto \dfrac{L}{d^2} \\[4pt] R,\rho \text{ সমান} \implies \dfrac{d_1}{d_2} = \sqrt{\dfrac{L_1}{L_2}} \end{gathered}$
   - **Sub-note:** $L_1:L_2 = 1:2 \implies d_1:d_2 = 1:\sqrt{2}$ [AGRI GST 24-25]! $\rho$-এর একক $\Omega\cdot\text{m}$
2. **[56-2] আয়তন স্থির রেখে তার টেনে লম্বা করা (Stretching)**
   - **Formula:** $\begin{gathered} L' = nL \implies R' = n^2 R \\[4pt] r' = \dfrac{r}{k} \implies R' = k^4 R \end{gathered}$
   - **Sub-note:** তার টেনে লম্বা করলে রোধ $R$ বাড়ে, কিন্তু আপেক্ষিক রোধ ($\rho$) **অপরিবর্তিত** থাকে!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> একই রোধে $d \propto \sqrt{L}$ ($L_1:L_2 = 1:2 \Rightarrow d_1:d_2 = 1:\sqrt{2}$)! আয়তন স্থির রেখে তার টেনে $n$ গুণ লম্বা করলে $R' = n^2 R$, ব্যাসার্ধ $1/k$ গুণ করলে $R' = k^4 R$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- একই উপাদানের দুটি তারের **রোধ সমান** হলে তাদের ব্যাস (বা ব্যাসার্ধ) দৈর্ঘ্যের বর্গমূলের সমানুপাতিক: $d \propto \sqrt{L}$।
- প্রশ্নে **"টেনে লম্বা করা"** বা **"গলিয়ে পুনর্গঠন"** (আয়তন $AL$ স্থির) বললে $R' = n^2 R$ এবং ব্যাসার্ধ $1/k$ গুণ হলে $R' = k^4 R$।
- আপেক্ষিক রোধ ($\rho$, একক $\Omega\cdot\text{m}$) কেবল পদার্থের উপাদান ও তাপমাত্রার ওপর নির্ভর করে—দৈর্ঘ্য বা প্রস্থচ্ছেদের ওপর নয়।
- তার টেনে $10\%$ লম্বা করলে ($n=1.1$) রোধ $1.1^2 = 1.21$ গুণ অর্থাৎ $21\%$ বাড়ে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- তার **টেনে** দ্বিগুণ লম্বা করলে রোধ $2R$ নয়, **$4R$**! আর ব্যাসার্ধ অর্ধেক করলে (টেনে লম্বা করে) রোধ $4R$ নয়, **$2^4 = 16R$**! তবে টানার ফলে **আপেক্ষিক রোধ $\rho$** বদলায় না—অপরিবর্তিত থাকে।

### Type #2 (ID: 57) — কোষের অভ্যন্তরীণ রোধ ($r$), তড়িচ্চালক শক্তি ($E$) ও বিভব পার্থক্য ($V$)

- **File:** `src/data/ch11_current_electricity.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 24-25 (MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[57-1] অভ্যন্তরীণ রোধ ($r$), প্রবাহ ($I$) ও হারানো ভোল্ট**
   - **Formula:** $\begin{gathered} I = \dfrac{E}{R + r}, \quad V = E - Ir = IR \\[4pt] r = \left(\dfrac{E - V}{V}\right)R, \quad \text{হারানো ভোল্ট} = Ir = E - V \end{gathered}$
   - **Sub-note:** খোলা বর্তনীতে ($I=0$) $V = E$; চার্জিং-এর সময় $V = E + Ir > E$ [AGRI GST 24-25]!
2. **[57-2] কোষের শ্রেণি ও সমান্তরাল সমবায় এবং সর্বোচ্চ ক্ষমতা**
   - **Formula:** $\begin{gathered} \text{শ্রেণি } (R\gg r): I_s = \dfrac{nE}{R + nr} \\[4pt] \text{সমান্তরাল } (r\gg R): I_p = \dfrac{E}{R + r/n} \\[4pt] \text{সর্বোচ্চ ক্ষমতা শর্ত: } R = r \end{gathered}$
   - **Sub-note:** $n$টি অভিন্ন কোষ সমান্তরালে জুড়লে তুল্য EMF একই ($E$) থাকে, তুল্য অভ্যন্তরীণ রোধ হয় $r/n$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $r = \left(\frac{E-V}{V}\right)R$ — সরাসরি ১ লাইনে! যেমন $E=2, \; V=1.6, \; R=10 \implies r = \frac{0.4}{1.6}\times 10 = 2.5\,\Omega$! সর্বোচ্চ ক্ষমতার শর্ত: $R = r$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কোষের তড়িচ্চালক শক্তি $E$, প্রান্তীয় বিভব পার্থক্য $V$ ও বহিঃরোধ $R$ দিয়ে অভ্যন্তরীণ রোধ চাইলে ১ লাইনে $r = \frac{E-V}{V}R$ বসাবে।
- কোষ থেকে বিদ্যুৎ নেওয়ার (ডিসচার্জিং) সময় $V = E - Ir < E$, খোলা বর্তনীতে $V = E$, আর কোষ চার্জ করার সময় $V = E + Ir > E$।
- বহিঃরোধ $R$ কোষের অভ্যন্তরীণ রোধ $r$-এর সমান হলে ($R = r$) বহিঃরোধে সর্বাধিক ক্ষমতা সঞ্চারিত হয়।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- $r = \frac{E-V}{V}R$-এর হরে ভুল করে $E$ বসাবে না—হরে সবসময় প্রান্তীয় বিভব **$V$** বসবে! আর চার্জিং অবস্থায় $V = E + Ir$ অর্থাৎ $V > E$ হয়।

### Type #3 (ID: 58) — কার্বন রোধকের কালার কোড (BB ROY) ও রোধের তাপমাত্রা সহগ

- **File:** `src/data/ch11_current_electricity.ts` | **Tier:** `high` | **Focus:** `jnu` | **Tags:** JnU A 25-26 (MCQ), ভর্তি কমন কালার কোড

#### Formula Boxes (`formulas`)
1. **[58-1] কার্বন রোধকের ৪-ব্যান্ড কালার কোড**
   - **Formula:** $\begin{gathered} R = (d_1 d_2) \times 10^{d_3} \pm \text{টলারেন্স} \\[4pt] 0\text{ কালো}, 1\text{ বাদামী}, 2\text{ লাল}, 3\text{ কমলা}, 4\text{ হলুদ} \\[4pt] 5\text{ সবুজ}, 6\text{ নীল}, 7\text{ বেগুনি}, 8\text{ ধূসর}, 9\text{ সাদা} \\[4pt] \text{সোনালি } \pm 5\%, \; \text{রুপালি } \pm 10\%, \; \text{রঙহীন } \pm 20\% \end{gathered}$
   - **Sub-note:** লাল-লাল-বাদামী $= 22\times 10^1 = 220\,\Omega$ [JnU A 25-26]! ৩য় ব্যান্ড কালো হলে $\times 10^0 = \times 1$!
2. **[58-2] রোধের তাপমাত্রা সহগ ($\alpha$) ও অতিপরিবাহী**
   - **Formula:** $\begin{gathered} R_\theta = R_0(1 + \alpha\theta), \quad \text{একক: } ^\circ\text{C}^{-1} \text{ বা } \text{K}^{-1} \\[4pt] \text{ধাতু: } \alpha > 0; \quad \text{অর্ধপরিবাহী ও কার্বন: } \alpha < 0 \end{gathered}$
   - **Sub-note:** ম্যাঙ্গানিন ও কনস্ট্যান্টানের $\alpha \approx 0$ হওয়ায় প্রমাণ রোধক তৈরিতে ব্যবহৃত হয়

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> **B-B-R-O-Y Great Britain Very Good Wife** (0 কালো, 1 বাদামী, 2 লাল, 3 কমলা, 4 হলুদ, 5 সবুজ, 6 নীল, 7 বেগুনি, 8 ধূসর, 9 সাদা); প্রথম ২ রং অঙ্ক, ৩য় রং $10^{\text{মান}}$! লাল-লাল-বাদামী $= 22\times 10^1 = 220\,\Omega$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- কালার কোডের ৩টি বা ৪টি রং দিলে ১ম ও ২য় রং পাশাপাশি দুই অঙ্কের সংখ্যা হিসেবে বসাবে এবং ৩য় রং $10$-এর ঘাত হিসেবে গুণ করবে।
- ৪র্থ ব্যান্ডের সহনশীলতা (Tolerance): সোনালি $\pm 5\%$, রুপালি $\pm 10\%$, কোনো রং না থাকলে $\pm 20\%$।
- তাপমাত্রা বাড়ালে ধাতুর রোধ বাড়ে ($\alpha > 0$), কিন্তু অর্ধপরিবাহী ($\text{Si, Ge}$) ও কার্বনের রোধ কমে ($\alpha < 0$)।
- সংকট তাপমাত্রায় ($T_c$) অতিপরিবাহীর (Superconductor) রোধ শূন্য ($0\,\Omega$) হয়ে যায়।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- তৃতীয় ব্যান্ড **কালো ($0$)** হলে $10^0 = 1$ দিয়ে গুণ হবে (০ দিয়ে গুণ করে $0\,\Omega$ বানিয়ে ফেলবে না!)। আর **B-B-R-O-Y**-এ প্রথম B = Black (কালো = 0), দ্বিতীয় B = Brown (বাদামী = 1), আর নীল (Blue = 6) অনেক পরে!

### Type #4 (ID: 59) — জুলের তাপীয় ক্রিয়া, বিদ্যুৎ বিল ($\text{kWh}$) ও বাল্বের উজ্জ্বলতা

- **File:** `src/data/ch11_current_electricity.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** AGRI GST 21-22 (MCQ), JnU A (MCQ)

#### Formula Boxes (`formulas`)
1. **[59-1] বিদ্যুৎ বিল ($\text{kWh}$) ও জুলের তাপীয় সূত্র**
   - **Formula:** $\begin{gathered} \text{Unit (kWh)} = \dfrac{P(\text{W})\times t(\text{h})}{1000}, \quad 1\,\text{kWh} = 3.6\times 10^6\,\text{J} \\[4pt] H = I^2Rt = \dfrac{I^2Rt}{4.2}\,\text{cal} \end{gathered}$
   - **Sub-note:** $1200\,\text{W}$ ইস্ত্রি $30\,\text{min}$ চললে $= 0.6\,\text{kWh}$ [AGRI GST 21-22]!
2. **[59-2] বাল্বের রোধ, উজ্জ্বলতা ও ফিউজ তার**
   - **Formula:** $\begin{gathered} R_{\text{bulb}} = \dfrac{V^2}{P} \implies R \propto \dfrac{1}{P} \\[4pt] \text{শ্রেণি: কম W বেশি উজ্জ্বল}; \quad \text{সমান্তরাল: বেশি W বেশি উজ্জ্বল} \end{gathered}$
   - **Sub-note:** ফিউজ তারের বৈশিষ্ট্য: **উচ্চ রোধ ও নিম্ন গলনাঙ্ক**, এবং এটি বর্তনীতে **শ্রেণিতে** যুক্ত থাকে!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $\text{Unit (kWh)} = \frac{P(\text{W})\times t(\text{h})}{1000}$ ($1200\,\text{W}, 30\,\text{min} \to 0.6\,\text{kWh}$)! **শ্রেণিতে** কম ওয়াটের বাল্ব বেশি জ্বলে ($P\propto R$), **সমান্তরালে** বেশি ওয়াটের বাল্ব বেশি জ্বলে ($P\propto 1/R$)!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- ব্যয়িত তড়িৎ শক্তি ইউনিটে ($\text{kWh}$) চাইলে ওয়াট $\times$ ঘণ্টা গুণ করে $1000$ দিয়ে ভাগ করবে (মিনিট থাকলে ৬০ দিয়ে ভাগ করে ঘণ্টায় নেবে)।
- $1\,\text{kWh} = 1000\,\text{W}\times 3600\,\text{s} = 3.6\times 10^6\,\text{J}$।
- একই ভোল্টেজে রেটিং করা কম ওয়াটের বাল্বের রোধ বেশি ($R = V^2/P$)। তাই **শ্রেণিতে** কম ওয়াটের বাল্ব এবং **সমান্তরালে** (বাসাবাড়িতে) বেশি ওয়াটের বাল্ব বেশি উজ্জ্বল জ্বলে।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- বাসাবাড়ির সমান্তরাল লাইনে $100\,\text{W}$ বাল্ব বেশি জ্বলে দেখে অনেকেই **শ্রেণি সমবায়েও** $100\,\text{W}$ দাগিয়ে দেয়—কিন্তু শ্রেণিতে কম ওয়াটের ($60\,\text{W}$) বাল্বের রোধ বেশি বলে সেটিই বেশি উজ্জ্বল জ্বলে!

### Type #5 (ID: 60) — শান্ট ($S$), গ্যালভানোমিটার ও মিটার/হুইটস্টোন ব্রিজ

- **File:** `src/data/ch11_current_electricity.ts` | **Tier:** `high` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[60-1] শান্ট ($S$) ও গ্যালভানোমিটার প্রবাহ ($I_g$)**
   - **Formula:** $\begin{gathered} S = \dfrac{G}{n - 1} \;\left(I_g = \dfrac{I}{n}\right), \quad I_g = \dfrac{S}{G + S}I \\[4pt] \text{অ্যামিটার: } \text{সমান্তরালে ক্ষুদ্র রোধ } (R_{\text{ideal}} = 0) \\[4pt] \text{ভোল্টমিটার: } \text{শ্রেণিতে উচ্চ রোধ } (R_{\text{ideal}} = \infty) \end{gathered}$
   - **Sub-note:** মূল প্রবাহের $1/10$ অংশ গেলে $n=10 \implies S = G/9$!
2. **[60-2] হুইটস্টোন ব্রিজ ও মিটার ব্রিজ**
   - **Formula:** $\begin{gathered} \text{হুইটস্টোন সাম্যাবস্থা: } \dfrac{P}{Q} = \dfrac{R}{S} \;(I_g = 0) \\[4pt] \text{মিটার ব্রিজ: } \dfrac{P}{Q} = \dfrac{l}{100 - l} \end{gathered}$
   - **Sub-note:** মিটার ব্রিজ হুইটস্টোন ব্রিজের নীতিতে কাজ করে; $l = 50\,\text{cm}$ হলে $P = Q$

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> মূল প্রবাহের $1/n$ অংশ গ্যালভানোমিটারে যেতে শান্ট $S = \frac{G}{n-1}$, এবং $I_g = \frac{S}{G+S}I$! মিটার ব্রিজে $\frac{P}{Q} = \frac{l}{100-l}$! আদর্শ অ্যামিটার রোধ $0$, আদর্শ ভোল্টমিটার রোধ $\infty$!

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- মূল প্রবাহের $1/n$ অংশ (যেমন $10\% = 1/10$) গ্যালভানোমিটার দিয়ে পাঠাতে শান্ট চাইলে সরাসরি $S = \frac{G}{n-1}$ বসাবে।
- $G, S$ ও মূল প্রবাহ $I$ দিয়ে গ্যালভানোমিটার প্রবাহ চাইলে $I_g = \frac{S}{G+S}I$ (উপরে বিপরীত শাখার রোধ $S$ বসে!)।
- গ্যালভানোমিটারকে **অ্যামিটার** বানাতে সমান্তরালে ক্ষুদ্র রোধ (শান্ট) এবং **ভোল্টমিটার** বানাতে শ্রেণিতে উচ্চ রোধ যুক্ত করে।
- মিটার ব্রিজে বাম প্রান্ত থেকে নিস্পন্দ বিন্দু $l\,\text{cm}$ হলে $\frac{P}{Q} = \frac{l}{100-l}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- $S = \frac{G}{n-1}$ সূত্রে ভুল করে $\frac{G}{n}$ বসাবে না (যেমন $G=90, n=10$-এ উত্তর $9\,\Omega$ নয়, **$10\,\Omega$**)! আর অ্যামিটারের জন্য সমান্তরালে **ক্ষুদ্র** রোধ ও ভোল্টমিটারের জন্য শ্রেণিতে **উচ্চ** রোধ—উল্টে ফেলবে না!

### Type #6 (ID: 61) — তুল্য রোধ, কির্শফের সূত্র ও তাড়ন বেগ ($v_d$)

- **File:** `src/data/ch11_current_electricity.ts` | **Tier:** `medium` | **Focus:** `both` | **Tags:** JnU A (MCQ), AGRI GST (MCQ)

#### Formula Boxes (`formulas`)
1. **[61-1] তুল্য রোধ ও সমান রোধের শর্টকাট**
   - **Formula:** $\begin{gathered} R_s = nR, \quad R_p = \dfrac{R}{n}, \quad \dfrac{R_s}{R_p} = n^2 \\[4pt] R \text{ রোধের তার } n \text{ টুকরো করে সমান্তরালে} \Rightarrow R_p = \dfrac{R}{n^2} \\[4pt] \text{বৃত্তের ব্যাসের দুই প্রান্তে: } R_{\text{eq}} = \dfrac{R}{4} \end{gathered}$
   - **Sub-note:** দুটি রোধ সমান্তরালে: $R_p = \dfrac{R_1R_2}{R_1+R_2}$ (যেমন $6\,\Omega \parallel 3\,\Omega = 2\,\Omega$)
2. **[61-2] কির্শফের সূত্র ও ইলেকট্রনের তাড়ন বেগ ($v_d$)**
   - **Formula:** $\begin{gathered} \text{১ম সূত্র } (\sum I = 0): \text{চার্জের সংরক্ষণ} \\[4pt] \text{২য় সূত্র } (\sum IR = \sum E): \text{শক্তির সংরক্ষণ} \\[4pt] I = n A v_d e, \quad J = \dfrac{I}{A} = n e v_d \;(\text{একক: } \text{A m}^{-2}) \end{gathered}$
   - **Sub-note:** ধাতব তারে ইলেকট্রনের তাড়ন বেগ $v_d$ খুবই কম (~$10^{-4}\,\text{m s}^{-1}$)!

#### ১০-সেকেন্ড শর্টকাট ও মনে রাখার কৌশল (`speedShortcut`)
> $n$টি সমান রোধ $R$: শ্রেণি $= nR$, সমান্তরাল $= R/n$, অনুপাত $n^2:1$! একটি তারকে $n$ সমান টুকরো করে সমান্তরালে জুড়লে $R_p = R/n^2$! কির্শফের ১ম সূত্র = চার্জের সংরক্ষণ, ২য় সূত্র = শক্তির সংরক্ষণ! $I = nAv_d e$।

#### কখন বসাবে ও টিপস (`whenAndUnits`)
- $n$টি সমান রোধ শ্রেণি ও সমান্তরালে যুক্ত করলে তুল্য রোধের অনুপাত সরাসরি $n^2 : 1$।
- $R$ রোধের একটি তারকে $n$ সমান ভাগে কেটে সমান্তরালে জুড়লে প্রতিটি ভাগের রোধ $R/n$ এবং সমান্তরাল তুল্য রোধ $R/n^2$। আর তারটি বৃত্ত বানালে ব্যাসের দুই প্রান্তে $R/2$ ও $R/2$ সমান্তরালে থেকে তুল্য রোধ $R/4$।
- কির্শফের ১ম (জাংশন) সূত্র = **চার্জের সংরক্ষণ**, ২য় (লুপ) সূত্র = **শক্তির সংরক্ষণ**।
- প্রবাহ ঘনত্ব $J = I/A$ একটি ভেক্টর রাশি (একক $\text{A m}^{-2}$), এবং তাড়ন বেগ $v_d = \frac{I}{nAe} \sim 10^{-4}\,\text{m s}^{-1}$।

#### JnU/Agri ফাঁদ (`jnuTrap`)
- কির্শফের ১ম ও ২য় সূত্রের সংরক্ষণ নীতি উল্টে ফেলবে না: **১ম (কারেন্ট/জাংশন) = চার্জ**, **২য় (ভোল্টেজ/লুপ) = শক্তি**! আর ধাতব তারে বিদ্যুৎ আলোর বেগের কাছাকাছি ছড়ালেও ইলেকট্রনের **তাড়ন বেগ ($v_d$)** মাত্র ~$10^{-4}\,\text{m s}^{-1}$!
