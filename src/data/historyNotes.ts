export interface HistoryNoteItem {
  id: string;
  region: 'world' | 'nepal' | 'south_asia';
  era: string;
  title: string;
  period: string;
  iconName: string;
  keyFacts: string[];
  importantFigures: string[];
  keyReforms: string[];
  nepaliSummary: string;
  subcategory: string;
}

export const WORLD_HISTORY_NOTES: HistoryNoteItem[] = [
  {
    id: 'world_mesopotamia',
    region: 'world',
    era: 'Ancient World Civilizations',
    title: 'Mesopotamia & The Fertile Crescent (मेसोपोटामियाको सभ्यता)',
    period: '~3500 BCE – 539 BCE',
    iconName: 'Landmark',
    subcategory: 'World History: Ancient Civilizations (Mesopotamia, Egypt, Greece, Rome, China)',
    keyFacts: [
      'Often called the "Cradle of Civilization", located between the Tigris and Euphrates rivers (modern-day Iraq, Kuwait, Syria).',
      'The Sumerians invented Cuneiform (~3400 BCE), the earliest known writing system using wedge-shaped stylus on clay tablets.',
      'Sumerians developed the sexagesimal (base 60) numeral system (giving us 60 seconds in a minute, 60 minutes in an hour, and 360 degrees in a circle).',
      'The Epic of Gilgamesh from Uruk is the oldest surviving major work of epic world literature.',
      'Babylonian King Hammurabi (~1750 BCE) enacted the Code of Hammurabi with 282 codified laws based on the principle "Lex Talionis" ("An eye for an eye, a tooth for a tooth").',
      'King Nebuchadnezzar II constructed the legendary Hanging Gardens of Babylon (one of the Seven Wonders of the Ancient World) and the Ishtar Gate.'
    ],
    importantFigures: ['King Hammurabi (Babylon)', 'Sargon of Akkad (First Empire Builder)', 'Nebuchadnezzar II', 'Gilgamesh of Uruk'],
    keyReforms: ['Codification of statutory law (Code of Hammurabi)', 'Cuneiform script & astronomical records', 'Sexagesimal mathematics (60-minute hour, 360° circle)'],
    nepaliSummary: 'टाइग्रिस र युफ्रेटिस नदीको बीचमा विकसित मेसोपोटामियालाई "सभ्यताको उद्गम थलो" मानिन्छ। सुमेरियनहरूले क्युनिफर्म (Cuneiform) लिपि र ६० मा आधारित गणितीय प्रणाली विकास गरे। राजा हम्मुराबीले "आँखाको बदला आँखा" भन्ने लिखित कानुन (Code of Hammurabi) बनाएका थिए।'
  },
  {
    id: 'world_egypt',
    region: 'world',
    era: 'Ancient World Civilizations',
    title: 'Ancient Egypt & The Pharaohs (प्राचीन इजिप्ट र पिरामिड सभ्यता)',
    period: '~3100 BCE – 30 BCE',
    iconName: 'Crown',
    subcategory: 'World History: Ancient Civilizations (Mesopotamia, Egypt, Greece, Rome, China)',
    keyFacts: [
      'Developed along the life-giving Nile River ("The Gift of the Nile" as coined by the Greek historian Herodotus).',
      'King Menes (Narmer) unified Upper and Lower Egypt in ~3100 BCE, founding the First Dynasty with Memphis as capital.',
      'During the Old Kingdom ("Age of the Pyramids"), the Great Pyramid of Giza was constructed for Pharaoh Khufu (Cheops) around 2560 BCE.',
      'Written communication utilized Hieroglyphics, decoded in 1822 by Jean-François Champollion using the trilingual Rosetta Stone (196 BCE).',
      'New Kingdom (Golden Age) saw legendary rulers: Queen Hatshepsut (prolific female pharaoh & builder), Akhenaten (monotheism worshipping Aten), Tutankhamun (intact tomb discovered by Howard Carter in 1922), and Ramses II (Ramses the Great, who signed the Treaty of Kadesh with Hittites—the earliest known peace treaty in 1259 BCE).',
      'Ended with the death of Cleopatra VII and Roman annexation by Octavian (Augustus) in 30 BCE.'
    ],
    importantFigures: ['Khufu (Cheops)', 'Hatshepsut', 'Ramses II (The Great)', 'Tutankhamun', 'Cleopatra VII', 'Champollion'],
    keyReforms: ['Monumental stone architecture & engineering', 'Hieroglyphic & Papyrus record-keeping', 'Treaty of Kadesh (Earliest international peace pact)', '365-day solar calendar'],
    nepaliSummary: 'नाइल नदीको किनारमा फस्टाएको इजिप्टको सभ्यता पिरामिड, ममी, र हाइरोग्लिफिक्स लिपिका लागि प्रसिद्ध छ। राजा खुफुले गिजाको विशाल पिरामिड बनाएका थिए। सन् १८२२ मा रोसेटा स्टोनको सहयोगमा फ्रान्सेली विद्वान साम्पोलियनले हाइरोग्लिफिक्स लिपि पढेका थिए।'
  },
  {
    id: 'world_greece',
    region: 'world',
    era: 'Classical Antiquity',
    title: 'Classical Greece & Hellenic Golden Age (प्राचीन ग्रीक सभ्यता र दर्शन)',
    period: '~800 BCE – 146 BCE',
    iconName: 'Sparkles',
    subcategory: 'World History: Ancient Civilizations (Mesopotamia, Egypt, Greece, Rome, China)',
    keyFacts: [
      'Structured as independent city-states (Polis), primarily democratic Athens (cultural, maritime center) and militaristic Sparta (oligarchy).',
      'Cleisthenes introduced "Demokratia" (rule by the people) in Athens in 508 BCE. Pericles led the Athenian Golden Age (construction of Parthenon on Acropolis).',
      'Greco-Persian Wars (499–449 BCE): Historic battles of Marathon (490 BCE - Pheidippides messenger legend), Thermopylae (480 BCE - King Leonidas and 300 Spartans), and Naval Battle of Salamis (480 BCE).',
      'Birthplace of Western philosophy: Socrates (Socratic dialectic method), Plato (The Republic, founded the Academy), Aristotle (father of logic, biology, ethics, tutor to Alexander).',
      'Birthplace of Western Theatre (Aeschylus, Sophocles, Euripides) and the Olympic Games (held at Olympia every 4 years starting 776 BCE).',
      'Alexander the Great of Macedon (356–323 BCE) conquered the Persian Achaemenid Empire, Egypt, and marched to the Indus River, spreading Hellenistic culture throughout Asia and the Mediterranean.'
    ],
    importantFigures: ['Pericles', 'Socrates', 'Plato', 'Aristotle', 'Alexander the Great', 'Leonidas I', 'Homer', 'Herodotus'],
    keyReforms: ['Direct participatory democracy in Athens', 'Socratic philosophy & scientific inquiry', 'Olympic Games (776 BCE)', 'Hellenistic cultural synthesis'],
    nepaliSummary: 'एथेन्स र स्पार्टाजस्ता नगर-राज्यहरू भएको ग्रीक सभ्यता लोकतन्त्र, दर्शन, ओलम्पिक (७७६ ईसा पूर्व) र नाटकको जन्मथलो हो। सुकरात, प्लेटो र अरस्तुले पश्चिमी दर्शनको जग बसाले भने अलेक्ज्यान्डर द ग्रेटले विश्वभर हेलिनिस्टिक संस्कृतिको विस्तार गरे।'
  },
  {
    id: 'world_rome',
    region: 'world',
    era: 'Classical Antiquity',
    title: 'Roman Republic & Roman Empire (रोमन गणतन्त्र र साम्राज्य)',
    period: '753 BCE – 476 CE (West) / 1453 CE (East)',
    iconName: 'Shield',
    subcategory: 'World History: Ancient Civilizations (Mesopotamia, Egypt, Greece, Rome, China)',
    keyFacts: [
      'Founded traditionally by Romulus and Remus in 753 BCE. Transitioned from monarchy to the Roman Republic in 509 BCE led by the Senate and Consuls.',
      'The Twelve Tables (450 BCE) established the earliest written statutory foundation of Roman civil and public law.',
      'Punic Wars (264–146 BCE): Three monumental wars between Rome and Carthage, famous for Carthaginian general Hannibal crossing the Alps with war elephants.',
      'Fall of Republic: Julius Caesar crossed the Rubicon river in 49 BCE, appointed dictator for life, and was assassinated on the Ides of March (March 15, 44 BCE) by Brutus and senators.',
      'Octavian became Augustus Caesar in 27 BCE, inaugurating the Roman Empire and the "Pax Romana" (200 years of Roman imperial peace and prosperity).',
      'Engineering marvels: Aqueducts, Roman roads ("All roads lead to Rome"), Colosseum, Pantheon, concrete vaulting.',
      'Emperor Constantine the Great legalized Christianity with the Edict of Milan (313 CE) and moved the capital to Byzantium (Constantinople) in 330 CE.',
      'Western Roman Empire fell in 476 CE when Germanic Chieftain Odoacer deposed Emperor Romulus Augustulus.'
    ],
    importantFigures: ['Julius Caesar', 'Augustus Caesar', 'Cicero', 'Hannibal Barca', 'Constantine the Great', 'Marcus Aurelius', 'Justinian I'],
    keyReforms: ['Roman Law & Jurisprudence (Twelve Tables & Justinian Code)', 'Republican Senate representation', 'Pioneering infrastructure (Aqueducts, Concrete, Grid Roads)', 'Julian Calendar (365 days + leap year)'],
    nepaliSummary: 'सन् ५०९ ईसा पूर्वमा गणतन्त्र बनेको रोमले प्युनिक युद्धमा कार्थेजलाई हरायो। जुलियस सिजरको हत्या (४४ ईसा पूर्व) पछि अगस्टस सिजरले रोमन साम्राज्य सुरु गरे। रोमन कानुन, सडक सञ्जाल र वास्तुकलाले आधुनिक विश्वलाई गहिरो प्रभाव पारेको छ। सन् ४७६ मा पश्चिमी रोमन साम्राज्यको पतन भयो।'
  },
  {
    id: 'world_china',
    region: 'world',
    era: 'Ancient & Imperial East Asia',
    title: 'Imperial China & The Silk Road (प्राचीन चिनियाँ सभ्यता र सिल्क रोड)',
    period: '~2070 BCE – 1912 CE',
    iconName: 'Landmark',
    subcategory: 'World History: Ancient Civilizations (Mesopotamia, Egypt, Greece, Rome, China)',
    keyFacts: [
      'Originated in the fertile Yellow River (Huang He) and Yangtze River basins.',
      'Philosophical golden age during the Eastern Zhou dynasty (Hundred Schools of Thought): Confucius (Confucianism - ethics, filial piety), Laozi (Daoism - harmony with nature), Han Feizi (Legalism).',
      'Qin Shi Huang (221 BCE) unified China, declared himself the First Emperor (Qin Dynasty), standardized currency, weights, and Chinese script, built the Terracotta Army at Xi\'an, and connected the Great Wall of China.',
      'Han Dynasty (202 BCE – 220 CE): Established the civil service examinations based on merit and opened the Silk Road trade route linking Chang\'an to Rome and India.',
      'Four Great Inventions of Ancient China: Papermaking (Cai Lun, 105 CE), Woodblock/Movable Type Printing (Bi Sheng), Gunpowder (Tang Dynasty 9th century), and the Magnetic Compass (Han/Song Dynasty).',
      'Tang and Song Dynasties: Golden ages of poetry (Li Bai, Du Fu), landscape painting, porcelain, and paper banknotes (Jiaozi).'
    ],
    importantFigures: ['Confucius (Kong Fuzi)', 'Laozi', 'Qin Shi Huang', 'Emperor Wu of Han', 'Cai Lun', 'Zheng He'],
    keyReforms: ['Civil Service Examination (Imperial meritocracy)', 'Standardized script, weights, and coinage', 'Establishment of the Silk Road Eurasian trade network', 'Four Great Inventions (Paper, Compass, Gunpowder, Printing)'],
    nepaliSummary: 'ह्वाङ्हो नदी किनारमा हुर्किएको चिनियाँ सभ्यतामा कन्फ्युसियस र लाओत्सेका दर्शन जन्मिए। किन सि हुआङले चीनलाई एकीकृत गरी ग्रेट वाल र टेराकोटा सेना बनाए। चीनले कागज, कम्पास, बारुद र छापाखानाको आविष्कार गरी सिल्क रोडमार्फत विश्व व्यापार विस्तार गर्‍यो।'
  },
  {
    id: 'world_islamic_golden_age',
    region: 'world',
    era: 'Medieval World Era',
    title: 'Islamic Golden Age & Caliphates (इस्लामी स्वर्ण युग र ज्ञानको प्रसार)',
    period: '8th Century – 14th Century CE',
    iconName: 'Zap',
    subcategory: 'World History: Medieval, Islamic Golden Age & Silk Road',
    keyFacts: [
      'Centered during the Abbasid Caliphate in Baghdad with the establishment of the Grand Library "House of Wisdom" (Bayt al-Hikma) under Caliph Harun al-Rashid and Al-Ma\'mun.',
      'Scholars translated and preserved classical Greek, Persian, Indian, and Roman scientific and philosophical texts into Arabic, which later fueled the European Renaissance.',
      'Muhammad ibn Musa al-Khwarizmi founded Algebra (from his book "Kitab al-Jabr wa-l-Muqabala") and introduced Hindu-Arabic numerals and the concept of Algorithms (derived from his name).',
      'Ibn Sina (Avicenna) wrote "The Canon of Medicine" (Al-Qanun fi al-Tibb), which served as the standard medical textbook across Europe and Asia for over 600 years.',
      'Ibn al-Haytham (Alhazen) authored "The Book of Optics", founding modern optics and the scientific experimental method.',
      'Ibn Battuta (1304–1369 CE) traveled over 73,000 miles across Africa, the Middle East, Central Asia, India, and China, documenting medieval global societies in the "Rihla".'
    ],
    importantFigures: ['Al-Khwarizmi (Father of Algebra)', 'Avicenna (Ibn Sina)', 'Alhazen (Ibn al-Haytham)', 'Averroes (Ibn Rushd)', 'Ibn Battuta', 'Harun al-Rashid'],
    keyReforms: ['Institutionalization of academic research at House of Wisdom', 'Foundations of Algebra, Optics, and Modern Pharmacopoeia', 'Preservation and critical commentary of Greco-Roman philosophy'],
    nepaliSummary: '८औँ देखि १४औँ शताब्दीसम्म बगदादको "हाउस अफ विज्डम" केन्द्र रहेको यस युगमा अल-ख्वारिज्मीले बीजगणित (Algebra), इब्न सिनाले आधुनिक चिकित्साशास्त्र (The Canon of Medicine), र इब्न अल-हैथमले प्रकाशशास्त्र विकास गरे। यिनीहरूले सुरक्षित राखेका ज्ञानले पछि युरोपेली पुनर्जागरणलाई बल दियो।'
  },
  {
    id: 'world_crusades_mongols',
    region: 'world',
    era: 'Medieval World Era',
    title: 'The Crusades, Mongols & Medieval Feudalism (क्रुसेड, मङ्गोल साम्राज्य र मध्यकाल)',
    period: '1095 CE – 1400s CE',
    iconName: 'Shield',
    subcategory: 'World History: Medieval, Islamic Golden Age & Silk Road',
    keyFacts: [
      'The Crusades (1095–1291 CE): A series of religious wars initiated by Pope Urban II\'s speech at the Council of Clermont to reclaim Jerusalem and the Holy Land from Muslim rule.',
      'First Crusade (1099 CE) captured Jerusalem; Third Crusade (1189–1192) pitted King Richard the Lionheart of England against Sultan Saladin (Salah ad-Din), ending in the Treaty of Jaffa allowing unarmed Christian pilgrims access.',
      'Mongol Empire: Founded by Temüjin (Genghis Khan) in 1206, becoming the largest contiguous land empire in world history, stretching from the Sea of Japan to Eastern Europe.',
      '"Pax Mongolica" (Mongol Peace) stabilized the Silk Road, enabling unprecedented cross-continental commerce, diplomacy, and travel (such as Marco Polo\'s journeys to Kublai Khan\'s court).',
      'The Black Death (Bubonic Plague, 1346–1353 CE): Swept along trade routes, killing an estimated 75–200 million people (30–60% of Europe\'s population), causing massive social, economic, and feudal upheavals.'
    ],
    importantFigures: ['Genghis Khan', 'Kublai Khan', 'Saladin (Salah ad-Din)', 'Richard the Lionheart', 'Marco Polo', 'Pope Urban II'],
    keyReforms: ['Yassa (Unified Mongol legal code)', 'Yam pony express messenger courier system', 'Decline of European feudal manorialism after the Black Death'],
    nepaliSummary: '१०९५ मा पोप अर्बन द्वितीयले जेरुसेलमका लागि क्रुसेड धर्मयुद्ध सुरु गरे। १२०६ मा चंगेज खानले विश्वकै विशाल मङ्गोल साम्राज्य स्थापना गरे जसले सिल्क रोडलाई सुरक्षित बनायो। १३४६-१३५३ को ब्ल्याक डेथ (प्लेग) ले युरोपको आधा जनसंख्या सखाप पार्दै सामन्तवादको अन्त्य गर्‍यो।'
  },
  {
    id: 'world_renaissance',
    region: 'world',
    era: 'Early Modern Era',
    title: 'European Renaissance & Scientific Revolution (युरोपेली पुनर्जागरण र वैज्ञानिक क्रान्ति)',
    period: '14th Century – 17th Century CE',
    iconName: 'Palette',
    subcategory: 'World History: Renaissance, Enlightenment & Age of Revolutions',
    keyFacts: [
      'The Renaissance ("Rebirth") began in 14th-century Florence (Italy), fostered by wealthy patrons like the Medici family, transitioning Europe from medieval scholasticism to Humanism.',
      'Johannes Gutenberg invented the movable-type printing press around 1440 in Mainz, Germany; the Gutenberg Bible (1455) democratized literacy, science, and religious literature.',
      'Master artists: Leonardo da Vinci (Mona Lisa, The Last Supper, Vitruvian Man), Michelangelo (Sistine Chapel ceiling, Statue of David), Raphael (The School of Athens).',
      'Protestant Reformation: In 1517, German monk Martin Luther nailed his 95 Theses to the Wittenberg castle church door, criticizing papal indulgences and sparking Protestantism.',
      'Scientific Revolution: Nicolaus Copernicus proposed the Heliocentric model (1543, Earth revolves around Sun); Galileo Galilei used telescope astronomy to confirm Copernicus; Johannes Kepler discovered laws of planetary motion; Sir Isaac Newton published "Philosophiae Naturalis Principia Mathematica" (1687) detailing universal gravitation and laws of motion.'
    ],
    importantFigures: ['Leonardo da Vinci', 'Michelangelo', 'Johannes Gutenberg', 'Martin Luther', 'Nicolaus Copernicus', 'Galileo Galilei', 'Sir Isaac Newton'],
    keyReforms: ['Movable type typography (Gutenberg, 1440)', 'Scientific empiricism and mathematical physics (Newton)', 'Secular humanism in arts and education', 'Protestant Reformation breaking papal religious monopoly'],
    nepaliSummary: 'इटालीको फ्लोरेन्सबाट सुरु भएको पुनर्जागरणले मानववाद र कलालाई नयाँ उचाइ दियो। १४४० मा गुटेनबर्गले छापाखानाको आविष्कार गरे। १५१७ मा मार्टिन लुथरले प्रोटेस्टेन्ट आन्दोलन थाले। कोपर्निकस, ग्यालिलियो र न्युटनले सौर्यमण्डल र गुरुत्वाकर्षणका नियम प्रतिपादन गरी वैज्ञानिक क्रान्ति ल्याए।'
  },
  {
    id: 'world_discovery_colonialism',
    region: 'world',
    era: 'Early Modern Era',
    title: 'Age of Discovery & Global Colonization (भौगोलिक खोज र विश्व उपनिवेशवाद)',
    period: '15th Century – 18th Century CE',
    iconName: 'Compass',
    subcategory: 'World History: Renaissance, Enlightenment & Age of Revolutions',
    keyFacts: [
      'Driven by the fall of Constantinople (1453) which blocked land trade routes to India and China, prompting European powers to seek direct maritime ocean routes.',
      'Portuguese explorers: Prince Henry the Navigator founded nautical schools; Bartolomeu Dias rounded the Cape of Good Hope (1488); Vasco da Gama reached Calicut (India) in 1498.',
      'Christopher Columbus (sponsored by Spanish monarchs Ferdinand and Isabella) sailed across the Atlantic in 1492, landing in the Bahamas (Americas).',
      'Ferdinand Magellan\'s Spanish expedition (1519–1522, completed by Juan Sebastián Elcano) achieved the first recorded circumnavigation of the globe.',
      'Treaty of Tordesillas (1494): Pope Alexander VI divided the newly discovered non-European world between the Spanish and Portuguese empires along an Atlantic meridian.',
      'Columbian Exchange: Massive transfer of plants, animals, culture, human populations, and communicable diseases between the Old World (Europe, Asia, Africa) and New World (Americas) (e.g., potatoes, maize, tomatoes, horses, smallpox).',
      'Transatlantic Triangular Slave Trade: Forcible enslavement and transport of over 12 million Africans to plantations across the Americas from the 16th to 19th centuries.'
    ],
    importantFigures: ['Vasco da Gama', 'Christopher Columbus', 'Ferdinand Magellan', 'Bartolomeu Dias', 'Amerigo Vespucci', 'Hernán Cortés'],
    keyReforms: ['Global maritime navigation mapping', 'Columbian agricultural and biological exchange', 'Rise of chartered joint-stock colonial monopolies (East India Companies)'],
    nepaliSummary: '१४५३ मा कन्स्टान्टिनोपलको पतनपछि युरोपेलीहरूले समुद्री मार्ग खोज्न थाले। १४९२ मा कोलम्बसले अमेरिका र १४९८ मा भास्को दा गामाले भारतको समुद्री मार्ग पत्ता लगाए। म्यागेलनको टोलीले पहिलोपटक पृथ्वीको जलयात्रा पुरा गर्‍यो। यसले विश्वव्यापी व्यापार, कोलोम्बियन एक्सचेन्ज र उपनिवेशवाद जन्मायो।'
  },
  {
    id: 'world_enlightenment_revolutions',
    region: 'world',
    era: 'Age of Revolutions',
    title: 'The Enlightenment & Atlantic Revolutions (ज्ञानोदय र विश्व क्रान्तिहरू)',
    period: '1685 – 1848 CE',
    iconName: 'Zap',
    subcategory: 'World History: Renaissance, Enlightenment & Age of Revolutions',
    keyFacts: [
      'The Age of Enlightenment promoted reason, liberty, separation of powers (Montesquieu), social contract theory (Jean-Jacques Rousseau, John Locke - natural rights to life, liberty, property), and freedom of speech/religion (Voltaire).',
      'American Revolution (1775–1783): 13 American colonies revolted against British "Taxation without representation" (Boston Tea Party 1773). Adopted the Declaration of Independence on July 4, 1776 (authored by Thomas Jefferson); George Washington led Continental Army; finalized by Treaty of Paris (1783) and US Constitution (1787).',
      'French Revolution (1789–1799): Triggered by financial bankruptcy, feudal inequality (Three Estates), and starvation. Began with the Storming of the Bastille on July 14, 1789. Adopted the "Declaration of the Rights of Man and of the Citizen". King Louis XVI and Queen Marie Antoinette executed by guillotine (1793). Reign of Terror led by Maximilien Robespierre.',
      'Rise of Napoleon Bonaparte: Crowned Emperor of the French in 1804, established the Napoleonic Code (foundation of civil law across Europe), conquered continental Europe until defeat at the Battle of Waterloo (1815) by Duke of Wellington.',
      'Haitian Revolution (1791–1804): Led by Toussaint Louverture, enslaved Africans revolted against French colonial rule, establishing Haiti as the world\'s first free Black republic and the first nation to permanently abolish slavery.'
    ],
    importantFigures: ['John Locke', 'Voltaire', 'Jean-Jacques Rousseau', 'George Washington', 'Thomas Jefferson', 'Napoleon Bonaparte', 'Toussaint Louverture', 'Robespierre'],
    keyReforms: ['Napoleonic Code (Civil legal codification)', 'Declaration of Rights of Man & Citizen (Liberty, Equality, Fraternity)', 'US Bill of Rights and constitutional separation of powers', 'Abolition of absolute monarchies in favor of constitutionalism'],
    nepaliSummary: 'जोन लक र रुसोका विचारले ज्ञानोदय ल्याए। १७७६ मा अमेरिकी क्रान्ति (स्वतन्त्रता घोषणा) र १७८९ मा फ्रान्सेली क्रान्ति (बास्टिल जेल तोडफोड, "स्वतन्त्रता, समानता, भातृत्व") भयो। नेपोलियन बोनापार्टले नेपोलियन कोड लागू गरे भने हाइटिमा तुसाँ लुभरत्यूरले दासप्रथा अन्त्य गर्ने पहिलो सफल विद्रोह गरे।'
  },
  {
    id: 'world_industrial_revolution',
    region: 'world',
    era: 'Modern Era',
    title: 'The Industrial Revolution & Rise of Modern Capitalism (औद्योगिक क्रान्ति)',
    period: '~1760 – 1914 CE',
    iconName: 'Zap',
    subcategory: 'World History: Renaissance, Enlightenment & Age of Revolutions',
    keyFacts: [
      'First Industrial Revolution began in Great Britain (mid-18th century) fueled by abundant coal, iron ore, capital from trade, and agricultural improvements.',
      'Key mechanical inventions: James Hargreaves\' Spinning Jenny (1764), Richard Arkwright\'s Water Frame, and James Watt\'s commercial steam engine (1769).',
      'Transportation revolution: George Stephenson built the first public intercity railway line using steam locomotives ("Rocket", 1830); steamships enabled rapid oceanic freight.',
      'Second Industrial Revolution (late 19th - early 20th century): Centered on steel (Bessemer process), chemicals, electricity (Thomas Edison, Nikola Tesla), petroleum, internal combustion engines (Karl Benz, Henry Ford assembly line), and telecommunications (Alexander Graham Bell telephone, Guglielmo Marconi wireless radio).',
      'Socio-economic impact: Rapid urbanization, emergence of the industrial working class (proletariat), labor unions, factory safety legislation, and ideological clash between Adam Smith\'s free-market capitalism ("The Wealth of Nations", 1776) and Karl Marx / Friedrich Engels\' socialism ("The Communist Manifesto", 1848).'
    ],
    importantFigures: ['James Watt', 'George Stephenson', 'Henry Bessemer', 'Thomas Edison', 'Nikola Tesla', 'Adam Smith', 'Karl Marx'],
    keyReforms: ['Transition from agrarian/handicraft to mechanised factory production', 'Expansion of railways, steam navigation & electrical grids', 'Labor reform acts (8-hour workday, ban on child labor)', 'Birth of modern economic ideologies (Capitalism vs Socialism)'],
    nepaliSummary: '१८औँ शताब्दीको मध्यमा बेलायतबाट सुरु भएको औद्योगिक क्रान्तिमा जेम्स वाटको बाफ इन्जिन, स्टिफन्सनको रेल, र बिजुली/पेट्रोलियमको प्रयोगले उत्पादन र यातायातमा युगान्तकारी परिवर्तन ल्यायो। यसले सहरीकरण, मजदुर संगठन र पुँजीवाद तथा समाजवाद (कार्ल मार्क्स) को विकास गर्‍यो।'
  },
  {
    id: 'world_ww1',
    region: 'world',
    era: '20th Century Conflicts',
    title: 'World War I & The Russian Revolution (पहिलो विश्वयुद्ध र रुसी क्रान्ति)',
    period: '1914 – 1918 CE (Post-war Treaties to 1923)',
    iconName: 'Award',
    subcategory: 'World History: World Wars (WWI & WWII), Cold War & Modern Global Eras',
    keyFacts: [
      'Root causes summarized as M-A-I-N: Militarism, Alliances (Triple Entente vs Triple Alliance), Imperialism, and intense Nationalism.',
      'Immediate trigger: The assassination of Archduke Franz Ferdinand (heir to Austro-Hungarian throne) and his wife Sophie by Serbian nationalist Gavrilo Princip in Sarajevo on June 28, 1914.',
      'Opposing Blocs: Allied Powers (Great Britain, France, Russia, Italy from 1915, USA from 1917, Japan) vs Central Powers (Germany, Austria-Hungary, Ottoman Empire, Bulgaria).',
      'Characterized by brutal Trench Warfare on the Western Front, chemical poison gas (chlorine, mustard gas), tanks, machine guns, submarines (U-boats), and aircraft.',
      'Major Battles: Battle of the Marne (1914), Battle of Verdun (1916 - longest single battle), Battle of the Somme (1916 - over 1 million casualties), Gallipoli Campaign (1915).',
      'Russian Revolution (1917): Tsar Nicholas II abdicated in February 1917. Vladimir Lenin and the Bolsheviks seized power in the October Revolution, signing the Treaty of Brest-Litovsk (1918) to exit WWI and founding the Soviet Union (USSR) in 1922.',
      'Armistice signed on November 11, 1918 ("11th hour of the 11th day of the 11th month").',
      'Treaty of Versailles (June 28, 1919): Imposed harsh "War Guilt" Clause 231, reparations, territorial losses, and demilitarization on Germany, dissolving the Austro-Hungarian and Ottoman Empires, and creating the League of Nations proposed by US President Woodrow Wilson.'
    ],
    importantFigures: ['Archduke Franz Ferdinand', 'Kaiser Wilhelm II', 'Woodrow Wilson', 'David Lloyd George', 'Georges Clemenceau', 'Vladimir Lenin', 'Tsar Nicholas II'],
    keyReforms: ['Establishment of the League of Nations (Geneva, 1920)', 'Collapse of 4 historic empires (Russian, German, Austro-Hungarian, Ottoman)', 'Bolshevik establishment of the world\'s first socialist state (USSR)', 'Redrawing of Middle East borders (Sykes-Picot Agreement)'],
    nepaliSummary: '२८ जुन १९१४ मा सारायेभोमा अस्ट्रियाका राजकुमार फ्रान्ज फर्डिनान्डको हत्यापछि पहिलो विश्वयुद्ध सुरु भयो। मित्रराष्ट्र र केन्द्रीय शक्तिहरूबीच ४ वर्षसम्म चलेको यस युद्धमा ट्याङ्क र रासायनिक हतियार प्रयोग भए। १९१७ को अक्टोबर क्रान्तिले रुसमा लेनिनको नेतृत्वमा सोभियत संघ जन्मायो। १९१९ को भर्साइल्स सन्धिले लिग अफ नेसन्स स्थापना गर्‍यो।'
  },
  {
    id: 'world_interwar_ww2',
    region: 'world',
    era: '20th Century Conflicts',
    title: 'World War II & The Holocaust (दोस्रो विश्वयुद्ध र होलोकास्ट)',
    period: '1939 – 1945 CE',
    iconName: 'Shield',
    subcategory: 'World History: World Wars (WWI & WWII), Cold War & Modern Global Eras',
    keyFacts: [
      'Interwar roots: The Great Depression (Black Tuesday, October 29, 1929) triggered global economic collapse, fueling totalitarian fascism under Benito Mussolini in Italy and Adolf Hitler\'s Nazi Party in Germany (Third Reich), alongside Japanese militarist expansion in Asia (Invasion of Manchuria 1931).',
      'Outbreak: Nazi Germany invaded Poland on September 1, 1939 using Blitzkrieg ("Lightning War") tactics, prompting Britain and France to declare war on Germany on September 3, 1939.',
      'Opposing Blocs: Axis Powers (Germany, Italy, Japan) vs Allied Powers (Great Britain under Winston Churchill, USSR under Joseph Stalin, USA under Franklin D. Roosevelt/Harry S. Truman, China under Chiang Kai-shek, Free French under Charles de Gaulle).',
      'Major Turning Points: Battle of Britain (1940 RAF defense), Operation Barbarossa (Nazi invasion of USSR, June 1941), Attack on Pearl Harbor (Dec 7, 1941 - bringing USA into war), Battle of Midway (June 1942 - US Navy victory in Pacific), Battle of Stalingrad (Aug 1942 – Feb 1943 - catastrophic German defeat on Eastern Front), D-Day Normandy Landings (Operation Overlord, June 6, 1944).',
      'The Holocaust (Shoah): State-sponsored systematic genocide by the Nazi regime resulting in the murder of 6 million European Jews and millions of others in extermination camps like Auschwitz-Birkenau.',
      'End of the War: Hitler committed suicide on April 30, 1945; Germany surrendered on V-E Day (May 8, 1945). The United States dropped atomic bombs on Hiroshima ("Little Boy", Aug 6, 1945) and Nagasaki ("Fat Man", Aug 9, 1945); Japan signed unconditional surrender on USS Missouri on V-J Day (Sept 2, 1945).',
      'Creation of the United Nations (UN): Charter signed on June 26, 1945 in San Francisco, officially established on October 24, 1945 with 51 founding members to prevent future world wars.'
    ],
    importantFigures: ['Winston Churchill', 'Franklin D. Roosevelt', 'Joseph Stalin', 'Adolf Hitler', 'Benito Mussolini', 'General Dwight D. Eisenhower', 'Harry S. Truman', 'General Douglas MacArthur'],
    keyReforms: ['Founding of the United Nations (UN) & Universal Declaration of Human Rights (1948)', 'Nuremberg & Tokyo War Crimes Tribunals (establishing international humanitarian law)', 'Bretton Woods System creating the IMF and World Bank (1944)', 'Dawn of the Atomic/Nuclear Age'],
    nepaliSummary: '१ सेप्टेम्बर १९३९ मा जर्मनीले पोल्यान्डमा आक्रमण गरेपछि दोस्रो विश्वयुद्ध सुरु भयो। स्टालिनग्राडको लडाइँ र ६ जुन १९४४ को डी-डे अवतरण मुख्य मोड थिए। नाजीहरूले ६० लाख यहुदीहरूको नरसंहार (होलोकास्ट) गरे। अगस्ट १९४५ मा हिरोसिमा र नागासाकीमा आणविक बम खसालेपछि युद्ध समाप्त भयो। २४ अक्टोबर १९४५ मा संयुक्त राष्ट्रसंघ (UN) स्थापना भयो।'
  },
  {
    id: 'world_cold_war',
    region: 'world',
    era: 'Post-War Global Era',
    title: 'The Cold War & The Space Race (शीतयुद्ध र अन्तरिक्ष होडबाजी)',
    period: '1947 – 1991 CE',
    iconName: 'Zap',
    subcategory: 'World History: World Wars (WWI & WWII), Cold War & Modern Global Eras',
    keyFacts: [
      'A geopolitical and ideological conflict between two superpowers: the Western capitalist democratic bloc (led by the USA and NATO, formed 1949) vs the Eastern communist bloc (led by the USSR and Warsaw Pact, formed 1955). Winston Churchill declared an "Iron Curtain" had descended across Europe.',
      'Key policies: Truman Doctrine (Containment of communism), Marshall Plan (US economic aid for European reconstruction), and Berlin Airlift (1948–49). Berlin Wall erected in 1961.',
      'Major Proxy Wars: Korean War (1950–1953, dividing peninsula along the 38th Parallel at Panmunjom armistice) and the Vietnam War (1955–1975, Fall of Saigon).',
      'Cuban Missile Crisis (October 1962): 13-day confrontation between US President John F. Kennedy and Soviet Premier Nikita Khrushchev over Soviet nuclear missiles in Cuba—the closest the world came to global nuclear war.',
      'Space Race: USSR launched Sputnik 1 (first artificial satellite, Oct 4, 1957) and Yuri Gagarin (first human in space, April 12, 1961 on Vostok 1); USA achieved the Apollo 11 Moon Landing (Neil Armstrong & Buzz Aldrin, July 20, 1969).',
      'End of Cold War: Mikhail Gorbachev introduced "Glasnost" (openness) and "Perestroika" (economic restructuring) in the late 1980s. The Berlin Wall fell on November 9, 1989. The Soviet Union officially dissolved on December 26, 1991, ending the Cold War.'
    ],
    importantFigures: ['John F. Kennedy', 'Nikita Khrushchev', 'Mikhail Gorbachev', 'Ronald Reagan', 'Yuri Gagarin', 'Neil Armstrong', 'Fidel Castro', 'Mao Zedong'],
    keyReforms: ['Establishment of NATO (1949) & Warsaw Pact (1955)', 'Nuclear Non-Proliferation Treaty (NPT, 1968) & SALT/START disarmament treaties', 'Reunification of Germany (1990)', 'Dissolution of the USSR into 15 sovereign states (1991)'],
    nepaliSummary: 'दोस्रो विश्वयुद्धपछि अमेरिका (पुँजीवाद/नाटो) र सोभियत संघ (साम्यवाद/वारसा) बीच वैचारिक शीतयुद्ध चल्यो। १९६२ को क्युबा मिसाइल संकट, भियतनाम युद्ध, र १९६९ को चन्द्रमामा मानव अवतरण (अपोलो ११) यसका प्रमुख घटना हुन्। गोर्भाचोभको पेरेस्त्रोइका र ग्लासनोस्तपछि १९८९ मा बर्लिनको पर्खाल ढल्यो र १९९१ मा सोभियत संघको विघटनसँगै शीतयुद्ध समाप्त भयो।'
  },
  {
    id: 'world_decolonization_modern',
    region: 'world',
    era: 'Modern Global Era',
    title: 'Decolonization, Civil Rights & The Modern World (उपनिवेशमुक्ति र आधुनिक युग)',
    period: '1945 – Present',
    iconName: 'Globe',
    subcategory: 'Global Treaties, Revolutions, Empires & Historical Luminaries',
    keyFacts: [
      'Decolonization swept Asia and Africa following WWII: India and Pakistan gained independence from Britain in August 1947; Indonesia from the Netherlands (1949); Ghana led by Kwame Nkrumah became the first sub-Saharan colony to gain independence in 1957; "Year of Africa" (1960) saw 17 African nations achieve sovereignty.',
      'Non-Aligned Movement (NAM): Founded at the Belgrade Conference in 1961 by Josip Broz Tito (Yugoslavia), Jawaharlal Nehru (India), Gamal Abdel Nasser (Egypt), Sukarno (Indonesia), and Kwame Nkrumah (Ghana) based on the 1955 Bandung Conference principles.',
      'US Civil Rights Movement: Led by Dr. Martin Luther King Jr. using nonviolent civil disobedience (1963 March on Washington - "I Have a Dream" speech), leading to the Civil Rights Act of 1964 and Voting Rights Act of 1965.',
      'End of Apartheid in South Africa: Decades of struggle led by Nelson Mandela and the African National Congress (ANC). Mandela was released in 1990 after 27 years of imprisonment and elected South Africa\'s first Black president in historic multiracial elections in 1994.',
      'European Integration: Treaty of Rome (1957) founded the EEC; Maastricht Treaty (1992) established the European Union (EU) and single currency (Euro).',
      'The Digital & Information Revolution: Invention of the Transistor (1947), Microprocessor (Intel 4004, 1971), World Wide Web by Tim Berners-Lee at CERN (1989), transforming global commerce and communication.'
    ],
    importantFigures: ['Nelson Mandela', 'Mahatma Gandhi', 'Dr. Martin Luther King Jr.', 'Kwame Nkrumah', 'Jawaharlal Nehru', 'Tim Berners-Lee'],
    keyReforms: ['Universal Declaration of Human Rights (UN 1948)', 'Establishment of the Non-Aligned Movement (NAM)', 'Civil Rights Act (1964) & Voting Rights Act (1965)', 'Dismantling of Apartheid & Truth and Reconciliation Commission (South Africa)', 'Maastricht Treaty creating the European Union (1992)'],
    nepaliSummary: 'दोस्रो विश्वयुद्धपछि एसिया र अफ्रिकामा औपनिवेशिक शासन अन्त्य भयो। भारत (१९४७) र अफ्रिकी देशहरू स्वतन्त्र भए। असंलग्न आन्दोलन (NAM) सुरु भयो। मार्टिन लुथर किङले नागरिक अधिकार र नेल्सन मन्डेलाले दक्षिण अफ्रिकामा रंगभेद (Apartheid) विरुद्ध लडेर १९९४ मा प्रथम अश्वेत राष्ट्रपति बने। टिम बर्नर्स-लीले १९८९ मा वर्ल्ड वाइड वेब (WWW) बनाए।'
  }
];

