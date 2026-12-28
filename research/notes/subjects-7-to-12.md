# Subjects 7 to 12: research notes

Checked on 28 December 2026. Every link in this file returned a live page on that date. Links that failed are in [Links that failed](#links-that-failed), as plain text.

**How to read this file**

- Hours are our editorial estimates unless a source is given. They assume a working engineer who codes most days.
- "Full" means about 100 to 150 hours. "Minimum viable" means about 25 to 40 hours.
- Community evidence is thinner than course evidence. See [Evidence and limits](#evidence-and-limits) before quoting it.

## Summary

| # | Subject | Book | Course | Project |
| --- | --- | --- | --- | --- |
| 7 | Databases | Database Internals | CMU 15-445, Fall 2025 | BusTub |
| 8 | Languages and compilers | Crafting Interpreters | Cornell CS 6120, self-guided | clox, then a Bril optimizer |
| 9 | Distributed systems | DDIA, 2nd edition | MIT 6.5840 | Raft and a sharded key/value store in Go |
| 10 | AI and ML systems | Build a Large Language Model (From Scratch) | Stanford CS336, Spring 2026 | CS336 assignments 1 and 2, then a durable agent harness |
| 11 | Security and verification | Security Engineering, 3rd edition | MIT 6.566 | The zoobar labs |
| 12 | Parallel and GPU computing | Programming Massively Parallel Processors, 5th edition | Stanford CS149 | CS149 assignments 1 and 3 |

If a reader has time for only two of these, suggest subject 9 (DDIA) and subject 11 (security). They apply to the widest range of jobs. This is our judgment.

---

## 7. Databases

> Learn how a database stores, finds, and protects data, by building part of one.

### Primary path

- **Book:** [Database Internals](https://www.databass.dev/) by Alex Petrov. It covers storage engines first, then distributed databases. Read the storage half here and the rest with subject 9.
- **Course:** [CMU 15-445/645, Intro to Database Systems, Fall 2025](https://www.youtube.com/playlist?list=PLSE8ODhjZXjYMAgsGH-GtY5rJYZ6zjsd5) (YouTube). CMU's Spring 2026 FAQ tells non-CMU students to watch this version, because the Spring 2026 recordings are for CMU students only.
- **Project:** [BusTub](https://github.com/cmu-db/bustub), the C++ teaching database used in 15-445. You build a buffer pool, an index, query execution, and concurrency control. CMU opens the autograder to outside students after each CMU due date. CMU asks you not to publish your solutions.

The course's own textbook is [Database System Concepts](https://www.db-book.com/), 7th edition. Use it as a reference for relational algebra, SQL, and normalization, which Petrov does not teach in depth.

**Warning:** the CMU course website was down worldwide when we checked. The playlist and the repo both work. Recheck the site before publishing.

### Alternatives

- **Pick this if you want a project first, or prefer Rust:** [Mini-LSM](https://skyzh.github.io/mini-lsm/). You build an LSM storage engine in three weeks of guided chapters. It also has a separate track for people who use a coding agent, where you keep the design and testing decisions.
- **Pick this if you want a gentler, more traditional course:** [Berkeley CS 186](https://cs186berkeley.net/). This is the course family that the 2020 guide recommended.
- **Pick this if you want deeper academic work:** [CMU 15-721, Advanced Database Systems, Spring 2024](https://www.youtube.com/playlist?list=PLSE8ODhjZXjYa_zX-KeMJui7pcN1rIaIJ), with [Architecture of a Database System](https://dsf.berkeley.edu/papers/fntdb07-architecture.pdf) and the [Red Book](http://www.redbook.io/). The Red Book link works over HTTP only.

**Faster still, for application developers:** [Use The Index, Luke](https://use-the-index-luke.com/). It teaches SQL indexing, not database construction.

### 2020 to 2027 changelog

| 2020 | 2027 | Why |
| --- | --- | --- |
| Avoid textbooks at first. Watch Hellerstein's CS 186. | Start with 15-445 and Database Internals. | 15-445 has recent public lectures, public projects, and an autograder that outsiders can use. |
| Red Book as the next stop | Red Book moves to the deep path | It is still useful, but it is a paper collection. It suits people who have already built something. |
| No project | BusTub is part of the main path | You understand latches, eviction, and recovery much better after you debug them. |
| Architecture of a Database System | Kept | It is still the best short map of a relational database. |
| Data and Reality for modeling | Optional extra | Still a good idea, but it is outside this systems-focused path. We did not recheck a link for it. |

### Why it matters from 2027 to 2032

AI tools write SQL, schemas, and migrations quickly. They do not own the result when a query plan changes under load or two transactions interleave. Vector search has also joined the core material: the Fall 2026 15-445 description lists vector indexes beside trees and hash tables.

**Study rule:** write the buffer pool and the index with no coding agent. After that you may use one, but only if you can find and explain a bug that someone plants in your code. This copies CMU's Fall 2026 policy: projects 1 and 2 ban coding agents, projects 3 and 4 allow them, and students must pass pen-and-paper debugging checks on their own code.

### Checkpoints

**Minimum viable (30 to 40 hours):** watch the storage, index, join, and transaction lectures. Finish the BusTub buffer pool. You can:

- Explain why a query uses an index scan or a full scan, from its plan.
- Compare a B+ tree with an LSM tree for reads, writes, and space.
- Show a write skew example and name the isolation level that stops it.

**Deep mastery (120 to 150 hours):** all lectures and all BusTub projects. You can:

- Pass the public autograder for each project.
- Trace a transaction through the log, a crash, and recovery.
- Predict which join algorithm an optimizer will choose, then check your answer in a real database.

---

## 8. Languages and compilers

> Learn how code becomes behavior: parsing, meaning, bytecode, and optimization.

### Primary path

- **Book:** [Crafting Interpreters](https://craftinginterpreters.com/) by Robert Nystrom. Free online. You build the same language twice: a tree-walking interpreter in Java, then a bytecode virtual machine in C.
- **Course:** [Cornell CS 6120, Advanced Compilers, self-guided](https://www.cs.cornell.edu/courses/cs6120/2025fa/self-guided/) by Adrian Sampson. It has videos, notes, papers, and tasks on intermediate representations, data flow, SSA, JITs, and garbage collection. Take it after the book. The course calls itself PhD-level, but it is written for self-study.
- **Project:** finish **clox** from [the book](https://github.com/munificent/craftinginterpreters). Then write a small optimizer for [Bril](https://capra.cs.cornell.edu/bril/), the teaching IR from CS 6120: dead code elimination, local value numbering, and one data flow analysis.

The two parts fit well. The book has little on optimization, and the course starts there.

### Alternatives

- **Pick this if you want a faster path:** [Writing An Interpreter In Go](https://interpreterbook.com/), then [Writing A Compiler In Go](https://compilerbook.com/) by Thorsten Ball. Short, test-driven books.
- **Pick this if you want a real compiler to machine code:** [Writing a C Compiler](https://norasandler.com/book/) by Nora Sandler (2024, 792 pages). You compile a large part of C to x86-64 assembly and check it with a [public test suite](https://github.com/nlsandler/writing-a-c-compiler-tests).
- **Pick this if you want a full university front-end course:** [Stanford Compilers on edX](https://www.edx.org/learn/computer-science/stanford-university-compilers), with [current CS143 materials](https://web.stanford.edu/class/cs143/). edX lists it as self-paced, 10 weeks at 5 to 10 hours a week.

### 2020 to 2027 changelog

| 2020 | 2027 | Why |
| --- | --- | --- |
| Crafting Interpreters | Kept as the main book | It is free, complete, and still the usual first suggestion on Hacker News. |
| Alex Aiken's course as the main video | Moved to alternatives | It is still good and still open. CS 6120 adds more, because it covers the optimization topics that the book leaves out. |
| Dragon Book as reference | Dropped from the path | The 2020 guide already said it does not suit self-study. |
| No native code path | Writing a C Compiler added | Published in 2024. It fills the gap between a bytecode VM and real assembly. |

### Why it matters from 2027 to 2032

More code will be generated, translated, and checked by machines. The tools that make this safe are compiler tools: parsers, type checkers, static analysis, and IRs. The same ideas appear in subject 10 (graph compilers and GPU kernels) and subject 11 (symbolic execution and verification).

**Study rule:** you write the code, and AI writes the attacks. Ask it for strange programs that might break your scanner, parser, or garbage collector. Predict the output of each one before you run it. Do not show it your failing code until you have found the bug yourself.

### Checkpoints

**Minimum viable (30 to 40 hours):** finish the tree-walking interpreter in Crafting Interpreters. You can:

- Write a Pratt or recursive descent parser from memory.
- Explain closures and scope by pointing to your own code.
- Add one new feature to the language, with tests.

**Deep mastery (110 to 150 hours):** clox, the CS 6120 lessons through SSA, and the Bril optimizer. You can:

- Explain how your VM represents values, calls, and garbage collection.
- Prove, with a test corpus, that your optimizer does not change program output.
- Measure a speedup and explain where it came from.

---

## 9. Distributed systems

> Learn how systems stay correct when machines, networks, and clocks fail.

### Primary path

- **Book:** Designing Data-Intensive Applications, 2nd edition, by Martin Kleppmann and Chris Riccomini (O'Reilly, 2026). The edition is listed on [Kleppmann's site](https://martin.kleppmann.com/). The older [book site](https://dataintensive.net/) still works, but it does not mention the new edition yet.
- **Course:** [MIT 6.5840](https://pdos.csail.mit.edu/6.824/), formerly 6.824. Use the [Spring 2026 schedule](https://pdos.csail.mit.edu/6.824/schedule.html) for papers and questions, and the [Spring 2020 lectures](https://www.youtube.com/playlist?list=PLrw6a1wE39_tb2fErI4-WkMbsvGQk9_UB) by Robert Morris for video. Some papers differ between the two years.
- **Project:** the 6.5840 labs in Go: MapReduce, a key/value server, [Raft](https://pdos.csail.mit.edu/6.824/labs/lab-raft1.html), a replicated key/value service, and sharding. The tests are included. Read the [Students' Guide to Raft](https://thesquareplanet.com/blog/students-guide-to-raft/) when you get stuck.

### Alternatives

- **Pick this if you want a faster path:** Kleppmann's [Cambridge lecture series](https://www.youtube.com/playlist?list=PLeKd45zvjcDFUEv_ohr_HdUFe97RItdiB) with the [free notes](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf). Clear and compact, with little coding.
- **Pick this if you want a project first:** [Gossip Glomers](https://fly.io/dist-sys/) by Fly.io, built on [Maelstrom](https://github.com/jepsen-io/maelstrom). You can use many languages, and the tool injects network faults for you.
- **Pick this if you want a formal textbook:** [Distributed Systems, 4th edition](https://www.distributed-systems.net/index.php/books/ds4/) by van Steen and Tanenbaum.

### 2020 to 2027 changelog

| 2020 | 2027 | Why |
| --- | --- | --- |
| DDIA, 1st edition (2017) | DDIA, 2nd edition (2026) | Same core idea, with new material on cloud-native design. If you own the first edition, start with that. Do not wait. |
| MIT 6.824 | MIT 6.5840 | Same course, new number. The labs are current. The best public video set is still from 2020. |
| van Steen and Tanenbaum, 3rd edition | 4th edition | A newer edition exists. |
| Read papers | Read papers, and test failures | Fault injection and [deterministic simulation testing](https://martinfowler.com/articles/deterministic-simulation-testing.html) are now practical skills. The 6.5840 schedule also includes a lecture on verifying distributed systems. |

### Why it matters from 2027 to 2032

A long-running AI agent is a distributed system. It calls unreliable services, retries, times out, and can act twice. Ideas from this subject, such as idempotency, logs, leases, and recovery, are the base for the durable agent harness in subject 10.

**Study rule:** before you ask AI about a failing Raft test, write a timeline of the failure from your own logs. Name the first event that broke a rule in Figure 2 of the [Raft paper](https://pdos.csail.mit.edu/6.824/papers/raft-extended.pdf). Then you may ask AI to challenge your timeline. Never ask it for the fix. MIT's [collaboration policy](https://pdos.csail.mit.edu/6.824/labs/collab.html) also bans looking at other solutions, and models have likely seen many of them.

### Checkpoints

**Minimum viable (30 to 40 hours):** read the DDIA chapters on replication, sharding, transactions, faults, and consistency. Finish the first three Gossip Glomers challenges. You can:

- Explain what a timeout does and does not tell you.
- Tell linearizability from serializability, with an example. [Jepsen's consistency map](https://jepsen.io/consistency) helps.
- Make a retried payment request safe.

**Deep mastery (130 to 150 hours or more):** all of DDIA, 8 to 10 papers, and the labs through replicated key/value. Sharding is a stretch goal. You can:

- Pass the Raft tests hundreds of times in a row with the race detector on.
- Explain why Raft does not directly commit entries from earlier terms.
- Read a new systems paper and find its weakest assumption.

---

## 10. AI and ML systems (new)

> Learn how models are built, run, measured, and wrapped in reliable software.

### Primary path

- **Book:** [Build a Large Language Model (From Scratch)](https://www.manning.com/books/build-a-large-language-model-from-scratch) by Sebastian Raschka (2024), with [free code](https://github.com/rasbt/LLMs-from-scratch). It is the easiest way for an engineer to reach a working transformer before the harder course.
- **Course:** [Stanford CS336, Language Modeling from Scratch](https://cs336.stanford.edu/), with [18 lectures from Spring 2026](https://www.youtube.com/playlist?list=PLoROMvodv4rMqXOcazWaTUHhq-yembLCV). It covers architecture, GPUs, kernels, parallelism, scaling laws, data, inference, evaluation, and alignment.
- **Project, part A:** CS336 [assignment 1](https://github.com/stanford-cs336/assignment1-basics) (tokenizer, transformer, optimizer, training) and [assignment 2](https://github.com/stanford-cs336/assignment2-systems) (profiling, an attention kernel, distributed training). Part of assignment 2 needs rented GPUs.
- **Project, part B:** build a small durable agent harness. This is our own project brief, not an existing course lab. See below.

You need Python, basic linear algebra, and basic probability. If neural networks are new to you, begin with [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html).

### Project brief: a durable agent harness

Use plain HTTP calls to any model. Do not use an agent framework. Build these parts:

1. **An agent loop** with typed tools, a step limit, and a cost limit.
2. **An append-only event log.** The program can rebuild its state from this log alone.
3. **Crash recovery.** Kill the process at any step and restart it. No side effect with an idempotency key happens twice.
4. **A context builder** with a token budget. It chooses what to keep, summarize, or fetch again.
5. **A permission gate** in front of tools that write, spend, or send.
6. **An eval suite** of 20 or more tasks. It checks the final state, runs each task several times, and reports the pass rate.

Readings, chosen for ideas and not for any product:

- [Long-horizon agents and durable execution](https://martinfowler.com/articles/durable-execution-agents.html) (November 2026)
- [Effective context engineering for AI agents](https://www.anthropic.com/research/effective-context-engineering-for-ai-agents) and [Demystifying evals for AI agents](https://www.anthropic.com/research/demystifying-evals-for-ai-agents). Both come from a model vendor, but the ideas apply to any model.
- [Harness engineering slides](https://scalable-ai.eecs.berkeley.edu/S2026/assets/lecture_slides/lecture_25.pdf) from Berkeley's Scalable AI course
- [Lost in the Middle](https://arxiv.org/abs/2307.03172), on how models use long contexts

### Alternatives

- **Pick this if you want a faster path:** [Neural Networks: Zero to Hero](https://karpathy.ai/zero-to-hero.html), then read and run [nanochat](https://github.com/karpathy/nanochat), a small end-to-end ChatGPT-style project.
- **Pick this if you care most about inference and serving:** [Tiny-LLM](https://skyzh.github.io/tiny-llm/). You serve a Qwen3 model, add a KV cache and batching, then build a small coding agent on top. It is built for Apple silicon. Pair it with [How to Scale Your Model](https://jax-ml.github.io/scaling-book/) and the [PagedAttention paper](https://arxiv.org/abs/2309.06180).
- **Pick this if you build products on top of models:** [Stanford CS329Z, Engineering AI Agents](https://cs329z.stanford.edu/) (Fall 2026). Students build retrieval, tool use, and agent loops from scratch before they use frameworks. It is a new course and the schedule was still marked tentative.

**Deeper academic options:** [CMU Deep Learning Systems](https://dlsyscourse.org/) (build a small PyTorch-like library) and Berkeley's [Scalable AI](https://scalable-ai.eecs.berkeley.edu/S2026/), with [25 videos from Spring 2026](https://www.youtube.com/playlist?list=PLnocShPlK-FtamE4EYyDvPCKGT0DAJOwN).

### Why we added it

The 2020 guide treated AI as an elective. It pointed to Berkeley's intro AI course and Andrew Ng's machine learning course. That made sense then. By 2027, many engineers ship software that calls a model, and many more use one to write code. The core is now stable enough to teach: transformers, memory and bandwidth limits, KV caching, evaluation, and state management.

We left out vendor SDK tutorials and prompt collections on purpose. They age too fast.

### Why it matters from 2027 to 2032

Models will change. The limits around them will change more slowly: memory bandwidth, context size, error rates, and cost. An engineer who knows these limits can judge a new model or tool in a day.

**Study rule:** follow the [CS336 AI policy](https://docs.google.com/document/d/1SZAlExB1qAc9izHt54gwunNpjKE6wXb8Y7yA_e-baK8). Turn off AI autocomplete and write every line of the assignments yourself. You may ask AI about concepts and library APIs. The assignment repos include an [AGENTS.md](https://github.com/stanford-cs336/assignment1-basics/blob/main/AGENTS.md) file that tells coding agents to act as a tutor. Leave it in place.

### Checkpoints

**Minimum viable (30 to 40 hours):** finish the Raschka book through pretraining, then build parts 1, 2, and 6 of the harness with 10 eval tasks. You can:

- Write causal self-attention from memory and give the shape of each tensor.
- Estimate the KV cache size for a given model, context length, and batch size.
- Explain why one successful run does not prove that an agent works.

**Deep mastery (150 hours or more):** CS336 lectures, assignments 1 and 2, and the full harness. All five CS336 assignments will go well past 150 hours. You can:

- Train a small model and explain its loss curve, memory use, and throughput.
- Speed up inference with a KV cache, and prove that the output is still correct.
- Kill your harness at a random step 100 times, with no lost work and no duplicate side effects.

---

## 11. Security and verification (new)

> Learn how systems get broken, how to contain the damage, and how to show that code is right.

### Primary path

- **Book:** [Security Engineering, 3rd edition](https://www.cl.cam.ac.uk/archive/rja14/book.html) by Ross Anderson. The chapters are free on this page, along with links to fifteen lecture videos based on the book. Read it for threat models, policy, incentives, and failure cases. It is long, so choose chapters.
- **Course:** [MIT 6.566, Computer Systems Security, Spring 2026](https://css.csail.mit.edu/6.5660/2026/), formerly 6.858. It covers OS and VM isolation, WebAssembly, privilege separation, and more. We confirmed that sample videos from 2024 and 2026 load without a login. MIT OpenCourseWare also lists the [Spring 2024 version](https://ocw.mit.edu/courses/6-5660-computer-systems-security-spring-2024/).
- **Project:** the [6.566 labs](https://css.csail.mit.edu/6.5660/2026/labs/lab1.html). You attack one web application, then defend it: buffer overflows, privilege separation, symbolic execution, browser security, and HTTPS with WebAuthn.

**Add a verification week.** The labs teach symbolic execution, but not much on specifications. Use [Hypothesis](https://hypothesis.readthedocs.io/en/latest/) to write property-based tests for code you did not write. Then read the mutation and grammar chapters of [The Fuzzing Book](https://www.fuzzingbook.org/).

### Alternatives

- **Pick this if you want a faster path:** the [Berkeley CS 161 textbook](https://textbook.cs161.org/). It is free, short, and covers memory safety, cryptography, web, and network security.
- **Pick this if you want a project first:** [pwn.college](https://pwn.college/dojos). You solve hands-on challenges in the browser. For web security, use the [PortSwigger Web Security Academy](https://portswigger.net/web-security).
- **Pick this if you want the formal, academic path:** [Learn TLA+](https://learntla.com/) for system designs, then [Software Foundations](https://softwarefoundations.cis.upenn.edu/) or [Theorem Proving in Lean 4](https://lean-lang.org/theorem_proving_in_lean4/) for proofs. [Dafny](https://dafny.org/) is a good middle step.

**Applied cryptography:** read [Real-World Cryptography](https://www.manning.com/books/real-world-cryptography), then do set 1 and set 2 of [Cryptopals](https://cryptopals.com/). For theory, use [A Graduate Course in Applied Cryptography](https://toc.cryptobook.us/). Learn to break and choose cryptography. Do not ship your own.

**Watch for:** [Threat Modeling: Designing for Security in an AI World](https://shostack.org/books/threat-modeling-book-2nd-edition), the 2nd edition of Adam Shostack's book. It is due on 2 February 2027. We have not reviewed it, so it is not a recommendation yet.

### Why we added it

The 2020 guide had no security subject. We think that is its largest gap today, for three reasons:

- Engineers now merge code that no person wrote line by line. Review and verification are part of the job.
- Agents read untrusted text and hold real permissions. Simon Willison calls the risky mix the [lethal trifecta](https://simonwillison.net/2025/Jun/16/the-lethal-trifecta/): private data, untrusted content, and a way to send data out.
- Verification may become cheaper. Martin Kleppmann [predicts](https://martin.kleppmann.com/2025/12/08/ai-formal-verification.html) that AI will make formal verification mainstream. This is a prediction, not a settled fact.

Security and verification belong together. Both ask what must always be true, and what happens when someone tries to break it.

### Why it matters from 2027 to 2032

When code is cheap, trust is the scarce part. Isolation limits the damage from code you do not trust. [gVisor](https://gvisor.dev/docs/architecture_guide/intro/) and [Firecracker](https://firecracker-microvm.github.io/) show two current designs. Specifications and properties let you check code without reading every line.

**Study rule:** you write the threat model and the properties before AI writes or reviews any code. Then ask AI to break them. Accept a security claim only when it comes with a failing test or a working exploit in your own lab. Attack only systems that you own or have permission to test.

### Checkpoints

**Minimum viable (30 to 40 hours):** read the CS 161 chapters on memory safety, cryptography, and web security. Finish 6.566 lab 1 or a pwn.college module. Write one threat model. You can:

- Draw the trust boundaries of a system you work on, and rank its top five threats.
- Choose a standard tool for password storage, encryption, and signing, and explain why.
- Find a real bug in AI-generated code with a property-based test.

**Deep mastery (120 to 150 hours):** selected Anderson chapters, the 6.566 lectures, all five labs, and one small verified model. You can:

- Write an exploit, then explain which defense stops it and what that defense costs.
- Design a sandbox for untrusted code, and list what it does not protect.
- Model a protocol in TLA+ or Dafny, break it on purpose, and read the counterexample.

---

## 12. Parallel and GPU computing (new)

> Learn how to use the hardware you already have: cores, vectors, caches, and GPUs.

### Primary path

- **Book:** [Programming Massively Parallel Processors, 5th edition](https://shop.elsevier.com/books/programming-massively-parallel-processors/hwu/978-0-443-43900-1) (2026) by Hwu, Kirk, and El Hajj. It teaches CUDA through parallel patterns. The 4th edition is fine if you find it cheaper.
- **Course:** Stanford CS149, Parallel Computing. Watch the [2023 lectures](https://www.youtube.com/playlist?list=PLoROMvodv4rMp7MTFr4hQsDEcX7Bx6Odp) and use the [Fall 2025 site](https://gfxcourses.stanford.edu/cs149/fall25) for the current schedule. It covers multicore, SIMD, caches, synchronization, GPUs, and AI accelerators.
- **Project:** CS149 [assignment 1](https://github.com/stanford-cs149/asst1) (threads, SIMD, and ISPC on a CPU), then [assignment 3](https://github.com/stanford-cs149/asst3) (a circle renderer in CUDA). Assignment 3 needs an NVIDIA GPU. The repo includes notes for running it in the cloud.

Start with CPUs even if you only care about GPUs. Assignment 1 shows how often memory bandwidth, not compute, is the limit.

### Alternatives

- **Pick this if you want a faster path:** [Programming Parallel Computers](https://ppc.cs.aalto.fi/) from Aalto University. It takes one problem and speeds it up step by step. It has an [open online version with exercises](https://ppc-exercises.cs.aalto.fi/en/courses).
- **Pick this if you want CPU performance work:** [MIT 6.172](https://ocw.mit.edu/courses/6-172-performance-engineering-of-software-systems-fall-2018/), with the free [Algorithms for Modern Hardware](https://en.algorithmica.org/hpc/) and the [perf-ninja](https://github.com/dendibakh/perf-ninja) labs. The MIT course is from 2018, but its method still holds.
- **Pick this if you want a deeper academic path:** [CMU 15-418/618, Spring 2026](https://www.cs.cmu.edu/afs/cs.cmu.edu/academic/class/15418-s26/www/). It goes further into architecture, such as cache coherence and interconnects.

**Extra GPU help:** El Hajj's [2021 lectures](https://www.youtube.com/playlist?list=PLRRuQYjFhpmubuwx-w8X964ofVkW1T8O4) follow the PMPP book. [GPU Puzzles](https://github.com/srush/GPU-Puzzles) is a short warm-up. For concurrency theory and memory models, use the free [perfbook](https://mirrors.edge.kernel.org/pub/linux/kernel/people/paulmck/perfbook/perfbook.html) by Paul McKenney.

### Why we added it

The 2020 guide covered some of this under computer architecture. That is no longer enough. Laptops have many cores, wide vector units, and a GPU, and a plain sequential program leaves most of that idle. GPU time is also a large cost for AI work, so slow code now has a visible bill.

### Why it matters from 2027 to 2032

The names will change: CUDA versions, new accelerators, new languages. The ideas will stay: locality, bandwidth, divergence, synchronization, and Amdahl's law. This subject also explains the kernels in subject 10.

**Study rule:** predict before you profile. Write down the speedup you expect and the limit you expect to hit: compute, memory bandwidth, latency, or synchronization. Then measure. Ask AI for ideas only after you can explain the gap between your prediction and the result. Never accept an AI speed claim without a benchmark and a correctness test on your machine.

### Checkpoints

**Minimum viable (25 to 40 hours):** the first eight or so CS149 lectures, assignment 1, and GPU Puzzles. You can:

- Explain why 8 threads gave you less than 8 times the speed.
- Speed up a loop with SIMD, and show where memory bandwidth stops the gains.
- Find a data race and fix it, without one lock around everything.

**Deep mastery (110 to 150 hours):** the CS149 lectures, assignments 1 and 3, and the core PMPP chapters. As a stretch, try the [kernel assignment](https://github.com/stanford-cs149/asst5-kernels). You can:

- Write a correct CUDA scan, reduction, and tiled matrix multiply.
- Use a roofline model to decide if a kernel is worth more work.
- Explain a GPU slowdown from profiler data: divergence, transfers, or memory access pattern.

---

## Suggested order

- 7 before 9. Single-machine storage and transactions make replication easier to follow.
- 9 before the harness project in 10. The harness reuses logs, retries, and idempotency.
- 12 beside 10. CS149 makes CS336 assignment 2 much easier.
- 11 at any time after operating systems. Do the minimum viable version early, because it changes how you review code.
- 8 at any time.

## Notes for the site copy

1. Three current course policies agree on one idea: do the core work yourself. CMU bans agents on the first two database projects. Stanford CS336 bans AI-written code in all assignments. MIT 6.566 [warns](https://css.csail.mit.edu/6.5660/2026/general.html) that you learn less from the labs if an AI assistant writes the code. This could support one site-wide rule.
2. DDIA appears in subject 9, but it also helps with subject 7. Say this once so readers do not buy two books on day one.
3. Subjects 10 and 12 may need rented GPUs. Add a cost note, with prices checked at publishing time.
4. Four of the six main books cost money: Database Internals, DDIA, Raschka, and PMPP. Crafting Interpreters and Security Engineering are free to read online.

## Evidence and limits

**What we checked.** We requested each URL with a browser user agent, followed redirects, and read the page title. A YouTube playlist can return 200 when it does not exist, so we also checked that each playlist had a real title. We sampled lecture videos. We did not watch every lecture or run any lab.

**Community evidence we read directly:**

| Topic | Thread | What it says |
| --- | --- | --- |
| Compilers | [2025 thread on two interpreter books](https://news.ycombinator.com/item?id=43727118) | Readers discuss both Crafting Interpreters and Thorsten Ball's books, and describe doing the former in other languages. |
| Compilers | [2024 comment](https://news.ycombinator.com/item?id=42007200) | Suggests Crafting Interpreters first, then Writing a C Compiler. This is the order we use. |
| Compilers | [2024 thread on CS 6120](https://news.ycombinator.com/item?id=39577878) | One person who finished the course online "highly" recommends it. |
| Distributed systems | [2025 comment](https://news.ycombinator.com/item?id=45827049) | Calls the MIT Raft lab and lectures great for learning. |
| Distributed systems | [2025 thread on DDIA, 2nd edition](https://news.ycombinator.com/item?id=45316520) | Simon Willison calls the first edition his favorite book about software architecture. |
| Distributed systems | [2026 comment](https://news.ycombinator.com/item?id=47395021) | An engineering leader still uses DDIA as a reference and owns the second edition. |
| AI systems | [2026 comment](https://news.ycombinator.com/item?id=48018371) | Recommends CS336 for depth, if you do the assignments. |
| AI systems | [CS336 opinion tracker](https://hackerapproved.com/p/cs336-language-modeling-from-scratch/) | Counts 11 recommendations, 1 mixed view, and no criticism on Hacker News from November 2025 to October 2026. Small sample, third-party count. |
| Security | [2024 thread on Ross Anderson](https://news.ycombinator.com/item?id=39889558) | Readers praise the book and link the lectures. |
| Security | [2023 comment](https://news.ycombinator.com/item?id=34539150) | Points to pwn.college and CS 161. The writer had not used pwn.college. |
| GPU | [2024 thread on GPU programming](https://news.ycombinator.com/item?id=38835813) | Recommends PMPP and El Hajj's 2021 lectures. |
| GPU | [2024 comment](https://news.ycombinator.com/item?id=40361011) | A former student loved CS149. |

**Limits:**

- **Reddit:** we could not read threads directly. Do not claim an r/compsci or r/ExperiencedDevs consensus from this file.
- **Databases:** we found no strong recent community thread for 15-445 or Database Internals. That choice rests on the course materials and our judgment.
- **Hours:** only the edX compilers figure comes from a source. The rest are estimates.
- **CMU database policies:** we read the Fall 2026 syllabus and FAQ through a search provider's copy, dated 9 December 2026, because the site was down.
- **PMPP, 5th edition:** the publisher page shows two 2026 dates, 27 February and 3 June. We cite only the year.

## Links that failed

Do not publish these until they pass a new check.

| URL | Result | Action |
| --- | --- | --- |
| `https://15445.courses.cs.cmu.edu/` (all terms tried) | Timed out from our network and from test nodes in several countries | Probably an outage. Recheck, then add as the main course link. |
| `https://15721.courses.cs.cmu.edu/spring2024/` | Same outage | Use the YouTube playlist. |
| `https://www.redbook.io/` | HTTPS fails, HTTP works | Use the HTTP link. |
| `https://www.oreilly.com/library/view/designing-data-intensive-applications/9781098119058/` | 403 to scripts. A search provider's copy shows the 2nd edition, 672 pages. | Probably fine in a browser. Check by hand, then use as the book link. |
| `https://mara.nl/atomics/` (Rust Atomics and Locks) | HTTPS failed, HTTP returned 500 | Good candidate for subject 12 if it comes back. |
| `https://www.edx.org/learn/compilers/stanford-university-compilers` | 404 | Replaced with the working edX link in subject 8. |
| `https://gfxcourses.stanford.edu/cs149/fall26` | 404 | Use Fall 2025. |
