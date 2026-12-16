window.MODULE_CONTENT = window.MODULE_CONTENT || {};

window.MODULE_CONTENT[1] = {
  lessons: {
    1: {
      interactiveType: 'alphabet',
      notes: {
        summary: "Arabi huroof-ul-hija (kul 28 huroof) ki 4x7 tarteeb, Ustad ka 'Ay -> Aa' pronunciation rule, aur lughat (dictionary) ki tarteeb.",
        sections: [
          {
            title: '1. Course ka Naam aur Rozana ki Dua',
            points: [
              "Lisan-ul-Quran (لِسَانُ الْقُرْآنِ): 'Lisan' se murad zaban (language) hai — yani Quran ki Zaban.",
              "Lafz 'عَرَبِيّ' ('Arabī) mein Ra par zabar hai ('Arbī ghalat hai).",
              'Rozana ki Dua: رَبِّ يَسِّرْ وَلَا تُعَسِّرْ وَتَمِّمْ بِالْخَيْرِ — Aye mere Rabb, aasaan kar de, mushkil na kar, aur khair ke saath mukammal farma.'
            ]
          },
          {
            title: '2. Huroof-ul-Hija (4x7 = 28 Huroof) aur "Ay -> Aa" Rule',
            points: [
              "Ustad ka asaan rule: Urdu mein jis harf ke aakhir mein 'ay' (اے) ki aawaz aaye, Arabi mein usay 'aa' (آ) ke saath parhein (maslan بے se بَا, تے se تَا, حے se حَا, خے se خَا, رے se رَا, فے se فَا, یے se یَا).",
              'Jahan "ay" nahi aati woh apni asal aawaz par rehte hain: Alif, Jīm, Dāl, Dhāl, Sīn, Shīn, Ṣād, Ḍād, \'Ayn, Ghayn, Qāf, Kāf, Lām, Mīm, Nūn, Wāw.',
              "Lughat (Dictionary) tarteeb: Line 4 mein ه (Hā) ko و (Wāw) aur ي (Yā) se pehle rakha jata hai kyunki و aur ي Arabi alfaz mein aapas mein tabdeel hote rehte hain.",
              "Harf ض (Ḍād): Zuban ka kinara upar ki daadhon (molars) se lagta hai; ق (Qāf) halq ke qareeb se bhaari aur ك (Kāf) aage se halka parha jata hai."
            ],
            table: {
              headers: ['Line', 'Huroof (Right-to-Left)', 'Kul'],
              arabicCols: [1],
              rows: [
                ['Line 1', 'ا ب ت ث ج ح خ', '7'],
                ['Line 2', 'د ذ ر ز س ش ص', '7'],
                ['Line 3', 'ض ط ظ ع غ ف ق', '7'],
                ['Line 4', 'ك ل م ن ه و ي', '7']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l1_q1',
          tag: 'Lesson 1 · Alphabets Count',
          prompt: "Ustad Amir Sohail ke mutabiq Arabi huroof-ul-hija ki kul tadad kitni hai?",
          options: ['26 huroof', '28 huroof (4 lines × 7)', '30 huroof', '37 huroof'],
          answer: 1,
          explanation: 'Arabi mein kul 28 huroof-ul-hija hain jinhein 7-7 ki 4 lines mein likha jata hai.'
        },
        {
          id: 'l1_q2',
          tag: 'Lesson 1 · Ay to Aa Rule',
          prompt: "Ustad ke 'Ay → Aa' rule ke mutabiq Urdu ke 'حے / خے' ko Arabi mein kaise parhte hain?",
          arabic: 'ح   خ',
          options: ['Ḥe aur Khe', 'Ḥā aur Khā', 'Ḥī aur Khī', 'Ḥū aur Khū'],
          answer: 1,
          explanation: "Jis harf ke aakhir mein Urdu mein 'ay' aaye, Arabi mein 'aa' lagate hain: Ḥā (ح) aur Khā (خ)."
        },
        {
          id: 'l1_q3',
          tag: 'Lesson 1 · Ay to Aa Rule',
          prompt: 'In mein se kis harf par "Ay → Aa" rule laagu NAHI hota?',
          options: ['ب (Bā)', 'ف (Fā)', 'م (Mīm)', 'ر (Rā)'],
          answer: 2,
          explanation: "Mīm ke aakhir mein 'ay' ki aawaz nahi aati, jabke Be, Fe aur Re mein aati hai."
        },
        {
          id: 'l1_q4',
          tag: 'Lesson 1 · Pronunciation',
          prompt: "Lafz 'عَرَبِيّ' ki sahi adaigi kya hai?",
          arabic: 'عَرَبِيّ',
          options: ["'Arbī (Ra sakin)", "'Arabī (Ra par zabar)", "'Irbī (Ain par zer)", "'Urbī (Ain par pesh)"],
          answer: 1,
          explanation: "Ra par zabar hai ('Arabī), Ra ko sakin karke 'Arbī bolna ghalat hai."
        },
        {
          id: 'l1_q5',
          tag: 'Lesson 1 · Dictionary Order',
          prompt: "Arabi lughat (dictionary) mein آخری 3 huroof ki sahi tarteeb kya hai?",
          options: ['و  ه  ي', 'ه  و  ي', 'ي  و  ه', 'ه  ي  و'],
          answer: 1,
          explanation: 'Lughat mein ه (Hā) ko و aur ي se pehle rakha jata hai kyunki و aur ي ek doosre mein badalte rehte hain.'
        },
        {
          id: 'l1_q6',
          tag: 'Lesson 1 · Makharij',
          prompt: 'Arabi ka sab se munfarid harf jismein zuban ka kinara upar ki daadhon (molars) se lagta hai?',
          arabic: 'ض',
          options: ['ظ (Ẓā)', 'ض (Ḍād)', 'د (Dāl)', 'ص (Ṣād)'],
          answer: 1,
          explanation: 'ض (Ḍād) na pure Dāl hai na Ẓā; yeh zuban ke kinare aur upar ki daadhon se ada hota hai.'
        },
        {
          id: 'l1_q7',
          tag: 'Lesson 1 · Course Meaning',
          prompt: "Course ke naam 'لِسَانُ الْقُرْآنِ' mein 'لِسَان' ka kya matlab hai?",
          arabic: 'لِسَانُ الْقُرْآنِ',
          options: ['Sirf zuban ka hissa (tongue)', 'Zaban (Language)', 'Kitaab (Book)', 'Qawaid (Grammar)'],
          answer: 1,
          explanation: "Yahan Lisan se murad 'Language' (zaban) hai — yani Quran ki Zaban."
        },
        {
          id: 'l1_q8',
          tag: 'Lesson 1 · Daily Dua',
          prompt: "Rozana ki dua 'رَبِّ يَسِّرْ وَلَا تُعَسِّرْ' mein 'تُعَسِّرْ' ka matlab kya hai?",
          arabic: 'وَلَا تُعَسِّرْ',
          options: ['Aasaan kar de', 'Mushkil na kar', 'Khair se khatam kar', 'Ilm badha de'],
          answer: 1,
          explanation: 'Yassir = aasaan kar de; Wa lā tu\'assir = aur mushkil na farma.'
        }
      ]
    },
    2: {
      notes: {
        summary: "4 buniyadi alamaat (Zabar, Zer, Pesh, Sukoon), Alif vs. Hamza ka farq, Khadi harakaat, Shadd/Tanween, Lambi vs. Gol Taa aur Kalima ki 3 aqsam.",
        sections: [
          {
            title: '1. Buniyadi 4 Alamaat aur Alif vs. Hamza',
            points: [
              '3 Harakaat hain: Zabar (ऊपर), Zer (नीचे), Pesh (ऊपर). Inka ulat Sukoon / Jazm (سُكُون) hai.',
              'Alif (ا) woh hai jo bilkul khaali ho (koi harakat ya sukoon na ho).',
              'Jab Alif par zabar, zer, pesh ya sukoon aa jaye to woh Hamza (ء) ban jata hai — is liye 28 huroof mein Hamza alag nahi gina gaya.',
              "Misalein: 'اِقْرَأْ' (Iqra') mein dono Hamza hain (0 Alif); 'اِنْسَان' (Insaan) mein pehla Hamza hai aur beech wala khaali Alif."
            ],
            table: {
              headers: ['Alaamat', 'Formula / Matlab', 'Misal'],
              arabicCols: [2],
              rows: [
                ['Khadi Zabar', 'Zabar + Alif (lambaa a)', 'إِبْرٰهِيم'],
                ['Khadi Zer', 'Zer + Yā (lambaa i)', 'بِهٖ'],
                ['Ulti Pesh', 'Pesh + Wāw (lambaa u)', 'دَاوٗد']
              ]
            }
          },
          {
            title: '2. Shadd (تَشْدِيد) aur Tanween (تَنْوِين)',
            points: [
              'Shadd (ّ): Jis harf par shadd ho woh 2 martaba hai — pehli baar Sakin aur doosri baar apni harakat ke saath (maslan رَبِّ = رَبْ + بِ).',
              'Tanween: Double harakat (do zabar, do zer, do pesh) — jinhein fathatain, kasratain aur dammatain kehte hain.'
            ]
          },
          {
            title: '3. Lafz, Kalima aur Lambi Taa (ت) vs. Gol Taa (ة)',
            points: [
              'Formula: Huroof + Alamaat = Lafz (لَفْظ — Laam par zabar, Fā sakin).',
              'Lafz 2 qism ka hota hai: Ba-ma\'ani (meaningful, jaise Chai) aur Be-ma\'ani (meaningless, jaise Shai).',
              'Ba-ma\'ani lafz ko Kalima (كَلِمَة — Laam ke neeche zer) kehte hain. Quran mein sirf Kalimaat hain, aur Kalima ki 3 aqsam hain: Ism, Feil, Harf.',
              "Lambi ت vs. Gol ة: Gol ة sirf lafz ke aakhir mein aati hai aur waqf (rukne) par 'h' ki aawaz deti hai (جَنَّة، صَلَاة), jabke lambi ت kahin bhi aa sakti hai aur rukne par 't' bolti hai (تَابُوت)."
            ],
            table: {
              headers: ['Farq', 'Lambi Taa', 'Gol Taa'],
              arabicCols: [1, 2],
              rows: [
                ['Jagah (Position)', 'Shuru, darmiyan, aakhir (ت)', 'Sirf aakhir mein (ة)'],
                ['Rukne (Waqf) par aawaz', '"t" ki aawaz (تَابُوت)', '"h" ki aawaz (كَلِمَة / جَنَّة)'],
                ['Mila kar / Tanween par', '"t" ki aawaz', '"t" ki aawaz (جَنَّةٌ)']
              ]
            }
          }
        ]
      },
      quiz: [
        {
          id: 'l2_q1',
          tag: 'Lesson 2 · Alif vs Hamza',
          prompt: "Lafz 'اِقْرَأْ' mein kitne Hamza aur kitne Alif hain?",
          arabic: 'اِقْرَأْ',
          options: ['1 Alif aur 1 Hamza', '2 Hamza aur 0 Alif', '2 Alif aur 0 Hamza', '1 Alif aur 2 Hamza'],
          answer: 1,
          explanation: "Jis Alif par harakat (zer/zabar/pesh) ya sukoon ho woh Hamza hota hai. 'اِقْرَأْ' mein shuru (zer) aur aakhir (sukoon) dono Hamza hain."
        },
        {
          id: 'l2_q2',
          tag: 'Lesson 2 · Alif vs Hamza',
          prompt: "Lafz 'اِنْسَان' mein Alif aur Hamza kahan hain?",
          arabic: 'اِنْسَان',
          options: [
            'Dono Alif hain',
            'Pehla Hamza hai, beech wala khaali Alif hai',
            'Pehla Alif hai, beech wala Hamza hai',
            'Dono Hamza hain'
          ],
          answer: 1,
          explanation: "Shuru ke اِ par zer hai is liye woh Hamza hai; س ke baad wala ا bilkul khaali hai is liye woh Alif hai."
        },
        {
          id: 'l2_q3',
          tag: 'Lesson 2 · Khadi Harakaat',
          prompt: "Khadi Zer (Standing Kasrah) kin do cheezon ka majmua hoti hai?",
          options: ['Zabar + Alif', 'Zer + Yā', 'Pesh + Wāw', 'Zer + Alif'],
          answer: 1,
          explanation: 'Khadi Zabar = Zabar + Alif, Khadi Zer = Zer + Yā, aur Ulti Pesh = Pesh + Wāw.'
        },
        {
          id: 'l2_q4',
          tag: 'Lesson 2 · Shadd',
          prompt: "Kisi harf par Shadd (ّ) hone ka kya matlab hai (maslan رَبِّ)?",
          arabic: 'رَبِّ',
          options: [
            'Harf ko lambaa karke parhein',
            'Harf 2 baar hai: pehla sakin, doosra apni harakat ke saath',
            'Harf ko parha hi nahi jata',
            'Sirf tanween lagti hai'
          ],
          answer: 1,
          explanation: 'Shadd wala harf do baar hota hai: pehle sukoon ke saath (رَبْ) aur phir us par lagi harakat ke saath (بِ).'
        },
        {
          id: 'l2_q5',
          tag: 'Lesson 2 · Tanween',
          prompt: 'Do zabar, do zer, aur do pesh ko Arabi qawaid mein kya kehte hain?',
          options: ['Jazm', 'Tashdeed', 'Tanween', 'Madd'],
          answer: 2,
          explanation: 'Double harakaat (ً ٍ ٌ) ko Tanween kehte hain.'
        },
        {
          id: 'l2_q6',
          tag: 'Lesson 2 · Lambi vs Gol Taa',
          prompt: "Gol Taa (ة) par rukne (waqf) ki surat mein kaunsi aawaz aati hai?",
          arabic: 'جَنَّة',
          options: ["'t' ki aawaz", "'h' ki aawaz", "'y' ki aawaz", 'Koi aawaz nahi'],
          answer: 1,
          explanation: "Gol ة par rukne par 'h' ki aawaz aati hai (Jannah, Salah), lekin tanween ya milane par 't' parhi jati hai."
        },
        {
          id: 'l2_q7',
          tag: 'Lesson 2 · Lambi vs Gol Taa',
          prompt: 'Gol Taa (ة) kisi Arabi lafz mein kahan aa sakti hai?',
          options: [
            'Shuru, darmiyan aur aakhir kahin bhi',
            'Sirf shuru mein',
            'Sirf lafz ke aakhir mein',
            'Sirf darmiyan mein'
          ],
          answer: 2,
          explanation: 'Lambi ت kahin bhi aa sakti hai, lekin Gol ة sirf aur sirf lafz ke aakhir mein aati hai.'
        },
        {
          id: 'l2_q8',
          tag: 'Lesson 2 · Kalima',
          prompt: "Ba-ma'ani lafz ko 'Kalima' kehte hain. Kalima ki kul kitni aqsam hain?",
          options: ['2 (Ism, Feil)', '3 (Ism, Feil, Harf)', '4 (Ism, Feil, Harf, Zarf)', '5'],
          answer: 1,
          explanation: 'Kalima ki teen buniyadi qismein hain: Ism (noun/adj), Feil (verb), aur Harf (particle).'
        }
      ]
    }
  },
  capstone: {
    title: 'Module 1 Capstone Exam',
    descriptionRomanUrdu: 'Sabaq 1 aur 2 ka mukammal imtihan: Huroof-ul-hija, Makharij, Harakaat, Alif/Hamza, Shadd, Tanween, Gol Taa aur Kalima.',
    passPercent: 70,
    questions: [
      {
        id: 'm1_c1',
        tag: 'Lesson 1 · Huroof',
        prompt: 'Arabi huroof-ul-hija ko Ustad Amir Sohail ne kis grid tarteeb mein sikhaya?',
        options: ['3 lines × 10', '4 lines × 7 = 28 huroof', '5 lines × 6 = 30 huroof', '2 lines × 14'],
        answer: 1,
        explanation: '7-7 huroof ki 4 lines (4×7 = 28) mein poore huroof-ul-hija aate hain.'
      },
      {
        id: 'm1_c2',
        tag: 'Lesson 1 · Ay to Aa',
        prompt: "Kis harf ko Arabi mein 'Ā' parhne ke bajaye apni asal aawaz 'Jīm' parha jata hai?",
        arabic: 'ج',
        options: ['ب', 'ت', 'ج', 'ط'],
        answer: 2,
        explanation: "ب (Be→Bā), ت (Te→Tā) aur ط (Toy→Ṭā) par 'ay→aa' lagta hai, jabke ج (Jīm) par nahi."
      },
      {
        id: 'm1_c3',
        tag: 'Lesson 1 · Lughat Order',
        prompt: 'Arabi dictionary mein آخری 3 huroof ه و ي kyun ek saath aakhir mein rakhe gaye?',
        options: [
          'Kyunki و aur ي aapas mein tabdeel hote rehte hain',
          'Kyunki yeh sab se kam istemal hote hain',
          'Kyunki teeno halq se nikalte hain',
          'Yeh sirf Urdu ki tarteeb hai'
        ],
        answer: 0,
        explanation: 'Arabi mein و aur ي ek doosre mein badalte rehte hain, is liye lughat mein ه ke baad و aur ي ikhatte aakhir mein aate hain.'
      },
      {
        id: 'm1_c4',
        tag: 'Lesson 2 · Quran Ayah',
        prompt: "Surah Al-Qamar mein 4 baar aane wali aayat 'وَلَقَدْ يَسَّرْنَا الْقُرْآنَ لِلذِّكْرِ' mein 'الذِّكْر' ke do ma'ani kya hain?",
        options: ['Parhna aur Likhna', 'Yaad karna aur Nasihat hasil karna', 'Samajhna aur Bolna', 'Tilawat aur Tajweed'],
        answer: 1,
        explanation: "Dhikr ke do ma'ani hain: (1) yaad karna (hifz ke liye aasaan) aur (2) nasihat hasil karna."
      },
      {
        id: 'm1_c5',
        tag: 'Lesson 2 · Alif vs Hamza',
        prompt: "In mein se kis lafz mein KHAALI Alif maujood hai?",
        options: ['اِقْرَأْ', 'أَنَا (pehle harf ko dekhein)', 'كِتَاب', 'أُمَّة'],
        answer: 2,
        explanation: "كِتَاب mein ت ke baad wala ا bilkul khaali hai (koi harakat/sukoon nahi), jabke baaki teenon shuru ke ا par harakat hone se Hamza hain."
      },
      {
        id: 'm1_c6',
        tag: 'Lesson 2 · Khadi Harakaat',
        prompt: "Saudi Mushaf mein 'دَاوٗد' par Wāw ke upar Ulti Pesh kis cheez ko zahir karti hai?",
        arabic: 'دَاوٗد',
        options: ['Zabar + Alif', 'Zer + Yā', 'Pesh + Wāw', 'Sirf Sukoon'],
        answer: 2,
        explanation: 'Ulti Pesh = Pesh + Wāw (is liye sahi talaffuz Dāwūd hai, Dāūd nahi).'
      },
      {
        id: 'm1_c7',
        tag: 'Lesson 2 · Shadd & Formula',
        prompt: "Arabi grammar ka pehla formula kya hai?",
        options: [
          'Ism + Feil = Harf',
          'Huroof + Alamaat = Lafz',
          'Tanween + Sukoon = Kalima',
          'Hamza + Alif = Shadd'
        ],
        answer: 1,
        explanation: '28 huroof aur buniyadi alamaat ke milne se Lafz banta hai.'
      },
      {
        id: 'm1_c8',
        tag: 'Lesson 2 · Shadd',
        prompt: "Lafz 'عَرَبِيٌّ' ke aakhir mein ي par Shadd + do Pesh hain. Yā kitni baar parhi ja rahi hai?",
        arabic: 'عَرَبِيٌّ',
        options: ['1 baar', '2 baar (pehli sakin, doosri tanween ke saath)', '3 baar', '4 baar'],
        answer: 1,
        explanation: 'Shadd hamesha 2 baar hota hai: pehle sakin aur phir upar wali alaamat (tanween) ke saath.'
      },
      {
        id: 'm1_c9',
        tag: 'Lesson 2 · Lambi vs Gol Taa',
        prompt: "Lafz 'تَابُوت' ke aakhir mein lambi ت par rukne se kya aawaz niklegi?",
        arabic: 'تَابُوت',
        options: ["'h' ki aawaz", "'t' ki aawaz", 'Khamoosh rahegi', "'s' ki aawaz"],
        answer: 1,
        explanation: "Lambi ت par rukne par 't' ki aawaz aati hai; sirf Gol ة par rukne par 'h' ki aawaz aati hai."
      },
      {
        id: 'm1_c10',
        tag: 'Lesson 2 · Kalima',
        prompt: 'Quran Majeed mein istemal hone wale tamam alfaaz kis category mein aate hain?',
        options: ['Be-ma\'ani (Muhmal)', 'Ba-ma\'ani yani Kalima', 'Sirf Asma-e-Ishara', 'Sirf Huroof'],
        answer: 1,
        explanation: 'Quran mein koi be-ma\'ani lafz nahi; har lafz ba-ma\'ani yani Kalima hai (Ism, Feil ya Harf).'
      }
    ]
  }
};
