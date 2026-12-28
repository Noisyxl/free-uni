// FOLLOW: the X account a visitor has to follow (no @). Change it here and in lib/x.js (or set FOLLOW in Vercel).
const FOLLOW='noisyb0y1';
// POST_AI: the X post that opens the AI companies tab. Empty: any X post link works.
const POST_AI='';
// universities: id, name, colour, price for one year (official 2026-27 list price for a student from abroad), what it is best for.
// The first 8 are on the page in the order of the banner. The last 4 only give some classes to the plans.
const UNIS=[
['mit','MIT','#930127','$66,720','Code, maths, physics'],
['stanford','Stanford','#8C1515','$67,731','AI and computer science'],
['oxford','Oxford','#021B4A','from £37,380','Maths and big ideas'],
['harvard','Harvard','#930127','$62,226','CS50, data, philosophy'],
['cambridge','Cambridge','#0F2345','from £29,052','Physics and information'],
['eth','ETH Zurich','#0F2345','CHF 4,380','How computers are built'],
['imperial','Imperial','#0031A8','£45,500','The maths behind AI'],
['berkeley','UC Berkeley','#00265C','$57,202','Data and AI'],
['yale','Yale','#00356B','',''],['princeton','Princeton','#A34E00','',''],['cmu','Carnegie Mellon','#B31230','',''],['caltech','Caltech','#A84408','','']];
const SUBJ=[['cs','Computer science'],['ai','AI'],['ma','Maths'],['ph','Physics'],['bu','Business and money'],['li','Biology and mind'],['hu','History and ideas']];
// courses: university | subjects | year | kind (V video, C course with tasks, B book) | title | what you get | link or YouTube playlist id
const RAW=`
mit|cs,ai|1|C|Python from zero|Code your first programs. Lectures, tasks and solutions.|https://ocw.mit.edu/courses/6-0001-introduction-to-computer-science-and-programming-in-python-fall-2016/
mit|ma,ph,cs|1|C|Single variable calculus|How things change. With exams and solutions.|https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/
mit|ph|1|C|Classical mechanics|Motion, force and energy.|https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/
mit|bu|1|C|Microeconomics|Why prices move and how people choose.|https://ocw.mit.edu/courses/14-01-principles-of-microeconomics-fall-2018/
mit|li|1|C|Introductory biology|Cells, DNA and genes.|https://ocw.mit.edu/courses/7-016-introductory-biology-fall-2018/
mit|li|1|C|Principles of chemistry|Atoms, bonds and reactions.|https://ocw.mit.edu/courses/5-111sc-principles-of-chemical-science-fall-2014/
mit|ma,ph|2|C|Multivariable calculus|Calculus in 3D.|https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/
mit|ma,ai,cs|2|C|Linear algebra|The famous Gilbert Strang lectures. The maths behind AI.|https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/
mit|ma,ph|2|C|Differential equations|Equations that describe the real world.|https://ocw.mit.edu/courses/18-03sc-differential-equations-fall-2011/
mit|cs|2|V|Introduction to algorithms|32 videos. Sorting, search, graphs.|PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY
mit|cs,ma|2|C|Maths for computer science|Proofs, counting and probability.|https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/
mit|li|2|C|Introduction to psychology|How the mind works.|https://ocw.mit.edu/courses/9-00sc-introduction-to-psychology-fall-2011/
mit|cs|3|C|Computation structures|From a transistor to a computer.|https://ocw.mit.edu/courses/6-004-computation-structures-spring-2017/
mit|ma,ai|3|C|Probability and statistics|Think clearly with uncertain data.|https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/
mit|ph|3|C|Quantum physics|The strange rules of small things.|https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/
mit|bu|3|C|Finance theory|Stocks, bonds, risk and value.|https://ocw.mit.edu/courses/15-401-finance-theory-i-fall-2008/
mit|ai|3|V|Machine learning|Full lectures, Fall 2020.|PLxC_ffO4q_rW0bqQB80_vcQB09HOA3ClV
mit|cs|4|V|Distributed systems|How big services stay online.|PLrw6a1wE39_tb2fErI4-WkMbsvGQk9_UB
mit|cs|4|C|Design of algorithms|The harder second course.|https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/
mit|bu,ma|4|C|Maths in finance|Taught with people from Wall Street.|https://ocw.mit.edu/courses/18-s096-topics-in-mathematics-with-applications-in-finance-fall-2013/
mit|bu|4|C|Blockchain and money|What is real and what is noise.|https://ocw.mit.edu/courses/15-s12-blockchain-and-money-fall-2018/
stanford|cs|1|V|Programming methodology, CS106A|The class most Stanford coders start with.|PL84A56BC7F4A1F852
stanford|cs|1|C|Programming abstractions, CS106B|Part two, with homework and exams.|https://see.stanford.edu/Course/CS106B
stanford|cs|2|C|Programming paradigms, CS107|What happens under the code.|https://see.stanford.edu/Course/CS107
stanford|cs|2|V|Algorithms, part 1|Clear and calm lessons.|PLXFMmlk03Dt7Q0xr1PIAriY5623cKiH7V
stanford|cs|3|V|Algorithms, part 2|Harder problems, same clear voice.|PLXFMmlk03Dt5EMI2s2WQBsLsZl7A5HEK6
stanford|cs|2|V|Databases|Store and find data the right way.|PL6hGtHedy2Z4EkgY76QOcueU8lAC4o6c3
stanford|ai,ma|2|V|Statistical learning with Python|AI for people who like real data.|PLoROMvodv4rPP6braWoRt5UCXYZ71GZIQ
stanford|ai|3|V|Artificial intelligence, CS221|Autumn 2025 lectures.|PLoROMvodv4rMeDqwS1yFl3j3sR_-MQNEN
stanford|ai|3|V|Machine learning, CS229|The class by Andrew Ng.|PLoROMvodv4rMiGQp3WXShtMGgzqpfVfbU
stanford|ai|4|V|Deep learning, CS230|Autumn 2025 lectures.|PLoROMvodv4rNRRGdS0rBbXOUGA0wjdh1X
stanford|ai|4|V|Language models, CS224N|How chat AI reads and writes.|PLoROMvodv4rOSH4v6133s9LFPRHjEmbmJ
stanford|ai|4|V|Computer vision, CS231n|Teach a computer to see. Spring 2025.|PLoROMvodv4rOmsNzYBMe0gJY2XS8AQg16
stanford|bu,cs|4|V|Game theory and algorithms|Auctions, markets and smart choices.|PLEGCF-WLh2RJBqmxvZ0_ie-mleCFhi2N4
harvard|cs|1|C|CS50|The best first class in computer science. Free certificate from CS50.|https://cs50.harvard.edu/x/
harvard|cs,ai|1|V|CS50 Python|Python only, step by step.|PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V
harvard|hu|1|C|Justice|What is the right thing to do?|https://pll.harvard.edu/course/justice
harvard|cs|2|C|CS50 SQL|Databases, only that.|https://cs50.harvard.edu/sql/
harvard|ma,ai|2|V|Probability, Stat 110|The loved class by Joe Blitzstein.|PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo
harvard|cs|3|C|CS50 Web|Build real web apps.|https://cs50.harvard.edu/web/
harvard|ai|2|C|CS50 AI|Build AI with Python.|https://cs50.harvard.edu/ai/
harvard|ai,ma|3|V|Data science, CS109|From messy data to an answer.|PLb4G5axmLqiuneCqlJD2bYFkBwHuOzKus
harvard|cs,ma|4|V|Advanced algorithms, CS224|For people who want the hard stuff.|PL2SOU6wwxB0uP4rJgf5ayhHWgw7akUWSf
harvard|ma|4|V|Information theory at Harvard|What a bit really is.|PLDEN2FPNHwVZKAFqfFl1b_NNAESTJwV9o
yale|li|1|C|Introduction to psychology|Paul Bloom on why we do what we do.|https://oyc.yale.edu/introduction-psychology/psyc-110
yale|ph|1|C|Physics 1|Ramamurti Shankar at the blackboard.|https://oyc.yale.edu/physics/phys-200
yale|bu|1|C|Financial markets|By Nobel winner Robert Shiller.|https://oyc.yale.edu/economics/econ-252
yale|hu|1|C|Political philosophy|From Plato to today.|https://oyc.yale.edu/political-science/plsc-114
yale|ph|2|C|Physics 2|Electricity, light and quantum.|https://oyc.yale.edu/physics/phys-201
yale|bu,ma|2|C|Game theory|Think two steps ahead.|https://oyc.yale.edu/economics/econ-159
yale|li|2|C|Organic chemistry|The chemistry of life.|https://oyc.yale.edu/chemistry/chem-125a
yale|hu|1|C|Ancient Greek history|Where many of our ideas began.|https://oyc.yale.edu/classics/clcv-205
yale|hu|2|C|Europe, 1648 to 1945|Kings, wars and revolutions.|https://oyc.yale.edu/history/hist-202
yale|hu|2|C|Roman architecture|How Rome was built.|https://oyc.yale.edu/history-of-art/hsar-252
yale|bu|3|C|Financial theory|The maths behind the money.|https://oyc.yale.edu/economics/econ-251
yale|li|3|C|Evolution and ecology|Why life looks like this.|https://oyc.yale.edu/ecology-and-evolutionary-biology/eeb-122
yale|hu|3|C|Death|What death teaches us about life.|https://oyc.yale.edu/death/phil-176
yale|hu|3|C|Modern social theory|Marx, Weber, Freud and more.|https://oyc.yale.edu/sociology/socy-151
yale|ph|3|C|Astrophysics|Black holes and other planets.|https://oyc.yale.edu/astronomy/astr-160
yale|bu,hu|4|C|Capitalism|Success, crisis and reform.|https://oyc.yale.edu/political-science/plsc-270
yale|li|4|C|Biomedical engineering|Medicine that people design.|https://oyc.yale.edu/biomedical-engineering/beng-100
yale|li,hu|4|C|Epidemics since 1600|How disease changed the world.|https://oyc.yale.edu/history/hist-234
yale|hu|4|C|Theory of literature|How to read deeply.|https://oyc.yale.edu/english/engl-300
yale|hu|4|C|Science of human nature|Old philosophy meets new science.|https://oyc.yale.edu/philosophy/phil-181
princeton|cs|1|B|Computer science book|The first book of Princeton coders, online.|https://introcs.cs.princeton.edu/java/home/
princeton|cs|2|B|Algorithms book|Code, exercises and answers.|https://algs4.cs.princeton.edu/home/
princeton|cs|3|V|Algorithms lectures|Videos and slides for the book.|https://algs4.cs.princeton.edu/lectures/
princeton|cs,ma|4|B|Analysis of algorithms|Why fast code is fast.|https://aofa.cs.princeton.edu/home/
berkeley|cs|1|C|CS61A|How to think about programs. All tasks open.|https://cs61a.org/
berkeley|cs|1|B|Composing Programs|The free book of CS61A.|https://www.composingprograms.com/
berkeley|ai,ma|1|C|Data 8|Data science from zero, with a free book.|https://www.data8.org/
berkeley|cs|2|C|Data structures, CS61B|Lectures, labs and projects.|https://sp21.datastructur.es/
berkeley|ai|2|V|Data 100|Real work with data. Fall 2024.|PLIygTcviGPKBzDKR72ILypzPQZ_Cz6HcH
berkeley|ai|3|V|Artificial intelligence, CS188|Search, games and learning.|PLp8QV47qJEg7WWVg_5eOECzVPpy23UjJz
berkeley|cs|3|V|Operating systems, CS162|What runs under your apps.|PLF2K2xZjNEf97A_uBCwEl61sdxWVP7VWC
berkeley|ai|4|V|Machine learning, CS189|The deep version.|PLCuQm2FL98HTlRmlwMk2AuFEM9n1c06HE
berkeley|cs|4|V|Software engineering, CS169|Build software with a team.|PLkFD6_40KJIxCKgzL0uysjsAtfY3JawLS
cmu|cs|1|V|Principles of computing|New lectures, Spring 2026.|PLB27aM0tkAQs
cmu|cs|2|V|Software construction|Write code other people can read.|PLBDTyW_Uan_k
cmu|cs|3|V|Database systems|How a database is built inside. 2025.|PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5
cmu|ai|3|V|Machine learning|Full class, 10-601.|PL7k0r4t5c10-g7CWCnHfZOAxLaiNinChk
cmu|cs|3|V|Software architecture|Plan big systems. Spring 2026.|PLBXWgYnejeLU
cmu|ai|4|V|Deep learning|Full class, 2024.|PLp-0K3kfddPxUJzAW0KxNNjGiK_hISFas
cmu|ai|4|V|AI agents|AI that does the work.|PLf0BEPn2BGr0
cmu|ai|4|V|Machine learning in production|From a demo to a real product.|PLDOc_XHH9ABE
oxford|ma|1|C|Start university maths|The first two weeks of an Oxford degree.|https://www.maths.ox.ac.uk/node/62418
oxford|hu|2|V|General philosophy|Knowledge, mind and free will.|https://podcasts.ox.ac.uk/series/general-philosophy
oxford|ma,ph|3|V|Student lectures in maths|Sit in a real Oxford room.|https://podcasts.ox.ac.uk/keywords/mathematics
oxford|cs|2|V|Algorithms and data structures|New lectures, 2026.|PLzZlJT-UOiwDCw7TDmww4hk5waSTkjhDh
oxford|ai|4|V|Deep learning at Oxford|By Nando de Freitas.|PLE6Wd9FR--EfW8dtjAuPoTuPcqmOV53Fu
cambridge|ph|1|B|Dynamics and relativity|Lecture notes by David Tong, with tasks.|https://www.damtp.cam.ac.uk/user/tong/relativity.html
cambridge|ph|2|B|Quantum mechanics|The first quantum course at Cambridge.|https://www.damtp.cam.ac.uk/user/tong/quantum.html
cambridge|ph|3|B|Classical dynamics|The elegant way to do mechanics.|https://www.damtp.cam.ac.uk/user/tong/dynamics.htm
cambridge|ai,ma|3|V|Information theory|By David MacKay. A classic.|PLruBu5BI5n4aFpG32iMbdWoRVAA-Vcso6
cambridge|ph|4|B|Topics in quantum mechanics|For the final year.|https://www.damtp.cam.ac.uk/user/tong/topicsinqm.html
cambridge|ai,ma|4|V|Statistical learning in practice|Methods that work on real data.|PLn1JSlh3WT_b7sMBktkAgV9-cP052JFhb
caltech|ph|1|B|The Feynman Lectures, volume 1|The most loved physics book. Free to read.|https://www.feynmanlectures.caltech.edu/
caltech|ph|1|V|The Mechanical Universe|A beautiful TV course in 52 parts.|PL8_xPU5epJddRABXqJ5h5G0dk-XGtA5cZ
caltech|ph|2|B|The Feynman Lectures, volume 2|Electricity and magnetism.|https://www.feynmanlectures.caltech.edu/II_toc.html
caltech|ph|3|B|The Feynman Lectures, volume 3|Quantum mechanics.|https://www.feynmanlectures.caltech.edu/III_toc.html
caltech|ai|3|C|Learning from data|18 lectures and homework.|https://work.caltech.edu/telecourse
caltech|ai|4|V|Machine learning, CS155|2023 lectures.|PLu5yXJ11s4r-nBlojSQC9seeUF1IxX-_z
imperial|ma,ai|1|V|Linear algebra for AI|Vectors and matrices, short and clear.|PLiiljHvN6z1_o1ztXTKWPrShrMrBLo5P3
imperial|ma,ai|2|V|Calculus for AI|How a neural network learns from its mistakes.|PLiiljHvN6z193BBzS0Ln8NnqQmzimTW23
imperial|ma,ai|3|B|Mathematics for machine learning|The full book, free online.|https://mml-book.github.io/
imperial|ai|4|C|Deep learning at Imperial|Short videos by Bernhard Kainz.|https://wp.doc.ic.ac.uk/bkainz/?p=1284
imperial|ai|4|V|Deep graph learning|AI for networks. 2025 lectures.|PLug43ldmRSo14Y_vt7S6vanPGh-JpHR7T
oxford|ph|3|V|Quantum mechanics at Oxford|The full lecture series.|PLOarn8QL6W_ImlqPOMluvxIUx9hkWMiTY
cambridge|ph|4|V|Quantum field theory|The deepest class on this page.|PLGqzsq0erqU4nc3E6Ot1bhSYkAUL6xe9u
eth|cs|1|V|How a computer works|From a switch to a processor.|PL5Q2soXY2Zi_FRrloMa2fUYWPGiZUBQo2
eth|cs|4|C|Computer architecture|Memory, speed and modern chips.|https://safari.ethz.ch/architecture/fall2022/doku.php?id=start
eth|ai|3|V|Introduction to machine learning|Full class from Zurich.|PLzn6LN6WhlN273tsqyfdrBUsA-o5nUESV
eth|ai|3|V|Information retrieval|How search engines find things.|PLzn6LN6WhlN1ktkDvNurPSDwTQ_oGQisn`;
const COURSES=RAW.trim().split('\n').map((l,i)=>{const[u,s,y,k,t,d,h]=l.split('|');return{i,u,s:s.split(','),y:+y,k,t,d,pl:/^http/.test(h)?'':h,h:/^http/.test(h)?h:'https://www.youtube.com/playlist?list='+h}});
// the books on the shelf: a course from the list above and four things inside it
const BOOKS={"Python from zero": ["Variables and loops", "Functions", "Lists and dictionaries", "Testing your code"], "Single variable calculus": ["Limits", "Derivatives", "Integrals", "Infinite series"], "Classical mechanics": ["Newton’s laws", "Energy", "Momentum", "Rotation"], "Microeconomics": ["Supply and demand", "How firms decide", "Competition", "Taxes and welfare"], "Introductory biology": ["Cells", "DNA and genes", "How traits pass on", "Cancer and immunity"], "Multivariable calculus": ["Vectors", "Partial derivatives", "Double integrals", "Vector fields"], "Linear algebra": ["Matrices", "Vector spaces", "Eigenvalues", "The singular value"], "Introduction to algorithms": ["Sorting", "Hashing", "Graphs", "Dynamic programming"], "Maths for computer science": ["Proofs", "Number theory", "Graphs", "Probability"], "Quantum physics": ["Waves and particles", "The Schrödinger equation", "Tunnelling", "The hydrogen atom"], "Finance theory": ["Present value", "Bonds", "Stocks", "Risk and return"], "Distributed systems": ["Replication", "Consensus with Raft", "Consistency", "Fault tolerance"], "Blockchain and money": ["What money is", "Hash functions", "Smart contracts", "Finance use cases"], "Programming methodology, CS106A": ["Karel the robot", "Variables", "Objects", "Your first big programs"], "Programming paradigms, CS107": ["Memory", "Pointers", "Assembly", "Many tasks at once"], "Databases": ["Relational model", "SQL", "Good design", "Transactions"], "Artificial intelligence, CS221": ["Search", "Learning", "Markov models", "Logic"], "Machine learning, CS229": ["Regression", "Classification", "Neural networks", "Reinforcement learning"], "Language models, CS224N": ["Word vectors", "Attention", "Transformers", "Answering questions"], "Computer vision, CS231n": ["Image classification", "Convolutions", "Object detection", "Generating images"], "CS50": ["Memory", "Algorithms", "SQL", "Web apps"], "CS50 Python": ["Functions", "Loops", "Libraries", "Files and tests"], "Justice": ["Doing the right thing", "Freedom", "Markets and morals", "Equality"], "Probability, Stat 110": ["Conditional probability", "Random variables", "Expectation", "Markov chains"], "CS50 AI": ["Search", "Knowledge", "Learning", "Language"], "CS50 Web": ["HTML and Git", "Django", "JavaScript", "Testing"], "Start university maths": ["How to read maths", "Sets and functions", "Logic", "Writing a proof"], "General philosophy": ["Doubt", "Mind and body", "Free will", "Personal identity"], "Quantum mechanics at Oxford": ["Probability amplitudes", "Operators", "Spin", "The hydrogen atom"], "Deep learning at Oxford": ["Linear models", "Neural networks", "Recurrent networks", "Reinforcement learning"], "Dynamics and relativity": ["Newton’s laws", "Orbits", "Rotating frames", "Special relativity"], "Quantum mechanics": ["Wavefunctions", "Operators", "Uncertainty", "Hydrogen"], "Information theory": ["Entropy", "Data compression", "Noisy channels", "Neural networks"], "Quantum field theory": ["Classical fields", "Free fields", "Interactions", "Feynman diagrams"], "How a computer works": ["Transistors and gates", "Memory", "The processor", "Making it fast"], "Computer architecture": ["Memory systems", "Caches", "Graphics processors", "Modern research"], "Introduction to machine learning": ["Regression", "Classification", "Kernels", "Clustering"], "Linear algebra for AI": ["Vectors", "Matrices", "Eigenvectors", "PageRank"], "Calculus for AI": ["Derivatives", "Chain rule", "Gradient descent", "Fitting data"], "Mathematics for machine learning": ["Linear algebra", "Vector calculus", "Probability", "Regression"], "Deep learning at Imperial": ["Convolutions", "ResNet", "Activation functions", "U-Net"], "CS61A": ["Functions", "Recursion", "Objects", "Interpreters"], "Data 8": ["Tables", "Charts", "Testing an idea", "Prediction"], "Data structures, CS61B": ["Lists", "Trees", "Hash tables", "Graphs"], "Artificial intelligence, CS188": ["Search", "Games", "Bayes nets", "Learning"], "Operating systems, CS162": ["Processes", "Scheduling", "Memory", "File systems"]};
// price of a whole first degree: the yearly price above x 4 years in the US, x 3 years in Europe
const FULL={mit:'$266,880',stanford:'$270,924',oxford:'£112,140',harvard:'$248,904',cambridge:'£87,156',eth:'CHF 13,140',imperial:'£136,500',berkeley:'$228,808'};
// more lecture series: university | subjects | title | YouTube playlist id
const MORE=`harvard|cs|Advanced algorithms, big data edition|PL2SOU6wwxB0v1kQTpqpuu5kEJo2i-iUyf
harvard|ai|AI safety, 2025|PL_b4B2IWlal3j01Rbj5ebT663E7x4bl_W
harvard|cs|Building dynamic websites|PLERAEIq9URVfhQWz2mnZgFDvzRs6Zeaui
harvard|bu,ai|Deep learning for economics|PLGTgQIsun7ueGTRzDlBWqgX6xBlMce-QC
harvard|cs|Innovative computing|PLE3E96113F544495A
harvard|ma|Abstract algebra|PLelIK3uylPMGzHBuR3hLMHrYfMqWWsmx5
harvard|ma|Sets, counting and probability|PLelIK3uylPMFx0ChiZsKts8cs46wu9CJb
harvard|ma|Lie groups|PLelIK3uylPMG3iyQ_SJYqeyjmeNC2QC3L
stanford|cs|A second course in algorithms|PLEGCF-WLh2RJh2yDxlJJjnKswWdoO8gAc
stanford|cs|Parallel computing with GPUs|PLAtMgFDMfGy2mysjPHN_d1cf9sR1muRkq
stanford|ai|Machine learning, Summer 2019|PLoROMvodv4rNH7qL6-efu_q2_bPuy0adh
stanford|ai,ma|Machine learning theory|PLoROMvodv4rP8nAmISxFINlGKSK4rbLKh
stanford|ai|First steps in machine learning, EE104|PLoROMvodv4rN_Uy7_wmS051_q1d6akXmK
stanford|ai|Deep learning by Andrew Ng, 2018|PLoROMvodv4rOABXSygHTsbvUz4G_YQhOb
stanford|ai|Reinforcement learning, 2024|PLoROMvodv4rN4wG6Nk6sNpTEbuOSosZdX
stanford|ai|Deep reinforcement learning|PLoROMvodv4rPwxE0ONYRa_itZFdaKCylL
stanford|ai|Learning many tasks at once, 2019|PLoROMvodv4rMC6zfYmnD7UG3LVvwaITY5
stanford|ai|Learning many tasks at once, 2022|PLoROMvodv4rNjRoawgt72BBNwL2V7doGI
stanford|ai|Language and deep learning, 2019|PLoROMvodv4rOhcuXMZkNm7j3fVwBBY42z
stanford|ai|Understanding language, 2023|PLoROMvodv4rOwvldxftJTmoR3kRcWkJBp
stanford|ai|Transformers United|PLoROMvodv4rNiJRchCzutFw5ItR_Z27CM
stanford|ai|Deep generative models|PLoROMvodv4rPOWA-omMM6STXaWW4FvJT8
stanford|ai|AI agents that improve themselves, 2025|PLangBM27OtEA
stanford|ai|Engineering AI agents, 2026|PLPRcF5HR02_U
stanford|ai|Build a language model from zero, CS336|PLoROMvodv4rOY23Y0BoGoBGgQ1zmU_MT_
stanford|ai|Transformers and chat AI, 2025|PLoROMvodv4rObv1FMizXqumgVVdzX4_05
stanford|ai|Diffusion and image models|PLoROMvodv4rNdy8rt2rZ4T2xM0OjADnfu
stanford|ai|Computer vision by Karpathy, 2016|PL3FW7Lu3i5JvHM8ljYj-zLfQRF3EO8sYv
stanford|ma|Convex optimization 1, Stephen Boyd|PLoROMvodv4rMJqxxviPa4AmDClvcbHi6h
stanford|ma|Convex optimization 2|PLGrZHfnLv54ksX-0TMKYPCZDx9NZyYh9c
stanford|ai|Machine learning with graphs|PLoROMvodv4rPLKxIpqhjhPgdQy7imNkDn
stanford|cs|Computer networks|PL6RdenZrxrw9inR-IJv-erlOKRHjymxMN
stanford|ma|Probability for computer scientists|PLoROMvodv4rOpr_A7B9SriE_iZmkanvUg
stanford|ma|Applied linear algebra|PLoROMvodv4rMz-WbFQtNUsUElIh2cPmN9
stanford|ma,cs|Algebraic coding theory|PLkvhuSoxwjI_UudECvFYArvG0cLbFlzSr
stanford|cs|Parallel computing, 2023|PLoROMvodv4rMp7MTFr4hQsDEcX7Bx6Odp
stanford|cs|Web security|PL1y1iaEtjSYiiSGVlL1cHsXN_kvJOOhu-
stanford|cs,ma|Geometry for computer science|PL_deCdukpyu1rdH85XsEEREbpoqEauiJl
stanford|ai|How robots decide where to go|PLR9iNyexfIkk
stanford|ai|Sensors for self-driving machines|PLoROMvodv4rOhE007XQu707Dy52qXiZGV
stanford|cs|Data compression|PLoROMvodv4rPj4uhbgUAaEKwNNak8xgkz
stanford|ma,ph|Signals and systems, Stephen Boyd|PLpGHT1n4-mAvjbBio7D_qpIN4bZqOOOST
stanford|ai|Testing systems where mistakes cost lives|PLoROMvodv4rOq1LMLI8U7djzDb8--xpaC
stanford|ph|The Theoretical Minimum, Leonard Susskind|PL6i60qoDQhQGaGbbg-4aSwXJvxOqO6o5e
stanford|cs|Talks on computer systems|PLoROMvodv4rMWw6rRoeSpkiseTHzWj6vu
berkeley|cs|Python boot camp|PLKW2Azk23ZtSeBcvJi0JnL7PapedOvwz9
berkeley|cs|Algorithms, CS170|PLIygTcviGPKD4TU_QsvJI0G7QnrIS_7Wn
berkeley|cs|Sketching algorithms|PLIygTcviGPKCdx1AVD-CAzNk5uXDu9wIA
berkeley|ai|Foundations of machine learning|PLgKuh-lKre11GbZWneln-VZDLHyejO7YD
berkeley|ai|Data, inference and decisions|PLIygTcviGPKAEbY32OXjmkQbD0uRhge9Y
berkeley|ai|Deep learning, 2019|PLZSO_6-bSqHQHBCoGaObUljoXAyyqhpFW
berkeley|ai|Deep neural networks, 2023|PLIygTcviGPKAaj_UAJcazYN4964xZ7Lt1
berkeley|ai|Deep neural networks, 2025|PLIygTcviGPKCJO2wgN4rjqRFozoPjvWQs
berkeley|ai|Agentic AI, 2025|PLS01nW3RtgoqGkm4UeqNeZLccW-OGc1fJ
berkeley|ai|Understanding large language models|PLJ66BAXN6D8H_gRQJGjmbnS5qCWoxJNfe
berkeley|ai|Advanced AI agents, 2025|PLS01nW3RtgorL3AW8REU9nGkzhvtn6Egn
berkeley|ai|Modern computer vision|PLzWRmD0Vi2KVsrCqA4VnztE4t71KnTnP5
berkeley|li|Cognitive science|PLaMjLYzDGxvz1oT5gpFiY6rJZnlJ-1Xu-
berkeley|ma|Optimization in engineering|PLIygTcviGPKAgyZlPB5QU5Size4whyrf3
berkeley|ai|Deep unsupervised learning|PLwRJQ4m4UJjPiJP3691u-qWwPGVKzSlNP
berkeley|ai|Big data with Twitter|PLE8C1256A28C1487F
berkeley|cs|How the internet works|PLIygTcviGPKD4RbcpiXKeyXrIImw-mGd-
berkeley|ma,cs|Discrete maths and probability, CS70|PLIygTcviGPKDV7TrbTokEDN0haWwiV_xp
berkeley|ma|Descriptive statistics|PL_Ig1a5kxu56TfFnGlRlH2YpOBWGiYsQD
berkeley|ma|Probability|PL_Ig1a5kxu57qPZnHm-ie-D7vs9g7U-Cl
berkeley|ma|Statistical computing|PLIygTcviGPKCJjCMep25BtbRwehuNTd-l
berkeley|ma|Linear algebra and differential equations|PLShth7hrtLHO2U1XkrI6ZgMyuPHDxRcob
berkeley|ma|Discrete mathematics|PLaVBOvvdB5ctaLM6AmkUaODhd4JhyP_zC
berkeley|cs|Embedded systems|PLu0nzW8Es1x0RIvuWdw1Diez2Clk8xAX5
berkeley|cs|Parallel computers|PLkFD6_40KJIx1CL7aIN9BwFL_sttEzfQ7
berkeley|cs|Design your own chip|PLIygTcviGPKDxxeCDskQsOOr5eBacGmJL
berkeley|cs|Computer security, 2023|PLfBkt1-_BHX_VxOWlmstguFxojSN742vz
berkeley|cs|Computer security, 2021|PLIygTcviGPKAPoe_0mUsXYaxZfsFyQyFE
berkeley|cs,ma|Zero knowledge proofs|PLS01nW3Rtgor_yJmQsGBZAg5XM4TSGpPs
berkeley|cs|Computer graphics|PLIygTcviGPKABEUa7EJzO8tgYRz120EpP
berkeley|cs|Digital signals|PLIygTcviGPKAVZtXnfoe689IBTJ2lNMmi
berkeley|cs|Digital images|PLIygTcviGPKAa5Vt6T6Noo8I0VaopzXuH
berkeley|ph|Electromagnetic theory|PL9Trid0A4Da1E9O0tWe9XYMTeuAcexVcp
berkeley|ai|Advanced robotics, Pieter Abbeel|PLwRJQ4m4UJjNBPJdt8WamRAt4XKc639wF
berkeley|ai|Robots that learn|PLPaC96j0xdLcYLTSoSk9PO1Yg-1udJd-S
berkeley|bu|Blockchain fundamentals|PLSONl1AVlZNU0QTGpbgEQXKHcmgYz-ddT
berkeley|bu,cs|Blockchain for developers|PLSONl1AVlZNUzp71_H1kb87PvIh8kIZU9
berkeley|ma,ph|Signals and systems|PLIygTcviGPKCFASN_5cR04KUST-G97bb-
berkeley|ma|Geometry and calculus|PL4A471683B59198A7
berkeley|bu,ma|Statistics for business|PL10921DED3A8BFF53
mit|cs|Advanced algorithms|PL6ogFv-ieghdoGKGg2Bik3Gl1glBTEu8c
mit|cs|Distributed systems, 2015|PLkcQbKbegkMqiWf7nF8apfMRL4P4sw8UL
mit|cs|Operating system engineering|PLfciLKR3SgqNJKKIKUliWoNBBH1VHL3AP
mit|cs|Database systems|PLfciLKR3SgqOxCy1TIXXyfTqKzX2enDjK
mit|ai|Small and fast AI, EfficientML|PL80kAHvQbh-pT4lCkDT53zT8DKmhE0idB
mit|ai|Introduction to machine learning, 2019|PLQEw29vp6f1Ae9dp8vkKB8H6sF1PHvP5N
mit|ai|Deep learning for self-driving cars|PLrAXtmErZgOeiKm4sgNOknGvNjby9efdf
mit|ai|How to AI almost anything|PLWzwL390pi04
mit|ai,ma|The theory of machine learning|PLB3sDpSRdrOvI1hYXNsa6Lety7K8FhPpx
mit|ai|Diffusion models, 2025|PL_1TbuIu65A_G908tHHvTnyQsueR17rMh
mit|ma|Applied convex optimization|PL5SG6ajT9NZKxdvM1jQOLXmeKO7MfyLxR
mit|ai,ma|Statistical learning theory|PLyGKBDfnk-iDj3FBd0Avr_dLbrU8VG73O
mit|cs,ma|Maths for computer science, 2024|PLUl4u3cNGP61VNvICqk2HXJTonnKgAc9d
mit|ma|Introduction to probability|PLUl4u3cNGP60hI9ATjSFgLZpbNJ7myAg6
mit|ma,ai|Matrix calculus for AI|PLUl4u3cNGP62EaLLH92E_VCN4izBKK6OE
mit|ma|Numerical algorithms, 2023|PLQ3UicqQtfNv_Io_NT1b0Nzr9YDqpK3Lb
mit|ma,ai|Numerical algorithms, 2025|PLQ3UicqQtfNsivZX5TmUAoUkkBqFT8aOL
mit|cs|Theory of computation|PLUl4u3cNGP60_JNv2MmK3wkOt9syvfQWY
mit|cs|Computer systems security, 2026|PLA6Ht2dJt3SId7vE9P5mppWdj65_l6hl7
mit|cs,ma|Cryptography|PL6ogFv-ieghe8MOIcpD6UDtdK-UMHG8oH
mit|cs|Computer graphics|PLkHIj5SCfn3_PCotoqTetMpJc_jkpkgLt
mit|cs,ma|Shape analysis|PLkHIj5SCfn3-FeWqD3xeOZWP2kQYY654o
mit|ai|Machine learning for 3D scenes|PLPnHA108gNjUWkpFCJcV3QRBOJVfb1CjK
mit|li,ai|Machine learning for genes|PLypiXJdtIca6dEYlNoZJwBaz__CdsaoKJ
mit|li,ai|Deep learning in life sciences|PLypiXJdtIca5sxV7aE3-PS9fYX3vUdIOX
mit|li,ai|Computational biology, 2024|PLypiXJdtIca4gtioEPLIExlAKvu64z7rc
mit|ai|Machine vision, Berthold Horn|PLUl4u3cNGP63pfpS1gV5P9tDxxL_e4W8O
mit|ai|Robots that use their hands|PLkx8KyIQkMfUSDs2hvTWzaq-cxGl8Ha69
mit|ph,ma|Signals and systems, 1987|PL41692B571DD0AF9B
mit|li|How the mind reads language|PLlp18pgkl6U_Dfv59jF-NlAW6dwqYKZim
mit|hu|Music and computers|PLUl4u3cNGP62vSB2sI0W8lQFKsmS2-A6R
mit|ph|Nuclear physics|PLOarn8QL6W_LOBTvWwLac5VCxJpkiHa-e
mit|ma|Highlights of calculus, Gilbert Strang|PLBE9407EA64E2C318
mit|ma|Real analysis, 18.100A|PLUl4u3cNGP61O7HkcF7UImpM0cR_L2gSw
mit|ma|Real analysis, 18.100B|PLUl4u3cNGP62Ie7F_tTAhhXoX5_Cl8meG
mit|ma|Fourier analysis|PLIygTcviGPKBMyjct4h5QLNBWxIeglSMA
mit|ma|Functional analysis|PLUl4u3cNGP63micsJp_--fRAjZXPrQzW_
cambridge|ma|Principles of statistics|PLn1JSlh3WT_YBwXFUfRAb1ZOXnPYDgVNa
cambridge|ai|Mobile robots|PLaTKfS3-bDpDyOwrxLcQRGxY9XJw33ANo
cambridge|ph|Supersymmetry|PLGqzsq0erqU44oUApLJPG7stYS6mToTjt
eth|ai|Deep learning for science, 2023|PLJkYEExhe7rYY5HjpIJbgo-tDZ3bIAqAm
eth|ai|AI in the sciences and engineering|PLJkYEExhe7rYFkBIB2U5pf_RWzYnFLj7r
eth|ma,ai|Mathematics of data science|PLiud-28tsatIKUitdoH3EEUZL-9i516IL
eth|cs|Digital circuits, 2017|PL5Q2soXY2Zi-IXWTT7xoNYpst5-zdZQ6y
eth|cs|Design of digital circuits, 2019|PL5Q2soXY2Zi8J58xLKBNFQFHRO3GrXxA9
eth|li,ai|Working with big images|PLTWuXgjdOrnmXVVQG5DRkVeOIGOcTmCIw
eth|ph|Quantum physics for everyone|PLmE1-ewBrbkiOFq_vMXAww4GDMxDAB3pI
eth|ai|Programming robots with ROS|PLE-BQwvVGf8HOvwXPgtDfWoxd4Cc6ghiP
eth|ai|Robot learning|PLPU18BnWYUZJx3_d901-GD6BGpeWwE2vx`.split('\n').map(l=>{const[u,s,t,p]=l.split('|');return{u,s:s.split(','),t,k:'V',pl:p,h:'https://www.youtube.com/playlist?list='+p,d:''}});
// libraries: university | kind (B books, D documents, L lectures) | title | what it is | link
const LIB=`mit|B|Books of the MIT Press|Hundreds of new books, free as PDF.|https://direct.mit.edu/books/pages/open-access
mit|D|MIT theses and papers|More than 137,000 documents, books and theses.|https://dspace.mit.edu/
mit|L|Every MIT course|All of MIT OpenCourseWare: notes, exams, videos.|https://ocw.mit.edu/
mit|L|MIT on YouTube|Thousands of full lectures.|https://www.youtube.com/@mitocw
stanford|B|Encyclopedia of Philosophy|The best free guide to big ideas.|https://plato.stanford.edu/
stanford|L|Stanford Engineering Everywhere|Full courses with homework and exams.|https://see.stanford.edu/
stanford|L|Stanford Online on YouTube|New AI lectures each year.|https://www.youtube.com/@stanfordonline
stanford|D|Stanford exhibits|Maps, photos and letters from the archive.|https://exhibits.stanford.edu/
oxford|D|Digital Bodleian|Over a million pages from one of the oldest libraries.|https://digital.bodleian.ox.ac.uk/
oxford|L|Oxford podcasts|Over 4,000 free lectures.|https://podcasts.ox.ac.uk/
oxford|D|Oxford research papers|Papers and theses, open to read.|https://ora.ox.ac.uk/
oxford|L|Oxford Mathematics on YouTube|Real student lectures.|https://www.youtube.com/@OxfordMathematics
harvard|L|All free Harvard courses|The official list.|https://pll.harvard.edu/catalog/free
harvard|D|Harvard Digital Collections|Photos, books and maps you can look at.|https://library.harvard.edu/digital-collections
harvard|D|Harvard research papers|Work of Harvard teachers, open to read.|https://dash.harvard.edu/
harvard|L|All CS50 courses|Python, web, AI, SQL and more.|https://cs50.harvard.edu/
cambridge|D|Cambridge Digital Library|See the notebooks of Isaac Newton.|https://cudl.lib.cam.ac.uk/
cambridge|B|All notes by David Tong|A full physics degree on paper.|https://www.damtp.cam.ac.uk/user/tong/teaching.html
cambridge|D|Cambridge research papers|Papers and theses, open to read.|https://www.repository.cam.ac.uk/
cambridge|L|NRICH|Maths problems for every level.|https://nrich.maths.org/
eth|D|e-rara|More than 120,000 rare books, page by page.|https://www.e-rara.ch/
eth|L|ETH video portal|Recorded lectures of ETH.|https://video.ethz.ch/
eth|D|ETH research papers|Papers and theses, open to read.|https://www.research-collection.ethz.ch/
eth|L|Onur Mutlu on YouTube|Every lecture on how computers work.|https://www.youtube.com/OnurMutluLectures
imperial|D|Imperial research papers|Papers and theses, open to read.|https://spiral.imperial.ac.uk/
berkeley|B|The Data 8 book|Data science from zero.|https://inferentialthinking.com/
berkeley|B|The Data 100 book|The next step after Data 8.|https://learningds.org/
berkeley|D|eScholarship|Open papers of the University of California.|https://escholarship.org/`.split('\n').map(l=>{const[u,k,t,d,h]=l.split('|');return{u,s:[],t,d,k,h,pl:''}});
