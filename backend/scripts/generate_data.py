import json
import os

data_dir = os.path.join(os.path.dirname(__file__), '..', 'data')
os.makedirs(data_dir, exist_ok=True)

# 1. RAAGS
raags = [
    {
        "name": "Yaman",
        "hindi_name": "यमन",
        "thaat": "Kalyan",
        "time_of_day": "Evening",
        "mood": "Peaceful, Devotional, Romantic",
        "vadi": "Ga",
        "samvadi": "Ni",
        "aroha": "Ni Re Ga Ma(t) Dha Ni Sa",
        "avaroha": "Sa Ni Dha Pa Ma(t) Ga Re Sa",
        "pakad": "Ni Re Ga, Ma(t) Dha Ni, Dha Pa, Ma(t) Ga Re Sa",
        "description": "Yaman is a foundational evening raag in Hindustani Classical music. It uses all natural notes except for a sharp (Teevra) Madhyam. It is often one of the first raags taught to beginners.",
        "metadata_json": {}
    },
    {
        "name": "Bhairav",
        "hindi_name": "भैरव",
        "thaat": "Bhairav",
        "time_of_day": "Morning",
        "mood": "Devotional, Serious",
        "vadi": "Dha(k)",
        "samvadi": "Re(k)",
        "aroha": "Sa Re(k) Ga Ma Pa Dha(k) Ni Sa",
        "avaroha": "Sa Ni Dha(k) Pa Ma Ga Re(k) Sa",
        "pakad": "Ga Ma Dha(k) Dha(k) Pa, Ma Ga Re(k) Sa",
        "description": "Bhairav is a solemn early morning raag. It uses flat (Komal) Rishabh and Dhaivat. It creates an atmosphere of deep meditation and asceticism.",
        "metadata_json": {}
    },
    {
        "name": "Bhimpalasi",
        "hindi_name": "भीमपलासी",
        "thaat": "Kafi",
        "time_of_day": "Late Afternoon",
        "mood": "Romantic, Yearning",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Ni(k) Sa Ga(k) Ma Pa Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha Pa Ma Ga(k) Re Sa",
        "pakad": "Ni(k) Sa Ma, Ma Pa Ga(k) Ma, Ga(k) Re Sa",
        "description": "Bhimpalasi is sung in the late afternoon. It creates a mood of yearning and deep emotion, utilizing flat Gandhar and Nishad.",
        "metadata_json": {}
    },
    {
        "name": "Bageshree",
        "hindi_name": "बागेश्री",
        "thaat": "Kafi",
        "time_of_day": "Late Night",
        "mood": "Romantic, Serene",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Ga(k) Ma Dha Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha Ma Ga(k) Re Sa",
        "pakad": "Dha Ni(k) Sa, Ma, Dha Ni(k) Dha, Ma, Ga(k) Re Sa",
        "description": "Bageshree is a popular late-night raag that expresses the emotion of a woman waiting for reunion with her lover.",
        "metadata_json": {}
    },
    {
        "name": "Darbari Kanada",
        "hindi_name": "दरबारी कानडा",
        "thaat": "Asavari",
        "time_of_day": "Midnight",
        "mood": "Majestic, Serious",
        "vadi": "Re",
        "samvadi": "Pa",
        "aroha": "Sa Re Ga(k) Ma Pa Dha(k) Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha(k) Pa Ma Ga(k) Re Sa",
        "pakad": "Sa, Dha(k) Ni(k) Re Sa, Ma Pa Dha(k) Ga(k) Ma Re Sa",
        "description": "Created by Miyan Tansen, Darbari Kanada is a majestic midnight raag known for its profound gravity and deep oscillations (Andolan) on Ga and Dha.",
        "metadata_json": {}
    },
    {
        "name": "Ahir Bhairav",
        "hindi_name": "अहीर भैरव",
        "thaat": "Bhairav",
        "time_of_day": "Morning",
        "mood": "Devotional, Melancholic",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Re(k) Ga Ma Pa Dha Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha Pa Ma Ga Re(k) Sa",
        "pakad": "Sa Re(k) Sa, Dha Ni(k) Sa, Ma Ga Re(k) Sa",
        "description": "A combination of Bhairav in the lower tetrachord and Kafi in the upper. It evokes a poignant blend of devotion and pathos.",
        "metadata_json": {}
    },
    {
        "name": "Kafi",
        "hindi_name": "काफी",
        "thaat": "Kafi",
        "time_of_day": "Evening",
        "mood": "Playful, Romantic",
        "vadi": "Pa",
        "samvadi": "Sa",
        "aroha": "Sa Re Ga(k) Ma Pa Dha Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha Pa Ma Ga(k) Re Sa",
        "pakad": "Re Pa Ma Ga(k) Re, Sa Sa Re Re Ga(k) Ga(k) Ma Ma",
        "description": "Kafi is an evening raag associated with the Holi festival. It uses flat Ga and Ni and is very popular in light classical forms like Thumri.",
        "metadata_json": {}
    },
    {
        "name": "Desh",
        "hindi_name": "देश",
        "thaat": "Khamaj",
        "time_of_day": "Night",
        "mood": "Patriotic, Romantic",
        "vadi": "Re",
        "samvadi": "Pa",
        "aroha": "Sa Re Ma Pa Ni Sa",
        "avaroha": "Sa Ni(k) Dha Pa Ma Ga Re Sa",
        "pakad": "Re Ma Pa Ni Sa, Re Ni(k) Dha Pa",
        "description": "Desh is a sweet and inspiring raag, famous for being the basis of the Indian national song Vande Mataram.",
        "metadata_json": {}
    },
    {
        "name": "Malkauns",
        "hindi_name": "मालकौंस",
        "thaat": "Bhairavi",
        "time_of_day": "Late Night",
        "mood": "Meditative, Deep",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Ga(k) Ma Dha(k) Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha(k) Ma Ga(k) Sa",
        "pakad": "Ga(k) Ma Dha(k) Ni(k) Dha(k) Ma, Ga(k) Ma Ga(k) Sa",
        "description": "A pentatonic (Audav) raag omitting Re and Pa. It is very ancient and carries a deep, meditative, and somewhat hypnotic quality.",
        "metadata_json": {}
    },
    {
        "name": "Marwa",
        "hindi_name": "मारवा",
        "thaat": "Marwa",
        "time_of_day": "Late Afternoon / Sunset",
        "mood": "Restless, Anxiety",
        "vadi": "Re(k)",
        "samvadi": "Dha",
        "aroha": "Sa Re(k) Ga Ma(t) Dha Ni Sa",
        "avaroha": "Sa Ni Dha Ma(t) Ga Re(k) Sa",
        "pakad": "Dha Ma(t) Ga Re(k), Ga Ma(t) Dha, Dha Ma(t) Ga Re(k) Sa",
        "description": "Marwa is sung at sunset. It omits Pancham (Pa) and has a unique restless, unsettled feeling representing the transition from day to night.",
        "metadata_json": {}
    },
    {
        "name": "Puriya",
        "hindi_name": "पूरिया",
        "thaat": "Marwa",
        "time_of_day": "Evening",
        "mood": "Peaceful, Serious",
        "vadi": "Ga",
        "samvadi": "Ni",
        "aroha": "Ni(lower) Re(k) Ga Ma(t) Dha Ni Sa",
        "avaroha": "Sa Ni Dha Ma(t) Ga Re(k) Sa",
        "pakad": "Ni(lower) Re(k) Ga, Ma(t) Dha Ga, Ma(t) Ga Re(k) Sa",
        "description": "Shares the same notes as Marwa but has a completely different emotional flavor (peaceful rather than restless) due to different Vadi/Samvadi.",
        "metadata_json": {}
    },
    {
        "name": "Khamaj",
        "hindi_name": "खमाज",
        "thaat": "Khamaj",
        "time_of_day": "Late Evening",
        "mood": "Romantic, Light",
        "vadi": "Ga",
        "samvadi": "Ni",
        "aroha": "Sa Ga Ma Pa Dha Ni Sa",
        "avaroha": "Sa Ni(k) Dha Pa Ma Ga Re Sa",
        "pakad": "Ni(lower) Dha(lower) Sa, Ga Ma Pa Dha, Ma Ga",
        "description": "Khamaj is a lively and romantic raag, often used for Thumris, Ghazals, and light classical compositions.",
        "metadata_json": {}
    },
    {
        "name": "Lalit",
        "hindi_name": "ललित",
        "thaat": "Marwa",
        "time_of_day": "Early Morning",
        "mood": "Devotional, Serene",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Ni(lower) Re(k) Ga Ma Ma(t) Ga Ma Dha Ni Sa",
        "avaroha": "Sa Ni Dha Ma(t) Ma Ga Re(k) Sa",
        "pakad": "Ni(lower) Re(k) Ga Ma, Ma(t) Ma Ga, Ma(t) Dha Ni Dha, Ma(t) Ma Ga",
        "description": "Lalit is an early morning raag characterized by the use of both pure and sharp Madhyam consecutively. It omits Pancham.",
        "metadata_json": {}
    },
    {
        "name": "Todi",
        "hindi_name": "तोड़ी",
        "thaat": "Todi",
        "time_of_day": "Late Morning",
        "mood": "Devotional, Pleading",
        "vadi": "Dha(k)",
        "samvadi": "Ga(k)",
        "aroha": "Sa Re(k) Ga(k) Ma(t) Pa Dha(k) Ni Sa",
        "avaroha": "Sa Ni Dha(k) Pa Ma(t) Ga(k) Re(k) Sa",
        "pakad": "Dha(k) Ni Sa Re(k) Ga(k), Re(k) Sa, Ma(t) Ga(k) Re(k) Sa",
        "description": "Also known as Miyan Ki Todi. It is a profound morning raag that invokes a feeling of pleading devotion.",
        "metadata_json": {}
    },
    {
        "name": "Hamsadhwani",
        "hindi_name": "हंसध्वनि",
        "thaat": "Bilawal",
        "time_of_day": "Evening",
        "mood": "Joyful, Energetic",
        "vadi": "Sa",
        "samvadi": "Pa",
        "aroha": "Sa Re Ga Pa Ni Sa",
        "avaroha": "Sa Ni Pa Ga Re Sa",
        "pakad": "Sa Re Ga Pa, Ni Pa Ga, Re Ga Re Sa",
        "description": "An import from Carnatic music. It is a pentatonic raag omitting Ma and Dha, known for its auspicious and joyous nature.",
        "metadata_json": {}
    },
    {
        "name": "Jaunpuri",
        "hindi_name": "जौनपुरी",
        "thaat": "Asavari",
        "time_of_day": "Late Morning",
        "mood": "Compassionate, Devotional",
        "vadi": "Dha(k)",
        "samvadi": "Ga(k)",
        "aroha": "Sa Re Ma Pa Dha(k) Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha(k) Pa Ma Ga(k) Re Sa",
        "pakad": "Ma Pa Dha(k) Ni(k) Sa, Re Ni(k) Dha(k) Pa, Ma Pa Ga(k) Re Ma Pa",
        "description": "A late morning raag that is bright yet tinged with compassion. Similar to Asavari but with a stronger use of Dhaivat and Nishad.",
        "metadata_json": {}
    },
    {
        "name": "Multani",
        "hindi_name": "मुल्तानी",
        "thaat": "Todi",
        "time_of_day": "Late Afternoon",
        "mood": "Yearning, Serious",
        "vadi": "Pa",
        "samvadi": "Sa",
        "aroha": "Ni(lower) Sa Ga(k) Ma(t) Pa Ni Sa",
        "avaroha": "Sa Ni Dha(k) Pa Ma(t) Ga(k) Re(k) Sa",
        "pakad": "Ni(lower) Sa Ga(k) Ma(t) Pa, Ma(t) Ga(k) Re(k) Sa",
        "description": "Sung in the late afternoon. Despite sharing the Todi thaat notes, Multani emphasizes Pa and Sa, giving it a distinct identity of longing.",
        "metadata_json": {}
    },
    {
        "name": "Shree",
        "hindi_name": "श्री",
        "thaat": "Purvi",
        "time_of_day": "Sunset",
        "mood": "Mystic, Majestic",
        "vadi": "Re(k)",
        "samvadi": "Pa",
        "aroha": "Sa Re(k) Ma(t) Pa Ni Sa",
        "avaroha": "Sa Ni Dha(k) Pa Ma(t) Ga Re(k) Sa",
        "pakad": "Sa, Re(k) Sa, Pa, Ma(t) Ga Re(k) Sa",
        "description": "A twilight raag with a powerful, mystic aura. The transition from Re(k) to Pa is iconic in Shree.",
        "metadata_json": {}
    },
    {
        "name": "Basant",
        "hindi_name": "बसंत",
        "thaat": "Purvi",
        "time_of_day": "Spring / Any time",
        "mood": "Joyful, Festive",
        "vadi": "Sa",
        "samvadi": "Pa",
        "aroha": "Sa Ga Ma(t) Dha Ni Sa",
        "avaroha": "Sa Ni Dha Pa Ma(t) Ga Re(k) Sa",
        "pakad": "Ma(t) Dha Ni Sa, Ni Dha Pa, Ma(t) Ga, Ma(t) Dha Ga, Ma(t) Ga Re(k) Sa",
        "description": "The quintessential raag of the spring season. It portrays the joy of blossoming nature and festivities.",
        "metadata_json": {}
    },
    {
        "name": "Adana",
        "hindi_name": "अड़ाना",
        "thaat": "Asavari",
        "time_of_day": "Late Night",
        "mood": "Heroic, Energetic",
        "vadi": "Sa",
        "samvadi": "Pa",
        "aroha": "Sa Re Ma Pa Dha(k) Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha(k) Pa Ma Ga(k) Re Sa",
        "pakad": "Ma Pa Dha(k) Ni(k) Sa, Sa Ni(k) Dha(k) Pa, Ma Pa Ga(k) Re Sa",
        "description": "A vigorous raag that shares notes with Darbari but focuses on the upper octave, sung with an energetic and heroic (Veer rasa) flavor.",
        "metadata_json": {}
    },
    {
        "name": "Pilu",
        "hindi_name": "पीलू",
        "thaat": "Kafi",
        "time_of_day": "Late Afternoon",
        "mood": "Romantic, Light",
        "vadi": "Ga(k)",
        "samvadi": "Ni(k)",
        "aroha": "Ni(lower) Sa Ga(k) Ma Pa Ni Sa",
        "avaroha": "Sa Ni(k) Dha Pa Ma Ga(k) Re Sa Ni(lower)",
        "pakad": "Ga(k) Ma Pa, Ni(k) Dha Pa, Ma Ga(k) Re Sa Ni(lower) Sa",
        "description": "A highly flexible and sweet raag used extensively in light classical music. It permits the use of almost all 12 notes as passing shades.",
        "metadata_json": {}
    },
    {
        "name": "Shivaranjani",
        "hindi_name": "शिवरंजनी",
        "thaat": "Kafi",
        "time_of_day": "Midnight",
        "mood": "Melancholic, Sweet",
        "vadi": "Pa",
        "samvadi": "Sa",
        "aroha": "Sa Re Ga(k) Pa Dha Sa",
        "avaroha": "Sa Dha Pa Ga(k) Re Sa",
        "pakad": "Sa Re Ga(k) Pa Dha, Pa Ga(k) Re Sa",
        "description": "A pentatonic scale with a distinctly melancholic yet sweet flavor. Very popular in Indian film music.",
        "metadata_json": {}
    },
    {
        "name": "Bhairavi",
        "hindi_name": "भैरवी",
        "thaat": "Bhairavi",
        "time_of_day": "Morning",
        "mood": "Devotional, Compassionate",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Re(k) Ga(k) Ma Pa Dha(k) Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha(k) Pa Ma Ga(k) Re(k) Sa",
        "pakad": "Ma Ga(k) Re(k) Sa, Dha(k) Ni(k) Sa",
        "description": "Uses all flat notes. Often sung at the conclusion of a concert to express devotion and a sweet sorrow of parting.",
        "metadata_json": {}
    },
    {
        "name": "Bilawal",
        "hindi_name": "बिलावल",
        "thaat": "Bilawal",
        "time_of_day": "Morning",
        "mood": "Happy, Bright",
        "vadi": "Dha",
        "samvadi": "Ga",
        "aroha": "Sa Re Ga Ma Pa Dha Ni Sa",
        "avaroha": "Sa Ni Dha Pa Ma Ga Re Sa",
        "pakad": "Ga Re Ga Ma Pa, Dha Ni Sa",
        "description": "Equivalent to the Western major scale. It is a bright morning raag expressing joy and contentment.",
        "metadata_json": {}
    },
    {
        "name": "Durga",
        "hindi_name": "दुर्गा",
        "thaat": "Bilawal",
        "time_of_day": "Late Evening",
        "mood": "Devotional, Innocent",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Re Ma Pa Dha Sa",
        "avaroha": "Sa Dha Pa Ma Re Sa",
        "pakad": "Re Ma Pa Dha, Ma Re, Dha(lower) Sa",
        "description": "A pentatonic raag that omits Ga and Ni. It is sweet and carries a sense of purity and innocence.",
        "metadata_json": {}
    },
    {
        "name": "Vrindavani Sarang",
        "hindi_name": "वृंदावनी सारंग",
        "thaat": "Kafi",
        "time_of_day": "Afternoon",
        "mood": "Playful, Romantic",
        "vadi": "Re",
        "samvadi": "Pa",
        "aroha": "Sa Re Ma Pa Ni Sa",
        "avaroha": "Sa Ni(k) Pa Ma Re Sa",
        "pakad": "Ni Sa Re Ma Pa, Ni(k) Pa Ma Re, Sa",
        "description": "An afternoon raag depicting the playful romance of Krishna in Vrindavan. It uses natural Ni in ascent and flat Ni in descent.",
        "metadata_json": {}
    },
    {
        "name": "Miyan Ki Malhar",
        "hindi_name": "मियां की मल्हार",
        "thaat": "Kafi",
        "time_of_day": "Monsoon / Night",
        "mood": "Majestic, Longing",
        "vadi": "Sa",
        "samvadi": "Ma",
        "aroha": "Sa Re Ma Re Pa, N(k) Dha Ni Sa",
        "avaroha": "Sa Ni(k) Dha Ni(k) Pa, Ma Ga(k) Ma Re Sa",
        "pakad": "Ma Re Pa, Ni(k) Dha Ni(k) Pa, Ma Ga(k) Ma Re Sa",
        "description": "A profound raag associated with the rainy season. It brings a majestic sense of longing and the grandeur of dark monsoon clouds.",
        "metadata_json": {}
    },
    {
        "name": "Tilak Kamod",
        "hindi_name": "तिलक कामोद",
        "thaat": "Khamaj",
        "time_of_day": "Night",
        "mood": "Romantic, Light",
        "vadi": "Re",
        "samvadi": "Pa",
        "aroha": "Pa(lower) Ni(lower) Sa Re Ga Sa Re Ma Pa Ni Sa",
        "avaroha": "Sa Pa Dha Ma Ga, Sa Re Ga Sa Ni(lower)",
        "pakad": "Pa(lower) Ni(lower) Sa Re Ga, Sa Re Ma Pa, Dha Ma Ga",
        "description": "A charming and intricate raag that relies heavily on specific phrasings rather than a simple straight scale.",
        "metadata_json": {}
    },
    {
        "name": "Kedar",
        "hindi_name": "केदार",
        "thaat": "Kalyan",
        "time_of_day": "Night",
        "mood": "Devotional, Romantic",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Ma, Ma Pa, Dha Pa, Ni Dha Sa",
        "avaroha": "Sa Ni Dha Pa, Ma(t) Pa Dha Pa Ma, Re Sa",
        "pakad": "Sa Ma, Ma Pa, Dha Pa Ma, Re Sa",
        "description": "A complex and beautiful raag that heavily emphasizes the natural Madhyam. It weaves intricate patterns invoking Lord Shiva.",
        "metadata_json": {}
    },
    {
        "name": "Purvi",
        "hindi_name": "पूरवी",
        "thaat": "Purvi",
        "time_of_day": "Sunset",
        "mood": "Deep, Devotional",
        "vadi": "Ga",
        "samvadi": "Ni",
        "aroha": "Sa Re(k) Ga Ma(t) Pa Dha(k) Ni Sa",
        "avaroha": "Sa Ni Dha(k) Pa Ma(t) Ga Re(k) Sa",
        "pakad": "Ni(lower) Sa Re(k) Ga, Ma(t) Pa Dha(k) Pa, Ma(t) Ga Re(k) Sa",
        "description": "A foundational twilight raag that introduces flat Re and Dha along with sharp Ma, creating an intense, devotional twilight mood.",
        "metadata_json": {}
    },
    {
        "name": "Pahadi",
        "hindi_name": "पहाड़ी",
        "thaat": "Bilawal",
        "time_of_day": "Evening",
        "mood": "Romantic, Folk",
        "vadi": "Sa",
        "samvadi": "Pa",
        "aroha": "Sa Re Ga Pa Dha Sa",
        "avaroha": "Sa Dha Pa Ga Re Sa",
        "pakad": "Pa(lower) Dha(lower) Sa Re Ga, Pa Dha Pa, Ga Re Sa",
        "description": "Inspired by the folk music of the Himalayas, Pahadi is incredibly popular in light classical and film music for its simple, rustic beauty.",
        "metadata_json": {}
    },
    {
        "name": "Sohni",
        "hindi_name": "सोहनी",
        "thaat": "Marwa",
        "time_of_day": "Late Night",
        "mood": "Yearning, High Energy",
        "vadi": "Dha",
        "samvadi": "Ga",
        "aroha": "Sa Ga Ma(t) Dha Ni Sa",
        "avaroha": "Sa Ni Dha Ma(t) Ga Re(k) Sa",
        "pakad": "Sa Ni Dha, Ni Dha Ma(t) Ga, Ma(t) Dha Ni Sa",
        "description": "Sung late at night, Sohni operates mainly in the upper octave. It has a high-strung, energetic quality full of longing.",
        "metadata_json": {}
    },
    {
        "name": "Jog",
        "hindi_name": "जोग",
        "thaat": "Kafi",
        "time_of_day": "Late Night",
        "mood": "Mystic, Meditative",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Ga Ma Pa Ni(k) Sa",
        "avaroha": "Sa Ni(k) Pa Ma Ga(k) Sa Ga Sa",
        "pakad": "Ga Ma Pa Ni(k) Pa Ma, Ga(k) Sa Ga Sa",
        "description": "A very attractive raag that uses both natural and flat Gandhar. It blends the flavors of Tilang and Kafi.",
        "metadata_json": {}
    },
    {
        "name": "Madhuvanti",
        "hindi_name": "मधुवंती",
        "thaat": "Todi",
        "time_of_day": "Late Afternoon",
        "mood": "Romantic, Deep",
        "vadi": "Pa",
        "samvadi": "Sa",
        "aroha": "Ni(lower) Sa Ga(k) Ma(t) Pa Ni Sa",
        "avaroha": "Sa Ni Dha Pa Ma(t) Ga(k) Re Sa",
        "pakad": "Ni(lower) Sa Ga(k) Ma(t) Pa, Ma(t) Ga(k) Re Sa",
        "description": "A modern and very popular raag that evolved from Multani by making Re and Dha natural. The name literally means 'full of honey'.",
        "metadata_json": {}
    },
    {
        "name": "Shankara",
        "hindi_name": "शंकरा",
        "thaat": "Bilawal",
        "time_of_day": "Late Night",
        "mood": "Heroic, Powerful",
        "vadi": "Pa",
        "samvadi": "Sa",
        "aroha": "Sa Ga Pa Ni Dha Sa",
        "avaroha": "Sa Ni Dha Pa, Ga Pa, Ga Re Sa",
        "pakad": "Sa Ni Dha Pa, Ga Pa, Ga Re Sa",
        "description": "A dynamic raag dedicated to Lord Shiva. It uses angular leaps and bounds to express power and grandeur.",
        "metadata_json": {}
    },
    {
        "name": "Bhinna Shadja",
        "hindi_name": "भिन्न षड्ज",
        "thaat": "Khamaj",
        "time_of_day": "Night",
        "mood": "Romantic",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa Ga Ma Dha Ni Sa",
        "avaroha": "Sa Ni Dha Ma Ga Sa",
        "pakad": "Dha(lower) Ni(lower) Sa Ga Ma Dha, Ma Ga Sa",
        "description": "A rare pentatonic raag (also known as Kaushik Dhwani) that is very sweet and romantic.",
        "metadata_json": {}
    },
    {
        "name": "Charukeshi",
        "hindi_name": "चारुकेशी",
        "thaat": "Bhairavi", # Not strictly in the 10 Hindustani thaats, often classified dynamically
        "time_of_day": "Morning",
        "mood": "Devotional, Melancholic",
        "vadi": "Sa",
        "samvadi": "Pa",
        "aroha": "Sa Re Ga Ma Pa Dha(k) Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha(k) Pa Ma Ga Re Sa",
        "pakad": "Sa Re Ga Ma Pa, Dha(k) Ni(k) Dha(k) Pa",
        "description": "Adopted from Carnatic music. It has a major scale (Bilawal) lower half and a minor (Asavari/Bhairavi) upper half.",
        "metadata_json": {}
    },
    {
        "name": "Rageshree",
        "hindi_name": "रागेश्री",
        "thaat": "Khamaj",
        "time_of_day": "Night",
        "mood": "Romantic",
        "vadi": "Ga",
        "samvadi": "Ni",
        "aroha": "Sa Ga Ma Dha Ni Sa",
        "avaroha": "Sa Ni(k) Dha Ma Ga Re Sa",
        "pakad": "Ga Ma Dha Ni(k) Dha Ma, Ga Re Sa",
        "description": "Similar to Bageshree but with natural Gandhar. It is a sweet, romantic raag.",
        "metadata_json": {}
    },
    {
        "name": "Kalavati",
        "hindi_name": "कलावती",
        "thaat": "Khamaj",
        "time_of_day": "Midnight",
        "mood": "Devotional, Pleasant",
        "vadi": "Pa",
        "samvadi": "Sa",
        "aroha": "Sa Ga Pa Dha Ni(k) Sa",
        "avaroha": "Sa Ni(k) Dha Pa Ga Sa",
        "pakad": "Ga Pa Dha Ni(k) Dha Pa, Ga Sa",
        "description": "A sweet pentatonic raag omitting Re and Ma. It brings a pleasant and slightly devotional atmosphere.",
        "metadata_json": {}
    },
    {
        "name": "Deshkar",
        "hindi_name": "देशकार",
        "thaat": "Bilawal",
        "time_of_day": "Morning",
        "mood": "Bright, Energetic",
        "vadi": "Dha",
        "samvadi": "Ga",
        "aroha": "Sa Re Ga Pa Dha Sa",
        "avaroha": "Sa Dha Pa Ga Re Sa",
        "pakad": "Dha Pa Ga, Re Ga, Pa Dha Sa",
        "description": "A pentatonic morning raag that shares notes with Bhupali but has a completely different, brighter phrasing centered on Dhaivat.",
        "metadata_json": {}
    },
    {
        "name": "Bhatiyar",
        "hindi_name": "भटियार",
        "thaat": "Marwa",
        "time_of_day": "Early Morning",
        "mood": "Devotional",
        "vadi": "Ma",
        "samvadi": "Sa",
        "aroha": "Sa, Dha Ni Pa, Dha Ma, Pa Ga, Re Sa",
        "avaroha": "Sa Ni Dha Pa, Ma(t) Dha Pa, Ga Re Sa",
        "pakad": "Dha Ni Pa, Dha Ma, Pa Ga, Re Sa",
        "description": "An ancient and complex morning raag that artfully blends Marwa and Mand notes.",
        "metadata_json": {}
    }
]

