window.MODULE_CONTENT = window.MODULE_CONTENT || {};

window.MODULE_CONTENT[2] = {
  lessons: {
    3: {
      notes: {
        summary: "Kalima ki 3 aqsam (اِسْم, فِعْل, حَرْف), ahem usool ke Arabi mein Ism ≠ Noun, aur har Ism ki 4 buniyadi baatein (Jins, Adad, Wus'at, I'raab).",
        sections: [
          {
            title: '1. Kalima ki 3 Aqsam (Parts of Speech in Arabic)',
            points: [
              'Arabi zaban mein har ba-ma\'ani lafz (Kalima) sirf 3 mein se ek hota hai: اِسْم (Ism), فِعْل (Feil), ya حَرْف (Harf).',
              'فِعْل (Feil): Woh kalima jisme kisi kaam ka mafhoom ho aur saath koi zamana (past, present, future) bhi paya jaye — maslan نَصَرَ (madad ki).',
              'حَرْف (Harf): Woh kalima jiske apne ma\'ani to hon, magar jab tak usay kisi اِسْم ya فِعْل ke saath na milaya jaye uske ma\'ani waazeh na hon — maslan مِنْ (se / from), فِي (mein / in), لِـ (ke liye / for).',
              'اِسْم (Ism): Jo na فِعْل ho aur na حَرْف ho woh اِسْم hota hai (jaise زَيْد, كِتَاب, مَكَّة, اَلْحَمْد).'
            ],
            table: {
              headers: ['Kalima ki Qism', 'Pehchan', 'English Equivalent', 'Misaal'],
              arabicCols: [3],
              rows: [
                ['Ism (اِسْم)', 'Na kaam+zamana, na mohtaj-e-ghair', 'Noun, Pronoun, Adjective, Adverb, Interjection', 'زَيْد ، صَالِح ، أَنَا'],
                ['Feil (فِعْل)', 'Kaam + Zamana dono maujood hon', 'Verb', 'نَصَرَ ، يَنْصُرُ'],
                ['Harf (حَرْف)', 'Doosre kalima ke baghair ma\'ani adhoora', 'Preposition, Conjunction, Article', 'مِنْ ، فِي ، لِـ']
              ]
            }
          },
          {
            title: '2. Ahem Usool: Ism ≠ Noun (Arabi ka Ism zyada wasee hai)',
            points: [
              'Ustad ki sakht hidayat: Arabi grammar mein اِسْم ko sirf "Noun" nahi kehna, balki Ism ko Ism hi kehna hai.',
              'English ke 9 Parts of Speech mein se Verb = فِعْل, jabke Preposition, Conjunction aur Article = حَرْف. Baaki 5 (Noun, Pronoun, Adjective, Adverb, Interjection) sab Arabi ke اِسْم mein aate hain.',
              'Misaal: صَالِح (naik) English mein Adjective hai aur أَنَا (main) Pronoun hai — lekin Arabi mein yeh dono bhi اِسْم hain.'
            ]
          },
          {
            title: '3. Ism ko Istemal Karne ke Liye 4 Baatein (CNGS)',
            points: [
              'Kisi bhi اِسْم ko jumle mein istemal karne ya Quran mein pehchanne ke liye 4 baatein janna zaroori hain: (1) جِنْس (Gender), (2) عَدَد (Number), (3) وُسْعَت (Capacity), (4) اِعْرَاب (Status).',
              'Hamesha yaad rakhein: Kisi lafz ka جِنْس ya وُسْعَت tay karne se pehle uske ma\'ani janna zaroori hai. Urdu mein kursi (کُرسِی) aur deewar (دِیوار) be-jaan hone ke bawajood mo\'nas bole jate hain aur qalam (قَلَم) muzakkar — bilkul isi tarah Arabi mein bhi haqiqi aur ghair-haqiqi jins hoti hai.'
            ]
          }
        ]
      },
      quiz: [
        {
          id: 'l3_q1',
          tag: 'Lesson 3 · Kalima Scope (Ism ≠ Noun)',
          prompt: "English ke 9 Parts of Speech mein se 'Adjective', 'Pronoun' aur 'Adverb' Arabi ki kis category mein shamil kiye jate hain?",
          options: ['Feil (فِعْل)', 'Harf (حَرْف)', 'Ism (اِسْم)', 'Sirf Pronoun Ism hai, baaki Harf'],
          answer: 2,
          explanation: 'Arabi mein اِسْم ki wus\'at bohot bari hai: Verb = فِعْل; Preposition/Conjunction/Article = حَرْف; aur baaki sab (Noun, Pronoun, Adjective, Adverb, Interjection) = اِسْم!'
        },
        {
          id: 'l3_q2',
          tag: 'Lesson 3 · Multi-Word Classification',
          prompt: "In teeno kalimaat ko tarteeb se pehchanein: 'نَصَرَ' (madad ki) · 'فِي' (mein) · 'صَالِح' (naik):",
          arabic: 'نَصَرَ  ·  فِي  ·  صَالِح',
          options: ['Ism · Harf · Feil', 'Feil · Harf · Ism', 'Feil · Ism · Harf', 'Harf · Feil · Ism'],
          answer: 1,
          explanation: 'نَصَرَ (kaam + mazi ka zamana) = Feil; فِي (doosre kalima ke baghair adhoora) = Harf; صَالِح (Adjective, bina zamane ke) = Ism!'
        },
        {
          id: 'l3_q3',
          tag: 'Lesson 3 · Masdar vs Feil Trap',
          prompt: "Surah Fatiha ke lafz 'اَلْحَمْدُ' (tamam tareef) aur 'نَعْبُدُ' (hum ibadat karte hain) mein kya buniyadi farq hai?",
          arabic: 'اَلْحَمْدُ  ·  نَعْبُدُ',
          options: ["Dono Feil (kaam wale) hain", "اَلْحَمْدُ Ism, نَعْبُدُ Feil hai", "اَلْحَمْدُ Feil, نَعْبُدُ Ism hai", "Dono Harf (madadgar) hain"],
          answer: 1,
          explanation: 'Feil hone ke liye kaam KE SAATH zamana (past/present/future) hona lazmi hai! اَلْحَمْدُ mein zamana nahi, is liye woh اِسْم hai.'
        },
        {
          id: 'l3_q4',
          tag: 'Lesson 3 · Splitting Attached Kalimaat',
          prompt: "Lafz 'بِسْمِ اللّٰهِ' aur 'لِلّٰهِ' mein kitne kalimaat jure hue hain (تَقْسِيم)?",
          arabic: 'بِسْمِ اللّٰهِ  ·  لِلّٰهِ',
          options: ["بِسْمِ 1 kalima · لِلّٰهِ 1 kalima", "بِسْمِ 2 kalimaat · لِلّٰهِ 2 kalimaat", "بِسْمِ Feil+Ism · لِلّٰهِ Ism+Harf", "بِسْمِ Ism+Harf · لِلّٰهِ Feil+Ism"],
          answer: 1,
          explanation: 'Arabi mein kayi Harf agle Ism se jur kar likhe jate hain: بِـ (se/saath) + اِسْم; aur لِـ (ke liye) + اللّٰه!'
        },
        {
          id: 'l3_q5',
          tag: 'Lesson 3 · Why Urdu Gender Misleads',
          prompt: "Agar koi student Urdu bol-chaal dekh kar Arabi mein 'قَلَم' ya 'كُرْسِيّ' ka gender tay kare to kyun dhoka kha sakta hai?",
          options: ["Urdu mein sab lafz muzakkar hain", "Arabi gender rules Urdu se alag hain", "Arabi mein be-jaan ka gender nahi", "قَلَم aur كُرْسِيّ Urdu ke lafz hain"],
          answer: 1,
          explanation: 'Har zaban ka apna ghair-haqiqi gender nizam hota hai — Urdu mein "dahi" ya "kursi" dekh kar Arabi Ism ki jins tay nahi ki ja sakti.'
        },
        {
          id: 'l3_q6',
          tag: 'Lesson 3 · English "Verb / Preposition / Conjunction" Mapping',
          prompt: "English ke 'Preposition', 'Conjunction' aur 'Article' (in, and, the) Arabi ke kis kalima ke tehat aate hain?",
          options: ['Ism', 'Feil', 'Harf', 'Masdar'],
          answer: 2,
          explanation: 'Preposition (مِنْ، فِي), Conjunction (وَ، فَـ، ثُمَّ) aur Article (اَلْـ) — yeh teeno Arabi mein حَرْف hain.'
        },
        {
          id: 'l3_q7',
          tag: 'Lesson 3 · Spot the Non-Ism',
          prompt: "In chaar Qurani alfaaz mein se kaunsa lafz ISM NAHI hai?",
          options: ["ذٰلِكَ (Ishaara)", "الَّذِينَ (Mausool)", "كَفَرُوا (Feil Mazi)", "عَذَابٌ (Noun/Ism)"],
          answer: 2,
          explanation: 'ذٰلِكَ (Ism Ishaara), الَّذِينَ (Ism Mausool) aur عَذَابٌ (Noun) sab Ism hain; jabki كَفَرُوا mein kaam + mazi ka zamana hai is liye woh Feil hai!'
        },
        {
          id: 'l3_q8',
          tag: 'Lesson 3 · Pronouns Are Ism',
          prompt: "Arabi mein 'هُوَ' (woh), 'أَنْتَ' (tu) aur 'نَحْنُ' (hum) ko English ki tarah alag 'Pronoun' kehne ke bajaye buniyadi taur par kya shumar karte hain?",
          options: ['Harf', 'Ism', 'Feil', 'Zarf sirf'],
          answer: 1,
          explanation: 'Arabi mein tamam zamaair (Pronouns) اِسْم ke andar shamil hain aur jumle mein Ism jaisa hi kirdar ada karte hain.'
        },
        {
          id: 'l3_q9',
          tag: 'Lesson 3 · Meaning First Rule',
          prompt: "Kisi Arabi Ism ko jumle mein istemal karne se pehle janne wali 4 buniyadi baatein (properties) kaunsi hain?",
          options: ["Huroof, Harakaat, Shadd, Tanween", "Jins, Adad, Wus'at, I'raab", "Zamana, Fa'il, Maf'ool, Harf", "Qamari, Shamsi, Wasl, Gol Taa"],
          answer: 1,
          explanation: 'Har Ism ke 4 buniyadi pehlu: جِنْس (Gender), عَدَد (Number), وُسْعَت (Capacity) aur اِعْرَاب (Status).'
        },
        {
          id: 'l3_q10',
          tag: 'Lesson 3 · Interjection & Adverb Test',
          prompt: "Urdu/Arabi mein 'سُبْحَانَ' ya 'يَوْمَ' aur English ke 'Quickly' / 'Alas!' — Arabi grammar ke 3 kalimaat mein yeh kis mein dakhil hain?",
          options: ['Harf', 'Feil', 'Ism', 'Kisi mein nahi'],
          answer: 2,
          explanation: 'Noun, Pronoun, Adjective, Adverb aur Interjection — paanchon Arabi mein اِسْم hi kehte hain!'
        }
      ]
    },

    4: {
      notes: {
        summary: "جِنْس (Gender) ka mukammal frame: مُذَكَّر (default) aur مُؤَنَّث (حقیقی vs غیر حقیقی — علامتی ة/اء/ىٰ aur سماعی ki lists).",
        sections: [
          {
            title: '1. Mo\'nas Pehchanne ka Rule (Frame Method)',
            points: [
              'Arabi mein har اِسْم ya مُذَكَّر hota hai ya مُؤَنَّث. Default rule: Har Ism مُذَكَّر mana jayega jab tak uska مُؤَنَّث hona saabit na ho jaye!',
              '1. حَقِيقِي مُؤَنَّث (Haqiqi / Biological Female): Jo jaandar fard female ho aur us ke muqabil muzakkar maujood ho — maslan اُمّ (maa), بِنْت (beti), أُخْت (behan), اِمْرَأَة (aurat), بَقَرَة (gaye).'
            ]
          },
          {
            title: '2. Ghair-Haqiqi Mo\'nas: Alamati / Qiyasi (عَلَامَتِي)',
            points: [
              '2a. عَلامَتِي مُؤَنَّث: Sab se bari alaamat aakhir mein gol ة (تَاء مَرْبُوطَة) hai — maslan جَنَّة, رَحْمَة, مَدْرَسَة, حَيَاة, غُرْفَة.',
              '2b. Doosri alaamat أَلِفُ التَّأْنِيث hai: اء (Alif Mamdooda, jaise صَفْرَاء zard, عَمْيَاء na-beena) aur ىٰ (Alif Maqsoora, jaise عُظْمٰى sab se azeem, حُسْنٰى sab se achhi).'
            ]
          },
          {
            title: '3. Ghair-Haqiqi Mo\'nas: Sama\'i (سَمَاعِي) — Ahl-e-Arab se Sune Hue',
            points: [
              'Ahl-e-Arab jin be-jaan alfaz ko baghair kisi alaamat ke مُؤَنَّث bolte hain unhein 3 lists mein yaad karein:',
              'List A (4 Categories): (1) Hawaon ke naam (رِيح, صَرْصَر, سَمُوم), (2) Sharab ke naam (خَمْر, خُرْطُوم), (3) Aag ke naam (نَار, جَهَنَّم, جَحِيم, سَعِير, سَقَر), (4) Shehron aur mulkon ke naam (مَكَّة, بَاكِسْتَان, مِصْر).',
              'List B (Jode wale A\'zaa): Woh body parts jo 2-2 hote hain — maslan عَيْن (aankh), أُذُن (kaan), يَد (haath), رِجْل / قَدَم (paon), رُكْبَة (ghutna).',
              'List C (Mutafarriq Alfaz): شَمْس (sooraj), سَمَاء (aasman — asal سَمَاو), أَرْض (zameen), نَفْس (jaan/nafs), حَرْب (jang), دَار (ghar), عَصَا (laathi).'
            ],
            table: {
              headers: ['Sama\'i Category', 'Ma\'ani', 'Misaal (Arabi)'],
              arabicCols: [2],
              rows: [
                ['Hawayein, Sharab, Aag, Shehar/Mulk', 'Wind, Wine, Fire, Cities/Countries', 'رِيح ، صَرْصَر ، خَمْر ، سَعِير ، مِصْر'],
                ['Jode wale A\'zaa', 'Eyes, Ears, Hands, Feet', 'عَيْن ، أُذُن ، يَد ، قَدَم'],
                ['Mutafarriq Sama\'i Mo\'nas', 'Sun, Sky, Earth, Soul, War, Home, Stick', 'شَمْس ، سَمَاء ، أَرْض ، نَفْس ، حَرْب ، دَار ، عَصَا']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l4_q1',
          tag: 'Lesson 4 · Default Gender Rule',
          prompt: "Arabi grammar ka buniyadi usool kya hai agar koi Ism na Haqiqi Mo'nas ho, na us par Mo'nas ki alaamat ho, na woh Sama'i list mein ho?",
          options: ["Usay Urdu ke mutabiq rakhein", "Usay default Muzakkar samjhein", "Usay default Mo'nas samjhein", "Us ka koi gender nahi hota"],
          answer: 1,
          explanation: 'Golden rule: Arabi mein har Ism Muzakkar mana jayega jab tak uska Mo\'nas hona kisi dalil (Haqiqi, Alamati ya Sama\'i) se saabit na ho!'
        },
        {
          id: 'l4_q2',
          tag: 'Lesson 4 · Two Types of Alamat-e-Ta\'nees',
          prompt: "Gol Taa (ة) ke ilawa Mo'nas ki doosri alamati pehchan (أَلِفُ التَّأْنِيث) kin alfaz mein nazar aati hai?",
          options: ["اِسْمُ عَلَم (زَيْد · مَكَّة)", "صَفْرَاء · عَمْيَاء · عُظْمٰى", "كِتَاب · قَلَم · مَسْجِد", "بَاب · بَيْت · قَمَر"],
          answer: 1,
          explanation: 'Alif-e-Ta\'nees ki do shaklein hain: ـَاءُ (Alif Mamdooda: صَفْرَاء، عَمْيَاء) aur ـٰى (Alif Maqsoora: عُظْمٰى، حُسْنٰى)!'
        },
        {
          id: 'l4_q3',
          tag: 'Lesson 4 · Body Parts Trap',
          prompt: "In chaar insaani a'zaa mein se KAUNSA jora bilkul MUZAKKAR hai (ek bhi Mo'nas nahi)?",
          options: [
            'يَد (haath) aur قَدَم (paon)',
            'قَلْب (dil) aur رَأْس (sar)',
            'عَيْن (aankh) aur أُذُن (kaan)',
            'رِجْل (taang) aur عَيْن (aankh)'
          ],
          answer: 1,
          explanation: 'Jism ke jode wale a\'zaa (2-2 hone wale: يَد، قَدَم، عَيْن، أُذُن، رِجْل) Sama\'i Mo\'nas hain; jabke قَلْب، رَأْس aur أَنْف akele-akele hone se Muzakkar!'
        },
        {
          id: 'l4_q4',
          tag: 'Lesson 4 · All Names of Fire & Wind',
          prompt: "Quran mein aane wale alfaz 'سَعِير' (bharakti aag), 'سَقَر' (jahannam), aur 'صَرْصَر' (tez thandi hawa) baghair Gol ة ke Mo'nas kyun hain?",
          arabic: 'سَعِير  ·  سَقَر  ·  صَرْصَر',
          options: ["Haqiqi Mo'nas hone ki wajah se", "Aag aur hawa ke Sama'i Mo'nas", "Default Muzakkar hone ki wajah se", "Aakhir mein Sukun hone ki wajah se"],
          answer: 1,
          explanation: 'Sama\'i Mo\'nas ke 4 bade groups: Hawaon, Sharab, Aag, aur Shehron/Mulkon ke tamam naam!'
        },
        {
          id: 'l4_q5',
          tag: 'Lesson 4 · Contrast Two Words for "Home"',
          prompt: "'بَيْت' aur 'دَار' dono ka matlab 'ghar' hai — lekin Arabi gender ke lehaz se dono mein kya farq hai?",
          arabic: 'بَيْت  ·  دَار',
          options: ["Dono default Muzakkar hain", "بَيْت Muzakkar, دَار Mo'nas", "بَيْت Mo'nas, دَار Muzakkar", "Dono Sama'i Mo'nas hain"],
          answer: 1,
          explanation: 'Mutafarriq Sama\'i Mo\'nas list (شَمْس، سَمَاء، أَرْض، نَفْس، حَرْب، دَار، عَصَا) mein دَار shamil hai, jabke بَيْت default Muzakkar hai.'
        },
        {
          id: 'l4_q6',
          tag: 'Lesson 4 · Spot the Hidden Muzakkar in Quran',
          prompt: "Surah Al-Qamar / Ash-Shams ke in chaar lafzon mein se KAUNSA EK lafz MUZAKKAR hai?",
          options: ['شَمْس (sooraj)', 'سَمَاء (aasman)', 'قَمَر (chaand)', 'عَصَا (laathi)'],
          answer: 2,
          explanation: 'شَمْس، سَمَاء aur عَصَا Sama\'i Mo\'nas hain; jabke قَمَر (chaand) Muzakkar hai!'
        },
        {
          id: 'l4_q7',
          tag: 'Lesson 4 · Haqiqi Mo\'nas Without Gol Taa',
          prompt: "Lafz 'أُمّ' (maa), 'بِنْت' (beti) aur 'أُخْت' (behan) par Gol ة nahi hai, phir bhi yeh kis qism ki Mo'nas hain?",
          arabic: 'أُمّ  ·  بِنْت  ·  أُخْت',
          options: ["Sama'i Mo'nas", "Haqiqi Mo'nas", "Alamati Mo'nas", "Default Muzakkar"],
          answer: 1,
          explanation: 'Haqiqi Mo\'nas mein Gol ة ki zaroorat nahi hoti — biological female hona khud daleel hai (أُمّ، بِنْت، أُخْت).'
        },
        {
          id: 'l4_q8',
          tag: 'Lesson 4 · Cities & Countries Rule',
          prompt: "'مِصْر' (Egypt) aur 'بَاكِسْتَان' (Pakistan) Arabi grammar mein kis category ki wajah se Mo'nas mane jate hain?",
          options: ["Haqiqi Mo'nas", "Sama'i Mo'nas", "Alamati Mo'nas", "Default Muzakkar"],
          answer: 1,
          explanation: 'Shehron aur mulkon ke tamam naam (مَكَّة، مِصْر، بَاكِسْتَان) Sama\'i Mo\'nas shumar hote hain.'
        },
        {
          id: 'l4_q9',
          tag: 'Lesson 4 · Urdu vs Arabic Trap (حَرْب / خَمْر / عَيْن)',
          prompt: "In teen Urdu alfaaz — 'جنگ (حَرْب)', 'شراب (خَمْر)', aur 'زمین (أَرْض)' — ke bare mein kya durust hai?",
          options: ["Teeno Arabi mein Muzakkar hain", "Teeno Arabi mein Sama'i Mo'nas", "Sirf أَرْض Arabi mein Mo'nas hai", "Teeno Arabi mein Alamati Mo'nas"],
          answer: 1,
          explanation: 'حَرْب aur أَرْض mutafarriq list mein aur خَمْر sharab ke naam hone se Sama\'i Mo\'nas hain!'
        },
        {
          id: 'l4_q10',
          tag: 'Lesson 4 · Classify Mixed Set',
          prompt: "'بَقَرَة' (gaye), 'غُرْفَة' (kamra), aur 'نَفْس' (jaan) ko tarteeb se Mo'nas ki aqsam se milayein:",
          arabic: 'بَقَرَة  ·  غُرْفَة  ·  نَفْس',
          options: ["Teeno Alamati Mo'nas hain", "Haqiqi · Alamati · Sama'i", "Sama'i · Haqiqi · Alamati", "Haqiqi · Sama'i · Muzakkar"],
          answer: 1,
          explanation: 'بَقَرَة (jaandar mada = Haqiqi), غُرْفَة (be-jaan + Gol ة = Alamati), aur نَفْس (be-jaan, bina alaamat = Sama\'i)!'
        }
      ]
    },

    5: {
      notes: {
        summary: "Mo'nas chart ki mashq, گول ة wale mardana naam (اُسَامَة، حَمْزَة), aur صِفَت (Adjective) ko مُذَكَّر se مُؤَنَّث banane ka 100% formula.",
        sections: [
          {
            title: '1. Real Gender vs Gol Taa (Exception Check)',
            points: [
              'Agar kisi biological male (mard) ke naam ke aakhir mein گول ة aa jaye to woh مُؤَنَّث nahi banta — حَقِيقِي مُذَكَّر hi rehta hai! Maslan: أُسَامَة, حَمْزَة, طَلْحَة, حُذَيْفَة, خَلِيفَة, عَلَّامَة.',
              'Isi liye Ustad ne kaha tha ke pehle ma\'ani jaanein: أُسَامَة ek sahabi (mard) ka naam hai, lehaza گول ة dekh kar usay Mo\'nas nahi kehna.',
              'Mashq ke ahem alfaz: شِفَاء (shifa — Mo\'nas frame mein fit nahi, lehaza مُذَكَّر), رَحْمَة (Alaamati مُؤَنَّث), رِجْل aur قَدَم (Zauj A\'daa ki wajah se Sama\'i مُؤَنَّث).'
            ]
          },
          {
            title: '2. Sifat (Adjective) ko Muzakkar se Mo\'nas Banane ka Formula',
            points: [
              'Formula: Kisi bhi مُذَكَّر adjective ke aakhiri harf par زَبَر (Zabar) lagayein aur aakhir mein گول ة (Gol Taa) barha dein.',
              'Yaad rakhein: Yeh formula sirf صِفَت (Adjective) par lagta hai, Noun (jaise قَلَم se قَلَمَة) par nahi!'
            ],
            table: {
              headers: ['Muzakkar (Adjective)', 'Mo\'nas (+ Zabar + Gol ة)', 'Ma\'ani'],
              arabicCols: [0, 1],
              rows: [
                ['حَسَن', 'حَسَنَة', 'Achha / Achhi'],
                ['صَالِح', 'صَالِحَة', 'Naik (mard / aurat)'],
                ['جَمِيل', 'جَمِيلَة', 'Khoobsurat'],
                ['مُسْلِم', 'مُسْلِمَة', 'Musalman (mard / aurat)']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l5_q1',
          tag: 'Lesson 5 · Male Names Ending in ة',
          prompt: "'أُسَامَة', 'حَمْزَة', 'طَلْحَة' aur 'حُذَيْفَة' ke aakhir mein Gol ة maujood hai — phir bhi yeh Muzakkar kyun shumar honge?",
          arabic: 'أُسَامَة  ·  حَمْزَة  ·  طَلْحَة',
          options: ["Sama'i Mo'nas hone ki wajah se", "Mardon ke haqiqi naam hone se", "Jama Mukassar hone ki wajah se", "Huroof-e-Qamari ki wajah se"],
          answer: 1,
          explanation: 'Jab koi mardana naam ya laqab (طَلْحَة، حُذَيْفَة، خَلِيفَة، عَلَّامَة) Gol ة par khatam ho tab bhi woh Muzakkar hi rehta hai!'
        },
        {
          id: 'l5_q2',
          tag: 'Lesson 5 · Urdu Gender Trap: شِفَاء',
          prompt: "Urdu mein hum 'shifa mili' (mo'nas) bolte hain — lekin Arabi ke gender rules ke mutabiq 'شِفَاء' kya hai?",
          arabic: 'شِفَاء',
          options: ["Default Muzakkar", "Alamati Mo'nas", "Sama'i Mo'nas", "Haqiqi Mo'nas"],
          answer: 0,
          explanation: 'شِفَاء Urdu mein mo\'nas bola jata hai, magar Arabi mein yeh default Muzakkar hai (har ـَاء wala lafz Mo\'nas nahi hota — sirf woh jo Alif-e-Ta\'nees wale wazn par hon!).'
        },
        {
          id: 'l5_q3',
          tag: 'Lesson 5 · Adjective + Common Living Nouns Formula',
          prompt: "Sifat (Adjective) ko Muzakkar se Mo'nas banane ka formula (aakhiri harf par Zabar + Gol ة) in mein se KIN living nouns par bhi kaam karta hai?",
          options: ["قَلَم -> قَلَمَة · كِتَاب -> كِتَابَة", "أُسْتَاذ -> أُسْتَاذَة · طِفْل -> طِفْلَة", "بَيْت -> بَيْتَة · بَاب -> بَابَة", "مَسْجِد -> مَسْجِدَة · قَمَر -> قَمَرَة"],
          answer: 1,
          explanation: 'Zabar + Gol ة Sifat (صَالِحَة، حَسَنَة، مُسْلِمَة) ke saath-saath aise human nouns (أُسْتَاذَة، تِلْمِيذَة، طِفْلَة، ابْنَة) par bhi lagta hai — be-jaan Nouns par nahi!'
        },
        {
          id: 'l5_q4',
          tag: 'Lesson 5 · Reject Invalid Noun Conversion',
          prompt: "In chaar joron mein se KAUNSA jora qawaid ke lehaz se GHALAT banaya gaya hai?",
          options: [
            'جَمِيل -> جَمِيلَة',
            'تِلْمِيذ -> تِلْمِيذَة',
            'قَلَم -> قَلَمَة',
            'حَسَن -> حَسَنَة'
          ],
          answer: 2,
          explanation: 'قَلَم be-jaan noun hai — us ke aakhir mein ة laga kar Mo\'nas banana ghalat hai!'
        },
        {
          id: 'l5_q5',
          tag: 'Lesson 5 · Body Parts Check: رُكْبَة vs قَدَم',
          prompt: "'قَدَم' (paon), 'رِجْل' (taang) aur 'رُكْبَة' (ghutna) mein se kis par Alamati aur kis par Sama'i daleel lagti hai?",
          arabic: 'قَدَم  ·  رِجْل  ·  رُكْبَة',
          options: ["Teeno Muzakkar hain", "قَدَم/رِجْل Sama'i · رُكْبَة Alamati", "قَدَم/رِجْل Alamati · رُكْبَة Sama'i", "Teeno sirf Alamati Mo'nas hain"],
          answer: 1,
          explanation: 'قَدَم، رِجْل، يَد، عَيْن، أُذُن baghair ة ke Sama\'i Mo\'nas hain; رُكْبَة par to zahiri ة bhi maujood hai!'
        },
        {
          id: 'l5_q6',
          tag: 'Lesson 5 · Titles with ة (خَلِيفَة / عَلَّامَة)',
          prompt: "Laqab 'خَلِيفَة' (ruler) aur 'عَلَّامَة' (bohot bada aalim) kis gender mein istemal hote hain aur kyun?",
          arabic: 'خَلِيفَة  ·  عَلَّامَة',
          options: ["Mo'nas — aakhir mein Gol ة hai", "Muzakkar — mardon ke alqab hain", "Sama'i Mo'nas — Arab se sune hain", "Jama Mukassar — alag hukm hai"],
          answer: 1,
          explanation: 'Ma\'ani hamesha zahiri alaamat par ghalib hote hain — خَلِيفَة aur عَلَّامَة mardon ke liye aate hain is liye Muzakkar!'
        },
        {
          id: 'l5_q7',
          tag: 'Lesson 5 · Color/Defect Adjectives Note',
          prompt: "Kya har Sifat (jaise 'أَزْرَق' neela ya 'أَعْمٰى' andha) ke aakhir mein sirf Gol ة laga kar Mo'nas banaya jata hai?",
          options: ["Haan, har sifat par ة lagti hai", "Nahi, rang/aib sifat alag hoti hain", "Nahi, rang sifat muzakkar rehti hain", "Haan, sirf tafdeel par ة nahi lagti"],
          answer: 1,
          explanation: 'Pehli qism (صَالِح -> صَالِحَة) mein Zabar + ة lagta hai; rang/aib/superlative (صَفْرَاء، عَمْيَاء، عُظْمٰى) ke alag Mo\'nas wazn hote hain.'
        },
        {
          id: 'l5_q8',
          tag: 'Lesson 5 · Classify Mixed Practice List',
          prompt: "In 4 alfaz mein se SIRF EK lafz MUZAKKAR hai — usay pehchanein: 'مِرْوَحَة (pankha) · حُذَيْفَة (sahabi ka naam) · نَافِذَة (khirki) · رَحْمَة (rehmat)':",
          options: ['مِرْوَحَة', 'حُذَيْفَة', 'نَافِذَة', 'رَحْمَة'],
          answer: 1,
          explanation: 'Chaaron ke aakhir mein Gol ة hai, magar حُذَيْفَة ek sahabi (mard) ka naam hone ki wajah se Haqiqi Muzakkar hai!'
        },
        {
          id: 'l5_q9',
          tag: 'Lesson 5 · Convert Set of Adjectives to Mo\'nas',
          prompt: "Teeno sifaat 'كَافِر' · 'مُنَافِق' · 'طَالِب' ki durust Mo'nas shaklein chunein:",
          options: ["كَافِرَا · مُنَافِقَا · طَالِبَا", "كَافِرَة · مُنَافِقَة · طَالِبَة", "كَافِرِة · مُنَافِقِة · طَالِبِة", "كَافِرُة · مُنَافِقُة · طَالِبُة"],
          answer: 1,
          explanation: 'Gol ة se pehle hamesha Zabar aata hai: كَافِرَة، مُنَافِقَة، طَالِبَة!'
        },
        {
          id: 'l5_q10',
          tag: 'Lesson 5 · Check Root Meaning First',
          prompt: "Lafz 'ابْن' (beta) ki Mo'nas shakl aur 'مَدْرَسَة' ka sahi gender tajziya chunein:",
          options: ["ابْنَة Haqiqi · مَدْرَسَة Alamati", "ابْنَة Alamati · مَدْرَسَة Sama'i", "Dono Haqiqi Mo'nas hain", "Dono default Muzakkar hain"],
          answer: 0,
          explanation: 'ابْنَة (beti) jaandar mada hai -> Haqiqi Mo\'nas; مَدْرَسَة be-jaan + Gol ة hai -> Alamati Ghair-Haqiqi Mo\'nas!'
        }
      ]
    },

    6: {
      notes: {
        summary: "عَدَد (Number): وَاحِد (1), مُثَنّٰى (2), جَمْع (3 ya zyada). Har وَاحِد Ism ke 2 مُثَنّٰى banane ka formula (انِ aur يْنِ).",
        sections: [
          {
            title: '1. Adad ki 3 Qismein (Arabi ki Khaas Baat)',
            points: [
              'Urdu aur English mein number 2 tarah ke hote hain (Singular = 1, Plural = 2+). Arabi mein 3 hote hain: وَاحِد (1), مُثَنّٰى / تَثْنِيَة (sirf 2), aur جَمْع (3 ya 3 se zyada).'
            ]
          },
          {
            title: '2. Musanna Banane ka 100% Formula (Copy-Paste x2)',
            points: [
              'Har وَاحِد اِسْم (chahe Noun ho ya Adjective, Muzakkar ho ya Mo\'nas) ke 2 مُثَنّٰى bante hain — dono ke ma\'ani bilkul ek hain (sirf "2"), farq aage چل کر I\'raab mein samajh aayega.',
              'Pehla Musanna (انِ): Aakhiri harf par زَبَر + ا + نِ lagayein (aawaz: āni) — maslan وَلَد se وَلَدَانِ.',
              'Doosra Musanna (يْنِ): Aakhiri harf par زَبَر + يْ + نِ lagayein (aawaz: ayni) — maslan وَلَد se وَلَدَيْنِ.',
              'گول ة ka Rule: Agar lafz ke aakhir mein گول ة ho (jaise صَالِحَة ya جَنَّة), to aage milane par گول ة lambi ت ban jati hai: جَنَّتَانِ / جَنَّتَيْنِ, صَالِحَتَانِ / صَالِحَتَيْنِ.',
              'Quran o Hadith ki Misalein: Surah Ar-Rahman mein جَنَّتَانِ (do jannatein); Jumme ke do khutbe خُطْبَتَانِ; aur Hadith mein كَلِمَتَانِ حَبِيبَتَانِ (do pyaare kalimaat).'
            ],
            table: {
              headers: ['Wahid (1)', 'Musanna 1 (ـَانِ)', 'Musanna 2 (ـَيْنِ)', 'Ma\'ani'],
              arabicCols: [0, 1, 2],
              rows: [
                ['وَلَد', 'وَلَدَانِ', 'وَلَدَيْنِ', 'Do larke'],
                ['بِنْت', 'بِنْتَانِ', 'بِنْتَيْنِ', 'Do larkiyan'],
                ['صَالِحَة', 'صَالِحَتَانِ', 'صَالِحَتَيْنِ', 'Do naik auratein'],
                ['جَنَّة', 'جَنَّتَانِ', 'جَنَّتَيْنِ', 'Do baagh / jannatein'],
                ['دَار', 'دَارَانِ', 'دَارَيْنِ', 'Do ghar (Sawaab-e-Darain)']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l6_q1',
          tag: 'Lesson 6 · Dual vs Plural Boundary',
          prompt: "Arabi mein 'جَمْع' (Plural) kam az kam kitne afraad ya cheezon par shuru hoti hai aur '2' ke liye kya istilah hai?",
          options: ["2 ya zyada Jama; alag qism nahi", "3 ya zyada Jama; 2 Musanna hai", "4 ya zyada Jama; 2-3 Musanna hai", "10 se upar Jama; 2-9 Musanna hai"],
          answer: 1,
          explanation: 'Urdu/English ke bar-aks Arabi mein 3 adad hain: وَاحِد (1), مُثَنّٰى (2), aur جَمْع (3 ya zyada)!'
        },
        {
          id: 'l6_q2',
          tag: 'Lesson 6 · Musanna with Shadd Letter (كُرْسِيّ)',
          prompt: "Mashq: Lafz 'كُرْسِيّ' (aakhir mein Shadd wali يّ) ke dono Musanna kaise banenge?",
          arabic: 'كُرْسِيّ',
          options: ["كُرْسَانِ aur كُرْسَيْنِ", "كُرْسِيَّانِ aur كُرْسِيَّيْنِ", "كُرْسِيَانِ aur كُرْسِيَيْنِ", "كُرْسِيُّونَ aur كُرْسِيِّينَ"],
          answer: 1,
          explanation: 'Formula bilkul ek hai — aakhiri harf (يّ) par Zabar lagayein aur انِ / يْنِ jor dein: كُرْسِيَّانِ aur كُرْسِيَّيْنِ!'
        },
        {
          id: 'l6_q3',
          tag: 'Lesson 6 · Gol Taa Transformation Drill',
          prompt: "In teeno Mo'nas alfaz ke sahi Musanna chunein: 'أُسْتَاذَة' · 'نَافِذَة' · 'خُطْبَة':",
          options: ["أُسْتَاذَةَانِ · نَافِذَةَانِ · خُطْبَةَانِ", "أُسْتَاذَتَانِ · نَافِذَتَانِ · خُطْبَتَانِ", "أُسْتَاذَانِ · نَافِذَانِ · خُطْبَانِ", "أُسْتَاذَتُونَ · نَافِذَتُونَ · خُطْبَتُونَ"],
          answer: 1,
          explanation: 'Aage انِ / يْنِ jorne par gol ة hamesha lambi ت ban jati hai: أُسْتَاذَتَانِ / نَافِذَتَانِ / خُطْبَتَانِ!'
        },
        {
          id: 'l6_q4',
          tag: 'Lesson 6 · Identify All Duals in Famous Hadith',
          prompt: "Sahih Bukhari ki hadith 'كَلِمَتَانِ حَبِيبَتَانِ إِلَى الرَّحْمٰنِ، خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ' mein kul KITNE Musanna (مُثَنّٰى) asma aaye hain?",
          arabic: 'كَلِمَتَانِ حَبِيبَتَانِ ... خَفِيفَتَانِ ... ثَقِيلَتَانِ',
          options: ["2 Musanna", "3 Musanna", "4 Musanna", "5 Musanna"],
          answer: 2,
          explanation: 'Chaar Musanna hain: كَلِمَة -> كَلِمَتَانِ, حَبِيبَة -> حَبِيبَتَانِ, خَفِيفَة -> خَفِيفَتَانِ, ثَقِيلَة -> ثَقِيلَتَانِ! (الرَّحْمٰن aur اللِّسَان aur الْمِيزَان sab Wahid hain!)'
        },
        {
          id: 'l6_q5',
          tag: 'Lesson 6 · Trap: Not Every -āni Ending Is Musanna!',
          prompt: "Upar di gayi hadith mein 'اَللِّسَانِ' aur 'اَلْمِيزَانِ' bhi 'ـَانِ' par khatam ho rahe hain — kya yeh Musanna hain?",
          arabic: 'اَللِّسَانِ  ·  اَلْمِيزَانِ',
          options: ["Haan, dono Musanna hain", "Nahi, dono Wahid hain", "Sirf الْمِيزَانِ Musanna hai", "Dono Jama Salim hain"],
          answer: 1,
          explanation: 'Classical trap! Musanna ki pehchan: ـَانِ hatane ke baad bacha hua lafz asli Wahid hona chahiye (كَلِمَتَانِ -> كَلِمَة ✓; لِسَان -> لِس ✗)!'
        },
        {
          id: 'l6_q6',
          tag: 'Lesson 6 · Dual of Body Parts (أُذُن / عَيْن / يَد)',
          prompt: "'Do kaan', 'do aankhein' aur 'do haath' ki doosri (ـَيْنِ) Musanna shaklein kya hongi?",
          options: ["أُذُنِينَ · عَيْنِينَ · يَدِينَ", "أُذُنَيْنِ · عَيْنَيْنِ · يَدَيْنِ", "أُذْنَانِ · عَيْنَانِ · يَدَانِ", "آذَان · عُيُون · أَيْدِي"],
          answer: 1,
          explanation: 'Musanna ki aawaz ayni (ـَيْنِ — Zabar ke baad Yaa sakin + Zer wala Noon) hoti hai, na ke īna (ـِينَ)!'
        },
        {
          id: 'l6_q7',
          tag: 'Lesson 6 · Contrast -ayni vs -īna',
          prompt: "'مُسْلِمَيْنِ' aur 'مُسْلِمِينَ' mein sirf ek harakat ka farq hai — dono ke ma'ani aur adad mein kya farq hai?",
          arabic: 'مُسْلِمَيْنِ  ·  مُسْلِمِينَ',
          options: ["Dono 2 musalman (Musanna)", "Pehla 2, doosra 3+ musalman", "Pehla 3+, doosra 2 musalman", "Pehla Mo'nas, doosra Muzakkar"],
          answer: 1,
          explanation: 'Bohat ahem farq: Zabar + يْ + نِ (ـَيْنِ) = Musanna (2); Zer + ي + نَ (ـِينَ) = Jama Salim (3+)!'
        },
        {
          id: 'l6_q8',
          tag: 'Lesson 6 · Meaning Check: وَلَدَانِ vs وَلَدَيْنِ',
          prompt: "Tarjume ke aitbar se 'وَلَدَانِ' aur 'وَلَدَيْنِ' mein kya farq hai?",
          arabic: 'وَلَدَانِ  ·  وَلَدَيْنِ',
          options: ["Pehla 2 larke, doosra 3 larke", "Dono ka matlab 2 larke hai", "Pehla Muzakkar, doosra Mo'nas", "Pehla qareeb, doosra door"],
          answer: 1,
          explanation: 'Dono Musanna Muzakkar hain aur dono ka matlab "2 larke" hi hai!'
        },
        {
          id: 'l6_q9',
          tag: 'Lesson 6 · Quranic Dual: جَنَّتَانِ & وَالِدَيْنِ',
          prompt: "'وَلِمَنْ خَافَ مَقَامَ رَبِّهِ جَنَّتَانِ' (Surah Ar-Rahman) mein 'جَنَّتَانِ' aur Urdu lafz 'سَوَابِ دَارَيْنِ' mein 'دَارَيْنِ' ka adad o jins kya hai?",
          arabic: 'جَنَّتَانِ  ·  دَارَيْنِ',
          options: ["Dono Wahid Muzakkar hain", "Dono Musanna Mo'nas hain", "Pehla Dual, doosra Mukassar", "Pehla Jama, doosra Wahid"],
          answer: 1,
          explanation: 'جَنَّة (Alamati Mo\'nas) -> جَنَّتَانِ; دَار (Sama\'i Mo\'nas) -> دَارَيْنِ! Dono Musanna Mo\'nas hain.'
        },
        {
          id: 'l6_q10',
          tag: 'Lesson 6 · Dual of Noun vs Adjective',
          prompt: "Kya Musanna (ـَانِ / ـَيْنِ) formula sirf Sifat (Adjective) par lagta hai ya har Wahid Noun aur Adjective dono par?",
          options: ["Sirf Sifat (Adjective) par", "Har Wahid Ism (Noun/Adj) par", "Sirf jaandar insaanon par", "Sirf Muzakkar asma par"],
          answer: 1,
          explanation: 'Musanna universal copy-paste formula hai: har Wahid Ism (Noun/Adj, Muzakkar/Mo\'nas) ke 2 Musanna bante hain!'
        }
      ]
    },

    7: {
      notes: {
        summary: "جَمْع ki 2 qismein: جَمْع سَالِم (formula wali / sound plural) vs جَمْع مُكَسَّر / جَمْع تَكْسِير (broken plural) — aur -āt ending wale Jama Mukassar traps!",
        sections: [
          {
            title: '1. Jama ki Do Qismein (Salim vs Mukassar / Takseer)',
            points: [
              'جَمْع سَالِم (Sound Plural): Wahid Ism sahi-salim (toote baghair) rehta hai aur aakhir mein formula lagta hai.',
              'جَمْع مُكَسَّر ya جَمْع تَكْسِير (Broken Plural): Wahid Ism ko tod kar naya wazan banaya jata hai. Iska koi universal formula nahi — lughat aur Arabon ke istemal se yaad karni hoti hai.',
              'Mashhoor Trap: أَوْقَات (وَقْت) aur أَصْوَات (صَوْت) ke aakhir mein ـَات hone ke bawajood yeh Jama Salim Mo\'nas NAHI — balki Jama Mukassar (أَفْعَال ke wazan par: و ق ت -> أَوْقَات، ص و ت -> أَصْوَات) hain!'
            ]
          },
          {
            title: '2. Quran aur Urdu ke Mashhoor Jama Mukassar Patterns',
            points: [
              'Achi khabar: Urdu bolne walon ko pehle se darjanon Arabi جَمْع مُكَسَّر yaad hain — sifaat (كِرَام، شِدَاد، طِوَال) ki bhi broken plural banti hai!'
            ],
            table: {
              headers: ['Pattern / Wazan', 'Wahid se Jama Mukassar Misaalein'],
              arabicCols: [],
              rows: [
                ['فُعُول', 'قَلْب (قُلُوب) · بَيْت (بُيُوت) · قَبْر (قُبُور) · أَمْر (أُمُور) · وَجْه (وُجُوه)'],
                ['أَفْعَال', 'بَاب (أَبْوَاب) · سَبَب (أَسْبَاب) · شَكْل (أَشْكَال) · قِسْم (أَقْسَام) · وَقْت (أَوْقَات) · صَوْت (أَصْوَات) · طِفْل (أَطْفَال)'],
                ['فِعَال', 'كَرِيم (كِرَام) · شَدِيد (شِدَاد) · طَوِيل (طِوَال) · غَلِيظ (غِلَاظ) · جَبَل (جِبَال) · بَحْر (بِحَار) · عَبْد (عِبَاد) · رَجُل (رِجَال)'],
                ['مَفَاعِل', 'مَسْجِد (مَسَاجِد) · مَدْرَسَة (مَدَارِس) · مَذْهَب (مَذَاهِب) · مَنْظَر (مَنَاظِر)'],
                ['فُعَلَاء / أَفْعِلَاء', 'عَالِم (عُلَمَاء) · شَهِيد (شُهَدَاء) · نَبِيّ (أَنْبِيَاء) · وَلِيّ (أَوْلِيَاء) · أُذُن (آذَان)']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l7_q1',
          tag: 'Lesson 7 · Alternate Name & Definition',
          prompt: "'جَمْع مُكَسَّر' ko doosre kis Arabi naam se pukara jata hai aur is ki 'سَالِم' se asal farq kya hai?",
          options: ["جَمْع تَثْنِيَة — 2 ke liye", "جَمْع تَكْسِير — Wahid toot kar", "جَمْع مَعْرِفَة — khaas naam", "جَمْع سَالِم — bilkul ek hai"],
          answer: 1,
          explanation: 'جَمْع مُكَسَّر / جَمْع تَكْسِير mein Wahid Ism ka structure toot kar naya wazan ban jata hai (jaise قَلْب -> قُلُوب، كَرِيم -> كِرَام)!'
        },
        {
          id: 'l7_q2',
          tag: 'Lesson 7 · Big Trap: أَوْقَات & أَصْوَات',
          prompt: "'أَوْقَات' (وَقْت ki jama) aur 'أَصْوَات' (صَوْت ki jama) ke aakhir mein 'ـَات' aa raha hai — yeh kaunsi qism ki jama hain?",
          arabic: 'أَوْقَات  ·  أَصْوَات',
          options: ["Jama Salim Mo'nas", "Jama Mukassar", "Musanna (Dual)", "Jama Salim Muzakkar"],
          answer: 1,
          explanation: 'Classical trap! وَقْت aur صَوْت mein ت root letter hai aur dono Muzakkar hain — أَوْقَات aur أَصْوَات broken plural (أَفْعَال) hain, Jama Salim Mo\'nas nahi!'
        },
        {
          id: 'l7_q3',
          tag: 'Lesson 7 · Adjectives Also Have Broken Plurals',
          prompt: "In sifaat (Adjectives) ki durust Jama Mukassar (فِعَال pattern) chunein: 'كَرِيم' · 'طَوِيل' · 'غَلِيظ' · 'شَرِيف':",
          options: [
            'كَرِيمَات · طَوِيلَات · غَلِيظَات',
            'كِرَام · طِوَال · غِلَاظ · شِرَاف!',
            'كُرَم · طُوَل · غُلَظ',
            'Sirf كَرِيمُونَ hi jayiz hai'
          ],
          answer: 1,
          explanation: 'Bohat si sifaat ki Jama Mukassar فِعَال ke wazan par banti hai: كَرِيم -> كِرَام, طَوِيل -> طِوَال, غَلِيظ -> غِلَاظ, شَرِيف -> شِرَاف, شَدِيد -> شِدَاد!'
        },
        {
          id: 'l7_q4',
          tag: 'Lesson 7 · Urdu Pronunciation Traps (أَشْكَال / أَقْسَام)',
          prompt: "Urdu mein aksar log 'اِشکال', 'اِقسام', 'اِسماء' (Zer ke saath) bolte hain — in ki durust Arabi Jama Mukassar kya hai?",
          options: ["اِشْكَال · اِقْسَام · اِسْمَاء", "أَشْكَال · أَقْسَام · أَسْمَاء", "شُكُول · قُسُوم · سُمُوم", "أُشْكَال · أُقْسَام · أُسْمَاء"],
          answer: 1,
          explanation: 'أَفْعَال ke wazan par shuru ka Hamza hamesha ZABAR (أَ) leta hai: أَشْكَال، أَقْسَام، أَسْمَاء، أَعْمَال، أَمْرَاض، أَوْزَان!'
        },
        {
          id: 'l7_q5',
          tag: 'Lesson 7 · Quran Verse: Surah Al-A\'raf (7:179)',
          prompt: "Surah Al-A'raf mein 'لَهُمْ قُلُوبٌ ... وَلَهُمْ أَعْيُنٌ ... وَلَهُمْ آذَانٌ' ke teeno alfaz ke Wahid aur jama ki qism batayein:",
          arabic: 'قُلُوب  ·  أَعْيُن  ·  آذَان',
          options: ["Salim: قَلِب، عَيْن، أُذُن", "Mukassar: قَلْب، عَيْن، أُذُن", "Musanna: قَلْب، عَيْن، أُذُن", "Mix: Salim aur Mukassar"],
          answer: 1,
          explanation: 'Teeno broken plurals hain: قَلْب -> قُلُوب, عَيْن -> أَعْيُن/عُيُون, أُذُن -> آذَان!'
        },
        {
          id: 'l7_q6',
          tag: 'Lesson 7 · Match Pattern مَفَاعِل',
          prompt: "'مَسْجِد -> مَسَاجِد' aur 'مَدْرَسَة -> مَدَارِس' ke saath kaunsa lafz bilkul ISI pattern (مَفَاعِل) par fit hota hai?",
          options: ["أَمْر -> أُمُور", "مَذْهَب -> مَذَاهِب", "فَقِير -> فُقَرَاء", "عَبْد -> عِبَاد"],
          answer: 1,
          explanation: 'مَفَاعِل pattern: مَسَاجِد، مَدَارِس، مَذَاهِب، مَنَاظِر!'
        },
        {
          id: 'l7_q7',
          tag: 'Lesson 7 · Broken Plurals of Common Nouns',
          prompt: "In teeno Wahid asma ke durust Jama Mukassar jore chunein: 'مَرَض' (beemari) · 'فِعْل' (kaam) · 'وَزْن' (wazan):",
          options: [
            'مَرَضُونَ · فِعْلُونَ · وَزْنُونَ',
            'أَمْرَاض · أَفْعَال · أَوْزَان',
            'مُرُوض · فُعُول · وُزُون',
            'مِرَاض · فِعَال · وِزَان'
          ],
          answer: 1,
          explanation: 'Teeno أَفْعَال ke wazan par aate hain: أَمْرَاض، أَفْعَال، أَوْزَان!'
        },
        {
          id: 'l7_q8',
          tag: 'Lesson 7 · Living Pairs: عَبْد, رَجُل, طِفْل, كَلْب',
          prompt: "In chaar alfaz ki durust Jama Mukassar ka jora chunein: 'عَبْد' · 'رَجُل' · 'طِفْل' · 'كَلْب':",
          options: [
            'عِبَاد · رِجَال · أَطْفَال · كِلَاب',
            'عَبْدُون · رَجُلُون · طِفْلُون · كَلْبُون',
            'عُبُود · رُجُول · طُفُول · كُلُوب',
            'أَعْبَاد · أَرْجَال · طِفَال · أَكْلَاب'
          ],
          answer: 0,
          explanation: 'عَبْد -> عِبَاد, رَجُل -> رِجَال, طِفْل -> أَطْفَال, كَلْب -> كِلَاب!'
        },
        {
          id: 'l7_q9',
          tag: 'Lesson 7 · Contrast أَنْبِيَاء vs فُقَرَاء',
          prompt: "'أَنْبِيَاء' (Wahid: نَبِيّ), 'أَوْلِيَاء' (Wahid: وَلِيّ), aur 'عُلَمَاء' (Wahid: عَالِم) — yeh sab kis tarah ki jama hain?",
          arabic: 'أَنْبِيَاء  ·  أَوْلِيَاء  ·  عُلَمَاء',
          options: ["Jama Salim Muzakkar", "Jama Mukassar", "Jama Salim Mo'nas", "Musanna (Dual)"],
          answer: 1,
          explanation: 'Koi universal formula nahi — in sab mein Wahid lafz toot kar broken plural bana hai (عَالِم -> عُلَمَاء, نَبِيّ -> أَنْبِيَاء)!'
        },
        {
          id: 'l7_q10',
          tag: 'Lesson 7 · Identify Odd One Out',
          prompt: "In chaar jama alfaz mein se SIRF EK lafz Jama Salim hai — baaki teen Jama Mukassar hain. Usay chunein:",
          options: ['أَمْوَال (مَال)', 'أَصْوَات (صَوْت)', 'صَالِحُونَ (صَالِح)', 'بُيُوت (بَيْت)'],
          answer: 2,
          explanation: 'صَالِحُونَ mein Wahid صَالِح bina toote salamat hai (Jama Salim Muzakkar); jabki أَمْوَال، أَصْوَات aur بُيُوت broken plurals hain!'
        }
      ]
    },

    8: {
      notes: {
        summary: "جَمْع سَالِم مُذَكَّر (ونَ / ينَ) aur جَمْع سَالِم مُؤَنَّث (اتٌ / اتٍ) banane ke formulas, aur kul 6 sound endings ka khulasa.",
        sections: [
          {
            title: '1. Jama Salim Muzakkar (ـُونَ aur ـِينَ)',
            points: [
              'Ahem Shart: جَمْع سَالِم مُذَكَّر 99.9% sirf صِفَت (Adjectives) wale مُذَكَّر alfaz ki banti hai (maslan مُسْلِم, مُؤْمِن, صَالِح, كَافِر) — قَلَم ya كِتَاب jaise Nouns ki nahi (قَلَمُون galat hoga)!',
              'Pehli Jama (ـُونَ): Aakhiri harf par پَیش (Pesh) + و + نَ lagayein (aawaz: ūna) — maslan صَالِح se صَالِحُونَ.',
              'Doosri Jama (ـِينَ): Aakhiri harf par زِیر (Zer) + ي + نَ lagayein (aawaz: īna) — maslan صَالِح se صَالِحِينَ.'
            ]
          },
          {
            title: '2. Jama Salim Mo\'nas (ـَاتٌ aur ـَاتٍ)',
            points: [
              'Shart: Har گول ة wale مُؤَنَّث lafz ki جَمْع سَالِم مُؤَنَّث ban jati hai, chahe woh صِفَت ho (صَالِحَة, مُسْلِمَة) ya Noun (جَنَّة, آيَة) — magar أُسَامَة jaise mardana naamon ki nahi!',
              'Formula: Aakhiri گول ة ko hata dein, phir پَہلی جگہ ا + تٌ (ātun) aur دُوسری جگہ ا + تٍ (ātin) laga dein — maslan جَنَّة se جَنَّاتٌ / جَنَّاتٍ aur صَالِحَة se صَالِحَاتٌ / صَالِحَاتٍ.'
            ]
          },
          {
            title: '3. Kul 6 Aawazon ka Master Chart (Yaad Karne ki Tarteeb)',
            points: [
              'Ustad ki hidayat: In 6 aawazon ko bilkul isi tarteeb se pakka yaad karein — aage I\'raab mein yeh sab se bara hathyar banengi:'
            ],
            table: {
              headers: ['Adad / Jins', 'Pehli Aawaz (Raf\')', 'Doosri Aawaz (Nasb / Jarr)', 'Misaal'],
              arabicCols: [3],
              rows: [
                ['Musanna (Muzakkar & Mo\'nas)', 'ـَانِ (āni)', 'ـَيْنِ (ayni)', 'مُسْلِمَانِ / مُسْلِمَيْنِ'],
                ['Jama Salim Muzakkar (Adjectives)', 'ـُونَ (ūna)', 'ـِينَ (īna)', 'مُسْلِمُونَ / مُسْلِمِينَ'],
                ['Jama Salim Mo\'nas (Gol ة words)', 'ـَاتٌ (ātun)', 'ـَاتٍ (ātin)', 'مُسْلِمَاتٌ / مُسْلِمَاتٍ']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l8_q1',
          tag: 'Lesson 8 · Sound Masculine Scope',
          prompt: "In mein se kis lafz ki Jama Salim Muzakkar (ـُونَ / ـِينَ) banana qawaid ke KHILAF (ghalat) hai?",
          options: ["مُؤْمِن -> مُؤْمِنُونَ", "مُشْرِك -> مُشْرِكِينَ", "قَلَم -> قَلَمُونَ", "صَالِح -> صَالِحُونَ"],
          answer: 2,
          explanation: 'Jama Salim Muzakkar 99.9% sirf aaqil Sifaat (Adjectives) ki banti hai — be-jaan Nouns (قَلَم -> أَقْلَام, بَاب -> أَبْوَاب) ki nahi!'
        },
        {
          id: 'l8_q2',
          tag: 'Lesson 8 · Sound Feminine Formula Drill',
          prompt: "In chaar Mo'nas alfaz ki durust Jama Salim Mo'nas (Raf' shakl) chunein: 'مُشْرِكَة' · 'عَابِدَة' · 'قَانِتَة' · 'صَائِمَة':",
          options: ["مُشْرِكَتُونَ · عَابِدَتُونَ · قَانِتَتُونَ", "مُشْرِكَاتٌ · عَابِدَاتٌ · قَانِتَاتٌ", "مُشْرِكَةَاتٌ · عَابِدَةَاتٌ · قَانِتَةَاتٌ", "مُشْرِكَيْنِ · عَابِدَيْنِ · قَانِتَيْنِ"],
          answer: 1,
          explanation: 'Gol ة hata kar ا aur تٌ (ātun) / تٍ (ātin) lagane se Jama Salim Mo\'nas banti hai!'
        },
        {
          id: 'l8_q3',
          tag: 'Lesson 8 · Non-Human Nouns in Feminine Sound Plural',
          prompt: "Kya 'بَيِّنَة' (daleel), 'كَلِمَة' (kalima), aur 'آيَة' (ayat) ki Jama Salim Mo'nas ban sakti hai halanki yeh Sifat nahi (Nouns hain)?",
          arabic: 'بَيِّنَة  ·  كَلِمَة  ·  آيَة',
          options: ["Nahi, sirf Sifat ki banti hai", "Haan: بَيِّنَات · كَلِمَات · آيَات", "Nahi, sirf aaqil aurton ki", "Nahi, sirf Musanna banti hai"],
          answer: 1,
          explanation: 'Jama Salim Muzakkar ke bar-aks, Jama Salim Mo\'nas Nouns (جَنَّة -> جَنَّات, آيَة -> آيَات, بَيِّنَة -> بَيِّنَات) aur Adjectives dono ki banti hai!'
        },
        {
          id: 'l8_q4',
          tag: 'Lesson 8 · Male Name Ending in ة Trap',
          prompt: "Agar 'أُسَامَة' ya 'طَلْحَة' ke aakhir mein Gol ة ho, to kya is ki jama 'أُسَامَاتٌ' banayi jayegi?",
          options: ["Haan, kyunki Gol ة hai", "Nahi, yeh mardana naam hain", "Sirf Nasb mein lagta hai", "Sirf Majroor mein lagta hai"],
          answer: 1,
          explanation: 'أُسَامَة، حَمْزَة، طَلْحَة mardana haqiqi naam hain, Mo\'nas nahi — is liye inhein Jama Salim Mo\'nas nahi banaya jata.'
        },
        {
          id: 'l8_q5',
          tag: 'Lesson 8 · Surah At-Tahrim / Al-Ahzab Mashq',
          prompt: "In 4 sifaat ki doosri (ـَاتٍ / ـِينَ) shaklein chunein: 'مُنَافِق (M)' · 'فَاجِرَة (F)' · 'كَافِر (M)' · 'خَالِدَة (F)':",
          options: [
            'مُنَافِقُونَ · فَاجِرَاتٌ · كَافِرُونَ · خَالِدَاتٌ',
            'مُنَافِقِينَ · فَاجِرَاتٍ · كَافِرِينَ · خَالِدَاتٍ',
            'مُنَافِقَيْنِ · فَاجِرَتَيْنِ · كَافِرَيْنِ · خَالِدَتَيْنِ',
            'مُنَافِقَاتٍ · فَاجِرِينَ'
          ],
          answer: 1,
          explanation: 'Doosri aawaz (Nasb/Jarr): Muzakkar -> ـِينَ (مُنَافِقِينَ، كَافِرِينَ); Mo\'nas -> ـَاتٍ (فَاجِرَاتٍ، خَالِدَاتٍ)!'
        },
        {
          id: 'l8_q6',
          tag: 'Lesson 8 · Tell Apart -ātun / -ātin vs Mukassar -āt',
          prompt: "In chaar alfaz mein se kaunsa lafz asal mein Jama Salim Mo'nas NAHI hai?",
          options: ['حُجُرَاتٌ (حُجْرَة)', 'خُطْبَاتٌ (خُطْبَة)', 'أَوْقَاتٌ (وَقْت)', 'طَالِبَاتٌ (طَالِبَة)'],
          answer: 2,
          explanation: 'أَوْقَاتٌ ka Wahid وَقْت (Muzakkar!) hai aur ت root letter hai — yeh Jama Mukassar hai; baaki teeno gol ة se bani Jama Salim Mo\'nas hain!'
        },
        {
          id: 'l8_q7',
          tag: 'Lesson 8 · Spot the 6 Sound Endings Set',
          prompt: "Ustad ke Master Chart ki 6 aawazon ka sahi set (Raf' + Nasb/Jarr) kaunsa hai?",
          options: ["انِ/يْنِ · ونَ/ينَ · اتٌ/اتٍ", "ٌ/ًا/ٍ · انِ/يْنِ · ونَ/ينَ", "ونَ/اتٌ · ينَ/يْنِ · انِ/اتٍ", "ٌ/ً/ٍ · اتٌ/اتٍ · انِ/ونَ"],
          answer: 0,
          explanation: '6 sound endings: Musanna (āni / ayni), Jama Salim Muzakkar (ūna / īna), Jama Salim Mo\'nas (ātun / ātin)!'
        },
        {
          id: 'l8_q8',
          tag: 'Lesson 8 · Vowel Precision Trap (مُسْلِمَيْنِ vs مُسْلِمِينَ)',
          prompt: "Surah Al-Ahzab mein 'اَلْمُسْلِمِينَ' aur ek doosri jagah 'مُسْلِمَيْنِ' (Surah Al-Baqarah 2:128) — dono mein farq kya hai?",
          arabic: 'مُسْلِمِينَ  ·  مُسْلِمَيْنِ',
          options: ["Dono Jama Salim Muzakkar hain", "Pehla 3+ (Jama), doosra 2 (Dual)", "Pehla Dual, doosra Jama hai", "Pehla Muzakkar, doosra Mo'nas"],
          answer: 1,
          explanation: 'Surah Al-Baqarah 2:128 mein Ibrahim (AS) ne 2 afrad (apne aur Ismail AS) ke liye مُسْلِمَيْنِ (Dual) farmaya; jabki مُسْلِمِينَ (Plural) 3+ ke liye hai!'
        },
        {
          id: 'l8_q9',
          tag: 'Lesson 8 · Non-Human Noun + Adjective Check',
          prompt: "Lafz 'صَالِحَاتٍ' aur 'حَسَنَاتٍ' mein aakhiri Kasra (ـَاتٍ) ki buniyad par kya jins aur adad tay hota hai?",
          arabic: 'صَالِحَاتٍ  ·  حَسَنَاتٍ',
          options: ["Wahid Mo'nas Majroor", "Jama Salim Mo'nas", "Musanna Mo'nas", "Jama Mukassar Muzakkar"],
          answer: 1,
          explanation: 'ـَاتٌ / ـَاتٍ Jama Salim Mo\'nas ki pakki nishani hai — yahan ـَاتٍ Nasb ya Jarr ki haalat hai.'
        },
        {
          id: 'l8_q10',
          tag: 'Lesson 8 · Complete Derivation (Wahid -> Dual -> Plural)',
          prompt: "Adjective 'مُؤْمِن' (ek momin mard) se Musanna (Raf'), Jama Salim Muzakkar (Raf'), aur Jama Salim Mo'nas (Raf') ka sahi silsila chunein:",
          options: [
            'مُؤْمِنَيْنِ · مُؤْمِنِينَ · مُؤْمِنَاتٍ',
            'مُؤْمِنَانِ · مُؤْمِنُونَ · مُؤْمِنَاتٌ',
            'مُؤْمِنَانِ · مُؤْمِنِينَ · مُؤْمِنَاتٍ',
            'مُؤْمِنُونَ · مُؤْمِنَانِ · مُؤْمِنَتَانِ'
          ],
          answer: 1,
          explanation: 'Raf\' ki tarteeb: Musanna مُؤْمِنَانِ, Jama Salim Muzakkar مُؤْمِنُونَ, Jama Salim Mo\'nas مُؤْمِنَاتٌ!'
        }
      ]
    },

    9: {
      notes: {
        summary: "وُسْعَت (Capacity): نَكِرَة (Common/Open) vs مَعْرِفَة (Specific/Definite), aur Ma'rifa ki 7 mein se pehli 4 aqsam.",
        sections: [
          {
            title: '1. Wus\'at ke Aitbar se Ism ki 2 Qismein',
            points: [
              'نَكِرَة (Nakira): Aam ya ghair-makhsoos ism jiski capacity bohot zyada ho (maslan وَلَد = koi larka, بِنْت = koi larki, مَسْجِد = koi masjid). Note: Arabi کا مَعْرِفَة English ke sirf Proper Noun se zyada wasee hai.',
              'مَعْرِفَة (Ma\'rifa): Makhsoos ism. Kul 7 aqsam hain, jinmein se Lesson 9 mein pehli 4 aur Lesson 10 mein 5wi parhi.'
            ]
          },
          {
            title: '2. Ma\'rifa ki Pehli 4 Aqsam (Picture Frame)',
            points: [
              'Kisi lafz ka وُسْعَت tay karne ke liye pehle ma\'ani dekhein, phir is picture mein fit karein; fit ho jaye to مَعْرِفَة, warna نَكِرَة.'
            ],
            table: {
              headers: ['Ma\'rifa ki Qism', 'English Term', 'Pehchan / Ma\'ani', 'Misaalein'],
              arabicCols: [3],
              rows: [
                ['1. اِسْمِ عَلَم (Ism \'Alam)', 'Proper Noun', 'Khaas shakhs, shehar ya mulk ka naam', 'زَيْد ، مَكَّة ، بَاكِسْتَان'],
                ['2. اِسْمِ ضَمِير (Ism Zameer)', 'Personal Pronoun', 'He, She, It, I, You, We, His, Her...', 'هُوَ ، هِيَ ، أَنَا'],
                ['3. اِسْمِ اِشَارَة (Ism Ishaara)', 'Demonstrative Pronoun', 'Ishara karne wale alfaz: Yeh / Woh (This/That)', 'هٰذَا ، ذٰلِكَ'],
                ['4. اِسْمِ مَوْصُول (Ism Mausool)', 'Relative / Conjunctive Pronoun', 'Do jumlon ko jodne wale: Jo / Jis / Jin (Who/Which)', 'الَّذِي ، الَّتِي']
              ]
            }
          },
          {
            title: '3. Teen Confusing Alfaz (Urdu vs Arabi Trap)',
            points: [
              'جَنَّة (Jannat): Buniyadi ma\'ani "baagh" hai, lehaza Arabi grammar mein yeh نَكِرَة hai (is par ال lag kar الْجَنَّة banta hai).',
              'مَدِينَة (Madinah): Buniyadi ma\'ani "koi bhi shehar" hai, lehaza yeh bhi نَكِرَة hai (khas shehar ke liye الْمَدِينَة aata hai).',
              'جَهَنَّم (Jahannam): Yeh aag ka proper naam hai, is liye اِسْمِ عَلَم aur مَعْرِفَة hai (aur saath hi Sama\'i مُؤَنَّث bhi!).',
              'Urdu "Woh" ki confusion: Urdu mein "woh" هُوَ (Zameer = He) aur ذٰلِكَ (Ishaara = That) dono ke liye bolte hain, jabke Arabi mein dono alag aur bilkul waazeh hain.'
            ]
          }
        ]
      },
      quiz: [
        {
          id: 'l9_q1',
          tag: 'Lesson 9 · 7 Types of Ma\'rifa Overview',
          prompt: "Arabi grammar mein Ma'rifa ki kul 7 aqsam mein se pehle marhale mein kaunsi 5 buniyadi aqsam parhi jati hain?",
          options: ["Alam, Zameer, Nakira, Sifat, Adad", "Alam, Zameer, Ishaara, Mausool, Al", "Nakira, Wahid, Musanna, Jama, Sifat", "Muzakkar, Mo'nas, Raf', Nasb, Jarr"],
          answer: 1,
          explanation: 'Kul 7 Ma\'rifa aqsam mein se pehle hisse mein 5 buniyadi parhi jati hain: \'Alam, Zameer, Ishaara, Mausool, aur Mu\'arraf bil-Laam!'
        },
        {
          id: 'l9_q2',
          tag: 'Lesson 9 · Urdu "Woh" Trap (هُوَ vs ذٰلِكَ)',
          prompt: "Urdu lafz 'Woh' Arabi ke 'هُوَ' aur 'ذٰلِكَ' dono ke liye bola jata hai — grammar ke lehaz se in dono mein sahi farq kya hai?",
          arabic: 'هُوَ  ·  ذٰلِكَ',
          options: ["Dono Ism Ishaara hain", "هُوَ Zameer · ذٰلِكَ Ishaara", "هُوَ Mausool · ذٰلِكَ Nakira", "Dono Ism 'Alam hain"],
          answer: 1,
          explanation: 'هُوَ (Zameer: He) aur ذٰلِكَ (Ishaara: That) dono Ma\'rifa hain magar alag-alag categories se ta\'alluq rakhte hain!'
        },
        {
          id: 'l9_q3',
          tag: 'Lesson 9 · Ism Mausool in Quran',
          prompt: "'اللّٰهُ الَّذِي خَلَقَ السَّمٰوَاتِ' aur 'نَارُ اللّٰهِ الْمُوقَدَةُ الَّتِي تَطَّلِعُ' mein 'الَّذِي' aur 'الَّتِي' kya hain aur un ka gender kaise tay hua?",
          arabic: 'الَّذِي  ·  الَّتِي',
          options: ["Dono Nakira Ism hain", "Dono Ma'rifa Ism Mausool", "Dono Huroof-e-Qamari hain", "Dono Ism Ishaara hain"],
          answer: 1,
          explanation: 'Ism Mausool (Relative Pronoun) Ma\'rifa hota hai: الَّذِي Muzakkar aur الَّتِي Mo\'nas ke liye aata hai (نَار Sama\'i Mo\'nas hai!).'
        },
        {
          id: 'l9_q4',
          tag: 'Lesson 9 · Three Classic Urdu vs Arabic Traps',
          prompt: "Baghair 'اَلْـ' ke in teeno alfaz ka Wus'at (Capacity) tarteeb se kya hoga: 'جَنَّة' · 'مَدِينَة' · 'جَهَنَّم'?",
          arabic: 'جَنَّة  ·  مَدِينَة  ·  جَهَنَّم',
          options: ["Ma'rifa · Ma'rifa · Ma'rifa", "Nakira · Nakira · Ma'rifa", "Ma'rifa · Nakira · Nakira", "Nakira · Nakira · Nakira"],
          answer: 1,
          explanation: 'Urdu mein teeno khaas lagte hain, magar Arabi mein جَنَّة (koi baagh) aur مَدِينَة (koi shehar) Nakira hain; sirf جَهَنَّم proper noun (Ism \'Alam = Ma\'rifa) hai!'
        },
        {
          id: 'l9_q5',
          tag: 'Lesson 9 · Full Analysis of جَهَنَّم',
          prompt: "Lafz 'جَهَنَّم' ka Gender aur Capacity (Wus'at) dono ek saath pehchanein:",
          arabic: 'جَهَنَّم',
          options: ["Muzakkar · Nakira", "Sama'i Mo'nas · Ma'rifa", "Alamati Mo'nas · Nakira", "Muzakkar · Ma'rifa"],
          answer: 1,
          explanation: 'Aag ke tamam naam Sama\'i Mo\'nas hote hain aur جَهَنَّم ek khaas naam hone se Ism \'Alam (Ma\'rifa) hai!'
        },
        {
          id: 'l9_q6',
          tag: 'Lesson 9 · Contrast مَسْجِد vs فَيْصَل مَسْجِد',
          prompt: "Aam lafz 'مَسْجِد' aur khaas naam 'مَسْجِدُ فَيْصَل / مَسْجِدُ النَّبَوِي' mein Wus'at ka kya farq hai?",
          options: ["Dono Nakira hain", "Sirf مَسْجِد Nakira hai", "Dono Ma'rifa hain", "Sirf مَسْجِد Ma'rifa hai"],
          answer: 1,
          explanation: 'Allah ka ghar hone se aam lafz مَسْجِد Ma\'rifa nahi ban jata — jab tak khaas naam ya اَلْـ na lage woh Nakira rehta hai!'
        },
        {
          id: 'l9_q7',
          tag: 'Lesson 9 · Spot the Nakira Among 4 Pronouns/Names',
          prompt: "In chaar alfaz mein se SIRF EK lafz NAKIRA hai — usay pehchanein:",
          options: ['أَنَا (main)', 'مَكَّة (Makkah)', 'الَّذِي (jo)', 'نَار (koi aag)'],
          answer: 3,
          explanation: 'أَنَا (Zameer), مَكَّة (\'Alam) aur الَّذِي (Mausool) sab Ma\'rifa hain; baghair اَلْـ ke نَار Nakira hai!'
        },
        {
          id: 'l9_q8',
          tag: 'Lesson 9 · Translating Nakira into Urdu',
          prompt: "Nakira aur Ma'rifa ka farq Urdu tarjume mein waazeh karne ke liye Nakira ke saath aam taur par kaunse alfaz lagaye jate hain?",
          options: ["\"Woh khaas / yeh wala\"", "\"Ek / koi / aisa / kuchh\"", "\"Hamara / unka / tera\"", "\"Sab / har / poora\""],
          answer: 1,
          explanation: 'Tarjume ki nishani: Wahid Nakira = "ek / koi / aisa" (كِتَاب = koi kitaab); Jama Nakira = "kuchh" (أَقْلَام = kuchh qalam)!'
        },
        {
          id: 'l9_q9',
          tag: 'Lesson 9 · Classify Four Ma\'rifa Examples',
          prompt: "In chaar alfaz ko tarteeb se sahi Ma'rifa category se milayein: 'زَيْد' · 'نَحْنُ' · 'هٰذَا' · 'الَّتِي':",
          arabic: 'زَيْد  ·  نَحْنُ  ·  هٰذَا  ·  الَّتِي',
          options: [
            'Ishaara · Zameer · \'Alam · Mausool',
            '\'Alam · Zameer · Ishaara · Mausool',
            'Zameer · \'Alam · Mausool · Ishaara',
            'Mausool · Ishaara · Zameer · \'Alam'
          ],
          answer: 1,
          explanation: 'زَيْد (\'Alam), نَحْنُ (Zameer), هٰذَا (Ishaara), الَّتِي (Mausool) — yeh pehli 4 Ma\'rifa aqsam hain!'
        },
        {
          id: 'l9_q10',
          tag: 'Lesson 9 · Meaning First Check for Proper Nouns',
          prompt: "Lafz 'قَلَم' (qalam) aur 'خَالِد' (Khalid) mein se 'خَالِد' kyun Ma'rifa hai?",
          options: ["Aakhir mein د hone se", "Khaas shakhs ka naam hai", "Muzakkar lafz hone se", "Dono asl mein Nakira hain"],
          answer: 1,
          explanation: 'Ma\'rifa aur Nakira ka faisla lafz ke ma\'ani se hota hai — khaas shakhs/jagah ka naam Ism \'Alam (Ma\'rifa) hota hai!'
        }
      ]
    },

    10: {
      notes: {
        summary: "Ma'rifa ki 5wi qism مُعَرَّف بِاللَّام (ال), ہَمْزَۃُ الْوَصْل ka usool, aur حُرُوفِ قَمَرِی و شَمْسِی (14 + 14) ka yaad karne wala jumla.",
        sections: [
          {
            title: '1. Nakira ko Ma\'rifa Banana: ال (Mu\'arraf bil-Laam)',
            points: [
              'Kisi bhi نَكِرَة اِسْم ke shuru mein لَامِ تَعْرِيف (لْ) lagane se woh مَعْرِفَة ban jata hai. Kyunki sakin لْ akele nahi parha ja sakta, isay parhne ke liye shuru mein زَبَر wala ہَمْزَۃُ الْوَصْل (اَ) mangwaya jata hai — yun ال (Al) banta hai (maslan كِتَاب se اَلْكِتَاب).',
              'ہَمْزَۃُ الْوَصْل ka Rule: Jab ال wale lafz ko pichle lafz se mila kar parhein (jaise ذٰلِكَ الْكِتَابُ), to ہَمْزَة parha nahi jata — sirf khaali ا ki shakl mein likha reh jata hai (Saudi Mushaf mein is par chhota ص likha hota hai).',
              'Pehli 4 Ma\'rifa par ال nahi lagta — siwaye un kuchh naamon ke jo Ahl-e-Zaban (Arabon) se ال ke saath sune gaye hain: اَلرُّوم, اَلْقَاهِرَة, اَلْعَبَّاس, اَلْحَسَن, اَلْحُسَيْن!'
            ]
          },
          {
            title: '2. Huroof-e-Qamari vs Huroof-e-Shamsi (14 + 14)',
            points: [
              'Kabhi ال ka لْ saaf parha jata hai (اَلْقَمَر, اَلْكِتَاب) aur kabhi لْ khamoosh reh kar agle harf par تَشْدِيد aa jati hai (اَلشَّمْس, اَلرَّجُل, اَلدَّار).',
              'حُرُوفِ قَمَرِی (14 Huroof — Jahan لْ parha jata hai): Ustad ka diya hua yaad karne ka jumla: حَق کا خَوْف عَجَب غَم ہے — Urdu harf گ aur بھاری حروف nahi balki Arabi ke yeh 14 huroof: ا، ب، ج، ح، خ، ع، غ، ف، ق، ك، م، و، ه، ي (مثال: اَلْقَمَر).',
              'حُرُوفِ شَمْسِی (Baaki 14 Huroof — Jahan لْ nahi parha jata, agle harf par Shadd aati hai): ت، ث، د، ذ، ر، ز، س، ش، ص، ض، ط، ظ، ل، ن (مثال: اَلشَّمْس).',
              'ال ke 2 Ma\'ani: (1) Khaas karna (English "The" ki tarah — maslan الْمَدِينَةُ = woh khaas shehar), (2) Tamam / Istighraq — jaise الْإِنْسَانُ (tamam insaan) ya الْحَمْدُ (har qism ki tareef).'
            ],
            table: {
              headers: ['Qism', 'Tadad', 'Laam ka Hukm', 'Misaal'],
              arabicCols: [3],
              rows: [
                ['Huroof-e-Qamari (حَق کا خوف عجب غم ہے)', '14', 'Laam saaf parha jata hai (لْ)', 'اَلْقَمَر ، اَلْكِتَاب ، اَلْمَسْجِد'],
                ['Huroof-e-Shamsi (baaki 14 huroof)', '14', 'Laam khamoosh, agle harf par Shadd', 'اَلشَّمْس ، اَلرَّجُل ، اَلصَّلَاة']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l10_q1',
          tag: 'Lesson 10 · Hamzatul Wasl Mechanics',
          prompt: "Nakira lafz 'كِتَاب' ko Ma'rifa banane ke liye asal mein sirf 'لْ' (Laam-e-Ta'reef) lagate hain — shuru mein 'اَ' kyun lagana parta hai aur 'ذٰلِكَ الْكِتَابُ' mein iske saath kya hota hai?",
          arabic: 'ذٰلِكَ الْكِتَابُ',
          options: ["Hamzatul Qat' — hamesha parha jata", "Hamzatul Wasl — wasl mein silent", "Tanween ka badal — har haal mein", "Alif-e-Ta'nees — Mo'nas ki nishani"],
          answer: 1,
          explanation: 'Hamzatul Wasl sirf shuru se parhne ki madad ke liye aata hai; pichle lafz se mila kar parhne par (ذٰلِكَ الْكِتَابُ) silent ho jata hai (Saudi Mushaf mein chhota ص lagta hai)!'
        },
        {
          id: 'l10_q2',
          tag: 'Lesson 10 · 14 Qamari Letters Mnemonic',
          prompt: "Huroof-e-Qamari (14 letters jin par اَلْ ka لْ saaf parha jata hai) yaad karne ka mashhoor jumla kya hai?",
          options: ["اَبْجَدْ ہَوَّزْ حُطِّی", "حَق کا خَوْف عَجَب غَم ہے", "یَرْمَلُونَ", "قُطْبُ جَدّ"],
          answer: 1,
          explanation: 'In 14 Qamari letters ke siwa baaki 14 (ت، ث، د، ذ، ر، ز، س، ش، ص، ض، ط، ظ، ل، ن) Shamsi hain jahan لْ silent ho kar agle harf par Shadd aati hai!'
        },
        {
          id: 'l10_q3',
          tag: 'Lesson 10 · Heard-from-Arabs Proper Name Exception',
          prompt: "Aam qayda hai ke Ism 'Alam (Proper Noun) par اَلْ nahi lagta — lekin in mein se KAUNSA group Ahl-e-Zaban (Arabon) ke istemal se اَلْ ke saath hi suna jata hai?",
          options: ["اَلزَّيْد · اَلْخَالِد · اَلْبَاكِسْتَان", "اَلرُّوم · اَلْقَاهِرَة · اَلْعَبَّاس", "اَلْمُحَمَّد · اَلْمَكَّة · اَلْمِصْر", "اَلْحَامِد · اَلْعُمَر · اَلْبَكْر"],
          answer: 1,
          explanation: 'Istisna: اَلرُّوم، اَلْقَاهِرَة، اَلْعَبَّاس، اَلْحَسَن، اَلْحُسَيْن jaise naamon par Ahl-e-Zaban khud اَلْ lagate hain — hum apni marzi se زَيْد par اَلْ nahi laga sakte!'
        },
        {
          id: 'l10_q4',
          tag: 'Lesson 10 · Mixed Qamari vs Shamsi Sort',
          prompt: "Kis option ke CHAARON alfaz Huroof-e-Qamari (لْ saaf parha jayega) se shuru hote hain?",
          options: [
            'اَلْقَمَر · اَلْكِتَاب · اَلْمَسْجِد · اَلْغَاشِيَة',
            'اَلْقَمَر · اَلرَّجُل · اَلْكِتَاب · اَلْجَنَّة',
            'اَلشَّمْس · اَلدَّار · اَلصَّلَاة · اَلنَّاس',
            'اَلْحَمْد · اَلطَّعَام · اَلْبَيْت · اَلْوَلَد'
          ],
          answer: 0,
          explanation: 'ق، ك، م aur غ chaaron Qamari hain! (ر، ش، د، ص، ن، ط sab Shamsi hain).'
        },
        {
          id: 'l10_q5',
          tag: 'Lesson 10 · Shamsi Shadd Rule',
          prompt: "'لَـبَن' (doodh) aur 'رَجُل' (aadmi) aur 'نَار' (aag) par اَلْ lagane par sahi talaffuz kya hoga?",
          options: ["Al-laban · Al-rajul · Al-nār", "Allaban · Ar-rajul · An-nār", "Al-laban · Ar-rajul · Al-nār", "Allaban · Al-rajul · Al-nār"],
          answer: 1,
          explanation: 'ل، ر aur ن teeno Huroof-e-Shamsi hain — is liye Laam-e-Ta\'reef in mein idgham (silent + agle harf par Shadd) ho jata hai!'
        },
        {
          id: 'l10_q6',
          tag: 'Lesson 10 · Generic "All / The Species" Meaning of ال',
          prompt: "English mein 'The cow' se kabhi ek khaas gaye aur kabhi poori nasal (all cows) murad hoti hai — Quran mein 'اَلْحَمْدُ' aur 'إِنَّ الْإِنْسَانَ' mein اَلْ kis ma'ani mein aaya hai?",
          arabic: 'اَلْحَمْدُ  ·  إِنَّ الْإِنْسَانَ',
          options: ["Ek khaas insaan / ek tareef", "Poori jins / tamam afraad", "Sirf Musanna (2) ke liye", "Sirf sawal banane ke liye"],
          answer: 1,
          explanation: 'اَلْ ke 2 ahem istemal: (1) kisi cheez ko khaas ("The") banana, (2) poori jins / tamam afraad (Istighraq: ALL mankind / ALL praise)!'
        },
        {
          id: 'l10_q7',
          tag: 'Lesson 10 · Why Tanween Leaves When ال Enters',
          prompt: "Jab Nakira lafz 'كِتَابٌ' par 'اَلْ' dakhil hota hai to woh 'اَلْكِتَابُ' kyun banta hai, 'اَلْكِتَابٌ' kyun NAHI?",
          arabic: 'كِتَابٌ  ->  اَلْكِتَابُ',
          options: ["اَلْ aur Tanween ikhatte nahi aate", "Tanween sirf Mo'nas par aati hai", "كِتَابٌ yahan Majroor ho jata hai", "Dono ek saath bhi aa sakte hain"],
          answer: 0,
          explanation: 'Golden rule: اَلْ (Ma\'rifa) aur Tanween (Nakira ki nishani) ek dushman ki tarah hain — ek lafz par dono kabhi ikhatte nahi aa sakte!'
        },
        {
          id: 'l10_q8',
          tag: 'Lesson 10 · Spot the Letter That Is Shamsi',
          prompt: "In chaar huroof mein se KAUNSA Harf-e-Shamsi hai (jis par اَلْ ka لْ nahi parha jayega)?",
          options: ['غ (Ghayn)', 'ض (Ḍād)', 'ع (\'Ayn)', 'و (Wāw)'],
          answer: 1,
          explanation: 'غ، ع aur و Qamari letters mein hain; ض (jaise اَلضَّالِّينَ) Shamsi hai jahan لْ silent ho kar ضّ par Shadd aati hai!'
        },
        {
          id: 'l10_q9',
          tag: 'Lesson 10 · Translate Definite vs Indefinite',
          prompt: "'اَلْكُتُبُ' vs 'كُتُبٌ' aur 'اَلْأَقْلَامُ' vs 'أَقْلَامٌ' ka durust Urdu tarjuma jora chunein:",
          options: ["Pehla kuchh, doosra khaas", "Pehla khaas, doosra kuchh", "Dono ka matlab bilkul ek hai", "اَلْ sirf Jama bana deta hai"],
          answer: 1,
          explanation: 'Nakira Jama (كُتُبٌ / أَقْلَامٌ) mein Urdu tarjume mein "kuchh" lagta hai; اَلْ aane par "kuchh" hat kar khaas kitabein/qalam ban jata hai!'
        },
        {
          id: 'l10_q10',
          tag: 'Lesson 10 · Count Exact Qamari Words in Surah Al-Fatiha',
          prompt: "Surah Al-Fatiha ke in chaar اَلْ wale alfaaz mein se kitne Qamari hain: 'اَلْحَمْدُ · اَلْعَالَمِينَ · اَلرَّحْمٰنِ · اَلْمُسْتَقِيمَ'?",
          arabic: 'اَلْحَمْدُ  ·  اَلْعَالَمِينَ  ·  اَلرَّحْمٰنِ  ·  اَلْمُسْتَقِيمَ',
          options: ["1 Qamari, 3 Shamsi", "2 Qamari, 2 Shamsi", "3 Qamari, 1 Shamsi", "4 Qamari, 0 Shamsi"],
          answer: 2,
          explanation: 'ح (اَلْحَمْدُ), ع (اَلْعَالَمِينَ), aur م (اَلْمُسْتَقِيمَ) Qamari hain; sirf ر (اَلرَّحْمٰنِ) Shamsi hai!'
        }
      ]
    },

    11: {
      notes: {
        summary: "اِعْرَاب (Status / Finishing): Urdu vs Arabi I'raab ka farq, I'raab ke lughwi ma'ani ('Arabi banana'), aur 3 haalatein (مَرْفُوع, مَنْصُوب, مَجْرُور).",
        sections: [
          {
            title: '1. Urdu I\'raab vs Arabi I\'raab (Sab se Bara Farq)',
            points: [
              'Urdu imtihan mein اِعْرَاب ka matlab poore lafz par zabar-zer-pesh lagana aur aakhiri harf ko khaali chhorna hota hai.',
              'Arabi mein beech wale zabar-zer-pesh حَرَكَات hain — jabke اصل اِعْرَاب sirf اِسْم ke AAKHIRI harf ki finishing/ending hai!',
              'Lughwi Ma\'ani: اِعْرَاب ka matlab hai "Arabi banana" (jaise hum mazaaq mein "khidki" se "khidkiyun" kehte hain). Baghair finishing ke Arabi lafz likha hi nahi jata.'
            ]
          },
          {
            title: '2. Finishing ke 2 Tareeqe aur I\'raab ki 3 Haalatein',
            points: [
              'Finishing ke 2 tareeqe: (1) حَرَكَت ke zariye (وَاحِد aur جَمْع مُكَسَّر), (2) آوَاز ke zariye (مُثَنّٰى aur جَمْع سَالِم ki 6 aawazein).',
              'Har Arabi اِسْم ke 3 اِعْرَاب (forms/statuses) hote hain: (1) مَرْفُوع (Raf\' — pehli shakl), (2) مَنْصُوب (Nasb — doosri shakl), (3) مَجْرُور (Jarr — teesri shakl).',
              'Wahid Ism (Muzakkar ho ya Mo\'nas) ki finishing: مَرْفُوع par دو پَیش (ٌ), مَنْصُوب par دو زَبَر + ا (ً ا), مَجْرُور par دو زِیر (ٍ).'
            ],
            table: {
              headers: ['Halat-e-I\'raab', 'Pehchan (Wahid Nakira)', 'Rozana ki Misaal (مُحَمَّد)', 'Kahan Parhte Hain?'],
              arabicCols: [2],
              rows: [
                ['1. Marfoo\' (مَرْفُوع / رَفْع)', 'Aakhir mein Do Pesh (ـٌ)', 'مُحَمَّدٌ', 'Pehla Kalima: مُحَمَّدٌ رَّسُولُ اللّٰهِ'],
                ['2. Mansoob (مَنْصُوب / نَصْب)', 'Aakhir mein Do Zabar + Alif (ـًا)', 'مُحَمَّدًا', 'Kalima Shahadat: أَنَّ مُحَمَّدًا عَبْدُهُ...'],
                ['3. Majroor (مَجْرُور / جَرّ)', 'Aakhir mein Do Zer (ـٍ)', 'مُحَمَّدٍ', 'Durood Sharif: صَلِّ عَلٰى مُحَمَّدٍ']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l11_q1',
          tag: 'Lesson 11 · Urdu vs Arabic I\'raab',
          prompt: "Lafz 'كِتَابًا' aur 'مَسْجِدٍ' mein kaunsi harakat asal Arabi 'اِعْرَاب' hai aur beech wali harakaat kya kehlati hain?",
          arabic: 'كِتَابًا  ·  مَسْجِدٍ',
          options: ["Shuru aur beech ki harakaat", "Sirf aakhiri harf ki finishing", "Har harf par lagi alaamat", "Sirf shuru mein aane wala اَلْـ"],
          answer: 1,
          explanation: 'Arabi grammar mein I\'raab sirf aakhiri harf ki haalat/finishing hai, jo jumle mein Ism ka kirdar batati hai!'
        },
        {
          id: 'l11_q2',
          tag: 'Lesson 11 · Literal Meaning of I\'raab',
          prompt: "Lafz 'اِعْرَاب' ke lughwi (literal) ma'ani kya hain?",
          options: ["Kaam karna (verb)", "Arabi banana (finishing)", "Jama banana (plural)", "Mo'nas banana (feminine)"],
          answer: 1,
          explanation: 'اِعْرَاب ka lughwi ma\'ani hai "Arabi banana" — baghair finishing ke koi Arabi Ism adhoora hota hai.'
        },
        {
          id: 'l11_q3',
          tag: 'Lesson 11 · 3 States in Daily Prayers',
          prompt: "Pehle Kalime mein 'مُحَمَّدٌ', Shahadat mein 'مُحَمَّدًا', aur Durood Sharif mein 'مُحَمَّدٍ' kis tarteeb ki misaal hain?",
          arabic: 'مُحَمَّدٌ  ·  مُحَمَّدًا  ·  مُحَمَّدٍ',
          options: ["Majroor -> Mansoob -> Marfoo'", "Marfoo' -> Mansoob -> Majroor", "Mansoob -> Marfoo' -> Majroor", "Marfoo' -> Majroor -> Mansoob"],
          answer: 1,
          explanation: 'ـٌ (Do Pesh) = Marfoo\', ـًا (Do Zabar + ا) = Mansoob, aur ـٍ (Do Zer) = Majroor!'
        },
        {
          id: 'l11_q4',
          tag: 'Lesson 11 · Why Ending Changes Meaning in Arabic',
          prompt: "Agar teen jumlon mein ek hi lafz 'مُحَمَّد' ke aakhir mein ٌ / ًا / ٍ aaye, to kya teeno mein 'مُحَمَّد' ka ma'ani badal jata hai ya jumle mein uska KIRDAR?",
          options: ["Sirf jumle mein status badalta hai", "Har baar naya shakhs murad hota", "Aakhir mein ٍ se Jama banta hai", "Aakhir mein ًا se Mo'nas banta hai"],
          answer: 0,
          explanation: 'I\'raab Ism ka "status/position" (Subject, Object, after Harf-e-Jarr) zahir karta hai, asal ma\'ani ya adad nahi badalta!'
        },
        {
          id: 'l11_q5',
          tag: 'Lesson 11 · Two Finishing Methods',
          prompt: "Ism ki finishing ke do alag tareeqe kin-kin aqsam par lagte hain?",
          options: ["Harakat: Wahid/Mukassar · Aawaz: Dual/Salim", "Harakat: Dual/Salim · Aawaz: Wahid/Mukassar", "Harakat: Mo'nas · Aawaz: Muzakkar", "Sab par sirf aawaz lagti hai"],
          answer: 0,
          explanation: 'Wahid aur Jama Mukassar (harakaat: ـٌ / ـًا / ـٍ); Musanna aur Jama Salim (6 aawazein: انِ/يْنِ، ونَ/ينَ، اتٌ/اتٍ)!'
        },
        {
          id: 'l11_q6',
          tag: 'Lesson 11 · Complete Table Drill (وَالِد / أَب / أَخ)',
          prompt: "In teeno Wahid Nakira asma ki durust Mansoob (Nasb) shaklein chunein: 'وَالِد' · 'أَب' · 'أَخ':",
          options: ["وَالِدٌ · أَبٌ · أَخٌ", "وَالِدًا · أَبًا · أَخًا", "وَالِدٍ · أَبٍ · أَخٍ", "وَالِدً · أَبً · أَخً"],
          answer: 1,
          explanation: 'Aam Wahid Nakira (baghair gol ة ya اء) par Nasb mein do zabar ke saath Alif lazmi hai: وَالِدًا، أَبًا، أَخًا!'
        },
        {
          id: 'l11_q7',
          tag: 'Lesson 11 · Definite (ال) + I\'raab Check',
          prompt: "Jab 'اَلْمُسْلِمُ' par اَلْ laga ho, to us ki Marfoo', Mansoob aur Majroor shaklein kya hongi?",
          options: ["اَلْمُسْلِمٌ · اَلْمُسْلِمًا · اَلْمُسْلِمٍ", "اَلْمُسْلِمُ · اَلْمُسْلِمَ · اَلْمُسْلِمِ", "اَلْمُسْلِمُ · اَلْمُسْلِمَا · اَلْمُسْلِمِي", "اَلْمُسْلِمَ · اَلْمُسْلِمُ · اَلْمُسْلِمِ"],
          answer: 1,
          explanation: 'اَلْ aane par Tanween aur Mansoob wala trailing Alif dono gir jate hain: اَلْمُسْلِمُ / اَلْمُسْلِمَ / اَلْمُسْلِمِ!'
        },
        {
          id: 'l11_q8',
          tag: 'Lesson 11 · Feminine Singular Forms Drill (وَالِدَة / أُمّ / أُخْت)',
          prompt: "In teeno Mo'nas asma ki Majroor (Jarr) shaklein chunein: 'وَالِدَة' · 'أُمّ' · 'أُخْت':",
          options: ["وَالِدَةٌ · أُمٌّ · أُخْتٌ", "وَالِدَةٍ · أُمٍّ · أُخْتٍ", "وَالِدَةً · أُمًّا · أُخْتًا", "وَالِدَتَانِ · أُمَّانِ · أُخْتَانِ"],
          answer: 1,
          explanation: 'Majroor (halat-e-jarr) mein Wahid Nakira — chahe Muzakkar ho ya Mo\'nas — aakhir mein do zer leta hai: وَالِدَةٍ، أُمٍّ، أُخْتٍ!'
        },
        {
          id: 'l11_q9',
          tag: 'Lesson 11 · Distinguish Arabic Terms (رَفْع / نَصْب / جَرّ)',
          prompt: "In joron mein 'Halat' aur 'Haisiyat' ka durust match kaunsa hai?",
          options: ["Raf' Majroor · Nasb Mansoob · Jarr Marfoo'", "Raf' Marfoo' · Nasb Mansoob · Jarr Majroor", "Raf' Marfoo' · Nasb Majroor · Jarr Mansoob", "Raf' Marfoo' · Nasb Mansoob · Jazm Majroor"],
          answer: 1,
          explanation: 'Raf\' -> Marfoo\' (Pesh), Nasb -> Mansoob (Zabar), Jarr -> Majroor (Zer)! (Jazm sirf Feil Muzari\' par aata hai, Ism par nahi).'
        },
        {
          id: 'l11_q10',
          tag: 'Lesson 11 · Identify the Mistake in Wahid I\'raab',
          prompt: "In chaar joron mein se KAUNSA jora (Raf' / Nasb / Jarr) ghalat likha gaya hai?",
          options: [
            'قَلَمٌ / قَلَمًا / قَلَمٍ',
            'مُؤْمِنٌ / مُؤْمِنًا / مُؤْمِنٍ',
            'بَيْتٌ / بَيْتً / بَيْتٍ',
            'بِنْتٌ / بِنْتًا / بِنْتٍ'
          ],
          answer: 2,
          explanation: 'بَيْتٌ ki Nasb shakl mein trailing Alif (بَيْتًا) zaroori hai — بَيْتً bina Alif ke ghalat hai!'
        }
      ]
    },

    12: {
      notes: {
        summary: "Ism ki 3 zaahiri alamaat (ال, تنوین, گول ة), Surah Al-Ghashiyah ki ayat ka grammatically analysis, aur جَمْع مُكَسَّر ka اِعْرَاب.",
        sections: [
          {
            title: '1. Baghair Ma\'ani Jaane Ism Pehchanne ki 3 Zaahiri Alamaat',
            points: [
              '1) Shuru mein ال (Alif-Laam) ka hona — maslan الْغَاشِيَة.',
              '2) Aakhir mein تَنْوِين (دو پَیش ٌ, دو زَبَر ً, دو زِیر ٍ) ka hona — maslan وُجُوهٌ, نَارًا, عَيْنٍ.',
              '3) Aakhir mein گول ة (Gol Taa) ka hona — maslan عَامِلَةٌ, نَاصِبَةٌ, حَامِيَةً. (In teeno mein se koi ek bhi nazar aaye to lafz yaqeenan اِسْم hai!)'
            ]
          },
          {
            title: '2. Jama Mukassar ka I\'raab (= Wahid ke Bilkul Barabar)',
            points: [
              'جَمْع مُكَسَّر (chahe Muzakkar ho ya Mo\'nas) ka I\'raab bhi bilkul وَاحِد ki tarah حَرَكَت se aata hai: مَرْفُوع (ـٌ), مَنْصُوب (ـًا), مَجْرُور (ـٍ).',
              'Misaalein: كُتُبٌ / كُتُبًا / كُتُبٍ — عُيُونٌ / عُيُونًا / عُيُونٍ — وُجُوهٌ / وُجُوهًا / وُجُوهٍ — أَبْوَابٌ / أَبْوَابًا / أَبْوَابٍ.'
            ],
            table: {
              headers: ['Surah Al-Ghashiyah Lafz', 'Jins aur Adad', 'Wus\'at aur I\'raab'],
              arabicCols: [],
              rows: [
                ['وُجُوهٌ (chehre — wahid: وَجْه)', 'Muzakkar (Jama Mukassar)', 'Nakira, Marfoo\' (ـٌ)'],
                ['خَاشِعَةٌ / عَامِلَةٌ / نَاصِبَةٌ', 'Mo\'nas (Gol ة), Wahid', 'Nakira, Marfoo\' (ـٌ)'],
                ['نَارًا حَامِيَةً (dehakti aag)', 'Mo\'nas, Wahid', 'Nakira, Mansoob (ـً)'],
                ['عَيْنٍ آنِيَةٍ (kholta chashma)', 'Mo\'nas (Zauj/Sama\'i + ة), Wahid', 'Nakira, Majroor (ـٍ)']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l12_q1',
          tag: 'Lesson 12 · Spot Ism Without Knowing Meaning',
          prompt: "Agar aap ko lafz ke ma'ani bilkul nahi aate, to kaunsi 3 zaahiri alamaat dekh kar aap 100% yaqeen se keh sakte hain ke lafz ISM hai?",
          options: ["Shadd, Sukun, Khadi Zabar", "ال, Tanween, Gol ة", "Muzakkar, Mo'nas, Zamana", "Waw, Yaa, Alif"],
          answer: 1,
          explanation: 'ال (shuru mein), Tanween (aakhir mein), aur Gol ة (aakhir mein) — teeno sirf Ism ki pakki nishaniyan hain (Feil aur Harf par kabhi nahi aatin)!'
        },
        {
          id: 'l12_q2',
          tag: 'Lesson 12 · Surah Al-Ghashiyah: All 3 Signs Applied',
          prompt: "Surah Al-Ghashiyah ke lafz 'اَلْغَاشِيَةُ' aur 'عَامِلَةٌ نَاصِبَةٌ' mein Ism hone ki kaunsi alamaat maujood hain?",
          arabic: 'اَلْغَاشِيَةُ  ·  عَامِلَةٌ نَاصِبَةٌ',
          options: ["Sirf Shadd aur Sukun", "ال, Tanween aur Gol ة", "Sirf Zabar aur Zer", "Teeno asal mein Feil hain"],
          answer: 1,
          explanation: 'Baghair ma\'ani jaane bhi nishaniyan bata rahi hain ke yeh teeno pakke Ism hain!'
        },
        {
          id: 'l12_q3',
          tag: 'Lesson 12 · Surah Al-Ghashiyah: نَارًا حَامِيَةً vs عَيْنٍ آنِيَةٍ',
          prompt: "'تَصْلٰى نَارًا حَامِيَةً' aur 'تُسْقٰى مِنْ عَيْنٍ آنِيَةٍ' mein dono joron ki I'raabi halat tarteeb se kya hai?",
          arabic: 'نَارًا حَامِيَةً  ·  عَيْنٍ آنِيَةٍ',
          options: ["Marfoo' aur Mansoob", "Mansoob aur Majroor", "Majroor aur Majroor", "Marfoo' aur Marfoo'"],
          answer: 1,
          explanation: 'نَارًا حَامِيَةً (do zabar = Mansoob Wahid Mo\'nas Nakira); عَيْنٍ آنِيَةٍ (do zer = Majroor Wahid Mo\'nas Nakira)!'
        },
        {
          id: 'l12_q4',
          tag: 'Lesson 12 · Jama Mukassar (Muzakkar & Mo\'nas) I\'raab',
          prompt: "'رِجَال' (mard — Jama Mukassar Muzakkar) aur 'نِسَاء' (aurtein — Jama Mukassar Mo'nas) ki teeno shaklein (Raf' / Nasb / Jarr) kaise hongi?",
          arabic: 'رِجَال  ·  نِسَاء',
          options: ["رِجَالُونَ / رِجَالِينَ · نِسَاءَاتٌ / نِسَاءَاتٍ", "رِجَالٌ / رِجَالًا / رِجَالٍ · نِسَاءٌ / نِسَاءً / نِسَاءٍ", "رِجَالَانِ / رِجَالَيْنِ · نِسَاءَانِ / نِسَاءَيْنِ", "Dono ka I'raab kabhi nahi badalta"],
          answer: 1,
          explanation: 'Jama Mukassar chahe Muzakkar ho (رِجَال) ya Mo\'nas (نِسَاء), harakaat se chalta hai (aur نِسَاءً mein اء ki wajah se trailing Alif nahi aata)!'
        },
        {
          id: 'l12_q5',
          tag: 'Lesson 12 · Why حَامِيَةً Has No Trailing Alif',
          prompt: "Surah Al-Ghashiyah mein 'نَارًا' ke aakhir mein Alif likha gaya magar 'حَامِيَةً' ke aakhir mein Alif kyun NAHI likha?",
          arabic: 'نَارًا حَامِيَةً',
          options: ["Kyunki حَامِيَةً Majroor hai", "Kyunki aakhir mein Gol ة hai", "Kyunki حَامِيَةً Sifat hai", "Kyunki yahan typo hua hai"],
          answer: 1,
          explanation: 'نَار par aam qayda laga (نَارًا); jabki Gol ة wale alfaz (حَامِيَةً، جَارِيَةً) par trailing Alif nahi likha jata!'
        },
        {
          id: 'l12_q6',
          tag: 'Lesson 12 · Analyze وُجُوهٌ in Surah Al-Ghashiyah',
          prompt: "'وُجُوهٌ يَوْمَئِذٍ خَاشِعَةٌ' mein 'وُجُوهٌ' kis lafz ki jama hai aur is ka Adad o I'raab kya hai?",
          arabic: 'وُجُوهٌ',
          options: ["Jama Salim · Mansoob", "Jama Mukassar · Marfoo'", "Musanna · Majroor", "Wahid Mo'nas · Raf'"],
          answer: 1,
          explanation: 'وَجْه -> وُجُوه (فُعُول pattern Jama Mukassar) aur do pesh ki wajah se Marfoo\'!'
        },
        {
          id: 'l12_q7',
          tag: 'Lesson 12 · Spot Gender Clue in عَيْنٍ آنِيَةٍ',
          prompt: "'عَيْنٍ' (chashma / aankh) par Gol ة nahi, phir us ki sifat 'آنِيَةٍ' par Gol ة kyun aayi?",
          arabic: 'عَيْنٍ آنِيَةٍ',
          options: ["عَيْن Sama'i Mo'nas hai", "آنِيَةٍ Majroor hone se hai", "عَيْن Jama hone se hai", "مِنْ ne Mo'nas banaya hai"],
          answer: 0,
          explanation: 'عَيْن (aankh/chashma) Sama\'i Mo\'nas hai — aur Arabi mein sifat apni mausoof se jins match karti hai!'
        },
        {
          id: 'l12_q8',
          tag: 'Lesson 12 · Translate and Analyze طَعَامٌ إِلَّا مِنْ ضَرِيعٍ',
          prompt: "Surah Al-Ghashiyah ke 'طَعَامٌ' aur 'ضَرِيعٍ' ki sahi I'raabi halat tarteeb se kya hai?",
          arabic: 'طَعَامٌ  ·  ضَرِيعٍ',
          options: [
            'Marfoo\' aur Majroor',
            'Mansoob aur Marfoo\'',
            'Majroor aur Mansoob',
            'Dono Marfoo\' hain'
          ],
          answer: 0,
          explanation: 'طَعَامٌ (do pesh = Marfoo\'); ضَرِيعٍ (do zer = Majroor)!'
        },
        {
          id: 'l12_q9',
          tag: 'Lesson 12 · Spot the Hidden Non-Ism Trap',
          prompt: "In chaar Quranic alfaz mein se kis lafz par Ism ki teeno zaahiri alamaat (ال، Tanween، Gol ة) mein se EK BHI nahi — aur woh asal mein Feil hai?",
          options: ['الْغَاشِيَةُ', 'خَاشِعَةٌ', 'تَصْلٰى', 'نَارًا'],
          answer: 2,
          explanation: 'الْغَاشِيَةُ (ال+ة), خَاشِعَةٌ (ة+Tanween), نَارًا (Tanween) teeno pakke Ism hain; تَصْلٰى (dakhil hogi) Feil Muzari\' hai!'
        },
        {
          id: 'l12_q10',
          tag: 'Lesson 12 · Complete Plural Table Drill (بَيْت / أَمر / قَلْب)',
          prompt: "In teeno Jama Mukassar ki Mansoob (Nasb) shaklein sahi tarteeb mein chunein: 'بُيُوت' · 'أُمُور' · 'قُلُوب':",
          options: ["بُيُوتٍ · أُمُورٍ · قُلُوبٍ", "بُيُوتًا · أُمُورًا · قُلُوبًا", "بُيُوتَاتٍ · أُمُورَاتٍ · قُلُوبَاتٍ", "بُيُوتٌ · أُمُورٌ · قُلُوبٌ"],
          answer: 1,
          explanation: 'Jama Mukassar bilkul Wahid ki tarah Nasb mein do zabar + trailing Alif leta hai: بُيُوتًا، أُمُورًا، قُلُوبًا!'
        }
      ]
    },

    13: {
      notes: {
        summary: "Mansoob mein ا likhne ke 2 Istisnaat (Exceptions), مُثَنّٰى aur جَمْع سَالِم ka mukammal اِعْرَاب, aur 4-step CNGS tajziya.",
        sections: [
          {
            title: '1. Mansoob mein Do Zabar ke Saath Alif na Likhne ke 2 Istisnaat (Exceptions)',
            points: [
              'Aam Qayda: Jab bhi وَاحِد ya جَمْع مُكَسَّر par دو زَبَر (ً) lagate hain to saath ek ا likha jata hai (maslan كِتَابًا, نَارًا). Lekin 2 jagahon par دو زَبَر ke baad ا NAHI likha jata:',
              'Istisna 1 (گول ة): Jin alfaz ke aakhir mein گول ة aaye — maslan جَارِيَةً, حَامِيَةً, مَرْفُوعَةً (گول ة par sirf دو زَبَر lagti hai, alif nahi).',
              'Istisna 2 (اء — Alif ke baad Hamza): Jin alfaz ke aakhir mein اء (Hamza se pehle Alif) aaye — maslan مَاءً (pani), سَمَاءً (aasman), أَجْزَاءً (hisse).',
              'Barik Farq (Alert!): Agar aakhiri ء se pehle Alif na ho (maslan سُوء ya جُزْء), to woh istisna mein nahi aata — wahan ا zaroor likha jayega: سُوءًا aur جُزْءًا!'
            ],
            table: {
              headers: ['Lafz', 'Mansoob Shakl', 'Alif Aayega?', 'Wajah'],
              arabicCols: [0, 1],
              rows: [
                ['نَار', 'نَارًا', 'Haan', 'Aam qayda'],
                ['جَارِيَة', 'جَارِيَةً', 'Nahi', 'Istisna 1: Aakhir mein گول ة hai'],
                ['مَاء / أَجْزَاء', 'مَاءً / أَجْزَاءً', 'Nahi', 'Istisna 2: Aakhir mein اء hai (do alif ikhatte nahi)'],
                ['جُزْء / سُوء', 'جُزْءًا / سُوءًا', 'Haan', 'ء se pehle Alif nahi (و ya زْ hai)']
              ]
            }
          },
          {
            title: '2. Musanna aur Jama Salim ka I\'raab (6 Aawazein Solved!)',
            points: [
              'Ab Lesson 8 ke sawal ("2 shaklein kyun banin?") ka jawab mil gaya: Pehli aawaz مَرْفُوع hai, aur doosri aawaz مَنْصُوب aur مَجْرُور DONO ke liye istemal hoti hai!',
              'Note: Musanna aur Jama Salim ki 3 alag shaklein nahi balki 2 hi shaklein hoti hain — Nasb aur Jarr ek jaisi hoti hain (context batayega ke woh Mansoob hai ya Majroor).'
            ],
            table: {
              headers: ['Ism ki Qism', 'Marfoo\' (Raf\')', 'Mansoob (Nasb)', 'Majroor (Jarr)'],
              arabicCols: [],
              rows: [
                ['Wahid / Jama Mukassar', 'مُسْلِمٌ / كُتُبٌ', 'مُسْلِمًا / كُتُبًا', 'مُسْلِمٍ / كُتُبٍ'],
                ['Musanna (Muzakkar & Mo\'nas)', 'مُسْلِمَانِ (ـَانِ)', 'مُسْلِمَيْنِ (ـَيْنِ)', 'مُسْلِمَيْنِ (ـَيْنِ)'],
                ['Jama Salim Muzakkar', 'مُسْلِمُونَ (ـُونَ)', 'مُسْلِمِينَ (ـِينَ)', 'مُسْلِمِينَ (ـِينَ)'],
                ['Jama Salim Mo\'nas', 'مُسْلِمَاتٌ (ـَاتٌ)', 'مُسْلِمَاتٍ (ـَاتٍ)', 'مُسْلِمَاتٍ (ـَاتٍ)']
              ]
            }
          },
          {
            title: '3. Full Ism Analysis Formula: CNGS',
            points: [
              'Module 2 ka khulasa ab ek code mein yaad rakhein — CNGS: (C) Capacity / وُسْعَت, (N) Number / عَدَد, (G) Gender / جِنْس, (S) Status / اِعْرَاب.',
              'Misaal: مُؤْمِنُونَ -> (C) Nakira, (N) Jama Salim, (G) Muzakkar, (S) Marfoo\'.'
            ]
          }
        ]
      },
      quiz: [
        {
          id: 'l13_q1',
          tag: 'Lesson 13 · Two Exceptions to Trailing Alif in Mansoob',
          prompt: "Do zabar (Mansoob) lagate waqt kin DO qism ke alfaz ke aakhir mein Alif (ا) NAHI likha jata?",
          options: ["Muzakkar aur Musanna", "Gol ة aur اء wale", "Jama Mukassar aur Feil", "Shadd aur Sukun wale"],
          answer: 1,
          explanation: '2 pakke istisnaat: (1) Gol ة ke baad trailing Alif nahi (جَارِيَةً، اِمْرَأَةً); (2) اء (Alif+Hamza) ke baad Alif nahi (مَاءً، جَزَاءً، نِسَاءً)!'
        },
        {
          id: 'l13_q2',
          tag: 'Lesson 13 · Subtle Hamza Trap: أَجْزَاء vs جُزْء & سُوء',
          prompt: "'أَجْزَاء' (hisse), 'جُزْء' (hissa) aur 'سُوء' (buraai) — teeno ki durust Mansoob shaklein chunein:",
          arabic: 'أَجْزَاء  ·  جُزْء  ·  سُوء',
          options: ["أَجْزَاءً · جُزْءً · سُوءً", "أَجْزَاءً · جُزْءًا · سُوءًا", "أَجْزَاءًا · جُزْءًا · سُوءًا", "أَجْزَاءًا · جُزْءً · سُوءً"],
          answer: 1,
          explanation: 'Bohat barik rule: Sirf tab Alif nahi lagta jab Hamza se PEHLE Alif ho (أَجْزَاءً، سَمَاءً، نِسَاءً)! Agar Hamza se pehle زْ ya و ho to Alif zaroori hai (جُزْءًا، سُوءًا)!'
        },
        {
          id: 'l13_q3',
          tag: 'Lesson 13 · Surah Al-Ghashiyah Jannah Passage',
          prompt: "'فِيهَا سُرُرٌ مَّرْفُوعَةٌ وَأَكْوَابٌ مَّوْضُوعَةٌ وَنَمَارِقُ مَصْفُوفَةٌ' — 'سُرُرٌ' aur 'أَكْوَابٌ' kis qism ki jama aur kis I'raab mein hain?",
          arabic: 'سُرُرٌ  ·  أَكْوَابٌ',
          options: ["Jama Salim · Marfoo'", "Jama Mukassar · Marfoo'", "Musanna · Marfoo'", "Wahid Mo'nas · Raf'"],
          answer: 1,
          explanation: 'سُرُرٌ (سَرِير ki broken plural) aur أَكْوَابٌ (كُوب ki broken plural) dono Jama Mukassar hain aur do pesh se Marfoo\'!'
        },
        {
          id: 'l13_q4',
          tag: 'Lesson 13 · Dual & Sound Plural Share Nasb = Jarr',
          prompt: "Arabi mein 'Musanna' aur 'Jama Salim' ki 3 alag shaklein kyun nahi hotin, balki 2 hi shaklein kyun hoti hain?",
          options: ["Woh kabhi Majroor nahi hote", "Nasb aur Jarr ek jaisi hain", "Raf' aur Nasb ek jaisi hain", "Woh hamesha Mabni rehte hain"],
          answer: 1,
          explanation: 'Musanna (ـَانِ / ـَيْنِ), Jama Salim Muzakkar (ـُونَ / ـِينَ), aur Jama Salim Mo\'nas (ـَاتٌ / ـَاتٍ) mein Nasb aur Jarr ek jaisi hoti hain!'
        },
        {
          id: 'l13_q5',
          tag: 'Lesson 13 · Identify Status Ambiguity',
          prompt: "Akele lafz 'بَابَيْنِ' aur 'مُسْلِمَاتٍ' ko dekh kar aap in ke Status (I'raab) ke bare mein kya sahi faisla karenge?",
          arabic: 'بَابَيْنِ  ·  مُسْلِمَاتٍ',
          options: ["Sirf Marfoo' ho sakte hain", "Sirf Majroor ho sakte hain", "Mansoob ya Majroor dono", "Sirf Mansoob ho sakte hain"],
          answer: 2,
          explanation: 'Sirf akele lafz par Nasb aur Jarr ki shakl ek jaisi hai — jumle ke context (maslan Harf-e-Jarr) se farq pata chalta hai!'
        },
        {
          id: 'l13_q6',
          tag: 'Lesson 13 · Spot the Wrong Mansoob Spelling',
          prompt: "In chaar Mansoob alfaaz mein se KAUNSA galat likha gaya hai?",
          options: ['اِمْرَأَةً', 'جَزَاءً', 'مَاءًا', 'سُوءًا'],
          answer: 2,
          explanation: 'مَاء ke aakhir mein ا + ء hai — do alif ke darmiyan hamza nahi lagta! Sahi shakl مَاءً hai!'
        },
        {
          id: 'l13_q7',
          tag: 'Lesson 13 · CNGS Code Definition',
          prompt: "Module 2 ka 4-letter tajziya code 'CNGS' kis cheez ko tarteeb se zahir karta hai?",
          options: ["Case · Noun · Grammar · Sentence", "Capacity · Number · Gender · Status", "Count · Name · Group · Sound", "Complete · Nominal · Grammar · Syntax"],
          answer: 1,
          explanation: 'CNGS har Ism ka 4-step profile hai: Capacity (Nakira/Ma\'rifa), Number (Wahid/Musanna/Jama), Gender (Muzakkar/Mo\'nas), Status (Raf\'/Nasb/Jarr)!'
        },
        {
          id: 'l13_q8',
          tag: 'Lesson 13 · Full CNGS of اَلْمُسْلِمَتَيْنِ',
          prompt: "Lafz 'اَلْمُسْلِمَتَيْنِ' ka mukammal CNGS tajziya chunein:",
          arabic: 'اَلْمُسْلِمَتَيْنِ',
          options: ["Nakira · Jama · Mo'nas · Mansoob", "Ma'rifa · Musanna · Mo'nas · Nasb/Jarr", "Ma'rifa · Wahid · Mo'nas · Majroor", "Ma'rifa · Jama · Muzakkar · Nasb"],
          answer: 1,
          explanation: 'اَلْ (Ma\'rifa) + تَيْنِ (2F Musanna — gol ة lambi ت bani + ـَيْنِ) + Nasb ya Jarr!'
        },
        {
          id: 'l13_q9',
          tag: 'Lesson 13 · Complete CNGS of مُؤْمِنُونَ',
          prompt: "Lafz 'مُؤْمِنُونَ' ka mukammal CNGS tajziya kya hoga?",
          arabic: 'مُؤْمِنُونَ',
          options: [
            'Ma\'rifa · Jama · Muzakkar · Mansoob',
            'Nakira · Jama Salim · Muzakkar · Marfoo\'',
            'Nakira · Musanna · Muzakkar · Marfoo\'',
            'Nakira · Jama Mukassar · Mo\'nas · Majroor'
          ],
          answer: 1,
          explanation: 'Bina ال ke (Nakira), ـُونَ ending (Jama Salim, Muzakkar, aur Marfoo\')!'
        },
        {
          id: 'l13_q10',
          tag: 'Lesson 13 · All 4 Marfoo\' Types Check',
          prompt: "Kis option mein CHAARON (Wahid, Musanna, Jama Salim Muzakkar, Jama Salim Mo'nas) pakki MARFOO' (Raf') shakl mein hain?",
          options: [
            'مُسْلِمًا · مُسْلِمَيْنِ · مُسْلِمِينَ · مُسْلِمَاتٍ',
            'مُسْلِمٌ · مُسْلِمَانِ · مُسْلِمُونَ · مُسْلِمَاتٌ',
            'مُسْلِمٍ · مُسْلِمَانِ · مُسْلِمِينَ · مُسْلِمَاتٌ',
            'مُسْلِمٌ · مُسْلِمَيْنِ · مُسْلِمُونَ · مُسْلِمَاتٍ'
          ],
          answer: 1,
          explanation: 'Chaaron Marfoo\' nishaniyan: ـٌ (Wahid), ـَانِ (Musanna), ـُونَ (Jama Salim Muzakkar), ـَاتٌ (Jama Salim Mo\'nas)!'
        }
      ]
    }
  },

  capstone: {
    title: 'Module 2 Capstone Exam (Ism, Jins, Adad, Wus\'at & I\'raab)',
    descriptionRomanUrdu: 'Lessons 3 se 13 tak ka 25-sawalat par mabni mukammal imtihan: Kalima ki aqsam, Haqiqi/Alamati/Sama\'i Mo\'nas, Musanna, Jama Salim vs Mukassar, Ma\'rifa/Nakira, Qamari/Shamsi, I\'raab, Mansoob exceptions aur CNGS (70% lazmi).',
    passPercent: 70,
    questions: [
      {
        id: 'm2_c1',
        tag: 'Capstone · L3 Kalima Scope',
        prompt: "Arabi grammar mein 'أَنَا' (Pronoun), 'جَمِيل' (Adjective) aur 'يَوْمَ' (Adverb) kis kalima mein aate hain?",
        options: ["Teeno Harf hain", "Teeno Ism hain", "Sirf أَنَا Ism hai", "Teeno Feil hain"],
        answer: 1,
        explanation: 'Verb = Feil; Preposition/Conjunction/Article = Harf; baaki sab (Noun, Pronoun, Adjective, Adverb, Interjection) = Ism!'
      },
      {
        id: 'm2_c2',
        tag: 'Capstone · L3 Split Attached Words',
        prompt: "Bismillah ke lafz 'بِسْمِ' aur Surah Fatiha ke 'لِلّٰهِ' aur 'اَلْحَمْدُ' — in mein kul kitne kalimaat hain?",
        arabic: 'بِسْمِ  ·  لِلّٰهِ  ·  اَلْحَمْدُ',
        options: ["3 kalimaat", "5 kalimaat", "2 kalimaat", "4 kalimaat"],
        answer: 1,
        explanation: 'بِسْمِ = Harf (بِ) + Ism (اِسْم); لِلّٰهِ = Harf (لِـ) + Ism (اللّٰه); اَلْحَمْدُ = Ism (bina zamane ke)!'
      },
      {
        id: 'm2_c3',
        tag: 'Capstone · L4 Hidden Muzakkar Check',
        prompt: "In 4 Quranic alfaz mein se SIRF EK lafz MUZAKKAR hai — usay pehchanein:",
        options: ['سَقَر (aag)', 'عَصَا (laathi)', 'قَمَر (chaand)', 'عَيْن (aankh)'],
        answer: 2,
        explanation: 'سَقَر (aag), عَصَا (mutafarriq list) aur عَيْن (jode wala uzw) sab Sama\'i Mo\'nas hain; قَمَر default Muzakkar hai!'
      },
      {
        id: 'm2_c4',
        tag: 'Capstone · L4 Alif-e-Ta\'nees Recognition',
        prompt: "'صَفْرَاء' (zard), 'عَمْيَاء' (na-beena), aur 'عُظْمٰى' (sab se azeem) par Gol ة nahi — phir bhi yeh Mo'nas kyun hain?",
        arabic: 'صَفْرَاء  ·  عَمْيَاء  ·  عُظْمٰى',
        options: ["Haqiqi Mo'nas hone se", "Alif-e-Ta'nees ki wajah se", "Sama'i list mein aane se", "Default Muzakkar hone se"],
        answer: 1,
        explanation: 'Gol ة ke ilawa ـَاء (صَفْرَاء، عَمْيَاء) aur ـٰى (عُظْمٰى، حُسْنٰى) bhi Mo\'nas ki alamaat hain.'
      },
      {
        id: 'm2_c5',
        tag: 'Capstone · L5 Gol Taa vs Real Gender',
        prompt: "In chaar alfaz mein se kaunsa jora bilkul MUZAKKAR hai (chahe aakhir mein Gol ة ho)?",
        options: ["طَلْحَة · حَمْزَة · خَلِيفَة", "غُرْفَة · نَافِذَة · حُجْرَة", "مِرْوَحَة · مَدْرَسَة · جَنَّة", "مَكَّة · حَادِثَة · آيَة"],
        answer: 0,
        explanation: 'Haqiqi mardana naam/alqab (حَمْزَة، طَلْحَة، أُسَامَة، حُذَيْفَة، خَلِيفَة، عَلَّامَة) Gol ة ke bawajood Muzakkar hote hain!'
      },
      {
        id: 'm2_c6',
        tag: 'Capstone · L5 Valid vs Invalid Mo\'nas Creation',
        prompt: "Kis option mein dono Mo'nas tabdeelian (Zabar + Gol ة) bilkul SAHI hain?",
        options: [
          'قَلَم -> قَلَمَة  ·  كِتَاب -> كِتَابَة',
          'أُسْتَاذ -> أُسْتَاذَة  ·  تِلْمِيذ -> تِلْمِيذَة',
          'بَيْت -> بَيْتَة  ·  بَاب -> بَابَة',
          'مَسْجِد -> مَسْجِدَة  ·  قَمَر -> قَمَرَة'
        ],
        answer: 1,
        explanation: 'Zabar + Gol ة sirf Sifaat (صَالِحَة) aur living nouns (أُسْتَاذَة، تِلْمِيذَة، طِفْلَة، ابْنَة) par lagta hai — be-jaan Nouns par nahi!'
      },
      {
        id: 'm2_c7',
        tag: 'Capstone · L6 Dual vs Fake-Dual Trap',
        prompt: "Hadith ke alfaaz 'خَفِيفَتَانِ عَلَى اللِّسَانِ ثَقِيلَتَانِ فِي الْمِيزَانِ' mein se kaunse lafz ASLI MUSANNA hain aur kaunse WAHID?",
        arabic: 'خَفِيفَتَانِ · اللِّسَانِ · ثَقِيلَتَانِ · الْمِيزَانِ',
        options: ["Chaaron Musanna hain", "Pehla o teesra Musanna", "Sirf اللِّسَانِ Musanna hai", "Doosra o chautha Musanna"],
        answer: 1,
        explanation: 'ـَانِ hatane par agar asli Wahid bache (خَفِيفَة، ثَقِيلَة) to Musanna; agar toot jaye (لِسَان -> لِس ✗) to Wahid!'
      },
      {
        id: 'm2_c8',
        tag: 'Capstone · L6 Musanna with Shadd (كُرْسِيّ) & Gol Taa (خُطْبَة)',
        prompt: "'كُرْسِيّ' aur 'خُطْبَة' ki doosri (ـَيْنِ) Musanna shaklein kya hongi?",
        options: ["كُرْسِيْنِ · خُطْبَةَيْنِ", "كُرْسِيَّيْنِ · خُطْبَتَيْنِ", "كُرْسِيَّانِ · خُطْبَتَانِ", "كُرْسِيِّينَ · خُطْبَاتٍ"],
        answer: 1,
        explanation: 'Musanna ki doosri aawaz ـَيْنِ hai: كُرْسِيَّيْنِ (shadd ke saath zabar + يْنِ) aur خُطْبَتَيْنِ (gol ة -> lambi ت)!'
      },
      {
        id: 'm2_c9',
        tag: 'Capstone · L7 Spot -āt Fake Sound Feminine Plural',
        prompt: "In chaar 'ـَات' ending wale jama alfaz mein se kaunsa jora asal mein JAMA MUKASSAR (broken plural) hai, Jama Salim Mo'nas nahi?",
        options: ["جَنَّات · آيَات", "أَوْقَات · أَصْوَات", "حُجُرَات · بَيِّنَات", "قَانِتَات · صَائِمَات"],
        answer: 1,
        explanation: 'وَقْت aur صَوْت Muzakkar hain aur ت root letter hai — أَوْقَات aur أَصْوَات أَفْعَال pattern par Jama Mukassar hain!'
      },
      {
        id: 'm2_c10',
        tag: 'Capstone · L7 Broken Plural of Adjectives & Hamzas',
        prompt: "Sahi Urdu-to-Arabic Jama Mukassar jora chunein: 'كَرِيم' · 'شَكْل' · 'قِسْم' · 'مَدْرَسَة':",
        options: [
          'كَرِيمُونَ · اِشْكَال · اِقْسَام · مَدْرَسَات',
          'كِرَام · أَشْكَال · أَقْسَام · مَدَارِس!',
          'كُرَم · شُكُول · قُسُوم · مَدَارَس',
          'كَرِيمَانِ · شَكْلَات · قِسْمَات'
        ],
        answer: 1,
        explanation: 'كِرَام (فِعَال), أَشْكَال/أَقْسَام (أَفْعَال — shuru Zabar!), مَدَارِس (مَفَاعِل)!'
      },
      {
        id: 'm2_c11',
        tag: 'Capstone · L8 Sound Plural Constraints',
        prompt: "Kya 'قَلَم' (pen) ki Jama Salim Muzakkar 'قَلَمُونَ' aur 'أُسَامَة' (mardana naam) ki Jama Salim Mo'nas 'أُسَامَاتٌ' banana durust hai?",
        options: ["Haan, dono bilkul sahi hain", "Nahi, dono bilkul ghalat hain", "Sirf قَلَمُونَ sahi hai", "Sirf أُسَامَاتٌ sahi hai"],
        answer: 1,
        explanation: 'Jama Salim Muzakkar sirf aaqil Sifaat ki, aur Jama Salim Mo\'nas sirf Mo\'nas gol ة alfaz ki banti hai!'
      },
      {
        id: 'm2_c12',
        tag: 'Capstone · L8 Contrast -ayni vs -īna in Quran',
        prompt: "Quran mein Ibrahim (AS) ke alfaaz 'مُسْلِمَيْنِ' aur aam ayat mein 'مُسْلِمِينَ' — dono ka farq batayein:",
        arabic: 'مُسْلِمَيْنِ  ·  مُسْلِمِينَ',
        options: ["Dono Jama Salim hain", "Pehla 2 (Dual), doosra 3+ (Jama)", "Pehla Mo'nas, doosra Muzakkar", "Pehla 3+ (Jama), doosra 2 (Dual)"],
        answer: 1,
        explanation: 'Harakaat ki ek tabdeeli adad badal deti hai: ـَيْنِ (Dual = 2) vs ـِينَ (Plural = 3+)!'
      },
      {
        id: 'm2_c13',
        tag: 'Capstone · L9 Wus\'at Traps Across All 4 Types',
        prompt: "In 4 alfaz ko Wus'at ke aitbar se tarteeb dein: 'جَنَّة' · 'مَدِينَة' · 'جَهَنَّم' · 'الَّذِي':",
        arabic: 'جَنَّة  ·  مَدِينَة  ·  جَهَنَّم  ·  الَّذِي',
        options: ["Ma'rifa · Ma'rifa · Ma'rifa · Ma'rifa", "Nakira · Nakira · Ma'rifa · Ma'rifa", "Ma'rifa · Nakira · Nakira · Ma'rifa", "Nakira · Nakira · Nakira · Nakira"],
        answer: 1,
        explanation: 'جَنَّة ("koi baagh") aur مَدِينَة ("koi shehar") Nakira hain; جَهَنَّم (\'Alam) aur الَّذِي (Mausool) Ma\'rifa!'
      },
      {
        id: 'm2_c14',
        tag: 'Capstone · L9 Urdu "Woh" Ambiguity Solved',
        prompt: "Urdu mein 'Woh' do alag English/Arabic categories mein aata hai — sahi Arabic jora chunein:",
        options: ["He = ذٰلِكَ · That = هُوَ", "He = هُوَ · That = ذٰلِكَ", "Dono Ism Mausool hain", "Dono Nakira asma hain"],
        answer: 1,
        explanation: 'هُوَ personal pronoun (Zameer) aur ذٰلِكَ demonstrative pronoun (Ishaara) hai!'
      },
      {
        id: 'm2_c15',
        tag: 'Capstone · L10 Qamari vs Shamsi + Proper Name Exceptions',
        prompt: "Kis option mein dono baatein SAHI hain: (A) Do Qamari alfaz aur (B) Ahl-e-Zaban se اَلْ ke saath sune jane wale proper names?",
        options: ["اَلشَّمْس/اَلرَّجُل · اَلزَّيْد", "اَلْكِتَاب/اَلْغَاشِيَة · اَلْقَاهِرَة", "اَلضَّالِّين/اَلنَّاس · اَلْبَاكِسْتَان", "اَلْقَمَر/اَلدَّار · اَلْمُحَمَّد"],
        answer: 1,
        explanation: 'ك aur غ Qamari letters hain ("حق کا خوف عجب غم ہے"); aur اَلْقَاهِرَة، اَلْحَسَن، اَلْحُسَيْن، اَلْعَبَّاس، اَلرُّوم Arabon se اَلْ ke saath sune gaye!'
      },
      {
        id: 'm2_c16',
        tag: 'Capstone · L10 ال + Tanween Clash',
        prompt: "'كُتُبٌ' (kuchh kitabein) par jab 'اَلْ' lagayein to sahi shakl aur tarjuma kya banega?",
        options: ["اَلْكُتُبٌ — kuchh kitabein", "اَلْكُتُبُ — woh kitabein", "اَلْكِتَابُ — ek kitab", "كُتُبُ — kuchh kitabein"],
        answer: 1,
        explanation: 'اَلْ aur Tanween kabhi ek saath nahi aate; اَلْ aane par Tanween single harakat ban jati hai aur ma\'ani khaas ho jata hai.'
      },
      {
        id: 'm2_c17',
        tag: 'Capstone · L11 Arabic I\'raab vs Harakaat',
        prompt: "Lafz 'اَلْمَسْجِدِ' mein kaunsi alaamat asal Arabi 'اِعْرَاب' hai?",
        arabic: 'اَلْمَسْجِدِ',
        options: ["مَ par Zabar", "سْ par Sukun", "جِ par Zer", "دِ par Kasra"],
        answer: 3,
        explanation: 'Arabi mein darmiyan ki alamaat "Harakaat" hain; sirf aakhiri harf ki ending (دِ = Majroor) Arabi I\'raab hai!'
      },
      {
        id: 'm2_c18',
        tag: 'Capstone · L11 Raf\'/Nasb/Jarr in Kalima & Durood',
        prompt: "'مُحَمَّدٌ رَّسُولُ اللّٰهِ' · 'أَشْهَدُ أَنَّ مُحَمَّدًا' · 'صَلِّ عَلٰى مُحَمَّدٍ' — teeno mein lafz 'مُحَمَّد' ka status tarteeb se batayein:",
        options: [
          'Marfoo\' -> Mansoob -> Majroor',
          'Majroor -> Marfoo\' -> Mansoob',
          'Mansoob -> Majroor -> Marfoo\'',
          'Teeno Marfoo\' hain'
        ],
        answer: 0,
        explanation: 'ـٌ (Marfoo\'), ـًا (Mansoob), ـٍ (Majroor) — ek hi lafz teenon haalaton mein!'
      },
      {
        id: 'm2_c19',
        tag: 'Capstone · L12 Visible Signs of Ism (Without Meaning)',
        prompt: "Surah Al-Ghashiyah ki ayat 'فِي جَنَّةٍ عَالِيَةٍ لَّا تَسْمَعُ فِيهَا لَاغِيَةً' mein 'تَسْمَعُ' ke ilawa baaki teeno alfaz Ism hain — kaise?",
        arabic: 'جَنَّةٍ  ·  عَالِيَةٍ  ·  لَاغِيَةً',
        options: ["Teeno par ال maujood hai", "Teeno par ة aur Tanween hai", "Teeno Musanna hain", "Teeno Harf-e-Jarr ke baad hain"],
        answer: 1,
        explanation: 'Ism ki 3 zaahiri alamaat (ال، Tanween، Gol ة) mein se do (Tanween + ة) teeno mein saaf dikh rahi hain!'
      },
      {
        id: 'm2_c20',
        tag: 'Capstone · L12 Jama Mukassar I\'raab Across Genders',
        prompt: "'كُتُبٌ' (be-jaan), 'رِجَالٌ' (muzakkar) aur 'نِسَاءٌ' (mo'nas) — teeno ka I'raab kis rule par chalta hai?",
        options: ["Jama Salim ke 6 aawaz rule par", "Wahid ki tarah harakaat par", "Sirf Musanna ke rule par", "Sirf ـَاتٌ/ـَاتٍ ke rule par"],
        answer: 1,
        explanation: 'Har Jama Mukassar (chahe Muzakkar ho ya Mo\'nas) Wahid ki tarah harakaat par chalti hai!'
      },
      {
        id: 'm2_c21',
        tag: 'Capstone · L13 Mansoob Trailing Alif Traps',
        prompt: "In 4 alfaz mein se kaunsa jora BILKUL SAHI Mansoob spelling rakhta hai?",
        options: ["اِمْرَأَةًا · جَزَاءًا · سُوءً · جُزْءً", "اِمْرَأَةً · جَزَاءً · سُوءًا · جُزْءًا", "اِمْرَأَةًا · جَزَاءًا · سُوءًا · جُزْءًا", "اِمْرَأَةً · جَزَاءً · سُوءً · جُزْءً"],
        answer: 1,
        explanation: 'Gol ة (اِمْرَأَةً) aur اء (جَزَاءً، مَاءً، أَجْزَاءً) par trailing Alif nahi lagta; jabke سُوءًا aur جُزْءًا mein ء se pehle Alif na hone se ا zaroori hai!'
      },
      {
        id: 'm2_c22',
        tag: 'Capstone · L13 Marfoo\' Group Across All Categories',
        prompt: "Kis option mein Wahid, Musanna, Jama Mukassar, Jama Salim Muzakkar aur Jama Salim Mo'nas SAB MARFOO' (Raf') shakl mein hain?",
        options: [
          'مُسْلِمًا · مُسْلِمَيْنِ · كُتُبًا · مُسْلِمِينَ · مُسْلِمَاتٍ',
          'مُسْلِمٌ · مُسْلِمَانِ · كُتُبٌ · مُسْلِمُونَ · مُسْلِمَاتٌ!',
          'مُسْلِمٍ · مُسْلِمَانِ · كُتُبٍ · مُسْلِمُونَ · مُسْلِمَاتٍ',
          'مُسْلِمٌ · مُسْلِمَيْنِ · كُتُبٌ · مُسْلِمِينَ · مُسْلِمَاتٌ'
        ],
        answer: 1,
        explanation: 'Paanchon Marfoo\' alamaat ek saath: ـٌ (Wahid & Mukassar), ـَانِ (Musanna), ـُونَ (Jama Muzakkar), ـَاتٌ (Jama Mo\'nas)!'
      },
      {
        id: 'm2_c23',
        tag: 'Capstone · L13 Nasb = Jarr Shared Endings',
        prompt: "Akele lafz 'وَلَدَيْنِ', 'صَالِحِينَ' aur 'مُؤْمِنَاتٍ' ka Status (I'raab) kya kehlata hai?",
        arabic: 'وَلَدَيْنِ  ·  صَالِحِينَ  ·  مُؤْمِنَاتٍ',
        options: ["Sirf Marfoo'", "Mansoob ya Majroor", "Sirf Majroor", "Sirf Mansoob"],
        answer: 1,
        explanation: 'Musanna (ـَيْنِ), Jama Salim Muzakkar (ـِينَ) aur Jama Salim Mo\'nas (ـَاتٍ) mein Nasb aur Jarr ek jaisi hoti hain!'
      },
      {
        id: 'm2_c24',
        tag: 'Capstone · L10 & L13 Full CNGS Check #1',
        prompt: "Lafz 'اَلْمُؤْمِنِينَ' ka mukammal CNGS tajziya chunein:",
        arabic: 'اَلْمُؤْمِنِينَ',
        options: ["Nakira · Musanna · Muzakkar · Raf'", "Ma'rifa · Jama · Muzakkar · Nasb/Jarr", "Ma'rifa · Mukassar · Mo'nas · Jarr", "Ma'rifa · Musanna · Muzakkar · Nasb"],
        answer: 1,
        explanation: 'C: Ma\'rifa (اَلْـ Qamari م) · N: Jama Salim · G: Muzakkar · S: Mansoob ya Majroor (ـِينَ)!'
      },
      {
        id: 'm2_c25',
        tag: 'Capstone · L6–L13 Full CNGS Check #2 (Tough Trap!)',
        prompt: "Lafz 'اَلْجَنَّتَيْنِ' (do khaas baagh/jannatein) ka mukammal CNGS tajziya chunein:",
        arabic: 'اَلْجَنَّتَيْنِ',
        options: ["Nakira · Jama · Mo'nas · Raf'", "Ma'rifa · Musanna · Mo'nas · Nasb/Jarr", "Ma'rifa · Musanna · Muzakkar · Raf'", "Ma'rifa · Jama · Mo'nas · Jarr"],
        answer: 1,
        explanation: 'Poore Module 2 ka imtihan ek lafz mein: اَلْ (Ma\'rifa, ج Qamari!), تَيْنِ (gol ة -> lambi ت, Musanna, Mo\'nas, Nasb ya Jarr)!'
      }
    ]
  }
};
