// Textes du site. Les questions, les calculs et les sources viennent de content/questions.json.
const PRO = (a, b, c, d, e, f, g, h, i) => [a, ['#ffd84a', b], c, ['#b4f7a1', d], e, ['#ffb0e6', f], g, ['#ffa873', h], i];
const T = {
  en: {
    navHow: 'The score', navGet: 'Get the app', other: 'Français',
    hint: 'No searching. Slide the ruler and trust your nose.', slide: 'Your guess', lock: 'Lock it in', next: 'Next question', app: 'Get the app',
    said: (answer, guess) => `The answer is ${answer}. You said ${guess}.`, source: 'Source: ',
    levels: ['On the nose', 'So close', 'Not bad', 'A bit off', 'Lost in space'],
    scaleT: 'The further off, the longer the nose',
    scaleB: 'Your score is how many times off you are. At 2×, you guessed double or half the real number. A perfect nose is 1×.',
    dayT: 'Two minutes, once a day',
    dayB: 'Three new questions every day, 40 seconds each. Then the math, the sources and one score to keep or share.',
    shots: ['Guess', 'See how far off', 'Get your score'],
    topicsT: 'Everything has a number',
    tiles: [
      ['Space', 'How many Moons side by side would reach from Earth to the Moon?'],
      ['Food', 'How many cocoa beans make 1 kg of chocolate?'],
      ['Human body', 'How many hairs does a person lose in a year?'],
      ['Nature and animals', 'How many eggs can a queen bee lay in a day?'],
      ['Everyday objects', 'How many parts are in a piano?'],
      ['Cities and landmarks', 'How many stair steps would take you as high as Kilimanjaro?'],
      ['Time', 'How many minutes did the shortest war in history last?'],
      ['Sports and culture', 'How many laps of a 400 meter track make a marathon?'],
    ],
    proT: 'Twice the quizzes',
    proB: PRO('Play ', 'twice the quizzes', ' every day, catch up on ', 'missed days', ', see your ', 'stats by topic', ' and wear ', '7 icons', '.'),
    proP: 'In the US, Pro is $19.99 a year or $2.99 a month. The daily game stays free.',
    endT: 'Got a nose for it?',
    endB: 'Free, with no ads and no account needed. For iPhone with iOS 16.4 or later, in 7 languages.',
    store: 'Get it on the App Store', soon: 'Coming soon to the App Store', support: 'Support', privacy: 'Privacy', terms: 'Terms',
  },
  fr: {
    navHow: 'Le score', navGet: 'Télécharger', other: 'English',
    hint: 'Sans chercher. Fais glisser la règle et suis ton nez.', slide: 'Ta réponse', lock: 'Valider', next: 'Question suivante', app: 'Télécharger',
    said: (answer, guess) => `La réponse est ${answer}. Tu as dit ${guess}.`, source: 'Source : ',
    levels: ['En plein nez', 'Tout près', 'Pas mal', 'Un peu loin', 'Perdu dans l’espace'],
    scaleT: 'Plus tu te trompes, plus le nez s’allonge',
    scaleB: 'Ton score dit de combien de fois tu t’es trompé. À 2×, tu as dit le double ou la moitié du vrai nombre. Un nez parfait, c’est 1×.',
    dayT: 'Deux minutes par jour',
    dayB: 'Trois nouvelles questions chaque jour, 40 secondes chacune. Puis le calcul, les sources et un score à garder ou à partager.',
    shots: ['Devine', 'Vois ton erreur', 'Découvre ton score'],
    topicsT: 'Tout a un nombre',
    tiles: [
      ['Espace', 'Combien de Lunes côte à côte iraient de la Terre à la Lune ?'],
      ['Nourriture', 'Combien de fèves de cacao pour 1 kg de chocolat ?'],
      ['Corps humain', 'Combien de cheveux perd-on en un an ?'],
      ['Nature et animaux', 'Combien d’œufs une reine des abeilles pond-elle par jour ?'],
      ['Objets du quotidien', 'Combien de pièces y a-t-il dans un piano ?'],
      ['Villes et monuments', 'Combien de marches pour monter aussi haut que le Kilimandjaro ?'],
      ['Temps', 'Combien de minutes a duré la guerre la plus courte de l’histoire ?'],
      ['Sport et culture', 'Combien de tours de piste de 400 mètres font un marathon ?'],
    ],
    proT: 'Deux fois plus de quiz',
    proB: PRO('Joue ', 'deux fois plus de quiz', ' chaque jour, rattrape les ', 'jours manqués', ', vois tes ', 'stats par thème', ' et porte ', '7 icônes', '.'),
    proP: 'En France, Pro coûte 22,99 € par an ou 2,99 € par mois. Le jeu du jour reste gratuit.',
    endT: 'T’as du nez ?',
    endB: 'Gratuit, sans publicité et sans compte obligatoire. Pour iPhone avec iOS 16.4 ou plus récent, en 7 langues.',
    store: 'Télécharger sur l’App Store', soon: 'Bientôt sur l’App Store', support: 'Aide', privacy: 'Confidentialité', terms: 'Conditions',
  },
};
// Fond et grand symbole des tuiles, comme dans l'appli.
const TILE = [['#ddbbff', 'km'], ['#ffa873', 'kg'], ['#ffb0e6', 'bpm'], ['#b4f7a1', 'cm'], ['#a3ccff', 'L'], ['#ffd84a', 'm'], ['#ff9a94', 's'], ['#ffffff', 'pts']];
const Q = [
  {
    answer: 40000, skin: '#ffc933', source: ['PBS Nature', 'https://www.pbs.org/wnet/nature/animal-guide-honeybee/499'],
    en: ['How many bees weigh as much as a 4 kg cat?', 'bees', [['One worker bee', '100 mg'], ['The cat, in milligrams', '4,000,000 mg'], ['4,000,000 divided by 100', '40,000 bees']]],
    fr: ['Combien d’abeilles faut-il pour peser autant qu’un chat de 4 kg ?', 'abeilles', [['Une abeille ouvrière', '100 mg'], ['Le chat, en milligrammes', '4 000 000 mg'], ['4 000 000 divisé par 100', '40 000 abeilles']]],
  },
  {
    answer: 1609, skin: '#ff7671', source: ['San Diego Zoo', 'https://animals.sandiegozoo.org/animals/giraffe'],
    en: ['How many giraffes would you stack to reach the top of Everest?', 'giraffes', [['Everest', '8,848.86 m'], ['A tall male giraffe', '5.5 m'], ['8,848.86 divided by 5.5', '1,609 giraffes']]],
    fr: ['Combien de girafes faut-il empiler pour atteindre le sommet de l’Everest ?', 'girafes', [['L’Everest', '8 848,86 m'], ['Un grand mâle', '5,5 m'], ['8 848,86 divisé par 5,5', '1 609 girafes']]],
  },
  {
    answer: 42600, skin: '#56aef2', source: ['Rice Hearth', 'https://ricehearth.com/size-of-rice-grain/'],
    en: ['How many grains of rice are in a 1 kg bag?', 'grains', [['One dry grain', '20 to 27 mg'], ['The middle', '23.5 mg'], ['1,000,000 mg divided by 23.5', '42,600 grains']]],
    fr: ['Combien de grains de riz y a-t-il dans un paquet de 1 kg ?', 'grains', [['Un grain sec', '20 à 27 mg'], ['Le milieu', '23,5 mg'], ['1 000 000 mg divisé par 23,5', '42 600 grains']]],
  },
];
