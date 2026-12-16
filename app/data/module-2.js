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
          tag: 'Lesson 3 · Kalima Types',
          prompt: 'Ustad Amir Sohail ke mutabiq English ke "Pronoun" aur "Adjective" Arabi ke kis kalima mein aate hain?',
          options: ['Feil (فِعْل)', 'Harf (حَرْف)', 'Ism (اِسْم)', 'Teeno mein'],
          answer: 2,
          explanation: 'Arabi ka اِسْم sirf Noun nahi; ismein Noun, Pronoun, Adjective, Adverb aur Interjection sab shamil hain.'
        },
        {
          id: 'l3_q2',
          tag: 'Lesson 3 · Kalima Identification',
          prompt: "Lafz 'فِي' (ma'ani: mein / in) kalima ki kaun si qism hai?",
          arabic: 'فِي',
          options: ['Ism', 'Feil', 'Harf', 'Sifat (Adjective)'],
          answer: 2,
          explanation: "فِي ek حَرْف hai kyunki iske apne ma'ani ('mein') kisi اِسْم ya فِعْل (jaise فِي لَيْلَةِ الْقَدْرِ) ke saath mile baghair waazeh nahi hote."
        },
        {
          id: 'l3_q3',
          tag: 'Lesson 3 · Ism vs Feil',
          prompt: "Surah Fatiha ke lafz 'اَلْحَمْدُ' (ma'ani: tamam tareef/shukr) ko aap kya kahenge?",
          arabic: 'اَلْحَمْدُ',
          options: [
            'Feil — kyunki tareef ek kaam hai',
            'Ism — kyunki ismein zamana nahi paya jata',
            'Harf — kyunki shuru mein ال hai',
            'Verb aur Harf dono'
          ],
          answer: 1,
          explanation: 'فِعْل ke liye kaam aur zamana dono zaroori hain. اَلْحَمْدُ mein koi zamana nahi, is liye yeh اِسْم hai.'
        },
        {
          id: 'l3_q4',
          tag: 'Lesson 3 · Bismillah Analysis',
          prompt: "Lafz 'لِلّٰهِ' mein do kalimaat 'لِـ' (ke liye / for) aur 'اللّٰه' hain. Inki tartib kya hai?",
          arabic: 'لِلّٰهِ',
          options: ['Ism + Feil', 'Harf + Ism', 'Feil + Harf', 'Ism + Ism'],
          answer: 1,
          explanation: "لِـ (ke liye / for) ek حَرْف hai aur اللّٰه ek اِسْم hai."
        },
        {
          id: 'l3_q5',
          tag: 'Lesson 3 · Ism Scope',
          prompt: "Lafz 'أَنَا' (main) aur 'صَالِح' (naik) ke bare mein kaun sa jumla durust hai?",
          options: [
            'Dono Arabi mein Ism hain, halanki English mein ek Pronoun aur doosra Adjective hai',
            'أَنَا Harf hai aur صَالِح Noun hai',
            'Dono Feil hain kyunki insan par lagte hain',
            'Sirf صَالِح Ism hai, أَنَا nahi'
          ],
          answer: 0,
          explanation: 'Arabi mein Ism ki wus\'at bohot zyada hai; أَنَا (Pronoun) aur صَالِح (Adjective) dono اِسْم hain.'
        },
        {
          id: 'l3_q6',
          tag: 'Lesson 3 · Four Properties',
          prompt: 'Arabi grammar mein har اِسْم ko istemal karne ke liye kaun si 4 baatein janni zaroori hain?',
          options: [
            'Huroof, Harakaat, Shadd, Tanween',
            'Jins, Adad, Wus\'at, I\'raab',
            'Ism, Feil, Harf, Kalima',
            'Muzakkar, Mo\'nas, Zamana, Ma\'ani'
          ],
          answer: 1,
          explanation: 'Har اِسْم ke 4 buniyadi pehlu hain: جِنْس (Gender), عَدَد (Number), وُسْعَت (Capacity) aur اِعْرَاب (Status).'
        }
      ]
    },

    4: {
      notes: {
        summary: "جِنْس (Gender) ka mukammal frame: مُذَكَّر (default) aur مُؤَنَّث (حقیقی vs غیر حقیقی — علامتی گول ة aur سماعی کی 3 فہرستیں).",
        sections: [
          {
            title: '1. Mo\'nas Pehchanne ka Rule (Frame Method)',
            points: [
              'Arabi mein har اِسْم ya مُذَكَّر hota hai ya مُؤَنَّث. Aasan tareeqa: Pehle lafz ke ma\'ani janein, phir usay مُؤَنَّث ke frame mein rakhein — fit ho jaye to مُؤَنَّث, warna مُذَكَّر.',
              '1. حَقِيقِي مُؤَنَّث (Haqiqi / Biological Female): Jo jaandar fard female ho — maslan اُمّ (maa), بِنْت (beti), بِسَّة (billi). Ismein kisi zaban ka ikhtilaf nahi.'
            ]
          },
          {
            title: '2. Ghair-Haqiqi Mo\'nas: Alamati (عَلَامَتِي)',
            points: [
              '2a. عَلامَتِي مُؤَنَّث: Lafz ke aakhir mein گول ة (Gol Taa) ka aana — yeh 99% alamaat ko cover karti hai (maslan جَنَّة, رَحْمَة, مَدْرَسَة, حَيَاة).',
              'Note: Mo\'nas ki ek aur alamati shakl bhi hoti hai (Alif-e-Maqsoorah/Mamdoodah), jise Ustad ne aage chal kar batane ke liye rakha; buniyadi aur ahem tareen alaamat گول ة hi hai.'
            ]
          },
          {
            title: '3. Ghair-Haqiqi Mo\'nas: Sama\'i (سَمَاعِي) — Ahl-e-Arab se Sune Hue',
            points: [
              'Ahl-e-Arab jin be-jaan alfaz ko baghair kisi alaamat ke مُؤَنَّث bolte hain unhein 3 lists mein yaad karein:',
              'List A (4 Categories): (1) تمام ہواؤں کے نام (hawayein: رِيح, صَبَا), (2) شراب کے تمام نام (sharab: خَمْر), (3) آگ کے تمام نام (aag: نَار, جَهَنَّم, سَقَر, جَحِيم), (4) تمام شہروں اور ملکوں کے نام (shehar aur mulk: مَكَّة, بَاكِسْتَان, مِصْر).',
              'List B (زَوْجِ اَعْضَاء — Jism ke Jode Wale A\'zaa): Woh body parts jo 2-2 hote hain — maslan عَيْن (aankh), أُذُن (kaan), يَد (haath), رِجْل / قَدَم (paon).',
              'List C (7 Mutafarriq Alfaz / Arab ki Chooti Lists): شَمْس (sooraj), سَمَاء (aasman), أَرْض (zameen), نَفْس (jaan/nafs), حَرْب (jang), دَار (ghar), عَصَا (laathi).'
            ],
            table: {
              headers: ['Sama\'i Category', 'Ma\'ani', 'Misaal (Arabi)'],
              arabicCols: [2],
              rows: [
                ['Hawayein, Sharab, Aag, Shehar/Mulk', 'Wind, Wine, Fire, Cities/Countries', 'رِيح ، خَمْر ، نَار ، مِصْر'],
                ['Zauj A\'daa (Jode wale A\'zaa)', 'Eyes, Ears, Hands, Feet', 'عَيْن ، أُذُن ، يَد ، رِجْل'],
                ['7 Mutafarriq Sama\'i Mo\'nas', 'Sun, Sky, Earth, Soul, War, Home, Stick', 'شَمْس ، سَمَاء ، أَرْض ، نَفْس ، حَرْب ، دَار ، عَصَا']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l4_q1',
          tag: 'Lesson 4 · Gender Frame',
          prompt: "Arabi mein kisi Ism ka gender (مُذَكَّر ya مُؤَنَّث) tay karne se pehle sab se pehla qadam kya hai?",
          options: [
            'Sirf aakhiri harf dekhna',
            'Urdu mein check karna ke kaise bola jata hai',
            'Lafz ke ma\'ani janna, phir Mo\'nas ke frame mein rakhna',
            'Shuru mein ال dekhna'
          ],
          answer: 2,
          explanation: "Ustad ke mutabiq sirf alaamat dekh kar chhalang nahi lagani; pehle ma'ani janein, phir Mo'nas ki tasveer mein fit karein."
        },
        {
          id: 'l4_q2',
          tag: 'Lesson 4 · Alamati Mo\'nas',
          prompt: "Lafz 'رَحْمَة' (ma'ani: rehmat) kaun si qism ka Mo'nas hai?",
          arabic: 'رَحْمَة',
          options: [
            'Haqiqi Mo\'nas',
            'Ghair-Haqiqi — Alamati Mo\'nas (Gol ة ki wajah se)',
            'Ghair-Haqiqi — Sama\'i Mo\'nas',
            'Muzakkar'
          ],
          answer: 1,
          explanation: 'رَحْمَة biological female nahi hai aur iske aakhir mein گول ة hai, is liye yeh Ghair-Haqiqi Alamati Mo\'nas hai.'
        },
        {
          id: 'l4_q3',
          tag: 'Lesson 4 · Sama\'i Mo\'nas',
          prompt: "In mein se kaun sa lafz 'زَوْجِ اَعْضَاء' (jode wale a'zaa) ki wajah se Sama'i Mo'nas hai?",
          options: ['قَلْب (dil)', 'أَنْف (naak)', 'عَيْن (aankh)', 'رَأْس (sar)'],
          answer: 2,
          explanation: 'عَيْن (aankh) jode mein hoti hai is liye Sama\'i Mo\'nas hai; قَلْب, أَنْف aur رَأْس ek-ek hain is liye Muzakkar hain.'
        },
        {
          id: 'l4_q4',
          tag: 'Lesson 4 · Sama\'i Categories',
          prompt: "Lafz 'نَار' (aag) aur 'مِصْر' (Misr mulk) kyun Mo'nas hain halanki un par Gol ة nahi?",
          arabic: 'نَار   مِصْر',
          options: [
            'Kyunki yeh Haqiqi Mo\'nas hain',
            'Kyunki aag ke naam aur mulkon/shehron ke naam Sama\'i Mo\'nas hote hain',
            'Kyunki in par Sukoon hai',
            'Yeh Muzakkar hain, Mo\'nas nahi'
          ],
          answer: 1,
          explanation: "Tamam aag ke naam, hawayein, sharab aur tamam shehar/mulk Sama'i Mo'nas mein shumar hote hain."
        },
        {
          id: 'l4_q5',
          tag: 'Lesson 4 · Mutafarriq List',
          prompt: "7 mutafarriq Sama'i Mo'nas alfaz ki list mein 'دَار' aur 'شَمْس' ke saath in mein se kaun sa lafz shamil hai?",
          options: ['قَمَر (chaand)', 'بَيْت (ghar)', 'أَرْض (zameen)', 'كِتَاب (kitaab)'],
          answer: 2,
          explanation: "7 mutafarriq Sama'i Mo'nas: شَمْس, سَمَاء, أَرْض, نَفْس, حَرْب, دَار, عَصَا. (قَمَر aur بَيْت Muzakkar hain!)"
        },
        {
          id: 'l4_q6',
          tag: 'Lesson 4 · Contrast Check',
          prompt: "Lafz 'بَيْت' (ghar) aur 'دَار' (ghar) dono ka ma'ani 'ghar' hai. Inke gender mein kya farq hai?",
          arabic: 'بَيْت   دَار',
          options: [
            'Dono Muzakkar hain',
            'Dono Mo\'nas hain',
            'بَيْت Muzakkar hai, jabke دَار Sama\'i Mo\'nas hai',
            'بَيْت Mo\'nas hai, jabke دَار Muzakkar hai'
          ],
          answer: 2,
          explanation: "دَار 7 mutafarriq Sama'i Mo'nas ki list mein hai, jabke بَيْت Mo'nas frame mein fit nahi hota is liye Muzakkar hai."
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
          tag: 'Lesson 5 · Male Names with ة',
          prompt: "Lafz 'أُسَامَة' aur 'طَلْحَة' ke aakhir mein Gol ة maujood hai. Inka gender kya hoga?",
          arabic: 'أُسَامَة   طَلْحَة',
          options: [
            'Ghair-Haqiqi Alamati Mo\'nas',
            'Haqiqi Muzakkar (kyunki yeh mardon ke naam hain)',
            'Sama\'i Mo\'nas',
            'Dono muzakkar aur mo\'nas ho sakte hain'
          ],
          answer: 1,
          explanation: 'Jab real/biological gender muzakkar ho (jaise Sahaba ke naam حَمْزَة، أُسَامَة، طَلْحَة), to aakhiri Gol ة usay Mo\'nas nahi banati.'
        },
        {
          id: 'l5_q2',
          tag: 'Lesson 5 · Chart Practice',
          prompt: "Lesson 5 ki practice mein 'شِفَاء' (ma'ani: shifa) ko Ustad ne kya qarar diya?",
          arabic: 'شِفَاء',
          options: [
            'Muzakkar (kyunki na Haqiqi hai, na Gol ة hai, na Sama\'i list mein hai)',
            'Alamati Mo\'nas',
            'Sama\'i Mo\'nas',
            'Haqiqi Mo\'nas'
          ],
          answer: 0,
          explanation: 'Urdu mein hum "shifa mili" mo\'nas bolte hain, lekin Arabi ke Mo\'nas frame mein شِفَاء fit nahi hota — lehaza woh مُذَكَّر hai.'
        },
        {
          id: 'l5_q3',
          tag: 'Lesson 5 · Adjective Formula',
          prompt: "Adjective 'صَالِح' (naik) ka Mo'nas banane ka sahi formula kya hai?",
          arabic: 'صَالِح',
          options: [
            'Shuru mein ال laga dein',
            'Aakhiri harf par zabar aur Gol ة laga kar صَالِحَة bana dein',
            'Aakhir mein انِ lagayein',
            'Iska Mo\'nas nahi banta'
          ],
          answer: 1,
          explanation: 'Adjective ke aakhiri harf par zabar + گول ة lagane se Mo\'nas banta hai: صَالِح se صَالِحَة.'
        },
        {
          id: 'l5_q4',
          tag: 'Lesson 5 · Noun vs Adjective',
          prompt: "Kya hum 'قَلَم' (pen) ke aakhir mein Gol ة laga kar 'قَلَمَة' Mo'nas bana sakte hain?",
          options: [
            'Haan, har Ism par yeh formula lagta hai',
            'Nahi, yeh formula sirf Sifat (Adjective) par lagta hai, Noun par nahi',
            'Sirf sama\'i alfaz par lagta hai',
            'Sirf shehron ke naam par lagta hai'
          ],
          answer: 1,
          explanation: 'Gol ة laga kar Mo\'nas banana صِفَت (Adjective) ka formula hai (jaise جَمِيل se جَمِيلَة), قَلَم jaise Noun ka nahi.'
        },
        {
          id: 'l5_q5',
          tag: 'Lesson 5 · Body Parts',
          prompt: "Lafz 'قَدَم' (paon) aur 'رِجْل' (taang/paon) kis wajah se Mo'nas hain?",
          arabic: 'قَدَم   رِجْل',
          options: [
            'In par Gol ة hai',
            'Yeh Zauj A\'daa (jode wale body parts) hain — Sama\'i Mo\'nas',
            'Yeh 7 mutafarriq list mein hain',
            'Yeh Muzakkar hain'
          ],
          answer: 1,
          explanation: 'Insaani jism mein paon 2 hote hain (Zauj A\'daa), is liye قَدَم aur رِجْل Sama\'i Mo\'nas hain.'
        },
        {
          id: 'l5_q6',
          tag: 'Lesson 5 · Applied Sifat',
          prompt: "'خَلِيفَة' aur 'عَلَّامَة' alfaz ke bare mein kya sahi hai?",
          arabic: 'خَلِيفَة   عَلَّامَة',
          options: [
            'Dono Gol ة ki wajah se Mo\'nas hain',
            'Dono aam taur par mardon ke liye bolte hain is liye Muzakkar shumar honge',
            'Dono Sama\'i Mo\'nas hain',
            'Dono Feil hain'
          ],
          answer: 1,
          explanation: "خَلِيفَة (khalifa/ruler) aur عَلَّامَة (bohot bara aalim) mardon ke liye istemal hote hain, is liye ma'ani ki buniyad par Muzakkar hain."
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
          tag: 'Lesson 6 · Musanna Concept',
          prompt: "Arabi mein 'جَمْع' (Plural) kam az kam kitne afraad ya cheezon ke liye istemal hoti hai?",
          options: ['2 ya zyada', '3 ya zyada', 'Sirf 4 ya zyada', '10 ya zyada'],
          answer: 1,
          explanation: 'Arabi mein 2 ke liye alag category مُثَنّٰى (Musanna) hai, is liye جَمْع 3 ya 3 se zyada par shuru hoti hai.'
        },
        {
          id: 'l6_q2',
          tag: 'Lesson 6 · Musanna Formula',
          prompt: "Har Wahid Ism se banne wale 2 Musanna ki kaun si 2 aawazein Ustad ne yaad karne ko kahi hain?",
          options: [
            'Ūna aur Īna',
            'Ātun aur Ātin',
            'Āni (ـَانِ) aur Ayni (ـَيْنِ)',
            'Un aur In'
          ],
          answer: 2,
          explanation: 'Musanna ki 2 pakki aawazein hain: ـَانِ (āni) aur ـَيْنِ (ayni).'
        },
        {
          id: 'l6_q3',
          tag: 'Lesson 6 · Gol Taa Change',
          prompt: "Lafz 'خُطْبَة' (khutba) ke do Musanna kaise likhe jayenge?",
          arabic: 'خُطْبَة',
          options: [
            'خُطْبَةَانِ aur خُطْبَةَيْنِ',
            'خُطْبَتَانِ aur خُطْبَتَيْنِ (Gol ة lambi ت ban jayegi)',
            'خُطْبَانِ aur خُطْبَيْنِ',
            'خُطُبَانِ aur خُطُبَيْنِ'
          ],
          answer: 1,
          explanation: 'Jab گول ة ke aage اِضافہ ho to woh lambi ت mein badal jati hai: خُطْبَتَانِ aur خُطْبَتَيْنِ.'
        },
        {
          id: 'l6_q4',
          tag: 'Lesson 6 · Meaning Check',
          prompt: "'وَلَدَانِ' aur 'وَلَدَيْنِ' ke ma'ani mein kya farq hai?",
          arabic: 'وَلَدَانِ   وَلَدَيْنِ',
          options: [
            'وَلَدَانِ = 2 larke, وَلَدَيْنِ = 3 larke',
            'Dono ke ma\'ani bilkul ek hain (sirf 2 larke)',
            'وَلَدَانِ muzakkar hai aur وَلَدَيْنِ mo\'nas',
            'وَلَدَيْنِ qareeb ke liye hai'
          ],
          answer: 1,
          explanation: "Dono ke ma'ani bilkul ek hi hain: 2 larke. Inka farq grammar mein I'raab (halat) ka hota hai."
        },
        {
          id: 'l6_q5',
          tag: 'Lesson 6 · Quran Ayah',
          prompt: "Surah Ar-Rahman ki aayat 'وَلِمَنْ خَافَ مَقَامَ رَبِّهِ جَنَّتَانِ' mein 'جَنَّتَانِ' ka kya matlab hai?",
          arabic: 'جَنَّتَانِ',
          options: ['Ek jannat', 'Do jannatein', 'Tamam jannatein', 'Jannat ka darwaza'],
          answer: 1,
          explanation: 'ـَانِ ki aawaz Musanna ki hai — جَنَّتَانِ = do jannatein.'
        },
        {
          id: 'l6_q6',
          tag: 'Lesson 6 · Word Analysis',
          prompt: "Hadith ke alfaaz 'كَلِمَتَانِ حَبِيبَتَانِ' ke bare mein sahi tajziya kya hai?",
          arabic: 'كَلِمَتَانِ حَبِيبَتَانِ',
          options: [
            'Dono Wahid Muzakkar hain',
            'Dono Musanna Mo\'nas hain (Wahid: كَلِمَة aur حَبِيبَة)',
            'Dono Jama Mukassar hain',
            'Pehla Wahid aur doosra Jama hai'
          ],
          answer: 1,
          explanation: 'Dono ke aakhir mein تَانِ hai — yani dono Musanna Mo\'nas hain (2 pyaare kalimaat).'
        }
      ]
    },

    7: {
      notes: {
        summary: "جَمْع ki 2 qismein: جَمْع سَالِم (formula wali / sound plural) vs جَمْع مُكَسَّر (baghair formula / broken plural) aur Urdu mein pehle se maujood Arabi patterns.",
        sections: [
          {
            title: '1. Jama ki Do Qismein (Urdu aur English ki Tarah)',
            points: [
              'Urdu mein "kitaab" ki 2 jama hain: "kitaabon/kitaabein" (formula se) aur "kutub" (baghair formula). English mein "boy → boys" (formula) aur "foot → feet" (broken).',
              'جَمْع سَالِم (Jama Salim — Sound Plural): Woh jama jismein وَاحِد اِسْم sahi-salim (toote baghair) rehta hai aur aakhir mein formula lagta hai.',
              'جَمْع مُكَسَّر (Jama Mukassar — Broken Plural): Woh jama jismein وَاحِد اِسْم ko tod kar naya wazan banaya jata hai. Iska koi universal formula nahi — Arabon se sun kar yaad karni hoti hai.'
            ]
          },
          {
            title: '2. Quran aur Urdu ke Mashhoor Jama Mukassar Patterns',
            points: [
              'Achi khabar: Urdu bolne walon ko pehle se darjanon Arabi جَمْع مُكَسَّر yaad hain! Kuch aham patterns neeche dekhein:'
            ],
            table: {
              headers: ['Pattern / Wazan', 'Wahid se Jama Mukassar Misaalein'],
              arabicCols: [1],
              rows: [
                ['فُعُول (Fu\'ūl)', 'قَلْب (قُلُوب) · بَيْت (بُيُوت) · قَبْر (قُبُور) · حَدّ (حُدُود)'],
                ['أَفْعَال (Af\'āl)', 'بَاب (أَبْوَاب) · سَبَب (أَسْبَاب) · شَكْل (أَشْكَال) · قِسْم (أَقْسَام) · حُكْم (أَحْكَام)'],
                ['مَفَاعِل (Mafā\'il)', 'مَسْجِد (مَسَاجِد) · مَدْرَسَة (مَدَارِس) · مَذْهَب (مَذَاهِب) · مَنْظَر (مَنَاظِر)'],
                ['فُعَلَاء (Fu\'alā\')', 'فَقِير (فُقَرَاء) · غَرِيب (غُرَبَاء) · عَالِم (عُلَمَاء) · شَهِيد (شُهَدَاء)'],
                ['أَفْعِلَاء / أَفْعُل', 'نَبِيّ (أَنْبِيَاء) · وَلِيّ (أَوْلِيَاء) · أُذُن (آذَان) · عَيْن (أَعْيُن / عُيُون)']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l7_q1',
          tag: 'Lesson 7 · Salim vs Mukassar',
          prompt: "Lafz 'سَالِم' (جَمْع سَالِم mein) ka kya matlab hai?",
          options: [
            'Tooti hui jama',
            'Woh jama jismein Wahid Ism bina toote sahi-salim maujood rahe',
            'Sirf insanon ki jama',
            'Jo harf se bane'
          ],
          answer: 1,
          explanation: 'جَمْع سَالِم mein وَاحِد اِسْم bilkul salamat ("safe & sound") rehta hai aur uske aakhir mein formula ki aawaz jurti hai.'
        },
        {
          id: 'l7_q2',
          tag: 'Lesson 7 · Mukassar Meaning',
          prompt: "Surah Al-A'raf ki aayat mein aaye hue 3 alfaz 'قُلُوب', 'آذَان' aur 'أَعْيُن' kis qism ki jama hain?",
          arabic: 'قُلُوب   آذَان   أَعْيُن',
          options: ['Jama Salim Muzakkar', 'Jama Salim Mo\'nas', 'Jama Mukassar (Broken Plural)', 'Musanna'],
          answer: 2,
          explanation: 'Teeno mein Wahid alfaz (قَلْب, أُذُن, عَيْن) toot kar naye waznon par dhal gaye hain, lehaza yeh جَمْع مُكَسَّر hain.'
        },
        {
          id: 'l7_q3',
          tag: 'Lesson 7 · Learning Rule',
          prompt: "Jama Mukassar seekhne ka sahi tareeqa kya hai?",
          options: [
            'Har lafz ke aakhir mein ونَ laga dena',
            'Formula se khud banana',
            'Mutala aur ahl-e-Arab ke istemal se yaad karna (kyunki koi ek universal formula nahi)',
            'Har lafz se ال hata dena'
          ],
          answer: 2,
          explanation: 'جَمْع مُكَسَّر ke mukhtalif patterns hote hain magar ek pakka formula nahi hota; isay yaad karna parta hai.'
        },
        {
          id: 'l7_q4',
          tag: 'Lesson 7 · Urdu Traps',
          prompt: "Urdu mein aksar log 'شکل کی جمع اِشکال' aur 'قسم کی جمع اِقسام' bolte hain. Sahih Arabi Jama Mukassar kya hai?",
          options: [
            'اِشکال aur اِقسام',
            'أَشْكَال (Ashkāl) aur أَقْسَام (Aqsām)',
            'شَکْلُونَ aur قِسْمُونَ',
            'شُکُل aur قُسُم'
          ],
          answer: 1,
          explanation: 'أَفْعَال ke wazan par shuru mein Zabar hoti hai: أَشْكَال, أَقْسَام, أَجْسَام, أَبْوَاب (zer galat hai).'
        },
        {
          id: 'l7_q5',
          tag: 'Lesson 7 · Pattern Matching',
          prompt: "'مَسْجِد' se 'مَسَاجِد' aur 'مَدْرَسَة' se 'مَدَارِس' kis pattern ki Jama Mukassar misaalein hain?",
          arabic: 'مَسَاجِد   مَدَارِس',
          options: ['Jama Salim Mo\'nas', 'Ek hi pattern (Mafā\'il) ki Jama Mukassar', 'Musanna', 'Sifat ki jama'],
          answer: 1,
          explanation: 'مَسَاجِد, مَدَارِس, مَذَاهِب aur مَنَاظِر ek hi pattern par aane wali جَمْع مُكَسَّر hain.'
        },
        {
          id: 'l7_q6',
          tag: 'Lesson 7 · Plural Recognition',
          prompt: "'أَنْبِيَاء' aur 'أَوْلِيَاء' kis tarah ki jama hain aur unke Wahid kya hain?",
          arabic: 'أَنْبِيَاء   أَوْلِيَاء',
          options: [
            'Jama Salim — Wahid: أَنْبِي aur أَوْلِي',
            'Jama Mukassar — Wahid: نَبِيّ aur وَلِيّ',
            'Musanna — Wahid: نَبِي aur وَلِي',
            'Wahid Mo\'nas hain'
          ],
          answer: 1,
          explanation: 'نَبِيّ ki Jama Mukassar أَنْبِيَاء aur وَلِيّ ki أَوْلِيَاء hai.'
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
              arabicCols: [1, 2, 3],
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
          tag: 'Lesson 8 · Muzakkar Shart',
          prompt: "Jama Salim Muzakkar (ـُونَ / ـِينَ) aam taur par kin Muzakkar asma ki banti hai?",
          options: [
            'Har be-jaan noun jaise قَلَم aur كِتَاب ki',
            '99.9% sirf Sifat (Adjectives) ki — jaise مُسْلِم, صَالِح, مُؤْمِن',
            'Sirf shehron ke naam ki',
            'Sirf sama\'i alfaz ki'
          ],
          answer: 1,
          explanation: "قَلَمُونَ ya كِتَابُونَ banana qawaid ke khilaf hai; Jama Salim Muzakkar Adjectives ki banti hai (nouns ki aam taur par Jama Mukassar hoti hai)."
        },
        {
          id: 'l8_q2',
          tag: 'Lesson 8 · Muzakkar Endings',
          prompt: "Adjective 'مُنَافِق' ki do Jama Salim Muzakkar kya banengi?",
          arabic: 'مُنَافِق',
          options: [
            'مُنَافِقَانِ aur مُنَافِقَيْنِ',
            'مُنَافِقُونَ aur مُنَافِقِينَ',
            'مُنَافِقَاتٌ aur مُنَافِقَاتٍ',
            'مُنَافِقٌ aur مُنَافِقًا'
          ],
          answer: 1,
          explanation: "Muzakkar Jama Salim ki 2 aawazein ـُونَ (ūna) aur ـِينَ (īna) hain: مُنَافِقُونَ aur مُنَافِقِينَ."
        },
        {
          id: 'l8_q3',
          tag: 'Lesson 8 · Mo\'nas Formula',
          prompt: "'جَنَّة' se Jama Salim Mo'nas banate waqt گول ة ke saath kya kiya jata hai?",
          arabic: 'جَنَّة',
          options: [
            'Gol ة ko rakh kar ونَ lagate hain',
            'Gol ة ko hata kar ا aur تٌ / تٍ (جَنَّاتٌ / جَنَّاتٍ) lagate hain',
            'Gol ة ko lambi ت bana kar انِ lagate hain',
            'Sirf دو پیش laga dete hain'
          ],
          answer: 1,
          explanation: "Jama Salim Mo'nas mein گول ة gir jati hai aur uski jagah ـَاتٌ aur ـَاتٍ aata hai."
        },
        {
          id: 'l8_q4',
          tag: 'Lesson 8 · Mo\'nas Condition',
          prompt: "Kya Jama Salim Mo'nas sirf Adjectives ki banti hai?",
          options: [
            'Haan, bilkul Muzakkar ki tarah sirf Adjectives ki',
            'Nahi, har Gol ة wale Mo\'nas lafz ki ban jati hai (chahe Noun ho ya Adjective)',
            'Sirf Haqiqi Mo\'nas ki',
            'Sirf Sama\'i Mo\'nas ki'
          ],
          answer: 1,
          explanation: "Har گول ة wale Mo'nas lafz ki Jama Salim Mo'nas banti hai — maslan آيَة (noun) se آيَاتٌ / آيَاتٍ aur مُسْلِمَة (adjective) se مُسْلِمَاتٌ / مُسْلِمَاتٍ."
        },
        {
          id: 'l8_q5',
          tag: 'Lesson 8 · 6 Sounds Review',
          prompt: "In 6 aawazon ki sahi tarteeb mein se 'ـَاتٌ / ـَاتٍ' aur 'ـِينَ / ـُونَ' mein kaun kis ke liye hai?",
          options: [
            'ـَاتٌ/ـَاتٍ = Jama Salim Mo\'nas; ـُونَ/ـِينَ = Jama Salim Muzakkar',
            'Dono Musanna ke liye hain',
            'ـَاتٌ = Musanna; ـِينَ = Jama Mo\'nas',
            'Dono Jama Mukassar ke liye hain'
          ],
          answer: 0,
          explanation: 'ـَانِ/ـَيْنِ (Musanna), ـُونَ/ـِينَ (Jama Salim Muzakkar), ـَاتٌ/ـَاتٍ (Jama Salim Mo\'nas).'
        },
        {
          id: 'l8_q6',
          tag: 'Lesson 8 · Full Analysis',
          prompt: "Lafz 'صَالِحَاتٍ' ka mukammal tajziya (Gender aur Number) kya hai?",
          arabic: 'صَالِحَاتٍ',
          options: [
            'Wahid Mo\'nas',
            'Musanna Mo\'nas',
            'Jama Salim Mo\'nas',
            'Jama Mukassar Muzakkar'
          ],
          answer: 2,
          explanation: 'Aakhir mein ـَاتٍ ki aawaz hai — yani صَالِحَة ki Jama Salim Mo\'nas.'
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
          tag: 'Lesson 9 · Ma\'rifa Types',
          prompt: "Arabi grammar mein Ma'rifa ki kul kitni aqsam hain aur pehle marhale mein unmein se kitni parhi jati hain?",
          options: [
            'Kul 3 aqsam, sab parh li',
            'Kul 5 aqsam, 3 parhi',
            'Kul 7 aqsam, shuru mein 5 parhi jati hain (Lesson 9 mein 4 + Lesson 10 mein 1)',
            'Kul 10 aqsam'
          ],
          answer: 2,
          explanation: "Ma'rifa ki kul 7 aqsam hain; Ustad ke mutabiq Course ke pehle hisse mein 5 buniyadi aqsam parhi jati hain."
        },
        {
          id: 'l9_q2',
          tag: 'Lesson 9 · Zameer vs Ishaara',
          prompt: "Lafz 'هُوَ' (He/Woh) aur 'ذٰلِكَ' (That/Woh) Ma'rifa ki kin aqsam se ta'alluq rakhte hain?",
          arabic: 'هُوَ   ذٰلِكَ',
          options: [
            'Dono Ism Ishaara hain',
            'هُوَ = Ism Zameer (Pronoun), ذٰلِكَ = Ism Ishaara (Demonstrative)',
            'Dono Ism Mausool hain',
            'Dono Nakira hain'
          ],
          answer: 1,
          explanation: 'هُوَ (aur هِيَ) Ism Zameer (Personal Pronoun) hai jabke هٰذَا aur ذٰلِكَ Ism Ishaara hain.'
        },
        {
          id: 'l9_q3',
          tag: 'Lesson 9 · Ism Mausool',
          prompt: "Quran mein aane wale alfaz 'الَّذِي' aur 'الَّتِي' (ma'ani: jo / woh jo) kya hain?",
          arabic: 'الَّذِي   الَّتِي',
          options: [
            'Nakira — Muzakkar aur Mo\'nas',
            'Ma\'rifa — Ism Mausool (Relative Pronoun): الَّذِي Muzakkar aur الَّتِي Mo\'nas ke liye',
            'Feil ki aqsam',
            'Huroof-e-Qamari'
          ],
          answer: 1,
          explanation: 'الَّذِي (muzakkar ke liye, maslan اللّٰهُ الَّذِي) aur الَّتِي (mo\'nas ke liye, maslan نَارُ اللّٰهِ... الَّتِي) Ism Mausool hain aur Ma\'rifa hain.'
        },
        {
          id: 'l9_q4',
          tag: 'Lesson 9 · Urdu Traps',
          prompt: "Arabi grammar ke mutabiq lafz 'جَنَّة' aur 'مَدِينَة' (baghair ال ke) Wus'at mein kya hain?",
          arabic: 'جَنَّة   مَدِينَة',
          options: [
            'Dono Ma\'rifa hain',
            'Dono Nakira hain (kyunki asl ma\'ani "koi baagh" aur "koi shehar" hai)',
            'جَنَّة Ma\'rifa aur مَدِينَة Nakira hai',
            'جَنَّة Nakira aur مَدِينَة Ma\'rifa hai'
          ],
          answer: 1,
          explanation: 'Urdu mein hum inhein khaas samajhte hain, magar Arabi mein جَنَّة (koi baagh) aur مَدِينَة (koi shehar) نَكِرَة hain.'
        },
        {
          id: 'l9_q5',
          tag: 'Lesson 9 · Jahannam Analysis',
          prompt: "Lafz 'جَهَنَّم' ka Jins aur Wus'at ke aitbar se sahi tajziya kya hai?",
          arabic: 'جَهَنَّم',
          options: [
            'Muzakkar, Nakira',
            'Mo\'nas (Sama\'i — aag ka naam), Ma\'rifa (Ism \'Alam)',
            'Mo\'nas (Alamati), Nakira',
            'Muzakkar, Ma\'rifa'
          ],
          answer: 1,
          explanation: "جَهَنَّم ek khaas jagah/aag ka proper naam (Ism 'Alam = Ma'rifa) aur aag ka naam hone ki wajah se Sama'i Mo'nas hai."
        },
        {
          id: 'l9_q6',
          tag: 'Lesson 9 · Common Words Check',
          prompt: "Lafz 'مَسْجِد' aur 'فَيْصَل مَسْجِد' mein Wus'at ka kya farq hai?",
          options: [
            'Dono Ma\'rifa hain',
            'Dono Nakira hain',
            'مَسْجِد Nakira hai, jabke فَيْصَل مَسْجِد (khaas naam hone se) Ma\'rifa hai',
            'مَسْجِد Ma\'rifa hai kyunki Allah ka ghar hai'
          ],
          answer: 2,
          explanation: "Sirf مَسْجِد Ma'rifa ke frame mein fit nahi hota lehaza Nakira hai; kisi khaas masjid ka naam (Faisal Masjid) Ism 'Alam ban kar Ma'rifa hota hai."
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
              'Pehli 4 Ma\'rifa par ال nahi lagta: زَيْد par ال nahi lag sakta kyunki woh pehle hi اِسْمِ عَلَم hai. Isi tarah هُوَ, ذٰلِكَ ya الَّذِي par naya ال nahi lagate.'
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
          tag: 'Lesson 10 · Hamzatul Wasl',
          prompt: "ال mein shuru ka Alif asal mein kya kehlata hai aur 'ذٰلِكَ الْكِتَابُ' mein mila kar parhne par uske saath kya hota hai?",
          arabic: 'ذٰلِكَ الْكِتَابُ',
          options: [
            'Hamzatul Qat\' — hamesha parha jata hai',
            'Hamzatul Wasl — mila kar parhne par iski aawaz gir jati hai magar likhne mein ا baqi rehta hai',
            'Khaali Alif — har haal mein lambi aawaz deta hai',
            'Laam-e-Ta\'reef ka hissa nahi hai'
          ],
          answer: 1,
          explanation: 'Laam-e-Ta\'reef (لْ) ko shuru mein parhne ke liye ہَمْزَۃُ الْوَصْل mangwaya jata hai; jab peeche se mila kar parhein to iski harakat/aawaz gir jati hai.'
        },
        {
          id: 'l10_q2',
          tag: 'Lesson 10 · Qamari Mnemonic',
          prompt: "Huroof-e-Qamari yaad karne ka jo jumla (مفہوم) sikhaya gaya hai, woh kya hai?",
          options: [
            'اَبْجَدْ ہَوَّزْ حُطِّی',
            'حَق کا خَوْف عَجَب غَم ہے (14 huroof)',
            'یَرْمَلُونَ',
            'قُطْبُ جَدّ'
          ],
          answer: 1,
          explanation: '"حَق کا خَوْف عَجَب غَم ہے" ke huroof-e-tahajji (ا، ب، ج، ح، خ، ع، غ، ف، ق، ك، م، و، ه، ي) Huroof-e-Qamari hain jin par ال ka لْ parha jata hai.'
        },
        {
          id: 'l10_q3',
          tag: 'Lesson 10 · Shamsi Application',
          prompt: "Nakira lafz 'رَجُل' (ek aadmi) par ال lagane par sahi talaffuz kya hoga aur kyun?",
          arabic: 'اَلرَّجُل',
          options: [
            'Al-rajul — kyunki ر Harf-e-Qamari hai',
            'Ar-rajul — kyunki ر Harf-e-Shamsi hai, is liye لْ khamoosh aur ر par Shadd hogi',
            'Al-ar-rajul',
            'ر par ال lag hi nahi sakta'
          ],
          answer: 1,
          explanation: 'ر (Rā) 14 Huroof-e-Shamsi mein se hai, lehaza اَلرَّجُل mein Laam nahi parha jata.'
        },
        {
          id: 'l10_q4',
          tag: 'Lesson 10 · Qamari Check',
          prompt: "In mein se kis lafz mein ال ka لْ SAAF parha jayega (Harf-e-Qamari)?",
          options: ['اَلدَّار', 'اَلصَّلَاة', 'اَلْجَنَّة', 'اَلنَّاس'],
          answer: 2,
          explanation: 'ج Harf-e-Qamari hai (عَجَب mein maujood hai), lehaza اَلْجَنَّة mein لْ parha jata hai; د, ص, ن Shamsi hain.'
        },
        {
          id: 'l10_q5',
          tag: 'Lesson 10 · Usage Constraint',
          prompt: "Kya hum 'زَيْد' ya 'مَكَّة' ke shuru mein ال laga kar 'الزَّيْد' ya 'الْمَكَّة' bana sakte hain?",
          options: [
            'Haan, har Ism par ال lag sakta hai',
            'Nahi, pehli 4 Ma\'rifa aqsam par aam taur par ال nahi lagta kyunki woh pehle hi Ma\'rifa hain',
            'Sirf Makka par lag sakta hai',
            'Sirf Jab Mo\'nas ho tab lagta hai'
          ],
          answer: 1,
          explanation: 'ال sirf Nakira ko Ma\'rifa banane ke liye aata hai; pehle se Ma\'rifa alfaz (Ism \'Alam, Zameer, Ishaara, Mausool) par nahi lagta.'
        },
        {
          id: 'l10_q6',
          tag: 'Lesson 10 · Meanings of Al',
          prompt: "Surah Al-Fatiha ke 'اَلْحَمْدُ' aur Surah Al-Asr ke 'إِنَّ الْإِنْسَانَ' mein ال ka kaun sa ma'ani ahem taur par zahir hota hai?",
          arabic: 'اَلْحَمْدُ   اَلْإِنْسَان',
          options: [
            'Sirf do cheezon ka ma\'ani',
            'Kulliyat / Tamam (All praise, All mankind)',
            'Adad ko Wahid se Jama banana',
            'Koi ma\'ani nahi badalta'
          ],
          answer: 1,
          explanation: 'ال ke do buniyadi istemal hain: ek lafz ko khaas ("The") banana, aur doosra us jins ke tamam afraad/aqsam (tamam tareef, tamam insaan) ko shamil karna.'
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
          tag: 'Lesson 11 · Arabic I\'raab Definition',
          prompt: "Urdu aur Arabi mein 'اِعْرَاب' ke mafhoom mein sab se buniyadi farq kya hai?",
          options: [
            'Koi farq nahi, dono mein zabar-zer-pesh lagana hai',
            'Arabi mein darmiyan wali alamaat Harakaat hain, jabke I\'raab sirf Ism ke aakhiri harf ki finishing hai',
            'Arabi I\'raab sirf lafz ke shuru mein lagta hai',
            'Arabi mein I\'raab sirf Feil ka hota hai'
          ],
          answer: 1,
          explanation: 'Urdu mein poore lafz par harakaat lagane ko I\'raab kehte hain; Arabi grammar mein اِعْرَاب ka ta\'alluq sirf aakhiri harf ki ending se hai.'
        },
        {
          id: 'l11_q2',
          tag: 'Lesson 11 · Literal Meaning',
          prompt: "Lafz 'اِعْرَاب' ke lughwi (literal) ma'ani Ustad ne kya bataye?",
          options: ['Kaam karna', 'Arabi banana (finishing dena)', 'Jama banana', 'Ma\'ani badalna'],
          answer: 1,
          explanation: 'اِعْرَاب ke lughwi ma\'ani hain "Arabi banana" — yani kisi ism ko uski sahi aakhiri finishing dena.'
        },
        {
          id: 'l11_q3',
          tag: 'Lesson 11 · Three States',
          prompt: "Arabi mein har Ism ki I'raab ke aitbar se 3 haalatein kaun si hain (sahi tarteeb mein)?",
          options: [
            'Wahid, Musanna, Jama',
            'Nakira, Ma\'rifa, Alam',
            'Marfoo\' (مَرْفُوع), Mansoob (مَنْصُوب), Majroor (مَجْرُور)',
            'Zabar, Zer, Pesh'
          ],
          answer: 2,
          explanation: '3 haalatein yeh hain: (1) مَرْفُوع (halat-e-raf\'), (2) مَنْصُوب (halat-e-nasb), (3) مَجْرُور (halat-e-jarr).'
        },
        {
          id: 'l11_q4',
          tag: 'Lesson 11 · Real-Life Example',
          prompt: "Pehle Kalime mein 'مُحَمَّدٌ', Kalima Shahadat mein 'مُحَمَّدًا' aur Durood Sharif mein 'مُحَمَّدٍ' kis tarteeb ki misaal hain?",
          arabic: 'مُحَمَّدٌ   مُحَمَّدًا   مُحَمَّدٍ',
          options: [
            'Majroor -> Mansoob -> Marfoo\'',
            'Marfoo\' -> Mansoob -> Majroor',
            'Nakira -> Ma\'rifa -> Musanna',
            'Teeno ek hi halat mein hain'
          ],
          answer: 1,
          explanation: 'مُحَمَّدٌ (do pesh = مَرْفُوع), مُحَمَّدًا (do zabar + ا = مَنْصُوب), مُحَمَّدٍ (do zer = مَجْرُور).'
        },
        {
          id: 'l11_q5',
          tag: 'Lesson 11 · Two Finishing Methods',
          prompt: "Kin asma ki finishing 'حَرَكَت' (do pesh/do zabar/do zer) se hoti hai aur kin ki 'آوَاز' (6 endings) se?",
          options: [
            'Harakat se: Wahid & Jama Mukassar; Aawaz se: Musanna & Jama Salim',
            'Harakat se: Musanna; Aawaz se: Wahid',
            'Sab ki sirf harakat se hoti hai',
            'Sab ki sirf aawaz se hoti hai'
          ],
          answer: 0,
          explanation: 'وَاحِد aur جَمْع مُكَسَّر ka I\'raab harakaat se aata hai, jabke مُثَنّٰى aur جَمْع سَالِم ka 6 aawazon se.'
        },
        {
          id: 'l11_q6',
          tag: 'Lesson 11 · Wahid Mansoob',
          prompt: "Lafz 'كِتَاب' ki halat-e-Nasb (مَنْصُوب) aam qaide ke mutabiq kaise likhi jayegi?",
          arabic: 'كِتَاب',
          options: ['كِتَابٌ', 'كِتَابًا', 'كِتَابٍ', 'كِتَابَانِ'],
          answer: 1,
          explanation: 'Wahid Nakira ko مَنْصُوب banane ke liye aakhir mein do zabar ke saath ek ا likhte hain: كِتَابًا.'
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
              arabicCols: [0],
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
          tag: 'Lesson 12 · Signs of Ism',
          prompt: "Agar aap ko kisi Arabi lafz ke ma'ani nahi aate, to kaun si 3 zaahiri alamaat dekh kar aap foran pehchan sakte hain ke woh Ism hai?",
          options: [
            'Shadd, Sukoon, Khadi Zabar',
            'Shuru mein ال, aakhir mein Tanween, ya aakhir mein Gol ة',
            'Muzakkar, Mo\'nas, Adad',
            'Alif, Waw, Yaa'
          ],
          answer: 1,
          explanation: 'Shuru mein ال, aakhir mein Tanween, aur aakhir mein گول ة — yeh teeno Ism ki pakki zaahiri alamaat hain (Feil aur Harf par kabhi nahi aatin).'
        },
        {
          id: 'l12_q2',
          tag: 'Lesson 12 · Ghashiyah Analysis',
          prompt: "Surah Al-Ghashiyah ke alfaaz 'عَامِلَةٌ نَاصِبَةٌ' ka mukammal grammatical status kya hai?",
          arabic: 'عَامِلَةٌ نَاصِبَةٌ',
          options: [
            'Wahid Muzakkar, Ma\'rifa, Majroor',
            'Wahid Mo\'nas, Nakira, Marfoo\'',
            'Jama Mo\'nas, Nakira, Mansoob',
            'Musanna Mo\'nas, Marfoo\''
          ],
          answer: 1,
          explanation: "Dono ke aakhir mein گول ة (Wahid Mo'nas) aur do pesh (Nakira, Marfoo') maujood hain."
        },
        {
          id: 'l12_q3',
          tag: 'Lesson 12 · Ghashiyah Ayah',
          prompt: "Aayat 'مِنْ عَيْنٍ آنِيَةٍ' mein dono asma 'عَيْنٍ' aur 'آنِيَةٍ' kis halat-e-I'raab mein hain?",
          arabic: 'عَيْنٍ آنِيَةٍ',
          options: ['Marfoo\'', 'Mansoob', 'Majroor', 'Musanna'],
          answer: 2,
          explanation: 'Dono ke aakhir mein do zer (ـٍ) hain — yani dono مَجْرُور (halat-e-jarr) mein hain.'
        },
        {
          id: 'l12_q4',
          tag: 'Lesson 12 · Jama Mukassar I\'raab',
          prompt: "Jama Mukassar (maslan 'كُتُب' ya 'أَبْوَاب') ka I'raab kis ki tarah aata hai?",
          arabic: 'كُتُبٌ   كُتُبًا   كُتُبٍ',
          options: [
            'Musanna ki tarah (āni / ayni)',
            'Jama Salim ki tarah (ūna / īna)',
            'Bilkul Wahid Ism ki tarah (harakaat: ـٌ / ـًا / ـٍ)',
            'Iska koi I\'raab nahi hota'
          ],
          answer: 2,
          explanation: 'جَمْع مُكَسَّر ka I\'raab bilkul وَاحِد ki tarah حَرَكَت ke zariye aata hai (chahe Muzakkar ho ya Mo\'nas).'
        },
        {
          id: 'l12_q5',
          tag: 'Lesson 12 · Verse Word Check',
          prompt: "Surah Al-Ghashiyah mein 'وُجُوهٌ' kis lafz ki jama hai aur uska Adad o I'raab kya hai?",
          arabic: 'وُجُوهٌ',
          options: [
            'وَجْه ki Jama Salim — Mansoob',
            'وَجْه ki Jama Mukassar — Marfoo\' (do pesh ke saath)',
            'وَجْه ka Musanna — Marfoo\'',
            'Wahid Ism — Majroor'
          ],
          answer: 1,
          explanation: 'وَجْه (chehra) ki Jama Mukassar وُجُوه hai; do pesh ki wajah se yeh مَرْفُوع hai.'
        },
        {
          id: 'l12_q6',
          tag: 'Lesson 12 · Food Verse',
          prompt: "Lafz 'طَعَامٌ' ki 3 I'raabi shaklein sahi tarteeb (Raf', Nasb, Jarr) mein kaun si hain?",
          arabic: 'طَعَام',
          options: [
            'طَعَامٍ / طَعَامًا / طَعَامٌ',
            'طَعَامٌ / طَعَامًا / طَعَامٍ',
            'طَعَامَانِ / طَعَامَيْنِ / طَعَامٍ',
            'طَعَامُونَ / طَعَامِينَ / طَعَامٍ'
          ],
          answer: 1,
          explanation: 'Raf\': طَعَامٌ, Nasb: طَعَامًا (alif ke saath), Jarr: طَعَامٍ.'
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
              arabicCols: [1, 2, 3],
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
              'Misaal: مُؤْمِنُونَ → (C) Nakira, (N) Jama Salim, (G) Muzakkar, (S) Marfoo\'.'
            ]
          }
        ]
      },
      quiz: [
        {
          id: 'l13_q1',
          tag: 'Lesson 13 · Mansoob Exceptions',
          prompt: "Kin 2 qism ke alfaz par do zabar (Mansoob) lagate waqt aakhir mein Alif (ا) NAHI likha jata?",
          options: [
            'Muzakkar aur Musanna',
            'Aakhir mein گول ة wale alfaz aur اء (Alif+Hamza) par khatam hone wale alfaz',
            'Sirf Jama Mukassar aur Feil',
            'Jin par Shadd ho'
          ],
          answer: 1,
          explanation: 'Jab lafz گول ة (jaise حَامِيَةً) ya اء (jaise مَاءً، أَجْزَاءً) par khatam ho to Mansoob mein trailing ا nahi likhte.'
        },
        {
          id: 'l13_q2',
          tag: 'Lesson 13 · Hamza Trap',
          prompt: "Lafz 'أَجْزَاء' aur 'جُزْء' (dono ke aakhir mein Hamza hai) ki Mansoob shaklein kaise likhi jayengi?",
          arabic: 'أَجْزَاء   جُزْء',
          options: [
            'Dono mein Alif nahi aayega: أَجْزَاءً aur جُزْءً',
            'أَجْزَاءً (bina Alif) aur جُزْءًا (Alif ke saath)',
            'Dono mein Alif aayega: أَجْزَاءًا aur جُزْءًا',
            'أَجْزَاءًا aur جُزْءً'
          ],
          answer: 1,
          explanation: 'أَجْزَاء mein ء se pehle Alif maujood hai is liye naya ا nahi aayega (أَجْزَاءً); jabke جُزْء mein ء se pehle زْ hai, Alif nahi, is liye جُزْءًا mein ا likha jayega!'
        },
        {
          id: 'l13_q3',
          tag: 'Lesson 13 · Musanna I\'raab',
          prompt: "Surah Al-Kahf ya aam jumlon mein aane wale Musanna lafz 'بَابَيْنِ' (do darwaze) ka Status (I'raab) kya ho sakta hai?",
          arabic: 'بَابَيْنِ',
          options: [
            'Sirf Marfoo\'',
            'Sirf Mansoob',
            'Mansoob YA Majroor dono ho sakta hai',
            'Sirf Majroor'
          ],
          answer: 2,
          explanation: 'Musanna ki doosri aawaz (ـَيْنِ) halat-e-Nasb (Mansoob) aur halat-e-Jarr (Majroor) dono ke liye aati hai.'
        },
        {
          id: 'l13_q4',
          tag: 'Lesson 13 · Jama Salim I\'raab',
          prompt: "Lafz 'جَنَّاتٍ' kis halat-e-I'raab mein ho sakta hai?",
          arabic: 'جَنَّاتٍ',
          options: [
            'Sirf Marfoo\'',
            'Mansoob ya Majroor (Jama Salim Mo\'nas)',
            'Wahid Majroor',
            'Musanna Marfoo\''
          ],
          answer: 1,
          explanation: 'Jama Salim Mo\'nas mein ـَاتٌ Marfoo\' hai aur ـَاتٍ Mansoob aur Majroor dono ke liye istemal hota hai.'
        },
        {
          id: 'l13_q5',
          tag: 'Lesson 13 · CNGS Terminology',
          prompt: "Grammar ki short term 'CNGS' mein C, N, G, S kis cheez ko zahir karte hain?",
          options: [
            'Case, Noun, Grammar, Sentence',
            'Capacity (Wus\'at), Number (Adad), Gender (Jins), Status (I\'raab)',
            'Count, Name, Group, Sound',
            'Kalima, Nakira, Gol Taa, Salim'
          ],
          answer: 1,
          explanation: 'CNGS har Ism ki 4 properties ka English code hai: Capacity, Number, Gender, Status.'
        },
        {
          id: 'l13_q6',
          tag: 'Lesson 13 · Full CNGS Check',
          prompt: "Lafz 'مُؤْمِنُونَ' ka mukammal CNGS tajziya kya hoga?",
          arabic: 'مُؤْمِنُونَ',
          options: [
            'Ma\'rifa · Wahid · Muzakkar · Mansoob',
            'Nakira · Jama Salim · Muzakkar · Marfoo\'',
            'Nakira · Musanna · Mo\'nas · Majroor',
            'Ma\'rifa · Jama Mukassar · Muzakkar · Marfoo\''
          ],
          answer: 1,
          explanation: 'مُؤْمِنُونَ par ال nahi (Nakira), ـُونَ ending (Jama Salim, Muzakkar), aur pehli aawaz hone ki wajah se Marfoo\' hai.'
        }
      ]
    }
  },

  capstone: {
    title: 'Module 2 Capstone Exam',
    descriptionRomanUrdu: 'Lessons 3 se 13 tak ka mukammal imtihan: Kalima ki aqsam, Jins, Adad, Wus\'at, I\'raab aur CNGS tajziya. Kam az kam 70% marks zaroori hain.',
    passPercent: 70,
    questions: [
      {
        id: 'm2_c1',
        tag: 'Lesson 3 · Kalima & Ism Scope',
        prompt: "Arabi grammar mein 'أَنَا' (Pronoun) aur 'جَمِيل' (Adjective) kis category mein aate hain aur unhein English 'Noun' kyun nahi kehte?",
        options: [
          'Dono Feil hain kyunki ma\'ani rakhte hain',
          'Dono Ism hain; Arabi ke Ism mein Noun ke saath Pronoun, Adjective aur Adverb bhi shamil hain',
          'أَنَا Harf hai aur جَمِيل Noun',
          'Dono Harf hain'
        ],
        answer: 1,
        explanation: 'Arabi mein Ism ki wus\'at English Noun se bohot bari hai — Pronoun, Adjective aur Adverb sab Ism hi kehlate hain.'
      },
      {
        id: 'm2_c2',
        tag: 'Lesson 3 · Kalima Identification',
        prompt: "Lafz 'مِنْ' (se / from) aur 'كَتَبَ' (usne likha) ki sahi shanakht kya hai?",
        arabic: 'مِنْ   كَتَبَ',
        options: [
          'مِنْ = Ism, كَتَبَ = Harf',
          'مِنْ = Harf, كَتَبَ = Feil',
          'Dono Ism hain',
          'مِنْ = Feil, كَتَبَ = Ism'
        ],
        answer: 1,
        explanation: 'مِنْ doosre kalima ke baghair apna mafhoom poora nahi karta (Harf), jabke كَتَبَ mein kaam aur maazi ka zamana dono hain (Feil).'
      },
      {
        id: 'm2_c3',
        tag: 'Lesson 4 · Gender Frame',
        prompt: "In 4 alfaz mein se kaun sa lafz MUZAKKAR hai?",
        options: ['سَمَاء (aasman)', 'شَمْس (sooraj)', 'قَمَر (chaand)', 'عَيْن (aankh)'],
        answer: 2,
        explanation: 'سَمَاء aur شَمْس 7 mutafarriq Sama\'i Mo\'nas mein hain aur عَيْن Zauj A\'daa (Mo\'nas) hai; قَمَر Muzakkar hai.'
      },
      {
        id: 'm2_c4',
        tag: 'Lesson 5 · Gol Taa Exception',
        prompt: "'حَمْزَة' aur 'طَلْحَة' ke aakhir mein گول ة hone ke bawajood yeh Muzakkar kyun hain?",
        arabic: 'حَمْزَة   طَلْحَة',
        options: [
          'Kyunki yeh Jama Mukassar hain',
          'Kyunki biological/haqiqi gender (mardon ke naam) zahiri Gol ة par ghalib hota hai',
          'Kyunki yeh Huroof-e-Shamsi se shuru hote hain',
          'Yeh asl mein Mo\'nas hi hain'
        ],
        answer: 1,
        explanation: 'Mardon ke haqiqi naamon par agar گول ة aa jaye tab bhi woh Haqiqi Muzakkar hi rehte hain.'
      },
      {
        id: 'm2_c5',
        tag: 'Lesson 5 · Adjective Formula',
        prompt: "Adjective 'حَسَن' (achha) ko Mo'nas kaise banayenge?",
        arabic: 'حَسَن',
        options: ['حَسَنَانِ', 'حَسَنَة (zabar + Gol ة)', 'حَسَنُونَ', 'اَلْحَسَن'],
        answer: 1,
        explanation: 'Sifat ke aakhiri harf par zabar + گول ة lagane se Mo\'nas banta hai: حَسَن se حَسَنَة.'
      },
      {
        id: 'm2_c6',
        tag: 'Lesson 6 · Musanna Transformation',
        prompt: "'رَجُل' (ek aadmi) aur 'جَنَّة' (ek baagh) ki Musanna (Raf' wali) shaklein kya hongi?",
        arabic: 'رَجُل   جَنَّة',
        options: [
          'رَجُلُونَ aur جَنَّاتٌ',
          'رَجُلَانِ aur جَنَّتَانِ',
          'رِجَالٌ aur جِنَانٌ',
          'رَجُلَيْنِ aur جَنَّةَانِ'
        ],
        answer: 1,
        explanation: 'Musanna Raf\' mein ـَانِ lagta hai aur جَنَّة ki گول ة lambi ت ban kar جَنَّتَانِ ho jati hai.'
      },
      {
        id: 'm2_c7',
        tag: 'Lesson 7 · Plural Types',
        prompt: "In mein se kaun sa jora sirf JAMA MUKASSAR (Broken Plural) par mushtamil hai?",
        options: [
          'مُسْلِمُونَ · صَالِحَاتٌ',
          'قُلُوب · مَسَاجِد · أَنْبِيَاء',
          'بِنْتَانِ · وَلَدَانِ',
          'مُؤْمِنِينَ · كَافِرِينَ'
        ],
        answer: 1,
        explanation: 'قُلُوب (قَلْب), مَسَاجِد (مَسْجِد) aur أَنْبِيَاء (نَبِيّ) teeno mein Wahid lafz toot kar Jama Mukassar bana hai.'
      },
      {
        id: 'm2_c8',
        tag: 'Lesson 8 · Sound Plural Constraints',
        prompt: "'قَلَم' (pen) ki Jama 'قَلَمُونَ' banana kyun ghalat hai?",
        options: [
          'Kyunki قَلَم Mo\'nas hai',
          'Kyunki Jama Salim Muzakkar (ـُونَ / ـِينَ) aam taur par sirf Sifat/Adjectives ki banti hai, Noun ki nahi',
          'Kyunki قَلَم par ال nahi hai',
          'Kyunki ق Harf-e-Qamari hai'
        ],
        answer: 1,
        explanation: 'ـُونَ / ـِينَ formula Adjectives (jaise صَالِح، مُسْلِم) par lagta hai; قَلَم jaise Noun ki Jama Mukassar (أَقْلَام) hoti hai.'
      },
      {
        id: 'm2_c9',
        tag: 'Lesson 8 · Sound Endings',
        prompt: "Lafz 'مُسْلِمَاتٍ' ka Adad, Jins aur I'raab kya hai?",
        arabic: 'مُسْلِمَاتٍ',
        options: [
          'Wahid Mo\'nas Marfoo\'',
          'Jama Salim Mo\'nas — Mansoob ya Majroor',
          'Musanna Mo\'nas — Marfoo\'',
          'Jama Salim Muzakkar — Majroor'
        ],
        answer: 1,
        explanation: 'ـَاتٍ Jama Salim Mo\'nas ki doosri aawaz hai jo Mansoob aur Majroor dono halaton ke liye aati hai.'
      },
      {
        id: 'm2_c10',
        tag: 'Lesson 9 · Wus\'at Analysis',
        prompt: "In charon alfaz mein se kaun sa lafz NAKIRA hai?",
        options: ['ذٰلِكَ (woh — ishara)', 'الَّذِي (jo)', 'جَنَّة (baagh)', 'هُوَ (woh — zameer)'],
        answer: 2,
        explanation: 'ذٰلِكَ (Ishaara), الَّذِي (Mausool) aur هُوَ (Zameer) sab Ma\'rifa hain; jabke baghair ال ke جَنَّة (koi baagh) Nakira hai.'
      },
      {
        id: 'm2_c11',
        tag: 'Lesson 9 · Jahannam vs Madinah',
        prompt: "'جَهَنَّم' aur 'مَدِينَة' (baghair ال) ke Wus'at mein kya farq hai?",
        arabic: 'جَهَنَّم   مَدِينَة',
        options: [
          'Dono Nakira hain',
          'جَهَنَّم Ma\'rifa (Ism \'Alam) hai jabke مَدِينَة (koi bhi shehar) Nakira hai',
          'مَدِينَة Ma\'rifa hai aur جَهَنَّم Nakira',
          'Dono Ism Ishaara hain'
        ],
        answer: 1,
        explanation: 'جَهَنَّم ek khaas naam hone se Ma\'rifa hai, jabke مَدِينَة ke Arabi ma\'ani "any city" hain lehaza woh Nakira hai.'
      },
      {
        id: 'm2_c12',
        tag: 'Lesson 10 · Qamari & Shamsi',
        prompt: "Kis jore ke DONO alfaz Huroof-e-Qamari (لْ parhe jane wale) se shuru hote hain?",
        options: [
          'اَلْقَمَر aur اَلشَّمْس',
          'اَلْكِتَاب aur اَلْغَاشِيَة',
          'اَلرَّجُل aur اَلْمَسْجِد',
          'اَلدَّار aur اَلنَّار'
        ],
        answer: 1,
        explanation: 'ك aur غ dono "حَق کا خَوْف عَجَب غَم ہے" (Huroof-e-Qamari) mein shamil hain, lehaza dono mein لْ saaf parha jata hai.'
      },
      {
        id: 'm2_c13',
        tag: 'Lesson 11 · Arabic vs Urdu I\'raab',
        prompt: "Lafz 'كِتَابًا' mein kis harf ki alaamat Arabi I'raab kehlati hai?",
        arabic: 'كِتَابًا',
        options: [
          'ك ke neeche wali zer',
          'ت ke upar wali zabar',
          'Aakhiri harf ب par aane wali do zabar (finishing)',
          'Khaali ا'
        ],
        answer: 2,
        explanation: 'Arabi mein shuru aur beech ki harakaat ko Harakaat kehte hain; اِعْرَاب sirf aakhiri harf ki finishing hai.'
      },
      {
        id: 'm2_c14',
        tag: 'Lesson 12 · Visible Signs of Ism',
        prompt: "Agar aap Quran mein 'نَارًا حَامِيَةً' dekhein, to ma'ani jaane baghair Ism hone ki kaun si alamaat nazar aati hain?",
        arabic: 'نَارًا حَامِيَةً',
        options: [
          'Shuru mein ال',
          'Aakhir mein Tanween (dono mein) aur Gol ة (حَامِيَةً mein)',
          'Sirf Shadd',
          'Koi alaamat nahi'
        ],
        answer: 1,
        explanation: 'Ism ki 3 zaahiri alamaat hain: ال, Tanween aur گول ة — yahan Tanween aur گول ة waazeh hain.'
      },
      {
        id: 'm2_c15',
        tag: 'Lesson 13 · Mansoob Alif Rule',
        prompt: "In mein se kis Mansoob lafz ke aakhir mein Alif (ا) lagana SAHI hai?",
        options: ['سَمَاءًا', 'جَارِيَةًا', 'جُزْءًا', 'أَجْزَاءًا'],
        answer: 2,
        explanation: 'جَارِيَةً (Gol ة) aur سَمَاءً / أَجْزَاءً (ا + ء) mein Alif nahi lagta; jabke جُزْءًا mein ء se pehle Alif na hone se ا likhna wajib hai.'
      },
      {
        id: 'm2_c16',
        tag: 'Lesson 13 · Mixed I\'raab',
        prompt: "Har qism ki MARFOO' (Raf') shakl wala sahi group chunein:",
        options: [
          'مُسْلِمًا · مُسْلِمَيْنِ · مُسْلِمِينَ',
          'مُسْلِمٌ · مُسْلِمَانِ · مُسْلِمُونَ · مُسْلِمَاتٌ',
          'مُسْلِمٍ · مُسْلِمِينَ · مُسْلِمَاتٍ',
          'مُسْلِمٌ · مُسْلِمَيْنِ · مُسْلِمَاتٌ'
        ],
        answer: 1,
        explanation: 'Marfoo\' shaklein: Wahid (ـٌ), Musanna (ـَانِ), Jama Muzakkar (ـُونَ), aur Jama Mo\'nas (ـَاتٌ).'
      },
      {
        id: 'm2_c17',
        tag: 'Lesson 12 & 13 · Quranic Verse Analysis',
        prompt: "Surah Al-Ghashiyah ke alfaz 'فِي جَنَّةٍ عَالِيَةٍ' mein dono alfaz ka CNGS status kya hai?",
        arabic: 'جَنَّةٍ عَالِيَةٍ',
        options: [
          'Ma\'rifa · Wahid · Mo\'nas · Majroor',
          'Nakira · Wahid · Mo\'nas · Majroor',
          'Nakira · Jama · Mo\'nas · Marfoo\'',
          'Nakira · Wahid · Muzakkar · Mansoob'
        ],
        answer: 1,
        explanation: 'Alif-Laam nahi (Nakira), Gol ة (Wahid Mo\'nas), aur do zer ـٍ (Majroor).'
      },
      {
        id: 'm2_c18',
        tag: 'Lesson 10 & 13 · Full CNGS Synthesis',
        prompt: "Lafz 'اَلْمُؤْمِنِينَ' (shuru mein ال aur aakhir mein ـِينَ) ka mukammal CNGS tajziya kya hai?",
        arabic: 'اَلْمُؤْمِنِينَ',
        options: [
          'Nakira · Musanna · Muzakkar · Marfoo\'',
          'Ma\'rifa (ال) · Jama Salim · Muzakkar · Mansoob ya Majroor',
          'Ma\'rifa · Jama Mukassar · Mo\'nas · Majroor',
          'Nakira · Jama Salim · Muzakkar · Mansoob'
        ],
        answer: 1,
        explanation: 'ال ki wajah se Ma\'rifa (Mu\'arraf bil-Laam), ـِينَ ki wajah se Jama Salim Muzakkar aur halat-e-Nasb ya Jarr.'
      }
    ]
  }
};
