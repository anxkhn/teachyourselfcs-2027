import type { Subject } from './types';

export const subjects: Subject[] = [
  {
    id: 'programming',
    number: 1,
    title: 'Programming (Design, Mental Models & Verification)',
    shortTitle: 'Programming',
    hoursMinViable: '30h',
    hoursFull: '110–140h',
    whyNow:
      'Syntax fluency is cheap when coding agents generate boilerplate in seconds. The scarce skill in 2027 is designing deep modules, holding exact mental models of types and state, and verifying that handwritten or generated code satisfies its specification.',
    primaryBook: {
      title: 'A Philosophy of Software Design (2nd Ed.)',
      author: 'John Ousterhout',
      url: 'https://web.stanford.edu/~ouster/cgi-bin/book.php',
      note: 'Pair with the free MIT 6.102 Spring 2026 readings on specs, ADTs, and representation invariants.',
    },
    primaryCourse: {
      title: 'Programming Languages, Parts A–C (UW CSE 341)',
      author: 'Dan Grossman',
      url: 'https://www.coursera.org/learn/programming-languages',
      note: 'Open course notes also at homes.cs.washington.edu/~djg/teachingMaterials/spl/.',
    },
    flagshipProject: {
      title: 'MIT 6.102 Spec/ADT Labs + Hypothesis Property Suite',
      url: 'https://web.mit.edu/6.102/www/sp26/',
      note: 'Write a stateful parser, interval map, or mini-KV store and prove its invariants with Hypothesis property-based tests.',
    },
    aiStudyRule:
      'Write the module specification, preconditions, postconditions, and representation invariants yourself before touching an AI. Only after your tests pass may you ask an AI to act as an adversarial reviewer trying to construct a counterexample.',
    minViableCheckpoint:
      'Read Ousterhout (2e), finish the first 10 readings of MIT 6.102, and write a Hypothesis property-based test suite for one stateful component you maintain.',
    deepMasteryCheckpoint:
      'Complete Dan Grossman Parts A, B, and C with all homework assignments, finish MIT 6.102 problem sets, and work through Chapters 1–5 of Brown Logic for Systems.',
    alternatives: [
      {
        label: 'Formal verification',
        title: 'Brown CSCI 1710: Logic for Systems (Spring 2026)',
        author: 'Tim Nelson (Forge 2026 book)',
        url: 'https://csci1710.github.io/2026/',
        why: 'Teaches discrete-event modeling and temporal specifications to catch subtle design bugs before writing production code.',
      },
      {
        label: 'Python fast path',
        title: 'Composing Programs & UC Berkeley CS 61A',
        author: 'John DeNero',
        url: 'https://composingprograms.com/',
        why: 'Distills SICP mental models (higher-order functions, recursion, environments, interpreters) into modern Python.',
      },
      {
        label: 'Classic academic',
        title: 'Structure and Interpretation of Computer Programs (HTML5)',
        author: 'Abelson, Sussman & Sussman',
        url: 'https://sarabander.github.io/sicp/html/index.xhtml',
        why: 'The timeless original for deep abstraction, plus a modern JS adaptation at sourceacademy.org/sicpjs/.',
      },
    ],
    changelog2020to2027:
      'Replaced SICP (and 1986 Scheme lectures) as the primary path with Ousterhout, MIT 6.102 (Spring 2026), and Dan Grossman. Working engineers consistently reported high dropout rates on SICP, and the 2020 path lacked static types, specifications, invariants, and property-based testing.',
  },
  {
    id: 'architecture',
    number: 2,
    title: 'Computer Architecture',
    shortTitle: 'Architecture',
    hoursMinViable: '35h',
    hoursFull: '120–150h',
    whyNow:
      'Knowing how code maps to silicon (registers, caches, virtual memory, branch prediction, SIMD, calling conventions) separates engineers who guess about latency and memory bugs from engineers who diagnose them from first principles.',
    primaryBook: {
      title: "Computer Systems: A Programmer's Perspective (CS:APP, 3rd Ed.)",
      author: "Randal E. Bryant & David R. O'Hallaron",
      url: 'https://csapp.cs.cmu.edu/3e/home.html',
      note: 'Still the gold standard linking high-level code to assembly, caches, linking, virtual memory, and allocators.',
    },
    primaryCourse: {
      title: 'CMU 15-213: Introduction to Computer Systems',
      author: "Bryant & O'Hallaron",
      url: 'https://www.cs.cmu.edu/~213/',
      note: 'Full lecture videos available on CMU Panopto and YouTube.',
    },
    flagshipProject: {
      title: 'CS:APP 3e Self-Study Labs',
      url: 'https://csapp.cs.cmu.edu/3e/labs.html',
      note: 'Complete Data Lab, Bomb Lab (x86-64 GDB reverse engineering), Attack Lab, Cache Lab, and Malloc Lab.',
    },
    aiStudyRule:
      'Never paste Bomb Lab disassembly or Cache Lab code into an AI for answers. Do the GDB stepping and cache-line math on paper first; use AI only as a reference manual for an unfamiliar instruction or flag.',
    minViableCheckpoint:
      'Read CS:APP Chapters 1–3 and 6, watch the matching CMU 15-213 lectures, and finish Bomb Lab and Cache Lab (or Nand2Tetris Projects 1–5).',
    deepMasteryCheckpoint:
      'Read CS:APP Chapters 1–10, watch all 26 CMU 15-213 lectures, and complete Data, Bomb, Attack, Cache, and Malloc Labs.',
    alternatives: [
      {
        label: 'Project-first',
        title: 'Nand2Tetris (2nd Edition, 2021) + Browser Web IDE',
        author: 'Noam Nisan & Shimon Schocken',
        url: 'https://www.nand2tetris.org/',
        why: 'Build a working computer from logic gates up in the browser with zero local Java setup.',
      },
      {
        label: 'Modern RISC-V',
        title: 'UC Berkeley CS 61C (Fall 2026) + Harris & Harris RISC-V',
        author: 'UC Berkeley EECS',
        url: 'https://cs61c.org/',
        why: 'Replaces legacy MIPS with the modern RISC-V ISA now standard across university architecture courses.',
      },
      {
        label: 'Visual & hardware',
        title: "Ben Eater's 8-bit Computer & Core Dumped YouTube",
        author: 'Ben Eater / Core Dumped',
        url: 'https://eater.net/8bit',
        why: 'Unmatched physical and visual intuition for clocks, registers, memory, and CPU internals (pair with youtube.com/@CoreDumpped/playlists).',
      },
    ],
    changelog2020to2027:
      'Kept CS:APP 3e and CMU 15-213 as primary. Replaced the 2020 Berkeley CS61C Spring 2015 link (now behind a CalNet login wall) and defunct smile.amazon.com MIPS links with the public RISC-V CS 61C site and Nand2Tetris 2nd edition + Web IDE.',
  },
  {
    id: 'algorithms',
    number: 3,
    title: 'Algorithms and Data Structures',
    shortTitle: 'Algorithms',
    hoursMinViable: '35h',
    hoursFull: '110–140h',
    whyNow:
      'AI can emit Dijkstra or a dynamic programming table in two seconds, yet it still misses hidden quadratic blowups, adversarial hash inputs, wrong graph reductions, and memory bounds on real data sizes.',
    primaryBook: {
      title: 'Algorithms (Free Official PDF)',
      author: 'Jeff Erickson',
      url: 'https://jeffe.cs.illinois.edu/teaching/algorithms/',
      note: 'Intuition-first proofs and unmatched coverage of recursion, dynamic programming, and graphs.',
    },
    primaryCourse: {
      title: 'MIT 6.006: Introduction to Algorithms (Spring 2020)',
      author: 'Erik Demaine, Jason Ku & Justin Solomon',
      url: 'https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/',
      note: 'Clean, modern open courseware with YouTube lectures, problem sets, and solutions.',
    },
    flagshipProject: {
      title: 'CSES Problem Set (Core 60–80) + From-Scratch B-Tree',
      url: 'https://cses.fi/problemset/',
      note: 'Solve canonical sorting, DP, graph, tree, and range-query problems without interview fluff, then build and benchmark a B-tree or skip list.',
    },
    aiStudyRule:
      'Spend at least 30 minutes designing the recurrence, invariant, or graph reduction on paper before touching a keyboard or AI. If stuck, ask for one Socratic hint about the subproblem structure, never for code.',
    minViableCheckpoint:
      'Watch MIT 6.006 Lectures 1–19, read Erickson Chapters 1, 3, and 5–8, and solve 30 core CSES problems.',
    deepMasteryCheckpoint:
      'Finish all 32 MIT 6.006 lectures and problem sets, read Erickson Chapters 1–12 (including flows and NP-hardness), solve 75+ CSES problems, and implement a B-tree.',
    alternatives: [
      {
        label: 'Engineering catalog',
        title: 'The Algorithm Design Manual (3rd Edition, 2020)',
        author: 'Steven S. Skiena',
        url: 'https://www.algorist.com/',
        why: 'Pragmatic war stories and a catalog of real-world algorithmic problems, paired with Skiena Fall 2020 lectures.',
      },
      {
        label: 'Faster path',
        title: 'Algorithms Illuminated (Parts 1–4)',
        author: 'Tim Roughgarden',
        url: 'https://www.algorithmsilluminated.org/',
        why: 'Clear, bite-sized chapters and short YouTube videos tailored for working developers.',
      },
      {
        label: 'Implementation-heavy',
        title: 'Algorithms (4th Edition) & Coursera',
        author: 'Robert Sedgewick & Kevin Wayne',
        url: 'https://algs4.cs.princeton.edu/home/',
        why: 'Strong visual pedagogy and clean Java implementations.',
      },
    ],
    changelog2020to2027:
      'Promoted Jeff Erickson free textbook + MIT 6.006 (Spring 2020) to primary, replaced LeetCode with the cleaner CSES Problem Set for core study, and upgraded Skiena to the 3rd edition (2020) + Fall 2020 lectures as an alternative.',
  },
  {
    id: 'math',
    number: 4,
    title: 'Mathematics for Computer Science',
    shortTitle: 'Math for CS',
    hoursMinViable: '30h',
    hoursFull: '110–140h',
    whyNow:
      'Discrete math, probability, and linear algebra now power embeddings, vector search, LLM evaluation, randomized algorithms, formal proofs, and reliability engineering.',
    primaryBook: {
      title: 'Mathematics for Computer Science (Free MIT PDF)',
      author: 'Eric Lehman, F. Thomson Leighton & Albert R. Meyer',
      url: 'https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf',
      note: 'Proofs, induction, state-machine invariants, graphs, number theory, and discrete probability.',
    },
    primaryCourse: {
      title: 'MIT 6.1200J (Spring 2024) + 6.042J Videos + 3Blue1Brown',
      author: 'MIT OCW & Grant Sanderson',
      url: 'https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/',
      note: 'Use the refreshed 2024 problem sets with 6.042J lecture videos and 3Blue1Brown Essence of Linear Algebra.',
    },
    flagshipProject: {
      title: 'Natural Number Game (Lean 4) + Probability Verification Lab',
      url: 'https://adam.math.hhu.de/',
      note: 'Learn formal inductive proofs interactively in Lean 4, then simulate and analytically verify 5 classic probability results in Python.',
    },
    aiStudyRule:
      'Write every proof attempt on paper first and check your work with Lean 4 or a Python simulation. Use AI only afterward to audit a specific step for logical gaps.',
    minViableCheckpoint:
      'Finish Lean 4 Natural Number Game, read Mathematics for CS Parts I, II, and IV, and watch all 16 videos of Essence of Linear Algebra.',
    deepMasteryCheckpoint:
      'Complete MIT 6.1200J problem sets and exams, watch Gilbert Strang MIT 18.06SC (or read Mathematics for Machine Learning Ch. 1–6), and complete Harvard Stat 110 Lectures 1–24.',
    alternatives: [
      {
        label: 'Probability & evals',
        title: 'Harvard Stat 110: Probability (Free Book + YouTube)',
        author: 'Joe Blitzstein & Jessica Hwang',
        url: 'https://probabilitybook.net/',
        why: 'The best self-study course on statistical thinking, essential for AI evals and systems reliability.',
      },
      {
        label: 'AI/ML math track',
        title: 'Mathematics for Machine Learning (Free PDF)',
        author: 'Deisenroth, Faisal & Ong',
        url: 'https://mml-book.github.io/',
        why: 'Unifies linear algebra, matrix calculus, and probability in one cohesive volume aimed at modern ML.',
      },
      {
        label: 'Linear algebra rigor',
        title: 'MIT 18.06SC: Linear Algebra',
        author: 'Gilbert Strang',
        url: 'https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/',
        why: 'Full university-level treatment of matrix factorization, eigenvalues, and vector spaces.',
      },
    ],
    changelog2020to2027:
      'Kept Lehman/Leighton/Meyer and 3Blue1Brown, updated to MIT renumbered 6.1200J (Spring 2024 OCW), added Lean 4 Natural Number Game for interactive proof fluency, and promoted Harvard Stat 110 and Mathematics for Machine Learning as alternatives.',
  },
  {
    id: 'os',
    number: 5,
    title: 'Operating Systems',
    shortTitle: 'Operating Systems',
    hoursMinViable: '35h',
    hoursFull: '120–150h',
    whyNow:
      'Every container, thread pool, sandbox, database storage engine, and out-of-memory crash in production is an OS concept. AI agents still struggle to diagnose lock-ordering deadlocks, page-table faults, and fsync durability bugs.',
    primaryBook: {
      title: 'Operating Systems: Three Easy Pieces (OSTEP, v1.10)',
      author: 'Remzi & Andrea Arpaci-Dusseau',
      url: 'https://pages.cs.wisc.edu/~remzi/OSTEP/',
      note: 'Free online, clear, practical, and updated with new Security chapters by Peter Reiher.',
    },
    primaryCourse: {
      title: 'UW-Madison CS 537: Introduction to Operating Systems',
      author: 'Remzi Arpaci-Dusseau',
      url: 'https://pages.cs.wisc.edu/~remzi/Classes/537/Spring2018/Discussion/videos.html',
      note: 'Follows OSTEP chapter by chapter on virtualization, concurrency, and persistence.',
    },
    flagshipProject: {
      title: 'MIT 6.1810 (Fall 2026) xv6-riscv Kernel Labs',
      url: 'https://pdos.csail.mit.edu/6.1810/2026/',
      note: 'Build syscalls, page tables, traps, copy-on-write fork, and locks on the modern 64-bit RISC-V xv6 kernel (or use ostep-projects).',
    },
    aiStudyRule:
      'Debug your kernel labs in QEMU and GDB yourself. Never paste a kernel panic into an AI asking for a fix; inspect registers, page-table entries, and backtraces first, using AI only to clarify hardware specs.',
    minViableCheckpoint:
      'Read OSTEP core chapters (processes, scheduling, paging, locks, journaling) and finish Operating System in 1,000 Lines or 3 ostep-projects.',
    deepMasteryCheckpoint:
      'Read all of OSTEP v1.10, watch Remzi CS 537 lectures, and complete 6–8 MIT 6.1810 labs on xv6-riscv.',
    alternatives: [
      {
        label: 'Faster project-first',
        title: 'Operating System in 1,000 Lines (RISC-V)',
        author: 'Seiya Nuta',
        url: 'https://operating-system-in-1000-lines.vercel.app/en',
        why: 'Build a real RISC-V kernel with context switching, paging, virtio disk I/O, and syscalls in ~1,000 lines of clean C.',
      },
      {
        label: 'Rust systems path',
        title: 'Writing an OS in Rust',
        author: 'Philipp Oppermann',
        url: 'https://os.phil-opp.com/',
        why: 'Bare-metal x86-64 OS development in modern Rust with thorough explanations.',
      },
      {
        label: 'Deeper academic',
        title: 'Full MIT 6.1810 Fall 2026 Syllabus (All 10 Labs)',
        author: 'MIT PDOS',
        url: 'https://pdos.csail.mit.edu/6.1810/2026/schedule.html',
        why: 'Includes networking drivers, mmap, and the full xv6-riscv textbook.',
      },
    ],
    changelog2020to2027:
      'Kept OSTEP (updated to v1.10 with Security chapters) and upgraded xv6 from the 2016 x86 MIT 6.828 course to MIT 6.1810 Fall 2026 xv6-riscv, which runs cleanly on both Apple Silicon and x86-64. Added Operating System in 1,000 Lines.',
  },
  {
    id: 'networking',
    number: 6,
    title: 'Computer Networking',
    shortTitle: 'Networking',
    hoursMinViable: '30h',
    hoursFull: '110–140h',
    whyNow:
      'Every modern application is networked. Understanding DNS, TCP congestion control, TLS 1.3, QUIC/HTTP3, NAT, and routing turns mysterious tail-latency spikes and production outages into inspectable packet flows.',
    primaryBook: {
      title: 'Computer Networks: A Systems Approach (Open Source 6th Ed.)',
      author: 'Larry L. Peterson & Bruce S. Davie',
      url: 'https://book.systemsapproach.org/',
      note: 'Free, continuously updated through 2026, covering QUIC, HTTP/3, SDN, and modern congestion control.',
    },
    primaryCourse: {
      title: 'Stanford CS 144 (Fall 2026) / Jim Kurose Lectures',
      author: 'Philip Levis, Nick McKeown & Jim Kurose',
      url: 'https://cs144.github.io/',
      note: 'Pair CS 144 YouTube lectures with Jim Kurose official YouTube channel for top-down intuition.',
    },
    flagshipProject: {
      title: 'Stanford CS 144 TCP/IP Stack Labs (or Implement DNS)',
      url: 'https://cs144.github.io/',
      note: 'Build a working TCP/IP stack and router in C++, or build a recursive resolver with Implement DNS in a Weekend + Wireshark traces.',
    },
    aiStudyRule:
      'Capture and dissect real packets with tcpdump and Wireshark yourself before asking an AI what went wrong. Read RFC byte diagrams directly and write your own byte-packing and state-machine code.',
    minViableCheckpoint:
      'Read Peterson & Davie Chapters 1, 3, 5, and 9, build the recursive resolver in Implement DNS in a Weekend, and annotate a live DNS + TLS + HTTP Wireshark trace.',
    deepMasteryCheckpoint:
      'Read Peterson & Davie (or Kurose & Ross) end-to-end, watch all CS 144 lectures, and complete all CS 144 labs through ARP and IP routing.',
    alternatives: [
      {
        label: 'Top-down textbook',
        title: 'Computer Networking: A Top-Down Approach + Jim Kurose YouTube',
        author: 'Jim Kurose & Keith Ross',
        url: 'https://www.youtube.com/@JimKurose',
        why: 'Starts at HTTP/DNS before diving down to TCP and IP, backed by Kurose official video lectures.',
      },
      {
        label: 'Sockets & weekend build',
        title: "Beej's Guide to Network Programming + Implement DNS in a Weekend",
        author: 'Brian Hall & Julia Evans',
        url: 'https://implement-dns.wizardzines.com/',
        why: 'Fast, concrete hands-on wire fluency without a full C++ semester lab.',
      },
      {
        label: 'Web performance',
        title: 'High Performance Browser Networking (Free Online)',
        author: 'Ilya Grigorik',
        url: 'https://hpbn.co/',
        why: 'Focused on TCP/UDP/TLS tuning, HTTP/2, WebSockets, and WebRTC for backend and web engineers.',
      },
    ],
    changelog2020to2027:
      'Replaced three broken 2020 links verified dead in December 2026: the empty Stanford YouTube playlist, timing-out UMass Wireshark Labs, and defunct smile.amazon.com. Promoted open-source Peterson & Davie (updated 2026) and Stanford CS 144 Fall 2026.',
  },
  {
    id: 'databases',
    number: 7,
    title: 'Databases',
    shortTitle: 'Databases',
    hoursMinViable: '30–40h',
    hoursFull: '120–150h',
    whyNow:
      'AI tools generate SQL, schemas, and migrations quickly, yet they do not own the outage when a query plan flips under load or two transactions interleave. Vector indexes have also joined B+ trees and LSM trees as core database primitives.',
    primaryBook: {
      title: 'Database Internals',
      author: 'Alex Petrov',
      url: 'https://www.databass.dev/',
      note: 'Read the storage-engine half here and the distributed-databases half alongside Subject 9. Use Database System Concepts (7e) as a reference for SQL/relational algebra.',
    },
    primaryCourse: {
      title: 'CMU 15-445/645: Intro to Database Systems (Fall 2025)',
      author: 'Andy Pavlo & CMU Database Group',
      url: 'https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5',
      note: 'The most recent complete public YouTube lecture series (Spring 2026 recordings are CMU-internal).',
    },
    flagshipProject: {
      title: 'BusTub C++ Teaching Database (CMU 15-445)',
      url: 'https://github.com/cmu-db/bustub',
      note: 'Build a buffer pool manager, index, query execution engine, and concurrency control with CMU public autograder.',
    },
    aiStudyRule:
      'Copy CMU Fall 2026 policy: write the buffer pool and index with zero coding-agent assistance. After that, you may use an agent only if you can find and explain a planted bug in your own code on paper.',
    minViableCheckpoint:
      'Watch the storage, index, join, and transaction lectures and finish the BusTub buffer pool. Explain query plans, compare B+ trees vs LSM trees, and demonstrate write skew.',
    deepMasteryCheckpoint:
      'Watch all 15-445 lectures, pass the public autograder for all BusTub projects, and trace a transaction through write-ahead logging, crash, and recovery.',
    alternatives: [
      {
        label: 'Rust project-first',
        title: 'Mini-LSM (Build an LSM Storage Engine in Rust)',
        author: 'Alex Chi (skyzh)',
        url: 'https://skyzh.github.io/mini-lsm/',
        why: 'Three weeks of guided Rust chapters, including a dedicated track for practicing design and testing alongside a coding agent.',
      },
      {
        label: 'Gentler course',
        title: 'UC Berkeley CS 186: Introduction to Database Systems',
        author: 'UC Berkeley',
        url: 'https://cs186berkeley.net/',
        why: 'The classic course family recommended by the 2020 guide, gentler on C++ systems setup.',
      },
      {
        label: 'Deeper academic',
        title: 'CMU 15-721 (Advanced Databases) + Architecture of a Database System',
        author: 'Andy Pavlo / Hellerstein, Stonebraker & Hamilton',
        url: 'https://www.youtube.com/playlist?list=PLSE8ODhjZXjYa_zX-KeMJui7pcN1rIaIJ',
        why: 'Deep dive into modern vectorized/OLAP engines, paired with the Red Book (http://www.redbook.io/).',
      },
    ],
    changelog2020to2027:
      'Upgraded from 2020 CS 186 + no project to CMU 15-445 (Fall 2025 public lectures), Alex Petrov Database Internals, and BusTub. Moved the Red Book to the deep academic path where paper collections fit better after hands-on building.',
  },
  {
    id: 'compilers',
    number: 8,
    title: 'Languages and Compilers',
    shortTitle: 'Compilers',
    hoursMinViable: '30–40h',
    hoursFull: '110–150h',
    whyNow:
      'As more code is generated, translated, and verified by machines, compiler tools (parsers, type checkers, static analyzers, and intermediate representations) are the safety net. The same ideas power ML graph compilers and symbolic verification.',
    primaryBook: {
      title: 'Crafting Interpreters (Free Online)',
      author: 'Robert Nystrom',
      url: 'https://craftinginterpreters.com/',
      note: 'Build the same language twice: a tree-walking interpreter in Java, then a fast bytecode VM (clox) in C.',
    },
    primaryCourse: {
      title: 'Cornell CS 6120: Advanced Compilers (Self-Guided)',
      author: 'Adrian Sampson',
      url: 'https://www.cs.cornell.edu/courses/cs6120/2025fa/self-guided/',
      note: 'Self-study videos, notes, papers, and tasks on IRs, data-flow analysis, SSA, JITs, and garbage collection.',
    },
    flagshipProject: {
      title: 'clox Bytecode VM + Bril IR Optimizer',
      url: 'https://capra.cs.cornell.edu/bril/',
      note: 'Finish clox from Crafting Interpreters, then write dead-code elimination, local value numbering, and a data-flow pass for Bril.',
    },
    aiStudyRule:
      'You write the compiler; AI writes the adversarial test cases. Ask AI for nasty edge-case programs that might break your parser or GC, predict the output before running, and find every bug yourself.',
    minViableCheckpoint:
      'Finish the tree-walking interpreter in Crafting Interpreters, write a recursive-descent or Pratt parser from memory, and add one tested language feature.',
    deepMasteryCheckpoint:
      'Complete clox, work through CS 6120 lessons through SSA, and build a Bril optimizer whose correctness and speedup you prove on a test corpus.',
    alternatives: [
      {
        label: 'Faster path',
        title: 'Writing An Interpreter In Go + Writing A Compiler In Go',
        author: 'Thorsten Ball',
        url: 'https://interpreterbook.com/',
        why: 'Short, test-driven books that get you to a working bytecode compiler quickly.',
      },
      {
        label: 'Native machine code',
        title: 'Writing a C Compiler (2024) + Public Test Suite',
        author: 'Nora Sandler',
        url: 'https://norasandler.com/book/',
        why: 'Compiles a large subset of C to real x86-64 assembly, backed by a comprehensive automated test suite.',
      },
      {
        label: 'University front-end',
        title: 'Stanford CS 143: Compilers (edX Self-Paced)',
        author: 'Alex Aiken',
        url: 'https://www.edx.org/learn/computer-science/stanford-university-compilers',
        why: 'Strong formal grounding in lexing, parsing, and semantic analysis (~10 weeks self-paced).',
      },
    ],
    changelog2020to2027:
      'Kept Crafting Interpreters as the primary book, promoted Cornell CS 6120 over Alex Aiken as the primary course so learners cover IRs and optimization, dropped the Dragon Book, and added Nora Sandler Writing a C Compiler (2024) for native code generation.',
  },
  {
    id: 'distributed',
    number: 9,
    title: 'Distributed Systems',
    shortTitle: 'Distributed Systems',
    hoursMinViable: '30–40h',
    hoursFull: '130–150h',
    whyNow:
      'A long-running AI agent is itself a distributed system: it calls unreliable tools, retries, times out, and can execute side effects twice. Idempotency, append-only logs, leases, consensus, and deterministic simulation testing are core 2027 primitives.',
    primaryBook: {
      title: 'Designing Data-Intensive Applications (2nd Edition, 2026)',
      author: 'Martin Kleppmann & Chris Riccomini',
      url: 'https://martin.kleppmann.com/',
      note: 'Updated in 2026 for cloud-native systems. If you already own the 1st edition (2017), start with it right away.',
    },
    primaryCourse: {
      title: 'MIT 6.5840: Distributed Systems (formerly 6.824)',
      author: 'Robert Morris & MIT PDOS',
      url: 'https://pdos.csail.mit.edu/6.824/',
      note: 'Follow the Spring 2026 paper schedule with the complete Spring 2020 YouTube lectures by Robert Morris.',
    },
    flagshipProject: {
      title: 'MIT 6.5840 Go Labs (MapReduce, Raft, Replicated KV)',
      url: 'https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html',
      note: 'Implement Raft consensus and a fault-tolerant key/value store in Go with the race detector enabled.',
    },
    aiStudyRule:
      'Before asking AI about a failing Raft test, write a timeline of the failure from your own logs and identify the first event that broke Figure 2 of the Raft paper. Never ask an AI for the code fix.',
    minViableCheckpoint:
      'Read DDIA chapters on replication, partitioning, transactions, faults, and consistency, and complete the first three Fly.io Gossip Glomers challenges.',
    deepMasteryCheckpoint:
      'Finish all of DDIA, read 8–10 course papers, and pass the MIT 6.5840 Raft and replicated KV labs hundreds of times consecutively with Go race detector on.',
    alternatives: [
      {
        label: 'Faster path',
        title: 'Martin Kleppmann Cambridge Distributed Systems Lectures & Notes',
        author: 'Martin Kleppmann',
        url: 'https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB',
        why: 'Compact, crystal-clear lectures and free PDF notes with minimal coding overhead.',
      },
      {
        label: 'Project-first',
        title: 'Fly.io Gossip Glomers (built on Jepsen Maelstrom)',
        author: 'Fly.io & Jepsen',
        url: 'https://fly.io/dist-sys/',
        why: 'Language-agnostic distributed systems challenges with built-in network fault injection.',
      },
      {
        label: 'Formal textbook',
        title: 'Distributed Systems (4th Edition)',
        author: 'Maarten van Steen & Andrew S. Tanenbaum',
        url: 'https://www.distributed-systems.net/index.php/books/ds4/',
        why: 'Comprehensive academic reference updated to the 4th edition.',
      },
    ],
    changelog2020to2027:
      'Updated DDIA to the 2nd edition (2026), MIT 6.824 to renumbered 6.5840 (Spring 2026 schedule), and van Steen & Tanenbaum to 4th edition. Added Fly.io Gossip Glomers and deterministic simulation testing.',
  },
  {
    id: 'ai-systems',
    number: 10,
    title: 'AI and ML Systems',
    shortTitle: 'AI & ML Systems',
    isNewIn2027: true,
    hoursMinViable: '30–40h',
    hoursFull: '150h+',
    whyNow:
      'Models and vendor SDKs churn every few months, but the systems laws beneath them are durable: transformer math, memory bandwidth, KV caching, scaling laws, evaluation harnesses, context budgets, and crash-safe agent execution loops.',
    primaryBook: {
      title: 'Build a Large Language Model (From Scratch)',
      author: 'Sebastian Raschka (2024)',
      url: 'https://www.manning.com/books/build-a-large-language-model-from-scratch',
      note: 'Fastest bridge for software engineers to build a working transformer with free companion code on GitHub.',
    },
    primaryCourse: {
      title: 'Stanford CS336: Language Modeling from Scratch (Spring 2026)',
      author: 'Stanford CS336',
      url: 'https://cs336.stanford.edu/',
      note: '18 Spring 2026 YouTube lectures covering architectures, GPUs, kernels, parallelism, scaling laws, inference, and alignment.',
    },
    flagshipProject: {
      title: 'CS336 Assignments 1–2 + Durable Agent Harness (No Frameworks)',
      url: 'https://github.com/stanford-cs336/assignment1-basics',
      note: 'Build a tokenizer, transformer, and attention kernel (rented GPU needed for part of A2), then build a raw-HTTP agent harness with an append-only event log, idempotent crash recovery, token-budgeted context builder, permission gate, and 20-task eval suite.',
    },
    aiStudyRule:
      'Follow the Stanford CS336 AI policy: turn off AI autocomplete and write every line of the assignments yourself. Keep the repo AGENTS.md tutor instructions in place and ask AI only about concepts or library APIs.',
    minViableCheckpoint:
      'Finish Raschka through pretraining and build the agent loop, append-only log, and 10-task eval suite. Write causal self-attention from memory and calculate KV cache memory by hand.',
    deepMasteryCheckpoint:
      'Complete CS336 lectures, assignments 1 and 2, and the full crash-recoverable agent harness surviving 100 random kills with zero lost work or duplicate side effects.',
    alternatives: [
      {
        label: 'Faster path',
        title: 'Neural Networks: Zero to Hero + nanochat',
        author: 'Andrej Karpathy',
        url: 'https://karpathy.ai/zero-to-hero.html',
        why: 'Unmatched bottom-up intuition from micrograd to a clean end-to-end ChatGPT-style model.',
      },
      {
        label: 'Inference & Apple Silicon',
        title: 'Tiny-LLM + How to Scale Your Model',
        author: 'Alex Chi (skyzh) / JAX ML Team',
        url: 'https://skyzh.github.io/tiny-llm/',
        why: 'Serve Qwen3 on Apple Silicon with a KV cache, continuous batching, and a small coding agent; pair with the PagedAttention paper.',
      },
      {
        label: 'Agent systems',
        title: 'Stanford CS329Z: Engineering AI Agents (Fall 2026) + Berkeley Scalable AI',
        author: 'Stanford / UC Berkeley',
        url: 'https://cs329z.stanford.edu/',
        why: 'Builds retrieval, tool use, evals, and harness engineering from scratch before touching frameworks.',
      },
    ],
    changelog2020to2027:
      'New core pillar for 2027. The 2020 guide treated AI as an optional elective (Berkeley intro AI / Andrew Ng ML). We intentionally exclude ephemeral vendor SDK tutorials and anchor on durable transformer, inference, eval, and harness systems primitives.',
  },
  {
    id: 'security',
    number: 11,
    title: 'Security and Verification',
    shortTitle: 'Security & Verification',
    isNewIn2027: true,
    hoursMinViable: '30–40h',
    hoursFull: '120–150h',
    whyNow:
      'Generating code is cheap, so verifying it is the real bottleneck. Agents routinely combine untrusted inputs with real permissions, static scanners miss formal bugs, and BLS projects +21.0% growth for security analysts through 2035.',
    primaryBook: {
      title: 'Security Engineering (3rd Edition, Free Online)',
      author: 'Ross Anderson',
      url: 'https://www.cl.cam.ac.uk/archive/rja14/book.html',
      note: 'Free chapters and 15 lecture videos covering threat models, incentives, access control, cryptography, and real-world failures.',
    },
    primaryCourse: {
      title: 'MIT 6.566: Computer Systems Security (Spring 2026)',
      author: 'MIT CSAIL (formerly 6.858)',
      url: 'https://css.csail.mit.edu/6.5660/2026/',
      note: 'Covers OS and VM isolation, WebAssembly, privilege separation, symbolic execution, and web/browser security.',
    },
    flagshipProject: {
      title: 'MIT 6.566 Zoobar Attack & Defense Labs + Fuzzing Week',
      url: 'https://css.csail.mit.edu/6.5660/2026/labs/lab1.html',
      note: 'Exploit and harden a web app across buffer overflows, privilege separation, symbolic execution, and WebAuthn, then add Hypothesis and Fuzzing Book exercises.',
    },
    aiStudyRule:
      'Write the threat model and security properties yourself before AI writes or reviews any code. Accept a security claim only with a failing test or working exploit in your own lab. Test only systems you own.',
    minViableCheckpoint:
      'Read Berkeley CS 161 on memory safety, crypto, and web security, finish 6.566 Lab 1 (or a pwn.college module), draw trust boundaries for a real system, and catch a bug in AI code with a property test.',
    deepMasteryCheckpoint:
      'Read selected Anderson chapters, complete all 5 MIT 6.566 labs, study sandbox isolation (gVisor/Firecracker), and model a protocol in TLA+ or Dafny.',
    alternatives: [
      {
        label: 'Faster path',
        title: 'UC Berkeley CS 161 Computer Security Textbook (Free)',
        author: 'UC Berkeley',
        url: 'https://textbook.cs161.org/',
        why: 'Crisp, free, self-contained coverage of memory safety, applied cryptography, web, and network security.',
      },
      {
        label: 'Project-first',
        title: 'pwn.college Dojos & PortSwigger Web Security Academy',
        author: 'ASU / PortSwigger',
        url: 'https://pwn.college/dojos',
        why: 'Browser-based hands-on exploitation and defense labs, plus Cryptopals for applied cryptography.',
      },
      {
        label: 'Formal methods',
        title: 'Learn TLA+ / Dafny / Theorem Proving in Lean 4',
        author: 'Hillel Wayne / Lean Community',
        url: 'https://learntla.com/',
        why: 'Verify protocols and invariants mechanically rather than relying only on manual code review.',
      },
    ],
    changelog2020to2027:
      'New core pillar for 2027. The 2020 guide omitted security entirely, and even ACM/IEEE CS2023 allocates only 6 core hours to security despite massive real-world demand and AI-generated code risks.',
  },
  {
    id: 'parallel-gpu',
    number: 12,
    title: 'Parallel and GPU Computing',
    shortTitle: 'Parallel & GPU',
    isNewIn2027: true,
    hoursMinViable: '25–40h',
    hoursFull: '110–150h',
    whyNow:
      'Modern laptops and servers have dozens of cores, wide SIMD units, and GPUs that plain sequential code leaves idle. Frontier LLMs still fail on over 80% of initial GPU kernel optimization tasks (KernelBench), making hardware-aware performance a major edge.',
    primaryBook: {
      title: 'Programming Massively Parallel Processors (5th Edition, 2026)',
      author: 'Wen-mei Hwu, David B. Kirk & Izzat El Hajj',
      url: 'https://shop.elsevier.com/books/programming-massively-parallel-processors/hwu/978-0-443-43900-1',
      note: 'Teaches CUDA and parallel patterns from memory hierarchy up. The 4th edition is fine if cheaper.',
    },
    primaryCourse: {
      title: 'Stanford CS149: Parallel Computing',
      author: 'Kayvon Fatahalian & Kunle Olukotun',
      url: 'https://gfxcourses.stanford.edu/cs149/fall25',
      note: 'Pair the Fall 2025 schedule with the complete YouTube lecture series covering multicore, SIMD, caches, GPUs, and AI accelerators.',
    },
    flagshipProject: {
      title: 'Stanford CS149 Assignment 1 (CPU/SIMD) & Assignment 3 (CUDA)',
      url: 'https://github.com/stanford-cs149/asst1',
      note: 'Start with threads and ISPC SIMD on CPU, then build a CUDA renderer (cloud GPU notes included in Assignment 3 repo).',
    },
    aiStudyRule:
      'Predict before you profile. Write down your expected speedup and bottleneck (compute, memory bandwidth, latency, or sync) before measuring. Never trust an AI optimization claim without a correctness check and benchmark on real hardware.',
    minViableCheckpoint:
      'Watch the first 8 CS149 lectures, finish Assignment 1 and Sasha Rush GPU Puzzles, and demonstrate SIMD speedup bounded by memory bandwidth.',
    deepMasteryCheckpoint:
      'Complete CS149 lectures, Assignments 1 and 3, core PMPP chapters, and write correct CUDA scan, reduction, and tiled matrix multiply kernels analyzed with a roofline model.',
    alternatives: [
      {
        label: 'Faster path',
        title: 'Aalto University: Programming Parallel Computers (Free)',
        author: 'Jukka Suomela',
        url: 'https://ppc.cs.aalto.fi/',
        why: 'Takes a single problem and systematically speeds it up across ILP, SIMD, threads, and GPUs with online exercises.',
      },
      {
        label: 'CPU performance',
        title: 'MIT 6.172 + Algorithms for Modern Hardware + perf-ninja',
        author: 'MIT OCW / Sergey Slotin / Denis Bakhvalov',
        url: 'https://en.algorithmica.org/hpc/',
        why: 'Deep CPU microarchitecture, cache optimization, and real profiling drills.',
      },
      {
        label: 'Community & 2026 GPU lectures',
        title: 'GPU MODE YouTube (125+ Lectures) & CMU 15-418/618 (Spring 2026)',
        author: 'GPU MODE / Carnegie Mellon University',
        url: 'https://www.youtube.com/@GPUMODE',
        why: 'Live community deep dives through Dec 2026 on CUDA, Triton, CuTe, and SASS; pair with CMU 15-418 for cache coherence and interconnects.',
      },
    ],
    changelog2020to2027:
      'New core pillar for 2027. The 2020 guide folded concurrency briefly into architecture and OS; in 2027, GPU compute cost and multi-core/SIMD locality are foundational to both AI systems and high-performance backends.',
  },
];
