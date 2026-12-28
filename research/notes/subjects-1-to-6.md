# Teach Yourself CS (2027 Edition): Subjects 1 to 6

Research notes and live-verified curriculum for Subjects 1 through 6 of Teach Yourself CS (2027 Edition), curated for working software engineers and AI-assisted builders.

All external URLs in this document were live-verified via HTTP requests in December 2026. Any 2020 `teachyourselfcs.com` link that broke, moved behind a login wall, or became empty is explicitly noted in each subject's changelog.

---

## 1. Programming (Program Design, Mental Models & Verification)

In 2027, syntax fluency is cheap because coding agents generate boilerplate in seconds. The scarce skill is designing deep modules, holding exact mental models of execution and types, and verifying that generated or handwritten code satisfies its specification.

### Primary path

- **Book:** *A Philosophy of Software Design*, 2nd Edition (2021) by John Ousterhout — [Stanford Book Page](https://web.stanford.edu/~ouster/cgi-bin/book.php). Pair its module-design principles with the free online readings from [MIT 6.102: Software Construction (Spring 2026)](https://web.mit.edu/6.102/www/sp26/), which cover static checking, specifications, representation invariants, abstract data types, and making illegal states unrepresentable.
- **Video / Lecture Course:** *Programming Languages, Parts A, B, and C* by Dan Grossman (University of Washington CSE 341) — [Part A (Coursera)](https://www.coursera.org/learn/programming-languages), [Part B (Coursera)](https://www.coursera.org/learn/programming-languages-part-b), [Part C (Coursera)](https://www.coursera.org/learn/programming-languages-part-c), plus open course notes at [Sophomoric Programming Languages](https://homes.cs.washington.edu/~djg/teachingMaterials/spl/). Teaches algebraic data types, closures, static vs. dynamic typing, and object-oriented vs. functional decomposition across three languages.
- **Flagship Hands-on Project / Lab:** Complete the specification, ADT, and testing problem sets from [MIT 6.102](https://web.mit.edu/6.102/www/sp26/) and write a property-based test suite using [Hypothesis](https://hypothesis.readthedocs.io/en/latest/) (Python) for a stateful data structure or parser you build (such as an interval map, JSON parser, or mini-KV store), proving invariants hold across thousands of generated inputs and edge cases.

### Vetted alternatives

- **Pick this if you want formal verification and model checking (AI-era verification path):** [Brown CSCI 1710: Logic for Systems (Spring 2026)](https://csci1710.github.io/2026/) with its free 2026 textbook [Logic for Systems (Forge)](https://forge-fm.github.io/book/2026/index.html). Teaches how to model discrete-event systems, write temporal specifications, and find subtle design bugs before writing production code.
- **Pick this if you prefer Python and a classic Berkeley mental-model course (faster pragmatic path):** [Composing Programs](https://composingprograms.com/) and [UC Berkeley CS 61A](https://cs61a.org/). Distills the core ideas of SICP (higher-order functions, recursion, environments, interpreters) into modern Python.
- **Pick this if you want the classic deep academic path:** *Structure and Interpretation of Computer Programs (SICP)*, 2nd Edition — [HTML5 Edition](https://sarabander.github.io/sicp/html/index.xhtml) or the JavaScript adaptation [SICP JS (Source Academy)](https://sourceacademy.org/sicpjs/), paired with [MIT 6.001 OCW](https://ocw.mit.edu/courses/6-001-structure-and-interpretation-of-computer-programs-spring-2005/). For structured program-design recipes, see [How to Design Programs, 2e](https://htdp.org/).

### 2020 -> 2027 changelog

- **2020 recommendation:** *SICP* (book + 1986 MIT video lectures or Brian Harvey's Berkeley lectures), *Composing Programs*, *How to Design Programs*, and *Exercism*.
- **Decision:** **Replaced** *SICP* as the primary path (moved to the deep academic alternative).
- **Why:** Working engineers in 2023-2026 community discussions (HN, r/ExperiencedDevs) repeatedly noted that 1986 Scheme lectures and *SICP* have a high dropout rate and do not teach modern static typing, specifications, representation invariants, or property-based verification. Pairing Ousterhout's *A Philosophy of Software Design*, MIT 6.102's Spring 2026 readings, and Dan Grossman's *Programming Languages* directly targets the skills needed to architect and audit code in an AI-assisted workflow. ([Exercism](https://exercism.org/) remains live for syntax drills, but syntax drills are no longer the bottleneck.)

### AI-era relevance & study rule

- **Why it still matters:** AI coding assistants excel at local implementation and fail at global module boundaries, hidden state, and subtle specification gaps. If you cannot state an invariant or spot a leaky abstraction, you cannot review AI-generated diffs safely.
- **Study rule:** Never ask an AI to write your implementation or property-based tests first. Write the module specification, preconditions, postconditions, and representation invariants yourself; only after your tests pass may you ask an AI to act as an adversarial code reviewer trying to construct a counterexample that breaks your spec.

### Minimum viable vs. deep mastery checkpoints

- **Minimum viable (~30h):** Read *A Philosophy of Software Design* (2e), read MIT 6.102's first 10 readings (static checking through ADTs and invariants), and write a Hypothesis property-based test suite for one stateful component you maintain.
- **Deep mastery (~110-140h):** Complete Dan Grossman's *Programming Languages* Parts A, B, and C (all homework assignments), finish MIT 6.102 readings and problem sets, and work through Chapters 1-5 of Brown's *Logic for Systems* in Forge.

---

## 2. Computer Architecture

Understanding how code maps to silicon (registers, caches, virtual memory, branch prediction, SIMD, and calling conventions) is what separates engineers who guess about performance and memory bugs from engineers who diagnose them from first principles.

### Primary path

- **Book:** *Computer Systems: A Programmer's Perspective (CS:APP)*, 3rd Edition by Randal E. Bryant and David R. O'Hallaron — [Official Book Site](https://csapp.cs.cmu.edu/3e/home.html). Still the gold standard for bridging high-level code to assembly, caches, linking, virtual memory, and memory allocation.
- **Video / Lecture Course:** *CMU 15-213: Introduction to Computer Systems* — [Official Course Site](https://www.cs.cmu.edu/~213/), [Official Panopto Lectures (Bryant & O'Hallaron)](https://scs.hosted.panopto.com/Panopto/Pages/Sessions/List.aspx?folderID=b96d90ae-9871-4fae-91e2-b1627b43e25e), and [YouTube Mirror Playlist](https://www.youtube.com/playlist?list=PL22J-I2Pi-Gf0s1CGDVtt4vuvlyjLxfem).
- **Flagship Hands-on Project / Lab:** Complete the self-study [CS:APP 3e Labs](https://csapp.cs.cmu.edu/3e/labs.html) — specifically **Data Lab** (bit-level representation), **Bomb Lab** (reverse-engineering x86-64 assembly in GDB), **Attack Lab** (stack frames and calling conventions), **Cache Lab** (writing a cache simulator and optimizing matrix transpose), and **Malloc Lab** (building a fast dynamic memory allocator in C).

### Vetted alternatives

- **Pick this if you want a bottom-up, project-first path from logic gates to a working computer:** [Nand2Tetris (2nd Edition, 2021)](https://www.nand2tetris.org/) paired with the [Coursera Part I Course](https://www.coursera.org/learn/build-a-computer) and the browser-based [Nand2Tetris Web IDE](https://nand2tetris.github.io/web-ide/) (no local Java install required).
- **Pick this if you want modern RISC-V instead of x86-64/MIPS (current university standard):** [UC Berkeley CS 61C: Great Ideas in Computer Architecture (Fall 2026)](https://cs61c.org/), paired with *Digital Design and Computer Architecture: RISC-V Edition* by Sarah and David Harris — [Book Companion Page](https://pages.hmc.edu/harris/ddca/ddcarv.html).
- **Pick this if you learn best from physical hardware and visual electronics:** [Ben Eater's Build an 8-bit Computer](https://eater.net/8bit).

### 2020 -> 2027 changelog

- **2020 recommendation:** *CS:APP* 3e, *Nand2Tetris* (1st edition), Patterson & Hennessy *Computer Organization and Design* 5th ed (MIPS, via `smile.amazon.com`), and UC Berkeley CS61C Spring 2015 (`inst.eecs.berkeley.edu/~cs61c/sp15/`).
- **Decision:** **Kept** *CS:APP* 3e as primary, **upgraded** *Nand2Tetris* to the 2nd edition + Web IDE, and **replaced** the 2015 CS61C and MIPS Patterson & Hennessy links.
- **Why:**
  - Broken/gated links: `http://inst.eecs.berkeley.edu/~cs61c/sp15/` now redirects behind Berkeley's CalNet CAS login wall, and `smile.amazon.com` shut down in 2023.
  - Architecture shift: Universities (Berkeley CS61C, MIT, Harris & Harris) completed the transition from MIPS to **RISC-V**. The live [cs61c.org](https://cs61c.org/) site is publicly accessible and teaches RISC-V.
  - Self-study tooling: Nand2Tetris released its 2nd edition (2021) and a zero-setup Web IDE, cutting setup friction dramatically.

### AI-era relevance & study rule

- **Why it still matters:** AI models can write syntactically valid C, Rust, or CUDA, but they routinely produce cache-hostile layouts, false sharing, misaligned structs, and subtle UB. In an era of local inference, edge runtimes, and high-throughput backends, mechanical sympathy is a major force multiplier.
- **Study rule:** Never paste Bomb Lab disassembly or Cache Lab code into an AI for solutions. Do the GDB stepping and cache-line math on paper first; use AI only as a reference manual to explain an unfamiliar x86-64 or RISC-V instruction's flags and semantics.

### Minimum viable vs. deep mastery checkpoints

- **Minimum viable (~35h):** Read *CS:APP* 3e Chapters 1-3 and 6 (data representation, assembly, memory hierarchy), watch the matching CMU 15-213 lectures, and finish Bomb Lab + Cache Lab (or Nand2Tetris Projects 1-5 in the Web IDE).
- **Deep mastery (~120-150h):** Read *CS:APP* 3e Chapters 1-10, watch all 26 CMU 15-213 lectures, and complete Data Lab, Bomb Lab, Attack Lab, Cache Lab, and Malloc Lab.

---

## 3. Algorithms and Data Structures

Algorithms is not about memorizing LeetCode tricks for interviews. It is about recognizing problem structure (graphs, dynamic programming, greedy choice, amortized cost, hashing, and NP-hardness) so you choose the right data structure and verify asymptotic and worst-case behavior.

### Primary path

- **Book:** *Algorithms* by Jeff Erickson — [Free Official PDF & Notes](https://jeffe.cs.illinois.edu/teaching/algorithms/). Universally praised across 2023-2026 HN and r/compsci threads for its crystal-clear writing, intuition-first proofs, and unmatched coverage of recursion, dynamic programming, and graph algorithms.
- **Video / Lecture Course:** *MIT 6.006: Introduction to Algorithms (Spring 2020)* — [MIT OCW Course Page](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) and [YouTube Lecture Playlist](https://www.youtube.com/playlist?list=PLUl4u3cNGP63EdVPNLG3ToM6LaEUuStEY) (Erik Demaine, Jason Ku, Justin Solomon). Concise, modern, and backed by full problem sets and solutions.
- **Flagship Hands-on Project / Lab:** Solve the core sections (Sorting & Searching, Dynamic Programming, Graph Algorithms, Range Queries, Trees) of the [CSES Problem Set](https://cses.fi/problemset/) — ~60-80 clean, canonical algorithmic problems without interview-style fluff, plus implement a persistent or balanced search structure (e.g., B-tree or skip list) from scratch and benchmark it against your language's standard library.

### Vetted alternatives

- **Pick this if you want a pragmatic, war-stories-first engineering catalog:** *The Algorithm Design Manual*, 3rd Edition (2020) by Steven S. Skiena — [Book Companion Site (algorist.com)](https://www.algorist.com/), [Course Video Index](https://www3.cs.stonybrook.edu/~skiena/373/videos/), and [Fall 2020 YouTube Playlist](https://www.youtube.com/playlist?list=PLOtl7M3yp-DX6ic0HGT0PUX_wiNmkWkXx).
- **Pick this if you want the clearest, bite-sized video + book explanation for working devs (faster path):** *Algorithms Illuminated* (Parts 1-4) by Tim Roughgarden — [Official Series Site](https://www.algorithmsilluminated.org/) and [Tim Roughgarden Lectures YouTube Channel](https://www.youtube.com/@timroughgardenlectures1861).
- **Pick this if you prefer Java and implementation-heavy visual pedagogy:** *Algorithms, 4th Edition* by Robert Sedgewick and Kevin Wayne — [Book Site (algs4)](https://algs4.cs.princeton.edu/home/) and [Coursera Part I](https://www.coursera.org/learn/algorithms-part1).

### 2020 -> 2027 changelog

- **2020 recommendation:** Skiena's *The Algorithm Design Manual* (2nd edition, 2008, via `smile.amazon.com`), Skiena's older lectures, Tim Roughgarden's Coursera specialization, LeetCode, and Polya's *How to Solve It*.
- **Decision:** **Promoted** Jeff Erickson's *Algorithms* + MIT 6.006 (Spring 2020) to primary; **upgraded** Skiena to 3rd edition (2020) + Fall 2020 lectures as an alternative; **replaced** LeetCode with CSES Problem Set for core study.
- **Why:**
  - *The Algorithm Design Manual* moved to a substantially revised 3rd edition (2020), and Skiena recorded cleaner Fall 2020 video lectures.
  - Jeff Erickson's free textbook became the consensus favorite on r/compsci and HN for self-learners who want real proof intuition without CLRS's encyclopedic weight.
  - MIT 6.006 (Spring 2020) is widely regarded as the cleanest open algorithms lecture series online.
  - CSES Problem Set strips away LeetCode's noisy prompt style and focuses strictly on canonical CS algorithms.

### AI-era relevance & study rule

- **Why it still matters:** AI can emit Dijkstra's algorithm or a DP table in two seconds, yet it frequently misses hidden quadratic blowups, adversarial hash-collision inputs, wrong graph reductions, or memory bounds on real-world data sizes. Recognizing which reduction applies is a human modeling task.
- **Study rule:** Spend at least 30 minutes designing the recurrence, invariant, or graph reduction on paper before touching a keyboard or AI. If stuck, ask the AI for a single Socratic hint about the subproblem structure, never for code or the full recurrence.

### Minimum viable vs. deep mastery checkpoints

- **Minimum viable (~35h):** Watch MIT 6.006 Lectures 1-19 (asymptotics, hashing, sorting, trees, graphs, shortest paths, DP), read the corresponding chapters in Erickson (Chapters 1, 3, 5-8), and solve 30 core CSES problems across sorting, DP, and graphs.
- **Deep mastery (~110-140h):** Complete all 32 MIT 6.006 lectures and problem sets, read Erickson Chapters 1-12 (including flows and NP-hardness), solve 75+ CSES problems, and implement a B-tree and a graph shortest-path engine from scratch.

---

## 4. Mathematics for Computer Science

CS is applied discrete mathematics, probability, and linear algebra. In 2027, probability and linear algebra are no longer optional extras for "ML people": they underpin embeddings, vector search, LLM evaluation, randomized algorithms, and distributed-systems reliability.

### Primary path

- **Book:** *Mathematics for Computer Science* by Eric Lehman, F. Thomson Leighton, and Albert R. Meyer — [Free Complete PDF (MIT OCW)](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_textbook.pdf). Covers proofs, induction, state-machine invariants, graph theory, number theory, combinatorics, and discrete probability.
- **Video / Lecture Course:** Pair the updated syllabus and problem sets of [MIT 6.1200J: Mathematics for Computer Science (Spring 2024)](https://ocw.mit.edu/courses/6-1200j-mathematics-for-computer-science-spring-2024/) (the renumbered successor to 6.042J) with the complete video lectures from [MIT 6.042J Fall 2010 OCW](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/) ([YouTube Playlist](https://www.youtube.com/playlist?list=PLB7540DEDD482705B)), plus [3Blue1Brown's Essence of Linear Algebra](https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab) for geometric intuition.
- **Flagship Hands-on Project / Lab:** Complete the [Natural Number Game (Lean 4)](https://adam.math.hhu.de/) to internalize formal inductive proofs interactively, then write a small Monte Carlo simulation + analytical verification notebook in Python checking 5 classic probability results (coupon collector, Bloom filter false-positive rate, birthday collisions, Markov chain stationary distribution, and reservoir sampling).

### Vetted alternatives

- **Pick this if you want deep probability & statistical intuition (essential for AI/ML and systems reliability):** *Harvard Stat 110: Probability* by Joe Blitzstein — [YouTube Lecture Playlist](https://www.youtube.com/playlist?list=PL2SOU6wwxB0uwwH80KTQ6ht66KWxbzTIo) and the free textbook *Introduction to Probability* by Blitzstein & Hwang via [probabilitybook.net](https://probabilitybook.net/).
- **Pick this if you want a fast, unified math track aimed directly at modern AI/ML:** *Mathematics for Machine Learning* by Marc Peter Deisenroth, A. Aldo Faisal, and Cheng Soon Ong — [Free Official PDF & Companion Site](https://mml-book.github.io/). Covers linear algebra, matrix calculus, and probability in one cohesive volume.
- **Pick this if you want full university rigor in linear algebra (deeper academic path):** Gilbert Strang's [MIT 18.06SC Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) ([YouTube Playlist](https://www.youtube.com/playlist?list=PL49CF3715CB9EF31D)).

### 2020 -> 2027 changelog

- **2020 recommendation:** László Lovász discrete math notes, *Mathematics for Computer Science* (MIT 6.042J Spring 2018 PDF), 6.042J Fall 2010 lectures, 3Blue1Brown *Essence of Linear Algebra*, and Gilbert Strang's *Introduction to Linear Algebra* + MIT 18.06SC.
- **Decision:** **Kept** *Mathematics for Computer Science*, 3Blue1Brown, and MIT 18.06SC; **added** MIT 6.1200J (Spring 2024 OCW), Lean 4's *Natural Number Game*, *Harvard Stat 110*, and *Mathematics for Machine Learning*.
- **Why:**
  - MIT renumbered 6.042J to **6.1200J** and published a refreshed Spring 2024 OCW course with updated problem sets.
  - Interactive proof assistants (Lean 4) matured enormously between 2020 and 2026, making the *Natural Number Game* the fastest way for programmers to learn proof construction with immediate compiler-like feedback.
  - Probability and linear algebra moved from "nice to have" to daily engineering literacy due to LLMs, evals, and vector retrieval, justifying *Stat 110* and *Mathematics for Machine Learning* as first-class alternatives.

### AI-era relevance & study rule

- **Why it still matters:** AI systems are probabilistic engines built on linear algebra, and AI-assisted proofs still hallucinate subtle quantifier or edge-case errors. Knowing invariants, conditional probability, and matrix geometry lets you verify claims instead of trusting plausible-sounding math.
- **Study rule:** Attempt every proof and problem set exercise on paper first, and use Lean 4 or a Python simulation to check your work. Only use an AI afterward to critique a step in your written proof ("find any logical gap in step 3") rather than generating the proof from scratch.

### Minimum viable vs. deep mastery checkpoints

- **Minimum viable (~30h):** Finish Lean 4's *Natural Number Game*, read *Mathematics for Computer Science* Parts I, II, and IV (proofs, invariants, graphs, discrete probability), and watch all 16 videos of *Essence of Linear Algebra*.
- **Deep mastery (~110-140h):** Complete MIT 6.1200J / 6.042J problem sets and exams, watch Gilbert Strang's MIT 18.06SC (or read *Mathematics for Machine Learning* Chapters 1-6), and complete *Harvard Stat 110* Lectures 1-24.

---

## 5. Operating Systems

An operating system is the masterclass in resource virtualization, concurrency, and persistence. Every container, thread pool, database storage engine, and out-of-memory crash you debug in production is an OS concept in disguise.

### Primary path

- **Book:** *Operating Systems: Three Easy Pieces (OSTEP)*, Version 1.10 by Remzi and Andrea Arpaci-Dusseau — [Free Official Online Book](https://pages.cs.wisc.edu/~remzi/OSTEP/) (now includes Security chapters by Peter Reiher). Clear, funny, deeply practical, and structured around virtualization, concurrency, and persistence.
- **Video / Lecture Course:** Remzi Arpaci-Dusseau's *UW-Madison CS 537: Introduction to Operating Systems* — [Course Video Index](https://pages.cs.wisc.edu/~remzi/Classes/537/Spring2018/Discussion/videos.html) and [YouTube Playlist](https://www.youtube.com/playlist?list=PLzBbfbHQmjyuqBFJ8KpDdcvnLNkvPXbS-). Directly follows OSTEP chapter by chapter.
- **Flagship Hands-on Project / Lab:** Complete the core systems labs in [MIT 6.1810: Operating System Engineering (Fall 2026)](https://pdos.csail.mit.edu/6.1810/2026/) ([Schedule & Labs](https://pdos.csail.mit.edu/6.1810/2026/schedule.html)) using the modern RISC-V teaching kernel [xv6-riscv](https://github.com/mit-pdos/xv6-riscv) — specifically syscall tracing, page tables, traps, copy-on-write fork, and lock contention — or pair OSTEP with [ostep-projects](https://github.com/remzi-arpacidusseau/ostep-projects) (writing a Unix shell, a MapReduce multithreaded library, and a file system checker).

### Vetted alternatives

- **Pick this if you want a compact, weekend-to-two-week kernel build from scratch (faster project-first path):** *Operating System in 1,000 Lines* by Seiya Nuta — [Free Online Book](https://operating-system-in-1000-lines.vercel.app/en) and [GitHub Repo](https://github.com/nuta/operating-system-in-1000-lines). Builds a real RISC-V OS with context switching, page tables, a virtio disk driver, and user-mode syscalls in ~1,000 lines of clean C.
- **Pick this if you prefer Rust and bare-metal x86-64 systems programming:** *Writing an OS in Rust* by Philipp Oppermann — [Official Blog Series](https://os.phil-opp.com/).
- **Pick this if you want deeper academic kernel engineering:** Follow the entire [MIT 6.1810 Fall 2026](https://pdos.csail.mit.edu/6.1810/2026/) syllabus, reading the full *xv6-riscv* book alongside all 10 kernel labs (including networking and mmap).

### 2020 -> 2027 changelog

- **2020 recommendation:** *OSTEP* (free online), *xv6* (MIT 6.828 Fall 2016 x86 version at `pdos.csail.mit.edu/6.828/2016/xv6.html`), and Remzi's older `lab-projects-xv6.pdf`.
- **Decision:** **Kept** *OSTEP* as primary (updated to v1.10 with new Security chapters); **upgraded** xv6 from 2016 x86 MIT 6.828 to **MIT 6.1810 (Fall 2026) xv6-riscv**; **added** Remzi's CS 537 video lectures and *Operating System in 1,000 Lines*.
- **Why:**
  - MIT split and modernized 6.828 into undergraduate **6.1810** and ported xv6 from legacy 32-bit x86 to clean 64-bit **RISC-V** (`xv6-riscv`), which runs smoothly in QEMU on Apple Silicon and x86-64 Macs/Linux alike.
  - *Operating System in 1,000 Lines* (2023-2025) became a runaway HN favorite for working engineers who want to build a complete kernel without drowning in boilerplate.
  - OSTEP's GitHub `ostep-projects` repo replaced the static PDF as the maintained home for automated test harnesses.

### AI-era relevance & study rule

- **Why it still matters:** AI agents cannot debug a kernel panic, a lock-ordering deadlock, a page-table permission fault, or an `fsync` durability bug when they cannot observe hardware state directly. Concurrency and persistence bugs are the exact failure modes that survive naive unit tests.
- **Study rule:** Build and debug your kernel labs with QEMU + GDB yourself. Never paste a kernel crash trace into an AI and ask "fix this"; instead, inspect registers, page-table entries (`info mem` in QEMU), and backtraces yourself, and only use AI to clarify hardware specs (e.g., RISC-V Sv39 PTE bit layouts).

### Minimum viable vs. deep mastery checkpoints

- **Minimum viable (~35h):** Read *OSTEP* core chapters on processes, scheduling, address spaces, paging, locks, condition variables, and crash consistency (journaling), and complete *Operating System in 1,000 Lines* (or 3 `ostep-projects`: Unix shell, concurrent data structures, and file system checker).
- **Deep mastery (~120-150h):** Read all of *OSTEP* v1.10, watch Remzi's CS 537 lectures, and complete 6-8 labs from MIT 6.1810 on `xv6-riscv` (syscalls, page tables, traps, copy-on-write, multithreading, locks, and file system).

---

## 6. Computer Networking

Every modern system is a networked system. Knowing what actually happens on the wire (DNS resolution, TCP congestion control, TLS handshakes, QUIC/HTTP3, NAT, and BGP) turns mysterious latency spikes and production outages into inspectable packet flows.

### Primary path

- **Book:** *Computer Networks: A Systems Approach* (Open Source 6th Edition, actively updated through 2026) by Larry L. Peterson and Bruce S. Davie — [Free Online Book](https://book.systemsapproach.org/). Thorough, modern (covers QUIC, HTTP/3, SDN, 5G, and modern congestion control), and freely available online.
- **Video / Lecture Course:** *Jim Kurose's Computer Networking Video Lectures* (author of *Computer Networking: A Top-Down Approach*) — [Official YouTube Channel](https://www.youtube.com/@JimKurose), or *Stanford CS 144: Introduction to Computer Networking* — [Official Course Site (Fall 2026)](https://cs144.github.io/) and [Stanford CS144 YouTube Playlist (Philip Levis & Nick McKeown)](https://www.youtube.com/playlist?list=PLvFG2xYBrYAQCyz4Wx3NPoYJOFjvU7g2Z).
- **Flagship Hands-on Project / Lab:** Complete the [Stanford CS 144 Labs](https://cs144.github.io/) (build a working TCP/IP stack and network router in C++ from byte streams to reassembly, congestion/flow control, and ARP/IP forwarding), OR for a tighter weekend-sized protocol build, complete Julia Evans' [Implement DNS in a Weekend](https://implement-dns.wizardzines.com/) and inspect real HTTP/3, TLS, and TCP flows using [Wireshark](https://www.wireshark.org/).

### Vetted alternatives

- **Pick this if you prefer the classic top-down textbook (application layer first):** *Computer Networking: A Top-Down Approach* (8th/9th Edition) by Jim Kurose and Keith Ross — paired with [Jim Kurose's YouTube Lectures](https://www.youtube.com/@JimKurose).
- **Pick this if you want a fast, hands-on systems/sockets path (project-first path):** [Beej's Guide to Network Programming](https://beej.us/guide/bgnet/) paired with [Implement DNS in a Weekend](https://implement-dns.wizardzines.com/) (or [CodeCrafters: Build Your Own DNS Server](https://app.codecrafters.io/courses/dns-server/overview)).
- **Pick this if you build web backends, APIs, or browser-heavy apps (web-performance path):** *High Performance Browser Networking* by Ilya Grigorik — [Free Online Book (hpbn.co)](https://hpbn.co/). Focuses directly on TCP/UDP/TLS tuning, HTTP/2, WebSockets, and WebRTC.

### 2020 -> 2027 changelog

- **2020 recommendation:** Kurose & Ross *Computer Networking: A Top-Down Approach* 7th ed (via `smile.amazon.com`), UMass Wireshark Labs (`http://www-net.cs.umass.edu/wireshark-labs/`), and Stanford's YouTube playlist (`PLoCMsyE1cvdWKsLVyf6cPwCLDIZnOj0NS`).
- **Decision:** **Promoted** open-source Peterson & Davie (*Computer Networks: A Systems Approach*) + Stanford CS 144 (Fall 2026) + Jim Kurose's official YouTube channel; **replaced** all three broken/stale 2020 links.
- **Why:**
  - Broken links verified in Dec 2026: The 2020 Stanford YouTube playlist (`PLoCMsyE1cvdWKsLVyf6cPwCLDIZnOj0NS`) now returns an empty/undefined playlist; `http://www-net.cs.umass.edu/wireshark-labs/` (and `gaia.cs.umass.edu`) timed out on live HTTP checks; and `smile.amazon.com` is defunct.
  - Content freshness: Kurose & Ross 7th edition (2016) predates widespread HTTP/3, QUIC, and TLS 1.3. Peterson & Davie's open-source `book.systemsapproach.org` is continuously maintained (copyright 2026) and free.
  - Hands-on rigor: Stanford CS 144's open TCP/IP stack labs and Julia Evans' *Implement DNS in a Weekend* give builders real wire-level fluency far beyond passive textbook reading.

### AI-era relevance & study rule

- **Why it still matters:** AI can generate an HTTP client or gRPC service, but it cannot look at a live `tcpdump` capture from your production VPC and explain why a tail-latency spike is caused by TCP head-of-line blocking, MTU blackholing, or ephemeral port exhaustion.
- **Study rule:** Capture and dissect real packets with `tcpdump` and Wireshark yourself before asking an AI what went wrong. When implementing CS 144 or your DNS resolver, read the RFC byte diagrams directly and write your own byte-packing and state-machine code without AI autocomplete.

### Minimum viable vs. deep mastery checkpoints

- **Minimum viable (~30h):** Read *Computer Networks: A Systems Approach* Chapters 1, 3, 5, and 9 (foundations, internetworking, TCP/QUIC, applications), watch the matching CS 144 or Jim Kurose lectures, build the recursive resolver in *Implement DNS in a Weekend*, and capture/annotate a DNS + TLS + HTTP trace in Wireshark.
- **Deep mastery (~110-140h):** Read Peterson & Davie (or Kurose & Ross) end-to-end, watch all Stanford CS 144 lectures, and complete all Stanford CS 144 labs (byte stream, TCP receiver, TCP sender, network interface/ARP, and IP router).

---

## Summary Table (Subjects 1 to 6)

| # | Subject | Primary Book | Primary Video / Course | Flagship Lab / Project | Min Viable | Deep Mastery |
|---|---------|--------------|------------------------|------------------------|------------|--------------|
| 1 | Programming (Design, Mental Models & Verification) | *A Philosophy of Software Design* (2e) + MIT 6.102 Readings | Dan Grossman, *Programming Languages* (Parts A-C) | MIT 6.102 ADT/spec labs + Hypothesis property-based test suite | ~30h | ~110-140h |
| 2 | Computer Architecture | *CS:APP* (3e) | CMU 15-213 (Bryant & O'Hallaron) | CS:APP Labs (Data, Bomb, Attack, Cache, Malloc) | ~35h | ~120-150h |
| 3 | Algorithms & Data Structures | Jeff Erickson, *Algorithms* | MIT 6.006 (Spring 2020) | CSES Problem Set (core 60-80) + from-scratch B-tree | ~35h | ~110-140h |
| 4 | Mathematics for CS | Lehman, Leighton & Meyer, *Mathematics for CS* | MIT 6.1200J (2024) + 6.042J Videos + 3B1B Linear Algebra | Lean 4 *Natural Number Game* + Python probability verification | ~30h | ~110-140h |
| 5 | Operating Systems | *OSTEP* (v1.10) | Remzi Arpaci-Dusseau, UW CS 537 | MIT 6.1810 `xv6-riscv` labs (or `ostep-projects`) | ~35h | ~120-150h |
| 6 | Computer Networking | Peterson & Davie, *Computer Networks: A Systems Approach* | Stanford CS 144 / Jim Kurose YouTube | Stanford CS 144 TCP/IP stack (or *Implement DNS in a Weekend*) | ~30h | ~110-140h |
