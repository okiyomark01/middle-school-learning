import { BookOpen, Calculator, Globe, Languages, Microscope } from 'lucide-react';
import type { Subject } from '../types/types';

export const subjects: Subject[] = [
  {
    id: 'math',
    title: 'Mathematics',
    icon: Calculator,
    color: 'bg-blue-500',
    topics: [
      {
        id: 'math-fractions',
        title: 'Fractions',
        grade: 4,
        term: 1,
        description: 'Learn about parts of a whole using everyday examples.',
        content: (
            <div className="space-y-4 text-gray-800">
              <p>A <strong>fraction</strong> represents a part of a whole.</p>
              <p>Imagine you have a whole chapati. If you cut it into two equal pieces to share with your friend Kamau, each of you gets one half.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Numerator:</strong> The top number. It shows how many parts you have.</li>
                <li><strong>Denominator:</strong> The bottom number. It shows how many equal parts the whole is divided into.</li>
              </ul>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <p className="font-semibold text-blue-800">Example:</p>
                <p>If a loaf of bread is sliced into 10 pieces and you eat 3 pieces, you have eaten <strong>3/10</strong> of the bread.</p>
              </div>
            </div>
        ),
        quiz: [
          {
            id: 'q1',
            text: 'What does the denominator in a fraction represent?',
            options: [
              'The number of parts you have',
              'The total number of equal parts the whole is divided into',
              'The whole number',
              'The top number'
            ],
            correctAnswerIndex: 1,
            explanation: 'The denominator (bottom number) shows the total number of equal parts.'
          },
          {
            id: 'q2',
            text: 'If you cut a chapati into 4 equal pieces and eat 1 piece, what fraction have you eaten?',
            options: ['1/2', '1/3', '1/4', '4/1'],
            correctAnswerIndex: 2,
            explanation: 'You ate 1 part out of 4 total parts, which is 1/4.'
          },
          {
            id: 'q3',
            text: 'True or False: The numerator is the bottom number of a fraction.',
            options: ['True', 'False'],
            correctAnswerIndex: 1,
            explanation: 'False. The numerator is the top number.'
          },
          {
            id: 'q4',
            text: 'Amina has 5 mangoes. She gives 2 to her brother. What fraction of the mangoes did she give away?',
            options: ['2/5', '3/5', '5/2', '1/2'],
            correctAnswerIndex: 0,
            explanation: 'She gave away 2 out of the 5 mangoes, so the fraction is 2/5.'
          },
          {
            id: 'q5',
            text: 'Which is larger: 1/2 or 1/4?',
            options: ['1/2', '1/4', 'They are equal', 'Cannot be determined'],
            correctAnswerIndex: 0,
            explanation: '1/2 is larger. Half a chapati is bigger than a quarter of a chapati.'
          }
        ]
      },
      {
        id: 'math-money',
        title: 'Money',
        grade: 4,
        term: 1,
        description: 'Understanding Kenyan Shillings (KES) and basic transactions.',
        content: (
            <div className="space-y-4 text-gray-800">
              <p>In Kenya, our currency is the <strong>Kenyan Shilling (KES)</strong>.</p>
              <p>We use money to buy goods (like food and clothes) and services (like a matatu ride).</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Addition:</strong> Finding the total cost of items.</li>
                <li><strong>Subtraction:</strong> Finding your balance (change) after paying.</li>
              </ul>
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-100">
                <p className="font-semibold text-blue-800">Example:</p>
                <p>You buy a packet of milk for KES 60 and a loaf of bread for KES 65. The total cost is KES 125.</p>
                <p>If you pay with a KES 200 note, your change will be: 200 - 125 = <strong>KES 75</strong>.</p>
              </div>
            </div>
        ),
        quiz: [
          {
            id: 'q1',
            text: 'What is the currency used in Kenya?',
            options: ['Dollars', 'Pounds', 'Kenyan Shillings', 'Euros'],
            correctAnswerIndex: 2,
            explanation: 'The currency used in Kenya is the Kenyan Shilling (KES).'
          },
          {
            id: 'q2',
            text: 'You buy a pen for KES 20 and a book for KES 50. How much do you spend in total?',
            options: ['KES 30', 'KES 70', 'KES 100', 'KES 50'],
            correctAnswerIndex: 1,
            explanation: '20 + 50 = 70.'
          },
          {
            id: 'q3',
            text: 'If you buy an item for KES 150 and pay with a KES 500 note, how much change should you receive?',
            options: ['KES 350', 'KES 450', 'KES 250', 'KES 300'],
            correctAnswerIndex: 0,
            explanation: '500 - 150 = 350.'
          },
          {
            id: 'q4',
            text: 'True or False: To find the total cost of multiple items, you subtract their prices.',
            options: ['True', 'False'],
            correctAnswerIndex: 1,
            explanation: 'False. You add their prices to find the total cost.'
          },
          {
            id: 'q5',
            text: 'A matatu fare is KES 80. You pay with a KES 100 note. What is your balance?',
            options: ['KES 10', 'KES 20', 'KES 30', 'KES 40'],
            correctAnswerIndex: 1,
            explanation: '100 - 80 = 20.'
          }
        ]
      }
    ]
  },
  {
    id: 'english',
    title: 'English',
    icon: BookOpen,
    color: 'bg-red-500',
    topics: [
      {
        id: 'eng-nouns',
        title: 'Nouns',
        grade: 4,
        term: 1,
        description: 'Learn about naming words.',
        content: (
            <div className="space-y-4 text-gray-800">
              <p>A <strong>noun</strong> is a naming word. It names a person, place, thing, or animal.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Person:</strong> Teacher, boy, Wanjiku, doctor.</li>
                <li><strong>Place:</strong> Nairobi, school, hospital, market.</li>
                <li><strong>Thing:</strong> Pencil, desk, car, tree.</li>
                <li><strong>Animal:</strong> Lion, dog, elephant, cow.</li>
              </ul>
              <div className="bg-red-50 p-4 rounded-lg border border-red-100">
                <p className="font-semibold text-red-800">Example Sentence:</p>
                <p><strong>Ochieng</strong> (person) went to <strong>Mombasa</strong> (place) to see the <strong>ocean</strong> (thing).</p>
              </div>
            </div>
        ),
        quiz: [
          {
            id: 'q1',
            text: 'Which of the following is a noun?',
            options: ['Run', 'Quickly', 'Nairobi', 'Beautiful'],
            correctAnswerIndex: 2,
            explanation: 'Nairobi is a place, so it is a noun.'
          },
          {
            id: 'q2',
            text: 'Identify the noun in this sentence: "The lion roared loudly."',
            options: ['The', 'lion', 'roared', 'loudly'],
            correctAnswerIndex: 1,
            explanation: '"Lion" is an animal, which is a noun.'
          },
          {
            id: 'q3',
            text: 'True or False: "Jump" is a noun.',
            options: ['True', 'False'],
            correctAnswerIndex: 1,
            explanation: 'False. "Jump" is an action word (verb).'
          },
          {
            id: 'q4',
            text: 'Which category does the noun "Teacher" belong to?',
            options: ['Place', 'Thing', 'Animal', 'Person'],
            correctAnswerIndex: 3,
            explanation: 'A teacher is a person.'
          },
          {
            id: 'q5',
            text: 'How many nouns are in this sentence: "Amina bought a book at the shop."?',
            options: ['1', '2', '3', '4'],
            correctAnswerIndex: 2,
            explanation: 'There are 3 nouns: Amina (person), book (thing), and shop (place).'
          }
        ]
      }
    ]
  },
  {
    id: 'kiswahili',
    title: 'Kiswahili',
    icon: Languages,
    color: 'bg-green-600',
    topics: [
      {
        id: 'kisw-salamu',
        title: 'Maamkizi (Greetings)',
        grade: 4,
        term: 1,
        description: 'Jifunze jinsi ya kuamkiana kwa Kiswahili.',
        content: (
            <div className="space-y-4 text-gray-800">
              <p>Maamkizi ni muhimu sana katika utamaduni wetu.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Shikamoo:</strong> Hutumika kuamkia mtu aliyekuzidi umri. Jibu lake ni <strong>Marahaba</strong>.</li>
                <li><strong>Hujambo?:</strong> Hutumika kuuliza hali. Jibu lake ni <strong>Sijambo</strong>.</li>
                <li><strong>Habari?:</strong> Hutumika kuuliza habari. Jibu lake ni <strong>Nzuri</strong> (au Njema, Salama).</li>
              </ul>
              <div className="bg-green-50 p-4 rounded-lg border border-green-100">
                <p className="font-semibold text-green-800">Mfano (Example):</p>
                <p>Mwanafunzi: Shikamoo mwalimu.</p>
                <p>Mwalimu: Marahaba, hujambo?</p>
                <p>Mwanafunzi: Sijambo.</p>
              </div>
            </div>
        ),
        quiz: [
          {
            id: 'q1',
            text: 'Unamwamkiaje mtu mzima aliyekuzidi umri?',
            options: ['Hujambo', 'Shikamoo', 'Sasa', 'Mambo'],
            correctAnswerIndex: 1,
            explanation: 'Shikamoo hutumika kuamkia wakubwa.'
          },
          {
            id: 'q2',
            text: 'Jibu la "Shikamoo" ni nini?',
            options: ['Sijambo', 'Nzuri', 'Marahaba', 'Salama'],
            correctAnswerIndex: 2,
            explanation: 'Jibu sahihi la Shikamoo ni Marahaba.'
          },
          {
            id: 'q3',
            text: 'Mtu akikuuliza "Hujambo?", utamjibuje?',
            options: ['Sijambo', 'Hatujambo', 'Nzuri', 'Marahaba'],
            correctAnswerIndex: 0,
            explanation: 'Jibu la Hujambo ni Sijambo.'
          },
          {
            id: 'q4',
            text: 'Kweli au Si Kweli: "Habari?" inajibiwa kwa kusema "Sijambo".',
            options: ['Kweli', 'Si Kweli'],
            correctAnswerIndex: 1,
            explanation: 'Si Kweli. Habari inajibiwa kwa kusema Nzuri, Njema, au Salama.'
          },
          {
            id: 'q5',
            text: 'Neno gani si la maamkizi rasmi?',
            options: ['Shikamoo', 'Hujambo', 'Habari', 'Sasa'],
            correctAnswerIndex: 3,
            explanation: '"Sasa" ni maamkizi ya mitaani (sheng), si rasmi sana.'
          }
        ]
      }
    ]
  },
  {
    id: 'science',
    title: 'Science & Tech',
    icon: Microscope,
    color: 'bg-purple-500',
    topics: [
      {
        id: 'sci-plants',
        title: 'Parts of a Plant',
        grade: 4,
        term: 1,
        description: 'Learn about the different parts of a plant and their functions.',
        content: (
            <div className="space-y-4 text-gray-800">
              <p>Plants are living things. A typical plant has several main parts:</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Roots:</strong> Hold the plant firmly in the soil and absorb water and minerals.</li>
                <li><strong>Stem:</strong> Supports the plant and carries water from the roots to the leaves.</li>
                <li><strong>Leaves:</strong> Make food for the plant using sunlight (photosynthesis).</li>
                <li><strong>Flowers:</strong> Help the plant reproduce (make seeds).</li>
                <li><strong>Fruits:</strong> Protect the seeds.</li>
              </ul>
              <div className="bg-purple-50 p-4 rounded-lg border border-purple-100">
                <p className="font-semibold text-purple-800">Example:</p>
                <p>Think of a maize plant. The roots are in the ground, the tall stalk is the stem, the green blades are the leaves, and the maize cob is the fruit containing seeds.</p>
              </div>
            </div>
        ),
        quiz: [
          {
            id: 'q1',
            text: 'Which part of the plant absorbs water from the soil?',
            options: ['Leaves', 'Stem', 'Roots', 'Flowers'],
            correctAnswerIndex: 2,
            explanation: 'Roots absorb water and minerals from the soil.'
          },
          {
            id: 'q2',
            text: 'What is the main function of the leaves?',
            options: ['To make food', 'To absorb water', 'To support the plant', 'To protect seeds'],
            correctAnswerIndex: 0,
            explanation: 'Leaves make food for the plant using sunlight.'
          },
          {
            id: 'q3',
            text: 'Which part of the plant carries water from the roots to the leaves?',
            options: ['Flowers', 'Fruits', 'Stem', 'Roots'],
            correctAnswerIndex: 2,
            explanation: 'The stem acts like a pipe, carrying water up to the leaves.'
          },
          {
            id: 'q4',
            text: 'True or False: The flower helps the plant to reproduce.',
            options: ['True', 'False'],
            correctAnswerIndex: 0,
            explanation: 'True. Flowers produce seeds which grow into new plants.'
          },
          {
            id: 'q5',
            text: 'What part of the plant protects the seeds?',
            options: ['Stem', 'Fruit', 'Leaf', 'Root'],
            correctAnswerIndex: 1,
            explanation: 'The fruit develops around the seeds to protect them.'
          }
        ]
      }
    ]
  },
  {
    id: 'social-studies',
    title: 'Social Studies',
    icon: Globe,
    color: 'bg-orange-500',
    topics: [
      {
        id: 'ss-physical-features',
        title: 'Physical Features of Kenya',
        grade: 4,
        term: 1,
        description: 'Explore the natural landscapes of our country.',
        content: (
            <div className="space-y-4 text-gray-800">
              <p>Physical features are natural things we see on the surface of the earth.</p>
              <ul className="list-disc pl-5 space-y-2">
                <li><strong>Mountains:</strong> High, steep areas of land. Example: <em>Mt. Kenya</em> (the highest mountain in Kenya).</li>
                <li><strong>Lakes:</strong> Large bodies of water surrounded by land. Example: <em>Lake Victoria</em>.</li>
                <li><strong>Rivers:</strong> Flowing bodies of water. Example: <em>River Tana</em> (the longest river in Kenya).</li>
                <li><strong>Valleys:</strong> Low areas between hills or mountains. Example: <em>The Great Rift Valley</em>.</li>
              </ul>
              <div className="bg-orange-50 p-4 rounded-lg border border-orange-100">
                <p className="font-semibold text-orange-800">Did you know?</p>
                <p>Mt. Kenya is so high that it has snow at the top, even though Kenya is a warm country near the equator!</p>
              </div>
            </div>
        ),
        quiz: [
          {
            id: 'q1',
            text: 'What is the highest mountain in Kenya?',
            options: ['Mt. Kilimanjaro', 'Mt. Elgon', 'Mt. Kenya', 'Mt. Longonot'],
            correctAnswerIndex: 2,
            explanation: 'Mt. Kenya is the highest mountain in Kenya.'
          },
          {
            id: 'q2',
            text: 'Which of these is a large body of water surrounded by land?',
            options: ['River', 'Lake', 'Valley', 'Mountain'],
            correctAnswerIndex: 1,
            explanation: 'A lake is a large body of water surrounded by land.'
          },
          {
            id: 'q3',
            text: 'What is the longest river in Kenya?',
            options: ['River Athi', 'River Tana', 'River Nzoia', 'River Yala'],
            correctAnswerIndex: 1,
            explanation: 'River Tana is the longest river in Kenya.'
          },
          {
            id: 'q4',
            text: 'True or False: A valley is a high, steep area of land.',
            options: ['True', 'False'],
            correctAnswerIndex: 1,
            explanation: 'False. A valley is a low area between hills or mountains.'
          },
          {
            id: 'q5',
            text: 'Which famous valley passes through Kenya?',
            options: ['The Nile Valley', 'The Great Rift Valley', 'Death Valley', 'The Amazon Valley'],
            correctAnswerIndex: 1,
            explanation: 'The Great Rift Valley passes through Kenya.'
          }
        ]
      }
    ]
  }
];