for item in raags:
    item["image_url"] = item["name"].lower().replace(' ', '-')

with open(os.path.join(data_dir, 'raags.json'), 'w', encoding='utf-8') as f:
    json.dump(raags, f, indent=2, ensure_ascii=False)

# 2. TAALS
taals = [
    {
        "name": "Teentaal",
        "beat_count": 16,
        "description": "Teentaal is the most common and symmetrical rhythmic cycle in Hindustani classical music. It has 16 beats divided into 4 equal divisions of 4 beats each (4-4-4-4).",
        "metadata_json": {}
    },
    {
        "name": "Ektaal",
        "beat_count": 12,
        "description": "Ektaal is widely used in both Vilambit (slow) and Drut (fast) Khayal singing. It consists of 12 beats divided into 6 divisions of 2 beats each (2-2-2-2-2-2).",
        "metadata_json": {}
    },
    {
        "name": "Jhaptal",
        "beat_count": 10,
        "description": "Jhaptal is an asymmetric cycle of 10 beats, favored for medium tempo (Madhya Laya) compositions. It is divided as 2-3-2-3.",
        "metadata_json": {}
    },
    {
        "name": "Rupak",
        "beat_count": 7,
        "description": "Rupak is unique because its first beat (Sam) is also its Khali (empty/unaccented beat). It has 7 beats divided as 3-2-2.",
        "metadata_json": {}
    },
    {
        "name": "Dadra",
        "beat_count": 6,
        "description": "Dadra is a popular 6-beat cycle used in light classical music, thumri, and folk songs. It is divided into 2 equal halves of 3 beats (3-3).",
        "metadata_json": {}
    },
    {
        "name": "Keharwa",
        "beat_count": 8,
        "description": "Keharwa is a highly versatile 8-beat cycle used in bhajans, ghazals, and folk music. It is divided into 2 halves of 4 beats (4-4).",
        "metadata_json": {}
    },
    {
        "name": "Deepchandi",
        "beat_count": 14,
        "description": "Deepchandi has 14 beats and a lilting rhythm. It is prominently used in Thumri and Hori compositions. Divided as 3-4-3-4.",
        "metadata_json": {}
    },
    {
        "name": "Dhamar",
        "beat_count": 14,
        "description": "Dhamar has 14 beats but an uneven, robust structure (5-2-3-4). It is associated with the ancient Dhrupad style and Holi songs.",
        "metadata_json": {}
    },
    {
        "name": "Ada Chautal",
        "beat_count": 14,
        "description": "Ada Chautal is a 14-beat cycle used in Khayal singing. It is divided into 7 equal sections of 2 beats each (2-2-2-2-2-2-2).",
        "metadata_json": {}
    },
    {
        "name": "Tilwada",
        "beat_count": 16,
        "description": "Tilwada shares the 16-beat structure (4-4-4-4) with Teentaal but is played exclusively in very slow (Vilambit) tempo.",
        "metadata_json": {}
    },
    {
        "name": "Jhoomra",
        "beat_count": 14,
        "description": "Jhoomra is a slow 14-beat cycle used for profound Vilambit Khayal compositions. Divided as 3-4-3-4.",
        "metadata_json": {}
    },
    {
        "name": "Chautal",
        "beat_count": 12,
        "description": "Chautal is a vigorous 12-beat cycle associated primarily with the ancient Dhrupad style of singing.",
        "metadata_json": {}
    },
    {
        "name": "Sooltal",
        "beat_count": 10,
        "description": "Sooltal is a fast-paced 10-beat cycle used in Dhrupad. It is divided as 2-2-2-2-2.",
        "metadata_json": {}
    },
    {
        "name": "Teevra",
        "beat_count": 7,
        "description": "Teevra is a 7-beat cycle used in Dhrupad, played mainly on the Pakhawaj. Divided as 3-2-2.",
        "metadata_json": {}
    },
    {
        "name": "Roopak",
        "beat_count": 7,
        "description": "Another spelling for Rupak. A famous 7-beat rhythm (3-2-2).",
        "metadata_json": {}
    },
    {
        "name": "Addha Taal",
        "beat_count": 16,
        "description": "Addha is a syncopated 16-beat cycle similar to Teentaal, often used in Thumri and light classical forms.",
        "metadata_json": {}
    },
    {
        "name": "Pashto",
        "beat_count": 7,
        "description": "Pashto is a 7-beat folk rhythm popular in the mountains and used in light classical Ghazals.",
        "metadata_json": {}
    },
    {
        "name": "Khemta",
        "beat_count": 6,
        "description": "Khemta is a variant of Dadra (6 beats), played with a distinct folk-style swing.",
        "metadata_json": {}
    }
]

