"""Build original study notes and practice items mapped to the supplied ENG101 handout."""
import json
from pathlib import Path

# Printed page ranges (the supplied PDF has one additional front page).
lessons = [
("Dictionary skills: spelling, meaning and usage",4,11,
 [
  ("Compare entries", "Look up theatre and catalogue and record their alternative spellings, theater and catalog. Check any regional labels in your dictionary. For fast and set, count the numbered senses under each part of speech separately. The total depends on the dictionary you use."),
  ("Choose the sense of play", "Amna plays the sitar, so play describes performing music. A play produced by an arts club is a dramatic work. In a play on words, look for two meanings or two similar sounds. Weak and week sound alike but have different meanings."),
  ("Look up the whole expression", "A speaker who holds forth talks at length. Someone who is hard up has little money. Look up these phrases as units, then check the usage labels on expressions such as guys and cool. In the foreign-phrase exercise, distinguish e.g. (for example), et al. (and others) and per se (in itself)."),
 ],
 [('Which dictionary meaning should you choose for a word in a passage?',['The first meaning every time','The meaning that fits its context','The longest definition','The oldest meaning'],1,'The surrounding sentence and grammatical role determine the appropriate sense.'),('In “We watched a play”, what is the part of speech of “play”?',['Verb','Adverb','Noun','Preposition'],2,'It names a dramatic work and follows the article “a”.'),('A dictionary labels a word “obsolete”. What does this indicate?',['It is always American','It is a plural','It is informal but common','It is no longer in current use'],3,'Usage labels tell you when and where a word is appropriate.')]),
("Pronunciation: sound symbols and word stress",12,15,
 [
  ("Read the sound between slashes", "The ch in chorus represents /k/, in church it represents /tʃ/, and in machine it represents /ʃ/. The same /ʃ/ also occurs in ration. Consult the dictionary transcription when spelling leaves the sound uncertain."),
  ("Use the lesson’s sound chart", "The pronunciation model in the PDF groups its 20 vowel sounds into seven short vowels, five long vowels and eight diphthongs. The length mark /ː/ identifies a long vowel. A diphthong glides from one vowel quality to another within one syllable. The chart also identifies 24 consonant sounds."),
  ("Hear the stressed syllable", "Say MO-ther, ho-TEL and ba-NA-na aloud. Stress can also distinguish grammatical roles. A RE-bel is a person, while to re-BEL is an action. Read the dictionary stress mark together with the part-of-speech label."),
 ],
 [('A diphthong involves:',['A glide between two vowel sounds','Two silent consonants','A written abbreviation','An unstressed sentence'],0,'A diphthong changes vowel quality within a syllable.'),('How many vowel phonemes are taught in the handout’s model?',['24','12','20','26'],2,'7 short + 5 long + 8 diphthongs = 20 vowel phonemes.'),('Which word normally has stress on the second syllable?',['PREsent, meaning a gift','preSENT, meaning to introduce','TAble','MOther'],1,'The verb present is stressed on its second syllable.')]),
("Topic sentences and supporting details",16,19,
 [
  ("Find the subject and the claim", "The opening passage introduces newly discovered plants, then explains why scientists need to name and classify them. Plants is the broad subject. The need for consistent identification explains why the author brings in growers, foresters and other specialists."),
  ("Read for meaning", "In the lesson’s listening example, a listener attends to a speaker, reviews the message and evaluates it. Trace what those actions have in common. Each contributes to understanding a message, so a summary about just one action would be too narrow."),
  ("Test each detail against the topic sentence", "In the anxiety exercise, a racing heart and a feeling of powerlessness both illustrate responses to anxiety. A definition of fear shifts the subject. Apply the same test to the exercises about infant speech and the causes of famine."),
 ],
 [('A paragraph describes buses, trains and taxis in a city. Its topic is most likely:',['Train ticket prices only','All world travel','City transport','The history of aviation'],2,'City transport includes all three examples without extending beyond the paragraph.'),('Which is a main idea rather than just a topic?',['Libraries','Library buildings','Books','Libraries provide several useful study services'],3,'A main idea makes a complete claim about the topic.'),('What is the role of supporting details?',['To explain or demonstrate the main idea','To replace the topic with an unrelated subject','To supply only the title','To contradict every claim'],0,'Reasons, facts and examples develop the central idea.')]),
("What is a computer? Reading for the main idea",20,24,
 [
  ("Follow the process", "The opening explains how switches with two possible states can represent information. Later paragraphs move from the hardware to its purpose. The machine accepts data and instructions, processes them and communicates results."),
  ("Distinguish operations", "Adding numbers is an arithmetic operation. Comparing two values to decide whether one is greater is a logical operation. A computer can carry out either one rapidly when the necessary instructions and data are available."),
  ("Choose a statement that covers the passage", "Speed explains why people use computers, but the passage also discusses storage, input and output. For the true-or-false exercise, test broad claims such as “any decision” against the limited comparisons the passage actually describes."),
 ],
 [('On a first reading of a passage, a useful goal is to:',['Memorize each punctuation mark','Understand its general message','Translate every word before continuing','Choose an answer without reading'],1,'An overview helps you interpret details on the second reading.'),('A passage covers input, processing and output. Which is the best overall idea?',['Computers only store letters','Input devices are expensive','Computers process information in stages','Output is never needed'],2,'This includes all three stages mentioned.'),('An answer mentions only one example in a passage. As its main idea, it is likely:',['Too narrow','Always correct','A definition of tone','Too broad to contain anything specific'],0,'A single example does not capture the passage’s overall point.')]),
("Reference words and connectives",25,29,
 [
  ("Identify the relationship", "Therefore and hence introduce a result. However and although introduce contrast. Likewise signals similarity, while for instance introduces an example. In “The cable broke, so the terminal stopped,” the second event follows from the first."),
  ("Recover the referent", "For it, they or which, reread the surrounding clause and substitute the proposed noun. In a sentence about a machine that can make decisions, the machine is the decision maker. Check both the number of the noun and whether it makes sense with the verb."),
  ("Apply the clues to computer history", "The worksheet also asks you to put calculating devices in sequence and match terms with descriptions. An abacus uses beads for counting, while a slide rule is associated with multiplication and division. Use the time expressions and reference words to keep the devices distinct."),
 ],
 [('“Ayesha bought a dictionary. It has a pronunciation guide.” What does “it” refer to?',['Ayesha','Pronunciation','A guide','The dictionary'],3,'The singular pronoun replaces the dictionary.'),('Which connective signals contrast?',['Moreover','However','Therefore','For example'],1,'However introduces a contrast with the preceding idea.'),('“Books and journals are useful; the latter appear periodically.” The latter means:',['Books','Both equally','Journals','Readers'],2,'Latter refers to the second of two mentioned items.')]),
("History of computers: reading for evidence",30,35,
 [
  ("Trace the central development", "The exercises follow changes from early counting aids to mechanical calculation and electronic circuits. A summary about the development of computers covers the sequence. A prediction about a future machine covers just one part."),
  ("Reconstruct the timeline", "Match the abacus to counting, Henry Briggs to logarithm tables and Charles Babbage to the Analytical Engine. Then place vacuum tubes, transistors and chips in the sequence described. Check each entry against the time-and-event table."),
  ("Correct a claim with evidence", "A statement can name the right devices but reverse their order. The worksheet says transistors replaced vacuum tubes. Reversing the two changes the meaning. For vocabulary and reference questions, return to the indicated paragraph before choosing a synonym, antonym or antecedent."),
 ],
 [('“The device was portable: it could easily be carried.” Portable means:',['Easily carried','Very expensive','Fixed permanently','Unable to operate'],0,'The words after the colon explain portable.'),('What most directly helps you reconstruct a historical sequence?',['Font size','Number of adjectives','Dates and time markers','Length of the title'],2,'Dates and markers such as later establish chronology.'),('A claim sounds likely but has no evidence in the passage. In a stated/not-stated task choose:',['Stated','Not stated','Always false','Main idea'],1,'Likelihood is not textual evidence; not stated does not necessarily mean false.')]),
("Word formation: stems and suffixes",36,42,
 [
  ("Build a family around act", "React adds a prefix, action adds a suffix, and reaction adds both to act. In actively, first identify active and then the adverb ending -ly. Breaking a long word into stages helps explain both its meaning and its role in a sentence."),
  ("Recognize the job of a suffix", "The ending in typist names a person. The ending in cleanliness names a condition. In comparable, -able expresses a capability. Compare electrical, an adjective, with electrically, an adverb that describes how something operates."),
  ("Fit the form to the sentence", "A computer can calculate, performs calculations and may produce a calculable result. After can, choose the base verb. After an article, look for a noun or a noun with a modifier. Apply those checks to the communication, dependence and technology families in the exercises."),
 ],
 [('A suffix is attached:',['Before a sentence','At the end of a stem','Only between two paragraphs','Before a stem'],1,'A suffix follows the stem; a prefix precedes it.'),('Which word is an adjective?',['Calculation','Calculate','Calculating, used as a verb','Calculable'],3,'-able makes calculable an adjective meaning capable of being calculated.'),('Choose the correct form: “The machine operates ___.”',['Reliable','Reliability','Reliably','Reliance'],2,'The verb operates is modified by the adverb reliably.')]),
("Prefixes, synonyms and shades of meaning",43,50,
 [
  ("Interpret a prefix in context", "Reorganize means organize again, and overheat means become too hot. In illimitability, start with limit and work outward to the idea of being without limits. Substitute that meaning into the sentence about the dictator’s power."),
  ("Read prefixes of size and number", "Semi- can mean half, as in semicircle. Equi- indicates equality in equidistant. Mono-, bi- and tri- indicate one, two and three. Use the base word to decide what is being counted or compared."),
  ("Choose a synonym for the intended sense", "An apt remark can be an appropriate remark. Someone apt to laugh is likely to laugh, so appropriate would change the meaning there. Blame assigns responsibility, while denounce expresses strong public disapproval. For an antonym, identify the sense first and then look for its opposite."),
 ],
 [('The prefix in “rewrite” most directly means:',['Before','Against','Without','Again'],3,'Re- means again in rewrite.'),('Which word is closest in meaning to “lucid” in “a lucid explanation”?',['Clear','Angry','Expensive','Incomplete'],0,'Lucid describes something clearly expressed or easy to understand.'),('“Impoverished” is closest in meaning to:',['Wealthy','Poor','Fearless','Cheerful'],1,'Impoverished means made poor or lacking resources.')]),
("Processing data: description and word families",51,58,
 [
  ("Follow data through a system", "The passage calls the prepared information data. Calculating, adding information and comparing values are forms of processing. Follow the description from instructions and data entering the machine to a result being produced or stored."),
  ("Locate evidence in the description", "The exercises ask about characteristics shared by computers, equipment and the retention of data. Locate the paragraph about each function. Hardware names the physical equipment, while the instructions specify what the equipment does."),
  ("Use word forms precisely", "A manufacturer may offer different machines. A buyer sees a difference and can differentiate between models. Apply the same test to reliable and reliably. A machine is reliable, while reliably describes how it performs an operation."),
 ],
 [('To find a specific detail in a long passage, first:',['Memorize the final sentence','Ignore the question','Identify keywords in the question','Choose the longest option'],2,'Keywords and synonyms guide scanning, followed by careful verification.'),('A passage defines output as the result produced after processing. Which is output?',['Unentered instructions','A printed result','A raw question','A blank input form'],1,'The printed result is produced after processing.'),('After locating a matching keyword, you should:',['Read the surrounding sentence to verify the meaning','Stop immediately','Assume all nearby claims are true','Ignore qualifying words'],0,'Context may qualify or even contradict the apparent match.')]),
("Mainframes: comparisons and word forms",59,65,
 [
  ("Compare digital and analog descriptions", "The writer compares digital calculation to a cash register working in steps and analog calculation to a speedometer tracking a changing quantity. A hybrid combines features of both. Use the analogies to explain the distinction in your own words."),
  ("Read contrast and reference together", "Whereas introduces the comparison between a smaller machine taking several steps and a larger one using a single instruction. Both types later refers to digital and analog machines. Recover the two nouns before answering a reference question."),
  ("Separate an example from the main idea", "The passage covers processing capacity, machine types and the physical requirements of an installation. A statement about hybrids alone misses much of that scope. In the vocabulary work, distinguish the action of processing from a processor that performs it."),
 ],
 [('Choose the correct form: “These machines ___ large amounts of data.”',['Processing','Processor','Process','Processed, as a noun'],2,'The plural subject machines requires the present-tense verb process here.'),('Choose the correct form: “The ___ of the results took an hour.”',['Analyze','Analytical','Analytically','Analysis'],3,'After the and before of, the sentence needs the noun analysis.'),('“Whereas” most often introduces:',['A contrast','A repeated name','A pronunciation symbol','A definition of a suffix'],0,'Whereas contrasts two situations or characteristics.')]),
("Reading speed, rhetoric and inference",66,72,
 [
  ("Recognize vocalization", "The lesson uses vocalization for forming the sound of each word while reading. Practise reading a short passage silently, then explain its main claim from memory. That checks whether you understood what you read at the faster pace."),
  ("Ask why, what and how", "Why did the writer produce this text? What central statement and subpoints does it make? How are the supporting parts arranged? These questions connect the writer’s purpose to the way the passage is organized."),
  ("Infer only as far as the clue allows", "Sohail regularly sits in the last row. That choice suggests a seating preference. It gives little evidence about his eyesight, his preparation or his feelings about the course. State the observed action before choosing an explanation."),
 ],
 [('An advertisement asks readers to buy a service. Its main purpose is to:',['Entertain only','Persuade','Record a neutral timetable','Define pronunciation'],1,'Its goal is to influence the reader’s choice.'),('The writer’s attitude toward a subject is called:',['Topic','Stem','Tone','Chronology'],2,'Tone communicates feelings or attitude; purpose explains why the writer writes.'),('Which question focuses on organization and writing techniques?',['Who printed the book?','How is the message presented?','How many pages exist?','Where was the book bought?'],1,'How examines the way the author arranges and communicates ideas.')]),
("Inferences, observations and time clues",73,79,
 [
  ("Distinguish evidence from a possible story", "Officers walking in a school hallway establish that officers are present. A dog cringing when someone reaches toward it suggests fear. Neither observation tells you the precise event that caused it. Choose the conclusion with the fewest unsupported assumptions."),
  ("Read an attitude from several clues", "In the exercise about an upset man, his behaviour can support the inference that he is in a bad mood. Losing a job or quarrelling with a particular person would require more evidence. Apply that same standard to the picture and passage exercises."),
  ("Check what kind of claim you are reading", "The later exercises move from observation to judgments and chronology. Ask whether a claim can be checked or expresses a personal evaluation. In the computing-history paragraph, before, during and since then locate events relative to a reference time."),
 ],
 [('“Ali put on a coat before stepping into the snow.” What is most reasonably inferred?',['He expected cold weather','He dislikes all travel','He has never seen snow','It will snow for a week'],0,'The coat and snow support a modest inference about cold conditions.'),('Which statement correctly distinguishes imply and infer?',['Both mean dictionary order','Readers imply and writers infer','They are unrelated to meaning','Writers imply and readers infer'],3,'The author suggests an idea; the reader draws the conclusion.'),('A strong inference should be:',['Unrelated to context','Based on textual clues','More dramatic than all alternatives','A quotation only'],1,'It goes beyond explicit wording while remaining supported by it.')]),
("Assessing texts: fact, opinion and time sequence",80,85,
 [
  ("Test whether a claim can be checked", "Rainfall can be observed. Calling the weather bad adds a judgment that depends on the speaker’s purpose. Even a checkable claim can turn out to be inaccurate when evidence is examined."),
  ("Recognize opinions presented as facts", "Calling Edgar Allan Poe the greatest horror writer ranks him by a personal standard. A confident tone does not settle that ranking. Read each exercise sentence for words that evaluate, then identify what evidence could establish its factual details."),
  ("Order events around a reference time", "Before places an event earlier, meanwhile signals overlap and afterwards places an event later. In the computing passage, since then points back to a time already introduced. Identify that starting point before interpreting the developments that follow."),
 ],
 [('Which statement is an opinion?',['The class begins at 9 a.m.','The book has 120 pages','This is the most enjoyable book ever','The room has two doors'],2,'Most enjoyable is a subjective judgment.'),('A factual claim is distinguished by its:',['Ability to be checked against objective evidence','Emotional wording','Popularity','Length'],0,'A factual claim is testable, even if checking could reveal it is false.'),('Which word indicates a later event?',['Similarly','Subsequently','Although','Namely'],1,'Subsequently means afterward and signals sequence.')]),
("Characterization and exemplification",86,90,
 [
  ("Read character through action", "In Great Expectations, Mrs Gargery trims the butter and divides the bread with a fixed series of forceful movements. The repeated precision suggests how firmly she controls this ordinary task. Support a character judgment with one movement that prompted it."),
  ("Listen to the speaker’s diction", "Jeeves uses elaborate, formal wording, then reduces it to a brief reply when his employer asks for clarification. Gradgrind’s repeated concern with facts and calculations gives him a different voice. The writing exercise asks for one telling detail for each character."),
  ("Connect an illustration to its general idea", "Addition and division illustrate arithmetic operations. The words such as introduce those examples. For instance may also follow an example, between commas. When there is no marker, ask which general point the particular case makes clearer."),
 ],
 [('A character quietly shares her lunch with a hungry classmate. This action most directly suggests:',['Carelessness','Greed','Hostility','Generosity'],3,'Sharing food supports generosity; the inference comes from action.'),('Which expression commonly introduces an example?',['For instance','Nevertheless','As a result','Beforehand'],0,'For instance signals an illustration of the general point.'),('A writer reveals personality through a character’s spoken words. This is:',['A table','Dialogue','A phoneme','A suffix'],1,'Dialogue lets readers infer character from speech.')]),
("Reading tables, graphs and maps; making comparisons",91,101,
 [
  ("Read labels before drawing conclusions", "The death-rate exercise asks about changes across causes and years. Check the unit and the relevant row and column before interpreting a number as a percentage. For the language graph, identify which languages it includes before making a claim about all speakers."),
  ("Use a map as evidence", "The Japan exercise asks you to locate islands, bays and cities. Find Honshu, locate Mutsu Bay and use the compass directions to describe their relationship. Repeat the procedure with Nagasaki and Kyushu."),
  ("Express comparisons accurately", "Use a comparative for a difference between two values and a superlative for an extreme within a group. Compare quickly, more quickly and most quickly. As much as signals equivalence. In the microcomputer passage, identify the feature being compared each time, such as price, capacity or portability."),
 ],
 [('A chart’s values are labelled “thousands”. A value of 12 represents:',['12','120','1,200','12,000'],3,'The scale multiplies each displayed value by 1,000.'),('Books borrowed: Monday 20, Tuesday 35, Wednesday 25. What is the total?',['60','70','80','90'],2,'20 + 35 + 25 = 80.'),('Which phrase expresses equality?',['As fast as','Faster than','The fastest','Less fast than'],0,'As + adjective/adverb + as expresses equivalence.')]),
("Tone: the writer’s attitude",102,108,
 [
  ("Hold the subject constant", "Five speakers describe a shabby house. The one recalling a childhood home sounds sentimental. The speaker who accepts its faults sounds tolerant. Both see the same condition, but they attach different feelings to it."),
  ("Use the wording as evidence", "The speaker who links the house to poor job prospects sounds bitter. The one expecting repairs sounds optimistic. The exaggerated plan involving rubbish bins creates humour. For each choice, point to the expectation, memory or exaggeration that supports it."),
  ("Apply the tone word bank", "For the remaining passage exercise, distinguish a caring voice from an angry or critical one by asking what the speaker values or objects to. An objective account reports details with little emotional judgment. Optimistic and pessimistic voices differ in what outcome they expect."),
 ],
 [('“Two students arrived late, so all students are irresponsible.” This is:',['A sound census','A hasty generalization','A neutral definition','An equality comparison'],1,'The conclusion about all students is based on insufficient evidence.'),('“Either buy this brand or you cannot succeed,” ignores other possibilities. This is:',['A cloze procedure','A dictionary entry','A time sequence','An either-or fallacy'],3,'It falsely reduces a situation to only two alternatives.'),('“Tomorrow will be better; we can solve this problem.” The tone is:',['Bitter','Sentimental','Optimistic','Hostile'],2,'The speaker expects a positive outcome.')]),
("Cloze comprehension: restoring missing words",109,114,
 [
  ("Use grammar and the argument", "In the examination passage, find the subject before filling the verb gap. The singular subject in “What has to be learnt” takes is before “strictly laid down.” Then reread the argument about prescribed reading to check that the sentence makes sense."),
  ("Use clues beyond the blank", "The circus letter uses selected deletions at uneven intervals. Last week establishes a past time for the trip, while a later reference to the red Mini helps identify whose car a pronoun refers to. Read ahead when the clue appears later."),
  ("Reconstruct a whole passage", "The exercises include a warming passage, the Oliver story and a description of a robot. In the robot passage, jobs done by people needs a participle, and such as introduces examples. Read the completed passage once more for tense, reference and continuity."),
 ],
 [('“___ it was raining, they continued the match.” Choose the word expressing contrast.',['Because','Therefore','Although','Moreover'],2,'Although marks an unexpected contrast between rain and continuing play.'),('“She succeeded ___ she practised regularly.” Choose the reason marker.',['Because','But','Unless','Despite'],0,'Because introduces the reason for success and is followed by a clause.'),('In a cloze exercise, a suitable answer must fit:',['Only the word length','Grammar and the passage’s meaning','Only the first sentence','Any dictionary definition'],1,'Successful completion requires both structural and contextual clues.')]),
("Primary and secondary memory: locating information",115,121,
 [
  ("Preview the main contrast", "Primary memory holds programs and data for immediate processing by the CPU. The passage contrasts that role with keeping material in secondary storage. Skim for the two categories first, then scan for a term such as address or sequential access."),
  ("Interpret a definition or quantity", "An address identifies a storage location, while its contents are the information held there. In the passage’s units, one K is 1,024 bytes and one byte is eight bits. Keep the unit attached to the number when answering a capacity question."),
  ("Find the function of a connective", "The worksheet asks you to pair an idea with its example marker and illustration. Memory sizes illustrate quantities of K. In addition to adds another property, and likewise signals similarity. Identify the ideas on both sides of each expression."),
 ],
 [('Reading headings and key sentences to get the gist is:',['Scanning','Proofreading','Translating','Skimming'],3,'Skimming is for an overview.'),('Searching a timetable for a departure time is:',['Scanning','Characterization','Persuasion','Word formation'],0,'Scanning locates a specific piece of information.'),('A passage says device A costs more than B. What is directly supported?',['A is more important','A is always faster','A is more expensive','B is useless'],2,'Cost does not establish importance, speed or usefulness.')]),
("Types of memory, time sequence and definitions",122,128,
 [
  ("Organize the memory comparison", "The questions distinguish core, semiconductor and bubble memory. A detail about the earliest type belongs under core memory. The main idea must cover all three. Use the features table to place each detail with the technology it describes."),
  ("Follow references and time markers", "For an expression about where wires crossed, return to the description of the core. For each entry in the time-sequence exercise, identify the development and the wording that places it before or after another one."),
  ("Take a definition apart", "The definition of a core gives the term (core), its group (ferrite ring) and a distinguishing property (it can be magnetized or demagnetized). Apply that structure to the abacus definition. The group is a bead frame, and the rest explains how its beads are used."),
 ],
 [('“A scanner is a device that reads printed information.” Its main function is:',['Narrating a holiday','Defining','Expressing a preference','Giving a time sequence'],1,'It identifies a term, its class and its distinguishing function.'),('“The unit consists of three sections.” This mainly describes:',['A cause','A pronunciation','Composition','An opinion'],2,'Consists of identifies the parts of a whole.'),('Which phrase signals a consequence?',['Such as','In contrast','For instance','As a result'],3,'As a result introduces an outcome.')]),
("Problem solving, cause and effect, and classification",129,136,
 [
  ("Trace the six steps", "Define the problem, design an algorithm, translate it into a program, enter the program, test it and finally run it with data. In the passage’s flowchart, arrows show the order of events. Branches and loops show alternative routes and repetition."),
  ("Identify causes and results", "Entering the program makes its instructions available to the machine. Testing can reveal a bug in them. When a sentence uses because, look for the reason that follows. When it uses therefore, look for the conclusion drawn from the preceding steps."),
  ("Turn a classification diagram into sentences", "Follow one branch at a time through the computer-system diagram. The control unit directs operations, while the arithmetic and logic unit calculates and compares. Internal storage belongs under primary memory. A printer belongs under output because it presents a result."),
 ],
 [('“Vehicles are divided into land, sea and air transport.” This is:',['Classification','Irony','Vocalization','A word family'],0,'Items are grouped by where they operate.'),('“The road flooded because the drain was blocked.” What is the cause?',['The road','The flooding','The blocked drain','The word because'],2,'The because-clause gives the cause; flooding is the effect.'),('In “The delay resulted from heavy traffic”, heavy traffic is:',['The effect','The cause','A comparison','A superlative'],1,'Resulted from introduces the cause of the delay.')]),
]