export const SOUTH_ASIAN_HISTORY_NOTES: HistoryNoteItem[] = [
  {
    id: 'sa_indus_valley',
    region: 'south_asia',
    era: 'Bronze Age South Asia',
    title: 'Indus Valley (Harappan) Civilisation (सिन्धु उपत्यका सभ्यता)',
    period: '~2600 BCE – 1900 BCE',
    iconName: 'Landmark',
    subcategory: 'Ancient & Medieval South Asia (Indus, Maurya, Gupta, Delhi Sultanate, Mughals)',
    keyFacts: [
      'One of the three earliest Bronze Age cradles of civilization (alongside Mesopotamia and Egypt), spanning modern Pakistan and north-west India.',
      'Excavated first at Harappa (1921 by Daya Ram Sahni) and Mohenjodaro ("Mound of the Dead", 1922 by R.D. Banerjee) under Sir John Marshall.',
      'Famous for advanced town planning: Gridiron street layouts, burnt brick multi-story houses, covered underground drainage systems, and the Great Bath at Mohenjodaro.',
      'Major sites: Rakhigarhi (Haryana - largest IVC site), Lothal (Gujarat - world\'s earliest known tidal dockyard), Dholavira (UNESCO site with monumental water reservoirs), Kalibangan (ploughed field and fire altars).',
      'Steatite seals featuring unicorn figures, Pashupati seal (proto-Shiva), and the bronze "Dancing Girl" sculpture from Mohenjodaro.',
      'Script remains undeciphered (Boustrophedon script written right-to-left and left-to-right alternately).'
    ],
    importantFigures: ['Sir John Marshall', 'Daya Ram Sahni', 'R.D. Banerjee'],
    keyReforms: ['Standardized weights and measures (binary & decimal systems)', 'Sanitary underground drainage and urban engineering', 'Maritime tidal dockyard construction (Lothal)'],
    nepaliSummary: 'हडप्पा र मोहेन्जोदारोमा पत्ता लागेको सिन्धु उपत्यका सभ्यता उन्नत नगर योजना, पक्की इँटा, ढल निकास प्रणाली र विशाल स्नानगृहका लागि प्रसिद्ध छ। लोथलमा प्राचीन बन्दरगाह थियो भने राखिगढी सबैभन्दा ठूलो क्षेत्र हो।'
  },
  {
    id: 'sa_maurya_empire',
    region: 'south_asia',
    era: 'Classical South Asia',
    title: 'The Mauryan Empire & Ashoka the Great (मौर्य साम्राज्य र सम्राट अशोक)',
    period: '322 BCE – 185 BCE',
    iconName: 'Crown',
    subcategory: 'Ancient & Medieval South Asia (Indus, Maurya, Gupta, Delhi Sultanate, Mughals)',
    keyFacts: [
      'Founded by Chandragupta Maurya with the guidance of his guru and Prime Minister Chanakya (Kautilya / Vishnugupta), who authored the treatise "Arthashastra" on statecraft and economic policy.',
      'Chandragupta defeated Seleucus I Nicator (general of Alexander), receiving Megasthenes as the Greek ambassador, who wrote the descriptive chronicle "Indica".',
      'Emperor Ashoka the Great (ruled ~268–232 BCE): Fought the bloody Kalinga War (261 BCE, recorded on Major Rock Edict XIII), witnessed the carnage, and embraced Buddhism (Dhamma) under monk Upagupta.',
      'Ashoka erected Major and Minor Rock Edicts and Pillar Edicts across the subcontinent in Brahmi and Kharosthi scripts.',
      'Ashoka visited Lumbini (Nepal) in his 20th regnal year (~249 BCE) and erected the Ashoka Pillar at Lumbini marking the birthplace of Lord Gautama Buddha ("Hida Budhe Jate Sakyamuniti").',
      'The Lion Capital of Ashoka at Sarnath was adopted as the National Emblem of India in 1950.'
    ],
    importantFigures: ['Chandragupta Maurya', 'Chanakya (Kautilya)', 'Emperor Ashoka the Great', 'Megasthenes', 'Bindusara'],
    keyReforms: ['Arthashastra governance and spy networks', 'Propagation of Ashoka\'s Dhamma (tolerance, non-violence, public welfare)', 'Erection of Ashoka Pillars (including Lumbini and Gotihawa in Nepal)', 'Convening of the Third Buddhist Council at Pataliputra'],
    nepaliSummary: 'चन्द्रगुप्त मौर्य र चाणक्यले स्थापना गरेको मौर्य साम्राज्यका महान् सम्राट अशोकले कलिङ्ग युद्ध (२६१ ईसा पूर्व) पछि बौद्ध धर्म अँगाले। सम्राट अशोकले नेपालको लुम्बिनीमा आएर बुद्ध जन्मस्थल प्रमाणित गर्ने ऐतिहासिक "अशोक स्तम्भ" स्थापना गरेका थिए।'
  },
  {
    id: 'sa_gupta_empire',
    region: 'south_asia',
    era: 'Golden Age of India',
    title: 'The Gupta Empire & Golden Age (गुप्त साम्राज्य र स्वर्ण युग)',
    period: '319 CE – 543 CE',
    iconName: 'Sparkles',
    subcategory: 'Ancient & Medieval South Asia (Indus, Maurya, Gupta, Delhi Sultanate, Mughals)',
    keyFacts: [
      'Founded by Sri Gupta; consolidated by Chandragupta I (who assumed the title Maharajadhiraja in 319 CE).',
      'Samudragupta (335–380 CE) was designated the "Napoleon of India" by historian V.A. Smith due to his undefeated military campaigns recorded on the Allahabad Pillar Inscription (Prayag Prashasti) composed by court poet Harisena.',
      'Chandragupta II (Vikramaditya) presided over the artistic peak with his court of "Navaratnas" (Nine Jewels), including Sanskrit dramatist Kalidasa (author of "Abhijnanasakuntalam" and "Meghaduta") and astronomer Varahamihira.',
      'Chinese Buddhist pilgrim Faxian (Fa-Hien) visited India during Chandragupta II\'s reign, documenting social tranquility and Buddhist monastic life.',
      'Nalanda Mahavihara (University), the premier international residential university of the ancient Buddhist world, was founded during the reign of Kumaragupta I (~5th century CE).',
      'Astronomer-mathematician Aryabhata authored "Aryabhatiya" (499 CE), discovering that the Earth rotates on its axis, calculating the value of Pi (π ≈ 3.1416), and formulating lunar/solar eclipse mechanics.'
    ],
    importantFigures: ['Samudragupta', 'Chandragupta II (Vikramaditya)', 'Kalidasa', 'Aryabhata', 'Kumaragupta I', 'Faxian'],
    keyReforms: ['Founding of Nalanda University', 'Mathematical breakthroughs (concept of Zero, Decimal Place-Value system, Trigonometry)', 'Classical Sanskrit literature and Ajanta cave paintings'],
    nepaliSummary: 'गुप्त काललाई प्राचीन भारतको स्वर्ण युग मानिन्छ। समुद्रगुप्तलाई "भारतको नेपोलियन" भनिन्छ भने चन्द्रगुप्त द्वितीयको दरबारमा कालिदाससहितका नवरत्न थिए। कुमारगुप्तले नालन्दा विश्वविद्यालय स्थापना गरे भने आर्यभटले शून्य, पृथ्वीको परिक्रमण र पाई (π) को मान पत्ता लगाए।'
  },
  {
    id: 'sa_delhi_mughal',
    region: 'south_asia',
    era: 'Medieval South Asia',
    title: 'Delhi Sultanate & The Mughal Empire (दिल्ली सल्तनत र मुगल साम्राज्य)',
    period: '1206 – 1857 CE',
    iconName: 'Crown',
    subcategory: 'Ancient & Medieval South Asia (Indus, Maurya, Gupta, Delhi Sultanate, Mughals)',
    keyFacts: [
      'Delhi Sultanate (1206–1526): Ruled by five successive dynasties: Slave (Mamluk), Khilji, Tughlaq, Sayyid, and Lodi. Qutb-ud-din Aibak founded the Mamluk dynasty and commenced construction of the Qutb Minar. Razia Sultan (1236–1240) was the first and only female monarch of Delhi.',
      'Alauddin Khilji introduced market price regulations, branding of horses (Dagh), and defended India against Mongol incursions.',
      'First Battle of Panipat (April 21, 1526): Zahir-ud-din Muhammad Babur defeated Ibrahim Lodi using field artillery and Tulghuma tactics, founding the Mughal Empire.',
      'Akbar the Great (1556–1605): Won Second Battle of Panipat (1556), introduced the Mansabdari administrative system, abolished the Jizya religious tax, built Fatehpur Sikri and Ibadat Khana, and established the syncretic moral doctrine "Din-i-Ilahi" (1582) based on Sulh-i-Kul (Universal Peace).',
      'Shah Jahan (1628–1658): Constructed the Taj Mahal in Agra (for Queen Mumtaz Mahal), the Red Fort in Delhi, Jama Masjid, and the Peacock Throne.',
      'Aurangzeb (1658–1707): Expanded the empire to its maximum territorial extent across nearly the entire Indian subcontinent.',
      'The Mughal Empire officially ended when the British exiled the last Mughal Emperor Bahadur Shah Zafar to Rangoon (Burma) following the Revolt of 1857.'
    ],
    importantFigures: ['Babur', 'Akbar the Great', 'Shah Jahan', 'Razia Sultan', 'Alauddin Khilji', 'Sher Shah Suri (built Grand Trunk Road)', 'Bahadur Shah Zafar'],
    keyReforms: ['Mansabdari military administrative hierarchy', 'Zabt revenue assessment system (Raja Todar Mal)', 'Indo-Islamic architectural masterpieces (Taj Mahal, Qutb Minar, Red Fort)', 'Grand Trunk Road infrastructure'],
    nepaliSummary: '१२०६ मा सुरु भएको दिल्ली सल्तनतमा रजिया सुल्तान पहिलो महिला शासक थिइन्। १५२६ मा पानीपतको पहिलो युद्ध जितेर बाबरले मुगल साम्राज्य स्थापना गरे। अकबरले सुलह-ए-कुल (सद्भाव) र मनसबदारी प्रणाली लागू गरे। शाहजहाँले ताजमहल बनाए। १८५७ को विद्रोहपछि बहादुर शाह जफरलाई बर्मा निर्वासित गर्दै मुगल साम्राज्य समाप्त भयो।'
  }
];