taal_bols = {
    "Teentaal": "Dha Dhin Dhin Dha | Dha Dhin Dhin Dha | Dha Tin Tin Ta | Ta Dhin Dhin Dha",
    "Dadra": "Dha Dhi Na | Dha Tu Na",
    "Keharwa": "Dha Ge Na Ti | Na Ka Dhi Na",
    "Jhaptal": "Dhi Na | Dhi Dhi Na | Ti Na | Dhi Dhi Na",
    "Rupak": "Tin Tin Na | Dhin Na | Dhin Na",
    "Ektaal": "Dhin Dhin | DhaGe TiRikiTa | Tu Na | Kat Ta | DhaGe TiRikiTa | Dhi Na",
    "Deepchandi": "Dha Dhin (S) | Dha Dha Tin (S) | Ta Tin (S) | Dha Dha Dhin (S)",
    "Dhamar": "Ka Dhi Ta Dhi Ta | Dha (S) | Ga Ti Ta | Ti Ta Ta (S)",
    "Ada Chautal": "Dhin TiRikiTa | Dhin Na | Tu Na | Kat Ta | TiRikiTa Dhin | Na Dhi | Dhi Na",
    "Tilwada": "Dha TiRikiTa Dhin Dhin | Dha Dha Tin Tin | Ta TiRikiTa Dhin Dhin | Dha Dha Dhin Dhin",
    "Jhoomra": "Dhin (S) Dha TiRikiTa | Dhin Dhin Dhage TiRikiTa | Tin (S) Ta TiRikiTa | Dhin Dhin Dhage TiRikiTa",
    "Chautal": "Dha Dha | Din Ta | KiTa Dha | Din Ta | TiTa KaTa | GaDi GeNa",
    "Sooltal": "Dha Dha | Din Ta | KiTa Dha | TiTa KaTa | GaDi GeNa",
    "Teevra": "Dha Din Ta | TiTa KaTa | GaDi GeNa",
    "Roopak": "Tin Tin Na | Dhin Na | Dhin Na",
    "Addha Taal": "Dha Dhin (S) Dha | Dha Dhin (S) Dha | Dha Tin (S) Ta | Ta Dhin (S) Dha",
    "Pashto": "Tin (S) Ta | Dhin (S) | Dha Ge",
    "Khemta": "Dha Ge Na | Ti Na Ka"
}
for item in taals:
    item["bols"] = taal_bols.get(item["name"], "Dha Dhin Dhin Dha")