chapters=[]
quizzes=[]
for start in range(0,20,5):
    topics=[]
    qs=[]
    for i,(title,first,last,points,questions) in enumerate(lessons[start:start+5],start+1):
        topics.append({'id':f'eng101-l{i}','num':i,'title':f'Lesson {i}: {title}',
          'sourceUrl':f'/handouts/eng101/lesson{i:02}.pdf','sourceLabel':f'Lesson {i} worksheet (PDF)',
          'pts':[{'heading':h,'text':t} for h,t in points]})
        for q,opts,a,exp in questions:
            qs.append({'q':q,'opts':opts,'a':a,'exp':f'{exp} Review Lesson {i}, handout pp. {first}–{last}.','lesson':i})
    chapters.append({'id':f'eng-part-{start//5+1}','title':['Reading foundations','Vocabulary and text skills','Interpretation and evidence','Critical reading and application'][start//5], 'range':f'Lessons {start+1}–{start+5}','topics':topics})
    quizzes.append({'from':start+1,'to':start+5,'qs':qs})

bundle={'study':{'subject':'ENG101 · English Comprehension','exam':'Lessons 1–20 · 50 MCQs · 60 minutes · best 40 graded','chapters':chapters},'quizzes':quizzes,
 'examNotes':['Official scope from your announcement: Lessons 1–20 only. The paper is entirely objective; there are no subjective questions.',
 '50 MCQs, one mark each; the best 40 count toward a maximum of 40 marks. Duration: 60 minutes.',
 'Study routine: watch each video lecture, read the corresponding handout pages, explain the examples in your own words, then attempt the practice quiz.',
 'These are original practice questions based on the supplied handout, not official exam questions or predictions. The summaries support, rather than replace, the full handout and video lectures.',
 'After each five-lesson block, review every incorrect answer. Finish with the timed mock: approximately 72 seconds per question on average. Aim to attempt all 50.',
 'Handout references use its printed page numbers; the PDF viewer is one page ahead because of an extra cover. Computer passages are historical reading exercises.']}
Path(__file__).resolve().parents[1].joinpath('src/data/eng101-midterm.json').write_text(json.dumps(bundle,ensure_ascii=False,indent=2)+'\n',encoding='utf-8')