export const NEPAL_HISTORY_NOTES: HistoryNoteItem[] = [
  {
    id: 'gopal_mahispala',
    region: 'nepal',
    era: 'Ancient Nepal (प्राचीन काल)',
    title: 'Gopal & Mahispal (Abhira) Dynasty (गोपाल र महिषपाल वंश)',
    period: 'Pre-historic to ~1000 BCE',
    iconName: 'Crown',
    subcategory: 'History of Nepal: Ancient Dynasties (Gopal, Kirant, Licchavi, Som)',
    keyFacts: [
      'The Gopal dynasty represents the first recorded rulers of Nepal, belonging to the cowherd community.',
      'Sage Ne Muni meditated at Teku Dovan (Bagmati-Bishnumati confluence) and crowned Bhuktamana (Bhumigupta) as the first king of Nepal.',
      'The Guptas ruled with their capital centered at Matatirtha (west of Kirtipur).',
      'The Pashupatinath Jyotirlinga was discovered during the reign of the Gopal kings.',
      'The last Gopal king died childless, after which the Mahispal (Abhira / buffalo-herders) dynasty took power from the south.',
      'The Mahispal kings were Varasimha, Jayasimha, and Bhuwansimha (ruled for over 100 years).'
    ],
    importantFigures: ['Ne Muni (ने मुनि)', 'Bhumigupta / Bhuktamana', 'Bhuwansimha'],
    keyReforms: ['First administrative center at Matatirtha', 'Discovery of Pashupatinath Jyotirlinga'],
    nepaliSummary: 'नेपालका प्रथम राजाहरू गोपालवंशी (गाईपालक) थिए। टेकु दोभानमा तपस्या गर्ने ने मुनिले भुक्तमान (भूमिगुप्त) लाई राजा बनाए। यिनीहरूको शासन केन्द्र मातातीर्थ थियो। त्यसपछि महिषपाल (वरसिंह, जयसिंह, भुवनसिंह) ले शासन गरे।'
  },
  {
    id: 'kirant_dynasty',
    region: 'nepal',
    era: 'Ancient Nepal (प्राचीन काल)',
    title: 'Kirant Dynasty (किराँत वंश)',
    period: '~1500 Years (29 Kings)',
    iconName: 'Shield',
    subcategory: 'History of Nepal: Ancient Dynasties (Gopal, Kirant, Licchavi, Som)',
    keyFacts: [
      'According to Wright Vamshavali, 29 Kirant kings ruled Nepal for roughly 1500 years.',
      'The first Kirant King was Yalamber, who defeated the last Mahispal King Bhuwansimha.',
      'The ancient name of Patan "Yala" is named after King Yalamber. The Akash Bhairab head exhibited in Indrachowk during Indra Jatra is revered as King Yalamber.',
      '6th King Humati ruled during the duel between Kirateshwar Mahadev and Arjuna.',
      '7th King Jitedasti joined the Mahabharata Kurukshetra battle on the side of the Pandavas; Lord Gautam Buddha is said to have visited Kathmandu during his reign.',
      '14th King Sthunko ruled when Indian Mauryan Emperor Ashoka visited Nepal and erected Buddhist Ashoka Stupas.',
      '28th King Patuko shifted capital to Shankhamul to evade Som dynasty incursions.',
      'The last Kirant King was Gasti, defeated by the Som dynasty Nimish.',
      'Administrative offices like Kuther, Mapchok, Lingwal, and Shulli were first conceptualized during the Kirant era; the Virupaksha statue at Aryaghat is a prime Kirant-era artwork.'
    ],
    importantFigures: ['Yalamber (यलम्बर)', 'Jitedasti (जितेदास्ती)', 'Sthunko (स्थुंको)', 'Gasti (गस्ती)'],
    keyReforms: ['First monarchical and administrative framework', 'Virupaksha sculpture at Pashupati Aryaghat', 'Establishment of local administrative addas'],
    nepaliSummary: 'किराँत वंशका प्रथम राजा यलम्बर र अन्तिम राजा गस्ती हुन्। पाटनको नाम "यल" यलम्बरको नामबाट रह्यो। जितेदास्तीका पालामा बुद्ध काठमाडौँ आएको मानिन्छ भने स्थुंकोका पालामा सम्राट अशोक नेपाल आएका थिए।'
  },
  {
    id: 'som_dynasty',
    region: 'nepal',
    era: 'Ancient Nepal (प्राचीन काल)',
    title: 'Som Dynasty (सोम वंश)',
    period: 'Post-Kirant Era (5 Kings)',
    iconName: 'Landmark',
    subcategory: 'History of Nepal: Ancient Dynasties (Gopal, Kirant, Licchavi, Som)',
    keyFacts: [
      'Nimish defeated the 29th Kirant King Gasti and established the Som dynasty.',
      'Capital was established at Godavari; King Nimish initiated the 12-yearly Godavari Mela (सिंहासन मेला).',
      'King Pashuprekhadeva renovated Pashupatinath and laid the foundation of human habitation in the surrounding areas.',
      'King Bhaskarvarma was powerful and carried out military expeditions in the southern plains; he had no successor.',
      'King Bhumi Varma became the transition figure bringing the Licchavi dynasty into power.'
    ],
    importantFigures: ['Nimish (निमिष)', 'Pashuprekhadeva', 'Bhaskarvarma'],
    keyReforms: ['Godavari 12-yearly Mela', 'Renovation of Pashupatinath precincts'],
    nepaliSummary: 'निमिषले अन्तिम किराँती राजा गस्तीलाई हराएर सोम वंश स्थापना गरे। यिनीहरूको राजधानी गोदावरी थियो। पशुप्रेक्षदेवले पशुपतिनाथ मन्दिरको जीर्णोद्धार गरे।'
  },
  {
    id: 'licchavi_era',
    region: 'nepal',
    era: 'Ancient Nepal (प्राचीन काल)',
    title: 'Licchavi Dynasty — Golden Age (लिच्छवि काल — स्वर्ण युग)',
    period: '~400 CE – 879 CE',
    iconName: 'Sparkles',
    subcategory: 'History of Nepal: Ancient Dynasties (Gopal, Kirant, Licchavi, Som)',
    keyFacts: [
      'First historical king is Supushpa, who established the caste system and constructed a multi-roofed Pashupatinath temple.',
      'King Manadeva I (464 CE / 521 BS): First king with verified epigraphic evidence. Erected the Changu Narayan pillar inscription (464 CE) honoring his mother Rajyavati. Issued Nepal\'s first coin "Mananka" and built Managriha palace.',
      'King Shivadeva I & Prime Minister Amshuverma: Amshuverma built the Kailashkut Bhawan (celebrated by Chinese traveler Xuanzang / Huen Tsang) and issued the "Vaishravana" coin. Married his daughter Bhrikuti to Tibetan King Songtsen Gampo.',
      'King Narendradeva: Built the historic Bhadradhivasa palace, initiated the Rato Machhindranath Jatra (Bhototo Jatra), and used the Lion throne (Simhasana).',
      'King Jayadeva II: Erected the famous Pashupati inscription of 733 CE listing the complete Licchavi genealogy.',
      'Administrative Courts: Kuther (land revenue & irrigation), Shulli/Shorthi (theft, adultery, treason), Lingwal (canals, pathways), Mapchok (marriage, family disputes), and Antarasan (royal tribunal).'
    ],
    importantFigures: ['Manadeva I (मानेदव प्रथम)', 'Amshuverma (अंशुवर्मा)', 'Narendradeva (नरेन्द्रदेव)', 'Princess Bhrikuti (भृकुटी)', 'Jayadeva II'],
    keyReforms: ['First coinage (Mananka, Gunanka, Vaishravana)', 'Monumental palaces (Managriha, Kailashkut Bhawan, Bhadradhivasa)', 'Four administrative courts (Kuther, Shulli, Lingwal, Mapchok)', 'Trans-Himalayan trade hub between India and Tibet'],
    nepaliSummary: 'लिच्छविकाललाई नेपालको स्वर्ण युग मानिन्छ। मानदेव प्रथमले चाँगुनारायणको शिलालेख (ई.सं. ४६४) राखे र मानाङ्क सिक्का चलाए। अंशुवर्माले कैलाशकुट भवन बनाए र छोरी भृकुटीको विवाह तिब्बतका राजा सङचङ गम्पोसँग गराए। नरेन्द्रदेवले रातो मच्छिन्द्रनाथको जात्रा सुरु गरे।'
  },
  {
    id: 'malla_dynasty',
    region: 'nepal',
    era: 'Medieval Nepal (मध्यकाल)',
    title: 'Malla Dynasty & Three Kingdoms (मल्ल काल र तीन राज्य)',
    period: '1200 CE – 1768 CE',
    iconName: 'Crown',
    subcategory: 'History of Nepal: Medieval Malla Era & Principalities (Baise/Chaubise)',
    keyFacts: [
      'Ari Malla was the first Malla king (1200 CE), adopting the title "Malla" while wrestling.',
      'Jayastithi Malla (1382–1395 CE): Renowned social reformer. Codified the "Manav Nyaya Shastra" legal system, divided society into 64 sub-castes, standardized measurements (Mana, Pathi, Dharni), and introduced property sale and mortgaging.',
      'Yaksha Malla: Known as the "Empire Builder of Malla Era". Extended the realm to the Ganges in the south, Kerung in the north, and Morang in the east. Divided Kathmandu Valley among his sons (Kantipur, Bhaktapur, and Patan) in 1482 CE.',
      'Pratap Malla (Kantipur): Polyglot scholar knowing 15 scripts (epithet "Kavindra"). Built Rani Pokhari (1727 BS), Hanuman Dhoka, and Seto Machhindranath Jatra.',
      'Siddhinarsingh Malla (Patan): Built the 21-pinnacle stone Krishna Mandir (1637 CE) and introduced the Kartik Naach.',
      'Bhupatindra Malla (Bhaktapur): Built the 55-window palace (पचपन्न झ्याले दरबार) and the 5-story Nyatapola Temple (1702 CE).'
    ],
    importantFigures: ['Ari Malla', 'Jayastithi Malla', 'Yaksha Malla', 'Pratap Malla', 'Siddhinarsingh Malla', 'Bhupatindra Malla'],
    keyReforms: ['Manav Nyaya Shastra (First formal civil code)', 'Standardized units: Mana, Pathi, Muri, Bigha, Ropani', 'Iconic Pagoda and stone architectural masterpieces across Kathmandu Valley'],
    nepaliSummary: 'अरि मल्लले सुरु गरेको मल्ल वंशमा जयस्थिति मल्लले मानव न्यायशास्त्र, ६४ जात विभाजन र नाप-तौल सुधार गरे। यक्ष मल्लले उपत्यकालाई तीन राज्यमा विभाजन गरे। प्रताप मल्लले रानीपोखरी, सिद्धिनरसिंह मल्लले पाटनको कृष्ण मन्दिर र भूपतीन्द्र मल्लले ५५ झ्याले दरबार तथा न्यातपोल मन्दिर बनाए।'
  },
  {
    id: 'shah_unification',
    region: 'nepal',
    era: 'Modern Nepal (एकीकरण काल)',
    title: 'Shah Dynasty & Unification Campaign (शाह वंश र एकीकरण अभियान)',
    period: '1743 CE – 1816 CE',
    iconName: 'Shield',
    subcategory: 'History of Nepal: Shah Dynasty & Unification Campaign',
    keyFacts: [
      'Kulmandan Khan was the first ruler conferred with the title "Shah" by the Emperor of Delhi. Dravya Shah established the Gorkha Kingdom in 1616 BS (1559 CE) after winning the Ligligkot race.',
      'Prithvi Narayan Shah (born 1779 BS Poush 27 / Jan 11, 1723 in Gorkha): Ascended Gorkha throne in 1799 BS at age 20. Launched the grand Unification Campaign.',
      'Key Unification Battles: Nuwakot victory (1801 BS), Makwanpur victory (1819 BS), Battle of Kirtipur (won on 3rd attempt in 1823 BS led by Surpratap Shah), Kathmandu (1825 BS Ashwin 13 during Indra Jatra), Patan (1825 BS), and Bhaktapur (1826 BS).',
      'Prithvi Narayan Shah declared Kathmandu the capital of unified Nepal on 1826 BS Chaitra 10. Deliberated the statecraft manifesto "Dibyopadesh" ("Nepal is a yam between two boulders", "Nepal is a garden of 4 castes and 36 sub-castes").',
      'Expansion under Regent Queen Rajendra Laxmi and Bahadur Shah extended borders from the Teesta River in the east to the Sutlej River in the west (Greater Nepal).',
      'Anglo-Nepalese War (1814–1816): Gallant defense by Balbhadra Kunwar (Nalapani), Amar Singh Thapa (Malaon), and Bhakti Thapa (Deuthal). Concluded with the Treaty of Sugauli (ratified March 4, 1816), fixing borders along Mechi and Mahakali.'
    ],
    importantFigures: ['Dravya Shah', 'Prithvi Narayan Shah (पृथ्वीनारायण शाह)', 'Queen Rajendra Laxmi', 'Bahadur Shah', 'Amar Singh Thapa', 'Balbhadra Kunwar'],
    keyReforms: ['Unification of Baise, Chaubise, and Valley kingdoms into one modern nation', 'Dibyopadesh statecraft principles', 'Establishment of regular permanent national army (Gorkha Army)'],
    nepaliSummary: 'द्रव्य शाहले १६१६ वि.सं. मा गोरखा राज्य स्थापना गरे। पृथ्वीनारायण शाहले १८०१ मा नुवाकोट जितेर एकीकरण सुरु गरी १८२५/२६ मा काठमाडौँ उपत्यका विजय गरे। उनले "दिव्योपदेश" दिए। १८१४-१६ को नेपाल-अंग्रेज युद्धपछि १८१६ मा सुगौली सन्धि भई नेपालको पूर्व मेची र पश्चिम महाकाली सिमाना कायम भयो।'
  },
  {
    id: 'rana_regime',
    region: 'nepal',
    era: 'Rana Autocracy (राणा शासन)',
    title: 'Rana Autocracy, Parvas & Martyrs (राणा शासन, पर्वहरू र शहीदहरू)',
    period: '1846 CE – 1951 CE (1903 – 2007 BS)',
    iconName: 'Award',
    subcategory: 'History of Nepal: Rana Regime & Historic Parvas',
    keyFacts: [
      'Kot Parva (1903 BS Ashwin 2 / Sept 14, 1846): Following the murder of Gagan Singh, Jung Bahadur Kunwar orchestrated the massacre of around 40 nobles at Kot courtyard, capturing power.',
      'Bhandarkhal Parva (1903 BS Kartik 12): Queen Rajya Laxmi plotted against Jung Bahadur at Bhandarkhal garden; Jung Bahadur eliminated opponents and exiled the King and Queen.',
      'Alau Parva (1904 BS Shrawan): King Rajendra tried to regain power from India, was captured at Alau (Parsa), and placed under house arrest.',
      'Jung Bahadur visited Britain and France in 1906 BS (1850 AD) as the first state leader from South Asia. Enacted the Muluki Ain of 1910 BS (1854 AD), Nepal\'s first codified national legal code.',
      '42 Saal Parva (1942 BS / 1885 AD): Assassination of Ranodip Singh, shifting power to the Shamsher lineage led by Bir Shamsher.',
      'Key PM Contributions: Dev Shamsher (Gorkhapatra, 57 schools), Chandra Shamsher (Abolished Sati in 1977 BS, Abolished Slavery in 1981 BS, built Tri-Chandra College 1975 BS), Juddha Shamsher (Nepal Bank Ltd 1994 BS, SLC Board 1990 BS).',
      'The Four Historic Martyrs (शहीदहरू, 1997 BS / 1941 AD): Dharma Bhakta Mathema, Shukraraj Shastri, Dasharath Chand, and Ganga Lal Shrestha executed by Juddha Shamsher for establishing Praja Parishad.'
    ],
    importantFigures: ['Jung Bahadur Rana (जंगबहादुर)', 'Chandra Shamsher', 'Dev Shamsher', 'Shukraraj Shastri', 'Dharma Bhakta Mathema', 'Dasharath Chand', 'Ganga Lal Shrestha'],
    keyReforms: ['Muluki Ain 1910 BS (First written codified national law)', 'Abolition of Sati pratha (1977 BS) and Slavery (1981 BS)', 'Establishment of modern formal education (Durbar High School, Tri-Chandra College)', 'Modern banking system (Nepal Bank Ltd, 1994 BS)'],
    nepaliSummary: '१९०३ असोज २ को कोतपर्वमार्फत जंगबहादुर राणाले १०४ वर्षे निरंकुश राणा शासन सुरु गरे। उनले १९१० मा पहिलो मुलुकी ऐन जारी गरे। चन्द्रशमशेरले सतीप्रथा र दासप्रथा अन्त्य गरे। १९९७ मा प्रजापरिषद्का चार शहीद (शुक्रराज, धर्मभक्त, दशरथ चन्द र गंगालाल) लाई मृत्युदण्ड दिइयो।'
  },
  {
    id: 'democratic_movements',
    region: 'nepal',
    era: 'Democratic Era (प्रजातान्त्रिक युग)',
    title: 'Democratic Movements & Modern Constitutions (प्रजातन्त्र र गणतन्त्र)',
    period: '1951 CE – Present (2007 BS – Present)',
    iconName: 'Zap',
    subcategory: 'History of Nepal: Democratic Movements & Constitutions',
    keyFacts: [
      '2007 BS Revolution (1951 AD): King Tribhuvan sought refuge in India; tripartite Delhi Agreement between King, Ranas, and Nepali Congress ended 104-year Rana rule on 2007 Falgun 7 (Democracy Day).',
      '2015 BS General Elections: First parliamentary elections held on 2015 Falgun 7; Nepali Congress won 74/109 seats, B.P. Koirala became the first democratically elected Prime Minister.',
      'Royal Coup of 2017 BS Poush 1: King Mahendra dissolved parliament, arrested PM B.P. Koirala, and introduced the partyless Panchayat System.',
      '2036 BS National Referendum (जनमत संग्रह): Public voted on Reformed Panchayat (Yellow, won with 54.8%) vs Multi-Party Democracy (Blue, 45.2%).',
      'Jana Andolan I (2046 BS / 1990 AD): Joint movement by Nepali Congress and United Left Front led by Ganesh Man Singh (Supreme Leader), restoring multi-party constitutional monarchy under the 2047 Constitution.',
      'Jana Andolan II (2062/63 BS / April 2006): 19-day historic mass uprising; abolished monarchy and declared Nepal a Federal Democratic Republic on 2065 Jestha 15 (May 28, 2008).',
      'Promulgation of Current Constitution: Nepal\'s 7th constitution promulgated by the Constituent Assembly on 2072 Ashwin 3 (September 20, 2015).'
    ],
    importantFigures: ['King Tribhuvan', 'B.P. Koirala (बी.पी. कोइराला)', 'Ganesh Man Singh (गणेशमान सिंह)', 'Madan Bhandari', 'Girija Prasad Koirala', 'Ram Baran Yadav'],
    keyReforms: ['Delhi Agreement & Democracy Proclamation (2007 Falgun 7)', 'Introduction of Constitution of Nepal 2072 (Federalism, Secularism, Inclusivity)', 'Establishment of 7 Provinces and 753 Local Administrative Levels'],
    nepaliSummary: '२००७ साल फागुन ७ मा १०४ वर्षे राणा शासन अन्त्य भई प्रजातन्त्र आयो। २०१५ को चुनावमा बीपी कोइराला पहिलो निर्वाचित प्रधानमन्त्री बने। २०४६ को जनआन्दोलनले बहुदल पुनर्स्थापना गर्‍यो र २०६२/६३ को दोस्रो जनआन्दोलनले २०६५ जेठ १५ मा नेपाललाई संघीय लोकतान्त्रिक गणतन्त्र घोषणा गर्‍यो। २०७२ असोज ३ मा नयाँ संविधान जारी भयो।'
  }
];

export const ALL_HISTORY_NOTES: HistoryNoteItem[] = [
  ...WORLD_HISTORY_NOTES,
  ...SOUTH_ASIAN_HISTORY_NOTES,
  ...NEPAL_HISTORY_NOTES
];