with open(os.path.join(data_dir, 'taals.json'), 'w', encoding='utf-8') as f:
    json.dump(taals, f, indent=2, ensure_ascii=False)

# 3. INSTRUMENTS
instruments = [
    {
        "name": "Sitar",
        "category": "String (Plucked)",
        "description": "The Sitar is a plucked stringed instrument, famous globally. It has sympathetic strings that provide a rich, resonant sound and movable frets.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1595064085577-7c2ef98ec311?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Tabla",
        "category": "Percussion",
        "description": "The Tabla is a pair of hand drums (bayan and dayan) and is the principal percussion instrument in Hindustani classical music.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Bansuri",
        "category": "Wind",
        "description": "The Bansuri is a side-blown bamboo flute. It is known for its incredibly expressive, vocal-like, and meditative tone.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1510914902120-cf45b08c6a0b?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Sarod",
        "category": "String (Plucked)",
        "description": "The Sarod is a fretless plucked string instrument with a metal fingerboard, known for its deep, weighty, and introspective sound.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1541484793-cc4cde6ebcd2?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Santoor",
        "category": "String (Struck)",
        "description": "The Santoor is a hammered dulcimer with origins in Kashmir. It is played with delicate wooden mallets, producing a shimmering cascade of notes.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1549423984-2a13809cb9f3?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Harmonium",
        "category": "Wind (Keyboard)",
        "description": "A small, hand-pumped reed organ. While of European origin, it has been deeply integrated into Indian music for vocal accompaniment.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1520523839897-bd0b52f945a0?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Pakhawaj",
        "category": "Percussion",
        "description": "A barrel-shaped, two-headed drum. It is the traditional accompaniment for the ancient Dhrupad vocal style.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Sarangi",
        "category": "String (Bowed)",
        "description": "A fretless bowed string instrument carved from a single block of wood. It is said to most closely resemble the human voice.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1541484793-cc4cde6ebcd2?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Shehnai",
        "category": "Wind",
        "description": "A double-reed instrument similar to the oboe, traditionally played at weddings and temples for its auspicious sound.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1510914902120-cf45b08c6a0b?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Tanpura",
        "category": "String (Plucked)",
        "description": "The Tanpura is a long-necked plucked lute that provides the continuous harmonic drone (Sa-Pa) essential for Indian classical music.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1595064085577-7c2ef98ec311?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Rudra Veena",
        "category": "String (Plucked)",
        "description": "An ancient, large plucked string instrument used in Dhrupad music, consisting of a bamboo tube and two large gourd resonators.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1541484793-cc4cde6ebcd2?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Surbahar",
        "category": "String (Plucked)",
        "description": "Also known as the bass sitar. It is larger, with thicker strings, designed to play deep, slow alap portions.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1595064085577-7c2ef98ec311?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Esraj",
        "category": "String (Bowed)",
        "description": "A bowed string instrument with frets, combining elements of the Sitar and Sarangi.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1541484793-cc4cde6ebcd2?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Dilruba",
        "category": "String (Bowed)",
        "description": "Similar to the Esraj, heavily used in Sikh devotional music (Gurbani Kirtan).",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1541484793-cc4cde6ebcd2?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Saraswati Veena",
        "category": "String (Plucked)",
        "description": "The primary plucked string instrument of Carnatic (South Indian) classical music.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1595064085577-7c2ef98ec311?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Mridangam",
        "category": "Percussion",
        "description": "The primary percussion instrument in Carnatic music. A double-sided drum providing complex rhythmic accompaniment.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Ghatam",
        "category": "Percussion",
        "description": "A clay pot used as a percussion instrument in Carnatic music, played with the fingers, thumbs, and palms.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Kanjira",
        "category": "Percussion",
        "description": "A South Indian frame drum, similar to a tambourine but capable of deep bass tones through skin bending.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Violin (Indian)",
        "category": "String (Bowed)",
        "description": "The standard Western violin, played sitting cross-legged. It is a staple in Carnatic music and increasingly common in Hindustani.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1541484793-cc4cde6ebcd2?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Jal Tarang",
        "category": "Percussion (Melodic)",
        "description": "A rare instrument consisting of ceramic bowls filled with varying levels of water to tune them, struck with wooden sticks.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1514320291840-2e0a9bf2a9ae?auto=format&fit=crop&q=80&w=800"}
    },
    {
        "name": "Swarmandal",
        "category": "String (Plucked)",
        "description": "A small harp or zither used by vocalists to provide an arpeggiated melodic accompaniment.",
        "metadata_json": {"image": "https://images.unsplash.com/photo-1549423984-2a13809cb9f3?auto=format&fit=crop&q=80&w=800"}
    }
]

