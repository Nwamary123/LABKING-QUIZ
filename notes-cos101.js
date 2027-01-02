(()=>{const C=window.COURSE;
`Who is called the father of the computer?|Charles Babbage|Blaise Pascal|John Napier|Herman Hollerith|He designed the Difference and Analytical Engines.
Who is recognised as the first computer programmer?|Ada Lovelace|Alan Turing|Charles Babbage|Howard Aiken|She wrote algorithms for the Analytical Engine.
The abacus is known as|the earliest calculating device|the first microprocessor|a program translator|a network|It uses beads on a frame.
Napier's Bones were invented by|John Napier|William Oughtred|Blaise Pascal|Leibniz|Rods used for multiplication and division.
The slide rule was developed by|William Oughtred|John Napier|Joseph Jacquard|Howard Aiken|It is based on logarithms.
Pascal's calculator could|add and subtract|browse the web|store video|compile code|Leibniz later improved it.
Which loom used punch cards?|Jacquard's loom|Napier's loom|Babbage's loom|Hollerith's loom|It inspired early programming.
The tabulating machine for the US census was by|Herman Hollerith|Howard Aiken|John Mauchly|Gottfried Leibniz|His work led to IBM.
The first general purpose electronic digital computer was|ENIAC|the abacus|Harvard Mark I|Analytical Engine|It used vacuum tubes.
Which part synchronises all computer operations?|system clock|cache|monitor|modem|It gives timing signals.
Which memory is non volatile and holds start up instructions?|ROM|RAM|cache|register|These instructions are firmware.
A program that lets the operating system talk to a printer is a|device driver|web browser|spreadsheet|compiler|It translates between OS and hardware.
Antivirus and backup programs are|utility software|application games|firmware|hardware|They maintain the system.
Instructions and data share one memory in the|Von Neumann architecture|Harvard architecture|star topology|bus master plan|Harvard keeps them separate.
Decimal 13 in binary is|1101|1011|1110|1001|8 + 4 + 0 + 1 = 13.
Binary 10110 in decimal is|22|20|26|18|16 + 4 + 2 = 22.
Standard ASCII uses how many bits?|7|4|16|32|It represents 128 characters.
The ASCII code of capital A is|65|97|90|122|Small a is 97.
An AND operation gives 1 when|both inputs are 1|either input is 1|both inputs are 0|inputs differ|All conditions must be true.
A NOT operation|inverts the input|adds two inputs|copies the input|deletes data|1 becomes 0.
Pragmatics in a programming language concerns|how the language is used in practice|only spelling|hardware wiring|binary storage|Such as readability and conventions.
SQL is an example of which generation language?|fourth|first|second|third|It is highly abstract.
Prolog belongs to which programming style?|logic programming|machine coding|markup|assembly|You state facts and rules.
A translator that runs code line by line is an|interpreter|compiler|assembler|linker|Errors show at run time.
A translator that converts the whole program before running is a|compiler|interpreter|browser|editor|It produces an executable.
In a flowchart a diamond shows a|decision|start|input|connector|It has yes or no paths.
In a flowchart a parallelogram shows|input or output|a process|the end|a decision|A rectangle is a process.
Breaking a big problem into smaller ones is|decomposition|abstraction|pattern recognition|compilation|A pillar of computational thinking.
An algorithm that must eventually stop shows|finiteness|definiteness|input|portability|Definiteness means clear steps.
A device that forwards data between different networks is a|router|hub|keyboard|repeater card|It uses IP addresses.
A device that broadcasts data to all ports is a|hub|switch|router|modem|A switch sends only to the intended device.
A modem|converts between digital and analog signals|prints documents|stores databases|compiles code|Modulator and demodulator.
Which is guided media?|fibre optic cable|radio waves|infrared|microwaves|The others are wireless.
Which protocol assigns IP addresses automatically?|DHCP|HTTP|FTP|ICMP|Dynamic Host Configuration Protocol.
Software used to create and manage databases is a|DBMS|DSS|BIOS|GPU|Examples are MySQL and Oracle.`.split('\n').forEach(l=>{const a=l.split('|'),p=C.obj.length%4,o=a.slice(2,5);o.splice(p,0,a[1]);C.obj.push([a[0],...o,p,a[5]])});
[['(Notes) Convert 25 to binary and show the working.','11001,remainder,divide,reverse','25 ÷ 2 = 12 remainder 1; 12 ÷ 2 = 6 r 0; 6 ÷ 2 = 3 r 0; 3 ÷ 2 = 1 r 1; 1 ÷ 2 = 0 r 1. Read upwards: 11001. The slide prints “== 24” after it, which is a typing error; 11001 is 25.'],
['(Notes) State the characteristics of a good algorithm.','input,output,definite,finite,effective,correct,efficien','Input, output, definiteness, finiteness, effectiveness, correctness and efficiency.'],
['(Notes) Write pseudocode for the area of a rectangle.','begin,input,length,width,output,end','BEGIN, INPUT length, INPUT width, area = length × width, OUTPUT area, END.'],
['(Notes) Explain the four parts of computational thinking.','decomposition,pattern,abstraction,algorithm','Decomposition: break the problem up. Pattern recognition: spot similarities. Abstraction: keep only what matters. Algorithmic thinking: order the steps.'],
['(Notes) Compare compiler, interpreter and assembler.','whole,line,assembly,machine,error','Compiler translates a whole high level program first and runs fast. Interpreter translates and runs line by line, easier to debug but slower. Assembler turns assembly into machine code.'],
['(Notes) Describe star and bus topologies with an advantage and disadvantage each.','hub,central,cable,backbone,fail','Star: all join a central hub; one broken link affects one device, but hub failure stops all. Bus: all share one cable; cheap, but a broken backbone stops the network.'],
['(Notes) State the principles of network security.','confidential,integrity,availab,authentic,authori','Confidentiality, integrity, availability, authentication and authorisation.'],
['(Notes) Distinguish data and information.','raw,process,meaning,context','Data are raw facts without context, such as 75. Information is processed data with meaning, such as a student scored 75 percent.'],
['(Notes) What is a DBMS and what does it do?','create,retriev,secur,backup,integrity','Software to create, store, retrieve, update and manage databases. It controls access, backs up and recovers data, keeps integrity and manages many users.'],
['(Notes) Outline the program development process.','problem,algorithm,cod,test,debug,document,maint','Define the problem, analyse it, design the algorithm, design the program, code, test, debug, document and maintain.']].forEach(x=>C.essays.push({q:x[0],v:null,k:x[1].split(','),s:x[2]}));
C.summary.push(
['Notes: Computer science','The study of computers, algorithms and information processing. Core ideas: algorithms, data structures, programming, architecture, operating systems, networks, databases, AI, software engineering and theory of computation.'],
['Notes: History','Abacus, Napier’s Bones, slide rule, Pascal, Leibniz, Jacquard loom, Babbage, Ada Lovelace, Hollerith, Mark I, Colossus, ENIAC.'],
['Notes: Computer system','Hardware, software, data and people. CPU has control unit, arithmetic logic unit, registers, clock and cache. RAM is temporary; ROM keeps start up code.'],
['Notes: Data and logic','Computers use binary. A byte is 8 bits. ASCII and Unicode encode text. AND needs both true, OR needs one, NOT reverses.'],
['Notes: Programming','Vocabulary, grammar and meaning. Generations: machine, assembly, high level, fourth, fifth. Styles: procedural, object oriented, functional, logic, scripting.'],
['Notes: Algorithms','Ordered clear steps. Shown as plain language, pseudocode or flowchart. Errors: syntax, logic and runtime.'],
['Notes: Networks','Nodes, links and protocols. PAN, LAN, MAN, WAN, WLAN, VPN. Devices: hub, switch, router, gateway, modem, network card, access point.'],
['Notes: Databases','Tables hold records and fields. Entities have attributes. Good data is accurate, complete, consistent, timely, valid and unique.'],
['Notes: Computing and Nigeria','Supports health, farming, banking, government, transport and business. Challenges include power, internet, skills, funding and cyber threats.']);})();
