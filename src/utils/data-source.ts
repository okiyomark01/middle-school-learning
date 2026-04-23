export type RawQuestion = {
  text: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
};

export type RawSubTopic = {
  id: string;
  title: string;
  text: string;
};

export type RawTopic = {
  grade: number;
  title: string;
  desc: string;
  text: string;
  subTopics?: RawSubTopic[];
  qs: RawQuestion[];
};

export type RawSubject = {
  id: string;
  title: string;
  iconName: string;
  color: string;
  topics: RawTopic[];
};

export const rawData: RawSubject[] = [
  {
    id: "math",
    title: "Mathematics",
    iconName: "Calculator",
    color: "bg-blue-500",
    topics: [
      {
        grade: 4,
        title: "Fractions",
        desc: "Parts of a whole.",
        text: "A fraction represents a part of a whole or a collection. A fraction has two main parts: the Numerator (top) and the Denominator (bottom). For example, 1/4 of a pizza.",
        qs: [
          {
            text: "Top number?",
            options: ["Numerator","Denominator","Base","Root"],
            correctAnswerIndex: 0,
            explanation: "Numerator is top."
          },
          {
            text: "Bottom number?",
            options: ["Numerator","Denominator","Base","Root"],
            correctAnswerIndex: 1,
            explanation: "Denominator is bottom."
          },
          {
            text: "1/2 + 1/2 = ?",
            options: ["1","2","1/4","0"],
            correctAnswerIndex: 0,
            explanation: "Two halves make a whole."
          }
        ]
      },
      {
        grade: 5,
        title: "Decimals",
        desc: "Numbers with decimal points.",
        text: "Decimals are another way to write fractions using a decimal point. It separates whole numbers from parts. For example, 0.5 is equal to 1/2.",
        qs: [
          {
            text: "What separates whole numbers from parts?",
            options: ["Comma","Decimal point","Space","Slash"],
            correctAnswerIndex: 1,
            explanation: "The decimal point."
          },
          {
            text: "0.5 is equal to?",
            options: ["1/2","1/4","1/3","1"],
            correctAnswerIndex: 0,
            explanation: "0.5 is one half."
          },
          {
            text: "1.5 + 0.5 = ?",
            options: ["1.0","2.0","1.10","2.5"],
            correctAnswerIndex: 1,
            explanation: "1.5 + 0.5 is 2.0."
          }
        ]
      },
      {
        grade: 6,
        title: "Percentages",
        desc: "Parts per hundred.",
        text: "The word percent means out of 100. We use % symbol. 50% means 50 out of 100, which is equal to 1/2.",
        qs: [
          {
            text: "What does percent mean?",
            options: ["Out of 10","Out of 100","Out of 1000","Out of 1"],
            correctAnswerIndex: 1,
            explanation: "Percent means per hundred."
          },
          {
            text: "50% as a fraction?",
            options: ["1/2","1/4","3/4","1/100"],
            correctAnswerIndex: 0,
            explanation: "50/100 simplifies to 1/2."
          },
          {
            text: "100% of 50 is?",
            options: ["100","50","0","25"],
            correctAnswerIndex: 1,
            explanation: "100% is the whole amount."
          }
        ]
      },
      {
        grade: 7,
        title: "Integers",
        desc: "Positive and negative whole numbers.",
        text: "Integers are all whole numbers and their opposites. This includes negative, positive, and zero. Zero is neutral.",
        qs: [
          {
            text: "Which is a negative integer?",
            options: ["0","1","-5","2.5"],
            correctAnswerIndex: 2,
            explanation: "-5 is less than zero."
          },
          {
            text: "-3 + 5 = ?",
            options: ["-8","2","8","-2"],
            correctAnswerIndex: 1,
            explanation: "Moving 5 right from -3 gives 2."
          },
          {
            text: "0 is?",
            options: ["Positive","Negative","Neither","Both"],
            correctAnswerIndex: 2,
            explanation: "Zero is neutral."
          }
        ]
      },
      {
        grade: 8,
        title: "Linear Equations",
        desc: "Solving for unknowns.",
        text: "An equation shows two things are equal. Letters like x represent unknowns. If x + 2 = 5, x is 3.",
        qs: [
          {
            text: "Solve: x + 2 = 5",
            options: ["2","3","7","5"],
            correctAnswerIndex: 1,
            explanation: "3 + 2 = 5."
          },
          {
            text: "Solve: 2x = 10",
            options: ["5","8","12","20"],
            correctAnswerIndex: 0,
            explanation: "2 * 5 = 10."
          },
          {
            text: "What is x in x - 4 = 0?",
            options: ["0","-4","4","1"],
            correctAnswerIndex: 2,
            explanation: "4 - 4 = 0."
          }
        ]
      },
      {
        grade: 9,
        title: "Quadratic Equations",
        desc: "Equations with x squared.",
        text: "A quadratic equation has x squared as the highest power. The graph is a parabola.",
        qs: [
          {
            text: "Highest power of x in a quadratic?",
            options: ["1","2","3","4"],
            correctAnswerIndex: 1,
            explanation: "Quadratic means power of 2."
          },
          {
            text: "Solve x^2 = 9",
            options: ["3","-3","3 or -3","9"],
            correctAnswerIndex: 2,
            explanation: "Both 3^2 and (-3)^2 are 9."
          },
          {
            text: "What is the shape of a quadratic graph?",
            options: ["Line","Circle","Parabola","Square"],
            correctAnswerIndex: 2,
            explanation: "It forms a parabola."
          }
        ]
      }
    ]
  },
  {
    id: "english",
    title: "English",
    iconName: "BookOpen",
    color: "bg-red-500",
    topics: [
      {
        grade: 4,
        title: "Nouns",
        desc: "Naming words.",
        text: "Nouns are naming words for people, places, animals, or things. Example: dog, school, box.",
        qs: [
          {
            text: "Which is a noun?",
            options: ["Run","Quickly","Dog","Blue"],
            correctAnswerIndex: 2,
            explanation: "Dog is a thing."
          },
          {
            text: "Identify the noun: The cat slept.",
            options: ["The","cat","slept","None"],
            correctAnswerIndex: 1,
            explanation: "Cat is an animal."
          },
          {
            text: "Plural of box?",
            options: ["Boxs","Boxes","Boxen","Box"],
            correctAnswerIndex: 1,
            explanation: "Add -es to box."
          }
        ]
      },
      {
        grade: 5,
        title: "Adjectives",
        desc: "Describing words.",
        text: "Adjectives describe nouns. They tell us color, size, or feelings. Example: 'a red car', where 'red' is the adjective.",
        qs: [
          {
            text: "Which is an adjective?",
            options: ["Jump","Happy","Table","Slowly"],
            correctAnswerIndex: 1,
            explanation: "Happy describes a feeling."
          },
          {
            text: "Identify the adjective: The tall tree.",
            options: ["The","tall","tree","None"],
            correctAnswerIndex: 1,
            explanation: "Tall describes the tree."
          },
          {
            text: "Opposite of hot?",
            options: ["Warm","Cold","Boiling","Sun"],
            correctAnswerIndex: 1,
            explanation: "Cold is the opposite."
          }
        ]
      },
      {
        grade: 6,
        title: "Verbs",
        desc: "Action words.",
        text: "Verbs are action words or doing words. Every sentence must have a verb. Example: jump, eat, sing.",
        qs: [
          {
            text: "Which is a verb?",
            options: ["Apple","Sing","Beautiful","Very"],
            correctAnswerIndex: 1,
            explanation: "Sing is an action."
          },
          {
            text: "Past tense of go?",
            options: ["Goes","Going","Went","Gone"],
            correctAnswerIndex: 2,
            explanation: "Went is the past tense."
          },
          {
            text: "Identify the verb: She runs fast.",
            options: ["She","runs","fast","None"],
            correctAnswerIndex: 1,
            explanation: "Runs is the action."
          }
        ]
      },
      {
        grade: 7,
        title: "Sentence Structure",
        desc: "Subject, Verb, Object.",
        text: "A basic sentence follows Subject, Verb, Object (SVO). Subject does the action, verb is the action, object receives it.",
        qs: [
          {
            text: "What is the subject in: The dog barks?",
            options: ["The","dog","barks","None"],
            correctAnswerIndex: 1,
            explanation: "The dog is doing the action."
          },
          {
            text: "What is the object in: I eat apples?",
            options: ["I","eat","apples","None"],
            correctAnswerIndex: 2,
            explanation: "Apples receive the action."
          },
          {
            text: "SVO stands for?",
            options: ["Subject Verb Object","Some Very Old","Subject Value Object","None"],
            correctAnswerIndex: 0,
            explanation: "Subject, Verb, Object."
          }
        ]
      },
      {
        grade: 8,
        title: "Essay Writing",
        desc: "Structuring an essay.",
        text: "An essay has an Introduction, Body, and Conclusion. The introduction grabs attention, body has main points, conclusion summarizes.",
        qs: [
          {
            text: "First paragraph of an essay?",
            options: ["Body","Conclusion","Introduction","Summary"],
            correctAnswerIndex: 2,
            explanation: "Introduction comes first."
          },
          {
            text: "Where are the main points discussed?",
            options: ["Title","Introduction","Body","Conclusion"],
            correctAnswerIndex: 2,
            explanation: "Body paragraphs contain main points."
          },
          {
            text: "Last paragraph is called?",
            options: ["Start","Body","Conclusion","End"],
            correctAnswerIndex: 2,
            explanation: "Conclusion wraps it up."
          }
        ]
      },
      {
        grade: 9,
        title: "Literature Analysis",
        desc: "Analyzing themes and characters.",
        text: "Literature analysis involves looking at Theme, Setting, and Characters. The main character is the protagonist.",
        qs: [
          {
            text: "What is a theme?",
            options: ["A character","The main idea or message","The setting","The author"],
            correctAnswerIndex: 1,
            explanation: "Theme is the central message."
          },
          {
            text: "What is the setting?",
            options: ["Time and place","Main character","The problem","The ending"],
            correctAnswerIndex: 0,
            explanation: "Setting is where and when."
          },
          {
            text: "A protagonist is?",
            options: ["The villain","The main character","The author","The setting"],
            correctAnswerIndex: 1,
            explanation: "Protagonist is the main character."
          }
        ]
      }
    ]
  },
  {
    id: "kiswahili",
    title: "Kiswahili",
    iconName: "Languages",
    color: "bg-green-500",
    topics: [
      {
        grade: 4,
        title: "Salamu",
        desc: "Maamkizi mbalimbali.",
        text: "Salamu ni muhimu sana. 'Hujambo?' hujibiwa 'Sijambo'. Kwa mkubwa, tunatumia 'Shikamoo', yeye hujibu 'Marahaba'.",
        qs: [
          {
            text: "Jibu la Hujambo ni?",
            options: ["Sijambo","Hatujambo","Nzuri","Salama"],
            correctAnswerIndex: 0,
            explanation: "Hujambo hujibiwa Sijambo."
          },
          {
            text: "Shikamoo hujibiwa?",
            options: ["Sijambo","Marahaba","Nzuri","Asante"],
            correctAnswerIndex: 1,
            explanation: "Marahaba ni jibu la Shikamoo."
          },
          {
            text: "Habari za asubuhi?",
            options: ["Nzuri","Sijambo","Marahaba","Ndiyo"],
            correctAnswerIndex: 0,
            explanation: "Habari hujibiwa Nzuri/Salama."
          }
        ]
      },
      {
        grade: 5,
        title: "Vitenzi",
        desc: "Maneno ya vitendo.",
        text: "Vitenzi huonyesha kitendo, k.m. 'soma', 'lala'. Wakati uliopita wa 'soma' ni 'nilisoma'.",
        qs: [
          {
            text: "Kipi ni kitenzi?",
            options: ["Kiti","Kimbia","Mrefu","Sana"],
            correctAnswerIndex: 1,
            explanation: "Kimbia ni kitendo."
          },
          {
            text: "Wakati uliopita wa soma?",
            options: ["Ninasoma","Nitasoma","Nilisoma","Nimesoma"],
            correctAnswerIndex: 2,
            explanation: "Nilisoma ni wakati uliopita."
          },
          {
            text: "Kinyume cha cheka?",
            options: ["Lia","Kimbia","Lala","Sema"],
            correctAnswerIndex: 0,
            explanation: "Kinyume cha cheka ni lia."
          }
        ]
      },
      {
        grade: 6,
        title: "Vivumishi",
        desc: "Maneno yanayoelezea nomino.",
        text: "Vivumishi hutoa taarifa zaidi za nomino k.m., 'kizuri'. Lazima vikubaliane na ngeli ya nomino.",
        qs: [
          {
            text: "Kipi ni kivumishi?",
            options: ["Soma","Kiti","Kizuri","Yeye"],
            correctAnswerIndex: 2,
            explanation: "Kizuri kinaelezea nomino."
          },
          {
            text: "Mtoto ___ analia.",
            options: ["mzuri","kizuri","vizuri","pazuri"],
            correctAnswerIndex: 0,
            explanation: "Mtoto mzuri (ngeli ya A-WA)."
          },
          {
            text: "Kiti ___ kimevunjika.",
            options: ["mzuri","kizuri","vizuri","yangu"],
            correctAnswerIndex: 1,
            explanation: "Kiti kizuri (ngeli ya KI-VI)."
          }
        ]
      },
      {
        grade: 7,
        title: "Ngeli za Nomino",
        desc: "Makundi ya nomino.",
        text: "Ngeli ni makundi maalum. Ngeli ya A-WA ni viumbe hai kama 'mtu'. Ngeli ya KI-VI ni kama 'kiti'.",
        qs: [
          {
            text: "Mtu yuko katika ngeli gani?",
            options: ["KI-VI","LI-YA","A-WA","U-I"],
            correctAnswerIndex: 2,
            explanation: "Mtu ni kiumbe hai."
          },
          {
            text: "Kiti yuko katika ngeli gani?",
            options: ["A-WA","KI-VI","LI-YA","U-I"],
            correctAnswerIndex: 1,
            explanation: "Kiti huanza na Ki."
          },
          {
            text: "Wingi wa jicho ni?",
            options: ["Macho","Vijicho","Majicho","Jicho"],
            correctAnswerIndex: 0,
            explanation: "Jicho (LI) -> Macho (YA)."
          }
        ]
      },
      {
        grade: 8,
        title: "Fasihi Simulizi",
        desc: "Fasihi ya mdomo.",
        text: "Hupitishwa kwa mdomo. Inajumuisha hadithi, methali, na vitendawili k.m., 'Nyumba yangu haina mlango' jibu lake ni 'Yai'.",
        qs: [
          {
            text: "Kipi ni kitendawili?",
            options: ["Asiyesikia la mkuu...","Nyumba yangu haina mlango","Hapo zamani za kale","Mimi ni mwanafunzi"],
            correctAnswerIndex: 1,
            explanation: "Nyumba yangu haina mlango."
          },
          {
            text: "Jibu la: Nyumba yangu haina mlango?",
            options: ["Yai","Kiatu","Kalamu","Kitabu"],
            correctAnswerIndex: 0,
            explanation: "Yai halina mlango."
          },
          {
            text: "Methali: Haraka haraka haina...",
            options: ["Baraka","Faida","Mwisho","Mwanzo"],
            correctAnswerIndex: 0,
            explanation: "Haraka haraka haina baraka."
          }
        ]
      },
      {
        grade: 9,
        title: "Fasihi Andishi",
        desc: "Fasihi iliyoandikwa.",
        text: "Imehifadhiwa kwa maandishi. Inajumuisha Riwaya, Tamthilia, na Ushairi.",
        qs: [
          {
            text: "Riwaya ni nini?",
            options: ["Hadithi fupi","Hadithi ndefu ya kitabu","Shairi","Kitendawili"],
            correctAnswerIndex: 1,
            explanation: "Riwaya ni hadithi ndefu."
          },
          {
            text: "Mtu anayeandika mashairi anaitwa?",
            options: ["Mwandishi","Mshairi","Mwimbaji","Mwalimu"],
            correctAnswerIndex: 1,
            explanation: "Mshairi huandika mashairi."
          },
          {
            text: "Tamthilia huandikwa kwa ajili ya?",
            options: ["Kusomwa tu","Kuigizwa","Kuimbwa","Kukaririwa"],
            correctAnswerIndex: 1,
            explanation: "Tamthilia huigizwa jukwaani."
          }
        ]
      }
    ]
  },
  {
    id: "science",
    title: "Science",
    iconName: "Microscope",
    color: "bg-purple-500",
    topics: [
      {
        grade: 4,
        title: "Plants",
        desc: "Parts of a plant.",
        text: "Plants are living things. Mainly roots, stems, leaves, flowers. Roots absorb water. Leaves make food via photosynthesis.",
        qs: [
          {
            text: "Which part absorbs water?",
            options: ["Leaves","Stem","Roots","Flowers"],
            correctAnswerIndex: 2,
            explanation: "Roots absorb water."
          },
          {
            text: "Which part makes food?",
            options: ["Roots","Stem","Leaves","Flowers"],
            correctAnswerIndex: 2,
            explanation: "Leaves make food."
          },
          {
            text: "What do flowers produce?",
            options: ["Water","Seeds","Soil","Light"],
            correctAnswerIndex: 1,
            explanation: "Flowers produce seeds."
          }
        ]
      },
      {
        grade: 5,
        title: "States of Matter",
        desc: "Solid, Liquid, Gas.",
        text: "Matter is anything with mass. States are solid (fixed shape volume), liquid (fixed volume, no fixed shape), and gas (neither).",
        subTopics: [
          {
            id: "solids",
            title: "Properties of Solids",
            text: "Solids maintain a fixed shape and volume. Their particles are tightly packed together and only vibrate in place, making them hard to compress."
          },
          {
            id: "liquids-and-gases",
            title: "Properties of Liquids and Gases",
            text: "Liquids have a fixed volume but take the shape of their container because their particles can slide past each other. Gases have no fixed shape or volume, and their particles spread out to completely fill any container."
          }
        ],
        qs: [
          {
            text: "Which has a fixed shape?",
            options: ["Solid","Liquid","Gas","None"],
            correctAnswerIndex: 0,
            explanation: "Solids have a fixed shape."
          },
          {
            text: "Water is a?",
            options: ["Solid","Liquid","Gas","Plasma"],
            correctAnswerIndex: 1,
            explanation: "Water flows and is a liquid."
          },
          {
            text: "Steam is a?",
            options: ["Solid","Liquid","Gas","Ice"],
            correctAnswerIndex: 2,
            explanation: "Steam is water in gas form."
          }
        ]
      },
      {
        grade: 6,
        title: "Light and Sound",
        desc: "Forms of energy.",
        text: "Light travels in straight lines and allows us to see. Sound is created by vibrations. Light travels much faster than sound.",
        qs: [
          {
            text: "Light travels in?",
            options: ["Circles","Straight lines","Waves only","Zigzags"],
            correctAnswerIndex: 1,
            explanation: "Light travels in straight lines."
          },
          {
            text: "Sound is caused by?",
            options: ["Heat","Vibrations","Light","Electricity"],
            correctAnswerIndex: 1,
            explanation: "Vibrations create sound waves."
          },
          {
            text: "Which travels faster?",
            options: ["Sound","Light","They are equal","Depends"],
            correctAnswerIndex: 1,
            explanation: "Light is much faster than sound."
          }
        ]
      },
      {
        grade: 7,
        title: "Acids and Bases",
        desc: "The pH scale.",
        text: "Acids are sour, bases are bitter/slippery. We measure using pH scale. pH 7 is neutral (like pure water).",
        qs: [
          {
            text: "What is the pH of pure water?",
            options: ["0","7","14","1"],
            correctAnswerIndex: 1,
            explanation: "Pure water is neutral."
          },
          {
            text: "Lemons contain?",
            options: ["Acid","Base","Salt","Water only"],
            correctAnswerIndex: 0,
            explanation: "Lemons contain citric acid."
          },
          {
            text: "Soap is usually a?",
            options: ["Acid","Base","Neutral","Salt"],
            correctAnswerIndex: 1,
            explanation: "Soap is a mild base."
          }
        ]
      },
      {
        grade: 8,
        title: "Atomic Structure",
        desc: "Protons, Neutrons, Electrons.",
        text: "Atoms are the building blocks of matter. Nucleus has positive protons and neutral neutrons. Electrons orbit it and are negative.",
        qs: [
          {
            text: "What is in the center of an atom?",
            options: ["Electrons","Nucleus","Empty space","Molecules"],
            correctAnswerIndex: 1,
            explanation: "The nucleus is at the center."
          },
          {
            text: "Protons have what charge?",
            options: ["Positive","Negative","Neutral","Varies"],
            correctAnswerIndex: 0,
            explanation: "Protons are positive."
          },
          {
            text: "Electrons have what charge?",
            options: ["Positive","Negative","Neutral","Varies"],
            correctAnswerIndex: 1,
            explanation: "Electrons are negative."
          }
        ]
      },
      {
        grade: 9,
        title: "Genetics",
        desc: "DNA and inheritance.",
        text: "Genetics is how traits pass from parents. Instructions are in DNA inside the nucleus of cells.",
        qs: [
          {
            text: "What molecule carries genetic info?",
            options: ["Protein","Fat","DNA","Carbohydrate"],
            correctAnswerIndex: 2,
            explanation: "DNA carries info."
          },
          {
            text: "Where is DNA found?",
            options: ["Cell membrane","Nucleus","Cytoplasm","Ribosome"],
            correctAnswerIndex: 1,
            explanation: "DNA is in the nucleus."
          },
          {
            text: "Traits passed from parents are?",
            options: ["Acquired","Inherited","Learned","Random"],
            correctAnswerIndex: 1,
            explanation: "They are inherited traits."
          }
        ]
      }
    ]
  },
  {
    id: "social-studies",
    title: "Social Studies",
    iconName: "Globe",
    color: "bg-yellow-500",
    topics: [
      {
        grade: 4,
        title: "Physical Features",
        desc: "Mountains and Rivers.",
        text: "Natural landforms. Mt. Kenya is the highest mountain. River Tana is the longest river. Lake Victoria is a large water body.",
        qs: [
          {
            text: "Highest mountain in Kenya?",
            options: ["Mt. Elgon","Mt. Kenya","Mt. Kilimanjaro","Mt. Longonot"],
            correctAnswerIndex: 1,
            explanation: "Mt. Kenya."
          },
          {
            text: "Longest river in Kenya?",
            options: ["River Athi","River Tana","River Nzoia","River Yala"],
            correctAnswerIndex: 1,
            explanation: "River Tana."
          },
          {
            text: "A large body of water is a?",
            options: ["Mountain","Valley","Lake","Hill"],
            correctAnswerIndex: 2,
            explanation: "Lake."
          }
        ]
      },
      {
        grade: 5,
        title: "Weather",
        desc: "Elements of weather.",
        text: "Daily atmosphere conditions. Temperature measured by thermometer, rainfall by rain gauge, wind direction by wind vane.",
        qs: [
          {
            text: "Instrument for measuring temperature?",
            options: ["Rain gauge","Thermometer","Wind vane","Barometer"],
            correctAnswerIndex: 1,
            explanation: "Thermometer."
          },
          {
            text: "Instrument for measuring rainfall?",
            options: ["Rain gauge","Thermometer","Wind vane","Barometer"],
            correctAnswerIndex: 0,
            explanation: "Rain gauge."
          },
          {
            text: "Moving air is called?",
            options: ["Cloud","Rain","Wind","Sun"],
            correctAnswerIndex: 2,
            explanation: "Wind."
          }
        ]
      },
      {
        grade: 6,
        title: "History of Kenya",
        desc: "Pre-colonial period.",
        text: "First inhabitants were hunter-gatherers. Bantus were farmers. Nilotes were pastoralists or fishermen.",
        qs: [
          {
            text: "Who were the first inhabitants?",
            options: ["Bantus","Nilotes","Cushites","Hunter-gatherers"],
            correctAnswerIndex: 3,
            explanation: "Hunter-gatherers."
          },
          {
            text: "Which community is Nilotic?",
            options: ["Kikuyu","Luo","Kamba","Mijikenda"],
            correctAnswerIndex: 1,
            explanation: "Luo are Nilotes."
          },
          {
            text: "Which community is Bantu?",
            options: ["Maasai","Kalenjin","Kikuyu","Turkana"],
            correctAnswerIndex: 2,
            explanation: "Kikuyu are Bantus."
          }
        ]
      },
      {
        grade: 7,
        title: "Trade",
        desc: "Buying and selling.",
        text: "Trade is exchanging goods. Barter is exchanging goods without money. Currency is official money.",
        qs: [
          {
            text: "Exchange of goods for goods is?",
            options: ["Currency trade","Barter trade","Online trade","Retail"],
            correctAnswerIndex: 1,
            explanation: "Barter."
          },
          {
            text: "Money used in a country is?",
            options: ["Barter","Currency","Goods","Services"],
            correctAnswerIndex: 1,
            explanation: "Currency."
          },
          {
            text: "A person who buys goods is a?",
            options: ["Seller","Producer","Consumer","Farmer"],
            correctAnswerIndex: 2,
            explanation: "Consumer."
          }
        ]
      },
      {
        grade: 8,
        title: "Government",
        desc: "Arms of government.",
        text: "Government has three arms: Legislature (makes laws), Executive (enforces laws), Judiciary (interprets laws).",
        qs: [
          {
            text: "Which arm makes laws?",
            options: ["Executive","Judiciary","Legislature","Police"],
            correctAnswerIndex: 2,
            explanation: "Legislature makes laws."
          },
          {
            text: "Which arm enforces laws?",
            options: ["Executive","Judiciary","Legislature","Citizens"],
            correctAnswerIndex: 0,
            explanation: "Executive enforces laws."
          },
          {
            text: "Which arm interprets laws?",
            options: ["Executive","Judiciary","Legislature","President"],
            correctAnswerIndex: 1,
            explanation: "Judiciary interprets laws."
          }
        ]
      },
      {
        grade: 9,
        title: "Global Issues",
        desc: "Challenges facing the world.",
        text: "Issues like climate change, deforestation. We should shift to renewable energy like solar.",
        qs: [
          {
            text: "What causes global warming?",
            options: ["Planting trees","Greenhouse gases","Solar panels","Windmills"],
            correctAnswerIndex: 1,
            explanation: "Greenhouse gases trap heat."
          },
          {
            text: "Cutting down trees is called?",
            options: ["Afforestation","Deforestation","Reforestation","Farming"],
            correctAnswerIndex: 1,
            explanation: "Deforestation."
          },
          {
            text: "Which is a renewable energy source?",
            options: ["Coal","Oil","Solar","Natural Gas"],
            correctAnswerIndex: 2,
            explanation: "Solar energy."
          }
        ]
      }
    ]
  },
  {
    id: "agriculture",
    title: "Agriculture",
    iconName: "Sprout",
    color: "bg-green-600",
    topics: [
      {
        grade: 4,
        title: "Soil Types",
        desc: "Types of soil for planting",
        text: "Soil is the top layer of the Earth. The three main types are loam, clay, and sand. Loam is the best for farming as it holds water and nutrients well. Clay gets very sticky when wet and cracks when hard. Sand has large particles and loses water quickly.",
        qs: [
          {
            text: "Which soil is best for farming?",
            options: ["Clay","Sand","Loam","Rock"],
            correctAnswerIndex: 2,
            explanation: "Loam is best."
          },
          {
            text: "Which soil gets sticky?",
            options: ["Sand","Loam","Clay","Silt"],
            correctAnswerIndex: 2,
            explanation: "Clay holds water."
          },
          {
            text: "Which drains water fastest?",
            options: ["Clay","Sand","Loam","Peat"],
            correctAnswerIndex: 1,
            explanation: "Sand loses water fast."
          }
        ]
      },
      {
        grade: 5,
        title: "Crop Pests",
        desc: "Insects that harm crops",
        text: "Crop pests are organisms that damage crops. Examples include aphids, which suck plant sap, and locusts, which eat leaves in large swarms. Weavers and other birds can also eat grains. Farmers control them using traps, natural predators, or safe chemicals.",
        qs: [
          {
            text: "What is a crop pest?",
            options: ["Helpful animal","Harmful organism","Tool","Soil"],
            correctAnswerIndex: 1,
            explanation: "Pests cause harm."
          },
          {
            text: "How do aphids harm plants?",
            options: ["Eat roots","Suck sap","Block sun","Eat seeds"],
            correctAnswerIndex: 1,
            explanation: "They feed on sap."
          },
          {
            text: "What do locusts eat?",
            options: ["Roots","Bugs","Leaves","Soil"],
            correctAnswerIndex: 2,
            explanation: "Locusts eat leaves."
          }
        ]
      },
      {
        grade: 6,
        title: "Livestock",
        desc: "Rearing farm animals",
        text: "Livestock are animals kept on a farm for use or profit. Cattle can provide milk or meat. Poultry includes chickens kept for eggs and meat. Good livestock keeping requires providing clean water, proper feed, and shelter.",
        qs: [
          {
            text: "Dairy cattle produce?",
            options: ["Milk","Wool","Eggs","Honey"],
            correctAnswerIndex: 0,
            explanation: "Dairy means milk."
          },
          {
            text: "Poultry includes?",
            options: ["Cows","Sheep","Chickens","Goats"],
            correctAnswerIndex: 2,
            explanation: "Poultry are birds."
          },
          {
            text: "Basic need for livestock?",
            options: ["Proper feed","Radio","Clothes","Car"],
            correctAnswerIndex: 0,
            explanation: "Animals need food."
          }
        ]
      }
    ]
  },
  {
    id: "homescience",
    title: "Home Science",
    iconName: "Home",
    color: "bg-rose-500",
    topics: [
      {
        grade: 4,
        title: "Personal Hygiene",
        desc: "Keeping the body clean",
        text: "Personal hygiene means keeping our bodies clean to stay healthy. This involves washing our hands with soap before eating and after using the toilet, brushing our teeth twice a day, and taking regular baths. Poor hygiene can lead to illnesses.",
        qs: [
          {
            text: "When to wash hands?",
            options: ["Morning only","Before eating","Once a week","Never"],
            correctAnswerIndex: 1,
            explanation: "Wash before meals."
          },
          {
            text: "How often to brush teeth?",
            options: ["Monthly","When they hurt","Twice a day","After drinks"],
            correctAnswerIndex: 2,
            explanation: "Twice is ideal."
          },
          {
            text: "Poor hygiene causes?",
            options: ["Wealth","Illnesses","Good vision","Tallness"],
            correctAnswerIndex: 1,
            explanation: "Germs cause illness."
          }
        ]
      },
      {
        grade: 5,
        title: "Nutrition",
        desc: "Eating a balanced diet",
        text: "A balanced diet contains all food groups: carbohydrates for energy, proteins for growth, and vitamins/minerals against disease. Proteins include beans and meat. Maize and rice are carbohydrates. Fruits and vegetables provide vitamins.",
        qs: [
          {
            text: "What gives energy?",
            options: ["Proteins","Carbs","Vitamins","Water"],
            correctAnswerIndex: 1,
            explanation: "Carbs give energy."
          },
          {
            text: "Beans and meat are?",
            options: ["Proteins","Vitamins","Minerals","Fats"],
            correctAnswerIndex: 0,
            explanation: "They are proteins."
          },
          {
            text: "Vitamins do what?",
            options: ["Make us fat","Give energy","Protect from disease","Build bone"],
            correctAnswerIndex: 2,
            explanation: "They protect us."
          }
        ]
      },
      {
        grade: 6,
        title: "First Aid",
        desc: "Basic medical help",
        text: "First Aid is the immediate help given to a sick or injured person. For a small cut, wash it with clean water and apply a bandage to stop bleeding. For burns, hold the area under cool running water immediately.",
        qs: [
          {
            text: "What is First Aid?",
            options: ["Curing illness","Immediate help","Taking medicine","Hospital check"],
            correctAnswerIndex: 1,
            explanation: "It is immediate help."
          },
          {
            text: "For a small cut?",
            options: ["Rub dirt","Wash with water","Leave open","Put oil"],
            correctAnswerIndex: 1,
            explanation: "Water cleans it."
          },
          {
            text: "For a minor burn?",
            options: ["Apply ice","Run cool water","Pop blister","Wrap tight"],
            correctAnswerIndex: 1,
            explanation: "Cool water drops heat."
          }
        ]
      }
    ]
  },
  {
    id: "re",
    title: "Religious Education",
    iconName: "Heart",
    color: "bg-indigo-500",
    topics: [
      {
        grade: 4,
        title: "Creation",
        desc: "The story of creation",
        text: "In RE, we learn God is the Creator. Human beings were given the responsibility to care for God's creation. Taking care of the environment, such as by planting trees and not polluting rivers, is treating creation with respect.",
        qs: [
          {
            text: "Who created the earth?",
            options: ["Animals","God","Humans","Machines"],
            correctAnswerIndex: 1,
            explanation: "God is the creator."
          },
          {
            text: "Human responsibility?",
            options: ["To destroy","To care for creation","Ignore animals","Sleep"],
            correctAnswerIndex: 1,
            explanation: "Humans are caretakers."
          },
          {
            text: "How to care?",
            options: ["Planting trees","Polluting water","Cutting forests","Littering"],
            correctAnswerIndex: 0,
            explanation: "Planting trees helps."
          }
        ]
      },
      {
        grade: 5,
        title: "Values",
        desc: "Honesty and Respect",
        text: "Values are good behaviors. Honesty means telling the truth at all times. Respect means treating others kindly, listening to elders, and honoring people's differences.",
        qs: [
          {
            text: "What is a value?",
            options: ["Food","Good behavior","Bad habit","Tree"],
            correctAnswerIndex: 1,
            explanation: "Guides action."
          },
          {
            text: "Honesty means?",
            options: ["Lying","Telling truth","Staying silent","Running"],
            correctAnswerIndex: 1,
            explanation: "Truthfulness."
          },
          {
            text: "Example of respect?",
            options: ["Insulting","Treating kindly","Not listening","Fighting"],
            correctAnswerIndex: 1,
            explanation: "Kindness."
          }
        ]
      },
      {
        grade: 6,
        title: "Leadership",
        desc: "Leading by example",
        text: "A good leader serves others rather than ruling with fear. An ideal leader works closely with the community, listens, and guides towards unity. They show fairness and justice.",
        qs: [
          {
            text: "A good leader should?",
            options: ["Rule with fear","Serve others","Ignore","Fight"],
            correctAnswerIndex: 1,
            explanation: "Servant leadership."
          },
          {
            text: "How to make decisions?",
            options: ["With fairness","Guessing","Coin flip","Favoring"],
            correctAnswerIndex: 0,
            explanation: "Fairness is key."
          },
          {
            text: "A leader guides towards?",
            options: ["Chaos","Unity","Sadness","Division"],
            correctAnswerIndex: 1,
            explanation: "Unity brings people together."
          }
        ]
      },
      {
        grade: 7,
        title: "The Holy Books",
        desc: "Guided by scripture",
        text: "Holy books like the Bible or the Quran are the inspired word of God. They guide believers in their daily lives, teaching them right from wrong, and providing comfort during difficult times.",
        qs: [
          {
            text: "What do Holy Books provide?",
            options: ["Recipes","Guidance in life","Math formulas","Money"],
            correctAnswerIndex: 1,
            explanation: "They teach moral truths."
          },
          {
            text: "Holy books are considered?",
            options: ["Fiction","Inspired word of God","Magazines","Newspapers"],
            correctAnswerIndex: 1,
            explanation: "They are sacred texts."
          },
          {
            text: "They teach the difference between?",
            options: ["Red and blue","Right and wrong","Up and down","Hot and cold"],
            correctAnswerIndex: 1,
            explanation: "They offer moral direction."
          }
        ]
      },
      {
        grade: 8,
        title: "Faith and Action",
        desc: "Believing and doing",
        text: "Faith is believing without seeing. True faith is accompanied by action, such as helping the poor, telling the truth, and standing up for justice. Actions show what a person truly believes.",
        qs: [
          {
            text: "Faith is?",
            options: ["Seeing everything","Believing without seeing","Knowing science","Guessing"],
            correctAnswerIndex: 1,
            explanation: "It relies on trust in God."
          },
          {
            text: "True faith is shown by?",
            options: ["Sleeping","Action","Ignoring others","Talking loudly"],
            correctAnswerIndex: 1,
            explanation: "Actions prove belief."
          },
          {
            text: "Example of faithful action?",
            options: ["Stealing","Helping the poor","Lying","Cheating"],
            correctAnswerIndex: 1,
            explanation: "Charity is a core value."
          }
        ]
      },
      {
        grade: 9,
        title: "Social Justice",
        desc: "Fairness for all",
        text: "Social justice means treating everyone fairly and equitably regardless of their background. It involves fighting poverty, preventing discrimination, and ensuring everyone has access to basic rights.",
        qs: [
          {
            text: "Social justice means?",
            options: ["Unfairness","Treating everyone fairly","Ignoring rules","Only helping rich people"],
            correctAnswerIndex: 1,
            explanation: "Equity is key."
          },
          {
            text: "It involves fighting against?",
            options: ["Happiness","Poverty","Education","Health"],
            correctAnswerIndex: 1,
            explanation: "Poverty is a social ill."
          },
          {
            text: "Ensuring access to?",
            options: ["Luxury cars","Basic rights","Mansions","Private jets"],
            correctAnswerIndex: 1,
            explanation: "Rights are for everyone."
          }
        ]
      }
    ]
  },
  {
    id: "creativearts",
    title: "Creative Arts",
    iconName: "Palette",
    color: "bg-orange-500",
    topics: [
      {
        grade: 4,
        title: "Drawing & Colors",
        desc: "Primary and secondary",
        text: "The three primary colors are Red, Blue, and Yellow. We cannot make these colours by mixing others. Mixing Red and Yellow creates Orange. Mixing Blue and Yellow creates Green.",
        qs: [
          {
            text: "Primary color?",
            options: ["Green","Orange","Red","Purple"],
            correctAnswerIndex: 2,
            explanation: "Red is primary."
          },
          {
            text: "Red + Yellow = ?",
            options: ["Green","Orange","Purple","Brown"],
            correctAnswerIndex: 1,
            explanation: "Makes orange."
          },
          {
            text: "Blue + Yellow = ?",
            options: ["Orange","Green","Purple","Red"],
            correctAnswerIndex: 1,
            explanation: "Makes green."
          }
        ]
      },
      {
        grade: 5,
        title: "Music & Rhythm",
        desc: "Creating sounds",
        text: "Music arranges sound in time. The steady beat is called Rhythm. We can create music using voices or instruments like guitars and drums. A choir is a group singing together.",
        qs: [
          {
            text: "Steady beat is?",
            options: ["Rhythm","Lyrics","Volume","Pitch"],
            correctAnswerIndex: 0,
            explanation: "Rhythm is the beat."
          },
          {
            text: "Musical instrument?",
            options: ["Chair","Piano","Pencil","Shoe"],
            correctAnswerIndex: 1,
            explanation: "Piano is an instrument."
          },
          {
            text: "Group singing is?",
            options: ["Team","Choir","Band","Audience"],
            correctAnswerIndex: 1,
            explanation: "Choir sings."
          }
        ]
      },
      {
        grade: 6,
        title: "Crafts & Weaving",
        desc: "Making by hand",
        text: "Crafts involve making things by hand. Weaving involves crossing threads over and under each other. Baskets and mats are traditionally woven from palm leaves, sisal, or reeds.",
        qs: [
          {
            text: "Weaving involves?",
            options: ["Painting","Crossing threads","Melting","Cutting"],
            correctAnswerIndex: 1,
            explanation: "It interlocks threads."
          },
          {
            text: "Woven item?",
            options: ["Wall","Window","Basket","Computer"],
            correctAnswerIndex: 2,
            explanation: "Baskets are woven."
          },
          {
            text: "Weaving material?",
            options: ["Sisal","Water","Sand","Stones"],
            correctAnswerIndex: 0,
            explanation: "Sisal is a strong fiber."
          }
        ]
      }
    ]
  },
  {
    id: "phe",
    title: "Physical Education",
    iconName: "Activity",
    color: "bg-teal-500",
    topics: [
      {
        grade: 4,
        title: "Basic Athletics",
        desc: "Running and jumping",
        text: "Athletics involves running, jumping, and throwing. Sprinting is a short fast race. Long jump requires jumping into a sandpit. Always warm up before activity to prevent injury.",
        qs: [
          {
            text: "What is sprinting?",
            options: ["Slow run","Fast race","Jumping","Walking"],
            correctAnswerIndex: 1,
            explanation: "Sprint is fast."
          },
          {
            text: "Long jump lands in?",
            options: ["Concrete","Water","Sandpit","Mattress"],
            correctAnswerIndex: 2,
            explanation: "Sandpit splits fall."
          },
          {
            text: "Why warm up?",
            options: ["Tire early","Prevent injuries","Win","Eat"],
            correctAnswerIndex: 1,
            explanation: "Prepares the body safely."
          }
        ]
      },
      {
        grade: 5,
        title: "Ball Games",
        desc: "Football and netball",
        text: "In football, players use feet, and only the goalie uses hands. In netball, players pass with hands and must not run with the ball. Following game rules is called fair play.",
        qs: [
          {
            text: "In football, who uses hands?",
            options: ["Striker","Referee","Goalie","Everyone"],
            correctAnswerIndex: 2,
            explanation: "Only the goalie handles it."
          },
          {
            text: "In netball, you can run with ball.",
            options: ["True","False","Sometimes","Backwards only"],
            correctAnswerIndex: 1,
            explanation: "Running is against rules."
          },
          {
            text: "Following rules is?",
            options: ["Cheating","Fair play","Winning","Tiring"],
            correctAnswerIndex: 1,
            explanation: "Fair play keeps everyone safe."
          }
        ]
      },
      {
        grade: 6,
        title: "Gymnastics",
        desc: "Flexibility and balance",
        text: "Gymnastics requires flexibility, strength, and balance. Examples are forward rolls and handstands. Practice on a soft surface like a mat to avoid hurting yourself.",
        qs: [
          {
            text: "Gymnastics requires?",
            options: ["Loud sing","Speed alone","Flexibility","Water"],
            correctAnswerIndex: 2,
            explanation: "Flexibility is key."
          },
          {
            text: "Gymnastic move?",
            options: ["Cartwheel","Kicking","Swimming","Running"],
            correctAnswerIndex: 0,
            explanation: "Cartwheel is common."
          },
          {
            text: "Where to practice?",
            options: ["Hard road","Soft mat","Mud","Pool"],
            correctAnswerIndex: 1,
            explanation: "Soft surface protects from hits."
          }
        ]
      }
    ]
  },
  {
    id: "business",
    title: "Business Studies",
    iconName: "Briefcase",
    color: "bg-blue-600",
    topics: [
      {
        grade: 7,
        title: "Intro to Business",
        desc: "Basics of business",
        text: "Business is any activity done to make a profit. It involves the production and distribution of goods and services. A good is a physical product you can touch, while a service is an action done for someone else.",
        qs: [
          {
            text: "What is the main goal of business?",
            options: ["Make friends","Make a profit","Sleep","Play"],
            correctAnswerIndex: 1,
            explanation: "Businesses aim to make a profit."
          },
          {
            text: "Which is a good?",
            options: ["Haircut","Teaching","Shoes","Cleaning"],
            correctAnswerIndex: 2,
            explanation: "Shoes are physical objects."
          },
          {
            text: "Which is a service?",
            options: ["Bread","Car","Haircut","Book"],
            correctAnswerIndex: 2,
            explanation: "A haircut is an action done for you."
          }
        ]
      },
      {
        grade: 8,
        title: "Entrepreneurship",
        desc: "Starting a business",
        text: "An entrepreneur is a person who starts a business, taking on financial risks in the hope of profit. They identify opportunities in the market and create innovative solutions. Key traits include risk-taking, creativity, and hard work.",
        qs: [
          {
            text: "Who starts a business?",
            options: ["Teacher","Entrepreneur","Doctor","Pilot"],
            correctAnswerIndex: 1,
            explanation: "Entrepreneurs start businesses."
          },
          {
            text: "Entrepreneurs take on?",
            options: ["No work","Financial risks","Only easy tasks","Vacations"],
            correctAnswerIndex: 1,
            explanation: "Starting a business is risky."
          },
          {
            text: "Key trait of an entrepreneur?",
            options: ["Laziness","Creativity","Giving up","Sleeping"],
            correctAnswerIndex: 1,
            explanation: "They must find creative solutions."
          }
        ]
      },
      {
        grade: 9,
        title: "Money & Banking",
        desc: "Financial institutions",
        text: "Money is anything generally accepted as a medium of exchange. Banks are financial institutions that keep money safe, process transactions, and lend money to borrowers. Saving money in a bank earns interest.",
        qs: [
          {
            text: "Money is a medium of?",
            options: ["Exchange","Art","Food","Light"],
            correctAnswerIndex: 0,
            explanation: "It is traded for goods."
          },
          {
            text: "What keeps money safe?",
            options: ["Tree","Bank","Car","Street"],
            correctAnswerIndex: 1,
            explanation: "Banks secure deposits."
          },
          {
            text: "Saving in a bank earns?",
            options: ["Fines","Interest","Apples","Stones"],
            correctAnswerIndex: 1,
            explanation: "Banks pay interest on savings."
          }
        ]
      }
    ]
  },
  {
    id: "health",
    title: "Health Education",
    iconName: "HeartPulse",
    color: "bg-red-500",
    topics: [
      {
        grade: 7,
        title: "Puberty & Hygiene",
        desc: "Growing up",
        text: "Puberty is the period when a child's body matures into an adult body. Hormones cause physical and emotional changes. Maintaining excellent personal hygiene during this time is critical to prevent odors and infections.",
        qs: [
          {
            text: "What causes puberty changes?",
            options: ["Hormones","Sugar","Sleep","Running"],
            correctAnswerIndex: 0,
            explanation: "Hormones trigger changes."
          },
          {
            text: "Puberty means maturing into?",
            options: ["A baby","An adult","A teenager forever","An animal"],
            correctAnswerIndex: 1,
            explanation: "It is the transition to adulthood."
          },
          {
            text: "Good hygiene prevents?",
            options: ["Wealth","Infections","Growing","Learning"],
            correctAnswerIndex: 1,
            explanation: "Cleanliness stops bacteria."
          }
        ]
      },
      {
        grade: 8,
        title: "Nutrition",
        desc: "Macronutrients",
        text: "Macronutrients like carbohydrates, proteins, and fats provide the energy needed for daily activities. Micronutrients like vitamins and minerals protect the body from diseases. A balanced diet prevents malnutrition.",
        qs: [
          {
            text: "Which is a macronutrient?",
            options: ["Vitamin","Mineral","Protein","Water"],
            correctAnswerIndex: 2,
            explanation: "Protein is needed in large amounts."
          },
          {
            text: "Vitamins protect from?",
            options: ["Sunlight","Diseases","Getting tall","Hunger"],
            correctAnswerIndex: 1,
            explanation: "Vitamins boost immunity."
          },
          {
            text: "Lack of balanced diet causes?",
            options: ["Malnutrition","Super strength","Good grades","Nothing"],
            correctAnswerIndex: 0,
            explanation: "It stops healthy growth."
          }
        ]
      },
      {
        grade: 9,
        title: "Disease Prevention",
        desc: "Stopping spread",
        text: "Communicable diseases spread from person to person. Prevention includes washing hands, vaccination, and keeping the environment clean. Non-communicable diseases like diabetes are not contagious but depend on lifestyle.",
        qs: [
          {
            text: "Contagious diseases are?",
            options: ["Communicable","Non-communicable","Fake","Always fatal"],
            correctAnswerIndex: 0,
            explanation: "They spread easily."
          },
          {
            text: "How to prevent spread?",
            options: ["Washing hands","Hugging sick people","Eating dirt","Sharing cups"],
            correctAnswerIndex: 0,
            explanation: "Hand washing kills germs."
          },
          {
            text: "Is diabetes contagious?",
            options: ["Yes","No","Always","Sometimes"],
            correctAnswerIndex: 1,
            explanation: "It is non-communicable."
          }
        ]
      }
    ]
  },
  {
    id: "pretech",
    title: "Pre-Technical Studies",
    iconName: "Wrench",
    color: "bg-gray-600",
    topics: [
      {
        grade: 7,
        title: "Workshop Safety",
        desc: "Preventing accidents",
        text: "A workshop must adhere to safety rules to prevent accidents. Protective gear like goggles, heavy boots, and gloves are required. Never run in a workshop and always turn off machines before cleaning them.",
        qs: [
          {
            text: "Why wear goggles?",
            options: ["Look cool","Protect eyes","See better","Hide"],
            correctAnswerIndex: 1,
            explanation: "They stop flying debris."
          },
          {
            text: "What to do in a workshop?",
            options: ["Run","Follow safety rules","Play","Eat"],
            correctAnswerIndex: 1,
            explanation: "Rules prevent accidents."
          },
          {
            text: "Before cleaning a machine?",
            options: ["Leave it on","Turn it off","Pour water","Kick it"],
            correctAnswerIndex: 1,
            explanation: "Power must be off."
          }
        ]
      },
      {
        grade: 8,
        title: "Technical Drawing",
        desc: "Language of engineering",
        text: "Technical drawing is the universal language of engineering. It uses specific lines and symbols to represent objects accurately. Tools like T-squares, set squares, and compasses ensure precise measurements.",
        qs: [
          {
            text: "Technical drawing is the language of?",
            options: ["Music","Engineering","Cooking","Sports"],
            correctAnswerIndex: 1,
            explanation: "It helps design structures."
          },
          {
            text: "What does a compass do?",
            options: ["Draws circles","Measures temperature","Cuts wood","Paints"],
            correctAnswerIndex: 0,
            explanation: "It makes perfect circles."
          },
          {
            text: "Why use specific lines?",
            options: ["It looks pretty","Accurate representation","It's a rule","Save ink"],
            correctAnswerIndex: 1,
            explanation: "Each line has a specific meaning."
          }
        ]
      },
      {
        grade: 9,
        title: "Energy and Power",
        desc: "Types of resources",
        text: "Renewable energy comes from natural resources that replenish, like the sun, wind, and water. Non-renewable energy comes from sources that will run out, like fossil fuels (coal and oil). Conserving energy is vital for the future.",
        qs: [
          {
            text: "Which is renewable?",
            options: ["Coal","Sunlight","Oil","Natural Gas"],
            correctAnswerIndex: 1,
            explanation: "The sun will not run out."
          },
          {
            text: "Fossil fuels are?",
            options: ["Renewable","Non-renewable","Clean","Infinite"],
            correctAnswerIndex: 1,
            explanation: "They take millions of years to form."
          },
          {
            text: "Why conserve energy?",
            options: ["Waste money","Save for future","Make it dark","Stop learning"],
            correctAnswerIndex: 1,
            explanation: "Resources are limited."
          }
        ]
      }
    ]
  }
];
