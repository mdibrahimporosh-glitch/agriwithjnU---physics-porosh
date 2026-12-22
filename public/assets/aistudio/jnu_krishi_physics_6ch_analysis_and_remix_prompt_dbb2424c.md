# জবি 'ক' + কৃষি গুচ্ছ পদার্থবিজ্ঞান (৬ অধ্যায়) — চর্চা প্রশ্নব্যাংক এনালাইসিস, গিটহাব অডিট এবং Google AI Studio Remix প্রম্পট

## ১. চর্চা (Chorcha) প্রশ্নব্যাংক বনাম বর্তমান ওয়েবসাইট (`jnu-physics`) অডিট

চর্চা ওয়েবসাইটের **জগন্নাথ বিশ্ববিদ্যালয় (জবি এ ইউনিট)** টপিক-ভিত্তিক আর্কাইভ (মোট ১৩৫টি পদার্থবিজ্ঞান প্রশ্ন) এবং **কৃষি গুচ্ছ (AGRI GST Admission)** টপিক-ভিত্তিক আর্কাইভ (মোট ১৪৩টি পদার্থবিজ্ঞান প্রশ্ন) থেকে তোমার বর্তমান ওয়েবসাইটের ৬টি অধ্যায় বিশ্লেষণ করে নিচের চিত্র পাওয়া গেছে:

