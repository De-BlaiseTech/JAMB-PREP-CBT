// JAMB Prep Study Centre content seed.
// Topic outlines are concise learning guides, not a substitute for the current official JAMB syllabus.
// Course combinations are common guidance only; institution-specific requirements must be checked in the current JAMB IBASS/Brochure.
export const CURRICULUM = {
  "Mathematics": [
    [
      "Number bases",
      "Convert numbers between bases; perform arithmetic in different bases.",
      "A base-b number uses digits 0 to b−1. Expand each digit by its positional power. To convert decimal to another base, repeatedly divide by the new base and read remainders upward.",
      "Place value: (dₙ…d₁d₀)ᵦ = Σdᵢbⁱ. Remember: valid digits are always less than the base."
    ],
    [
      "Fractions, decimals and percentages",
      "Solve problems involving fractions, decimals, ratios, rates and percentages.",
      "Convert fractions to decimals by division. A percentage is a fraction with denominator 100. Use equivalent ratios to compare quantities.",
      "Percentage = (part ÷ whole) × 100%. Percentage change = (change ÷ original) × 100%."
    ],
    [
      "Indices and logarithms",
      "Apply laws of indices and logarithms to simplify expressions and solve equations.",
      "For non-zero a: multiply like bases by adding powers; divide by subtracting powers; a⁰=1; a⁻ⁿ=1/aⁿ. Logarithms reverse exponentiation.",
      "aᵐ×aⁿ=aᵐ⁺ⁿ; aᵐ/aⁿ=aᵐ⁻ⁿ; (aᵐ)ⁿ=aᵐⁿ; logₐ(xy)=logₐx+logₐy."
    ],
    [
      "Algebraic expressions and equations",
      "Simplify expressions, factorise, solve linear and quadratic equations and inequalities.",
      "Collect like terms before simplifying. Factorise by taking out common factors or using identities. For quadratics, try factorisation or the quadratic formula.",
      "Quadratic formula: x=[−b±√(b²−4ac)]/(2a). Discriminant Δ=b²−4ac."
    ],
    [
      "Geometry and mensuration",
      "Use angle properties, polygons, circles, perimeter, area, surface area and volume.",
      "Angles on a straight line total 180°; around a point total 360°. Identify the correct solid or plane shape before selecting a formula.",
      "Triangle area=½bh; circle area=πr²; circumference=2πr; cylinder volume=πr²h; prism volume=base area×length."
    ],
    [
      "Statistics and probability",
      "Interpret tables, charts and averages; calculate simple probabilities.",
      "Mean is total divided by count. Median is the middle ordered value. Mode is most frequent. Probability assumes equally likely outcomes unless stated.",
      "P(E)=number of favourable outcomes ÷ total possible outcomes. Range=max−min."
    ]
  ],
  "Use of English": [
    [
      "Comprehension",
      "Identify main ideas, supporting details, inference, tone, purpose and the meaning of words in context.",
      "Read the passage for its central message first. Return to the relevant sentence for detail questions. Choose the option supported by the passage, not outside assumptions.",
      "Distinguish stated information from inference. Tone describes the writer’s attitude; purpose describes why the passage was written."
    ],
    [
      "Lexis and structure",
      "Use vocabulary accurately, identify synonyms and antonyms in context, and understand idioms and collocations.",
      "The surrounding sentence determines the intended meaning. Replace a word with each option and check grammar and meaning. Idioms should be interpreted as expressions, not word-for-word.",
      "Collocation: words that naturally occur together. Register: level of formality suited to a context."
    ],
    [
      "Grammar and sentence interpretation",
      "Recognise parts of speech, concord, tense, clauses, phrases and correct sentence patterns.",
      "A subject and its verb must agree in number and person. Keep tense consistent unless the meaning requires a change. Identify the main verb to locate the clause structure.",
      "Concord = grammatical agreement. A clause contains a subject and a finite verb; a phrase does not."
    ],
    [
      "Oral English",
      "Recognise vowel and consonant sounds, syllable stress, rhyme and intonation.",
      "Focus on sounds rather than spelling. A syllable is a beat in a word; stress is the prominence given to one syllable. Intonation is the rise and fall of the voice.",
      "Phonetics studies speech sounds. Minimal pairs differ in one sound and have different meanings."
    ]
  ],
  "Physics": [
    [
      "Measurement and units",
      "Use SI units, measuring instruments, dimensions, accuracy and significant figures.",
      "Every physical quantity is expressed as a numerical magnitude and a unit. Convert prefixes carefully and distinguish precision from accuracy.",
      "Common SI base units: metre (m), kilogram (kg), second (s), ampere (A), kelvin (K)."
    ],
    [
      "Motion",
      "Interpret distance, displacement, speed, velocity and acceleration; use motion graphs and equations.",
      "Speed is scalar; velocity is vector. Acceleration is the rate of change of velocity. The gradient of a displacement-time graph is velocity.",
      "v=u+at; s=ut+½at²; v²=u²+2as; average speed=total distance/total time."
    ],
    [
      "Forces and equilibrium",
      "Apply Newton’s laws, resolve forces and analyse moments and equilibrium.",
      "A resultant force changes motion. For equilibrium, the net force and net moment are zero. Draw a clear force diagram before calculating.",
      "F=ma; weight W=mg; moment=force×perpendicular distance from pivot."
    ],
    [
      "Work, energy and power",
      "Calculate work, kinetic and potential energy, efficiency and power.",
      "Work is done when a force causes displacement in its direction. Energy is conserved in an isolated system, though it may be transferred between forms.",
      "Work=Fs (parallel force); KE=½mv²; GPE=mgh; power=work/time."
    ],
    [
      "Waves and optics",
      "Explain wave properties, sound, reflection, refraction and image formation.",
      "Frequency is waves per second; wavelength is distance between successive points in phase. Refraction occurs when wave speed changes across a boundary.",
      "v=fλ; refractive index n=sin i/sin r; wave period T=1/f."
    ]
  ],
  "Chemistry": [
    [
      "Atomic structure and periodicity",
      "Describe protons, neutrons, electrons, isotopes, electronic configuration and periodic trends.",
      "Atomic number is proton number; mass number is protons plus neutrons. Atoms are neutral when proton and electron numbers are equal.",
      "Neutrons=mass number−atomic number. Isotopes have the same proton number but different neutron numbers."
    ],
    [
      "Chemical bonding",
      "Explain ionic, covalent and metallic bonding and relate bonding to properties.",
      "Ionic bonding involves electron transfer and electrostatic attraction between ions. Covalent bonding involves shared electron pairs. Metallic bonding involves positive ions and delocalised electrons.",
      "Valency describes combining capacity. Lewis structures show valence electrons and shared pairs."
    ],
    [
      "Mole concept and stoichiometry",
      "Calculate relative masses, moles, reacting masses, empirical formulae and gas volumes.",
      "Balance the chemical equation first. Convert known quantities to moles, use the mole ratio, then convert to the requested unit.",
      "n=m/M; concentration=c=n/V; at room conditions use the molar gas volume specified by the question."
    ],
    [
      "Acids, bases and salts",
      "Classify acids and bases, interpret pH, prepare salts and write neutralisation equations.",
      "Acids produce H⁺ in aqueous solution; alkalis produce OH⁻. Neutralisation forms salt and water for typical acid-base reactions.",
      "pH=−log₁₀[H⁺]. Acid + base → salt + water."
    ],
    [
      "Rates and chemical equilibrium",
      "Explain collision theory, factors affecting reaction rate and Le Chatelier’s principle.",
      "A reaction is faster when effective collisions occur more frequently. A catalyst provides an alternative pathway with lower activation energy.",
      "Rate is change in concentration ÷ time. Equilibrium shifts to oppose an imposed change."
    ]
  ],
  "Biology": [
    [
      "Cell structure and organisation",
      "Identify cell structures and explain their functions in plant and animal cells.",
      "The cell is the basic unit of life. The nucleus contains genetic material; the membrane regulates exchange; mitochondria release usable energy through respiration.",
      "Cell → tissue → organ → system → organism. Plant cells typically have a cellulose cell wall, chloroplasts and a large vacuole."
    ],
    [
      "Nutrition",
      "Explain autotrophic and heterotrophic nutrition, photosynthesis, digestion and balanced diets.",
      "Photosynthesis uses light energy to make glucose. Digestion breaks large insoluble food molecules into smaller soluble molecules for absorption.",
      "Photosynthesis: carbon dioxide + water → glucose + oxygen (light and chlorophyll)."
    ],
    [
      "Transport systems",
      "Describe transport in plants and animals, including blood, heart, xylem and phloem.",
      "Xylem transports water and mineral salts mainly upward. Phloem translocates manufactured food. Blood transports gases, nutrients, wastes and other substances.",
      "Arteries carry blood away from the heart; veins carry blood towards it; capillaries allow exchange."
    ],
    [
      "Respiration and excretion",
      "Compare aerobic and anaerobic respiration and explain removal of metabolic wastes.",
      "Aerobic respiration uses oxygen and releases more energy per glucose molecule than anaerobic respiration. Excretion removes metabolic waste, not undigested food.",
      "Aerobic: glucose + oxygen → carbon dioxide + water + energy."
    ],
    [
      "Ecology and adaptation",
      "Interpret food chains, food webs, energy flow, population relationships and environmental conservation.",
      "Energy flows through trophic levels and is lost at each transfer. Organisms show structural, behavioural or physiological adaptations to their environments.",
      "Producer → primary consumer → secondary consumer. A food web links multiple food chains."
    ]
  ],
  "Economics": [
    ["Basic economic concepts", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Demand and supply", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Production and costs", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Market structures", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["National income, money and inflation", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Public finance and international trade", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],
  "Government": [
    ["Constitution and rule of law", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Organs and systems of government", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Political parties and elections", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Nigerian political development", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Public administration", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["International relations", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],
  "Literature in English": [
    ["Literary genres and conventions", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Literary devices and figurative language", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Prose, plot and characterization", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Drama and dramatic techniques", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Poetry: form, sound and imagery", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Unseen passage analysis", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],
  "Agricultural Science": [
    ["Agricultural ecology and soil", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Crop production and protection", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Animal production and health", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Soil fertility and conservation", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Farm management and records", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Agricultural technology and extension", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],
  "Geography": [
    ["Map reading and interpretation", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Weather and climate", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Earth structure and landforms", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Population and settlement", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Economic geography", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Nigeria and regional geography", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],
  "Commerce": [
    ["Trade and auxiliaries to trade", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Business ownership and organization", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Business finance and banking", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Marketing and distribution", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Commercial documents and consumer protection", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Business management", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],
  "Financial Accounting": [
    ["Accounting principles and source documents", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Double-entry bookkeeping", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Trial balance and errors", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Financial statements and adjustments", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Bank reconciliation and control accounts", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Partnership and company accounts", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],
  "Civic Education": [
    ["Citizenship, rights and responsibilities", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Democracy and rule of law", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Human rights and civic values", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Corruption and public service ethics", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Peace, security and national integration", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
    ["Environment and sustainable development", "Study the key terms, principles, applications and common examination question patterns for this topic.", "Review definitions, examples and relevant Nigerian context; practise applying the concept to unfamiliar questions.", "Check the current official JAMB syllabus for the complete topic requirements."],
  ],

  // Additional subject guides ensure every subject in the selector has local material.
  "History": [["Pre-colonial Nigerian societies", "Compare political, economic and social organisation in major Nigerian societies before colonial rule.", "Study the Hausa city-states, Kanem-Borno, Oyo, Benin, Igbo communities and the Niger Delta with attention to leadership, trade and social organisation.", "Compare centralised and decentralised political systems."], ["Trans-Saharan and trans-Atlantic trade", "Explain the causes, routes and effects of long-distance trade in West Africa.", "Trade connected West Africa with North Africa, Europe and the Americas; it affected states, labour systems, religion and wealth.", "Track commodities, routes, participants and consequences."], ["Jihad and nineteenth-century reforms", "Examine the Sokoto Jihad and other nineteenth-century political changes.", "The Sokoto Jihad reshaped political authority and Islamic scholarship across parts of the region.", "Study causes, key figures, outcomes and administrative changes."], ["British conquest and colonial administration", "Explain the methods of British expansion and forms of colonial rule.", "Colonial expansion used treaties, force and administrative restructuring; indirect rule relied on existing authorities where possible.", "Compare direct and indirect rule and their effects."], ["Nationalism and independence", "Trace the growth of Nigerian nationalism and the struggle for self-government.", "Newspapers, educated elites, associations, political parties and constitutional reforms contributed to the independence process.", "Revise key nationalists, organisations and constitutional milestones."]],
  "Arabic": [["Arabic alphabet and writing", "Recognise Arabic letters, their forms and joining patterns.", "Arabic is written from right to left. Many letters change shape depending on whether they occur at the beginning, middle or end of a word.", "Practise letter recognition, joining and short-vowel marks."], ["Parts of speech", "Identify nouns, verbs and particles in simple Arabic sentences.", "A noun names a person, place or thing; a verb expresses an action or state; particles connect or modify words.", "Ism = noun; fi‘l = verb; harf = particle."], ["Gender and number", "Distinguish masculine and feminine forms and singular, dual and plural nouns.", "Arabic nouns and adjectives commonly agree in gender and number. The dual commonly uses ـانِ or ـيْنِ depending on grammatical position.", "Check agreement between noun and adjective."], ["Pronouns and demonstratives", "Use personal, attached and demonstrative pronouns correctly.", "Pronouns may be independent or attached to nouns and verbs. Demonstratives include هذا and هذه.", "هذا = this (masculine); هذه = this (feminine)."], ["Sentence construction", "Read and form nominal and verbal sentences.", "A nominal sentence commonly begins with a noun; a verbal sentence commonly begins with a verb.", "Nominal: مبتدأ + خبر. Verbal: فعل + فاعل."]],
  "Art": [["Elements of art", "Identify line, shape, form, colour, texture, space and value.", "The elements are the basic visual components used to create and analyse artworks.", "Hue means colour family; value means lightness or darkness."], ["Principles of design", "Explain balance, rhythm, emphasis, unity, proportion and variety.", "Principles describe how elements are organised to create visual order and meaning.", "Balance may be symmetrical, asymmetrical or radial."], ["Drawing and composition", "Apply observation, proportion, perspective and composition.", "A composition arranges visual elements within a defined space. Perspective helps represent depth.", "Foreground, middle ground and background create depth."], ["Art history and traditions", "Recognise major Nigerian and African art traditions and materials.", "Nok terracotta, Ife naturalistic sculpture and Benin court art are important Nigerian traditions.", "Study context, material, function and distinguishing features."], ["Art media and techniques", "Compare painting, sculpture, printmaking, textiles and ceramics.", "Each medium uses specific materials, tools and processes; safe handling and preparation affect results.", "Examples: modelling clay, relief printing, weaving and pigment painting."]],
  "Christian Religious Studies": [["Creation and the fall", "Study the creation accounts, human responsibility and disobedience.", "Genesis presents God as creator and humanity as responsible for caring for creation.", "Know the sequence and key lessons of Genesis 1–3."], ["Covenant and leadership", "Examine God's covenant with Abraham, Moses and Israel's leaders.", "Covenants establish relationships and responsibilities; biblical leaders are assessed through obedience and justice.", "Revise Abraham, Moses, Joshua, Samuel and David."], ["Prophets and prophetic messages", "Explain the roles and messages of selected Old Testament prophets.", "Prophets called people to faithfulness, justice, repentance and concern for the vulnerable.", "Distinguish major themes and historical settings."], ["Life and teaching of Jesus", "Study the birth, ministry, miracles, parables, death and resurrection of Jesus.", "The Gospels present Jesus' teaching on God's kingdom, love, forgiveness and discipleship.", "Compare parallel Gospel accounts carefully."], ["Early Church and Christian living", "Trace the growth of the early Church and the teachings of the apostles.", "Acts describes the spread of the Christian message; the epistles address faith, unity and conduct.", "Study Pentecost, Paul's missions and Christian virtues."]],
  "French": [["Alphabet, sounds and greetings", "Recognise French sounds, accents and common greetings.", "French pronunciation includes nasal vowels and silent final consonants; accents can change pronunciation or meaning.", "Bonjour = good morning/hello; merci = thank you."], ["Articles, nouns and adjectives", "Use definite and indefinite articles and make adjectives agree.", "Nouns have grammatical gender; articles and most adjectives agree in gender and number.", "le/la/les; un/une/des."], ["Present tense verbs", "Conjugate common regular and irregular verbs in the present tense.", "Regular -er, -ir and -re verbs follow patterns; être, avoir, aller and faire are irregular.", "Je suis, j'ai, je vais, je fais."], ["Sentence structure and questions", "Form statements, negatives and questions.", "A basic French sentence commonly follows subject + verb + complement. Negation often uses ne…pas.", "Est-ce que…? and inversion can form questions."], ["Reading comprehension and vocabulary", "Understand short passages, notices, dialogues and everyday vocabulary.", "Use context, cognates and grammatical clues to infer meaning without translating every word.", "Practise family, school, food, travel and time vocabulary."]],
  "Hausa": [["Hausa sounds and writing", "Recognise Hausa letters, pronunciation and common spelling conventions.", "Hausa uses a Latin-based orthography; hooked consonants such as ɓ, ɗ and ƙ represent distinct sounds.", "Practise contrasts between b/ɓ, d/ɗ and k/ƙ."], ["Parts of speech", "Identify nouns, pronouns, verbs, adjectives and particles.", "Words perform different grammatical functions; word order and context help identify them.", "Build a vocabulary list with example sentences."], ["Nouns and number", "Study noun classes, gender distinctions and plural formation.", "Hausa plural formation uses several patterns, so forms should be learned with examples.", "Do not assume every noun forms its plural in the same way."], ["Tenses and sentence patterns", "Recognise present, past and future meanings in simple sentences.", "Hausa uses verb forms and particles to express tense, aspect and mood.", "Practise translating short sentences in context."], ["Oral literature and culture", "Study proverbs, folktales, poetry and cultural expression.", "Oral literature preserves values, history, humour and community knowledge.", "Identify speaker, lesson, imagery and cultural context."]],
  "Home Economics": [["Food and nutrition", "Explain nutrients, balanced diets and food groups.", "Carbohydrates and fats provide energy; proteins support growth and repair; vitamins and minerals regulate body processes.", "A balanced diet supplies required nutrients in suitable proportions."], ["Food preparation and preservation", "Apply hygienic preparation, cooking and storage methods.", "Heat, moisture control, refrigeration, drying and fermentation can slow food spoilage.", "Prevent cross-contamination; store perishable foods safely."], ["Clothing and textiles", "Identify fibres, fabrics, stitches and garment-care methods.", "Fibres may be natural or manufactured; fabric properties influence comfort, durability and care.", "Examples: cotton, wool, silk, polyester and nylon."], ["Family resource management", "Explain budgeting, time management and wise use of household resources.", "Resources include money, time, energy, skills and household facilities.", "A budget estimates income and planned expenditure."], ["Child development and family living", "Describe stages of child development, family roles and relationships.", "Development includes physical, cognitive, social and emotional dimensions.", "Provide age-appropriate care, safety and stimulation."]],
  "Igbo": [["Igbo sounds and orthography", "Recognise vowel sounds, consonants, tone marks and standard spelling.", "Igbo is tonal; tone can distinguish meanings. Standard orthography uses digraphs and underdots for some sounds.", "Pay attention to tone and vowel quality."], ["Parts of speech and sentence patterns", "Identify nouns, verbs, pronouns, adjectives and particles.", "Word order and grammatical markers show relationships within a sentence.", "Practise forming clear subject–verb–object sentences."], ["Nouns, number and pronouns", "Study noun meanings, plural expressions and personal pronouns.", "Plural meaning may be expressed through context, quantifiers or lexical forms.", "Learn pronouns in singular and plural forms."], ["Proverbs and idioms", "Interpret Igbo proverbs, idiomatic expressions and figurative meanings.", "Proverbs communicate experience and moral lessons through concise imagery.", "Explain both literal wording and intended meaning."], ["Oral literature and culture", "Study folktales, songs, drama, festivals and cultural values.", "Oral forms transmit history, social norms, identity and community knowledge.", "Identify theme, characters, setting and lesson."]],
  "Islamic Religious Studies": [["Revelation and compilation of the Qur'an", "Explain the nature of revelation and the preservation of the Qur'an.", "The Qur'an was revealed to Prophet Muhammad over a period of years and preserved through memorisation and written records.", "Study the meaning of wahy and the stages of compilation."], ["Hadith and Sunnah", "Explain the authority, types and importance of Hadith.", "Hadith reports the sayings, actions and approvals of Prophet Muhammad; Sunnah is his normative example.", "Know the basic terms isnad and matn."], ["Tawhid and articles of faith", "Explain belief in Allah, angels, revealed books, messengers, the Last Day and destiny.", "Tawhid is the oneness of Allah and is central to Islamic belief.", "Connect each article of faith with its meaning."], ["Pillars of Islam and worship", "Study Shahadah, Salah, Zakah, Sawm and Hajj.", "The five pillars structure Muslim belief and practice; each has conditions and spiritual purposes.", "Revise requirements and significance of each pillar."], ["Prophets, Islamic history and morality", "Study selected prophets, the Prophet's life and Islamic ethical conduct.", "Islamic history examines the early Muslim community, migration, leadership and the spread of Islam.", "Focus on chronology, causes, outcomes and moral lessons."]],
  "Music": [["Elements of music", "Identify pitch, rhythm, tempo, dynamics, melody, harmony and timbre.", "These elements shape how music is organised and perceived.", "Pitch is highness or lowness; tempo is speed; dynamics is loudness."], ["Notation and scales", "Read basic staff notation, clefs, note values and major scales.", "A staff has five lines and four spaces; note symbols indicate pitch and duration.", "Practise treble and bass clefs and scale patterns."], ["Rhythm and time signatures", "Interpret beats, bars, rests and simple time signatures.", "The top number indicates beats per bar; the bottom number indicates the note value receiving one beat.", "Common signatures include 2/4, 3/4 and 4/4."], ["Musical instruments and families", "Classify instruments by sound production and playing method.", "Common families include strings, woodwind, brass, percussion and keyboard.", "Compare Nigerian instruments such as talking drum, sekere, udu and goje."], ["Nigerian music and composers", "Study traditional, popular and art music in Nigerian contexts.", "Music reflects cultural identity, ceremonies, history and social change.", "Identify performance context, instruments and musical features."]],
  "Physical and Health Education": [["Physical fitness and exercise", "Explain components of fitness and principles of training.", "Health-related fitness includes endurance, strength, flexibility and body composition.", "Apply frequency, intensity, time and type (FITT)."], ["Body systems and movement", "Describe the skeletal, muscular, circulatory and respiratory systems in exercise.", "Bones support and protect the body; muscles create movement; heart and lungs support oxygen delivery.", "Antagonistic muscles work in opposing pairs."], ["Sports skills and rules", "Understand basic techniques, facilities, officials and rules in major sports.", "Skills are developed through practice, coordination, tactics and fair play.", "Revise rules for athletics, football, basketball, volleyball and tennis."], ["Health education and hygiene", "Explain personal hygiene, sanitation, nutrition and disease prevention.", "Clean water, sanitation, vaccination and healthy habits reduce preventable disease risks.", "Distinguish communicable and non-communicable diseases."], ["Safety, first aid and recreation", "Apply safety principles and basic first-aid responses.", "First aid is immediate assistance given before professional medical care; protect the scene and seek help.", "Know emergency response principles and safe participation."]],
  "Yoruba": [["Yoruba sounds and tone marks", "Recognise vowels, consonants and the three basic tones.", "Yoruba is tonal; high, mid and low tones can distinguish word meanings.", "Tone marks: acute (high), no mark (mid), grave (low)."], ["Parts of speech and sentence structure", "Identify nouns, verbs, pronouns and modifiers in sentences.", "Word order and tone contribute to meaning and grammatical relationships.", "Practise simple affirmative and negative sentences."], ["Nouns, pronouns and number", "Study noun categories, personal pronouns and plural expressions.", "Plural meaning may be indicated by context, numerals or plural markers.", "Use pronouns accurately in short passages."], ["Proverbs, idioms and oral poetry", "Interpret owe, expressions, chants and praise poetry.", "Oral forms preserve values, history and social commentary.", "Explain the implied lesson, not only the literal meaning."], ["Literature, culture and comprehension", "Study prose, drama, poetry and Yoruba cultural practices.", "Literary interpretation considers theme, plot, character, setting, language and context.", "Support answers with details from the text."]],
  "Principles of Accounts": [["Accounting concepts and principles", "Explain business entity, going concern, consistency, prudence and accrual.", "Accounting concepts guide the recording and reporting of financial transactions.", "Assets = Capital + Liabilities."], ["Books of original entry", "Record transactions in journals, cash books, sales and purchases books.", "Books of original entry capture transactions before posting to ledger accounts.", "Use source documents such as invoices, receipts and credit notes."], ["Ledger accounts and trial balance", "Post entries using double entry and prepare a trial balance.", "Every transaction has equal debit and credit entries; a trial balance checks arithmetical agreement.", "Debit the receiver and credit the giver as a basic personal-account rule."], ["Final accounts", "Prepare trading, profit and loss accounts and statements of financial position.", "Gross profit = Net sales − Cost of goods sold; net profit adjusts gross profit for expenses and income.", "Closing inventory affects cost of goods sold."], ["Bank reconciliation and depreciation", "Reconcile cash book and bank statement and calculate depreciation.", "Differences may arise from unpresented cheques, deposits in transit and bank charges.", "Straight-line depreciation = (Cost − Residual value) ÷ Useful life."]],
};
CURRICULUM["Financial Accounting"] = CURRICULUM["Principles of Accounts"];

export const COURSE_GUIDE = [
  {
    "course": "Medicine and Surgery",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Dentistry",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Pharmacy",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Nursing Science",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Medical Laboratory Science",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Physiotherapy",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Veterinary Medicine",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Biochemistry",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Microbiology",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Computer Science",
    "subjects": "Use of English, Mathematics, Physics, one of Biology, Chemistry, Agricultural Science or Economics"
  },
  {
    "course": "Engineering (most disciplines)",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Architecture",
    "subjects": "Use of English, Mathematics, Physics, and one of Chemistry, Geography, Art or Economics"
  },
  {
    "course": "Building Technology",
    "subjects": "Use of English, Mathematics, Physics, and one relevant science/technical subject"
  },
  {
    "course": "Law",
    "subjects": "Use of English, Literature in English, and two Arts or Social Science subjects"
  },
  {
    "course": "English and Literary Studies",
    "subjects": "Use of English, Literature in English, and two Arts subjects"
  },
  {
    "course": "Mass Communication",
    "subjects": "Use of English, Literature in English, and two relevant Arts or Social Science subjects"
  },
  {
    "course": "Theatre and Film Studies",
    "subjects": "Use of English, Literature in English, and two Arts subjects"
  },
  {
    "course": "History and International Studies",
    "subjects": "Use of English, History/Government, and two other Arts/Social Science subjects"
  },
  {
    "course": "Political Science",
    "subjects": "Use of English, Government/History, and two Social Science or Arts subjects"
  },
  {
    "course": "Public Administration",
    "subjects": "Use of English, Government, Economics and one other subject"
  },
  {
    "course": "Economics",
    "subjects": "Use of English, Mathematics, Economics and one other Social Science subject"
  },
  {
    "course": "Accounting",
    "subjects": "Use of English, Mathematics, Economics and one other Social Science subject"
  },
  {
    "course": "Banking and Finance",
    "subjects": "Use of English, Mathematics, Economics and one other Social Science subject"
  },
  {
    "course": "Business Administration",
    "subjects": "Use of English, Mathematics, Economics and one other Social Science subject"
  },
  {
    "course": "Marketing",
    "subjects": "Use of English, Mathematics, Economics and one other Social Science subject"
  },
  {
    "course": "Estate Management",
    "subjects": "Use of English, Mathematics, Economics and one other subject"
  },
  {
    "course": "Quantity Surveying",
    "subjects": "Use of English, Mathematics, Physics and one other relevant subject"
  },
  {
    "course": "Agriculture",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and one of Mathematics or Physics"
  },
  {
    "course": "Education (subject combination varies)",
    "subjects": "Use of English and three subjects relevant to the teaching specialisation"
  },
  {
    "course": "Geography",
    "subjects": "Use of English, Geography and two other Arts or Social Science/Science subjects"
  },
  {
    "course": "Chemical Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Civil Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Electrical/Electronic Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Mechanical Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Petroleum Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Mechatronics Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Computer Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Agricultural Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },
  {
    "course": "Food Science and Technology",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and Mathematics or Physics"
  },
  {
    "course": "Nutrition and Dietetics",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Public Health",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Human Anatomy",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Human Physiology",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Radiography",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Optometry",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Medical Rehabilitation",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Pharmacology",
    "subjects": "Use of English, Biology, Chemistry, Physics"
  },
  {
    "course": "Industrial Chemistry",
    "subjects": "Use of English, Chemistry, Mathematics, Physics"
  },
  {
    "course": "Pure and Applied Chemistry",
    "subjects": "Use of English, Chemistry, Mathematics, Physics"
  },
  {
    "course": "Physics",
    "subjects": "Use of English, Mathematics, Physics and one of Chemistry or Biology"
  },
  {
    "course": "Mathematics",
    "subjects": "Use of English, Mathematics and two relevant science subjects"
  },
  {
    "course": "Statistics",
    "subjects": "Use of English, Mathematics and two relevant science/social science subjects"
  },
  {
    "course": "Geology",
    "subjects": "Use of English, Chemistry, Physics and Mathematics or Biology"
  },
  {
    "course": "Surveying and Geoinformatics",
    "subjects": "Use of English, Mathematics, Physics and one relevant subject"
  },
  {
    "course": "Urban and Regional Planning",
    "subjects": "Use of English, Mathematics, Geography and one other relevant subject"
  },
  {
    "course": "Fine and Applied Arts",
    "subjects": "Use of English and three relevant Arts/visual subjects"
  },
  {
    "course": "Linguistics",
    "subjects": "Use of English, Literature in English and two Arts/Social Science subjects"
  },
  {
    "course": "French",
    "subjects": "Use of English, French and two other relevant Arts subjects"
  },
  {
    "course": "Religious Studies",
    "subjects": "Use of English and three relevant Arts/Social Science subjects"
  },
  {
    "course": "Philosophy",
    "subjects": "Use of English and three Arts/Social Science subjects"
  },
  {
    "course": "Sociology",
    "subjects": "Use of English and three relevant Arts/Social Science subjects"
  },
  {
    "course": "Psychology",
    "subjects": "Use of English and three relevant subjects, often including Biology or Social Science"
  },
  {
    "course": "Social Work",
    "subjects": "Use of English and three relevant Arts/Social Science subjects"
  },
  {
    "course": "Criminology and Security Studies",
    "subjects": "Use of English and three relevant Arts/Social Science subjects"
  },
  {
    "course": "International Relations",
    "subjects": "Use of English, Government/History and two relevant Arts/Social Science subjects"
  },
  {
    "course": "Insurance",
    "subjects": "Use of English, Mathematics, Economics and one other relevant subject"
  },
  {
    "course": "Entrepreneurship",
    "subjects": "Use of English, Mathematics, Economics and one other relevant subject"
  },
  {
    "course": "Human Resource Management",
    "subjects": "Use of English, Mathematics, Economics and one other relevant subject"
  },
  {
    "course": "Tourism and Hospitality Management",
    "subjects": "Use of English and three relevant subjects"
  },
  {
    "course": "Library and Information Science",
    "subjects": "Use of English and three relevant subjects"
  },
  {
    "course": "Forestry and Wildlife Management",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and one other subject"
  },
  {
    "course": "Fisheries and Aquaculture",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and one other subject"
  },
  {
    "course": "Crop Science",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and one other subject"
  },
  {
    "course": "Animal Science",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and one other subject"
  },
  {
    "course": "Soil Science",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and one other subject"
  },
  {
    "course": "Plant Science and Biotechnology",
    "subjects": "Use of English, Biology, Chemistry and one other science subject"
  },
  {
    "course": "Guidance and Counselling",
    "subjects": "Use of English and three subjects relevant to the teaching/specialisation area"
  },
  {
    "course": "Agricultural Education",
    "subjects": "Use of English, Chemistry, Biology/Agricultural Science and one other subject"
  },
  {
    "course": "Business Education",
    "subjects": "Use of English, Mathematics, Economics and one other relevant subject"
  },
  {
    "course": "Computer Education",
    "subjects": "Use of English, Mathematics, Physics and one other relevant subject"
  },
  {
    "course": "Health Education",
    "subjects": "Use of English, Biology and two other relevant subjects"
  },
  {
    "course": "Early Childhood Education",
    "subjects": "Use of English and three relevant subjects"
  },
  {
    "course": "Special Education",
    "subjects": "Use of English and three relevant subjects"
  },
  {
    "course": "Adult Education",
    "subjects": "Use of English and three relevant Arts/Social Science subjects"
  },
  {
    "course": "Christian Religious Studies",
    "subjects": "Use of English, CRS and two other relevant Arts/Social Science subjects"
  },
  {
    "course": "Islamic Studies",
    "subjects": "Use of English, Islamic Studies and two other relevant Arts/Social Science subjects"
  },
  {
    "course": "Arabic Studies",
    "subjects": "Use of English, Arabic and two other relevant Arts subjects"
  },
  {
    "course": "History and Diplomatic Studies",
    "subjects": "Use of English, History/Government and two relevant subjects"
  },
  {
    "course": "Peace and Conflict Studies",
    "subjects": "Use of English and three relevant Arts/Social Science subjects"
  },
  {
    "course": "Development Studies",
    "subjects": "Use of English and three relevant Arts/Social Science subjects"
  },
  {
    "course": "Environmental Management",
    "subjects": "Use of English, Geography and two relevant science/social science subjects"
  },
  {
    "course": "Water Resources and Environmental Engineering",
    "subjects": "Use of English, Mathematics, Physics, Chemistry"
  },

];
