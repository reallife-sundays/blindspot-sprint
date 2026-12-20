const STARTERS = [
  {
    "version": 1,
    "title": "German · First steps",
    "cards": [
      {
        "topic": "haben & sein",
        "prompt": "Complete: Ich ___ zwei Brüder. (haben)",
        "answers": [
          "habe"
        ],
        "note": "ich habe, du hast, er/sie/es hat"
      },
      {
        "topic": "haben & sein",
        "prompt": "Complete: Wir ___ müde. (sein)",
        "answers": [
          "sind"
        ],
        "note": "ich bin, du bist, er/sie/es ist, wir sind"
      },
      {
        "topic": "Numbers 1–30",
        "prompt": "Write 12 in German.",
        "answers": [
          "zwölf"
        ],
        "note": "The vowel is ö."
      },
      {
        "topic": "Numbers 1–30",
        "prompt": "Write 27 in German.",
        "answers": [
          "siebenundzwanzig"
        ],
        "note": "Say the ones first: sieben-und-zwanzig."
      },
      {
        "topic": "Alphabet",
        "prompt": "Which German letter is pronounced like English ‘vay’? Type the letter.",
        "answers": [
          "w"
        ],
        "note": "German W is called ‘Weh’."
      },
      {
        "topic": "Alphabet",
        "prompt": "What letter is known as Eszett? Type the character or its name.",
        "answers": [
          "ß",
          "Eszett",
          "scharfes S"
        ],
        "note": "Its name is Eszett or scharfes S."
      },
      {
        "topic": "Days",
        "prompt": "Write ‘Tuesday’ in German.",
        "answers": [
          "Dienstag"
        ],
        "note": "Don’t mix it up with Donnerstag (Thursday)."
      },
      {
        "topic": "Days",
        "prompt": "Write ‘Thursday’ in German.",
        "answers": [
          "Donnerstag"
        ],
        "note": "Dienstag is Tuesday; Donnerstag is Thursday."
      },
      {
        "topic": "Months",
        "prompt": "Write ‘March’ in German.",
        "answers": [
          "März"
        ],
        "note": "The vowel is ä."
      },
      {
        "topic": "Months",
        "prompt": "Write ‘May’ in German.",
        "answers": [
          "Mai"
        ],
        "note": "It ends in i."
      },
      {
        "topic": "Greetings",
        "prompt": "How do you say ‘Good evening’ in German?",
        "answers": [
          "Guten Abend"
        ],
        "note": "Use Guten Abend when greeting someone."
      },
      {
        "topic": "Greetings",
        "prompt": "How do you say ‘See you later’?",
        "answers": [
          "Bis später"
        ],
        "note": "Bis bald is closer to ‘See you soon’."
      },
      {
        "topic": "Classroom instructions",
        "prompt": "Translate ‘Schlagt die Bücher auf!’",
        "answers": [
          "Open your books",
          "Open the books"
        ],
        "note": "aufschlagen = to open a book at a page."
      },
      {
        "topic": "Classroom instructions",
        "prompt": "Translate ‘Setzt euch!’",
        "answers": [
          "Sit down",
          "Take a seat"
        ],
        "note": "This is addressed to more than one student."
      },
      {
        "topic": "Languages",
        "prompt": "Write ‘French’ (the language) in German.",
        "answers": [
          "Französisch"
        ],
        "note": "Names of languages are capitalized as nouns."
      },
      {
        "topic": "Languages",
        "prompt": "Write ‘English’ (the language) in German.",
        "answers": [
          "Englisch"
        ],
        "note": "It ends in -isch."
      },
      {
        "topic": "heißen, kommen, sprechen, wohnen",
        "prompt": "Complete: Ich ___ aus Irland. (kommen)",
        "answers": [
          "komme"
        ],
        "note": "Use ich komme, du kommst, er/sie kommt."
      },
      {
        "topic": "heißen, kommen, sprechen, wohnen",
        "prompt": "Complete: Wo ___ du? (wohnen)",
        "answers": [
          "wohnst"
        ],
        "note": "Du usually takes -st."
      },
      {
        "topic": "heißen, kommen, sprechen, wohnen",
        "prompt": "Complete: Ich ___ Anna. (heißen)",
        "answers": [
          "heiße"
        ],
        "note": "You can also introduce yourself with Ich bin Anna."
      },
      {
        "topic": "heißen, kommen, sprechen, wohnen",
        "prompt": "Complete: Er ___ Deutsch. (sprechen)",
        "answers": [
          "spricht"
        ],
        "note": "The singular stem changes in du sprichst and er spricht."
      },
      {
        "topic": "Written piece",
        "prompt": "Write four German sentences: give a name, say where you come from, where you live and which language you speak. Invent the details.",
        "answers": [
          "Ich heiße Alex. Ich komme aus Irland. Ich wohne in Cork. Ich spreche Englisch."
        ],
        "note": "Give yourself credit if all four facts are clear, the verbs agree with ich and nouns are capitalized.",
        "mode": "rubric"
      }
    ]
  },
  {
    "version": 1,
    "title": "Science · Core concepts",
    "cards": [
      {
        "topic": "Investigations",
        "prompt": "What is the factor you deliberately change in an investigation called?",
        "answers": [
          "independent variable",
          "the independent variable"
        ],
        "note": "The dependent variable is what you measure."
      },
      {
        "topic": "Investigations",
        "prompt": "What is the factor you measure called?",
        "answers": [
          "dependent variable",
          "the dependent variable"
        ],
        "note": "This is the outcome."
      },
      {
        "topic": "Lab safety",
        "prompt": "On a chemical label, what does the flame pictogram mean?",
        "answers": [
          "flammable",
          "flammability",
          "fire hazard"
        ],
        "note": "It can signal flammable substances among other fire hazards."
      },
      {
        "topic": "Lab safety",
        "prompt": "What should you put on before a practical where liquid could splash into your eyes?",
        "answers": [
          "goggles",
          "safety goggles",
          "protective goggles",
          "safety glasses"
        ],
        "note": "Wear appropriate eye protection."
      },
      {
        "topic": "Cells",
        "prompt": "Which cell structure controls what enters or leaves the cell?",
        "answers": [
          "cell membrane",
          "the cell membrane",
          "plasma membrane"
        ],
        "note": "The membrane regulates movement in and out."
      },
      {
        "topic": "Cells",
        "prompt": "Which structures carry out photosynthesis in plant cells?",
        "answers": [
          "chloroplasts",
          "chloroplast"
        ],
        "note": "Chloroplasts contain chlorophyll."
      },
      {
        "topic": "Microscopes",
        "prompt": "What do you call the lens closest to the specimen?",
        "answers": [
          "objective",
          "objective lens",
          "the objective lens"
        ],
        "note": "The eyepiece is closest to your eye."
      },
      {
        "topic": "Measurement",
        "prompt": "A 45 g block occupies 15 cm³. What is its density in g/cm³? Type the number only.",
        "answers": [
          "3"
        ],
        "note": "Density = mass ÷ volume = 45 ÷ 15."
      },
      {
        "topic": "Measurement",
        "prompt": "What quantity does a balance measure?",
        "answers": [
          "mass"
        ],
        "note": "Grams are a unit of mass."
      },
      {
        "topic": "States of matter",
        "prompt": "Name the change of state from gas to liquid.",
        "answers": [
          "condensation"
        ],
        "note": "Condensation forms a liquid from a gas."
      },
      {
        "topic": "Mixtures",
        "prompt": "In sugar water, what is the solute?",
        "answers": [
          "sugar",
          "the sugar"
        ],
        "note": "A solute is dissolved in a solvent."
      },
      {
        "topic": "Separation",
        "prompt": "Which method separates insoluble sand from water using filter paper?",
        "answers": [
          "filtration",
          "filtering"
        ],
        "note": "The sand remains as residue."
      },
      {
        "topic": "Separation",
        "prompt": "Which method can separate soluble inks into different dyes on paper?",
        "answers": [
          "chromatography",
          "paper chromatography"
        ],
        "note": "Different dyes move different distances with the solvent."
      }
    ]
  }
];