| ক্রম | অধ্যায় (বর্তমান ওয়েবসাইটে থাকা ৬টি) | জবি (JnU A) প্রশ্ন | কৃষি গুচ্ছ (AGRI GST) প্রশ্ন | বর্তমান সাইটে টাইপ | চূড়ান্ত আপগ্রেড (১০০% কভারেজ) |
| :-: | :--- | :-: | :-: | :-: | :-: |
| ১ | তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব (২য় পত্র, অধ্যায় ৪) | ৭টি (৬ MCQ, ১ Written) | ৩টি (সব MCQ) | ৫টি (#১–#৫) | ৫টি (শর্টকাট ও কৃষি প্রশ্ন যুক্ত) |
| ২ | পর্যায়বৃত্ত গতি (১ম পত্র, অধ্যায় ৮) | ৬টি (৫ MCQ, ১ Written) | ৭টি (সব MCQ) | ৫টি (#৬–#১০) | ৬টি (+ নতুন টাইপ #৩১: লেখচিত্র ও দোলক ঘড়ি) |
| ৩ | আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব (১ম পত্র, অধ্যায় ১০) | ৬টি (সব MCQ) | ৭টি (সব MCQ) | ৫টি (#১১–#১৫) | ৬টি (+ নতুন টাইপ #৩২: গতিশক্তি, স্বাধীনতার মাত্রা ও $R$) |
| ৪ | পদার্থের গাঠনিক ধর্ম (১ম পত্র, অধ্যায় ৭) | ৫টি (সব MCQ) | ৫টি (সব MCQ) | ৫টি (#১৬–#২০) | ৬টি (+ নতুন টাইপ #৩৩: ইয়ং গুণাঙ্ক বিকৃতি ও কৃতকাজ ম্যাথ) |
| ৫ | ভৌত আলোকবিজ্ঞান (২য় পত্র, অধ্যায় ৭) | ৫টি (সব MCQ) | ৩টি (সব MCQ) | ৫টি (#২১–#২৫) | ৫টি (শর্টকাট ও কৃষি প্রশ্ন যুক্ত) |
| ৬ | সেমিকন্ডাক্টর ও ইলেকট্রনিক্স (২য় পত্র, অধ্যায় ১০) | ৫টি (সব MCQ) | ৫টি (সব MCQ) | ৫টি (#২৬–#৩০) | ৬টি (+ নতুন টাইপ #৩৪: গতীয় রোধ ও সার্কিট ম্যাথ) |
| | **মোট (এই ৬ অধ্যায়)** | **৩৪টি** | **৩০টি** | **৩০টি টাইপ** | **৩৪টি সেলফ-সাফিশিয়েন্ট মাস্টার টাইপ** |

### তোমার বর্তমান গিটহাব ওয়েবসাইট (`mdibrahimporosh-glitch/jnu-physics`) এর শক্তি ও ঘাটতি

**যেগুলো দারুণ হয়েছে (ডিজাইন ও স্ট্রাকচার হুবহু রাখা হবে):**
- ক্লিন এডিটোরিয়াল ডিজাইন (`#F7F8FA` / `#0B1120` ডার্ক মোড, Indigo/Violet/Rose/Emerald কালার সিস্টেম), কমপ্যাক্ট ৩-জোন স্টিকি হেডার এবং অধ্যায় ট্যাব।
- `TypeCard.tsx`-এ নাম্বারসহ আলাদা সাব-ফর্মুলা মিনি-কার্ড এবং ৪-ধাপের অ্যাকর্ডিয়ন ড্রয়ার।
- `PracticeModal.tsx`-এ ৪৫ সেকেন্ডের নন-লকিং কাউন্টডাউন + নেগেটিভ ওভারটাইম টাইমার, কিবোর্ড শর্টকাট (`1–4`, `Enter`, `Esc`), KaTeX ম্যাথ রেন্ডারিং এবং `localStorage` মাস্টারি ট্র্যাকিং।
- জবি এ ইউনিটের ৩৪টি প্রশ্নের কনসেপ্ট প্রায় সম্পূর্ণভাবে ৩০টি টাইপে ধরা আছে।

**যে ঘাটতিগুলোর কারণে কৃষি গুচ্ছ ও জবি একসাথে ১০০% কভার হচ্ছিল না:**
1. **কৃষি গুচ্ছের ৩০টি আসল প্রশ্ন ও ট্যাগ সম্পূর্ণ অনুপস্থিত:** টাইটেল, ফিল্টার, সমাধান ও ফাঁদ বক্স শুধু জবি-কেন্দ্রিক (`জবি ফাঁদ`, `আসল জবি প্রশ্ন`)। জবি ও কৃষি উভয়েই বারবার আসা "কমন" টাইপ আলাদা করে চেনার ফিল্টার নেই।
2. **৪টি গুরুত্বপূর্ণ কৃষি + কমন টাইপ পুরোপুরি বাদ পড়েছে:**
   - **পর্যায়বৃত্ত গতি:** SHM লেখচিত্র ($v$ বনাম $x$ উপবৃত্ত — `AGRI GST 25-26`), দোলক ঘড়ি দ্রুত/ধীরে চলা, পৃথিবীর কেন্দ্রে $T = \infty$ (`AGRI GST 19-20`) এবং $t \propto N\sqrt{L}$ (`AGRI GST 21-22`)।
   - **আদর্শ গ্যাস:** চার্লসের সূত্রের সেলসিয়াস-দ্বিগুণ ফাঁদ (`AGRI GST 21-22`), গ্যাসের গতিশক্তি ও স্বাধীনতার মাত্রা (`AGRI GST 23-24`), এবং গ্যাস ধ্রুবক $R$-এর একক-মান (`AGRI GST 21-22`)।
   - **পদার্থের গাঠনিক ধর্ম:** ইয়ং-এর গুণাঙ্ক থেকে সরাসরি বিকৃতি/প্রসারণ ম্যাথ (`AGRI GST 22-23`), একক `GPa` ও আইসোট্রপিক বস্তু (`AGRI GST 25-26`)।
   - **সেমিকন্ডাক্টর ও ইলেকট্রনিক্স:** p-n জাংশনের গতীয় রোধ $r_d = \frac{\Delta V}{\Delta I}$ (`AGRI GST 24-25`), হেক্সাডেসিমেল পরের সংখ্যা $(99)_{16} \to (9A)_{16}$ (`AGRI GST 21-22`), এবং ট্রানজিস্টর ক্ষমতা $P = VI$ (`AGRI GST 19-20`)।
3. **ক্যালকুলেটর-ছাড়া সুপার-শর্টকাটের ঘাটতি:** অনেক টাইপে সাধারণ সূত্র থাকলেও পরীক্ষার হলে ৫–১০ সেকেন্ডে ক্যালকুলেটর ছাড়াই অঙ্ক শেষ করার মেন্টাল ম্যাথ হ্যাক (যেমন $26/30 \approx \sqrt{3}/2 \Rightarrow 30^\circ$, $31.4 = 10\pi$ কাটাকাটি, $\pi$-এর সহগ $\div 2 = \Delta x$) আলাদাভাবে হাইলাইট করা নেই।
4. **কুইজ জেনারেটর সীমিত ও ভুলের খাতা নেই:** প্রতিটি টাইপে মাত্র ১০টি স্ট্যাটিক MCQ আছে, এবং ভুল করা প্রশ্নগুলো জমে থাকা **ভুলের খাতা (Mistake Notebook)** কিংবা **জবি/কৃষি মিক্সড মক টেস্ট (-০.২৫ নেগেটিভ মার্কিংসহ)** মোড নেই।

---

## ২. অধ্যায়ভিত্তিক নতুন টাইপ ও আপগ্রেডেড সুপার-শর্টকাট ম্যাপ

### অধ্যায় ১: তড়িৎ প্রবাহের চৌম্বক ক্রিয়া ও চুম্বকত্ব (টাইপ #১–#৫ আপগ্রেড)
- **টাইপ #১ (চৌম্বক বল):** ট্যাগে `AGRI GST 23-24` যুক্ত হবে (জবি + কৃষি উভয়েই সমান্তরালে গতিশীল আধানে $F=0$ সরাসরি এসেছে)। অতিরিক্ত শর্টকাট: বৃত্তাকার পথে ঘূর্ণনে $r = \frac{mv}{qB}$ এবং পর্যায়কাল $T = \frac{2\pi m}{qB}$ (বেগ $v$-নিরপেক্ষ!)।
- **টাইপ #৩ (ভূ-চৌম্বকত্ব ও বিনতি কোণ):** `AGRI GST 25-26` ($B = 30\,\mu\text{T}, H = 26\,\mu\text{T} \Rightarrow \delta = ?$) এবং `AGRI GST 24-25` ($B = 4\times 10^{-5}\,\text{T}, \delta = 60^\circ \Rightarrow H = ?$) উদাহরণ ও কুইজে যুক্ত হবে।
  - **নতুন ১০-সেকেন্ড শর্টকাট:** ক্যালকুলেটর ছাড়া বিপরীত কোণ বের করতে মনে রাখো $\frac{H}{B} = \cos\delta$ এবং আদর্শ অনুপাত: $0.5 \to 60^\circ$, $0.707 \to 45^\circ$, $0.866 \approx \frac{13}{15} = \frac{26}{30} \to 30^\circ$!
- **টাইপ #৫ (বায়োট-স্যাভার্ট):** সলিনয়েডের কেন্দ্রে $B = \mu_0 n I$ এবং সমান্তরাল দুই তারের প্রতি একক দৈর্ঘ্যে বল $\frac{F}{L} = \frac{\mu_0 I_1 I_2}{2\pi d}$ শর্টকাট যুক্ত হবে।

### অধ্যায় ২: পর্যায়বৃত্ত গতি (টাইপ #৮ আপগ্রেড + নতুন টাইপ #৩১)
- **টাইপ #৮ (সরল ও সেকেন্ড দোলক):** `AGRI GST 23-24, 22-23, 21-22, 20-21, 19-20` যুক্ত হবে।
  - **নতুন সুপার-শর্টকাট ১ (দোলনসংখ্যা + সময় — `AGRI GST 21-22`):** $N$ বার দুলতে সময় $t \propto N\sqrt{L} \implies \frac{t_2}{t_1} = \frac{N_2}{N_1}\sqrt{\frac{L_2}{L_1}}$ (যেমন $50\,\text{cm}$ থেকে $200\,\text{cm}$ ও ৪০ থেকে ৬০ বার দোলন $\Rightarrow t_2 = 1 \times \frac{60}{40} \times \sqrt{4} = 3\text{ min}$)।
  - **নতুন সুপার-শর্টকাট ২ (দৈর্ঘ্য ও দোলনকাল অনুপাত — `AGRI GST 23-24, 22-23`):** $\frac{L_1}{L_2} = \left(\frac{T_1}{T_2}\right)^2$ এবং ক্ষুদ্র শতকরা পরিবর্তনে $\%\Delta T \approx \frac{1}{2}\%\Delta L$ (দৈর্ঘ্য ৪% বাড়লে $T$ বাড়ে ২%)।
- **নতুন টাইপ #৩১ (SHM লেখচিত্র ও দোলক ঘড়ি — `AGRI GST 25-26, 19-20`):**
  - **৫টি গ্রাফ ১-সেকেন্ড টেবিল:** $v\text{–}x \Rightarrow$ **উপবৃত্ত (Ellipse)** (`AGRI GST 25-26`), $a\text{–}x \Rightarrow$ **ঋণাত্মক ঢালের মূলবিন্দুগামী সরলরেখা**, $E_k\text{–}x$ বা $E_p\text{–}x \Rightarrow$ **পরাবৃত্ত (Parabola)**, $T^2\text{–}L \Rightarrow$ **মূলবিন্দুগামী সরলরেখা**, $T\text{–}L \Rightarrow$ **পরাবৃত্ত**।
  - **পৃথিবীর কেন্দ্রে / কৃত্রিম উপগ্রহে ($g = 0$):** $T = \infty$ (অসীম), $f = 0$ (`AGRI GST 19-20`)।
  - **দোলক ঘড়ি ও পাহাড়ের উচ্চতা:** গ্রীষ্মকালে $L\uparrow \Rightarrow T\uparrow \Rightarrow$ ঘড়ি ধীরে চলে (সময় হারায়); দিনে হারানো সময় $\Delta t \approx 86400\frac{h}{R}$।

### অধ্যায় ৩: আদর্শ গ্যাস ও গ্যাসের গতিতত্ত্ব (টাইপ #১১, #১২, #১৫ আপগ্রেড + নতুন টাইপ #৩২)
- **টাইপ #১১ (গ্যাস সূত্রাবলি):** **চার্লসের সূত্র** ($\frac{V_1}{T_1} = \frac{V_2}{T_2}$) এবং **`AGRI GST 21-22` সেলসিয়াস দ্বিগুণ ফাঁদ** যুক্ত হবে: $30^\circ\text{C}$ কে সেলসিয়াসে দ্বিগুণ ($60^\circ\text{C}$) করলে আয়তন দ্বিগুণ হয় না—বরং $\frac{V_2}{V_1} = \frac{60+273}{30+273} = \frac{333}{303} \approx 1.1$ গুণ হয়!
- **টাইপ #১২ (মূল গড় বর্গ বেগ):** `AGRI GST 23-24, 21-22, 20-21` যুক্ত হবে।
  - **নতুন শর্টকাট ১ (অর্ধেক/গুণিতক বেগ — `AGRI GST 21-22`):** $T_2 = n^2 T_1$। STP-তে ($273\,\text{K}$) অর্ধেক বেগ ($n = 1/2$) $\Rightarrow T_2 = \frac{273}{4} = 68.25\,\text{K} = -204.75^\circ\text{C}$।
  - **নতুন শর্টকাট ২ (ক্যালকুলেটর ছাড়া কক্ষতাপমাত্রায় বেঞ্চমার্ক — `AGRI GST 20-21`):** $27^\circ\text{C}$ ($300\,\text{K}$)-এ $\sqrt{3RT} = \sqrt{7482.6} \approx 86.5$; তাই $c_{\text{rms}} \approx \frac{86.5}{\sqrt{M_{\text{kg}}}}$। সরাসরি মনে রাখো: $\text{O}_2 \approx 483.5\,\text{m/s}$, $\text{N}_2 \approx 517\,\text{m/s}$, $\text{H}_2 \approx 1930\,\text{m/s}$!
- **নতুন টাইপ #৩২ (গ্যাসের গতিশক্তি, স্বাধীনতার মাত্রা ও গ্যাস ধ্রুবক $R$ — `AGRI GST 23-24, 21-22`):**
  - $E_k = \frac{f}{2}nRT$ (প্রতি অণু $\frac{f}{2}k_BT$); একপরমাণুক ($\text{He, Ne, Ar}$): $f=3$, দ্বিপরমাণুক ($\text{O}_2, \text{N}_2, \text{H}_2$): $f=5$, বহুপরমাণুক ($\text{CO}_2, \text{CH}_4$): $f=6$।
  - $R$-এর ৩টি একক-মান: $8.314\,\text{J mol}^{-1}\text{K}^{-1}$, $0.0821\,\text{L atm mol}^{-1}\text{K}^{-1}$, $1.987 \approx 2\,\text{cal mol}^{-1}\text{K}^{-1}$ (`AGRI GST 21-22`)।

### অধ্যায় ৪: পদার্থের গাঠনিক ধর্ম (টাইপ #১৬, #১৮, #১৯ আপগ্রেড + নতুন টাইপ #৩৩)
- **টাইপ #১৬ (স্থিতিস্থাপক গুণাঙ্ক ও মাত্রা):** `AGRI GST 25-26` (একক `GPa` ও **আইসোট্রপিক বস্তু**: সবদিকে স্থিতিস্থাপক বৈশিষ্ট্য সমান) যুক্ত হবে।
- **টাইপ #১৮ ও #১৯:** `AGRI GST 25-26` (স্পর্শকোণ $> 90^\circ$ হলে তরল কঠিনকে ভেজাবে না) এবং `AGRI GST 19-20` (পৃষ্ঠটানের কারণে পানির ফোঁটা গোলাকার হয়) যুক্ত হবে।
- **নতুন টাইপ #৩৩ (ইয়ং-এর গুণাঙ্ক গাণিতিক সমস্যা: বিকৃতি, প্রসারণ ও কৃতকাজ — `AGRI GST 22-23`):**
  - সূত্র: $\text{বিকৃতি} = \frac{F}{\pi r^2 Y}$, $l = \frac{FL}{\pi r^2 Y}$, কৃতকাজ $W = \frac{1}{2}Fl = \frac{1}{2}\times \text{পীড়ন}\times\text{বিকৃতি}\times\text{আয়তন}$।
  - **নতুন ১০-সেকেন্ড শর্টকাট (`31.4 = 10π` কাটাকাটি হ্যাক — `AGRI GST 22-23`):** বলের মান $3.14, 6.28, 31.4, 62.8$ দেখলেই তাকে $k\pi$ ধরো যাতে $\pi r^2$-এর $\pi$ এক সেকেন্ডে কেটে যায়! যেমন $F = 31.4 = 10\pi$, $r = 10^{-3}\,\text{m}$, $Y = 5\times 10^9 \implies \text{বিকৃতি} = \frac{10\pi}{\pi \times 10^{-6} \times 5\times 10^9} = 2\times 10^{-3}$।

### অধ্যায় ৫: ভৌত আলোকবিজ্ঞান (টাইপ #২১, #২২, #২৪ আপগ্রেড)
- **টাইপ #২১ (দশা ও পথ পার্থক্য):** `AGRI GST 23-24` ($\Delta\phi = \frac{3\pi}{2} \implies \Delta x = \frac{3\lambda}{4}$) যুক্ত হবে।
  - **নতুন ১-সেকেন্ড শর্টকাট:** *"$\pi$-এর সহগকে $2$ দিয়ে ভাগ করে পাশে $\lambda$ বসাও!"* যেমন $\frac{\pi}{2} \to \frac{\lambda}{4}$, $\frac{\pi}{4} \to \frac{\lambda}{8}$, $\frac{3\pi}{2} \to \frac{3\lambda}{4}$। আর উল্টোটা চাইলে $\lambda$-এর সহগকে $2\pi$ দিয়ে গুণ!
- **টাইপ #২২ (ইয়ং-এর দ্বি-চির):** ব্যতিচার (সব ডোরার প্রস্থ সমান $\beta$) বনাম একক চির অপবর্তন (কেন্দ্রীয় চরম দ্বিগুণ চওড়া $2\beta$, বাকিগুলো ক্রমশ সরু) তুলনা যুক্ত হবে।
- **টাইপ #২৪ (তড়িৎচৌম্বকীয় তরঙ্গ ও বর্ণালি):** `AGRI GST 23-24` (সর্বোচ্চ কম্পাঙ্ক = গামা রশ্মি) এবং `AGRI GST 19-20` (আল্ট্রাসাউন্ড/শব্দ তড়িৎচৌম্বকীয় নয়) যুক্ত হবে।
  - **নতুন নেমোনিক শর্টকাট:** **"র-মা-অ-দৃ-অ-এ-গা"** (রেডিও → মাইক্রো → অবলোহিত → দৃশ্যমান → অতিবেগুনি → এক্স-রে → গামা) — বাম থেকে ডানে গেলে **কম্পাঙ্ক ($f$) ও শক্তি ($E$) বাড়ে, তরঙ্গদৈর্ঘ্য ($\lambda$) কমে**।

### অধ্যায় ৬: সেমিকন্ডাক্টর ও ইলেকট্রনিক্স (টাইপ #২৬, #২৮, #২৯ আপগ্রেড + নতুন টাইপ #৩৪)
- **টাইপ #২৬ (ডোপিং):** `AGRI GST 19-20` (P-টাইপ তৈরিতে বোরন) যুক্ত হবে।
  - **নতুন বাংলা নেমোনিক:** **P-type (৩-যোজী/গ্রহীতা)** = *"ব-আ-গ্যা-ই"* ($\text{B, Al, Ga, In}$); **N-type (৫-যোজী/দাতা)** = *"না-পা-আস-সাব-বি"* ($\text{N, P, As, Sb, Bi}$)।
- **টাইপ #২৮ (সংখ্যা পদ্ধতি):** `AGRI GST 21-22` দুটি প্রশ্নই যুক্ত হবে: $(10111)_2 = (23)_{10}$ এবং **হেক্সাডেসিমেল পরের সংখ্যা** $(99)_{16} + 1 = (9A)_{16}$!
  - **নতুন হেক্সাডেসিমেল/অক্টাল শর্টকাট:** হেক্সাডেসিমেলে `9`-এর পরে `A` (`10`) আসে (`10` বা `A0` নয়!), `F`-এর পরে `0` বসে হাতে `1` থাকে (`9F + 1 = A0`, `FF + 1 = 100`)। অক্টালে `7`-এর পরে `10` (`77_8 + 1 = 100_8`)।
- **নতুন টাইপ #৩৪ (p-n জাংশনের গতীয় রোধ ও ট্রানজিস্টর ক্ষমতা/লাভ — `AGRI GST 24-25, 19-20`):**
  - **গতীয় রোধ:** $r_d = \frac{\Delta V}{\Delta I}$। **মিলি-অ্যাম্পিয়ার শর্টকাট:** $r_d = \frac{\Delta V \times 1000}{\Delta I_{\text{mA}}}$ (`AGRI GST 24-25`: $\frac{0.1 \times 1000}{400} = 0.25\,\Omega$)।
  - **তড়িৎ ক্ষমতা ও প্রবাহ:** $I = \frac{P}{V}$ (`AGRI GST 19-20`: $P = 10\,\text{mW}, V = 9\,\text{V} \implies I = \frac{10}{9}\,\text{mA} \approx 1.11\,\text{mA}$)।
  - **ভোল্টেজ লাভ ও ক্ষমতা লাভ:** $A_v = \beta\frac{R_L}{R_i}$, $A_p = \beta^2\frac{R_L}{R_i}$।

---

## ৩. Google AI Studio (Remix)-এর জন্য কপি-পেস্ট মাস্টার প্রম্পট

নিচের কোড ব্লকের পুরো প্রম্পটটি কপি করে **Google AI Studio**-তে তোমার বর্তমান `JnU-Physics` প্রজেক্টের **Remix / Update** বক্সে পেস্ট করে রান করো। এটি তোমার বর্তমান ডিজাইন, কালার, KaTeX, ৪৫-সেকেন্ড টাইমার ও `localStorage` ঠিক রেখে জবি + কৃষি গুচ্ছের ১০০% কভারেজ, আপগ্রেডেড শর্টকাট, নতুন ৪টি টাইপ, ভুলের খাতা এবং মক টেস্ট যুক্ত করে দেবে।

```markdown
You are upgrading my existing React + TypeScript + Vite + Tailwind + KaTeX web application (`JnU-Physics`) into a **100% Complete, Self-Sufficient Physics Mastery App for BOTH Jagannath University (জবি 'ক') AND Bangladesh Agriculture Cluster (কৃষি গুচ্ছ / AGRI GST)** — strictly for the **6 chapters currently in this repo**, while making the architecture cleanly modular so I can add Chapters 7+ later.

### 1. STRICT DESIGN & ARCHITECTURE PRESERVATION RULES
- **KEEP the exact visual design system, layout, typography, colors, dark/light mode, and calm academic aesthetic** of the current app (`#F7F8FA` / `#0B1120`, Indigo `#4f46e5` primary, Violet drawer toggle, Rose trap box, Emerald mastery badges, compact sticky header, horizontal chapter tabs, KaTeX `MathText` / `MathBlock`, WebAudio `soundEngine`).
- **DO NOT break existing Type IDs `#1` through `#30`** so existing `localStorage` mastery progress remains compatible. Assign the 4 new missing Master Types IDs **`#31`, `#32`, `#33`, and `#34`** inside their respective chapter files so the 6 chapters expand cleanly from **30 → 34 Master Types** covering 100% of all 64 real past questions (34 JnU A + 30 AGRI GST) from Chorcha.net.
- Keep all user-facing UI text, formulas, explanations, traps, and shortcuts in **natural, crisp Bengali + standard LaTeX math (`$...$`)**.

### 2. DATA SCHEMA UPGRADE (`src/types/physics.ts` & `src/data/chapters.ts`)
1. Extend `PhysicsTypeItem` in `src/types/physics.ts` with:
   - `examFocus: 'both' | 'jnu' | 'agri'` (so users can filter by exam relevance: `সব` | `জবি + কৃষি কমন` | `জবি` | `কৃষি গুচ্ছ`).
   - `speedShortcut: string` — a dedicated **⚡ ১০-সেকেন্ড ক্যালকুলেটর-ছাড়া শর্টকাট** callout shown cleanly right above the action buttons (or top of the expanded drawer) on every `TypeCard`.
   - Keep `jnuTrap` renamed or labeled in UI as **জবি ও কৃষি ফাঁদ — সতর্ক থাকো** (keep the property name or alias cleanly without breaking types).
2. Update `ChapterMeta` in `src/data/chapters.ts`:
   - Replace `jnuHighlight` with dual-exam highlights (e.g., `জবি ৭টি + কৃষি ৩টি = ১০টি প্রশ্ন`, etc.) and update `typeCount` (`magnetism: 5`, `periodic_motion: 6`, `ideal_gas: 6`, `matter_properties: 6`, `physical_optics: 5`, `semiconductor: 6`).
   - Update brand title in `src/App.tsx` header & hero to **`জবি 'ক' + কৃষি গুচ্ছ পদার্থবিজ্ঞান`** (6 অধ্যায় · ৩৪টি সেলফ-সাফিশিয়েন্ট মাস্টার টাইপ · ৬৪টি আসল প্রশ্নব্যাংক এনালাইসিস).

### 3. EXACT CHAPTER-BY-CHAPTER CONTENT & SHORTCUT UPGRADES (MUST IMPLEMENT ALL)

#### Chapter 1: `src/data/ch1_magnetism.ts` (Types #1–#5 — 5 Types)
- **Type #1 (`examFocus: 'both'`):** Add `AGRI GST 23-24` tag & example (parallel charge $F_m = 0$). Add bonus note/shortcut for circular path in magnetic field: $r = \frac{mv}{qB}$ and $T = \frac{2\pi m}{qB}$ (independent of speed $v$).
- **Type #2 (`examFocus: 'jnu'`):** Keep Hysteresis Loop & soft iron vs steel, add `speedShortcut`: "ট্রান্সফরমার/তড়িৎচুম্বক = নরম লোহা ($\chi$ সর্বোচ্চ, সরু লুপ); স্থায়ী চুম্বক = ইস্পাত ($H_c$ বেশি)"।
- **Type #3 (`examFocus: 'both'`):** Add BOTH real Agri examples:
  1. `AGRI GST 25-26`: $B = 30\,\mu\text{T}, H = 26\,\mu\text{T} \Rightarrow \cos\delta = \frac{26}{30} = \frac{13}{15} \approx 0.8667 = \frac{\sqrt{3}}{2} \Rightarrow \delta = 30^\circ$.
  2. `AGRI GST 24-25`: $B = 4\times 10^{-5}\,\text{T}, \delta = 60^\circ \Rightarrow H = B\cos 60^\circ = 2\times 10^{-5}\,\text{T}$.
  - Add `speedShortcut`: "ক্যালকুলেটর ছাড়া $\cos\delta = H/B$ চিনবে: $0.5 \to 60^\circ$, $0.707 \to 45^\circ$, $0.866 \approx 13/15 \to 30^\circ$!"
- **Type #4 (`examFocus: 'jnu'`):** Add `speedShortcut`: "$L = \frac{\varepsilon\,dt}{dI} \Rightarrow 1\,\text{H} = \text{V}\cdot\text{s}\cdot\text{A}^{-1} = \Omega\cdot\text{s}$ ($s$-এর ঘাত সবসময় $+1$)!"
- **Type #5 (`examFocus: 'both'`):** Add Solenoid formula $B = \mu_0 n I$ and force between two parallel wires $F/L = \frac{\mu_0 I_1 I_2}{2\pi d}$ (same direction = attract, opposite = repel).

#### Chapter 2: `src/data/ch2_periodic_motion.ts` (Types #6–#10 + NEW #31 — 6 Types)
- **Type #8 (`examFocus: 'both'`):** Add real Agri tags & examples (`AGRI GST 23-24, 22-23, 21-22, 20-21`):
  - `AGRI GST 23-24`: $T_1:T_2 = 2:3 \implies L_1:L_2 = 4:9$.
  - `AGRI GST 22-23`: $L_1=100\,\text{cm}, T_1=2\,\text{s}, L_2=64\,\text{cm} \implies T_2 = 2\sqrt{64/100} = 1.6\,\text{s}$.
  - `AGRI GST 21-22`: $50\,\text{cm}$ দোলক ১ মিনিটে ৪০ বার দোলে; $200\,\text{cm}$ হলে ৬০ বার দুলতে সময় = $1 \times \frac{60}{40} \times \sqrt{\frac{200}{50}} = 3\text{ মিনিট}$!
  - Add `speedShortcut`: "দোলনসংখ্যা + দৈর্ঘ্য শর্টকাট: $t \propto N\sqrt{L} \implies \frac{t_2}{t_1} = \frac{N_2}{N_1}\sqrt{\frac{L_2}{L_1}}$ এবং ক্ষুদ্র পরিবর্তনে $\%\Delta T \approx \frac{1}{2}\%\Delta L$!"
- **NEW Type #31 (`id: 31`, `chapterId: 'periodic_motion'`, `tier: 'high'`, `examFocus: 'agri'`):**
  - Title: **`সরল ছন্দিত গতির লেখচিত্র (Graphs) ও দোলক ঘড়ি (পৃথিবীর কেন্দ্র/পাহাড়)`**
  - Exam tags: `['AGRI GST 25-26, 19-20 (২টি MCQ) · কমন কনসেপ্ট']`
  - Formulas:
    1. ৫টি আদর্শ SHM লেখচিত্র: $v\text{–}x \Rightarrow \text{উপবৃত্ত (Ellipse)}$, $a\text{–}x \Rightarrow \text{ঋণাত্মক ঢালের সরলরেখা}$, $E_k/E_p\text{–}x \Rightarrow \text{পরাবৃত্ত}$, $T^2\text{–}L \Rightarrow \text{সরলরেখা}$, $T\text{–}L \Rightarrow \text{পরাবৃত্ত}$।
    2. পৃথিবীর কেন্দ্রে বা কৃত্রিম উপগ্রহে ($g=0$): $T = \infty$ (অসীম), $f = 0$ (`AGRI GST 19-20`)।
    3. দোলক ঘড়ি দ্রুত/ধীরে ও পাহাড়ের উচ্চতা: গ্রীষ্মে $L\uparrow \Rightarrow T\uparrow \Rightarrow \text{ধীরে চলে}$; দিনে হারানো সময় $\Delta t \approx 86400\frac{h}{R}$।
  - Solved examples: `AGRI GST 25-26` ($v$ vs $x$ graph = Ellipse) and `AGRI GST 19-20` (pendulum at Earth's center $\Rightarrow T = \infty$).

#### Chapter 3: `src/data/ch3_ideal_gas.ts` (Types #11–#15 + NEW #32 — 6 Types)
- **Type #11 (`examFocus: 'both'`):** Add **Charles's Law** ($\frac{V_1}{T_1} = \frac{V_2}{T_2}$) and real example **`AGRI GST 21-22`**: স্থির চাপে $30^\circ\text{C}$ তাপমাত্রায় আয়তন $10\,\text{L}$; সেলসিয়াস স্কেলে তাপমাত্রা দ্বিগুণ ($60^\circ\text{C}$) করলে নতুন আয়তন = $\frac{333}{303} \approx 1.1$ গুণ (২ গুণ নয়—ভয়ংকর কৃষি ফাঁদ!)।
- **Type #12 (`examFocus: 'both'`):** Add `AGRI GST 23-24, 21-22, 20-21` tags & examples:
  - `AGRI GST 21-22`: STP ($273\,\text{K}$)-এর অর্ধেক $c_{\text{rms}}$ হবে $T_2 = \frac{273}{4} = 68.25\,\text{K} = -204.75^\circ\text{C}$ তাপমাত্রায়।
  - `AGRI GST 20-21`: $27^\circ\text{C}$ উষ্ণতায় $\text{O}_2$ অণুর $c_{\text{rms}} = \sqrt{\frac{3\times 8.314\times 300}{32\times 10^{-3}}} \approx 483.5\,\text{m s}^{-1}$।
  - Add `speedShortcut`: "কক্ষতাপমাত্রায় ($27^\circ\text{C}$) বেঞ্চমার্ক মুখস্থ রাখো: $\text{O}_2 \approx 483.5\,\text{m/s}$, $\text{N}_2 \approx 517\,\text{m/s}$, $\text{H}_2 \approx 1930\,\text{m/s}$ এবং $c_{\text{rms}} \propto \sqrt{T/M}$!"
- **Type #15 (`examFocus: 'both'`):** Add `AGRI GST 23-24` tag & example ($R = \frac{f}{F}\times 100\%$).
- **NEW Type #32 (`id: 32`, `chapterId: 'ideal_gas'`, `tier: 'high'`, `examFocus: 'agri'`):**
  - Title: **`গ্যাসের গতিশক্তি, স্বাধীনতার মাত্রা ($f$) ও গ্যাস ধ্রুবক ($R$)-এর একক-মান`**
  - Exam tags: `['AGRI GST 23-24, 21-22 (২টি MCQ) · উচ্চ গুরুত্ব']`
  - Formulas:
    1. গতিশক্তি ও স্বাধীনতার মাত্রা: $E_k = \frac{f}{2}nRT$ (১ অণু: $\frac{f}{2}k_BT$); একপরমাণুক $f=3$, দ্বিপরমাণুক $f=5$, বহুপরমাণুক $f=6$।
    2. সর্বজনীন গ্যাস ধ্রুবক $R$-এর মান: $8.314\,\text{J mol}^{-1}\text{K}^{-1} = 0.0821\,\text{L atm mol}^{-1}\text{K}^{-1} \approx 2\,\text{cal mol}^{-1}\text{K}^{-1}$।
    3. বোল্টজম্যান ধ্রুবক $k_B = \frac{R}{N_A} = 1.38\times 10^{-23}\,\text{J K}^{-1}$।
  - Solved examples: `AGRI GST 23-24` (গতিশক্তি তুলনা) and `AGRI GST 21-22` (STP-তে $R$-এর মান)।

#### Chapter 4: `src/data/ch4_matter_properties.ts` (Types #16–#20 + NEW #33 — 6 Types)
- **Type #16 (`examFocus: 'both'`):** Add `AGRI GST 25-26` (২টি MCQ): স্থিতিস্থাপক গুণাঙ্কের একক (`GPa` / `Pa` / `N m^-2`) এবং **আইসোট্রপিক (Isotropic) বস্তু** (সবদিকে স্থিতিস্থাপক বৈশিষ্ট্য সমান)।
- **Type #18 (`examFocus: 'both'`):** Add `AGRI GST 25-26` example (স্পর্শকোণ $> 90^\circ$ হলে তরল কঠিনকে ভেজাবে না)।
- **Type #19 (`examFocus: 'both'`):** Add `AGRI GST 19-20` example (পৃষ্ঠটানের কারণে পানির ফোঁটা গোলাকার হয়)।
- **NEW Type #33 (`id: 33`, `chapterId: 'matter_properties'`, `tier: 'high'`, `examFocus: 'agri'`):**
  - Title: **`ইয়ং-এর গুণাঙ্ক গাণিতিক সমস্যা (বিকৃতি, প্রসারণ ও তারে সঞ্চিত কাজ)`**
  - Exam tags: `['AGRI GST 22-23 (MCQ) · উচ্চ গুরুত্ব']`
  - Formulas:
    1. বিকৃতি ও দৈর্ঘ্য প্রসারণ: $\text{বিকৃতি} = \frac{F}{\pi r^2 Y}$, $l = \frac{FL}{\pi r^2 Y}$।
    2. তার টেনে প্রসারণে কৃতকাজ: $W = \frac{1}{2}Fl = \frac{1}{2}Y(\text{বিকৃতি})^2 V$।
    3. ব্যাসার্ধ ও দৈর্ঘ্য পরিবর্তনের অনুপাত: $l \propto \frac{L}{r^2}$ (ব্যাসার্ধ দ্বিগুণ করলে প্রসারণ $1/4$ গুণ হয়)।
  - `speedShortcut`: "বলের মান $3.14, 6.28, 31.4, 62.8$ দেখলেই তাকে $k\pi$ ধরো যাতে $\pi r^2$-এর $\pi$ এক সেকেন্ডে কেটে যায়!"
  - Solved example: `AGRI GST 22-23` ($r = 10^{-3}\,\text{m}, F = 31.4\,\text{N}, Y = 5\times 10^9\,\text{N m}^{-2} \implies \text{বিকৃতি} = 2\times 10^{-3}$)।

#### Chapter 5: `src/data/ch5_physical_optics.ts` (Types #21–#25 — 5 Types)
- **Type #21 (`examFocus: 'both'`):** Add `AGRI GST 23-24` ($\Delta\phi = \frac{3\pi}{2} \implies \Delta x = \frac{3\lambda}{4}$) to quick table & solved examples.
  - Add `speedShortcut`: "$\pi$-এর সহগকে $2$ দিয়ে ভাগ করে পাশে $\lambda$ বসাও! যেমন $\frac{3\pi}{2} \to \frac{3}{4}\lambda$, $\frac{\pi}{2} \to \frac{\lambda}{4}$, $\frac{\pi}{4} \to \frac{\lambda}{8}$!"
- **Type #22 (`examFocus: 'jnu'`):** Add concise note distinguishing Interference (equal fringe width $\beta$) vs Single-slit Diffraction (central max width $= 2\beta$).
- **Type #24 (`examFocus: 'both'`):** Add `AGRI GST 23-24` (সর্বোচ্চ কম্পাঙ্ক = গামা রশ্মি) and `AGRI GST 19-20` (আল্ট্রাসাউন্ড/শব্দ তরঙ্গ তড়িৎচৌম্বকীয় নয়).
  - Add `speedShortcut`: "বর্ণালি নেমোনিক: **র-মা-অ-দৃ-অ-এ-গা** (বাম থেকে ডানে $f\uparrow, E\uparrow, \lambda\downarrow$); আর $\alpha, \beta$, ক্যাথোড, আল্ট্রাসাউন্ড কখনো তড়িৎচৌম্বকীয় নয়!"

#### Chapter 6: `src/data/ch6_semiconductor.ts` (Types #26–#30 + NEW #34 — 6 Types)
- **Type #26 (`examFocus: 'both'`):** Add `AGRI GST 19-20` (P-type ডোপিংয়ে বোরন/ত্রিযোজী মৌল).
  - Add `speedShortcut`: "**P-type (৩-যোজী)** = ব-আ-গ্যা-ই ($\text{B, Al, Ga, In}$); **N-type (৫-যোজী)** = না-পা-আস-সাব-বি ($\text{N, P, As, Sb, Bi}$); $\text{SiAs}$ = Extrinsic, একক $\text{As}$ = নয়!"
- **Type #28 (`examFocus: 'both'`):** Upgrade to cover **হেক্সাডেসিমেল ও অক্টাল সংখ্যা পদ্ধতি**! Add BOTH real Agri examples:
  1. `AGRI GST 21-22`: $(99)_{16}$-এর পরের সংখ্যা $= (9A)_{16}$ (ফাঁদ: $100$ বা $A0$ নয়!)।
  2. `AGRI GST 21-22`: $(10111)_2 = 16 + 0 + 4 + 2 + 1 = (23)_{10}$।
  - Add `speedShortcut`: "হেক্সাডেসিমেলে `9`-এর পর `A`, `F`-এর পর `0` ও হাতে `1` (`99→9A`, `9F→A0`, `FF→100`); অক্টালে `7`-এর পর `10`!"
- **NEW Type #34 (`id: 34`, `chapterId: 'semiconductor'`, `tier: 'high'`, `examFocus: 'agri'`):**
  - Title: **`p-n জংশনের গতীয় রোধ ($r_d$) ও ট্রানজিস্টর ক্ষমতা/ভোল্টেজ লাভ ম্যাথ`**
  - Exam tags: `['AGRI GST 24-25, 19-20 (২টি MCQ) · উচ্চ গুরুত্ব']`
  - Formulas:
    1. p-n জংশনের গতীয় রোধ: $r_d = \frac{\Delta V}{\Delta I} = \frac{\Delta V \times 1000}{\Delta I_{\text{mA}}}$ (`AGRI GST 24-25`)।
    2. ট্রানজিস্টর/সার্কিট তড়িৎ ক্ষমতা: $P = VI \implies I = \frac{P}{V}$ (`AGRI GST 19-20`)।
    3. ভোল্টেজ লাভ ও ক্ষমতা লাভ: $A_v = \beta\frac{R_L}{R_i}$, $A_p = \beta^2\frac{R_L}{R_i}$।
  - Solved examples: `AGRI GST 24-25` ($\Delta V = 0.1\,\text{V}, \Delta I = 400\,\text{mA} \implies r_d = 0.25\,\Omega$) and `AGRI GST 19-20` ($9\,\text{V}, 10\,\text{mW} \implies I = 1.11\,\text{mA}$)।

### 4. QUIZ ENGINE, MISTAKE NOTEBOOK & REAL MOCK TEST UPGRADES
1. **Upgrade Generators (`src/utils/generators/gen_ch1..ch6.ts` & `src/utils/quizEngine.ts`):**
   - Add full generators for new Types `#31`, `#32`, `#33`, `#34` (at least 10 unique MCQs each, including true parametric random-number variations where numeric!).
   - Expand existing upgraded types (`#1, #3, #8, #11, #12, #16, #21, #24, #26, #28`) with the new Agri GST question patterns and mental-math step-by-step explanations.
   - Update `src/utils/quizEngine.test.ts` so all 34 types pass uniqueness, valid `correctIndex`, and round-robin tests.
2. **Exam Focus Filter Bar in `src/App.tsx`:**
   - Add a compact pill filter beside the existing Tier filter: **`সব`** | **`জবি + কৃষি কমন`** | **`জবি`** | **`কৃষি গুচ্ছ`**.
   - Display a subtle pill badge on each `TypeCard` showing `জবি + কৃষি কমন` (emerald/indigo), `জবি` (indigo), or `কৃষি গুচ্ছ` (teal).
3. **Mistake Notebook (`ভুলের খাতা`) in `src/utils/storage.ts` & `src/App.tsx`:**
   - Automatically record any question answered incorrectly inside `PracticeModal` into `localStorage` (store up to 40 recent mistakes with `typeId`, `question`, `selectedIndex`).
   - Add a compact button in the hero toolbar: **`ভুলের খাতা (N)`** which opens a clean modal allowing the user to review or re-practice ONLY their missed questions and clear a mistake once solved correctly!
4. **Real Timed Mini-Mock Mode (`মক টেস্ট: ১৫ প্রশ্ন · -০.২৫ নেগেটিভ`) in `src/App.tsx`:**
   - Add a second hero CTA button **`মক টেস্ট (১৫ প্রশ্ন)`** beside `র‍্যান্ডম ৪৫s প্র্যাকটিস`.
   - Draws 15 balanced unique MCQs across all 6 chapters (or active chapter), runs an **11-minute countdown**, tracks **correct (`+1`), wrong (`-0.25`), skipped (`0`)**, calculates exact net score (`মোট নম্বর`), and shows a per-chapter weak-type summary at the end with one-click buttons to jump directly to weak types!

### 5. PLUG-AND-PLAY SCALABILITY FOR FUTURE CHAPTERS (Ch 7+)
- Refactor `src/data/index.ts` and `src/utils/quizEngine.ts` so registering a future chapter (`ch7_...`) requires adding just ONE chapter data file + ONE generator file + ONE entry in `CHAPTERS` without touching UI components.
- Ensure `npm run build` / TypeScript (`tsc --noEmit`) passes cleanly with zero errors.
```

---

## ৪. ভবিষ্যতে নতুন চ্যাপ্টার (অধ্যায় ৭ থেকে পুরো ফিজিক্স) অ্যাড করার রিইউজেবল টেমপ্লেট

এই ৬ অধ্যায় আপডেট হয়ে গেলে, পরবর্তীতে নতুন ২–৩টি অধ্যায় (যেমন: ভেক্টর, নিউটনীয় বলবিদ্যা, কাজ-শক্তি-ক্ষমতা, মহাকর্ষ, তাপগতিবিদ্যা, চলতড়িৎ, আধুনিক পদার্থবিজ্ঞান) চর্চা থেকে এনালাইসিস করে এই একই ওয়েবসাইটে যুক্ত করতে নিচের ছোট রিমিক্স টেমপ্লেটটি ব্যবহার করবে:

```markdown
Add [N] new chapters to my existing `JnU + Agri GST Physics` app without modifying or breaking existing chapters (#1–#34) or `localStorage` mastery data:

- **New Chapter(s):** [অধ্যায়ের নাম ও পত্র]
- **New Type IDs:** Start strictly from `#[পরবর্তী আইডি]`
- **Required Master Types & Real Exam Questions (JnU A + AGRI GST):**
  1. [টাইপের নাম] — [সূত্র, ১০-সেকেন্ড ক্যালকুলেটর-ছাড়া শর্টকাট, আসল জবি/কৃষি উদাহরণ, ফাঁদ]
  2. ...
- Register the new chapter(s) in `src/types/physics.ts`, `src/data/chapters.ts`, `src/data/index.ts`, and `src/utils/quizEngine.ts` with at least 10 unique MCQs per type (parametric where numeric), and verify all tests and build pass.
```