for item in instruments:
    item["image_url"] = item["name"].lower().replace(' ', '-')

with open(os.path.join(data_dir, 'instruments.json'), 'w', encoding='utf-8') as f:
    json.dump(instruments, f, indent=2, ensure_ascii=False)


# 4. ARTISTS
artists = [
    {
        "name": "Pandit Ravi Shankar",
        "instrument_id": None, # Will be handled by the seed script if needed, or left null
        "bio": "Pandit Ravi Shankar was a world-renowned Sitar maestro who played a crucial role in introducing Indian classical music to the West. He collaborated extensively with international musicians like George Harrison and Yehudi Menuhin.",
        "metadata_json": {"instrument_name": "Sitar"}
    },
    {
        "name": "Ustad Zakir Hussain",
        "instrument_id": None,
        "bio": "Ustad Zakir Hussain is a legendary Tabla virtuoso recognized globally for his brilliant performances and cross-cultural collaborations, including the group Shakti.",
        "metadata_json": {"instrument_name": "Tabla"}
    },
    {
        "name": "Pandit Hariprasad Chaurasia",
        "instrument_id": None,
        "bio": "Pandit Hariprasad Chaurasia is India's most celebrated Bansuri (flute) maestro. He is known for expanding the flute's repertoire in classical music and his innovative blowing techniques.",
        "metadata_json": {"instrument_name": "Bansuri"}
    },
    {
        "name": "Ustad Bismillah Khan",
        "instrument_id": None,
        "bio": "Ustad Bismillah Khan elevated the Shehnai from a folk and ceremonial instrument to the concert stage. He is one of the few musicians awarded the Bharat Ratna, India's highest civilian honor.",
        "metadata_json": {"instrument_name": "Shehnai"}
    },
    {
        "name": "Pandit Bhimsen Joshi",
        "instrument_id": None,
        "bio": "A titan of Hindustani vocal music belonging to the Kirana gharana. Pandit Bhimsen Joshi was famous for his powerful voice, breathtaking taans, and soulful renditions of abhangs.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Kishori Amonkar",
        "instrument_id": None,
        "bio": "Gaanasaraswati Kishori Amonkar was a leading vocalist of the Jaipur-Atrauli gharana. She was known for her deeply emotional singing and avant-garde approach to classical music.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Ustad Amjad Ali Khan",
        "instrument_id": None,
        "bio": "A distinguished Sarod maestro belonging to the Senia Bangash lineage. He is known for his fast, clear phrasing (ekhara taans) and deep emotional resonance.",
        "metadata_json": {"instrument_name": "Sarod"}
    },
    {
        "name": "Ustad Ali Akbar Khan",
        "instrument_id": None,
        "bio": "One of the greatest Sarod players of the 20th century. Son of the legendary Allauddin Khan, he established the Ali Akbar College of Music to propagate Indian classical music worldwide.",
        "metadata_json": {"instrument_name": "Sarod"}
    },
    {
        "name": "Pandit Shivkumar Sharma",
        "instrument_id": None,
        "bio": "Pandit Shivkumar Sharma is credited with single-handedly bringing the Kashmiri folk instrument, the Santoor, to the Hindustani classical concert stage.",
        "metadata_json": {"instrument_name": "Santoor"}
    },
    {
        "name": "Ustad Amir Khan",
        "instrument_id": None,
        "bio": "Founder of the Indore gharana, Ustad Amir Khan was known for his deeply meditative, slow-paced (ati-vilambit) khayal renditions and his intellectual approach to music.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Pandit Kumar Gandharva",
        "instrument_id": None,
        "bio": "A highly original and rebellious vocalist who broke away from strict gharana traditions. He is famous for his innovative raag creations and Nirguni bhajans.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Begum Akhtar",
        "instrument_id": None,
        "bio": "Known as 'Mallika-e-Ghazal' (Queen of Ghazals), Begum Akhtar was the foremost exponent of Thumri, Dadra, and Ghazal in the 20th century.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Ustad Bade Ghulam Ali Khan",
        "instrument_id": None,
        "bio": "A legendary vocalist of the Patiala gharana. He possessed a voice of extraordinary range and flexibility, equally adept at majestic Khayals and romantic Thumris.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Pandit Jasraj",
        "instrument_id": None,
        "bio": "The doyen of the Mewati gharana, Pandit Jasraj was celebrated for his rich, sonorous voice, spiritual depth, and his unique jugalbandi concept called 'Jasrangi'.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Ustad Vilayat Khan",
        "instrument_id": None,
        "bio": "A revolutionary Sitar maestro who introduced the 'Gayaki Ang' (vocal style) to the sitar, making the instrument closely mimic the nuances of the human voice.",
        "metadata_json": {"instrument_name": "Sitar"}
    },
    {
        "name": "Ustad Alla Rakha",
        "instrument_id": None,
        "bio": "A legendary Tabla maestro of the Punjab gharana. He frequently accompanied Ravi Shankar and played a pivotal role in popularizing the tabla globally.",
        "metadata_json": {"instrument_name": "Tabla"}
    },
    {
        "name": "Pandit Ram Narayan",
        "instrument_id": None,
        "bio": "Pandit Ram Narayan is credited with elevating the Sarangi from a mere accompanying instrument to a respected solo concert instrument.",
        "metadata_json": {"instrument_name": "Sarangi"}
    },
    {
        "name": "M.S. Subbulakshmi",
        "instrument_id": None,
        "bio": "A legendary Carnatic vocalist and the first musician to be awarded the Bharat Ratna. Her renditions of devotionals like the Venkateshwara Suprabhatam are iconic.",
        "metadata_json": {"instrument_name": "Vocal (Carnatic)"}
    },
    {
        "name": "U. Srinivas",
        "instrument_id": None,
        "bio": "A child prodigy who adapted the Western mandolin for Carnatic classical music. 'Mandolin' Srinivas achieved global acclaim before his tragic early passing.",
        "metadata_json": {"instrument_name": "Mandolin"}
    },
    {
        "name": "L. Subramaniam",
        "instrument_id": None,
        "bio": "A highly acclaimed violinist, composer, and conductor trained in both Carnatic and Western classical music, known for his global fusion projects.",
        "metadata_json": {"instrument_name": "Violin"}
    },
    {
        "name": "Girija Devi",
        "instrument_id": None,
        "bio": "Known as the 'Queen of Thumri', Girija Devi was a stalwart of the Benaras gharana, celebrated for her mastery over semi-classical forms.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Pandit Nikhil Banerjee",
        "instrument_id": None,
        "bio": "A profoundly brilliant Sitar maestro of the Maihar gharana, known for his introspective, deeply spiritual, and technically flawless playing.",
        "metadata_json": {"instrument_name": "Sitar"}
    },
    {
        "name": "Prabha Atre",
        "instrument_id": None,
        "bio": "A senior vocalist of the Kirana gharana, known for her aesthetic perfection, compositions (bandishes), and academic contributions to music.",
        "metadata_json": {"instrument_name": "Vocal"}
    },
    {
        "name": "Annapurna Devi",
        "instrument_id": None,
        "bio": "A reclusive genius of the Surbahar, daughter of Allauddin Khan, and teacher to giants like Hariprasad Chaurasia and Nikhil Banerjee.",
        "metadata_json": {"instrument_name": "Surbahar"}
    },
    {
        "name": "Zia Mohiuddin Dagar",
        "instrument_id": None,
        "bio": "A master of the Rudra Veena who revitalized the instrument by redesigning it to play slower, deeper notes for Dhrupad music.",
        "metadata_json": {"instrument_name": "Rudra Veena"}
    },
    {
        "name": "Pandit Anindo Chatterjee",
        "instrument_id": None,
        "bio": "One of India's most accomplished Tabla players, representing the Farrukhabad gharana. Known for his crisp clarity and immense repertoire.",
        "metadata_json": {"instrument_name": "Tabla"}
    }
]

for item in artists:
    item["image_url"] = item["name"].lower().replace(' ', '-')

with open(os.path.join(data_dir, 'artists.json'), 'w', encoding='utf-8') as f:
    json.dump(artists, f, indent=2, ensure_ascii=False)

print("Data generation complete!")
