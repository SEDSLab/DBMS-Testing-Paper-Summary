const papers = [
  {
    "id": "Cc13f3c29141cf6092b",
    "title": "OraclePlate: Detecting Logic Bugs in DBMSs via Cascaded Rewriting-Based Test Oracle Composition",
    "authors": [
      "Yuxiao Guo",
      "Dawei Li",
      "Qifan Liu",
      "Jie Liang",
      "Zhiyong Wu",
      "Chi Zhang",
      "Jingzhou Fu",
      "Jinhui Lai",
      "Wenqian Deng",
      "Yu Jiang",
      "Zhenyu Guan"
    ],
    "year": 2027,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Test Oracles"
    ],
    "doi": null,
    "url": "https://2027.sigmod.org/sigmod_papers.shtml#:~:text=OraclePlate%3A%20Detecting%20Logic%20Bugs%20in%20DBMSs%20via%20Cascaded%20Rewriting-Based%20Test%20Oracle%20Composition",
    "source": "https://2027.sigmod.org/sigmod_papers.shtml",
    "official": "https://2027.sigmod.org/sigmod_papers.shtml#:~:text=OraclePlate%3A%20Detecting%20Logic%20Bugs%20in%20DBMSs%20via%20Cascaded%20Rewriting-Based%20Test%20Oracle%20Composition",
    "accepted": true
  },
  {
    "id": "Cdd1d94d43cc78ea14d",
    "title": "State-Induced Approximate Metamorphic Testing for Detecting Logical Bugs in DBMSs",
    "authors": [
      "LI LIN",
      "Yaorui Fei",
      "Lingfeng Bao",
      "Rongxin Wu",
      "Dongxiang Zhang"
    ],
    "year": 2027,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Metamorphic Testing"
    ],
    "doi": null,
    "url": "https://icde2027.github.io/accepted-papers.html#:~:text=State-Induced%20Approximate%20Metamorphic%20Testing%20for%20Detecting%20Logical%20Bugs%20in%20DBMSs",
    "source": "https://icde2027.github.io/accepted-papers.html",
    "official": "https://icde2027.github.io/accepted-papers.html#:~:text=State-Induced%20Approximate%20Metamorphic%20Testing%20for%20Detecting%20Logical%20Bugs%20in%20DBMSs",
    "accepted": true,
    "abstract": "DBMS correctness depends not only on individual SQL queries, but also on the proper maintenance of database states, including schemas, data instances, and metadata. Incorrect handling of such state can cause state-related logical bugs, which silently produce wrong query results or inconsistent state changes. Existing DBMS testing techniques mainly transform queries over fixed states or check equivalence between transformed states, limiting their ability to expose bugs caused by schema-data interactions, constraint handling, data distributions, and optimizer behavior. In this paper, we propose State-Induced Approximate Metamorphic Testing, a new paradigm that induces approximate metamorphic relations through structured database-state transformations. We implement SchemaMorph, which constructs related states via tuple-based and admissibility-based mutations, executes relation-preserving DQL/DML observations, and checks whether the observed outcomes preserve the induced approximation relations. Evaluated on five widely used DBMSs, SchemaMorph reports 21 previously unknown state-related logical bugs, all of which have been confirmed.",
    "abstractSource": "https://matafeiyanll.github.io/paper/icde27.pdf"
  },
  {
    "id": "Dc3c41bb86667293d92",
    "title": "A High-Performance Black-Box Bug-Finding Tool for Database Isolation Levels",
    "authors": [
      "Siyang Weng",
      "Keqiang Li",
      "Zirui Hu",
      "Lyu Ni",
      "Chengcheng Yang",
      "Rong Zhang",
      "Peng Cai",
      "Xuan Zhou",
      "Weining Qian",
      "Jianquan Leng"
    ],
    "year": 2026,
    "venue": "TKDE",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1109/TKDE.2026.3676641",
    "url": "https://doi.org/10.1109/TKDE.2026.3676641",
    "source": "https://dblp.org/rec/journals/tkde/WengLHNYZCZQL26",
    "abstract": "Isolation Levels (IL) act as correct contracts between applications and database management systems (DBMSs). The complex code logic and concurrent interactions among transactions make it a hard problem to expose violations of various ILs stated by DBMSs. With the recent proliferation of new DBMSs, especially the cloud ones, there is an urgent demand for a general way to detect bugs violating various ILs. The core challenges come from the requirements of: (a) lightweight (verifying without modifying the application logic in workloads and the source code of DBMSs), (b) generality (verifying various ILs), and (c) efficiency (performing efficient verification on a long running workload). To this end, we propose a powerful and practical bug-finding toolLeopard. For lightweight, we propose to infer transaction dependencies based on the time intervals of operations collected from the client-side, without modifying the source code of DBMSs. For generality, based on a thorough analysis of existing concurrency control protocols, we summarize and abstract four mechanisms which can implement ILs in all commercial DBMSs we have investigated. For efficiency, we design atwo-level pipelineto organize and sort massive time intervals in a time and memory conservative way; we propose amechanism-mirrored verificationto simulate the concurrency control protocols implemented in DBMSs for high throughputs; From experimental results,Leopardoutperforms existing methodsCobraandElle. In practice,Leopardhas a superpower to verify various ILs on any workload running on all commercial DBMSs. Moreover, it has successfully discovered 49 bugs that cannot be found by other existing methods.",
    "abstractSource": "https://openalex.org/W7140109340"
  },
  {
    "id": "W7165664897",
    "title": "A Set-Theoretic Approach to Detecting Logic Bugs in DBMS Inner Join Optimizations",
    "authors": [
      "Ce Lyu",
      "Changzheng Wei",
      "Yanhao Wang",
      "Jie Liang",
      "L C-C Lin",
      "Hanghang Wu",
      "Minghao Zhao",
      "Ying Yan",
      "Aoying Zhou"
    ],
    "year": 2026,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Join Optimizer"
    ],
    "doi": "https://doi.org/10.1109/icde65706.2026.00224",
    "url": "https://doi.org/10.1109/icde65706.2026.00224",
    "source": "https://openalex.org/W7165664897",
    "official": "https://icde2026.github.io/accepted-papers.html#:~:text=A%20Set-Theoretic%20Approach%20to%20Detecting%20Logic%20Bugs%20in%20DBMS%20Inner%20Join%20Optimizations",
    "arxiv": "https://arxiv.org/abs/2606.23294",
    "abstract": "The query optimizer is a fundamental component of database management systems that determines the most efficient execution strategy for a given query by evaluating alternative query plans. Among its tasks, join optimization plays a central role, as the order of joins in multi-table queries can significantly affect execution performance. However, due to the inherent complexity of join optimization, logical bugs are inevitable and often difficult to detect. While existing fuzzing tools have shown notable success in uncovering crash- and performance-related errors, effectively identifying logical bugs -- cases in which the system produces incorrect query results -- remains largely unresolved. In this paper, we propose a metamorphic testing approach to detect DBMS bugs related to INNER JOIN optimization through the lens of set theory. For each testing case, equivalent queries are generated based on a basic set operation -- intersection -- and three semantics-preserving transformation rules, i.e., symmetric join transformation, asymmetric difference transformation, and symmetric difference transformation, are introduced. These rules rewrite a simple NATURAL/INNER JOIN query into a more complex, yet semantically equivalent, form. We implement this design in JoinEquiv, which serves as a testing oracle to systematically uncover logical inconsistencies in DBMS query processing by comparing the results of original and transformed queries. Using JoinEquiv, we uncovered 29 previously unknown issues in mainstream DBMSs (MySQL, TiDB, DuckDB, and Percona), and 27 of them were officially confirmed. JoinEquiv reveals deep logical flaws in DBMS optimizers and executors, underscoring its value in enhancing DBMS robustness.",
    "abstractSource": "https://arxiv.org/abs/2606.23294"
  },
  {
    "id": "C286b431c245f5623d4",
    "title": "Accio: Detecting Privilege Escalation Vulnerabilities in DBMSs via Minimum Privilege Set Calculation",
    "authors": [
      "Jingzhou Fu",
      "Zongrui Peng",
      "Jie Liang",
      "Zhiyong Wu",
      "Chi Zhang",
      "Yu Jiang"
    ],
    "year": 2026,
    "venue": "CCS",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Access Control",
      "Security"
    ],
    "doi": null,
    "url": "https://www.sigsac.org/ccs/CCS2026/program/accepted-papers.html#:~:text=Accio%3A%20Detecting%20Privilege%20Escalation%20Vulnerabilities%20in%20DBMSs%20via%20Minimum%20Privilege%20Set%20Calculation",
    "source": "https://www.sigsac.org/ccs/CCS2026/program/accepted-papers.html",
    "official": "https://www.sigsac.org/ccs/CCS2026/program/accepted-papers.html#:~:text=Accio%3A%20Detecting%20Privilege%20Escalation%20Vulnerabilities%20in%20DBMSs%20via%20Minimum%20Privilege%20Set%20Calculation",
    "accepted": true
  },
  {
    "id": "W7166742718",
    "title": "ACME: Automated Clause Mapping Engine for Testing Emerging Database Systems",
    "authors": [
      "Yuancheng Jiang",
      "Jianing Wang",
      "Chuqi Zhang",
      "Roland H. C. Yap",
      "Zhenkai Liang",
      "Manuel Rigger"
    ],
    "year": 2026,
    "venue": "FSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Emerging DB",
      "Clause Mapping"
    ],
    "doi": "https://doi.org/10.1145/3797134",
    "url": "https://doi.org/10.1145/3797134",
    "source": "https://openalex.org/W7166742718",
    "official": "https://conf.researchr.org/track/fse-2026/fse-2026-research-papers#:~:text=ACME%3A%20Automated%20Clause%20Mapping%20Engine%20for%20Testing%20Emerging%20Database%20Systems",
    "abstract": "A growing number of emerging database management systems, such as time-series and streaming database systems, have been developed to support specialized workloads with enhanced performance and functionality. However, these systems are often less mature than traditional relational database systems, making them more prone to logic bugs and internal errors affecting correctness and reliability. To address this, we propose an enhanced differential testing framework designed for emerging SQL-like database systems. Our key insight is that many of these systems are conceptually extensions of relational database systems, allowing us to uncover bugs by comparing query results with those from more robust and mature relational database systems. To bridge the differences in syntax and semantics between emerging and relational database systems, we leverage Large Language Models (LLMs) to make differential testing more effective by discovering clause mappings that translate system-specific features in emerging database systems into equivalent SQL expressions. Our approach proceeds in three steps: (i) analyzing the syntax and semantics of queries with runtime errors to reason on clause mappings using LLMs; (ii) validating the generated clause mappings by executing test queries and re-prompting upon validation failures; and (iii) generating semantically equivalent, yet syntactically diverse queries to broaden the coverage of differential testing. We implemented this approach in a tool called ACME and applied it to four widely used emerging database systems, uncovering 59 previously unknown bugs, including 17 logic bugs and 42 internal errors. Of these, 52 have been fixed and 5 confirmed by vendors. Our evaluation demonstrates that ACME enhances LLM reliability through query validation. Furthermore, the evaluation shows the effectiveness of differential testing even when using local models or a limited online token budget. Our results demonstrate the practicality and effectiveness of ACME in improving the robustness and accuracy of emerging database systems through scalable, LLM-assisted differential testing.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3797134"
  },
  {
    "id": "D16694b181d4f1502d2",
    "title": "Agentic Evolution of SQL Test Generators",
    "authors": [
      "Suyang Zhong",
      "Manuel Rigger"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "LLM",
      "Test Generation",
      "Gungnir"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2610.14161",
    "url": "https://arxiv.org/abs/2610.14161",
    "source": "https://dblp.org/rec/journals/corr/abs-2610-14161",
    "abstract": "Automated testing has uncovered many logic bugs in Database Management Systems (DBMSs). Existing tools are typically limited to a few SQL dialects and a subset of these dialects' features. Coding agents based on Large Language Models (LLMs) could encode the semantics of additional SQL features into reusable test generators, requiring no additional LLM calls during testing and thus enabling high efficiency and low cost. However, a key challenge is validating the added capabilities in the presence of potential hallucinations. In this paper, we propose Gungnir, an approach for evolving DBMS test generators using coding agents. Our core mechanism is witness replay: the coding agent provides a generation witness recording the database setup and semantic choices needed to generate a target statement. A validator replays these choices through the modified generator and checks that it reproduces the target statement. Historical witnesses serve as regression tests for subsequent modifications. We evaluated Gungnir on SQLite, DuckDB, and PostgreSQL and found 44 bugs confirmed by developers, of which 34 have been fixed. Beyond DBMSs, witness replay could generalize to other systems to guide agents in extending test generators.",
    "abstractSource": "https://arxiv.org/abs/2610.14161"
  },
  {
    "id": "W4415030198",
    "title": "Automated Database Testing via LLM-Synthesized SQL Features",
    "authors": [
      "Shian Zhong",
      "Manuel Rigger"
    ],
    "year": 2026,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "LLM",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.1145/3837097",
    "url": "https://doi.org/10.1145/3837097",
    "source": "https://openalex.org/W4415030198",
    "official": "https://2027.sigmod.org/sigmod_papers.shtml#:~:text=Automated%20Database%20Testing%20via%20LLM-Synthesized%20SQL%20Features",
    "abstract": "Database Management Systems (DBMSs) have been tested by various automated testing approaches. Many of them generate pairs of equivalent queries to identify bugs that cause DBMSs to compute incorrect results, and have found hundreds of bugs in mature, widely used DBMSs. Most such approaches are based on manually written SQL generators; however, their bug-finding capabilities remain constrained by the limited set of SQL features supported by the generators. In this work, we propose ShQveL, an approach that augments existing SQL test-case generators by leveraging Large Language Models (LLMs) to synthesize SQL fragments. Our key idea is to systematically incorporate SQL features gained through automated interactions with LLMs into the SQL generators, increasing the features covered while efficiently generating test cases. Specifically, ShQveL uses SQL sketches---SQL statements with incomplete code segments that LLMs fill---to integrate LLM-generated content into the generator. We evaluated ShQveL on 5 DBMSs and discovered 55 unique and previously unknown bugs, 50 of which were promptly fixed after our reports.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3837097"
  },
  {
    "id": "W4415316685",
    "title": "Automated Discovery of Test Oracles for Database Management Systems Using LLMs",
    "authors": [
      "Qiuyang Mang",
      "Runyuan He",
      "Shian Zhong",
      "Xiaoxuan Liu",
      "Huanchen Zhang",
      "Alvin Cheung"
    ],
    "year": 2026,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "LLM",
      "Test Oracles"
    ],
    "doi": "https://doi.org/10.1145/3802017",
    "url": "https://doi.org/10.1145/3802017",
    "source": "https://openalex.org/W4415316685",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=Automated%20Discovery%20of%20Test%20Oracles%20for%20Database%20Management%20Systems%20Using%20LLMs",
    "arxiv": "https://arxiv.org/abs/2510.06663",
    "abstract": "Since 2020, automated testing for Database Management Systems (DBMSs) has flourished, uncovering hundreds of bugs in widely-used systems. A cornerstone of these techniques is test oracle , which typically implements a mechanism to generate equivalent query pairs, and subsequently runs the pair and identifies bugs by checking the consistency of their results. While running these oracles can be automated, designing the mechanism to generate equivalent queries remains a fundamentally manual endeavor. This paper explores the use of large language models (LLMs) to automate the discovery of equivalent queries in the design of test oracles, addressing a long-standing bottleneck towards fully automated DBMS testing. Although LLMs demonstrate impressive creativity, they are prone to hallucinations that can produce numerous false positive bug reports. Furthermore, their high monetary cost and latency mean that LLM invocations should be limited to ensure that bug detection is efficient and economical. To this end, we introduce Argus, a novel framework built upon the core concept of the Constrained Abstract Query —a SQL skeleton containing placeholders and their associated instantiation conditions, e.g., the placeholder must be filled by a Boolean column. Argus uses LLMs to generate pairs of these skeletons, with their equivalence formally proven using a SQL equivalence solver to ensure soundness. After that, the placeholders in the verified skeletons are instantiated with concrete, reusable SQL snippets that are also synthesized by LLMs to produce complex test cases. We have implemented Argus and evaluated it on five extensively tested DBMSs, discovering 41 previously unknown bugs, 36 of which are logic bugs, with 36 confirmed and 27 already fixed by the developers. The artifacts for Argus are available at https://github.com/joyemang33/Argus",
    "abstractSource": "https://api.crossref.org/works/10.1145/3802017"
  },
  {
    "id": "D977b5151b1a95dc571",
    "title": "Beacon: Detecting Broken Access Control Vulnerabilities in DBMSs via System Catalog Consistency Validation",
    "authors": [
      "Zongrui Peng",
      "Jingzhou Fu",
      "Zhiyong Wu",
      "Jie Liang",
      "Xiangdong Huang",
      "Dalong Shi",
      "Yu Jiang"
    ],
    "year": 2026,
    "venue": "OOPSLA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Access Control",
      "Security"
    ],
    "doi": "https://doi.org/10.1145/3798232",
    "url": "https://doi.org/10.1145/3798232",
    "source": "https://dblp.org/rec/journals/pacmpl/PengFWLHSJ26",
    "official": "https://conf.researchr.org/track/splash-2026/oopsla-2026#:~:text=Beacon%3A%20Detecting%20Broken%20Access%20Control%20Vulnerabilities%20in%20DBMSs%20via%20System%20Catalog%20Consistency%20Validation",
    "abstract": "Access control in DBMSs is critical for ensuring data security and integrity. However, the increasing complexity of its implementation often introduces broken access control (BAC) vulnerabilities. These vulnerabilities can lead to severe consequences, including privilege escalation, unauthorized data access, or even full compromise of the DBMS. Existing manual testing for BAC vulnerabilities is time-consuming and incomplete. Automated methods like static analysis also struggle in DBMSs, as static rules are difficult to apply to multi-level and dynamically changing privileges. In this paper, we propose Beacon , which detects BAC vulnerabilities by validating the consistency between SQL operations and system catalogs. Our key insight is that the visibility of objects in the system catalogs is consistent with the user’s access control: if an object is invisible to a user in the system catalogs, the user should not have any access privileges on that. Any inconsistency suggests that a user is exceeding their privileges, indicating a potential BAC vulnerability.We used Beacon to test eight popular DBMSs (e.g., MySQL and MariaDB), uncovering 39 previously unknown BAC vulnerabilities. Among them, 19 result in privilege escalation, and 20 lead to unauthorized information disclosure. Moreover, 7 of them have existed in DBMSs for more than 6 years, with the longest-persisting one lasting 13 years. DBMS vendors took these issues seriously and have already confirmed all of these vulnerabilities. Many vendors provided positive feedback, recognizing the importance of addressing these vulnerabilities. For instance, OceanBase awarded bounties for reported vulnerabilities, underscoring Beacon ’s role in improving DBMS access control.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3798232"
  },
  {
    "id": "De2e424192e852c3148",
    "title": "Bounded, Indeterminate, or a Bug: A Condition-Aware Oracle for Differential Testing of SQL Aggregates",
    "authors": [
      "Madhulatha Mandarapu",
      "Sandeep Kunkunuru"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Differential Testing",
      "Test Oracles",
      "SQL"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2609.00381",
    "url": "https://arxiv.org/abs/2609.00381",
    "source": "https://dblp.org/rec/journals/corr/abs-2609-00381",
    "abstract": "Differential database testing compares results across engines and calls a discrepancy a bug. For floating-point aggregates this is unsound: engines legitimately disagree because floating-point arithmetic is not associative. Practice patches this with an epsilon; the leading oracles avoid floating point entirely. We give the oracle this practice lacks, and show its decisive quantity is not the query but the engine's algorithm. Ground truth is the exact rational value of the stored doubles -- arithmetic, not another engine -- and each discrepancy is classified exact, bounded, or indeterminate. The relative error of an aggregate f under an algorithm A obeys rel_err <= C_A(n,u) * kappa_f^p, so the testability boundary, beyond which no oracle can separate a bug from rounding, is kappa*_{f,A} = (1/C_A)^{1/p}. SUM and AVG are the linear case p=1; variance is p=2 for the one-pass algorithm and p=1 for Welford. Across eight engines in four classes the measured exponent recovers each algorithm, and ClickHouse is the lone one-pass engine (p=2.05); engine-wide, it returns zero standard deviation, NaN correlation and wrong-sign regression, while every other engine stays exact and the vendor ships the Welford fix. Its variance is untestable at a condition number 10^6 below SUM's, which ordinary storage conventions (epoch-nanosecond timestamps, tight sensors) cross -- there ClickHouse errs by 2100%. A randomised hunt of 360 tests finds zero anomalies, evidence the oracle is sound. Code and data are public.",
    "abstractSource": "https://arxiv.org/abs/2609.00381"
  },
  {
    "id": "D9e722a8d1300b4d947",
    "title": "Bringing Order to Practical Validation of Database Isolation Levels",
    "authors": [
      "Jack Clark",
      "Manuel Rigger",
      "John Wickerson",
      "Alastair F. Donaldson"
    ],
    "year": 2026,
    "venue": "TOCS",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1145/3797871",
    "url": "https://doi.org/10.1145/3797871",
    "source": "https://dblp.org/rec/journals/tocs/ClarkRWD26",
    "abstract": "Transactions are a key feature of database systems and isolation levels specify the behavior of concurrently executing transactions. Ensuring the correctness of isolation levels is crucial. Recently, many isolation anomalies have been found in production database systems. Checkers can be used to validate that a particular execution history conforms to a desired isolation level. However, state-of-the-art checkers cannot handle predicate operations, which are both common in real-world workloads and essential for distinguishing between the repeatable read and serializable isolation levels. In this work, we address this issue by proposing two techniques for efficient white-box checking. Our key idea is to use information, that is, easily provided by database systems to efficiently check the isolation level of a given execution history. We present the version certificate recovery technique and its associated checker Emme . Version certificate recovery is a method of recovering the version order and each operation’s version set from the database system under test. To minimise execution time, we also propose the expected serialization order technique, along with its associated checker Enne , which obviates the need to define and recover a version certificate for many serializable concurrency control protocols. We have implemented version certificate recovery for three widely used database systems—PostgreSQL, CockroachDB, and TiDB. We demonstrate that Emme is 1.2–3.6× faster than Elle, a state-of-the-art checker. When paired with the expected serialization order technique, Enne obtains a further speedup of 34–430× when checking execution histories containing predicate operations. We show that our approaches can identify invalid execution histories that cannot be detected by Elle and also show that they can find realistic bugs purposely introduced by an engineer. Finally, we create a new checker, King Cobra , by modifying Cobra, an existing black-box checker, in order to conduct an ablation study to evaluate how the performance of a black-box checker changes when provided with varying degrees of ordering information. By doing so, we highlight the fundamental role that ordering information plays in the execution time of an isolation level checker and explore the limits that this places on a truly black-box checker.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3797871"
  },
  {
    "id": "W7151033965",
    "title": "BugForge: Constructing and Utilizing DBMS Bug Repository to Enhance DBMS Testing",
    "authors": [
      "Dawei Li",
      "Qifan Liu",
      "Yuxiao Guo",
      "Jie Liang",
      "Zhiyong Wu",
      "Chi Zhang",
      "Jingzhou Fu",
      "Haogang Mao",
      "Zhenyu Guan",
      "Yu Jiang"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "LLM",
      "Bug Repository"
    ],
    "doi": "https://doi.org/10.48550/arxiv.2604.03024",
    "url": "https://arxiv.org/abs/2604.03024",
    "source": "https://openalex.org/W7151033965",
    "abstract": "DBMSs are complex systems prone to bugs that may lead to system failures or compromise data integrity. Establishing unified DBMS bug repositories is crucial for systematically organizing bug-related data, enabling code improvement, and supporting automated testing. In particular, bug reports often contain valuable test inputs and bug-triggering clues that help explore rare execution paths and expose critical buggy behavior, thereby guiding automated DBMS testing. However, the heterogeneity of bug reports, along with their incomplete or inaccurate content, makes it challenging to build unified repositories and convert them into high-quality test cases. In this paper, we propose BugForge, a framework that constructs standardized DBMS bug repositories and leverages them to generate high-quality test cases to enhance DBMS testing. Specifically, BugForge progressively collects bug reports, then employs syntax-aware processing and input-adaptive raw PoC extraction to construct a DBMS bug repository. The repository stores structured bug-related data, including bug metadata and raw PoCs that entail potential bug-triggering semantics. These data are further refined into high-quality test cases through semantic-guided adaptation, thereby enabling enhanced DBMS testing methods, including DBMS fuzzing, regression testing, and cross-DBMS bug discovery. We implemented BugForge for PostgreSQL, MySQL, MariaDB, and MonetDB, totally integrated 37,632 bug reports spanning up to 28 years. Based on the repository, BugForge uncovered 35 previously unknown bugs with 22 confirmed by developers, demonstrating the value of constructing and utilizing bug repositories for DBMS testing.",
    "abstractSource": "https://arxiv.org/abs/2604.03024"
  },
  {
    "id": "D242e77fce23c44fd8d",
    "title": "DBcover: A White-box SQL Test Generation Framework for Coverage Improvement",
    "authors": [
      "Yankai Rong",
      "Shuang Liu",
      "Jinhao Dong",
      "Qiang Yin",
      "Wei Lu",
      "Jianhua Wang",
      "Xiaoyong Du"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Test Generation",
      "Coverage"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2608.25573",
    "url": "https://arxiv.org/abs/2608.25573",
    "source": "https://dblp.org/rec/journals/corr/abs-2608-25573",
    "abstract": "Relational Database Management Systems (RDBMSs) are the backbone of modern data-intensive applications, making reliability and robustness critical. However, achieving high coverage in RDBMS testing remains challenging because of large codebases and complex execution logic. Traditional fuzzing relies on random SQL generation and cannot capture the correspondence between SQL inputs and internal execution paths, while symbolic execution suffers from prohibitive cost and scalability limitations. We propose DBcover, an LLM-driven white-box SQL test generation framework based on contextual reasoning. DBcover uses lightweight dynamic analysis to extract SQL-to-path correspondence and call graphs as global context, and collects source-level information around target functions as local context. These contexts are organized in a unified knowledge graph for efficient retrieval and reuse. DBcover then performs two-phase test generation: it first selects a semantically relevant seed whose execution path is close to the uncovered target, and then guides the LLM with global and local context to generate SQL test cases that trigger previously uncovered code regions. Experiments show that DBcover achieves 80.1% and 82.3% coverage on PostgreSQL and MySQL, and is also effective on the enterprise RDBMS KingbaseES, demonstrating its practical applicability to closed-source systems.",
    "abstractSource": "https://arxiv.org/abs/2608.25573"
  },
  {
    "id": "D25e5b847250e1df713",
    "title": "DBugScribe: Automatic Database Bug Reproduction from Community Reports",
    "authors": [
      "Suyang Zhong",
      "Mo Sha",
      "Sheng Wang",
      "Fangyuan Zhou",
      "Feifei Li",
      "Kian-Lee Tan"
    ],
    "year": 2026,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Bug Reproduction"
    ],
    "doi": "https://doi.org/10.1145/3802034",
    "url": "https://doi.org/10.1145/3802034",
    "source": "https://dblp.org/rec/journals/pacmmod/ZhongSWZLT26",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=DBugScribe%3A%20Automatic%20Database%20Bug%20Reproduction%20from%20Community%20Reports",
    "abstract": "Major Database Management Systems (DBMSs) like MySQL field a high volume of bug reports daily. Yet, reproducing database bugs from natural language reports demands substantial developer effort due to manual interpretation and trial-and-error reconstruction. Database bugs are particularly challenging because they involve reconstructing multi-dimensional states that encompass configurations, schemas, data, queries, and validation oracles, while coping with natural language ambiguity. Existing automated bug reproduction techniques, designed for stateless functional testing, cannot address the stateful, multi-dimensional nature of database bugs. We present DBugScribe, the first framework specifically designed to automatically synthesize validated, executable, and structured reproduction scenarios for database bugs directly from users' natural language bug reports. At its core, DBugScribe introduces a domain-specific language (DSL) with formal semantics to represent bug scenarios as composable specifications. A novel hybrid synthesis approach integrates LLM-based information extraction with rule-based validation and self-refinement. Evaluated on 218 confirmed bug reports from eight recent DBMS testing tools covering MySQL, TiDB, and MariaDB, DBugScribe achieves 72.9% reproduction success. In our setup, DBugScribe can synthesize and execute a reproduction scenario within minutes per report. Beyond immediate reproduction, DBugScribe aggregates validated scenarios into a structured knowledge base that enables systematic bug analysis and cross-DBMS bug detection. This work transforms database bug reproduction from a manual, ad-hoc process into an automated and principled discipline, advancing both software engineering practice and database reliability research.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3802034"
  },
  {
    "id": "Dfecda03daf05a9dfef",
    "title": "Detecting Data-Type-Related Logic Bugs in Relational DBMSs via Compatible Database Construction",
    "authors": [
      "Jiansen Song",
      "Wensheng Dou",
      "Yingying Zheng",
      "Yu Gao",
      "Quanqing Xu",
      "Ziyu Cui",
      "Xudong Xie",
      "Hongtao Zhou",
      "Jiaying Zhou",
      "Jun Wei",
      "Wei Wang"
    ],
    "year": 2026,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs"
    ],
    "doi": null,
    "url": "https://www.vldb.org/pvldb/vol19/p3440-song.pdf",
    "source": "https://dblp.org/rec/journals/pvldb/SongDZGXCXZZWW26",
    "official": "https://www.vldb.org/pvldb/vol19/p3440-song.pdf",
    "abstract": "Relational Database Management Systems (DBMSs) serve as foundational systems for data storage and management, supporting a rich variety of data types to specify storage formats and value ranges. These data types play a critical role in both data storage and computation. However, complex data computation operations (e.g., explicit and implicit data type conversions) can introduce data-type-related logic bugs (TypeBugs for brevity). Specifically, TypeBugs can cause SELECT statements to return incorrect query results, which can easily be overlooked by DBMS developers. Unfortunately, existing DBMS testing approaches do not examine data type conversions, rendering them ineffective at detecting TypeBugs. We observe that database columns with different data types (e.g., INT and BIGINT) can store identical data values within specific value ranges, and executing identical SQL operations on these database columns should produce consistent results. Inspired by this observation, we propose TypeCheck, a novel testing approach for effectively detecting TypeBugs in relational DBMSs. We first identify storage-compatible data types 𝒯 that can preserve identical data values and operation-oriented type compatibility rules opRules that define SQL operations producing consistent results when applied to different data types. Using 𝒯 and opRules, we construct type-compatible databases and execute identical type-compatible SELECT statements on them. When these SELECT statements yield divergent execution results, we detect a TypeBug. We evaluate TypeCheck on six widely used relational DBMSs, and have detected 37 TypeBugs, of which 34 have been confirmed as previously unknown bugs.",
    "abstractSource": "https://www.vldb.org/pvldb/vol19/p3440-song.pdf"
  },
  {
    "id": "D9dfbc73d87e55dd2ae",
    "title": "Detecting DBMS Bugs by Constructing Equivalent Representations of Intermediate Query Results",
    "authors": [
      "Xiaoxu Niu",
      "Gong Chen",
      "Jinfu Chen",
      "Xiaoyuan Xie"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Logic Bugs",
      "Metamorphic Testing"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2608.30385",
    "url": "https://arxiv.org/abs/2608.30385",
    "source": "https://dblp.org/rec/journals/corr/abs-2608-30385",
    "abstract": "Database Management Systems (DBMSs) support multiple SQL mechanisms for representing intermediate query results, including VIEWs, Common Table Expressions (CTEs), and Temporary Tables (TEMPTs). When these mechanisms are used to represent the same intermediate query result, the corresponding queries are expected to produce consistent results. However, we observe that such queries can return inconsistent results, indicating potential DBMS logic bugs. Existing approaches for detecting DBMS logic bugs have never explored result consistency across such equivalent representations. In this paper, we propose ERIQ, a novel testing approach for detecting DBMS logic bugs from the perspective of checking result consistency across Equivalent Representations of Intermediate Query Results. ERIQ constructs SQL variants using a VIEW, a CTE, or a TEMPT to represent the same intermediate query result, executes these variants, and compares their returned results. We evaluated ERIQ on four widely used open-source DBMSs: MySQL, MariaDB, Percona, and OceanBase. In total, ERIQ detected 64 bugs, 63 of which were confirmed by developers, and two have been fixed. Among the confirmed bugs, 54 were unique and previously unknown logic bugs, and one was a documentation issue.",
    "abstractSource": "https://arxiv.org/abs/2608.30385"
  },
  {
    "id": "W7161596194",
    "title": "Detecting Join Bugs in Database Engines via Join Implication Reasoning",
    "authors": [
      "Zhaokun Xiang",
      "Shian Zhong",
      "Manuel Rigger"
    ],
    "year": 2026,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Join Optimizer"
    ],
    "doi": "https://doi.org/10.1145/3802036",
    "url": "https://doi.org/10.1145/3802036",
    "source": "https://openalex.org/W7161596194",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=Detecting%20Join%20Bugs%20in%20Database%20Engines%20via%20Join%20Implication%20Reasoning",
    "abstract": "Join is a fundamental operation in relational database management systems (RDBMSs), as it embodies core relational expressiveness of SQL, enabling users to query and analyze data across multiple tables. While approaches have been proposed specifically to find join bugs in RDBMSs, they are affected by scalability limitations. In this paper, we propose a novel, general, and effective technique for finding join logic bugs across all common join types, under arbitrary join predicates, and on join-supported RDBMSs, called Join Implication Reasoning (JIR). Our core insight is that the execution results of one or more join types allow us to infer the oracle of a semantic-related target join type. As an illustration, the execution results of Inner Join and Anti Join can be combined to infer the expected result of Left Join performed over the same left-hand side and right-hand side under the same join predicate. JIR validates joins by exploiting the join semantics of each individual DBMS itself for reasoning, and finds join logic bugs if the execution result of the target join fails to match the inferred oracle. We realized our approach and evaluated it on 11 extensively tested DBMSs: SQLite, MySQL, CockroachDB, ClickHouse, DuckDB, TiDB, MonetDB, Umbra, Dolt, CrateDB and PostgreSQL. Overall, JIR found 100 unique, previously unknown join bugs, of which 91 were fixed and 9 were verified by DBMS vendors, with 69 being join logic bugs. We expect that the generality and practicality of our approach will make it widely adoptable for understanding and testing Join.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3802036"
  },
  {
    "id": "W7160606603",
    "title": "Dinkel: State-Aware and Granular Framework for Validating Graph Databases",
    "authors": [
      "Celine Wüst",
      "Zuming Jiang",
      "Zhendong Su"
    ],
    "year": 2026,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.14778/3797919.3797928",
    "url": "https://doi.org/10.14778/3797919.3797928",
    "source": "https://openalex.org/W7160606603",
    "official": "https://www.vldb.org/pvldb/vol19/p1198-jiang.pdf",
    "abstract": "Graph database management systems (GDBMSs) have been powering many data-driven applications. To ensure GDBMS reliability, several testing approaches have been proposed. However, they all suffer from two key limitations: (1) insufficient support for generating complex and valid queries to exercise deep GDBMS code, and (2) lack of general oracles to validate the execution correctness of arbitrary queries. In this paper, we propose a novel and practical approach, Dinkel, for thoroughly testing GDBMSs. Our approach consists of two core techniques. First, to generate complex and valid queries, we model two kinds of graph state, query context and graph schema , to describe the Cypher variables and the manipulated graph labels and properties. We generate queries clause-by-clause, and modify the graph states on the fly to ensure each clause references the correct state information. Second, to generally validate query results, we introduce two fine-grained query transformations: clause-level and expression-level transformations. These transformations can operate on arbitrary queries while preserving their semantics. Dinkel validates GDBMSs by checking whether the transformed query produces the same results as the original. We evaluated Dinkel on three well-known GDBMSs. In total, we found 127 bugs, among which 113 were confirmed, 84 were fixed, and 33 were logic bugs. Compared to existing approaches, Dinkel can cover over 70% more code and find substantially more bugs within a 48-hour testing campaign. We expect Dinkel's powerful bug detection to lay a practical foundation for GDBMS testing.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3797919.3797928"
  },
  {
    "id": "W7213519714",
    "title": "Distribution-Aware Distributed Database Testing",
    "authors": [
      "Zhou Zhou",
      "Si Liu",
      "Hengfeng Wei",
      "Min Zhang"
    ],
    "year": 2026,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Distributed DB",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.14778/3849423.3849431",
    "url": "https://doi.org/10.14778/3849423.3849431",
    "source": "https://openalex.org/W7213519714",
    "official": "https://www.vldb.org/pvldb/vol20/p163-liu.pdf",
    "abstract": "Distributed database management systems (DDBMSs) introduce new challenges for assessing their reliability due to distribution-specific characteristics that affect query execution and optimization. Existing testing approaches, largely designed for centralized DBMSs, often fail to explore diverse distributed execution behaviors and suffer from low executability of generated test queries, thereby limiting their effectiveness in bug detection. We propose DAT (Distribution-Aware Testing), a novel automated approach for detecting query-processing bugs related to distribution strategies and distributed optimizations in DDBMSs, by systematically leveraging distribution-aware information throughout the testing pipeline. DAT builds on a set of techniques that capture diverse combinations of logical schemas and data distribution strategies, and performs guided query mutation to trigger a wide range of distributed query execution behaviors and optimizations, while improving query executability via historical feedback. We implement our approach in a tool, DistRanger, and evaluate it on four widely used production DDBMSs. It uncovers 31 previously unknown bugs (21 confirmed and 15 fixed to date), including 23 related to distributed query processing and optimization, and outperforms state-of-the-art testers.",
    "abstractSource": "https://www.vldb.org/pvldb/vol20/p163-liu.pdf"
  },
  {
    "id": "Dd874030ea3efc3c27e",
    "title": "Effective Bug Detection in Graph Database Engines: An LLM-Based Approach",
    "authors": [
      "Jiayi Wu",
      "Zhengyu Wu",
      "Xunkai Li",
      "Rong-Hua Li",
      "Hongchao Qin",
      "Guoren Wang"
    ],
    "year": 2026,
    "venue": "TKDE",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "LLM",
      "Graph DB"
    ],
    "doi": "https://doi.org/10.1109/TKDE.2026.3656491",
    "url": "https://doi.org/10.1109/TKDE.2026.3656491",
    "source": "https://dblp.org/rec/journals/tkde/WuWLLQW26",
    "arxiv": "https://arxiv.org/abs/2402.00292",
    "abstract": "Graph database engines play a pivotal role in efficiently storing and managing graph data across various domains, including bioinformatics, knowledge graphs, and recommender systems. Ensuring data accuracy within graph database engines is paramount, as inaccuracies can yield unreliable analytical outcomes. Current bug-detection approaches are confined to specific graph query languages, limiting their applicabilities when handling graph database engines that use various graph query languages across various domains. Moreover, they require extensive prior knowledge to generate queries for detecting bugs. To address these challenges, we introduces DGDB, a novel paradigm harnessing large language models(LLM), such as ChatGPT, for comprehensive bug detection in graph database engines. DGDB leverages ChatGPT to generate high-quality queries for different graph query languages. It subsequently employs differential testing to identify bugs in graph database engines. We applied this paradigm to graph database engines using the Gremlin query language and those using the Cypher query language, generating approximately 4,000 queries each. In the latest versions of Neo4j, Agensgraph, and JanusGraph databases, we detected 2, 5, and 3 wrong-result bugs, respectively.",
    "abstractSource": "https://arxiv.org/abs/2402.00292"
  },
  {
    "id": "W7161052363",
    "title": "Efficiently Detecting DBMS Bugs through Bottom-up Syntax-based SQL Generation",
    "authors": [
      "Yu Liang",
      "Peng Liu"
    ],
    "year": 2026,
    "venue": "NDSS",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.14722/ndss.2026.240198",
    "url": "https://doi.org/10.14722/ndss.2026.240198",
    "source": "https://openalex.org/W7161052363",
    "official": "https://www.ndss-symposium.org/ndss-paper/efficiently-detecting-dbms-bugs-through-bottom-up-syntax-based-sql-generation/",
    "abstract": "Syntax-based testing is a promising technique for finding bugs in Database Management Systems (DBMSs). All existing syntax-based SQL generation tools apply a Top-down generation method. To construct a SQL query (syntax tree), the generator forward explores the SQL grammar starting from the root node, and it stops when no further grammar rule can be applied to the leaves of the syntax tree. However, the Top-down generation method tends to put more effort into exploring the shallow grammar close to the root and neglects the feature-rich grammar deeper in the grammar space. Therefore, it is not efficient in finding DBMS bugs. This paper proposes a new Bottom-up syntax-based SQL generation technique that puts more testing resources into exploring the feature-rich grammar rules. The exploration of SQL grammar begins with one interesting grammar rule that outlines the syntax of feature-rich SQL functionalities. The generator then backtracks (Bottom-up) this grammar rule to the root to create a syntax path that unveils this interesting grammar. Multiple Bottom-up generated syntax paths are then expanded and merged to create diverse SQL queries for fuzzing. A prototype tool, SQLBull, adopts the Bottom-up generation technique for fuzzing. In the evaluation, SQLBull found 63 zero-day bugs from 5 well-tested DBMSs: MySQL, MariaDB, CockroachDB, DuckDB, and PostgreSQL. It outperforms all existing tools in both bug-finding and code coverage. The evaluation results verify the effectiveness of the Bottom-up generation technique. 01 CREATE TABLE v00 (c01 INT , c02 STRING ); 02 FROM v00 AS ta03 , LATERAL ( SELECT 'string ' IN ta03.c02 ) 03 AS ta04 POSITIONAL JOIN v00 AS ta05; 04 --Internal Fatal Error : Expression with 05 --depth > 1 detected in non -lateral join.",
    "abstractSource": "https://openalex.org/W7161052363"
  },
  {
    "id": "D4332f1375d3dfe5dde",
    "title": "EPSC: Testing Database Management Systems via Equivalent Prepared Statement Construction",
    "authors": [
      "Chi Zhang",
      "Jie Liang",
      "Zhiyong Wu",
      "Dalong Shi",
      "Linzhang Wang",
      "Yu Jiang"
    ],
    "year": 2026,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Prepared Statements"
    ],
    "doi": "https://doi.org/10.1145/3802053",
    "url": "https://doi.org/10.1145/3802053",
    "source": "https://dblp.org/rec/journals/pacmmod/ZhangLWSWJ26",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=EPSC%3A%20Testing%20Database%20Management%20Systems%20via%20Equivalent%20Prepared%20Statement%20Construction",
    "abstract": "Database Management Systems (DBMSs) serve as the backbone for efficient data access and modification through the Structured Query Language (SQL). Bugs in DBMS implementations may prevent otherwise valid statements from executing or even cause statements to return incorrect results. Prior research has primarily focused on detecting bugs in ordinary SQL statements. In contrast, prepared statements—a language feature widely used in production environments to improve the performance of repeated queries and to guard against SQL injection—have received far less attention, and the potential bugs within them remain insufficiently explored. In this paper, we present a general black-box approach, termed E quivalent P repared S tatement C onstruction (EPSC), to detect logic bugs in both ordinary and prepared SQL statements. The key insight of EPSC is that Data Manipulation Language (DML) and Query Definition Language (QDL) statements can be executed in two equivalent forms—ordinary statements and prepared statements— which should exhibit consistent behavior and produce identical results. For instance, a SELECT statement can be transformed into its prepared statement form by extracting literal values as bound parameters; both forms are expected to yield the same output. Any inconsistency between them indicates the presence of a bug in the target DBMS. To evaluate the effectiveness of EPSC, we applied it to seven mature DBMSs: MySQL, MariaDB, TiDB, PostgreSQL, CockroachDB, SQLite3, and DuckDB. In total, EPSC uncovered 49 unique bugs, of which 31 have been confirmed and 10 have already been fixed. Moreover, our experimental results demonstrate that EPSC effectively detects logic bugs that existing approaches fail to identify. We believe that the simplicity and broad applicability of EPSC can significantly enhance the reliability of DBMS implementations.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3802053"
  },
  {
    "id": "D74c67b4f3f6b31a22f",
    "title": "EXPLAIN Yourself! Finding Query Planner Stalls Across DBMSes",
    "authors": [
      "Geoffrey X. Yu",
      "Ryan Marcus",
      "Tim Kraska"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Performance",
      "Query Optimizer"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2608.23402",
    "url": "https://arxiv.org/abs/2608.23402",
    "source": "https://dblp.org/rec/journals/corr/abs-2608-23402",
    "abstract": "Query planners are typically expected to produce optimized plans quickly, leading many researchers (including the authors of this paper) and practitioners to design systems that assume query planning is a low-cost operation. Using a lightweight agentic search, we show that this assumption does not always hold. Across seven DBMSes, including four commercial systems, we find at least one query per system that takes more than three minutes to plan. In addition to being slow to plan, such queries risk tying up database resources without performing useful work, creating a potential denial-of-service vector. We analyze the queries our search uncovers and compare how the seven systems respond to each pattern. We find that although the queries triggering slow planning are largely DBMS-specific, recurring pathologies involving correlated subqueries, CTE expansion, repeated subquery expressions, disjunctive joins, and constant folding affect multiple systems. We release our uncovered queries along with a curated suite of parameterized query pathologies that researchers and database engineers can use to test planner robustness. Overall, our results show that query planning cannot always be treated as a predictably inexpensive operation and that its latency and robustness deserve further attention from both database researchers and engineers.",
    "abstractSource": "https://arxiv.org/abs/2608.23402"
  },
  {
    "id": "D1a65fbfa37e68f3d28",
    "title": "Finding Missed Optimizations in DBMSs through Unbalanced Short-circuit Query Construction",
    "authors": [
      "Jinhui Lai",
      "Chi Zhang",
      "Jie Liang",
      "Zihao Zeng",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Chijin Zhou",
      "Shuai Ma",
      "Yu Jiang",
      "Zichen Xu"
    ],
    "year": 2026,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Performance",
      "Query Optimizer"
    ],
    "doi": "https://doi.org/10.1145/3802061",
    "url": "https://doi.org/10.1145/3802061",
    "source": "https://dblp.org/rec/journals/pacmmod/LaiZLZWFZMJX26",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=Finding%20Missed%20Optimizations%20in%20DBMSs%20through%20Unbalanced%20Short-circuit%20Query%20Construction",
    "abstract": "DBMSs underpin modern data-intensive applications, where performance directly impacts system responsiveness and user experience. To improve efficiency, DBMSs employ many sophisticated optimization techniques for SQL queries. However, the complexity of SQL queries and DBMS architectures often causes implementations to miss potential optimization opportunities, resulting in performance degradation, inefficient resource utilization, and diminished user experience. Identifying these missed optimizations is challenging due to the intricate interactions among query semantics, optimizer decisions, and execution behaviors. Existing approaches have detected many performance issues when implemented optimizations perform poorly. However, they rarely reveal optimizations that were entirely missed, leaving many performance gaps unaddressed. In this paper, we present SCor, a black-box approach for identifying missed optimizations in DBMSs through unbalanced short-circuit query construction. Our key insight is that the results of many queries can be determined without full execution, yet DBMSs still execute the entire query, revealing missed optimizations. SCor realizes it by constructing short-circuit queries, where the result can be obtained from low-cost operations alone. If the DBMS still executes the full query with high-cost operations, it indicates missed optimizations. Since short-circuit patterns are prevalent in SQL queries and can be flexibly embedded into diverse query structures, SCor can be systematically applied to expose missed optimizations across a wide range of queries. Our evaluation of SCor across 11 widely-used DBMSs, revealed 153 previously undetected performance bugs resulting from missed optimizations, including 2 bugs in Oracle and 3 bugs in PostgreSQL. Among all reported bugs, 125 have been confirmed by developers, and 33 have already been fixed.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3802061"
  },
  {
    "id": "Dbd1712909060a64523",
    "title": "Finding Performance Issues in Database Systems by Exploiting Dormant Code Paths",
    "authors": [
      "Jinsheng Ba",
      "Zhendong Su"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Performance"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2605.22992",
    "url": "https://arxiv.org/abs/2605.22992",
    "source": "https://dblp.org/rec/journals/corr/abs-2605-22992",
    "abstract": "Performance is a critical characteristic of fundamental systems, such as Database Management Systems (DBMSs). Both academia and industry have invested decades in exploring efficient optimization algorithms. Despite these efforts, DBMSs are prone to performance issues, which incur suboptimal performance. Finding such issues is a longstanding challenge as no ground-truth performance is available. Existing work adopts black-box methods to examine performance consistency across executions, but cannot systematically test optimizations. In this work, we propose a novel, general white-box methodology, Branch Flip Analysis (BFA), to systematically and effectively uncover performance issues. BFA flips code branches to enforce or disable an optimization, and the performance is expected to be not significantly better. Otherwise, a performance issue exists. BFA provides a new perspective to finding performance issues and testing optimization logics in a fine-grained manner. We realized BFA in a prototype system QueryZen, and evaluated it on four widely-used and mature DBMSs: PostgreSQL, MySQL, CockroachDB, and MariaDB. QueryZen found 21 previously unknown and unique performance issues with the workload of the extensively used benchmarks TPC-H and TPC-DS. The core concept of BFA is simple and broadly applicable, and can be adapted to analyze the performance of other software systems.",
    "abstractSource": "https://arxiv.org/abs/2605.22992"
  },
  {
    "id": "W7225410794",
    "title": "Fix One, Miss Another: Leveraging Historical Bug Fixes to Uncover Residual Bugs in Database Systems",
    "authors": [
      "Yankai Rong",
      "Zhaoyang Zhang",
      "Shuang Liu",
      "Wei Lu",
      "Xiaoyong Du"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Logic Bugs",
      "Bug Fixes"
    ],
    "doi": "https://doi.org/10.48550/arxiv.2611.07739",
    "url": "https://arxiv.org/abs/2611.07739",
    "source": "https://openalex.org/W7225410794",
    "abstract": "Database management systems (DBMSs) implement SQL constructs through grammar-driven dispatch handlers. Although handlers for syntactic siblings implement different SQL constructs, they often share a common implementation pattern, including argument extraction, type checking, and permission validation. Consequently, a bug fix that hardens the handler exercised by a historical bug may leave the corresponding logic in sibling handlers vulnerable to the same semantic flaw. We refer to such defects as sibling bugs. Despite the structural similarity among sibling handlers, existing bug-finding techniques rarely exploit historical fixes to systematically uncover these related defects. We present Reaper, a novel approach for detecting sibling bugs guided by historical bug fixes. Reaper first analyzes a bug fix to infer a trigger profile, which characterizes the conditions under which the defect is exposed, and a validation profile, which captures the semantic evidence needed to distinguish buggy behavior from correct behavior. It then projects the trigger profile onto syntactic siblings through grammar-guided test mutation, generating tests that exercise corresponding semantic paths in sibling handlers. Finally, Reaper validates suspicious behaviors using the inferred validation profile through a staged validation process, reducing false positives caused by complex DBMS behavior. We evaluate Reaper on four widely used DBMSs, including MariaDB, MySQL, OceanBase, and CockroachDB. Reaper uncovers 61 previously unknown bugs, of which 57 have been confirmed by developers and 13 have been fixed at the time of writing. These results demonstrate that historical bug fixes contain actionable semantic knowledge that can be systematically transferred across syntactic siblings to uncover otherwise overlooked defects.",
    "abstractSource": "https://arxiv.org/abs/2611.07739"
  },
  {
    "id": "Df42346433a8207692a",
    "title": "FuzzySQL: Uncovering Hidden Vulnerabilities in DBMS Special Features with LLM-Driven Fuzzing",
    "authors": [
      "Yongxin Chen",
      "Zhiyuan Jiang",
      "Chao Zhang",
      "Haoran Xu",
      "Shenglin Xu",
      "Jianping Tang",
      "Zheming Li",
      "Peidai Xie",
      "Yongjun Wang"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "LLM",
      "Fuzzing",
      "SQL"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2602.19490",
    "url": "https://arxiv.org/abs/2602.19490",
    "source": "https://dblp.org/rec/journals/corr/abs-2602-19490",
    "abstract": "Traditional database fuzzing techniques primarily focus on syntactic correctness and general SQL structures, leaving critical yet obscure DBMS features, such as system-level modes (e.g., GTID), programmatic constructs (e.g., PROCEDURE), advanced process commands (e.g., KILL), largely underexplored. Although rarely triggered by typical inputs, these features can lead to severe crashes or security issues when executed under edge-case conditions. In this paper, we present FuzzySQL, a novel LLM-powered adaptive fuzzing framework designed to uncover subtle vulnerabilities in DBMS special features. FuzzySQL combines grammar-guided SQL generation with logic-shifting progressive mutation, a novel technique that explores alternative control paths by negating conditions and restructuring execution logic, synthesizing structurally and semantically diverse test cases. To further ensure deeper execution coverage of the back end, FuzzySQL employs a hybrid error repair pipeline that unifies rule-based patching with LLM-driven semantic repair, enabling automatic correction of syntactic and context-sensitive failures. We evaluate FuzzySQL across multiple DBMSs, including MySQL, MariaDB, SQLite, PostgreSQL and Clickhouse, uncovering 64 vulnerabilities, 27 of which are tied to under-tested DBMS special features. As of this writing, 60 cases have been confirmed with 9 assigned CVE identifiers, 31 already fixed by vendors, and additional vulnerabilities scheduled to be patched in upcoming releases. Our results highlight the limitations of conventional fuzzers in semantic feature coverage and demonstrate the potential of LLM-based fuzzing to discover deeply hidden bugs in complex database systems.",
    "abstractSource": "https://arxiv.org/abs/2602.19490"
  },
  {
    "id": "Db1c1a56d5ba6ff14af",
    "title": "Generalizing and accelerating consistency checking for non-transactional distributed storage systems",
    "authors": [
      "Kotikala Raghav",
      "Aman Hassan",
      "Brian Sajeev Kattikat",
      "Patel Jay",
      "RSRS Santhosh",
      "Abhilash Jindal"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Distributed DB",
      "Consistency"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2608.17388",
    "url": "https://arxiv.org/abs/2608.17388",
    "source": "https://dblp.org/rec/journals/corr/abs-2608-17388",
    "abstract": "Linearizability checkers check if an operation history, observed by concurrent clients, is linearizable. They are used in testing distributed storage systems, and use the classic Wing-Gong (WG) linearizability checking algorithm. In this paper, we generalize the WG algorithm to make linearizability checkers more versatile: we can check other non-transactional consistency guarantees, like ordered sequential consistency provided by Zookeeper. Equipped with this generalization, we can also check for system-specific consistency guarantees that introduce additional ordering constraints over operations in a history, as per the system's specification. Our experiments with 8 distributed storage systems show that checking for system-specific consistency guarantees is easy to realize, reduces false negatives in testing, helps debug consistency violations, can be up to 370x faster, and can scale to more concurrent clients within the same checking time budget. We report 6 new consistency violation bugs, out of which 5 could not be found with existing consistency checkers.",
    "abstractSource": "https://arxiv.org/abs/2608.17388"
  },
  {
    "id": "D5bb6fe9a9be175af06",
    "title": "Graph-Aware Fuzzing for Graph Database Management Systems",
    "authors": [
      "Yu Li",
      "Qiang Hu",
      "Yao Zhang",
      "Junjie Wang",
      "Hao Liu",
      "Rui Wang",
      "Yongqiang Lyu"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Fuzzing",
      "Graph DB"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2607.03741",
    "url": "https://arxiv.org/abs/2607.03741",
    "source": "https://dblp.org/rec/journals/corr/abs-2607-03741",
    "abstract": "Graph Database Management Systems (GDBMSs) are essential infrastructure for managing interconnected data. Existing GDBMS testing methods primarily rely on differential and metamorphic testing. The result consistency oracles of these methods constrain inputs to queries that are comparable across engines or transformations, leaving single engine runtime failures, such as crashes and memory errors, insufficiently explored. Developing dedicated fuzzers for GDBMSs faces two key challenges: (1) generating valid and structurally diverse queries under complex graph constraints, and (2) guiding exploration to capture topology dependent execution behavior. To address these challenges, we propose GRAF, a black box fuzzing framework for GDBMS query engines. First, GRAF introduces graph context aware query generation based on cascading dependency resolution. It instantiates parameterized Cypher skeletons generated by a Large Language Model (LLM) by jointly resolving labels, relationship types, properties, values, and variable scopes against the active graph state. This process produces structurally diverse queries while eliminating syntactic and semantic violations. Second, GRAF applies five graph specific mutation operators guided by execution state feedback, including execution time, result size, and system status. This feedback steers exploration away from unproductive queries and expensive traversals, while prioritizing local mutations around abnormal executions. We evaluated GRAF against three existing approaches on six widely used GDBMSs. GRAF consistently improves line coverage by 31.6% to 41.1% over the strongest baseline on each target. In 12 hour fuzzing, it triggered 25 unique bugs, compared to six from all baselines combined. Overall, GRAF discovered 34 previously unknown bugs, with 32 confirmed by developers and 23 assigned CVEs.",
    "abstractSource": "https://arxiv.org/abs/2607.03741"
  },
  {
    "id": "D1f6f8191771517be0b",
    "title": "LLM-Based Test Case Generation in DBMS through Monte Carlo Tree Search",
    "authors": [
      "Yujia Chen",
      "Yingli Zhou",
      "Fangyuan Zhang",
      "Cuiyun Gao"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "LLM",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2603.21530",
    "url": "https://arxiv.org/abs/2603.21530",
    "source": "https://dblp.org/rec/journals/corr/abs-2603-21530",
    "abstract": "Database Management Systems (DBMSs) are fundamental infrastructure for modern data-driven applications, where thorough testing with high-quality SQL test cases is essential for ensuring system reliability. Traditional approaches such as fuzzing can be effective for specific DBMSs, but adapting them to different proprietary dialects requires substantial manual effort. Large Language Models (LLMs) present promising opportunities for automated SQL test generation, but face critical challenges in industrial environments. First, lightweight models are widely used in organizations due to security and privacy constraints, but they struggle to generate syntactically valid queries for proprietary SQL dialects. Second, LLM-generated queries are often semantically similar and exercise only shallow execution paths, thereby quickly reaching a coverage plateau. To address these challenges, we propose MIST, an LLM-based test case generatIon framework for DBMS through Monte Carlo Tree search. MIST consists of two stages: Feature-Guided Error-Driven Test Case Synthetization, which constructs a hierarchical feature tree and uses error feedback to guide LLM generation, aiming to produce syntactically valid and semantically diverse queries for different DBMS dialects, and Monte Carlo Tree Search-Based Test Case Mutation, which jointly optimizes seed query selection and mutation rule application guided by coverage feedback, aiming at boosting code coverage by exploring deeper execution paths. Experiments on three widely-used DBMSs with four lightweight LLMs show that MIST achieves average improvements of 43.3% in line coverage, 32.3% in function coverage, and 46.4% in branch coverage compared to the baseline approach with the highest line coverage of 69.3% in the Optimizer module.",
    "abstractSource": "https://arxiv.org/abs/2603.21530"
  },
  {
    "id": "D8c8f175baf607d10f2",
    "title": "LLMSQLMUTATOR: LLM-Powered Test Case Generation for Database Using Bug Reports",
    "authors": [
      "Chenglin Tian",
      "Chaofan Li",
      "Yawen Li",
      "Yingxia Shao"
    ],
    "year": 2026,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "LLM",
      "Test Generation",
      "SQL"
    ],
    "doi": "https://doi.org/10.1109/ICDE65706.2026.00240",
    "url": "https://doi.org/10.1109/ICDE65706.2026.00240",
    "source": "https://dblp.org/rec/conf/icde/TianLLS26",
    "official": "https://icde2026.github.io/accepted-papers.html#:~:text=LLMSQLMUTATOR%3A%20LLM-Powered%20Test%20Case%20Generation%20for%20Database%20Using%20Bug%20Reports",
    "abstract": "Relational Database Management Systems (DBMSs) are fundamental to modern software infrastructure, yet their inherent complexity and continuous evolution introduce critical defects that compromise data integrity and system reliability. While existing syntax-based and mutation-based automated testing approaches have demonstrated utility in DBMS validation, they suffer from three significant limitations, that are low quality seed SQLs, lack of bug knowledge, and ignorance of fine-grained constraints. To address these limitations, we propose LLM-SQLMutator, an innovative mutation-based automated DBMS testing tool that leverages large language models (LLMs) and bug reports. LLMSQLMUTATOR extracts the SQL statements from the bug report as mutation seeds, and extracts bug patterns and root causes from the bug reports as mutation guidance. Considering the semantic understanding capability of LLMs, we introduce bug-driven SQL mutation which uses LLMs to perform syntax-aware directed mutations on seed SQLs under the guidance of the bug knowledge. Finally, we propose the LLMbased semantic validation that uses database metadata as the basic validation knowledge and dynamically expand validation rules via LLMs, thereby helping LLMSQLMutator achieve comprehensive semantic validation. Extensive evaluations across six popular relational DBMSs demonstrate the advantages of LLMSQLMutator, and it detects 27 confirmed bugs.",
    "abstractSource": "https://openalex.org/W7202250021"
  },
  {
    "id": "Da5302c2970117578b3",
    "title": "Making TransactionIsolation Checking Practical",
    "authors": [
      "Jian Zhang",
      "Shuai Mu",
      "Cheng Tan"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2604.20587",
    "url": "https://arxiv.org/abs/2604.20587",
    "source": "https://dblp.org/rec/journals/corr/abs-2604-20587",
    "abstract": "Checking whether database transactions adhere to isolation levels is a crucial yet challenging problem. We present Boomslang, the first general-purpose checking framework capable of verifying configurations that were previously uncheckable. Boomslang advances beyond prior work in three key aspects: (1) it supports arbitrary operation types provided by modern transactional key-value stores, (2) it requires no knowledge of database internals, and (3) it offers a modular, extensible pipeline amenable to customization and optimizations. Boomslang adopts a front-/back-end separation. As the front-end, it parses a database trace into an Abstract Semantic Graph, which is then lowered -- via semantic analysis -- into a low-level intermediate representation (IR). The back-end converts this IR to a set of constraints for SMT solving. This design is enabled by a key abstraction in the IR, called superpositions, which capture the uncertainty and complexity caused by arbitrary operations and missing information. Our experiments show that with just 271--386 lines of code, the core logic of three prior checkers can be reimplemented as Boomslang modules, achieving comparable or superior performance. Using Boomslang, we also identify a new bug in TiDB, audit the metadata layer of the JuiceFS file system, check vendor-specific behavior in MariaDB, support five previously unchecked isolation levels, and confirm a theoretical result on the correctness of strict serializability.",
    "abstractSource": "https://arxiv.org/abs/2604.20587"
  },
  {
    "id": "W7151524768",
    "title": "One DBMS, Two Modes, and a Bunch of Bugs: Catching Logic Bugs in Distributed DBMSs via Differential Testing",
    "authors": [
      "Zi-Xuan Fu",
      "Jia-Ju Bai",
      "Hong-Bo Feng",
      "Kang Chen"
    ],
    "year": 2026,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Distributed DB",
      "Differential Testing"
    ],
    "doi": "https://doi.org/10.1145/3786673",
    "url": "https://doi.org/10.1145/3786673",
    "source": "https://openalex.org/W7151524768",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=One%20DBMS%2C%20Two%20Modes%2C%20and%20a%20Bunch%20of%20Bugs%3A%20Catching%20Logic%20Bugs%20in%20Distributed%20DBMSs%20via%20Differential%20Testing",
    "abstract": "Logic bugs in distributed database management systems silently yield incorrect results and are difficult to detect, yet they threaten correctness in critical deployments. Existing testing techniques focus mainly on system level failures or general DBMS and do not target distributed execution, leaving many distributed logic bugs undiscovered. We present DistSQL, a differential testing framework that compares the results of identical SQL queries executed on the same DBMS configured in centralized and distributed modes. The key insight is that centralized execution is simpler and typically better tested, and thus can serve as a practical reference for distributed execution. DistSQL addresses two difficulties that hinder effective bug finding in distributed settings: it performs distributed diversity oriented database state mutation to expose distribution specific behaviors, and it conducts distributed interaction guided exploration of the execution space using query plan features to prioritize novel behaviors over redundant tests. DistSQL requires no intrusive code instrumentation. The evaluation on five popular open source distributed DBMSs, including TiDB, CockroachDB, YugabyteDB, ClickHouse, and OceanBase, as well as one widely deployed commercial DBMS, demonstrates the efficacy of DistSQL. DistSQL identified 65 previously unknown logic bugs, including 38 specific to distributed execution. Of these, 61 have been confirmed and 50 have been fixed.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3786673"
  },
  {
    "id": "Dacb50c8feb563960a9",
    "title": "Pisco: An Isolation Bug Case Reduction and Deduplication Framework",
    "authors": [
      "Siyang Weng",
      "Hongyu Yang",
      "Zirui Hu",
      "Rong Zhang",
      "Zhicheng Pan",
      "Chengcheng Yang",
      "Xuan Zhou",
      "Yuxing Chen",
      "Xiaolong He",
      "Anqun Pan"
    ],
    "year": 2026,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation",
      "Bug Reproduction"
    ],
    "doi": null,
    "url": "https://www.vldb.org/pvldb/vol19/p1413-weng.pdf",
    "source": "https://dblp.org/rec/journals/pvldb/WengYHZPYZCHP26",
    "official": "https://www.vldb.org/pvldb/vol19/p1413-weng.pdf",
    "abstract": "Practical implementations of Isolation levels (ILs) might deviate from their theoretical definitions, resulting in isolation bugs. Triggering isolation bugs usually requires concurrent test cases, which causes high debugging complexity. These test cases typically contain numerous irrelevant operations, resulting in large and redundant raw cases that violate the three essential criteria for bug report submission, i.e., reproducibility, conciseness, and uniqueness. Achieving these criteria involves three key challenges: 1) deterministically reproduce bugs despite high concurrency; 2) efficiently reduce cases without losing bug-triggering operations; 3) accurately distinguish unique bugs from the bug reports having complex transaction behaviors. To address these challenges, we propose an isolation bug case reduction and deduplication framework Pisco. First, we propose to simulate the DBMS’s internal state to infer the order of conflicting operations for deterministic bug reproduction. Second, we introduce a dependency-aware divide-and-conquer strategy for efficient case reduction. Finally, we design a domain knowledge-driven, multi-agent collaboration framework for accurate bug deduplication. Extensive experiments show that Pisco reduces the cases to their minimal forms in just 20.0%/33.3% of the time required by C-Reduce/DDMin and has a deduplication ratio of up to 91.6%.",
    "abstractSource": "https://www.vldb.org/pvldb/vol19/p1413-weng.pdf"
  },
  {
    "id": "D2831224118427313ac",
    "title": "Reduce Once, Verify Many: Verifying Isolation Guarantees via Hierarchical Abstractions",
    "authors": [
      "Shabnam Ghasemirad",
      "Christoph Sprenger",
      "Si Liu",
      "David A. Basin"
    ],
    "year": 2026,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Transactions",
      "Isolation",
      "Bug Reproduction"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2608.07793",
    "url": "https://arxiv.org/abs/2608.07793",
    "source": "https://dblp.org/rec/journals/corr/abs-2608-07793",
    "abstract": "We present a mathematically rigorous, systematic approach for the verification of database isolation guarantees, which (i) supports a spectrum of seven isolation levels, (ii) uncovers a fundamental dichotomy among isolation levels: stronger levels can be verified via refinement alone, whereas weaker levels additionally require reduction, and (iii) provides a hierarchy of abstract models that substantially simplifies proofs by factoring out their most labor-intensive parts. In particular, we eliminate the need for per-protocol reduction proofs for the weaker class of isolation levels by performing a once-and-for-all reduction at a high level of abstraction in our hierarchy. To achieve this, we develop and apply a generic theory of reduction, which is also of more general interest. Overall, our approach minimizes the user's proof effort to a single, simpler refinement of the most concrete model in our hierarchy. All our results are formalized in Isabelle/HOL.",
    "abstractSource": "https://arxiv.org/abs/2608.07793"
  },
  {
    "id": "W7134896110",
    "title": "Scaling Automated Database System Testing",
    "authors": [
      "Shian Zhong",
      "Manuel Rigger"
    ],
    "year": 2026,
    "venue": "ASPLOS",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Test Generation",
      "Scalability"
    ],
    "doi": "https://doi.org/10.1145/3779212.3790215",
    "url": "https://doi.org/10.1145/3779212.3790215",
    "source": "https://openalex.org/W7134896110",
    "official": "https://www.asplos-conference.org/asplos2026/program/index.html#:~:text=Scaling%20Automated%20Database%20System%20Testing",
    "arxiv": "https://arxiv.org/abs/2503.21424",
    "abstract": "Recently, various automated testing approaches have been proposed that use specialized test oracles to find hundreds of logic bugs in mature, widely-used Database Management Systems (DBMSs). These test oracles require database and query generators, which must account for the often significant differences between the SQL dialects of these systems. Since it can take weeks to implement such generators, many DBMS developers are unlikely to invest the time to adopt such automated testing approaches. In short, existing approaches fail to scale to the plethora of DBMSs. In this work, we present both a vision and a platform, SQLancer++, to apply test oracles to any SQL-based DBMS that supports a subset of common SQL features. Our technical core contribution is a novel architecture for an adaptive SQL statement generator. This adaptive SQL generator generates SQL statements with various features, some of which might not be supported by the given DBMS, and then learns through interaction with the DBMS, which of these are understood by the DBMS. Thus, over time, the generator will generate mostly valid SQL statements. We evaluated SQLancer++ across 18 DBMSs and discovered a total of 196 unique, previously unknown bugs, of which 180 were fixed after we reported them. While SQLancer++ is the first major step towards scaling automated DBMS testing, various follow-up challenges remain.",
    "abstractSource": "https://arxiv.org/abs/2503.21424"
  },
  {
    "id": "W7215109863",
    "title": "SmartFuzz: Leveraging Large Language Models and Feature Composition to Generate High-Quality Seeds for Database Fuzzing",
    "authors": [
      "Li Gang Lin",
      "Jintai Hong",
      "Yanlin Zhuang",
      "Rongxin Wu"
    ],
    "year": 2026,
    "venue": "OOPSLA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "LLM",
      "Fuzzing"
    ],
    "doi": "https://doi.org/10.1145/3839476",
    "url": "https://doi.org/10.1145/3839476",
    "source": "https://openalex.org/W7215109863",
    "official": "https://conf.researchr.org/track/splash-2026/oopsla-2026#:~:text=SmartFuzz%3A%20Leveraging%20Large%20Language%20Models%20and%20Feature%20Composition%20to%20Generate%20High-Quality%20Seeds%20for%20Database%20Fuzzing",
    "abstract": "Mutation-based fuzzing is one of the most effective techniques for uncovering bugs in Database Management Systems (DBMSs). However, its effectiveness critically depends on the quality of the initial seed queries. High-quality seeds should be syntactically and semantically valid, incorporate diverse SQL features, and encode behaviors that drive execution into bug-prone states. In practice, existing DBMS fuzzers primarily rely on SQL queries extracted from unit tests or regression suites as initial seeds, which are often limited in diversity and scale, leaving many DBMS features and execution paths unexplored. To address this limitation, we propose SmartFuzz, an automated framework for synthesizing high-quality initial SQL seeds for mutation-based DBMS fuzzing using Large Language Models (LLMs). The key insight behind SmartFuzz is that two underutilized sources—official DBMS documentation and historical crash-triggering inputs—capture complementary knowledge about DBMS feature usage and bug-relevant behaviors. SmartFuzz extracts structured features from these sources and leverages LLMs to synthesize executable, feature-rich SQL seeds that are biased toward bug-prone execution states. We integrate SmartFuzz into existing mutation-based DBMS fuzzing pipelines and evaluate it on 4 widely used DBMSs. The results demonstrate that SmartFuzz significantly improves bug discovery and code coverage compared to state-of-the-art mutation-based fuzzers. In total, SmartFuzz detects 61 previously unknown bugs, of which 60 have been confirmed and fixed by developers.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3839476"
  },
  {
    "id": "W7215051159",
    "title": "Testing Computation Pushdown in Distributed Database Systems",
    "authors": [
      "Jinsheng Ba",
      "Zu-Ming Jiang",
      "Zhendong Su"
    ],
    "year": 2026,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Distributed DB",
      "Pushdown"
    ],
    "doi": "https://doi.org/10.1145/3832092",
    "url": "https://doi.org/10.1145/3832092",
    "source": "https://openalex.org/W7215051159",
    "official": "https://conf.researchr.org/track/issta-2026/issta-2026-research-papers#:~:text=Testing%20Computation%20Pushdown%20in%20Distributed%20Database%20Systems",
    "abstract": "Computation pushdown is a critical technique in distributed database management systems (DBMSs), enabling certain operations to be executed closer to the data to reduce network overhead and improve performance. However, its behavior depends on multiple factors beyond the input query itself, such as data distribution and resource utilization. This makes it difficult to validate correctness using only input queries in a black-box manner. Existing testing methods that rely solely on query manipulation cannot effectively control or predict pushdown behavior, and are therefore insufficient. In this paper, we introduce Controlled Pushdown Execution (CPE) , a white-box method that enables systematic validation of computation pushdown. CPE modifies the source code of DBMSs to forbid a specific pushdown operator and compares the results. Any discrepancy reveals a bug. Our study shows that CPE can control all supported operators across different systems. We applied CPE to three production-grade distributed DBMSs: CockroachDB, TiDB, and YugabyteDB. CPE found 25 previously unknown and unique bugs, 14 of which are logic bugs-incorrect results. CPE finds 3× more bugs than historical bugs and can reproduce all historical bugs. Beyond computation pushdown, the core insight of controllable execution can generalize to other contexts ( e.g. , transaction schedule), providing a systematic way to uncover subtle logic bugs.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3832092"
  },
  {
    "id": "Da31965552713e0d84e",
    "title": "Testing Graph Databases via Transformations Between Fixed-Length and Variable-Length Queries",
    "authors": [
      "Jinxin Gui",
      "Yuanhong Lan",
      "Longlong Lu",
      "Yifei Lu",
      "Minxue Pan"
    ],
    "year": 2026,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB"
    ],
    "doi": null,
    "url": "https://www.vldb.org/pvldb/vol19/p2234-gui.pdf",
    "source": "https://dblp.org/rec/journals/pvldb/GuiLLLP26",
    "official": "https://www.vldb.org/pvldb/vol19/p2234-gui.pdf",
    "abstract": "The ability of Graph Database Management Systems (GDBMSs) to efficiently store and query graph data has led to their wide-spread success. Unlike relational databases, GDBMSs model data as graphs and support expressive queries through graph traversal. Among the core functionalities, fixed-length and variable-length queries are particularly critical, as they underscore fundamental differences from traditional relational query execution. However, the correctness of such queries is notoriously difficult to ensure due to the intricate query semantics and the complexity of underlying optimizations like worst-case optimal joins. This paper presents a novel metamorphic testing approach named PATHTest that exploits result-equivalent transformations between fixed-length and variable-length queries. Specifically, PATHTest incorporates an iterative query generator that supports the generation of diverse and non-empty variable-length queries. During the mutation process, three transformation rules embedded within PATHTest help capture result-equivalent patterns between fixed- and variable-length queries, enhancing its capability to uncover both logical and unexpected errors. Extensive evaluation on PATHTest across seven real-world, widely-used GDBMSs demonstrates the superiority of PATHTest, with 41 previously unknown bugs revealed, among which 24 are logic bugs, and 17 correspond to unexpected errors. To note, all 41 bugs are beyond the reach of the seven existing state-of-the-art testing approaches. By now, 29 of the 41 bugs have been confirmed, with 11 already fixed. Such evaluation results demonstrate the effectiveness and uniqueness of PATHTest in detecting bugs missed by existing testing approaches, contributing to the reliability of modern GDBMSs.",
    "abstractSource": "https://www.vldb.org/pvldb/vol19/p2234-gui.pdf"
  },
  {
    "id": "D92168b49079b32abe9",
    "title": "Understanding Query Optimization Bugs in Graph Database Systems",
    "authors": [
      "Yuyu Chen",
      "Zhongxing Yu"
    ],
    "year": 2026,
    "venue": "ASPLOS",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Query Optimizer"
    ],
    "doi": "https://doi.org/10.1145/3779212.3790244",
    "url": "https://doi.org/10.1145/3779212.3790244",
    "source": "https://dblp.org/rec/conf/asplos/ChenY26",
    "official": "https://www.asplos-conference.org/asplos2026/program/index.html#:~:text=Understanding%20Query%20Optimization%20Bugs%20in%20Graph%20Database%20Systems",
    "abstract": "Recent years have witnessed an ever-growing usage of graph database management systems (GDBMSs) in various data-driven applications. Query optimization aims to improve the performance of database queries by identifying the most efficient way to execute them, and is an important stage of GDBMS workflow. Like other sophisticated systems, such as compilers, the query optimization process is complex and its implementation is prone to bugs. This paper conducts the first characteristic study of query optimization bugs in GDBMSs, including the root causes, manifestation methods, and fix strategies, and delivers 10 novel and important findings about them. Based on the characteristic study, we also developed a testing tool tailored to uncover GDBMS query optimization bugs, and the tool found 20 unique GDBMS bugs, 10 of which are query optimization bugs.",
    "abstractSource": "https://openalex.org/W7134941749"
  },
  {
    "id": "D1fc766803afafcf3e2",
    "title": "ValScope: Value-Semantics-Aware Metamorphic Testing for Detecting Logical Bugs in DBMSs",
    "authors": [
      "Li Lin",
      "Liehang Chen",
      "Rongxin Wu"
    ],
    "year": 2026,
    "venue": "OSDI",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Metamorphic Testing",
      "Logic Bugs"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/osdi26/presentation/lin-li",
    "source": "https://dblp.org/rec/conf/osdi/LinCW26",
    "official": "https://www.usenix.org/conference/osdi26/presentation/lin-li",
    "abstract": "Database Management Systems (DBMSs) are crucial for data processing in many large-scale applications. However, detecting logical bugs in DBMSs remains challenging, as defining what constitutes a correct query result is inherently difficult. Metamorphic testing (MT) addresses this issue by checking relations between systematically transformed queries. However, existing MT approaches mainly rely on equivalent or set-semantic relations, and thus fail to detect subtle bugs that preserve the result set while corrupting value semantics, such as faulty aggregation, ordering, or numeric computation. In this paper, we propose a unified SQL query approximation model that integrates set-semantic and value-semantic reasoning. Beyond result set inclusion or equivalence, our model captures how value-level changes affect query correctness. Based on this model, we develop ValScope, which generates and mutates SQL queries using predefined mutators and performs approximation propagation analysis to reason about global semantic effects. We evaluate ValScope on 6 widely used DBMSs and uncover 67 unique logical bugs, many of which were missed by prior approaches. The results show that ValScope substantially broadens the spectrum of detectable logical bugs beyond existing MT techniques.",
    "abstractSource": "https://www.usenix.org/conference/osdi26/presentation/lin-li"
  },
  {
    "id": "Vbox2026",
    "title": "Vbox: Efficient Black-Box Serializability Verification",
    "authors": [
      "Weihua Sun",
      "Zhaonian Zou"
    ],
    "year": 2026,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": null,
    "url": "https://conf.researchr.org/details/issta-2026/issta-2026-research-papers/99/Vbox-Efficient-Black-Box-Serializability-Verification",
    "source": "https://conf.researchr.org/details/issta-2026/issta-2026-research-papers/99/Vbox-Efficient-Black-Box-Serializability-Verification",
    "official": "https://conf.researchr.org/details/issta-2026/issta-2026-research-papers/99/Vbox-Efficient-Black-Box-Serializability-Verification",
    "accepted": true,
    "arxiv": "https://arxiv.org/abs/2503.05163",
    "abstract": "Verifying the serializability of transaction histories is essential for assessing whether a database management system (DBMS) correctly enforces the claimed serializable isolation level. Black-box serializability verification provides a practical means for such validation without relying on internal system details. Existing approaches often suffer from limitations including incomplete anomaly detection, high verification overhead, excessive memory consumption, or dependence on specific concurrency control protocols. This paper presents \\textsf{Vbox}, a black-box serializability verification method that incorporates support for predicate database operations, systematic use of transaction timing information, and a satisfiability (SAT)-based formulation with an efficient solver. Both theoretical analysis and experimental evaluation show that \\textsf{Vbox} is correct and efficient, detects a broader range of data anomalies, and does not rely on any particular concurrency control protocol.",
    "abstractSource": "https://conf.researchr.org/details/issta-2026/issta-2026-research-papers/99/Vbox-Efficient-Black-Box-Serializability-Verification"
  },
  {
    "id": "VDBFuzz2026",
    "title": "VDBFuzz: Understanding and Detecting Crash Bugs in Vector Database Management Systems",
    "authors": [
      "Shenao Wang",
      "Zhao Liu",
      "Yanjie Zhao",
      "Quanchen Zou",
      "Haoyu Wang"
    ],
    "year": 2026,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Vector DB",
      "Fuzzing"
    ],
    "doi": null,
    "url": "https://conf.researchr.org/details/icse-2026/icse-2026-research-track/97/VDBFuzz-Understanding-and-Detecting-Crash-Bugs-in-Vector-Database-Management-Systems",
    "source": "https://conf.researchr.org/details/icse-2026/icse-2026-research-track/97/VDBFuzz-Understanding-and-Detecting-Crash-Bugs-in-Vector-Database-Management-Systems",
    "official": "https://conf.researchr.org/details/icse-2026/icse-2026-research-track/97/VDBFuzz-Understanding-and-Detecting-Crash-Bugs-in-Vector-Database-Management-Systems",
    "accepted": true,
    "abstract": "Vector Database Management Systems~(VDBMSs) have become critical in LLM-integrated applications, powering tasks such as Retrieval-Augmented Generation~(RAG) and long-term memory. However, their inherent complexity—stemming from high-dimensional data structures, diverse indexing strategies, and heterogeneous implementations—makes them prone to reliability issues, particularly crash bugs caused by boundary condition failures such as invalid configurations and mismatched data dimensions. These bugs can result in severe consequences, including data loss, corrupted indexes, and cascading downstream failures. To address this gap, we propose VDBFuzz, the first fuzzing framework specifically designed to detect crash bugs in VDBMSs through systematic boundary value testing. VDBFuzz systematically leverages techniques to collect high-quality seeds, generate edge-case inputs, and explore complex API interactions. We evaluated VDBFuzz on 8 representative VDBMSs, including native systems (e.g., Weaviate, Milvus), libraries (e.g., Faiss, hnswlib), and extended systems (e.g., pgvector, sqlite-vec). VDBFuzz achieved up to 3x higher code coverage compared to state-of-the-art tools such as RESTler and Schemathesis, uncovering 19 previously unknown crash bugs, including 13 memory corruption and 6 runtime exceptions. These results highlight VDBFuzz’s effectiveness in improving the robustness and reliability of VDBMSs.",
    "abstractSource": "https://conf.researchr.org/details/icse-2026/icse-2026-research-track/97/VDBFuzz-Understanding-and-Detecting-Crash-Bugs-in-Vector-Database-Management-Systems"
  },
  {
    "id": "D7d582d1b384fdc5d28",
    "title": "VIREO: Human-in-the-Loop DBMS Fuzzing with Visualization and LLM Support",
    "authors": [
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Chi Zhang",
      "Runpei Miao",
      "Zhuo Su",
      "Yu Jiang",
      "Shuai Ma"
    ],
    "year": 2026,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "LLM",
      "Fuzzing"
    ],
    "doi": "https://doi.org/10.1109/ICDE65706.2026.00180",
    "url": "https://doi.org/10.1109/ICDE65706.2026.00180",
    "source": "https://dblp.org/rec/conf/icde/LiangWFZMSJM26",
    "official": "https://icde2026.github.io/accepted-papers.html#:~:text=Vireo%3A%20Human-in-the-Loop%20DBMS%20Fuzzing%20with%20Visualization%20and%20LLM%20Support",
    "abstract": "DBMSs are critical infrastructures that directly affect the security and correctness of many dependent applications. Recent advances in DBMS fuzzing have improved coverage and efficiency, discovering many bugs. However, in practice, many DBMS fuzzers explore only a limited state space, as many functionalities involve complex constraints that require specific sequences of SQL statements and configurations, which automated methods struggle to satisfy. Moreover, many testing approaches lack an understanding of the DBMS testing state and typically run under a single configuration with fixed fuzzing strategies. Consequently, as testing progresses, coverage growth slows, and potential bugs may remain undetected. In this paper, we propose VIREO, a human-in-the-loop DBMS fuzzing framework with visualization and LLM support with two stages. In the preparation stage, VIREO analyzes source code and documentation, leveraging LLMs to construct mappings between each function module and its associated grammar rules and configurations. During the fuzzing stage, VIREO visualizes module-level coverage and bug distributions to reveal potential test boundaries. Test engineers use their domain knowledge to select modules for focused exploration. VIREO then provides the corresponding grammar rules and configuration adjustments, which engineers review to guide the fuzzer, and may also use to construct SQL queries to further enhance testing of the target modules. We have implemented VIREO and evaluated it on 5 welltested DBMSs like PostgreSQL and MySQL. VIREO discovered a total of 25 previously unknown bugs, all of which were confirmed, and 10 have been fixed. Developers provided positive feedback. For example, PostgreSQL developers acknowledged that one identified bug exposed a planner assumption “previously believed unreachable by crafted input.”",
    "abstractSource": "https://openalex.org/W7202268326"
  },
  {
    "id": "D50ed931b272244d077",
    "title": "A Comprehensive Study of Bugs in Relational DBMS",
    "authors": [
      "Shuang Liu",
      "Ruifeng Wang",
      "Yuanfeng Xie",
      "Junjie Chen",
      "Wei Lu",
      "Xiao Zhang",
      "Quanqing Xu",
      "Chuanhui Yang",
      "Xiaoyong Du"
    ],
    "year": 2025,
    "venue": "TSE",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Empirical Study"
    ],
    "doi": "https://doi.org/10.1109/TSE.2025.3625300",
    "url": "https://doi.org/10.1109/TSE.2025.3625300",
    "source": "https://dblp.org/rec/journals/tse/LiuWXCLZXYD25",
    "abstract": "Relational Database Management Systems (RDBMSs) are crucial infrastructures supporting a wide range of applications, making bug mitigation within these systems essential. This study presents the first comprehensive analysis of bugs in three popular open-source RDBMSs—MySQL, SQLite, and openGauss. We manually examined 777 bugs across four dimensions, i.e., bug root causes, bug symptoms, bug distribution across modules, and the correlations between the studied aspects. We also analyzed the bug-triggering SQL statements to uncover test cases that cannot be generated by existing tools. We have made 12 findings, which throw lights on the development, maintenance and testing of RDBMS systems. Particularly, our findings reveal that bugs related to SQL data types and complex features, such as database triggers, procedures and database parameter settings, present significant opportunities for enhancing RDBMS bug detection and mitigation. Leveraging these insights, we developed a tool, SQLT, which effectively identified eight RDBMS bugs (five type-related), all verified by developers, with four subsequently fixed.",
    "abstractSource": "https://openalex.org/W4415743509"
  },
  {
    "id": "W4416598200",
    "title": "Anomaly Pattern-guided Transaction Bug Testing in Relational Databases",
    "authors": [
      "Huicong Xu",
      "Shuang Liu",
      "Xianyu Zhu",
      "Qiyu Zhuang",
      "Wei Lü",
      "Xiaoyong Du"
    ],
    "year": 2025,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Transactions",
      "Logic Bugs"
    ],
    "doi": "https://doi.org/10.48550/arxiv.2511.17377",
    "url": "https://arxiv.org/abs/2511.17377",
    "source": "https://openalex.org/W4416598200",
    "abstract": "Concurrent transaction processing is a fundamental capability of Relational Database Management Systems (RDBMSs), widely utilized in applications requiring high levels of parallel user interaction, such as banking systems, e-commerce platforms, and telecommunications infrastructure. Isolation levels offer a configurable mechanism to manage the interaction between concurrent transactions, enabling varying degrees of consistency and performance trade-offs. These isolation guarantees are supported by all major RDBMSs. However, testing transaction behavior under different isolation levels remains a significant challenge due to two primary reasons. First, automatically generating test transactions that can effectively expose bugs in transaction handling logic is non-trivial, as such bugs are typically triggered under specific transactional constraints. Second, detecting logic anomalies in transaction outcomes is difficult because the correct execution results are often unknown for randomly generated transactions. To address these challenges, we propose an anomaly pattern-guided testing approach for uncovering transaction bugs in RDBMSs. Our solution tackles the first challenge by introducing a test case generation technique guided by predefined anomaly patterns, which increases the likelihood of exposing transactional bugs. For the second challenge, we present a two-phase detection process, involving explicit error detection and implicit error detection, to identify bugs in transaction execution. We have implemented our approach in a tool, APTrans, and evaluated it on three widely-used RDBMSs: MySQL, MariaDB, and OceanBase. APTrans successfully identified 13 previously unknown transaction-related bugs, 11 of which have been confirmed by the respective development teams.",
    "abstractSource": "https://arxiv.org/abs/2511.17377"
  },
  {
    "id": "W7125992756",
    "title": "ARG: Testing Query Rewriters via Abstract Rule Guided Fuzzing",
    "authors": [
      "Dawei Li",
      "Yuxiao Guo",
      "Qifan Liu",
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Jianhua Zhang",
      "Yi‐Fan Jiang"
    ],
    "year": 2025,
    "venue": "ASE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "Query Rewriter"
    ],
    "doi": "https://doi.org/10.1109/ase63991.2025.00151",
    "url": "https://doi.org/10.1109/ase63991.2025.00151",
    "source": "https://openalex.org/W7125992756",
    "abstract": "Query rewriters transform a query into a more efficient yet semantically equivalent form, which is vital for optimizing query execution. Despite its importance, query rewriting is inherently complex, influenced by factors including rewrite rule design, rule interactions, and semantic preservation. Consequently, its implementation struggles to prevent problems, which may result in system crashes or incorrect query results. Existing DBMS testing approaches are generally designed for broad bug detection. However, due to the diversity of rewrite rules, they cover only a limited subset of rewrite scenarios, potentially overlooking critical bugs. In this paper, we propose Abstract Rule Guided (ARG) fuzzing to detect bugs in query rewrites. The key idea is to use feedback from abstract rules to guide query generation, thereby activating more rewriting logic and enhancing bug detection. Abstract rules provide a unified representation of the patterns (e.g., AST structures and related constraints) that trigger rewrites, as well as the resulting transformations. We track abstract rules to identify which patterns have been covered. This feedback is then used to dynamically adjust query generation, prioritizing unexplored patterns to avoid redundancy and expose more rewriting logic. We implemented ARG to test four popular query rewrites, namely Apache Calcite, WeTune, SQLSolver, and LearnedRewrite. ARG discovered 38 previously unknown bugs, consisting of 4 crashes, 13 invalid SQL outputs, and 21 semantic deviations. Among them, 19 have been confirmed, while the remaining cases are still under investigation. We also compared ARG against popular DBMS testing tools. In 24 hours, ARG triggered 76% and 1017% more written rules, triggered 13 and 15 more bugs than SQLsmith and SQLancer, respectively.",
    "abstractSource": "https://openalex.org/W7125992756"
  },
  {
    "id": "D733797a326a976c8ef",
    "title": "AWDIT: An Optimal Weak Database Isolation Tester",
    "authors": [
      "Lasse Møldrup",
      "Andreas Pavlogiannis"
    ],
    "year": 2025,
    "venue": "PLDI",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation",
      "Query Optimizer"
    ],
    "doi": "https://doi.org/10.1145/3742465",
    "url": "https://doi.org/10.1145/3742465",
    "source": "https://dblp.org/rec/journals/pacmpl/MoldrupP25",
    "arxiv": "https://arxiv.org/abs/2504.06975",
    "abstract": "Database isolation is a formal contract concerning the level of data consistency that a database provides to its clients. In order to achieve low latency, high throughput, and partition tolerance, modern databases forgo strong transaction isolation for weak isolation guarantees. However, several production databases have been found to suffer from isolation bugs , breaking their data-consistency contract. Black-box testing is a prominent technique for detecting isolation bugs, by checking whether histories of database transactions adhere to a prescribed isolation level. In order to test databases on realistic workloads of large size, isolation testers must be as efficient as possible, a requirement that has initiated a study of the complexity of isolation testing. Although testing strong isolation has been known to be NP-complete, weak isolation levels were recently shown to be testable in polynomial time, which has propelled the scalability of testing tools. However, existing testers have a large polynomial complexity, restricting testing to workloads of only moderate size, which is not typical of large-scale databases. How efficiently can we provably test weak database isolation? In this work, we develop AWDIT, a highly-efficient and provably optimal tester for weak database isolation . Given a history H of size n and k sessions, AWDIT tests whether H satisfies the most common weak isolation levels of Read Committed (RC), Read Atomic (RA), and Causal Consistency (CC) in time O ( n 3/2 ), O ( n 3/2 ), and O ( n · k ), respectively, improving significantly over the state of the art. Moreover, we prove that AWDIT is essentially optimal , in the sense that there is a lower bound of n 3/2 , based on the combinatorial BMM hypothesis, for any weak isolation level between RC and CC. Our experiments show that AWDIT is significantly faster than existing, highly optimized testers; e.g., for the ∼20﹪ largest histories, AWDIT obtains an average speedup of 245×, 193×, and 62× for RC, RA, and CC, respectively, over the best baseline.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3742465"
  },
  {
    "id": "W4413349917",
    "title": "Boosting End-to-End Database Isolation Checking via Mini-Transactions",
    "authors": [
      "Hengfeng Wei",
      "Jiang Xiao",
      "Na Yang",
      "Si Liu",
      "Zijing Yin",
      "Yuxing Chen",
      "Anqun Pan"
    ],
    "year": 2025,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1109/icde65448.2025.00298",
    "url": "https://doi.org/10.1109/icde65448.2025.00298",
    "source": "https://openalex.org/W4413349917",
    "abstract": "Transactional isolation guarantees are crucial for database correctness. However, recent studies have uncovered numerous isolation bugs in production databases. The common black-box approach to isolation checking stresses databases with large, concurrent, randomized transaction workloads and verifies whether the resulting execution histories satisfy specified isolation levels. For strong isolation levels such as strict serializability, serializability, and snapshot isolation, this approach often incurs significant end-to-end checking overhead during both history generation and verification. We address these inefficiencies through the novel design of Mini-Transactions (MTs). MTs are compact, short transactions that execute much faster than general workloads, reducing overhead during history generation by minimizing database blocking and transaction retries. By leveraging MTs' read-modify-write pattern, we develop highly efficient algorithms to verify strong isolation levels in linear or quadratic time. Despite their simplicity, MTs are semantically rich and effectively capture common isolation anomalies described in the literature. We implement our verification algorithms and an MT workload generator in a tool called MTC. Experimental results show that MTC outperforms state-of-the-art tools in both history generation and verification. Moreover, MTC can detect bugs across various isolation levels in production databases while maintaining the effectiveness of randomized testing with general workloads, making it a cost-effective solution for black-box isolation checking.",
    "abstractSource": "https://openalex.org/W4413349917"
  },
  {
    "id": "D54b3bd581a3b891e4c",
    "title": "Checking Observational Correctness of Database Systems",
    "authors": [
      "Lauren Pick",
      "Amanda Xu",
      "Ankush Desai",
      "Sanjit A. Seshia",
      "Aws Albarghouthi"
    ],
    "year": 2025,
    "venue": "OOPSLA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs"
    ],
    "doi": "https://doi.org/10.1145/3720504",
    "url": "https://doi.org/10.1145/3720504",
    "source": "https://dblp.org/rec/journals/pacmpl/PickXDSA25",
    "abstract": "Clients rely on database systems to be correct, which requires the system not only to implement transactions’ semantics correctly but also to provide isolation guarantees for the transactions. This paper presents a clientcentric technique for checking both semantic correctness and isolation-level guarantees for black-box database systems based on observations collected from running transactions on these systems. Our technique verifies observational correctness with respect to a given set of transactions and observations for them, which holds iff there exists a possible correct execution of the transactions under a given isolation level that could result in these observations. Our technique relies on novel symbolic encodings of (1) the semantic correctness of database transactions in the presence of weak isolation and (2) isolation-level guarantees. These are used by the checker to query a Satisfiability Modulo Theories solver. We applied our tool Troubadour to verify observational correctness of several database systems, including PostgreSQL and an industrial system under development, in which the tool helped detect two new bugs. We also demonstrate that Troubadour is able to find known semantic correctness bugs and detect isolation-related anomalies.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3720504"
  },
  {
    "id": "Da94b163394be246174",
    "title": "Coni: Detecting Database Connector Bugs via State-Aware Test Case Generation",
    "authors": [
      "Wenqian Deng",
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Mingzhe Wang",
      "Yu Jiang"
    ],
    "year": 2025,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Test Generation"
    ],
    "doi": "https://doi.org/10.1109/ICSE55347.2025.00003",
    "url": "https://doi.org/10.1109/ICSE55347.2025.00003",
    "source": "https://dblp.org/rec/conf/icse/DengL0FWJ25",
    "abstract": "Database connectors are widely used in many applications to facilitate flexible and convenient database interactions. Potential bugs in database connectors can lead to various abnormal behaviors within applications, such as returning incorrect results or experiencing unexpected connection interruption. However, existing DBMS fuzzing works cannot be directly applied to testing database connectors as they mainly focus on SQL generation and use a small subset of connector interfaces. Automated test case generation also struggles to generate effective test cases that explore intricate interactions of database connectors due to a lack of domain knowledge. The main challenge in testing database connectors is generating semantically correct test cases that can trigger various connector state transitions. To address that, we propose CONI, a framework designed for detecting logic bugs of database connectors with state-aware test case generation. First, we define the database connector state model by analyzing the corresponding standard specification. Building upon this model, Coni generates interface call sequences within test cases to encompass various state transitions. After that, Coni generates suitable parameter values based on the parameter information and contextual information collected during runtime. Then the test cases are executed on a target and a reference database connector. Inconsistent results indicate potential bugs. We evaluated CONI on 5 widely-used JDBC database connectors, namely MySQL Connector/J, MariaDB Connector/J, AWS JDBC Driver for MySQL, PGJDBC, and PG JDBC NG. In total, Coni reported 44 previously unknown bugs, of which 34 have been confirmed.",
    "abstractSource": "https://openalex.org/W4411552041"
  },
  {
    "id": "W4406734979",
    "title": "Constant Optimization Driven Database System Testing",
    "authors": [
      "Chi Zhang",
      "Manuel Rigger"
    ],
    "year": 2025,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Constant Optimization"
    ],
    "doi": "https://doi.org/10.1145/3709674",
    "url": "https://doi.org/10.1145/3709674",
    "source": "https://openalex.org/W4406734979",
    "arxiv": "https://arxiv.org/abs/2501.11252",
    "abstract": "Logic bugs are bugs that can cause database management systems (DBMSs) to silently produce incorrect results for given queries. Such bugs are severe, because they can easily be overlooked by both developers and users, and can cause applications that rely on the DBMSs to malfunction. In this work, we propose Constant-Optimization-Driven Database Testing (CODDTest) as a novel approach for detecting logic bugs in DBMSs. This method draws inspiration from two well-known optimizations in compilers: constant folding and constant propagation. Our key insight is that for a certain database state and query containing a predicate, we can apply constant folding on the predicate by replacing an expression in the predicate with a constant, anticipating that the results of this predicate remain unchanged; any discrepancy indicates a bug in the DBMS. We evaluated CODDTest on five mature and extensively-tested DBMSs--SQLite, MySQL, CockroachDB, DuckDB, and TiDB--and found 45 unique, previously unknown bugs in them. Out of these, 24 are unique logic bugs. Our manual analysis of the state-of-the-art approaches indicates that 11 logic bugs are detectable only by CODDTest. We believe that CODDTest is easy to implement, and can be widely adopted in practice.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3709674"
  },
  {
    "id": "D19c9244810d8045221",
    "title": "DDLumos: Understanding and Detecting Atomic DDL Bugs in DBMSs",
    "authors": [
      "Zhiyong Wu",
      "Jie Liang",
      "Jingzhou Fu",
      "Wenqian Deng",
      "Yu Jiang"
    ],
    "year": 2025,
    "venue": "USENIX ATC",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "DDL"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/atc25/presentation/wu-zhiyong",
    "source": "https://dblp.org/rec/conf/usenix/00100FD025",
    "abstract": "Atomic Data Definition Language (Atomic DDL) is fundamental in DBMSs, ensuring that schema modifications are executed completely or not at all, preserving database integrity. Despite their critical importance, bugs persist in the Atomic DDL, leading to severe consequences such as data corruption and system inconsistencies. However, there is a limited understanding of the characteristics and root causes of these bugs. Furthermore, existing testing methods often fail to effectively identify Atomic DDL bugs, particularly under conditions of high concurrency and unexpected system failures. This paper presents a comprehensive study of 207 Atomic DDL bugs across three widely used DBMSs. It reveals that Atomic DDL bugs primarily manifest as incorrect results, post-recovery data inconsistency, and system unavailability, which are mainly triggered by metadata conflicts between DDL statements. Based on these findings, we developed DDLUMOS, a testing tool that detects Atomic DDL bugs with metadata conflict-guided DDL synthesis and graph-based consistency analysis. We applied DDLUMOS to six popular DBMSs (e.g., PostgreSQL and MySQL) and found 73 previously unknown Atomic DDL bugs. DBMS vendors responded promptly, fixing 14 issues, highlighting the effectiveness of DDLUMOS in improving the reliability of DBMSs.",
    "abstractSource": "https://www.usenix.org/conference/atc25/presentation/wu-zhiyong"
  },
  {
    "id": "D11a5d1ff1660cf3aba",
    "title": "DepState: Detecting Synchronization Failure Bugs in Distributed Database Management Systems",
    "authors": [
      "Cundi Fang",
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Zhouyang Jia",
      "Chun Huang",
      "Yu Jiang",
      "Shanshan Li"
    ],
    "year": 2025,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Distributed DB"
    ],
    "doi": "https://doi.org/10.1145/3728965",
    "url": "https://doi.org/10.1145/3728965",
    "source": "https://dblp.org/rec/journals/pacmse/FangLWFJHJL25",
    "abstract": "Distributed Database Management Systems (DDBMSs) are crucial for managing large-scale distributed data. Unlike single-node databases, they are deployed across clusters, distributing data among multiple nodes. The synchronization process in DDBMSs maintains data consistency against data and cluster updates. Due to its complexity, synchronization bugs are inevitable and may cause data inconsistencies, transaction errors, or cluster crashes, severely compromising the availability and reliability of a DDBMS. However, there has been relatively little focus on testing the DDBMS synchronization process. In this paper, we propose DepState , a framework to detect synchronization failure bugs. DepState enhances synchronization testing by simulating the complexities of data sharding and dynamic cluster conditions. It establishes dependencies between tables across nodes and systematically introduces controlled variations in cluster states. We utilize DepState on four DDBMSs: MySQL NDB Cluster, MySQL InnoDB Cluster, MariaDB Galera Cluster, and TiDB Cluster, discovering 25 new bugs, with 13 confirmed. We compare DepState against state-of-the-art tools. DepState finds 14 more synchronization failure bugs and covers 6.13%-66.51%, 5.82%-57.28%, 14.12%-83.30%, 36.81%-83.88%, and 43.24%-54.28% more lines in synchronization-related functions than Jepsen, Mallory , SQLsmith, SQLancer, and Mozi in 24 hours, respectively.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3728965"
  },
  {
    "id": "W4411522854",
    "title": "Detecting Isolation Anomalies in Relational DBMSs",
    "authors": [
      "Rui Yang",
      "Ziyu Cui",
      "Wensheng Dou",
      "Yu Gao",
      "Jiansen Song",
      "Xudong Xie",
      "Jun Wei"
    ],
    "year": 2025,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1145/3728953",
    "url": "https://doi.org/10.1145/3728953",
    "source": "https://openalex.org/W4411522854",
    "abstract": "Relational Database Management Systems (DBMSs) utilize transactions to ensure data consistency and integrity, while providing multiple isolation levels to strike a balance between consistency and performance. However, isolation anomalies in relational DBMSs can undermine their claimed isolation levels, and lead to severe consequences, e.g., incorrect query results and database states. Existing isolation checkers can only work on simple key - υalue -like data models and the associated read ( key ) and write ( key , υalue ) operations. Therefore, they cannot be directly applied to relational DBMSs that support relational data models and complex SQL operations. In this paper, we propose a novel black-box Iso lation checker for Rel ational DBMSs , IsoRel , which can support relational data models and complex SQL operations. To infer dependencies among transactions in relational DBMSs, we first design an isolation-agnostic SQL statement instrumentation approach to record the data rows accessed by each SQL statement by utilizing two auxiliary columns in each database table. We then utilize the recorded data rows of each SQL statement to construct a transaction dependency graph for relational transactions, and identify isolation anomalies based on anomaly patterns. We evaluate IsoRel on five widely-used relational DBMSs, i.e., MySQL, PostgreSQL, MariaDB, CockroachDB, and TiDB, and all their supported isolation levels. Our evaluation reveals a total of 48 unique isolation anomalies that violate the isolation levels defined by Adya.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3728953"
  },
  {
    "id": "W4417070087",
    "title": "Detecting Logic Bugs in DBMSs via Equivalent Data Construction",
    "authors": [
      "Wenqian Deng",
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Yu Jiang"
    ],
    "year": 2025,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Equivalent Data"
    ],
    "doi": "https://doi.org/10.1145/3769779",
    "url": "https://doi.org/10.1145/3769779",
    "source": "https://openalex.org/W4417070087",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=Detecting%20Logic%20Bugs%20in%20DBMSs%20via%20Equivalent%20Data%20Construction",
    "abstract": "Database Management Systems (DBMS) perform various data operations such as arithmetic calculations and string manipulations when executing SQL queries. These operations are complex due to the wide range of data types and the intricate interactions between different data. Consequently, errors in implementing these data operations can lead to logic bugs, potentially causing issues such as implicit type coercion, overflow, and precision loss. Existing logic bug detection methods primarily focus on issues introduced during query optimization by adapting query-level strategies. However, these methods have limitations when it comes to detecting logic bugs caused by implementation errors in data types and operations. To address this, we propose equivalent data construction (EDC), a novel approach to detect logic bugs in data operation implementations within DBMSs. The core insight is that for data operation expressions in SQL queries, substituting them with precomputed result values should yield identical query outcomes. EDC mainly involves the following steps: first, construct equivalent data for an operation by calculating and storing the results in a derived equivalent table; then, transform the query by replacing the operation expressions with the precomputed results from the equivalent table. Any inconsistencies between the results of the base and transformed queries indicate potential logic bugs. We implemented EDC and evaluated it on six well-tested and widely-used DBMSs(e.g.,MySQL, MariaDB). Our evaluation revealed 52 previously unknown bugs, of which 38 have been confirmed by developers. Developers took these findings seriously. For example, MariaDB developers described our findings as counterintuitive, helping them uncover more issues related to data operations.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3769779"
  },
  {
    "id": "W4413845003",
    "title": "Detecting Schema-Related Logic Bugs in Relational DBMSs via Equivalent Database Construction",
    "authors": [
      "Jiansen Song",
      "Wensheng Dou",
      "Yingying Zheng",
      "Yu Gao",
      "Ziyu Cui",
      "Wei Wang",
      "Jun Wei"
    ],
    "year": 2025,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Schema"
    ],
    "doi": "https://doi.org/10.14778/3734839.3734861",
    "url": "https://doi.org/10.14778/3734839.3734861",
    "source": "https://openalex.org/W4413845003",
    "abstract": "Relational Database Management Systems (DBMSs) provide flexible DDL (Data Definition Language) statements that enable the creation, modification, and deletion of database schemas. In addition to database schemas, relational DBMSs typically manage various schema-related information internally, e.g., schema changes, tablespace allocation, and block-level data layout. However, incorrect implementations related to schema-related information maintenance and utilization can introduce schema-related logic bugs. These bugs can cause DQL (Data Query Language) statements to return incorrect query results and DML (Data Manipulation Language) statements to create incorrect database states. Existing approaches mainly focus on detecting logic bugs in DQL statements, but are ineffective in detecting schema-related logic bugs. In this paper, we propose a novel and general testing approach, DDLCheck, to effectively detect schema-related logic bugs in relational DBMSs. We first generate a complex DDL sequence seq gen that consists of various types of DDL statements, and then synthesize a rather simple DDL sequence seq syn , which utilizes CREATE statements to create the same database schema as seq gen . Executing the same SQL statements on the two databases created by seq gen and Seq syn should yield the same execution results. Any discrepancy between their execution results indicates a schema-related logic bug. To improve the testing efficiency of DDLCheck, we further design a DDL-sequence-oriented testing optimization strategy, which can help DDLCheck explore diverse schema-related information and detect schema-related logic bugs quickly. We implement and evaluate DDLCheck on six widely-used relational DBMSs. We have detected 34 bugs in these DBMSs, of which 29 bugs have been confirmed as previously unknown bugs and 9 bugs have been fixed.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3734839.3734861"
  },
  {
    "id": "W4406033231",
    "title": "Enhanced Differential Testing in Emerging Database Systems",
    "authors": [
      "Yuancheng Jiang",
      "Jianing Wang",
      "Chuqi Zhang",
      "Roland H. C. Yap",
      "Zhenkai Liang",
      "Manuel Rigger"
    ],
    "year": 2025,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Differential Testing",
      "Emerging DB"
    ],
    "doi": "https://doi.org/10.48550/arxiv.2501.01236",
    "url": "https://arxiv.org/abs/2501.01236",
    "source": "https://openalex.org/W4406033231",
    "abstract": "In recent years, a plethora of database management systems have surfaced to meet the demands of various scenarios. Emerging database systems, such as time-series and streaming database systems, are tailored to specific use cases requiring enhanced functionality and performance. However, as they are typically less mature, there can be bugs that either cause incorrect results or errors impacting reliability. To tackle this, we propose enhanced differential testing to uncover various bugs in emerging SQL-like database systems. The challenge is how to deal with differences of these emerging databases. Our insight is that many emerging database systems are conceptually extensions of relational database systems, making it possible to reveal logic bugs leveraging existing relational, known-reliable database systems. However, due to inevitable syntax or semantics gaps, it remains challenging to scale differential testing to various emerging database systems. We enhance differential testing for emerging database systems with three steps: (i) identifying shared clauses; (ii) extending shared clauses via mapping new features back to existing clauses of relational database systems; and (iii) generating differential inputs using extended shared clauses. We implemented our approach in a tool called SQLxDiff and applied it to four popular emerging database systems. In total, we found 57 unknown bugs, of which 17 were logic bugs and 40 were internal errors. Overall, vendors fixed 50 bugs and confirmed 5. Our results demonstrate the practicality and effectiveness of SQLxDiff in detecting bugs in emerging database systems, which has the potential to improve the reliability of their applications.",
    "abstractSource": "https://arxiv.org/abs/2501.01236"
  },
  {
    "id": "Dc3462c13b771889017",
    "title": "Fast Verification of Strong Database Isolation",
    "authors": [
      "Zhiheng Cai",
      "Si Liu",
      "Hengfeng Wei",
      "Yuxing Chen",
      "Anqun Pan"
    ],
    "year": 2025,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": null,
    "url": "https://www.vldb.org/pvldb/vol19/p563-wei.pdf",
    "source": "https://dblp.org/rec/journals/pvldb/CaiLWCP25",
    "official": "https://www.vldb.org/pvldb/vol19/p563-wei.pdf",
    "abstract": "Strong isolation guarantees, such as serializability and snapshot isolation, are essential for maintaining data consistency and integrity in modern databases. Verifying whether a database upholds its claimed guarantees is increasingly critical, as these guarantees form a contract between the vendor and its users. However, this task is challenging, particularly in black-box settings, where only observable system behavior is available and often involves uncertain dependencies between transactions. In this paper, we present VERISTRONG, a fast verifier for strong database isolation. At its core is a novel formalism called hyperpolygraphs, which compactly captures both certain and uncertain transactional dependencies in database executions. Leveraging this formalism, we develop sound and complete encodings for verifying both serializability and snapshot isolation. To achieve high efficiency, VERISTRONG tailors SMT solving to the characteristics of database workloads, in contrast to prior general-purpose approaches. Our extensive evaluation across diverse benchmarks shows that VERISTRONG not only significantly outperforms stateof-the-art verifiers on the workloads they support, but also scales to large, general workloads beyond their reach, while maintaining high accuracy in detecting isolation anomalies.",
    "abstractSource": "https://www.vldb.org/pvldb/vol19/p563-wei.pdf"
  },
  {
    "id": "D1d58ef08025b31c104",
    "title": "Fawkes: Finding Data Durability Bugs in DBMSs via Recovered Data State Verification",
    "authors": [
      "Zhiyong Wu",
      "Jie Liang",
      "Jingzhou Fu",
      "Wenqian Deng",
      "Yu Jiang"
    ],
    "year": 2025,
    "venue": "SOSP",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Data Loss",
      "Recovery"
    ],
    "doi": "https://doi.org/10.1145/3731569.3764841",
    "url": "https://doi.org/10.1145/3731569.3764841",
    "source": "https://dblp.org/rec/conf/sosp/00100FD025",
    "abstract": "Data durability is a fundamental requirement in DBMSs, ensuring that committed data remains intact despite unexpected faults such as power failures. Despite its critical importance, implementations of durability and recovery mechanisms continue to exhibit flaws, leading to severe issues(e.g., data loss, data inconsistency), which we refer to as Data Durability Bugs (DDBs). However, there is a limited understanding of the characteristics and root causes of DDBs. Furthermore, existing testing methods(e.g., Mallory) are often inadequate for detecting DDBs, particularly those that cause data loss or data inconsistency following DBMS failures. This paper presents a comprehensive study of 43 DDBs across four widely used DBMSs. It reveals that DDBs primarily manifest as data loss, data inconsistency, log corruption, and system unavailability, often stem from flawed durability and recovery mechanisms, and are typically triggered when faults occur during filesystem or kernel-level calls. Based on these findings, we developed Fawkes, a testing framework to detect DDBs with recovered data state verification. It employs context-aware fault injection to target critical filesystem and kernel-level regions, functionality-guided fault triggering to explore untested paths, and checkpoint-based data graph verification to detect post-crash inconsistencies. We applied Fawkes to eight popular DBMSs and discovered 48 previously unknown DDBs, of which 16 have been fixed and 8 have been assigned CVE identifiers due to the severity.",
    "abstractSource": "https://openalex.org/W4414736028"
  },
  {
    "id": "Dcc3c1d71e34d6e21fd",
    "title": "Finding Logic Bugs in Graph-processing Systems via Graph-cutting",
    "authors": [
      "Qiuyang Mang",
      "Jinsheng Ba",
      "Pinjia He",
      "Manuel Rigger"
    ],
    "year": 2025,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Logic Bugs"
    ],
    "doi": "https://doi.org/10.1145/3725300",
    "url": "https://doi.org/10.1145/3725300",
    "source": "https://dblp.org/rec/journals/pacmmod/MangBHR25",
    "abstract": "Graph-processing systems, including Graph Database Management Systems (GDBMSes) and graph libraries, are designed to analyze and manage graph data efficiently. They are widely used in applications such as social networks, recommendation systems, and fraud detection. However, logic bugs in these systems can lead to incorrect results, compromising the reliability of applications. While recent research has explored testing techniques specialized for GDBMSes, it is unclear how to adapt them to graph-processing systems in general. This paper proposes G raph - cutting , a universal approach for detecting logic bugs in both GDBMSes and various algorithms in graph libraries. Our key idea is inspired by the observation that certain graph patterns are critical for various graph-processing tasks. Dividing graph data into subgraphs that preserve those patterns establishes a natural relationship between query results on the original graph and its subgraphs, allowing for the detection of logic bugs when this relationship is violated. We implemented Graph-cutting as a tool, GSlicer, and evaluated it on 3 popular graph-processing systems, NetworkX, Neo4j, and Kùzu. GSlicer detected 39 unique and previously unknown bugs, out of which 34 have been fixed and confirmed by developers. At least 8 logic bugs detected by GSlicer cannot be detected by baseline strategies. Additionally, by leveraging just a few concrete relationships, Graph-cutting can cover over 100 APIs in NetworkX. We expect this technique to be widely applicable and that it can be used to improve the quality of graph-processing systems broadly.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3725300"
  },
  {
    "id": "Dff2d2f70c02c2f3529",
    "title": "Fucci: Database Transaction Fuzzing via Random Conflict Construction and Multilevel Constraint Solving",
    "authors": [
      "Xiyue Gao",
      "Zhuang Liu",
      "Yiran Shen",
      "Hui Li",
      "Yingfan Liu",
      "Hongjun Xiao",
      "Yanguo Peng",
      "Jiangtao Cui"
    ],
    "year": 2025,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "Transactions"
    ],
    "doi": "https://doi.org/10.14778/3725688.3725713",
    "url": "https://doi.org/10.14778/3725688.3725713",
    "source": "https://dblp.org/rec/journals/pvldb/GaoLSLLXPC25",
    "abstract": "Ensuring the ACID properties of transactions is the fundamental functionality of transactional DBMSs. However, through our study on existing solutions on transaction management, we found that transaction implementations in some mainstream databases, such as MySQL, MariaDB and TiDB, may violate what they claim in their documentation, in the form of incorrect database state or query results. Since there is still a lack of efficient and comprehensive testing methods to detect bugs within transaction management implementation for off-the-shelf DBMSs at present, we propose Fucci, a fuzzing framework, to solve the problem. Given a target DBMS, Fucci improves the efficiency of detecting transaction bugs through three key components: Random Conflict Construction (RCC), Multilevel Constraint Solving (MCS), and Experience-driven Automatic Simplification (EAS). RCC addresses the issue of inadequate case validity by ensuring the presence of read-write or write-write conflicts between transactions. MCS enhances the accuracy and efficiency of the transaction oracle by employing an external multi-version control system to solve data visibility. EAS is ultimately adopted to improve the efficiency of simplification and the readability of the identified bug cases. All of the above strategies are tested on commercial databases such as MySQL, MariaDB and TiDB. Accordingly, 6 previously unknown transaction bugs and 14 known duplicate transaction bugs have been newly discovered, most of which have been officially acknowledged.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3725688.3725713"
  },
  {
    "id": "Ddab048360e77242ce6",
    "title": "Hulk: Exploring Data-Sensitive Performance Anomalies in DBMSs via Data-Driven Analysis",
    "authors": [
      "Zhiyong Wu",
      "Jie Liang",
      "Jingzhou Fu",
      "Mingzhe Wang",
      "Yu Jiang"
    ],
    "year": 2025,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Performance"
    ],
    "doi": "https://doi.org/10.1145/3728973",
    "url": "https://doi.org/10.1145/3728973",
    "source": "https://dblp.org/rec/journals/pacmse/WuLFWJ25",
    "abstract": "Performance is crucial for database management systems (DBMSs), and they are always designed to handle ever-changing workloads efficiently. However, the complexity of the cost-based optimizer (CBO) and its interactions can introduce implementation errors, leading to data-sensitive performance anomalies. These anomalies may cause significant performance degradation compared to the expected design under certain datasets. To diagnose performance issues, DBMS developers often rely on intuitions or compare execution times to a baseline DBMS. These approaches overlook the impact of datasets on performance. As a result, only a subset of performance issues is identified and resolved. In this paper, we propose Hulk to automatically explore these data-sensitive performance anomalies via data-driven analysis. The key idea is to identify performance anomalies as the dataset evolves. Specifically, Hulk estimates a reasonable response time range for each data volume to pinpoint performance cliffs. Then performance cliffs are checked for deviations from expected performance by finding a reasonable plan that aligns with performance expectations. We evaluate Hulk on six widely-used DBMSs, namely MySQL, MariaDB, Percona, TiDB, PostgreSQL, and AntDB. Hulk totally reports 135 anomalies, with 129 have been confirmed as new bugs, including 14 CVEs. Among them, 94 are data-sensitive performance anomalies.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3728973"
  },
  {
    "id": "Da564ec443ff0ce3a9f",
    "title": "Improving Multitasking DBMS Fuzzing With More Accurate Coverage and Testcase Trimming",
    "authors": [
      "Jiaqi Li",
      "Yajin Zhou",
      "Lei Wu"
    ],
    "year": 2025,
    "venue": "TDSC",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Fuzzing"
    ],
    "doi": "https://doi.org/10.1109/TDSC.2024.3521591",
    "url": "https://doi.org/10.1109/TDSC.2024.3521591",
    "source": "https://dblp.org/rec/journals/tdsc/LiZW25",
    "abstract": "Coverage-guided fuzzing is prevalent in detecting DBMS (Database Management System) bugs. However, current coverage-guided DBMS fuzzers suffer from two limitations that prevent fuzzers from discovering bugs efficiently. First, the coverage feedback is imprecise which prevents fuzzers from making optimal decisions on fuzzing strategies. Second, DBMS fuzzers lack testcase trimming to control the increasing input sizes. The large input size makes DBMS execution slower and reduces the likelihood that a mutation would touch important structures. In this paper, we proposed corresponding methods to overcome these limitations. Specifically, the work-task coverage tracking and unstable edge filtering improve the coverage accuracy with low instrumentation overhead. Based on more accurate coverage, we further propose testcase trimming to improve the speed of bug detection. We implemented a prototype named Tuzz and evaluated it on three popular DBMSs. The evaluation result shows that Tuzz explores 16.3%, 26.1%, and 26.6% more edges than the state-of-the-art fuzzer in PostgreSQL, MySQL, and MariaDB, respectively. More importantly, Tuzz has discovered 10 and 4 previously unknown bugs in MySQL and MariaDB.",
    "abstractSource": "https://openalex.org/W4405717276"
  },
  {
    "id": "D3497d38e8023608d90",
    "title": "Online Timestamp-Based Transactional Isolation Checking of Database Systems",
    "authors": [
      "Hexu Li",
      "Hengfeng Wei",
      "Hongrong Ouyang",
      "Yuxing Chen",
      "Na Yang",
      "Ruohao Zhang",
      "Anqun Pan"
    ],
    "year": 2025,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1109/ICDE65448.2025.00279",
    "url": "https://doi.org/10.1109/ICDE65448.2025.00279",
    "source": "https://dblp.org/rec/conf/icde/LiWOCYZP25",
    "abstract": "Serializability (SER) and snapshot isolation (SI) are widely used transactional isolation levels in database systems. The isolation checking problem asks whether a given execution history of a database system satisfies a specified isolation level. However, existing SER and SI checkers, whether traditional black-box checkers or recent timestamp-based white-box ones, operate offline and require the entire history to be available to construct a dependency graph, making them unsuitable for continuous and ever-growing histories. This paper addresses online isolation checking by extending the timestamp-based isolation checking approach to online settings. Specifically, we design Chronos, an efficient timestamp-based offline SI checker. Chronos is incremental and avoids constructing a start-ordered serialization graph for the entire history, making it well-suited for online scenarios. We further extend Chronos into an online SI checker, Aion, addressing several key challenges unique to online settings. Additionally, we develop Aion-SER for online SER checking. Experiments highlight that Chronos processes offline histories with up to one million transactions in seconds, greatly outperforming existing SI checkers. Furthermore, Aion and Aion-ser sustain a throughput of approximately 12K transactions per second, demonstrating their practicality for online isolation checking.",
    "abstractSource": "https://openalex.org/W4413360544"
  },
  {
    "id": "D6f74056ce4b5bd6ecd",
    "title": "Parser Knows Best: Testing DBMS with Coverage-Guided Grammar-Rule Traversal",
    "authors": [
      "Yu Liang",
      "Hong Hu"
    ],
    "year": 2025,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Coverage",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2503.03893",
    "url": "https://arxiv.org/abs/2503.03893",
    "source": "https://dblp.org/rec/journals/corr/abs-2503-03893",
    "abstract": "Database Management System (DBMS) is the key component for data-intensive applications. Recently, researchers propose many tools to comprehensively test DBMS systems for finding various bugs. However, these tools only cover a small subset of diverse syntax elements defined in DBMS-specific SQL dialects, leaving a large number of features unexplored. In this paper, we propose ParserFuzz, a novel fuzzing framework that automatically extracts grammar rules from DBMSs' built-in syntax definition files for SQL query generation. Without any input corpus, ParserFuzz can generate diverse query statements to saturate the grammar features of the tested DBMSs, which grammar features could be missed by previous tools. Additionally, ParserFuzz utilizes code coverage as feedback to guide the query mutation, which combines different DBMS features extracted from the syntax rules to find more function and safety bugs. In our evaluation, ParserFuzz outperforms all state-of-the-art existing DBMS testing tools in terms of bug finding, grammar rule coverage and code coverage. ParserFuzz detects 81 previously unknown bugs in total across 5 popular DBMSs, where all bugs are confirmed and 34 have been fixed.",
    "abstractSource": "https://arxiv.org/abs/2503.03893"
  },
  {
    "id": "D69db939d47dd1a79fb",
    "title": "PUPPY: Finding Performance Degradation Bugs in DBMSs via Limited-Optimization Plan Construction",
    "authors": [
      "Zhiyong Wu",
      "Jie Liang",
      "Jingzhou Fu",
      "Mingzhe Wang",
      "Yu Jiang"
    ],
    "year": 2025,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Performance",
      "Query Optimizer"
    ],
    "doi": "https://doi.org/10.1109/ICSE55347.2025.00045",
    "url": "https://doi.org/10.1109/ICSE55347.2025.00045",
    "source": "https://dblp.org/rec/conf/icse/00100FW025",
    "abstract": "Database management systems (DBMSs) consistently strive for enhanced performance. For a given query, the optimizer of a DBMS aims to construct an optimal execution plan that incorporates multiple optimization operations. However, the resulting plan may sometimes perform worse than even if no optimizations were applied. This occurs because the interactions between optimizations are complex and some situations might be overlooked in the implementation. We refer to these issues as Performance Degradation Bugs (PDBs). PDBs can result in significant consequences from decreased system efficiency and prolonged query processing times to potential disruptions in critical business operations. In this paper, we present PUPPY, an automated approach for detecting PDBs in DBMSs using limited-optimization plan construction. The key idea is to compare the performance with the plan generated with all optimization operations enabled, against the plan generated with only a subset of optimization operations in the same DBMS. If the response time of the plan with the limited optimization set is shorter than that of the fully optimized plan, it indicates a potential PDB. Specifically, PUPPY first generates queries that incorporate multiple optimization sequences, guided by optimization operation sequence coverage. Secondly, PUPPY analyzes the query plan and selectively disables specific optimizations to construct the limited optimization plan. We evaluate PUPPY on five widely-used DBMSs, namely MySQL, Percona, TiDB, PolarDB, and PostgreSQL against the state-of-the-art DBMS performance testing tools APOLLO and AMOEBA. More importantly, PUPPY reports 62 PDBs, with 54 anomalies confirmed as previously unknown bugs.",
    "abstractSource": "https://openalex.org/W4411552853"
  },
  {
    "id": "W4411522897",
    "title": "QTRAN: Extending Metamorphic-Oracle Based Logical Bug Detection Techniques for Multiple-DBMS Dialect Support",
    "authors": [
      "Li Gang Lin",
      "Qinglin Zhu",
      "Hongqiao Chen",
      "Zhuangda Wang",
      "Rongxin Wu",
      "Xiaoheng Xie"
    ],
    "year": 2025,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Metamorphic Testing",
      "SQL Dialects"
    ],
    "doi": "https://doi.org/10.1145/3728908",
    "url": "https://doi.org/10.1145/3728908",
    "source": "https://openalex.org/W4411522897",
    "abstract": "Metamorphic testing is a widely used method to detect logical bugs in Database Management Systems (DBMSs), referred to herein as MOLT ( M etamorphic- O racle based L ogical Bug Detection T echnique). This technique involves constructing SQL statement pairs, including original and mutated queries, and assessing whether the execution results conform to predefined metamorphic relations to detect logical bugs. However, current MOLTs rely heavily on specific DBMS grammar to generate valid SQL statement pairs, which makes it challenging to adapt these techniques to various DBMSs with different grammatical structures. As a result, only a few popular DBMSs, such as PostgreSQL, MySQL, and MariaDB, are supported by existing MOLTs, with extensive manual effort required to expand to other DBMSs. Given that many DBMSs remain inadequately tested, there is a pressing need for a method that enables effortless extension of MOLTs across diverse DBMSs. In this paper, we propose QTRAN, a novel LLM-powered approach that automatically extends existing MOLTs to various DBMSs. Our key insight is to translate SQL statement pairs to target DBMSs for metamorphic testing from existing MOLTs using LLMs. To address the challenges of LLMs’ limited understanding of dialect differences and metamorphic mechanisms, we propose a two-phase approach comprising the transfer and mutation phases. QTRAN tackles these challenges by drawing inspiration from the developer’s process of creating a MOLT, which includes understanding the grammar of the target DBMS to generate original queries and employing a mutator for customized mutations. The transfer phase is designed to identify potential dialects and leverage information from SQL documents to enhance query retrieval, enabling LLMs to translate original queries across different DBMSs accurately. During the mutation phase, we gather SQL statement pairs from existing MOLTs to fine-tune the pretrained model, tailoring it specifically for mutation tasks. Then we employ the customized LLM to mutate the translated original queries, preserving the defined relationships necessary for metamorphic testing. We implement our approach as a tool and apply it to extend four state-of-the-art MOLTs for eight DBMSs: MySQL, MariaDB, TiDB, PostgreSQL, SQLite, MonetDB, DuckDB, and ClickHouse. The evaluation results show that over 99% of the SQL statement pairs transferred by QTRAN satisfy the metamorphic relations required for testing. Furthermore, we have detected 24 logical bugs among these DBMSs, with 16 confirmed as unique and previously unknown bugs. We believe that the generality of QTRAN can significantly enhance the reliability of DBMSs.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3728908"
  },
  {
    "id": "Da8ea85aeb14e129a0c",
    "title": "Simple Testing Can Expose Most Critical Transaction Bugs: Understanding and Detecting Write-Specific Serializability Violations in Database Systems",
    "authors": [
      "Ziyu Cui",
      "Wensheng Dou",
      "Yu Gao",
      "Rui Yang",
      "Yingying Zheng",
      "Jiansen Song",
      "Yuan Feng",
      "Jun Wei"
    ],
    "year": 2025,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.14778/3742728.3742747",
    "url": "https://doi.org/10.14778/3742728.3742747",
    "source": "https://dblp.org/rec/journals/pvldb/CuiDGYZSFW25",
    "abstract": "Database Management Systems (DBMSs) utilize transactions to guarantee data consistency and integrity. Incorrect implementations of transaction processing mechanisms can introduce critical transaction bugs, which can lead to incorrect database states after the involved transactions complete. However, we lack an effective test oracle to determine whether a DBMS produces a correct database state for a given concurrent transaction schedule. In this paper, we propose a general property for concurrent transaction schedules, write-specific serializability , in which a schedule of concurrent transactions should produce the same database state as a corresponding serial schedule of the same transactions. Through our empirical study on 35 critical transaction bugs collected from six widely-used DBMSs, we find that write-specific serializability can be an effective test oracle to expose critical transaction bugs in DBMSs. We further develop a simple and general transaction testing approach, WriteCheck, to automatically detect write-specific serializability violations by identifying inconsistencies in the final database states produced by the original transaction schedule and its corresponding serial schedule. We evaluate WriteCheck on the latest versions of six production-grade DBMSs, and have found 22 write-specific serializability violations, 11 of which have been confirmed as new critical transaction bugs.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3742728.3742747"
  },
  {
    "id": "D8fb106c36bee8ccedd",
    "title": "SQLaw: Detecting Bugs in GPU Database Management Systems via Rule-Based Differential Execution",
    "authors": [
      "Jiaxin Hu",
      "Rongxin Wu"
    ],
    "year": 2025,
    "venue": "TSE",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Differential Testing",
      "SQL"
    ],
    "doi": "https://doi.org/10.1109/TSE.2025.3574328",
    "url": "https://doi.org/10.1109/TSE.2025.3574328",
    "source": "https://dblp.org/rec/journals/tse/HuW25",
    "abstract": "Database Management Systems (DBMSs) are essential for managing structured data. To meet the increasing performance requirements for complex, large-scale data management and analysis, GPU DBMSs have been introduced to enhance processing and query execution speeds. Despite the growing interest in GPU DBMSs and the inherent presence of bugs, there has been no systematic effort, to our knowledge, to detect bugs in GPU DBMSs. To this end, we design SQLaw, an innovative and comprehensive framework that combines offline rule learning with an online interpreter incorporating mutation for efficient and general GPU-related bug detection. The offline rule learning component automatically extracts differential execution rules, which are used to guide the synthesis of configuration and query statements for testing. The online interpreter with mutation ensures the generalization of these statements. We evaluated SQLaw on three major GPU DBMSs. Our extensive evaluations demonstrate that SQLaw outperforms current state-of-the-art approaches by up to 2.22× in the number of bugs detected within 24 hours. Additionally, SQLaw detected 51 previously unknown GPU-related bugs, of which 37 have been confirmed or fixed by developers.",
    "abstractSource": "https://openalex.org/W4410809639"
  },
  {
    "id": "W4417070635",
    "title": "SRS: Detecting Logic Bugs of Join Implementation in DBMSs via Set Relation Synthesis",
    "authors": [
      "Jinhui Lai",
      "Chi Zhang",
      "Bingyan Li",
      "Chenglin Liang",
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Yu Jiang",
      "Zichen Xu"
    ],
    "year": 2025,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Join Implementation"
    ],
    "doi": "https://doi.org/10.1145/3769828",
    "url": "https://doi.org/10.1145/3769828",
    "source": "https://openalex.org/W4417070635",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=SRS%3A%20Detecting%20Logic%20Bugs%20of%20Join%20Implementation%20in%20DBMSs%20via%20Set%20Relation%20Synthesis",
    "abstract": "Logic bugs can cause DBMSs to silently produce incorrect results for a given query, posing significant threats to software reliability and remaining challenging to detect. Join is a fundamental operation in DBMSs, enabling the combination of data from multiple tables; however, due to its complexity, it is also susceptible to logic bugs. Existing works detect logic bugs in join optimizations by altering query hints and system variables to alter the optimizer's choice of execution plans. However, these approaches struggle to detect logic bugs when query hints or system variables fail to influence the optimizer's behavior, or when the logic bugs reside in join implementation code that is unrelated to optimization. In this paper, we present S et R elation S ynthesis (SRS), a black-box testing approach that detects logic bugs of join implementation in DBMSs by leveraging set relations among different join operations. SRS applies transformations to the original join queries, including modifications to join types, join orders, and join conditions, while ensuring that the outputs of both the original and transformed queries preserve the expected set relations. Violations of these set relations indicate potential logic bugs. We realized SRS and evaluated it on five widely-used and extensively-tested DBMSs: MySQL, MariaDB, TiDB, PostgreSQL, and DuckDB. SRS uncovered 33 previously unknown and unique bugs, all of which have been confirmed, with 12 already fixed. Among these, 33 are logic bugs, demonstrating SRS's effectiveness and practicality in detecting logic bugs in the implementation of join operations within DBMSs.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3769828"
  },
  {
    "id": "W4414427881",
    "title": "Testing Graph Databases with Synthesized Queries",
    "authors": [
      "Zijing Yin",
      "Si Liu",
      "David Basin"
    ],
    "year": 2025,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.1145/3749186",
    "url": "https://doi.org/10.1145/3749186",
    "source": "https://openalex.org/W4414427881",
    "official": "https://2026.sigmod.org/sigmod_papers.shtml#:~:text=Testing%20Graph%20Databases%20with%20Synthesized%20Queries",
    "abstract": "Graph databases (GDBs) are increasingly used in many applications. However, their advanced features make them prone to logic bugs. Despite advances in GDB testing, a common limitation of current approaches is the lack of ground truth for their test oracles. This results in both incorrectly identified bugs and overlooked bugs. We introduce GQS (Graph Query Synthesis), the first automated testing approach for detecting logic bugs in graph databases (GDBs) based on an established ground truth. GQS starts by randomly generating a graph and selecting a set of properties associated with its elements, whose key-value pairs form the expected result set serving as the ground truth. It then synthesizes a query that should retrieve these values from the graph. When the query is executed on the graph by the GDB under test, any discrepancy between the actual result set and the ground truth indicates a logic bug. To extensively test a GDB, we develop novel techniques that synthesize both syntactically and semantically complex queries. We implement GQS in a tool that incorporates the first Cypher query synthesizer specifically designed for testing GDBs. Our tool finds 36 previously unknown bugs across four production GDBs, of which 26 are logic bugs, with some remaining undetected for up to five years. Additionally, our tool demonstrates superior effectiveness in bug detection compared to the state-of-the-art testers.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3749186"
  },
  {
    "id": "W4411552419",
    "title": "Thanos: DBMS Bug Detection via Storage Engine Rotation Based Differential Testing",
    "authors": [
      "Ying Fu",
      "Zhiyong Wu",
      "Yuanliang Zhang",
      "Jie Liang",
      "Jingzhou Fu",
      "Yu Jiang",
      "Shanshan Li",
      "Xiangke Liao"
    ],
    "year": 2025,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Differential Testing",
      "Storage Engines"
    ],
    "doi": "https://doi.org/10.1109/icse55347.2025.00001",
    "url": "https://doi.org/10.1109/icse55347.2025.00001",
    "source": "https://openalex.org/W4411552419",
    "abstract": "Differential testing is a prevalent strategy for establishing test oracles in automated DBMS testing. However, meticulously selecting equivalent DBMSs with diverse implementations and compatible input syntax requires huge manual efforts. In this paper, we propose Thanos, a framework that finds DBMS bugs via storage engine rotation based differential testing. Our key insight is that a DBMS with different storage engines must provide consistent basic storage functionalities. Therefore, it's feasible to construct equivalent DBMSs based on storage engine rotation, ensuring that the same SQL test cases to these equivalent DBMSs yield consistent results. The framework involves four main steps: 1) select the appropriate storage engines; 2) extract equivalence information among the selected storage engines; 3) synthesize feature-orient test cases that ensure the DBMS equivalence; and 4) send test cases to the DBMSs with selected storage engines and compare the results. We evaluate Thanos on three widely used and extensively tested DBMSs, namely MySQL, MariaDB, and Percona against state-of-the-art fuzzers SQLancer, SQLsmith, and SQUIRREL. Thanos outperforms them on branch coverage by 24%-116%, and also finds many bugs missed by other fuzzers. More importantly, the vendors have confirmed 32 previously unknown bugs found by Thanos, with 29 verified as Critical.",
    "abstractSource": "https://openalex.org/W4411552419"
  },
  {
    "id": "Da3610d394600d1b23e",
    "title": "Toward Understanding Bugs in Vector Database Management Systems",
    "authors": [
      "Yinglin Xie",
      "Xinyi Hou",
      "Yanjie Zhao",
      "Shenao Wang",
      "Kai Chen",
      "Haoyu Wang"
    ],
    "year": 2025,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Vector DB"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2506.02617",
    "url": "https://arxiv.org/abs/2506.02617",
    "source": "https://dblp.org/rec/journals/corr/abs-2506-02617",
    "abstract": "Vector database management systems (VDBMSs) play a crucial role in facilitating semantic similarity searches over high-dimensional embeddings from diverse data sources. While VDBMSs are widely used in applications such as recommendation, retrieval-augmented generation (RAG), and multimodal search, their reliability remains underexplored. Traditional database reliability models cannot be directly applied to VDBMSs because of fundamental differences in data representation, query mechanisms, and system architecture. To address this gap, we present the first large-scale empirical study of software defects in VDBMSs. We manually analyzed 1,671 bug-fix pull requests from 15 widely used open-source VDBMSs and developed a comprehensive taxonomy of bugs based on symptoms, root causes, and developer fix strategies. Our study identifies five categories of bug symptoms, with more than half manifesting as functional failures. We further reveal 31 recurring fault patterns and highlight failure modes unique to vector search systems. In addition, we summarize 12 common fix strategies, whose distribution underscores the critical importance of correct program logic. These findings provide actionable insights into VDBMS reliability challenges and offer guidance for building more robust future systems.",
    "abstractSource": "https://arxiv.org/abs/2506.02617"
  },
  {
    "id": "Dde855a205a83062a53",
    "title": "Towards Reliable Vector Database Management Systems: A Software Testing Roadmap for 2030",
    "authors": [
      "Shenao Wang",
      "Yanjie Zhao",
      "Yinglin Xie",
      "Zhao Liu",
      "Xinyi Hou",
      "Quanchen Zou",
      "Haoyu Wang"
    ],
    "year": 2025,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Vector DB"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2502.20812",
    "url": "https://arxiv.org/abs/2502.20812",
    "source": "https://dblp.org/rec/journals/corr/abs-2502-20812",
    "abstract": "The rapid growth of Large Language Models (LLMs) and AI-driven applications has propelled Vector Database Management Systems (VDBMSs) into the spotlight as a critical infrastructure component. VDBMS specializes in storing, indexing, and querying dense vector embeddings, enabling advanced LLM capabilities such as retrieval-augmented generation, long-term memory, and caching mechanisms. However, the explosive adoption of VDBMS has outpaced the development of rigorous software testing methodologies tailored for these emerging systems. Unlike traditional databases optimized for structured data, VDBMS face unique testing challenges stemming from the high-dimensional nature of vector data, the fuzzy semantics in vector search, and the need to support dynamic data scaling and hybrid query processing. In this paper, we begin by conducting an empirical study of VDBMS defects and identify key challenges in test input generation, oracle definition, and test evaluation. Drawing from these insights, we propose the first comprehensive research roadmap for developing effective testing methodologies tailored to VDBMS. By addressing these challenges, the software testing community can contribute to the development of more reliable and trustworthy VDBMS, enabling the full potential of LLMs and data-intensive AI applications.",
    "abstractSource": "https://arxiv.org/abs/2502.20812"
  },
  {
    "id": "D05707a6ffd7915e084",
    "title": "Understanding and Detecting SQL Function Bugs: Using Simple Boundary Arguments to Trigger Hundreds of DBMS Bugs",
    "authors": [
      "Jingzhou Fu",
      "Jie Liang",
      "Zhiyong Wu",
      "Yanyang Zhao",
      "Shanshan Li",
      "Yu Jiang"
    ],
    "year": 2025,
    "venue": "EuroSys",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "SQL"
    ],
    "doi": "https://doi.org/10.1145/3689031.3696064",
    "url": "https://doi.org/10.1145/3689031.3696064",
    "source": "https://dblp.org/rec/conf/eurosys/Fu00ZL025",
    "abstract": "Built-in SQL functions are crucial in Database Management Systems (DBMSs), supporting various operations and computations across multiple data types. They are essential for querying, data transformation, and aggregation. Despite their importance, the bugs in SQL functions have caused widespread problems in the real world, from system failures to arbitrary code execution. However, the understanding of the bug characteristics is limited. More importantly, conventional function testing methods struggle to generate semantically correct SQL test cases, while DBMS testing efforts are hard to measure built-in SQL functions. This paper presents a comprehensive study of 318 built-in SQL function bugs, shedding light on their characteristics and root causes. Our investigation reveals that 87.4% of these bugs were caused by improper handling of boundary values of arguments. The boundary values of arguments come from three sources: literal values, type castings, and nested functions. By studying the bugs from three sources, we summarized 10 SQL patterns of bug-inducing queries. Moreover, we designed Soft, a testing tool based on the patterns to test seven widely used DBMSs, including PostgreSQL, MySQL, and ClickHouse. Soft discovered and confirmed 132 previously unknown SQL function bugs. The DBMS vendors took these bugs seriously and fixed 97 bugs in three days. For example, the CTO of ClickHouse commented on one bug: \"We must fix it immediately or get rid of this function.\"",
    "abstractSource": "https://openalex.org/W4408888882"
  },
  {
    "id": "W4413792304",
    "title": "Unveiling Logic Bugs in SPJG Query Optimizations within DBMS",
    "authors": [
      "Xiu Tang",
      "Shijie Yang",
      "Sai Wu",
      "Dongxiang Zhang",
      "Wenchao Zhou",
      "Feifei Li",
      "Gang Chen"
    ],
    "year": 2025,
    "venue": "TODS",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Logic Bugs",
      "Query Optimizer"
    ],
    "doi": "https://doi.org/10.1145/3764583",
    "url": "https://doi.org/10.1145/3764583",
    "source": "https://openalex.org/W4413792304",
    "abstract": "Generation-based testing techniques have proven effective in detecting logic bugs in DBMS, often stemming from the improper implementation of query optimizers. However, existing generation-based debugging tools predominantly rely on random testing, which tends to overlook critical error-prone areas such as multi-table joining and grouped aggregation. In this article, we propose TQS, a novel testing framework targeted at detecting logic bugs arising from SPJG (Select-Project-Join-Group By) query optimizations. Given a target DBMS, TQS achieves the goal with two key components: Data-guided Schema and Query Generation (DSG) and Knowledge-guided Query Space Exploration (KQE). DSG addresses the key challenge of multi-table query debugging: how to generate ground-truth (query, result) pairs for verification. DSG utilizes data derived from dimensionally aggregated data cubes, which store data of grouped metric columns. It maps data from data cubes to a wide table, applies database normalization techniques to the wide table to generate a testing schema and maintains a bitmap index for result tracking. To improve debug efficiency, DSG also artificially inserts some noises into the generated data. To avoid repetitive query space search, KQE guides the generation of error-prone cubes, and forms the problem as isomorphic graph set discovery and combines the graph embedding and weighted random walk for query generation. We evaluated TQS on four popular DBMSs: MySQL, MariaDB, TiDB, and PolarDB. Experimental results show that TQS is effective in finding logic bugs of SPJG query optimization in database management systems. It successfully detected 226 bugs within 24 hours, including 63 bugs in MySQL, 52 in MariaDB, 68 in TiDB, and 43 in PolarDB, respectively.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3764583"
  },
  {
    "id": "Df3441cab6957191858",
    "title": "VerIso: Verifiable Isolation Guarantees for Database Transactions",
    "authors": [
      "Shabnam Ghasemirad",
      "Si Liu",
      "Christoph Sprenger",
      "Luca Multazzu",
      "David A. Basin"
    ],
    "year": 2025,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.14778/3718057.3718065",
    "url": "https://doi.org/10.14778/3718057.3718065",
    "source": "https://dblp.org/rec/journals/pvldb/GhasemiradLSMB25",
    "arxiv": "https://arxiv.org/abs/2503.06284",
    "abstract": "Isolation bugs, stemming especially from design-level defects, have been repeatedly found in carefully designed and extensively tested production databases over decades. In parallel, various frameworks for modeling database transactions and reasoning about their isolation guarantees have been developed. What is missing however is a mathematically rigorous and systematic framework with tool support for formally verifying a wide range of such guarantees for all possible system behaviors. We present the first such framework, VerIso, developed within the theorem prover Isabelle/HOL. To showcase its use in verification, we model the strict two-phase locking concurrency control protocol and verify that it provides strict serializability isolation guarantee. Moreover, we show how VerIso helps identify isolation bugs during protocol design. We derive new counterexamples for the TAPIR protocol from failed attempts to prove its claimed strict serializability. In particular, we show that it violates a much weaker isolation level, namely, atomic visibility.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3718057.3718065"
  },
  {
    "id": "W4394769417",
    "title": "CERT: Finding Performance Issues in Database Systems Through the Lens of Cardinality Estimation",
    "authors": [
      "Jinsheng Ba",
      "Manuel Rigger"
    ],
    "year": 2024,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Performance",
      "Cardinality"
    ],
    "doi": "https://doi.org/10.1145/3597503.3639076",
    "url": "https://doi.org/10.1145/3597503.3639076",
    "source": "https://openalex.org/W4394769417",
    "abstract": "Database Management Systems (DBMSs) process a given query by creating a query plan, which is subsequently executed, to compute the query's result. Deriving an efficient query plan is challenging, and both academia and industry have invested decades into researching query optimization. Despite this, DBMSs are prone to performance issues, where a DBMS produces an unexpectedly inefficient query plan that might lead to the slow execution of a query. Finding such issues is a longstanding problem and inherently difficult, because no ground truth information on an expected execution time exists. In this work, we propose Cardinality Estimation Restriction Testing (CERT), a novel technique that finds performance issues through the lens of cardinality estimation. Given a query on a database, CERT derives a more restrictive query (e.g., by replacing a LEFT JOIN with an INNER JOIN), whose estimated number of rows should not exceed the estimated number of rows for the original query. CERT tests cardinality estimation specifically, because it was shown to be the most important part for query optimization; thus, we expect that finding and fixing cardinality-estimation issues might result in the highest performance gains. In addition, we found that other kinds of query optimization issues can be exposed by unexpected estimated cardinalities, which can also be found by CERT. CERT is a black-box technique that does not require access to the source code; DBMSs expose query plans via the EXPLAIN statement. CERT eschews executing queries, which is costly and prone to performance fluctuations. We evaluated CERT on three widely used and mature DBMSs, MySQL, TiDB, and CockroachDB. CERT found 13 unique issues, of which 2 issues were fixed and 9 confirmed by the developers. We expect that this new angle on finding performance bugs will help DBMS developers in improving DMBSs' performance.",
    "abstractSource": "https://openalex.org/W4394769417"
  },
  {
    "id": "W4402442384",
    "title": "DBStorm: Generating Various Effective Workloads for Testing Isolation Levels",
    "authors": [
      "Keqiang Li",
      "Siyang Weng",
      "Lyu Ni",
      "Chengcheng Yang",
      "Rong Zhang",
      "Xuan Zhou",
      "Aoying Zhou"
    ],
    "year": 2024,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Workload Generation"
    ],
    "doi": "https://doi.org/10.1145/3650212.3680318",
    "url": "https://doi.org/10.1145/3650212.3680318",
    "source": "https://openalex.org/W4402442384",
    "abstract": "Isolation level (IL) acts as a correctness contract between applications and DBMSs. Problematic IL implementations would cause incorrect transaction execution results and erroneous database states. However, existing studies could not efficiently generate various effective workloads for IL test. The core challenges come from the requirements of (a) black-box testing (trigger the IL code of a closed source DBMS), (b) effective testing (evade redundant and ineffective testing), and (c) anomaly-sensitive testing (test various ILs in a distinguishable way). For black-box testing, we investigate the IL implementations of 15 popular DBMSs and discover that they follow a generic framework that utilizes conflict graphs to manage all conflicts of a workload, and performs a verification policy to prevent non-serializable anomalies. For effective testing, we propose a lightweight data state mirroring method, which helps generate SQL operations that precisely access its expected records and participate the formation of specific conflict graphs. We also propose an efficient history-independent approach to generate dissimilar conflict graphs. It guarantees the graph generation overhead is irrelevant to the scale of historical graphs. For anomaly-sensitive testing, we propose an implantation-based approach to orchestrate conflict record accesses and inject them into different transactions according to the anomaly definition. Our approach outperforms existing approaches in testing effectiveness, efficiency, and coverage. Practically, we have successfully found 33 bugs in popular DBMSs.",
    "abstractSource": "https://openalex.org/W4402442384"
  },
  {
    "id": "D88b7a5ee2406a028b4",
    "title": "Detecting Logic Bugs in Database Engines via Equivalent Expression Transformation",
    "authors": [
      "Zu-Ming Jiang",
      "Zhendong Su"
    ],
    "year": 2024,
    "venue": "OSDI",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/osdi24/presentation/jiang",
    "source": "https://dblp.org/rec/conf/osdi/Jiang024",
    "abstract": "Database management systems (DBMSs) are crucial for storing and fetching data. To improve the reliability of such systems, approaches have been proposed to detect logic bugs that cause DBMSs to process data incorrectly. These approaches manipulate queries and check whether the query results produced by DBMSs follow the expectations. However, such query-level manipulation cannot handle complex query semantics and thus needs to limit the patterns of generated queries, degrading testing effectiveness. In this paper, we tackle the problem using a fine-grained methodology—expression-level manipulation—which empowers the proposed approach to be applicable to arbitrary queries. To find logic bugs in DBMSs, we design a novel and general approach, equivalent expression transformation (EET). Our core idea is that manipulating expressions of a query in a semantic-preserving manner also preserves the semantics of the entire query and is independent of query patterns. EET validates DBMSs by checking whether the transformed queries still produce the same results as the corresponding original queries. We realize our approach and evaluate it on 5 widely used and extensively tested DBMSs: MySQL, PostgreSQL, SQLite, ClickHouse, and TiDB. In total, EET found 66 unique bugs, 35 of which are logic bugs. We expect the generality and effectiveness of EET to inspire follow-up research and benefit the reliability of many DBMSs.",
    "abstractSource": "https://www.usenix.org/conference/osdi24/presentation/jiang"
  },
  {
    "id": "W4391558431",
    "title": "Detecting Logic Bugs in Graph Database Management Systems via Injective and Surjective Graph Query Transformation",
    "authors": [
      "Yuancheng Jiang",
      "Jiahao Liu",
      "Jinsheng Ba",
      "Roland H. C. Yap",
      "Zhenkai Liang",
      "Manuel Rigger"
    ],
    "year": 2024,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Metamorphic Testing"
    ],
    "doi": "https://doi.org/10.1145/3597503.3623307",
    "url": "https://doi.org/10.1145/3597503.3623307",
    "source": "https://openalex.org/W4391558431",
    "abstract": "Graph Database Management Systems (GDBMSs) store graphs as data. They are used naturally in applications such as social networks, recommendation systems and program analysis. However, they can be affected by logic bugs, which cause the GDBMSs to compute incorrect results and subsequently affect the applications relying on them. In this work, we propose injective and surjective Graph Query Transformation (GQT) to detect logic bugs in GDBMSs. Given a query Q, we derive a mutated query Q', so that either their result sets are: (i) semantically equivalent; or (ii) variant based on the mutation to be either a subset or superset of each other. When the expected relationship between the results does not hold, a logic bug in the GDBMS is detected. The key insight to mutate Q is that the graph pattern in graph queries enables systematic query transformations derived from injective and surjective mappings of the directed edge sets between Q and Q'. We implemented injective and surjective Graph Query Transformation (GQT) as a tool called GraphGenie and evaluated it on 6 popular and mature GDBMSs. GraphGenie has found 25 unknown bugs, comprising 16 logic bugs, 3 internal errors, and 6 performance issues. Our results demonstrate the practicality and effectiveness of GraphGenie in detecting logic bugs in GDBMSs which has the potential for improving the reliability of applications relying on these GDBMSs.",
    "abstractSource": "https://openalex.org/W4391558431"
  },
  {
    "id": "W4399208693",
    "title": "Detecting Metadata-Related Logic Bugs in Database Systems via Raw Database Construction",
    "authors": [
      "Jiansen Song",
      "Wensheng Dou",
      "Yu Gao",
      "Ziyu Cui",
      "Yingying Zheng",
      "Dong Wang",
      "Wei Wang",
      "Jun Wei",
      "Tao Huang"
    ],
    "year": 2024,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Metadata"
    ],
    "doi": "https://doi.org/10.14778/3659437.3659445",
    "url": "https://doi.org/10.14778/3659437.3659445",
    "source": "https://openalex.org/W4399208693",
    "abstract": "Database Management Systems (DBMSs) are widely used to efficiently store and retrieve data. DBMSs usually support various metadata, e.g., integrity constraints for ensuring data integrity and indexes for locating data. DBMSs can further utilize these metadata to optimize query evaluation. However, incorrect metadata-related optimizations can introduce metadata-related logic bugs, which can cause a DBMS to return an incorrect query result for a given query. In this paper, we propose a general and effective testing approach, Raw database construction (Radar), to detect metadata-related logic bugs in DBMSs. Given a database db containing some metadata, Radar first constructs a raw database rawDb , which wipes out the metadata in db and contains the same data as db. Since db and rawDb have the same data, they should return the same query result for a given query. Any inconsistency in their returned query results indicates a metadata-related logic bug. To effectively detect metadata-related logic bugs, we further propose a metadata-oriented testing optimization strategy to focus on testing previously unseen metadata, thus detecting more metadata-related logic bugs quickly. We implement and evaluate Radar on five widely-used DBMSs, and have detected 42 bugs, of which 38 have been confirmed as new bugs and 16 have been fixed by DBMS developers.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3659437.3659445"
  },
  {
    "id": "Da58a763c6013bf26ec",
    "title": "Finding Cross-Rule Optimization Bugs in Datalog Engines",
    "authors": [
      "Chi Zhang",
      "Linzhang Wang",
      "Manuel Rigger"
    ],
    "year": 2024,
    "venue": "OOPSLA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Query Optimizer"
    ],
    "doi": "https://doi.org/10.1145/3649815",
    "url": "https://doi.org/10.1145/3649815",
    "source": "https://dblp.org/rec/journals/pacmpl/ZhangWR24",
    "arxiv": "https://arxiv.org/abs/2402.12863",
    "abstract": "Datalog is a popular and widely-used declarative logic programming language. Datalog engines apply many cross-rule optimizations; bugs in them can cause incorrect results. To detect such optimization bugs, we propose an automated testing approach called Incremental Rule Evaluation (IRE), which synergistically tackles the test oracle and test case generation problem. The core idea behind the test oracle is to compare the results of an optimized program and a program without cross-rule optimization; any difference indicates a bug in the Datalog engine. Our core insight is that, for an optimized, incrementally-generated Datalog program, we can evaluate all rules individually by constructing a reference program to disable the optimizations that are performed among multiple rules. Incrementally generating test cases not only allows us to apply the test oracle for every new rule generated—we also can ensure that every newly added rule generates a non-empty result with a given probability and eschew recomputing already-known facts. We implemented IRE as a tool named Deopt, and evaluated Deopt on four mature Datalog engines, namely Soufflé, CozoDB, μZ, and DDlog, and discovered a total of 30 bugs. Of these, 13 were logic bugs, while the remaining were crash and error bugs. Deopt can detect all bugs found by queryFuzz, a state-of-the-art approach. Out of the bugs identified by Deopt, queryFuzz might be unable to detect 5. Our incremental test case generation approach is efficient; for example, for test cases containing 60 rules, our incremental approach can produce 1.17× (for DDlog) to 31.02× (for Soufflé) as many valid test cases with non-empty results as the naive random method. We believe that the simplicity and the generality of the approach will lead to its wide adoption in practice.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3649815"
  },
  {
    "id": "W4403578332",
    "title": "Finding Logic Bugs in Spatial Database Engines via Affine Equivalent Inputs",
    "authors": [
      "Wenjing Deng",
      "Qiuyang Mang",
      "Chengyu Zhang",
      "Manuel Rigger"
    ],
    "year": 2024,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Spatial DB",
      "Metamorphic Testing"
    ],
    "doi": "https://doi.org/10.1145/3698810",
    "url": "https://doi.org/10.1145/3698810",
    "source": "https://openalex.org/W4403578332",
    "arxiv": "https://arxiv.org/abs/2410.12496",
    "abstract": "Spatial Database Management Systems (SDBMSs) aim to store, manipulate, and retrieve spatial data. SDBMSs are employed in various modern applications, such as geographic information systems, computer-aided design tools, and location-based services. However, the presence of logic bugs in SDBMSs can lead to incorrect results, substantially undermining the reliability of these applications. Detecting logic bugs in SDBMSs is challenging due to the lack of ground truth for identifying incorrect results. In this paper, we propose an automated geometry-aware generator to generate high-quality SQL statements for SDBMSs and a novel concept named Affine Equivalent Inputs (AEI) to validate the results of SDBMSs. We implemented them as a tool named Spatter (Spatial DBMSs Tester) for finding logic bugs in four popular SDBMSs: PostGIS, DuckDB Spatial, MySQL, and SQL Server. Our testing campaign detected 34 previously unknown and unique bugs in these SDBMS, of which 30 have been confirmed, and 18 have been already fixed. Our testing efforts have been well appreciated by the developers. Experimental results demonstrate that the geometry-aware generator significantly outperforms a naive random-shape generator in detecting unique bugs, and AEI can identify 14 logic bugs in SDBMSs that were overlooked by previous methodologies.",
    "abstractSource": "https://arxiv.org/abs/2410.12496"
  },
  {
    "id": "W4399156224",
    "title": "Keep It Simple: Testing Databases via Differential Query Plans",
    "authors": [
      "Jinsheng Ba",
      "Manuel Rigger"
    ],
    "year": 2024,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Query Plans",
      "DQP"
    ],
    "doi": "https://doi.org/10.1145/3654991",
    "url": "https://doi.org/10.1145/3654991",
    "source": "https://openalex.org/W4399156224",
    "abstract": "Query optimizers perform various optimizations, many of which have been proposed to optimize joins. It is pivotal that these optimizations are correct, meaning that they should be extensively tested. Besides manually written tests, automated testing approaches have gained broad adoption. Such approaches semi-randomly generate databases and queries. More importantly, they provide a so-called test oracle that can deduce whether the system's result is correct. Recently, researchers have proposed a novel testing approach called Transformed Query Synthesis (TQS) specifically designed to find logic bugs in join optimizations. TQS is a sophisticated approach that splits a given input table into several sub-tables and validates the results of the queries that join these sub-tables by retrieving the given table. We studied TQS's bug reports, and found that 14 of 15 unique bugs were reported by showing discrepancies in executing the same query with different query plans. Therefore, in this work, we propose a simple alternative approach to TQS. Our approach enforces different query plans for the same query and validates that the results are consistent. We refer to this approach as Differential Query Plan (DQP) testing. DQP can reproduce 14 of the 15 unique bugs found by TQS, and found 26 previously unknown and unique bugs. These results demonstrate that a simple approach with limited novelty can be as effective as a complex, conceptually appealing approach. Additionally, DQP is complementary to other testing approaches for finding logic bugs. 81% of the logic bugs found by DQP cannot be found by NoREC and TLP, whereas DQP overlooked 86% of the bugs found by NoREC and TLP. We hope that the practicality of our approach---we implemented in less than 100 lines of code per system---will lead to its wide adoption.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3654991"
  },
  {
    "id": "W4394746056",
    "title": "Mozi: Discovering DBMS Bugs via Configuration-Based Equivalent Transformation",
    "authors": [
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Mingzhe Wang",
      "C. P. Sun",
      "Yu Jiang"
    ],
    "year": 2024,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Metamorphic Testing",
      "Configuration"
    ],
    "doi": "https://doi.org/10.1145/3597503.3639112",
    "url": "https://doi.org/10.1145/3597503.3639112",
    "source": "https://openalex.org/W4394746056",
    "abstract": "Testing database management systems (DBMSs) is a complex task. Traditional approaches, such as metamorphic testing, need a precise comprehension of the SQL specification to create diverse inputs with equivalent semantics. The vagueness and intricacy of the SQL specification make it challenging to accurately model query semantics, thereby posing difficulties in testing the correctness and performance of DBMSs. To address this, we propose Mozi, a framework that finds DBMS bugs via configuration-based equivalent transformation. The key idea behind Mozi is to compare the results of equivalent DBMSs with different configurations, rather than between semantically equivalent queries. The framework involves analyzing the query plan, changing configurations to transform the DBMS to an equivalent one, and re-executing the query to compare the results using various test oracles. For example, detecting differences in query results indicates correctness bugs, while observing faster execution times on the optimization-closed DBMS suggests performance bugs. We demonstrate the effectiveness of Mozi by evaluating it on four widely used DBMSs, namely MySQL, MariaDB, Clickhouse, and PostgreSQL. In the continuous testing, Mozi found a total of 101 previously unknown bugs, including 49 correctness and 52 performance bugs in four DBMSs. Among them, 90 bugs are confirmed and 57 bugs have been fixed. In addition, Mozi can be extended to other DBMS fuzzers for testing various types of bugs. With Mozi, testing DBMSs becomes simpler and more effective, potentially saving time and effort that would otherwise be spent on precisely modeling SQL specifications for testing purposes.",
    "abstractSource": "https://openalex.org/W4394746056"
  },
  {
    "id": "D88b45e6fb709986474",
    "title": "Plume: Efficient and Complete Black-Box Checking of Weak Isolation Levels",
    "authors": [
      "Si Liu",
      "Long Gu",
      "Hengfeng Wei",
      "David A. Basin"
    ],
    "year": 2024,
    "venue": "OOPSLA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1145/3689742",
    "url": "https://doi.org/10.1145/3689742",
    "source": "https://dblp.org/rec/journals/pacmpl/0003GWB24",
    "abstract": "Modern databases embrace weak isolation levels to cater for highly available transactions. However, weak isolation bugs have recently manifested in many production databases. This raises the concern of whether database implementations actually deliver their promised isolation guarantees in practice. In this paper we present Plume, the first efficient, complete, black-box checker for weak isolation levels. Plume builds on modular, fine-grained, transactional anomalous patterns, with which we establish sound and complete characterizations of representative weak isolation levels, including read committed, read atomicity, and transactional causal consistency. Plume leverages a novel combination of two techniques, vectors and tree clocks, to accelerate isolation checking. Our extensive assessment shows that Plume can reproduce all known violations in a large collection of anomalous database execution histories, detect new isolation bugs in three production databases along with informative counterexamples, find more weak isolation anomalies than the state-of-the-art checkers, and efficiently validate isolation guarantees under a wide variety of workloads.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3689742"
  },
  {
    "id": "W4394746180",
    "title": "Sedar: Obtaining High-Quality Seeds for DBMS Fuzzing via Cross-DBMS SQL Transfer",
    "authors": [
      "Jingzhou Fu",
      "Jie Liang",
      "Zhiyong Wu",
      "Yu Jiang"
    ],
    "year": 2024,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "Seed Transfer"
    ],
    "doi": "https://doi.org/10.1145/3597503.3639210",
    "url": "https://doi.org/10.1145/3597503.3639210",
    "source": "https://openalex.org/W4394746180",
    "abstract": "Effective DBMS fuzzing relies on high-quality initial seeds, which serve as the starting point for mutation. These initial seeds should incorporate various DBMS features to explore the state space thoroughly. While built-in test cases are typically used as initial seeds, many DBMSs lack comprehensive test cases, making it difficult to apply state-of-the-art fuzzing techniques directly. To address this, we propose Sedar which produces initial seeds for a target DBMS by transferring test cases from other DBMSs. The underlying insight is that many DBMSs share similar functionalities, allowing seeds that cover deep execution paths in one DBMS to be adapted for other DBMSs. The challenge lies in converting these seeds to a format supported by the grammar of the target database. Sedar follows a three-step process to generate seeds. First, it executes existing SQL test cases within the DBMS they were designed for and captures the schema information during execution. Second, it utilizes large language models (LLMs) along with the captured schema information to guide the generation of new test cases based on the responses from the LLM. Lastly, to ensure that the test cases can be properly parsed and mutated by fuzzers, Sedar temporarily comments out unparsable sections for the fuzzers and uncomments them after mutation. We integrate Sedar into the DBMS fuzzers Sqirrel and Griffin, targeting DBMSs such as Virtuoso, MonetDB, DuckDB, and ClickHouse. Evaluation results demonstrate significant improvements in both fuzzers. Specifically, compared to Sqirrel and Griffin with non-transferred seeds, Sedar enhances code coverage by 72.46%-214.84% and 21.40%-194.46%; compared to Sqirrel and Griffin with native test cases of these DBMSs as initial seeds, incorporating the transferred seeds of Sedar results in an improvement in code coverage by 4.90%-16.20% and 9.73%-28.41%. Moreover, Sedar discovered 70 new vulnerabilities, with 60 out of them being uniquely found by Sedar with transferred seeds, and 19 of them have been assigned with CVEs.",
    "abstractSource": "https://openalex.org/W4394746180"
  },
  {
    "id": "W4409218499",
    "title": "Semantic Conformance Testing of Relational DBMS",
    "authors": [
      "Shuang Liu",
      "Chenglin Tian",
      "Jun Sun",
      "Ruifeng Wang",
      "Wei Lu",
      "Yongxin Zhao",
      "Yinxing Xue",
      "Junjie Wang",
      "Xiaoyong Du"
    ],
    "year": 2024,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "SQL Semantics",
      "Conformance"
    ],
    "doi": "https://doi.org/10.14778/3712221.3712247",
    "url": "https://doi.org/10.14778/3712221.3712247",
    "source": "https://openalex.org/W4409218499",
    "abstract": "Relational DBMS implementations are expected to adhere to SQL standards. However, there are currently no tools available that can automatically verify this conformance. The main reasons are twofold. First, the SQL standard specification, documented in natural language, tends to be ambiguous and is not directly executable. Second, it is difficult to generate test queries that thoroughly cover all aspects, e.g., keywords and parameters, defined in the SQL specification. In this work, we introduce the first method for semantic conformance testing of RDBMSs. Our contributions are threefold. Firstly, we formally define the denotational semantics of SQL and implement them in Prolog, creating an executable reference RDBMS for differential testing against existing RDBMSs. Secondly, we propose three coverage criteria based on these formal semantics, along with a coverage-guided query generation algorithm that effectively generates queries achieving high semantic coverage. Lastly, we apply our approach to six widely-used and thoroughly tested RDBMSs, e.g., MySQL, PostgreSQL and OceanBase, uncovering 19 bugs and 13 inconsistencies, all of which are confirmed by RDBMS developers.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3712221.3712247"
  },
  {
    "id": "D94c01ebc90a4023601",
    "title": "SQLess: Dialect-Agnostic SQL Query Simplification",
    "authors": [
      "Li Lin",
      "Zongyin Hao",
      "Chengpeng Wang",
      "Zhuangda Wang",
      "Rongxin Wu",
      "Gang Fan"
    ],
    "year": 2024,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Bug Reproduction",
      "SQL"
    ],
    "doi": "https://doi.org/10.1145/3650212.3680317",
    "url": "https://doi.org/10.1145/3650212.3680317",
    "source": "https://dblp.org/rec/conf/issta/LinHWWWF24",
    "abstract": "Database Management Systems (DBMSs) are fundamental to numerous enterprise applications. Due to the significance of DBMSs, various testing techniques have been proposed to detect DBMS bugs. However, to trigger deep bugs, most of the existing techniques focus on generating lengthy and complex queries which burdens developers with the difficult of debugging. Therefore, SQL query simplification, which aims to reduce lengthy SQL queries without compromising their ability to detect bugs, is highly demanded. To bridge this gap, we introduce SQLess, an innovative approach that employs a dialect-agnostic method for efficient and semantically correct SQL query simplification tailored for various DBMSs. Unlike previous works that have to depend on DBMS-specific grammar, SQLess utilizes an adaptive parser, which leverages error recovery and grammar expansion to support DBMS dialects. Moreover, SQLess performs a semantics-sensitive SQL query trimming, which leverages alias and dependency analysis to simplify SQL queries with preserving bug-triggering capability. We evaluate SQLess using two datasets from the state-of-theart database bug detection studies, encompassing six widely-used DBMSs and over 32,000 complex SQL queries. The results demonstrate SQLess’s superior performance: it achieves an average simplification rate of 72.45%, which significantly outperforms the stateof-the-art approaches by 84.91%.",
    "abstractSource": "https://openalex.org/W4402442395"
  },
  {
    "id": "D4d376f9801854472d8",
    "title": "Testing Graph Database Systems via Equivalent Query Rewriting",
    "authors": [
      "Qiuyang Mang",
      "Aoyang Fang",
      "Boxi Yu",
      "Hanfei Chen",
      "Pinjia He"
    ],
    "year": 2024,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB"
    ],
    "doi": "https://doi.org/10.1145/3597503.3639200",
    "url": "https://doi.org/10.1145/3597503.3639200",
    "source": "https://dblp.org/rec/conf/icse/MangFYCH24",
    "abstract": "Graph Database Management Systems (GDBMS), which utilize graph models for data storage and execute queries via graph traversals, have seen ubiquitous usage in real-world scenarios such as recommendation systems, knowledge graphs, and social networks. Much like Relational Database Management Systems (RDBMS), GDBMS are not immune to bugs. These bugs typically manifest as logic errors that yield incorrect results (e.g., omitting a node that should be included), performance bugs (e.g., long execution time caused by redundant graph scanning), and exception issues (e.g., unexpected or missing exceptions). This paper adapts Equivalent Query Rewriting (EQR) to GDBMS testing. EQR rewrites a GDBMS query into equivalent ones that trigger distinct query plans, and checks whether they exhibit discrepancies in system behaviors. To facilitate the realization of EQR, we propose a general concept called Abstract Syntax Graph (ASG). Its core idea is to embed the semantics of a base query into the paths of a graph, which can be utilized to generate new queries with customized properties (e.g., equivalence). Given a base query, an ASG is constructed and then an equivalent query can be generated by finding paths collectively carrying the complete semantics of the base query. To this end, we further design Random Walk Covering (RWC), a simple yet effective path covering algorithm. As a practical implementation of these ideas, we develop a tool GRev, which has successfully detected 22 previously unknown bugs across 5 popular GDBMS, with 15 of them being confirmed. In particular, 14 of the detected bugs are related to improper implementation of graph data retrieval in GDBMS, which is challenging to identify for existing techniques.",
    "abstractSource": "https://openalex.org/W4394745495"
  },
  {
    "id": "W4402442355",
    "title": "Testing Graph Database Systems with Graph-State Persistence Oracle",
    "authors": [
      "Shuang Liu",
      "lan junhao",
      "Xiaoning Du",
      "Jiyuan Li",
      "Wei Lü",
      "Jiajun Jiang",
      "Xiaoyong Du"
    ],
    "year": 2024,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Test Oracles"
    ],
    "doi": "https://doi.org/10.1145/3650212.3680311",
    "url": "https://doi.org/10.1145/3650212.3680311",
    "source": "https://openalex.org/W4402442355",
    "abstract": "Graph Database Management Systems (GDBMSs) store data in a graph format, facilitating rapid querying of nodes and relationships. This structure is particularly advantageous for applications like social networks and recommendation systems, which often involve frequent writing operations—such as adding new nodes, creating relationships, or modifying existing data—that potentially introduce bugs. However, existing GDBMS testing approaches tend to overlook these writing functionalities, failing to detect bugs arising from such operations. In this paper we present GraspDB, the first metamorphic testing approach specifically designed to identify bugs related to writing operations in graph database systems. GraspDB employs the Graph-State Persistence oracle, which is based on the Labeled Property Graph Isomorphism (LPG-Isomorphism) and Labeled Property Subgraph Isomorphism (LPSG-Isomorphism) relations. We also develop three classes of mutation rules aimed at engaging more diverse writing-related code logic. GraspDB has successfully detected 77 unique, previously unknown bugs across four popular open source graph database engines, among which 58 bugs are confirmed by developers, 43 bugs have been fixed and 31 are related to writing operations.",
    "abstractSource": "https://openalex.org/W4402442355"
  },
  {
    "id": "W4402442617",
    "title": "Testing Gremlin-Based Graph Database Systems via Query Disassembling",
    "authors": [
      "Yingying Zheng",
      "Wensheng Dou",
      "Lei Tang",
      "Ziyu Cui",
      "Yu Gao",
      "Jiansen Song",
      "Liang Xu",
      "Jiaxin Zhu",
      "Wei Wang",
      "Jun Wei",
      "Zhong Hua",
      "Huang Tao"
    ],
    "year": 2024,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Query Disassembling"
    ],
    "doi": "https://doi.org/10.1145/3650212.3680392",
    "url": "https://doi.org/10.1145/3650212.3680392",
    "source": "https://openalex.org/W4402442617",
    "abstract": "Graph Database Systems (GDBs) support efficiently storing and retrieving graph data, and have become a critical component in many important applications. Many widely-used GDBs utilize the Gremlin query language to create, modify, and retrieve data in graph databases, in which developers can assemble a sequence of Gremlin APIs to perform a complex query. However, incorrect implementations and optimizations of GDBs can introduce logic bugs, which can cause Gremlin queries to return incorrect query results, e.g., omitting vertices in a graph database. In this paper, we propose Query Di sassembling (QuDi), an effective testing technique to automatically detect logic bugs in Gremlin-based GDBs. Given a Gremlin query Q, QuDi disassembles Q into a sequence of atomic graph traversals TList, which shares the equivalent execution semantics with Q. If the execution results of Q and TList are different, a logic bug is revealed in the target GDB. We evaluate QuDi on six popular GDBs, and have found 25 logic bugs in these GDBs, 10 of which have been confirmed as previously-unknown bugs by GDB developers.",
    "abstractSource": "https://openalex.org/W4402442617"
  },
  {
    "id": "W7242733079",
    "title": "Towards Generic Database Management System Fuzzing",
    "authors": [
      "Yupeng Yang",
      "Yongheng Chen",
      "钟锐",
      "Jizhou Chen",
      "Wenke Lee"
    ],
    "year": 2024,
    "venue": "USENIX Security",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "SQL Dialects"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/usenixsecurity24/presentation/yang-yupeng",
    "source": "https://openalex.org/W7242733079",
    "abstract": "Database Management Systems play an indispensable role in modern cyberspace. While multiple fuzzing frameworks have been proposed in recent years to test relational (SQL) DBMSs to improve their security, non-relational (NoSQL) DBMSs have yet to experience the same scrutiny and lack an effective testing solution in general. In this work, we identify three limitations of existing approaches when extended to fuzz the DBMSs effectively in general: being non-generic, using static constraints, and generating loose data dependencies. Then, we propose effective solutions to address these limitations. We implement our solutions into an end-to-end fuzzing framework, BUZZBEE, which can effectively fuzz both relational and non-relational DBMSs. BUZZBEE successfully discovered 40 vulnerabilities in eight DBMSs of four different data models, of which 25 have been fixed with 4 new CVEs assigned. In our evaluation, BUZZBEE outperforms state-of-the-art generic fuzzers by up to 177% in terms of code coverage and discovers 30x more bugs than the second-best fuzzer for non-relational DBMSs, while achieving comparable results with specialized SQL fuzzers for the relational counterpart.",
    "abstractSource": "https://www.usenix.org/conference/usenixsecurity24/presentation/yang-yupeng"
  },
  {
    "id": "W4404341122",
    "title": "Understanding and Reusing Test Suites Across Database Systems",
    "authors": [
      "Shian Zhong",
      "Manuel Rigger"
    ],
    "year": 2024,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Test Suites",
      "Reuse"
    ],
    "doi": "https://doi.org/10.1145/3698829",
    "url": "https://doi.org/10.1145/3698829",
    "source": "https://openalex.org/W4404341122",
    "arxiv": "https://arxiv.org/abs/2410.21731",
    "abstract": "Database Management System (DBMS) developers have implemented extensive test suites to test their DBMSs. For example, the SQLite test suites contain over 92 million lines of code. Despite these extensive efforts, test suites are not systematically reused across DBMSs, leading to wasted effort. Integration is challenging, as test suites use various test case formats and rely on unstandardized test runner features. We present a unified test suite, SQuaLity, in which we integrated test cases from three widely-used DBMSs, SQLite, PostgreSQL, and DuckDB. In addition, we present an empirical study to determine the potential of reusing these systems' test suites. Our results indicate that reusing test suites is challenging: First, test formats and test runner commands vary widely; for example, SQLite has 4 test runner commands, while MySQL has 112 commands with additional features, to, for example, execute file operations or interact with a shell. Second, while some test suites contain mostly standard-compliant statements (e.g., 99% in SQLite), other test suites mostly test non-standardized functionality (e.g., 31% of statements in the PostgreSQL test suite are nonstandardized). Third, test reuse is complicated by various explicit and implicit dependencies, such as the need to set variables and configurations, certain test cases requiring extensions not present by default, and query results depending on specific clients. Despite the above findings, we have identified 3 crashes, 3 hangs, and multiple compatibility issues across four different DBMSs by executing test suites across DBMSs, indicating the benefits of reuse. Overall, this work represents the first step towards test-case reuse in the context of DBMSs, and we hope that it will inspire follow-up work on this important topic.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3698829"
  },
  {
    "id": "W4394745231",
    "title": "Understanding Transaction Bugs in Database Systems",
    "authors": [
      "Ziyu Cui",
      "Wensheng Dou",
      "Yu Gao",
      "Dong Wang",
      "Jiansen Song",
      "Yingying Zheng",
      "Tao Wang",
      "Rui Yang",
      "Kang Xu",
      "Yixin Hu",
      "Jun Wei",
      "Huang Tao"
    ],
    "year": 2024,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Empirical Study"
    ],
    "doi": "https://doi.org/10.1145/3597503.3639207",
    "url": "https://doi.org/10.1145/3597503.3639207",
    "source": "https://openalex.org/W4394745231",
    "abstract": "Transactions are used to guarantee data consistency and integrity in Database Management Systems (DBMSs), and have become an indispensable component in DBMSs. However, faulty designs and implementations of DBMSs' transaction processing mechanisms can introduce transaction bugs, and lead to severe consequences, e.g., incorrect database states and DBMS crashes. An in-depth understanding of real-world transaction bugs can significantly promote effective techniques in combating transaction bugs in DBMSs. In this paper, we conduct the first comprehensive study on 140 transaction bugs collected from six widely-used DBMSs, i.e., MySQL, PostgreSQL, SQLite, MariaDB, CockroachDB, and TiDB. We investigate these bugs from their bug manifestations, root causes, bug impacts and bug fixing. Our study reveals many interesting findings and provides useful guidance for transaction bug detection, testing, and verification.",
    "abstractSource": "https://openalex.org/W4394745231"
  },
  {
    "id": "D6921d0f98f95ee8555",
    "title": "Validating Database System Isolation Level Implementations with Version Certificate Recovery",
    "authors": [
      "Jack Clark",
      "Alastair F. Donaldson",
      "John Wickerson",
      "Manuel Rigger"
    ],
    "year": 2024,
    "venue": "EuroSys",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1145/3627703.3650080",
    "url": "https://doi.org/10.1145/3627703.3650080",
    "source": "https://dblp.org/rec/conf/eurosys/ClarkDWR24",
    "abstract": "Transactions are a key feature of database systems and isolation levels specify the behavior of concurrently executing transactions. Ensuring their correct behavior is crucial. Recently, many isolation anomalies have been found in production database systems. Checkers can be used to validate that a particular execution conforms to a desired isolation level. However, state-of-the-art checkers cannot handle predicate operations, which are both common in real-world workloads and essential for distinguishing between the repeatable read and serializable isolation levels. In this work, we address this issue by proposing an efficient white-box checker, Emme. Our key idea is to use information that is easily provided by database systems to efficiently check the isolation level of a given transaction history. We present version certificate recovery, a method of recovering the version order and each operation's version from the database system under test. For efficiency, we also propose the concept of an expected serialization order, which obviates the need to define and recover a version certificate for many serializable concurrency control protocols. We have implemented version certificate recovery for three widely used database systems---PostgreSQL, CockroachDB, and TiDB. We demonstrate that Emme is 1.2-3.6× faster than Elle, a state-of-the-art checker. Using the expected serialization order, we obtain a further speedup of 34-430× compared to Emme when checking histories containing predicate operations. We show that our approach can identify invalid histories that cannot be detected by Elle and also show that it can find realistic bugs purposely introduced by an engineer.",
    "abstractSource": "https://openalex.org/W4394923485"
  },
  {
    "id": "D53d1dddd556bf4f887",
    "title": "When Amnesia Strikes: Understanding and Reproducing Data Loss Bugs with Fault Injection",
    "authors": [
      "Maria Ramos",
      "João Azevedo",
      "Kyle Kingsbury",
      "José Pereira",
      "Tânia Esteves",
      "Ricardo Macedo",
      "João Paulo"
    ],
    "year": 2024,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fault Injection",
      "Data Loss"
    ],
    "doi": "https://doi.org/10.14778/3681954.3681980",
    "url": "https://doi.org/10.14778/3681954.3681980",
    "source": "https://dblp.org/rec/journals/pvldb/RamosAKPEMP24",
    "abstract": "We present LazyFS, a new fault injection tool that simplifies the debugging and reproduction of complex data durability bugs experienced by databases, key-value stores, and other data-centric systems in crashes. Our tool simulates persistence properties of POSIX file systems (e.g., operations ordering and atomicity) and enables users to inject lost and torn write faults with a precise and controlled approach. Further, it provides profiling information about the system's operations flow and persisted data, enabling users to better understand the root cause of errors. We use LazyFS to study seven important systems: PostgreSQL, etcd, Zookeeper, Redis, LevelDB, PebblesDB, and Lightning Network. Our fault injection campaign shows that LazyFS automates and facilitates the reproduction of five known bug reports containing manual and complex reproducibility steps. Further, it aids in understanding and reproducing seven ambiguous bugs reported by users. Finally, LazyFS is used to find eight new bugs, which lead to data loss, corruption, and unavailability.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3681954.3681980"
  },
  {
    "id": "D39a7d0ec6a880256fa",
    "title": "WingFuzz: Implementing Continuous Fuzzing for DBMSs",
    "authors": [
      "Jie Liang",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Yiyuan Bai",
      "Qiang Zhang",
      "Yu Jiang"
    ],
    "year": 2024,
    "venue": "USENIX ATC",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/atc24/presentation/liang",
    "source": "https://dblp.org/rec/conf/usenix/0006WFBZ024",
    "abstract": "Database management systems (DBMSs) are critical components within software ecosystems, and their security and stability are paramount. In recent years, fuzzing has emerged as a prominent automated testing technique, effectively identifying vulnerabilities in various DBMSs. Nevertheless, many of these fuzzers require specific adaptation for a DBMS with a particular version. Employing these techniques to test enterprise-level DBMSs continuously poses challenges due to the diverse specifications of DBMSs and the code changes in their rapid version evolution. In this paper, we present the industry practice of implementing continuous DBMS fuzzing on enterprise-level DBMSs like ClickHouse. We summarize three main obstacles in implementing, namely the diverse SQL grammar in test case generation, the ongoing evolution of codebase in continuous testing, and the disturbance of noises during anomaly analysis. We propose WingFuzz, which utilizes specification-based mutator generation, corpus-driven evolving code fuzzing, and noise-resilient anomaly assessment to address them. By working with the engineers in continuous DBMS fuzzing, we have found a total of 236 previously undiscovered bugs in 12 widely-used enterprise-level DBMSs including ClickHouse, DamengDB, and TenDB. Due to its favorable test results, our efforts received recognition and cooperation invitations from some DBMS vendors. For example, ClickHouse’s CTO praised: \"Which tool did you use to find this test case? We need to integrate it into our CI.\" and WingFuzz has been successfully integrated into its development process.",
    "abstractSource": "https://www.usenix.org/conference/atc24/presentation/liang"
  },
  {
    "id": "W7134134474",
    "title": "A Comprehensive Survey on Database Management System Fuzzing: Techniques, Taxonomy and Experimental Comparison",
    "authors": [
      "Xiyue Gao",
      "Zhuang Liu",
      "Jiangtao Cui",
      "Hui Li",
      "Hui Zhang",
      "Kewei Wei",
      "Kankan Zhao"
    ],
    "year": 2023,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Survey",
      "Fuzzing"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2311.06728",
    "url": "https://arxiv.org/abs/2311.06728",
    "source": "https://dblp.org/rec/journals/corr/abs-2311-06728",
    "abstract": "Database Management System (DBMS) fuzzing is an automated testing technique aimed at detecting errors and vulnerabilities in DBMSs by generating, mutating, and executing test cases. It not only reduces the time and cost of manual testing but also enhances detection coverage, providing valuable assistance in developing commercial DBMSs. Existing fuzzing surveys mainly focus on general-purpose software. However, DBMSs are different from them in terms of internal structure, input/output, and test objectives, requiring specialized fuzzing strategies. Therefore, this paper focuses on DBMS fuzzing and provides a comprehensive review and comparison of the methods in this field. We first introduce the fundamental concepts. Then, we systematically define a general fuzzing procedure and decompose and categorize existing methods. Furthermore, we classify existing methods from the testing objective perspective, covering various components in DBMSs. For representative works, more detailed descriptions are provided to analyze their strengths and limitations. To objectively evaluate the performance of each method, we present an open-source DBMS fuzzing toolkit, OpenDBFuzz. Based on this toolkit, we conduct a detailed experimental comparative analysis of existing methods and finally discuss future research directions.",
    "abstractSource": "https://arxiv.org/abs/2311.06728"
  },
  {
    "id": "D119a0e462b18594d93",
    "title": "Dependency-Aware Metamorphic Testing of Datalog Engines",
    "authors": [
      "Muhammad Numair Mansur",
      "Valentin Wüstholz",
      "Maria Christakis"
    ],
    "year": 2023,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Metamorphic Testing"
    ],
    "doi": "https://doi.org/10.1145/3597926.3598052",
    "url": "https://doi.org/10.1145/3597926.3598052",
    "source": "https://dblp.org/rec/conf/issta/MansurWC23",
    "abstract": "Datalog is a declarative query language with wide applicability, especially in program analysis. Queries are evaluated by Datalog engines, which are complex and thus prone to returning incorrect results. Such bugs, called query bugs, may compromise the soundness of upstream program analyzers, having potentially detrimental consequences in safety-critical settings. To address this issue, we develop a metamorphic testing approach for detecting query bugs in Datalog engines. In comparison to existing work, our approach is based on rich precedence information capturing dependencies among relations in the program. This enables much more general and effective metamorphic transformations. We implement our approach in DLSmith, which detected 16 previously unknown query bugs in four Datalog engines.",
    "abstractSource": "https://openalex.org/W4384154415"
  },
  {
    "id": "Dae079321ffc71efd08",
    "title": "Detecting Isolation Bugs via Transaction Oracle Construction",
    "authors": [
      "Wensheng Dou",
      "Ziyu Cui",
      "Qianwang Dai",
      "Jiansen Song",
      "Dong Wang",
      "Yu Gao",
      "Wei Wang",
      "Jun Wei",
      "Lei Chen",
      "Hanmo Wang",
      "Hua Zhong",
      "Tao Huang"
    ],
    "year": 2023,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation",
      "Test Oracles"
    ],
    "doi": "https://doi.org/10.1109/ICSE48619.2023.00101",
    "url": "https://doi.org/10.1109/ICSE48619.2023.00101",
    "source": "https://dblp.org/rec/conf/icse/DouCDSWGWWCWZH23",
    "abstract": "Transactions are used to maintain the data integrity of databases, and have become an indispensable feature in modern Database Management Systems (DBMSs). Despite extensive efforts in testing DBMSs and verifying transaction processing mechanisms, isolation bugs still exist in widely-used DBMSs when these DBMSs violate their claimed transaction isolation levels. Isolation bugs can cause severe consequences, e.g., incorrect query results and database states. In this paper, we propose a novel transaction testing approach, Transaction oracle construction (Troc), to automatically detect isolation bugs in DBMSs. The core idea of Troc is to decouple a transaction into independent statements, and execute them on their own database views, which are constructed under the guidance of the claimed transaction isolation level. Any divergence between the actual transaction execution and the independent statement execution indicates an isolation bug. We implement and evaluate Troc on three widely-used DBMSs, i.e., MySQL, MariaDB, and TiDB. We have detected 5 previously-unknown isolation bugs in the latest versions of these DBMSs.",
    "abstractSource": "https://openalex.org/W4384345799"
  },
  {
    "id": "W4380433204",
    "title": "Detecting Logic Bugs of Join Optimizations in DBMS",
    "authors": [
      "Xiu Tang",
      "Sai Wu",
      "Dongxiang Zhang",
      "Feifei Li",
      "Gang Chen"
    ],
    "year": 2023,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Join Optimizer"
    ],
    "doi": "https://doi.org/10.1145/3588909",
    "url": "https://doi.org/10.1145/3588909",
    "source": "https://openalex.org/W4380433204",
    "arxiv": "https://arxiv.org/abs/2602.21955",
    "abstract": "Generation-based testing techniques have shown their effectiveness in detecting logic bugs of DBMS, which are often caused by improper implementation of query optimizers. Nonetheless, existing generation-based debug tools are limited to single-table queries and there is a substantial research gap regarding multi-table queries with join operators. In this paper, we propose TQS, a novel testing framework targeted at detecting logic bugs derived by queries involving multi-table joins. Given a target DBMS, TQS achieves the goal with two key components: Data-guided Schema and Query Generation (DSG) and Knowledge-guided Query Space Exploration (KQE). DSG addresses the key challenge of multi-table query debugging: how to generate ground-truth (query, result) pairs for verification. It adopts the database normalization technique to generate a testing schema and maintains a bitmap index for result tracking. To improve debug efficiency, DSG also artificially inserts some noises into the generated data. To avoid repetitive query space search, KQE forms the problem as isomorphic graph set discovery and combines the graph embedding and weighted random walk for query generation. We evaluated TQS on four popular DBMSs: MySQL, MariaDB, TiDB and PolarDB. Experimental results show that TQS is effective in finding logic bugs of join optimization in database management systems. It successfully detected 115 bugs within 24 hours, including 31 bugs in MySQL, 30 in MariaDB, 31 in TiDB, and 23 in PolarDB respectively.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3588909"
  },
  {
    "id": "Df6ffb4d7d868d21d31",
    "title": "Detecting Transactional Bugs in Database Engines via Graph-Based Oracle Construction",
    "authors": [
      "Zu-Ming Jiang",
      "Si Liu",
      "Manuel Rigger",
      "Zhendong Su"
    ],
    "year": 2023,
    "venue": "OSDI",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Graph DB",
      "Test Oracles"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/osdi23/presentation/jiang",
    "source": "https://dblp.org/rec/conf/osdi/JiangLR023",
    "abstract": "Transactions are an important feature of database management systems (DBMSs), as they provide the ACID guarantees for a sequence of database operations. Consequently, approaches have been proposed to automatically find transactional bugs in DBMSs. However, they cannot handle complex operations and predicates common in real-world database queries, and thus miss bugs. This paper introduces a general, effective technique for finding transactional bugs in DBMSs that supports complex SQL queries and predicates. At the conceptual level, we address the test-oracle problem by constructing semantically-equivalent test cases based on fine-grained statement-level dependencies in transactions. At the technical level, we introduce (1) statement-dependency graphs to describe dependencies among SQL statements in transactions, (2) SQL-level instrumentation to capture possible statement-level dependencies, and (3) transactional oracle construction to generate semantically-equivalent test cases using statement-dependency graphs. We also establish the correctness of our approach in generating semantically-equivalent test cases. We have realized our technique as a tool, TxCheck, and evaluated it on three widely-used and well-tested DBMSs, namely TiDB, MySQL, and MariaDB. In total, TxCheck found 56 unique bugs, 52 of which have been confirmed and 18 already fixed. We believe that TxCheck can help solidify DBMSs’ support for transactions thanks to its generality and effectiveness.",
    "abstractSource": "https://www.usenix.org/conference/osdi23/presentation/jiang"
  },
  {
    "id": "W7242730557",
    "title": "DynSQL: Stateful Fuzzing for Database Management Systems with Complex and Valid SQL Query Generation",
    "authors": [
      "Zu-Ming Jiang",
      "Jia-Ju Bai",
      "Zhendong Su"
    ],
    "year": 2023,
    "venue": "USENIX Security",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "DynSQL"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/usenixsecurity23/presentation/jiang-zu-ming",
    "source": "https://openalex.org/W7242730557",
    "abstract": "Database management systems (DBMSs) are essential parts of modern software. To ensure the security of DBMSs, recent approaches apply fuzzing to testing DBMSs by automatically generating SQL queries. However, existing DBMS fuzzers are limited in generating complex and valid queries, as they heavily rely on their predefined grammar models and fixed knowledge about DBMSs, but do not capture DBMS-specific state information. As a result, these approaches miss many deep bugs in DBMSs. In this paper, we propose a novel stateful fuzzing approach to effectively test DBMSs and find deep bugs. Our basic idea is that after DBMSs process each SQL statement, there is useful state information that can be dynamically collected to facilitate later query generation. Based on this idea, our approach performs dynamic query interaction to incrementally generate complex and valid SQL queries, using the captured state information. To further improve the validity of generated queries, our approach uses the error status of query processing to filter out invalid test cases. We implement our approach as a fully automatic fuzzing framework, DynSQL. DynSQL is evaluated on 6 widely-used DBMSs (including SQLite, MySQL, MariaDB, PostgreSQL, MonetDB, and ClickHouse) and finds 40 unique bugs. Among these bugs, 38 have been confirmed, 21 have been fixed, and 19 have been assigned with CVE IDs. In our evaluation, DynSQL outperforms other state-of-the-art DBMS fuzzers, achieving 41% higher code coverage and finding many bugs missed by other fuzzers.",
    "abstractSource": "https://www.usenix.org/conference/usenixsecurity23/presentation/jiang-zu-ming"
  },
  {
    "id": "D03097db45f836f58bf",
    "title": "Efficient Black-box Checking of Snapshot Isolation in Databases",
    "authors": [
      "Kaile Huang",
      "Si Liu",
      "Zhenge Chen",
      "Hengfeng Wei",
      "David A. Basin",
      "Haixiang Li",
      "Anqun Pan"
    ],
    "year": 2023,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.14778/3583140.3583145",
    "url": "https://doi.org/10.14778/3583140.3583145",
    "source": "https://dblp.org/rec/journals/pvldb/HuangLCWBLP23",
    "arxiv": "https://arxiv.org/abs/2301.07313",
    "abstract": "Snapshot isolation (SI) is a prevalent weak isolation level that avoids the performance penalty imposed by serializability and simultaneously prevents various undesired data anomalies. Nevertheless, SI anomalies have recently been found in production cloud databases that claim to provide the SI guarantee. Given the complex and often unavailable internals of such databases, a black-box SI checker is highly desirable. In this paper we present PolySI, a black-box checker that efficiently checks SI and provides understandable counterexamples upon detecting violations. PolySI builds on a characterization of SI using generalized polygraphs (GPs), for which we establish its soundness and completeness. PolySI employs an SMT solver and also accelerates SMT solving by utilizing a compact constraint encoding of GPs and domain-specific optimizations for pruning constraints. As our extensive assessment demonstrates, PolySI successfully reproduces all of 2477 known SI anomalies, detects novel SI violations in three production cloud databases, identifies their causes, outperforms the state-of-the-art black-box checkers under a wide range of workloads, and can scale up to large workloads.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3583140.3583145"
  },
  {
    "id": "W4384154496",
    "title": "GDsmith: Detecting Bugs in Cypher Graph Database Engines",
    "authors": [
      "Ziyue Hua",
      "Wei Ting Lin",
      "Luyao Ren",
      "Zongyang Li",
      "Lu Zhang",
      "Wenpin Jiao",
      "Tao Xie"
    ],
    "year": 2023,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "GDsmith"
    ],
    "doi": "https://doi.org/10.1145/3597926.3598046",
    "url": "https://doi.org/10.1145/3597926.3598046",
    "source": "https://openalex.org/W4384154496",
    "abstract": "Graph database engines stand out in the era of big data for their efficiency of modeling and processing linked data. To assure high quality of graph database engines, it is highly critical to conduct automatic test generation for graph database engines, e.g., random test generation, the most commonly adopted approach in practice. However, random test generation faces the challenge of generating complex inputs (i.e., property graphs and queries) for producing non-empty query results; generating such type of inputs is important especially for detecting wrong-result bugs. To address this challenge, in this paper, we propose GDsmith, the first approach for testing Cypher graph database engines. GDsmith ensures that each randomly generated query satisfies the semantic requirements. To increase the probability of producing complex queries that return non-empty results, GDsmith includes two new techniques: graph-guided generation of complex pattern combinations and data-guided generation of complex conditions. Our evaluation results demonstrate that GDsmith is effective and efficient for producing complex queries that return non-empty results for bug detection, and substantially outperforms the baselines. GDsmith successfully detects 28 bugs on the released versions of three highly popular open-source graph database engines and receives positive feedback from their developers.",
    "abstractSource": "https://openalex.org/W4384154496"
  },
  {
    "id": "D197778a088d62c7f5e",
    "title": "Leopard: A Black-Box Approach for Efficiently Verifying Various Isolation Levels",
    "authors": [
      "Keqiang Li",
      "Siyang Weng",
      "Peiyuan Liu",
      "Lyu Ni",
      "Chengcheng Yang",
      "Rong Zhang",
      "Xuan Zhou",
      "Jianghang Lou",
      "Gui Huang",
      "Weining Qian",
      "Aoying Zhou"
    ],
    "year": 2023,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1109/ICDE55515.2023.00061",
    "url": "https://doi.org/10.1109/ICDE55515.2023.00061",
    "source": "https://dblp.org/rec/conf/icde/LiWLNYZZLHQZ23",
    "abstract": "Isolation Levels (IL) act as correct contracts between applications and database management systems (DBMSs). The complex code logic and concurrent interactions among transactions make it a hard problem to expose violations of various ILs stated by DBMSs. With the recent proliferation of new DBMSs, especially the cloud ones, there is an urgent demand for a general way to verify various ILs. The core challenges come from the requirements of: (a) lightweight (verifying without modifying the application logic in workloads and the source code of DBMSs), (b) generality (verifying various ILs), and (c) efficiency (performing efficient verification on a long running workload). For lightweight, we propose to deduce transaction dependencies based on time intervals of operations collected from client-sides without touching the source code of DBMSs. For generality, based on a thorough analysis of existing concurrency control protocols, we summarize and abstract four mechanisms which can implement ILs in all commercial DBMSs we have investigated. For efficiency, we design a two-level pipeline to organize and sort massive time intervals in a time and memory conservative way; we propose a mechanism-mirrored verification to simulate the concurrency control protocols implemented in DBMSs for high throughputs. Leopard outperforms existing methods by up to 114× in verification time with a relative small memory usage. In practice, Leopard has a superpower to verify various ILs on any workload running on all commercial DBMSs. Moreover, it has successfully discovered 23 bugs that cannot be found by other existing methods.",
    "abstractSource": "https://openalex.org/W4385270477"
  },
  {
    "id": "D211b2e4b73ca680aa3",
    "title": "Perfce: Performance Debugging on Databases with Chaos Engineering-Enhanced Causality Analysis",
    "authors": [
      "Zhenlan Ji",
      "Pingchuan Ma",
      "Shuai Wang"
    ],
    "year": 2023,
    "venue": "ASE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Performance"
    ],
    "doi": "https://doi.org/10.1109/ASE56229.2023.00106",
    "url": "https://doi.org/10.1109/ASE56229.2023.00106",
    "source": "https://dblp.org/rec/conf/kbse/JiMW23",
    "arxiv": "https://arxiv.org/abs/2207.08369",
    "abstract": "Debugging performance anomalies in real-world databases is challenging. Causal inference techniques enable qualitative and quantitative root cause analysis of performance downgrade. Nevertheless, causality analysis is practically challenging, particularly due to limited observability. Recently, chaos engineering has been applied to test complex real-world software systems. Chaos frameworks like Chaos Mesh mutate a set of chaos variables to inject catastrophic events (e.g., network slowdowns) to \"stress\" software systems. The systems under chaos stress are then tested using methods like differential testing to check if they retain their normal functionality (e.g., SQL query output is always correct under stress). Despite its ubiquity in the industry, chaos engineering is now employed mostly to aid software testing rather for performance debugging. This paper identifies novel usage of chaos engineering on helping developers diagnose performance anomalies in databases. Our presented framework, PERFCE, comprises an offline phase and an online phase. The offline phase learns the statistical models of the target database system, whilst the online phase diagnoses the root cause of monitored performance anomalies on the fly. During the offline phase, PERFCE leverages both passive observations and proactive chaos experiments to constitute accurate causal graphs and structural equation models (SEMs). When observing performance anomalies during the online phase, causal graphs enable qualitative root cause identification (e.g., high CPU usage) and SEMs enable quantitative counterfactual analysis (e.g., determining \"when CPU usage is reduced to 45\\%, performance returns to normal\"). PERFCE notably outperforms prior works on common synthetic datasets, and our evaluation on real-world databases, MySQL and TiDB, shows that PERFCE is highly accurate and moderately expensive.",
    "abstractSource": "https://arxiv.org/abs/2207.08369"
  },
  {
    "id": "Ddf217cfb6b377203c6",
    "title": "Pinolo: Detecting Logical Bugs in Database Management Systems with Approximate Query Synthesis",
    "authors": [
      "Zongyin Hao",
      "Quanfeng Huang",
      "Chengpeng Wang",
      "Jianfeng Wang",
      "Yushan Zhang",
      "Rongxin Wu",
      "Charles Zhang"
    ],
    "year": 2023,
    "venue": "USENIX ATC",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "Test Generation"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/atc23/presentation/hao",
    "source": "https://dblp.org/rec/conf/usenix/HaoHWWZWZ23",
    "abstract": "DBMSs (Database Management Systems) are essential in modern enterprise software. Thus, ensuring the correctness of DBMSs is critical for enterprise applications. Among various kinds of bugs, logical bugs, which make a DBMS return an incorrect result set for a given SQL query, are the most challenging for detection since they typically do not result in apparent manifestations (e.g., crashes) and are likely to go unnoticed by users. The key challenge of detecting logical bugs is the test oracle problem, i.e., how to automatically characterize the expected results for a given query. The state-of-theart approaches focus on generating the equivalent forms of queries via the customized rules, which rewrite a seed query to achieve the equivalent transformation. This dramatically limits the forms of SQL queries fed to the DBMS and thus leads to the under-reporting of many deeply-hidden logical bugs. In this paper, we propose a novel approach, PINOLO, to constructing a test oracle for logical bugs. Instead of generating the equivalent mutants of a seed query, our idea is to synthesize the queries that theoretically should return a superset or a subset of the result set of the seed query, forming the over-approximations or under-approximations of the seed query. A logical bug is detected if the result set returned by our synthesized query does not follow the expected approximation relation. We implemented our idea as a DBMS testing system and evaluated it on four widely-used DBMSs: MySQL, MariaDB, TiDB, and OceanBase. By the time of writing, PINOLO has found 41 unique logical bugs in these DBMSs, 39 of which have been confirmed by developers.",
    "abstractSource": "https://www.usenix.org/conference/atc23/presentation/hao"
  },
  {
    "id": "D57c16616c0920f4b5b",
    "title": "Sequence-Oriented DBMS Fuzzing",
    "authors": [
      "Jie Liang",
      "Yaoguang Chen",
      "Zhiyong Wu",
      "Jingzhou Fu",
      "Mingzhe Wang",
      "Yu Jiang",
      "Xiangdong Huang",
      "Ting Chen",
      "Jiashui Wang",
      "Jiajia Li"
    ],
    "year": 2023,
    "venue": "ICDE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing"
    ],
    "doi": "https://doi.org/10.1109/ICDE55515.2023.00057",
    "url": "https://doi.org/10.1109/ICDE55515.2023.00057",
    "source": "https://dblp.org/rec/conf/icde/LiangCWFWJHCWL23",
    "abstract": "The SQL specification consists of hundreds of statement types, which leads to difficulties in DBMS fuzzing: state-of-the-art works generally reuse the statements of predefined types; the limited types cannot cover the full input space and test the corresponding logic consequently. In this paper, we propose Lego, a fuzzer to generate SQL sequences with abundant types to improve DBMS fuzzing coverage. The key idea of sequence generation is type-affinity, which indicates the meaningful occurrence of SQL type pairs (e.g., INSERT and SELECT). During each fuzzing iteration, Lego first proactively explores SQL statements of different types and analyzes affinities with coverage feedback. Next, when a new affinity is discovered, Lego synthesizes new SQL sequences containing the types progressively. We evaluate Lego on PostgreSQL, MySQL, MariaDB, and Comdb2 against SQLancer, SQLsmith, and Squirrel. The sequence-oriented fuzzing helps Lego outperform other fuzzers on branch coverage by 44%–198%. More importantly, in the continuous fuzzing, Lego has discovered 102 new vulnerabilities confirmed by the corresponding vendors, including 6 bugs in PostgreSQL, 21 bugs in MySQL, 42 bugs in MariaDB, and 33 bugs in Comdb2. Among them, 22 CVEs have been assigned due to their severe security influences.",
    "abstractSource": "https://openalex.org/W4385270312"
  },
  {
    "id": "W4384345711",
    "title": "Testing Database Engines via Query Plan Guidance",
    "authors": [
      "Jinsheng Ba",
      "Manuel Rigger"
    ],
    "year": 2023,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "Query Plans"
    ],
    "doi": "https://doi.org/10.1109/icse48619.2023.00174",
    "url": "https://doi.org/10.1109/icse48619.2023.00174",
    "source": "https://openalex.org/W4384345711",
    "arxiv": "https://arxiv.org/abs/2312.17510",
    "abstract": "Database systems are widely used to store and query data. Test oracles have been proposed to find logic bugs in such systems, that is, bugs that cause the database system to compute an incorrect result. To realize a fully automated testing approach, such test oracles are paired with a test case generation technique; a test case refers to a database state and a query on which the test oracle can be applied. In this work, we propose the concept of Query Plan Guidance (QPG) for guiding automated testing towards \"interesting\" test cases. SQL and other query languages are declarative. Thus, to execute a query, the database system translates every operator in the source language to one of potentially many so-called physical operators that can be executed; the tree of physical operators is referred to as the query plan. Our intuition is that by steering testing towards exploring diverse query plans, we also explore more interesting behaviors-some of which are potentially incorrect. To this end, we propose a mutation technique that gradually applies promising mutations to the database state, causing the DBMS to create diverse query plans for subsequent queries. We applied our method to three mature, widely-used, and extensively-tested database systems-SQLite, TiDB, and CockroachDB-and found 53 unique, previously unknown bugs. Our method exercises 4.85-408.48X more unique query plans than a naive random generation method and 7.46X more than a code coverage guidance method. Since most database systems-including commercial ones-expose query plans to the user, we consider QPG a generally applicable, black-box approach and believe that the core idea could also be applied in other contexts (e.g., to measure the quality of a test suite).",
    "abstractSource": "https://arxiv.org/abs/2312.17510"
  },
  {
    "id": "W4384305072",
    "title": "Testing Database Systems via Differential Query Execution",
    "authors": [
      "Jiansen Song",
      "Wensheng Dou",
      "Ziyu Cui",
      "Qianwang Dai",
      "Wei Wang",
      "Jun Wei",
      "Hua Zhong",
      "Tao Huang"
    ],
    "year": 2023,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Differential Testing",
      "Query Execution"
    ],
    "doi": "https://doi.org/10.1109/icse48619.2023.00175",
    "url": "https://doi.org/10.1109/icse48619.2023.00175",
    "source": "https://openalex.org/W4384305072",
    "abstract": "Database Management Systems (DBMSs) provide efficient data retrieval and manipulation for many applications through Structured Query Language (SQL). Incorrect implementations of DBMSs can result in logic bugs, which cause SELECT queries to fetch incorrect results, or UPDATE and DELETE queries to generate incorrect database states. Existing approaches mainly focus on detecting logic bugs in SELECT queries. However, logic bugs in UPDATE and DELETE queries have not been tackled. In this paper, we propose a novel and general approach, which we have termed Differential Query Execution (DQE), to detect logic bugs in SELECT, UPDATE and DELETE queries of DBMSs. The core idea of DQE is that different SQL queries with the same predicate usually access the same rows in a database. For example, a row updated by an UPDATE query with a predicate φ should also be fetched by a SELECT query with the same predicate φ, If not, a logic bug is revealed in the target DBMS. To evaluate the effectiveness and generality of DQE, we apply DQE on five production-level DBMSs, i.e., MySQL, MariaDB, TiDB, CockroachDB and SQLite. In total, we have detected 50 unique bugs in these DBMSs, 41 of which have been confirmed, and 11 have been fixed. We expect that the simplicity and generality of DQE can greatly improve the reliability of DBMSs.",
    "abstractSource": "https://openalex.org/W4384305072"
  },
  {
    "id": "W4384155660",
    "title": "Testing Graph Database Engines via Query Partitioning",
    "authors": [
      "Matteo Kamm",
      "Manuel Rigger",
      "Chengyu Zhang",
      "Zhendong Su"
    ],
    "year": 2023,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Query Partitioning"
    ],
    "doi": "https://doi.org/10.1145/3597926.3598044",
    "url": "https://doi.org/10.1145/3597926.3598044",
    "source": "https://openalex.org/W4384155660",
    "abstract": "Graph Database Management Systems (GDBMSs) store data as graphs and allow the efficient querying of nodes and their relationships. Logic bugs are bugs that cause a GDBMS to return an incorrect result for a given query (e.g., by returning incorrect nodes or relationships). The impact of such bugs can be severe, as they often go unnoticed. The core insight of this paper is that Query Partitioning, a test oracle that has been proposed to test Relational Database Systems, is applicable to testing GDBMSs as well. The core idea of Query Partitioning is that, given a query, multiple queries are derived whose results can be combined to reconstruct the given query’s result. Any discrepancy in the result indicates a logic bug. We have implemented this approach as a practical tool named GDBMeter and evaluated GDBMeter on three popular GDBMSs and found a total of 40 unique, previously unknown bugs. We consider 14 of them to be logic bugs, the others being error or crash bugs. Overall, 27 of the bugs have been fixed, and 35 confirmed. We compared our approach to the state-of-the-art approach to testing GDBMS, which relies on differential testing; we found that it results in a high number of false alarms, while Query Partitioning reported actual logic bugs without any false alarms. Furthermore, despite the previous efforts in testing Neo4j and JanusGraph, we found 18 additional bugs. The developers appreciate our work and plan to integrate GDBMeter into their testing process. We expect that this simple, yet effective approach and the practical tool will be used to test other GDBMSs.",
    "abstractSource": "https://openalex.org/W4384155660"
  },
  {
    "id": "W4392453941",
    "title": "Testing Graph Database Systems via Graph-Aware Metamorphic Relations",
    "authors": [
      "Zeyang Zhuang",
      "Penghui Li",
      "Pingchuan Ma",
      "Wei Meng",
      "Shuai Wang"
    ],
    "year": 2023,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Metamorphic Testing"
    ],
    "doi": "https://doi.org/10.14778/3636218.3636236",
    "url": "https://doi.org/10.14778/3636218.3636236",
    "source": "https://openalex.org/W4392453941",
    "abstract": "Graph database systems (GDBs) have supported many important real-world applications such as social networks, logistics, and path planning. Meanwhile, logic bugs are also prevalent in GDBs, leading to incorrect results and severe consequences. However, the logic bugs largely cannot be revealed by prior solutions which are unaware of the graph native structures of the graph data. In this paper, we propose Gamera (Graph-aware metamorphic relations), a novel metamorphic testing approach to uncover unknown logic bugs in GDBs. We design three classes of novel graph-aware Metamorphic Relations (MRs) based on the graph native structures. Gamera would generate a set of queries according to the graph-aware MRs to test diverse and complex GDB operations, and check whether the GDB query results conform to the chosen MRs. We thoroughly evaluated the effectiveness of Gamera on seven widely-used GDBs such as Neo4j and OrientDB. Gamera was highly effective in detecting logic bugs in GDBs. In total, it detected 39 logic bugs, of which 15 bugs have been confirmed, and three bugs have been fixed. Our experiments also demonstrated that Gamera significantly outperformed prior solutions including Grand, GD-smith and GDBMeter. Gamera has been well-recognized by GDB developers and we open-source our prototype implementation to contribute to the community.",
    "abstractSource": "https://api.crossref.org/works/10.14778/3636218.3636236"
  },
  {
    "id": "De42db8979877e455b0",
    "title": "Viper: A Fast Snapshot Isolation Checker",
    "authors": [
      "Jian Zhang",
      "Ye Ji",
      "Shuai Mu",
      "Cheng Tan"
    ],
    "year": 2023,
    "venue": "EuroSys",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1145/3552326.3567492",
    "url": "https://doi.org/10.1145/3552326.3567492",
    "source": "https://dblp.org/rec/conf/eurosys/ZhangJMT23",
    "abstract": "Snapshot isolation (SI) is supported by most commercial databases and is widely used by applications. However, checking SI today---given a set of transactions, checking if they obey SI---is either slow or gives up soundness. We present viper, an SI checker that is sound, complete, and fast. Viper checks black-box databases and hence is transparent to both users and databases. To be fast, viper introduces BC-polygraphs, a new representation of transaction dependencies. A BC-polygraph is acyclic iff transactions are SI, a theorem that we prove. Viper also introduces heuristic pruning, an optimization to accelerate checking SI by leveraging common knowledge of real-world database implementations. Besides vanilla SI, viper supports major SI variants including Strong SI, Generalized SI, and Strong Session SI. Our experiments show that given the same time budget, viper improves over baselines by 15× in the workload sizes being checked.",
    "abstractSource": "https://openalex.org/W4372258288"
  },
  {
    "id": "W4284665426",
    "title": "Automatic detection of performance bugs in database systems using equivalent queries",
    "authors": [
      "Xinyu Liu",
      "Qi Zhou",
      "Joy James Prabhu Arulraj",
      "Alessandro Orso"
    ],
    "year": 2022,
    "venue": "ICSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Performance",
      "AMOEBA"
    ],
    "doi": "https://doi.org/10.1145/3510003.3510093",
    "url": "https://doi.org/10.1145/3510003.3510093",
    "source": "https://openalex.org/W4284665426",
    "abstract": "Because modern data-intensive applications rely heavily on database systems (DBMSs), developers extensively test these systems to eliminate bugs that negatively affect functionality. Besides functional bugs, however, there is another important class of faults that negatively affect the response time of a DBMS, known as performance bugs. Despite their potential impact on end-user experience, performance bugs have received considerably less attention than functional bugs. To fill this gap, we present Amoeba, a technique and tool for automatically detecting performance bugs in DBMSs. The core idea behind Amoeba is to construct semantically equivalent query pairs, run both queries on the DBMS under test, and compare their response time. If the queries exhibit significantly different response times, that indicates the possible presence of a performance bug in the DBMS. To construct equivalent queries, we propose to use a set of structure and expression mutation rules especially targeted at uncovering performance bugs. We also introduce feedback mechanisms for improving the effectiveness and efficiency of the approach. We evaluate Amoeba on two widely-used DBMSs, namely PostgreSQL and CockroachDB, with promising results: Amoeba has so far discovered 39 potential performance bugs, among which developers have already confirmed 6 bugs and fixed 5 bugs.",
    "abstractSource": "https://openalex.org/W4284665426"
  },
  {
    "id": "D1bc61a4a5a9334e787",
    "title": "Coo: Consistency Check for Transactional Databases",
    "authors": [
      "Haixiang Li",
      "Yuxing Chen",
      "Xiaoyan Li"
    ],
    "year": 2022,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Transactions"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2206.14602",
    "url": "https://arxiv.org/abs/2206.14602",
    "source": "https://dblp.org/rec/journals/corr/abs-2206-14602",
    "abstract": "In modern databases, transaction processing technology provides ACID (Atomicity, Consistency, Isolation, Durability) features. Consistency refers to the correctness of databases and is a crucial property for many applications, such as financial and banking services. However, there exist typical challenges for consistency. Theoretically, the current two definitions of consistency express quite different meanings, which are causal and sometimes controversial. Practically, it is notorious to check the consistency of databases, especially in terms of the verification cost. This paper proposes Coo, a framework to check the consistency of databases. Specifically, Coo has the following advancements. First, Coo proposes partial order pair (POP) graph, which has a better expressiveness on transaction conflicts in a schedule by considering stateful information like Commit and Abort. By POP graph with no cycle, Coo defines consistency completely. Secondly, Coo can construct inconsistent test cases based on POP cycles. These test cases can be used to check the consistency of databases in accurate (all types of anomalies), user-friendly (SQL-based test), and cost-effective (one-time checking in a few minutes) ways. We evaluate Coo with eleven databases, both centralized and distributed, under all supported isolation levels. The evaluation shows that databases did not completely follow the ANSI SQL standard (e.g., Oracle claimed to be serializable but appeared in some inconsistent cases), and have different implementation methods and behaviors for concurrent controls (e.g., PostgreSQL, MySQL, and SQL Server performed quite differently at Repeatable Read level). Coo aids to comprehend the gap between coarse levels, finding more detailed and complete inconsistent behaviors.",
    "abstractSource": "https://arxiv.org/abs/2206.14602"
  },
  {
    "id": "W7242711720",
    "title": "Detecting Logical Bugs of DBMS with Coverage-based Guidance",
    "authors": [
      "Yu Liang",
      "Song Liu",
      "Hong Hu"
    ],
    "year": 2022,
    "venue": "USENIX Security",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "SQLRight"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/usenixsecurity22/presentation/liang",
    "source": "https://openalex.org/W7242711720",
    "abstract": "Database management systems (DBMSs) are critical components of modern data-intensive applications. Developers have adopted many testing techniques to detect DBMS bugs such as crashes and assertion failures. However, most previous efforts cannot detect logical bugs that make the DBMS return incorrect results. Recent work proposed several oracles to identify incorrect results, but they rely on rule-based expression generation to synthesize queries without any guidance. In this paper, we propose to combine coverage-based guidance, validity-oriented mutations and oracles to detect logical bugs in DBMS systems. Specifically, we first design a set of general APIs to decouple the logic of fuzzers and oracles, so that developers can easily port fuzzing tools to test DBMSs and write new oracles for existing fuzzers. Then, we provide validity-oriented mutations to generate high-quality query statements in order to find more logical bugs. Our prototype, SQLRight, outperforms existing tools that only rely on oracles or code coverage. In total, SQLRight detects 18 logical bugs from two well-tested DBMSs, SQLite and MySQL. All bugs have been confirmed and 14 of them have been fixed.",
    "abstractSource": "https://www.usenix.org/conference/usenixsecurity22/presentation/liang"
  },
  {
    "id": "W4313563670",
    "title": "Differentially Testing Database Transactions for Fun and Profit",
    "authors": [
      "Ziyu Cui",
      "Wensheng Dou",
      "Qianwang Dai",
      "Jiansen Song",
      "Wei Wang",
      "Jun Wei",
      "Dan Ye"
    ],
    "year": 2022,
    "venue": "ASE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Differential Testing"
    ],
    "doi": "https://doi.org/10.1145/3551349.3556924",
    "url": "https://doi.org/10.1145/3551349.3556924",
    "source": "https://openalex.org/W4313563670",
    "abstract": "Database Management Systems (DBMSs) utilize transactions to ensure the consistency and integrity of data. Incorrect transaction implementations in DBMSs can lead to severe consequences, e.g., incorrect database states and query results. Therefore, it is critical to ensure the reliability of transaction implementations. In this paper, we propose DT2, an approach for automatically testing transaction implementations in DBMSs. We first randomly generate a database and a group of concurrent transactions operating the database, which can support complex features in DBMSs, e.g., various database schemas and cross-table queries. We then leverage differential testing to compare transaction execution results on multiple DBMSs to find discrepancies. The non-determinism of concurrent transactions can affect the effectiveness of our method. Therefore, we propose a transaction test protocol to ensure the deterministic execution of concurrent transactions. We evaluate DT2 on three widely-used MySQL-compatible DBMSs: MySQL, MariaDB and TiDB. In total, we have detected 10 unique transaction bugs and 88 transaction-related compatibility issues from the observed discrepancies. Our empirical study on these compatibility issues shows that DBMSs suffer from various transaction-related compatibility issues, although they claim that they are compatible. These compatibility issues can also lead to serious consequences, e.g., inconsistent database states among DBMSs.",
    "abstractSource": "https://openalex.org/W4313563670"
  },
  {
    "id": "W4285490445",
    "title": "Finding bugs in Gremlin-based graph database systems via Randomized differential testing",
    "authors": [
      "Yingying Zheng",
      "Wensheng Dou",
      "Yicheng Wang",
      "Zheng Qin",
      "Lei Tang",
      "Yu Gao",
      "Dong Wang",
      "Wei Wang",
      "Jun Wei"
    ],
    "year": 2022,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Graph DB",
      "Differential Testing"
    ],
    "doi": "https://doi.org/10.1145/3533767.3534409",
    "url": "https://doi.org/10.1145/3533767.3534409",
    "source": "https://openalex.org/W4285490445",
    "abstract": "Graph database systems (GDBs) allow efficiently storing and retrieving graph data, and have become the critical component in many applications, e.g., knowledge graphs, social networks, and fraud detection. It is important to ensure that GDBs operate correctly. Logic bugs can occur and make GDBs return an incorrect result for a given query. These bugs are critical and can easily go unnoticed by developers when the graph and queries become complicated. Despite the importance of GDBs, logic bugs in GDBs have received less attention than those in relational database systems. In this paper, we present Grand, an approach for automatically finding logic bugs in GDBs that adopt Gremlin as their query language. The core idea of Grand is to construct semantically equivalent databases for multiple GDBs, and then compare the results of a Gremlin query on these databases. If the return results of a query on multiple GDBs are different, the likely cause is a logic bug in these GDBs. To effectively test GDBs, we propose a model-based query generation approach to generate valid Gremlin queries that can potentially return non-empty results, and a data mapping approach to unify the format of query results for different GDBs. We evaluate Grand on six widely-used GDBs, e.g., Neo4j and HugeGraph. In total, we have found 21 previously-unknown logic bugs in these GDBs. Among them, developers have confirmed 18 bugs, and fixed 7 bugs.",
    "abstractSource": "https://openalex.org/W4285490445"
  },
  {
    "id": "W4313563635",
    "title": "Griffin : Grammar-Free DBMS Fuzzing",
    "authors": [
      "Jingzhou Fu",
      "Jie Liang",
      "Zhiyong Wu",
      "Mingzhe Wang",
      "Yu Jiang"
    ],
    "year": 2022,
    "venue": "ASE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "Griffin"
    ],
    "doi": "https://doi.org/10.1145/3551349.3560431",
    "url": "https://doi.org/10.1145/3551349.3560431",
    "source": "https://openalex.org/W4313563635",
    "abstract": "Fuzzing is a promising approach to DBMS testing. One crucial component in DBMS fuzzing is grammar: since DBMSs enforce strict validation on inputs, a grammar improves fuzzing efficiency by generating syntactically- and semantically-correct SQL statements. However, due to the vast differences in the complex grammar of various DBMSs, it is painstaking to adapt these fuzzers to them. Considering that lots of DBMSs are not yet well tested, there is an urgent need for an effective DBMS fuzzing approach that is free from grammar dependencies. In this paper, we propose Griffin, a grammar-free mutation based DBMS fuzzer. Rather than relying on grammar, Griffin summarizes the DBMS’s state into metadata graph, a lightweight data structure which improves mutation correctness in fuzzing. Specifically, it first tracks the metadata of the statements in built-in SQL test cases as they are executed, and constructs the metadata graph to describe the dependencies between metadata and statements iteratively. Based on the graphs, it reshuffles statements and employs metadata-guided substitution to correct semantic errors. We evaluate Griffin on MariaDB, SQLite, PostgreSQL, and DuckDB. Griffin covers 73.43%-274.70%, 80.47%-312.89%, 43.80%-199.11% more branches, and finds 27, 27, and 22 more bugs in 12 hours than SQLancer, SQLsmith, and Squirrel, respectively. In total, Griffin finds 55 previously unknown bugs with 13 CVEs assigned.",
    "abstractSource": "https://openalex.org/W4313563635"
  },
  {
    "id": "W4285490419",
    "title": "Unicorn: detect runtime errors in time-series databases with hybrid input synthesis",
    "authors": [
      "Zhiyong Wu",
      "Jie Liang",
      "Mingzhe Wang",
      "Chijin Zhou",
      "Yu Jiang"
    ],
    "year": 2022,
    "venue": "ISSTA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Time Series",
      "Fuzzing"
    ],
    "doi": "https://doi.org/10.1145/3533767.3534364",
    "url": "https://doi.org/10.1145/3533767.3534364",
    "source": "https://openalex.org/W4285490419",
    "abstract": "The ubiquitous use of time-series databases in the safety-critical Internet of Things domain demands strict security and correctness. One successful approach in database bug detection is fuzzing, where hundreds of bugs have been detected automatically in relational databases. However, it cannot be easily applied to time-series databases: the bulk of time-series logic is unreachable because of mismatched query specifications, and serious bugs are undetectable because of implicitly handled exceptions. In this paper, we propose Unicorn to secure time-series databases with automated fuzzing. First, we design hybrid input synthesis to generate high-quality queries which not only cover time-series features but also ensure grammar correctness. Then, Unicorn uses proactive exception detection to discover minuscule-symptom bugs which hide behind implicit exception handling. With the specialized design oriented to time-series databases, Unicorn outperforms the state-of-the-art database fuzzers in terms of coverage and bugs. Specifically, Unicorn outperforms SQLsmith and SQLancer on widely used time-series databases IoTDB, KairosDB, TimescaleDB, TDEngine, QuestDB, and GridDB in the number of basic blocks by 21%-199% and 34%-693%, respectively. More importantly, Unicorn has discovered 42 previously unknown bugs.",
    "abstractSource": "https://openalex.org/W4285490419"
  },
  {
    "id": "Def97a331801d6c4ff9",
    "title": "Duplicate-sensitivity Guided Transformation Synthesis for DBMS Correctness Bug Detection",
    "authors": [
      "Yushan Zhang",
      "Peisen Yao",
      "Rongxin Wu",
      "Charles Zhang"
    ],
    "year": 2021,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Logic Bugs",
      "Test Generation"
    ],
    "doi": "https://doi.org/10.48550/arXiv.2107.03660",
    "url": "https://arxiv.org/abs/2107.03660",
    "source": "https://dblp.org/rec/journals/corr/abs-2107-03660",
    "abstract": "Database Management System (DBMS) plays a core role in modern software from mobile apps to online banking. It is critical that DBMS should provide correct data to all applications. When the DBMS returns incorrect data, a correctness bug is triggered. Current production-level DBMSs still suffer from insufficient testing due to the limited hand-written test cases. Recently several works proposed to automatically generate many test cases with query transformation, a process of generating an equivalent query pair and testing a DBMS by checking whether the system returns the same result set for both queries. However, all of them still heavily rely on manual work to provide a transformation which largely confines their exploration of the valid input query space. This paper introduces duplicate-sensitivity guided transformation synthesis which automatically finds new transformations by first synthesizing many candidates then filtering the nonequivalent ones. Our automated synthesis is achieved by mutating a query while keeping its duplicate sensitivity, which is a necessary condition for query equivalence. After candidate synthesis, we keep the mutant query which is equivalent to the given one by using a query equivalent checker. Furthermore, we have implemented our idea in a tool Eqsql and used it to test the production-level DBMSs. In two months, we detected in total 30 newly confirmed and unique bugs in MySQL, TiDB and CynosDB.",
    "abstractSource": "https://arxiv.org/abs/2107.03660"
  },
  {
    "id": "W3196217620",
    "title": "Metamorphic testing of Datalog engines",
    "authors": [
      "Muhammad Numair Mansur",
      "Maria Christakis",
      "Valentin Wüstholz"
    ],
    "year": 2021,
    "venue": "FSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Metamorphic Testing",
      "Datalog"
    ],
    "doi": "https://doi.org/10.1145/3468264.3468573",
    "url": "https://doi.org/10.1145/3468264.3468573",
    "source": "https://openalex.org/W3196217620",
    "abstract": "Datalog is a popular query language with applications in several domains. Like any complex piece of software, Datalog engines may contain bugs. The most critical ones manifest as incorrect results when evaluating queries—we refer to these as query bugs. Given the wide applicability of the language, query bugs may have detrimental consequences, for instance, by compromising the soundness of a program analysis that is implemented and formalized in Datalog. In this paper, we present the first metamorphic-testing approach for detecting query bugs in Datalog engines. We ran our tool on three mature engines and found 13 previously unknown query bugs, some of which are deep and revealed critical semantic issues.",
    "abstractSource": "https://openalex.org/W3196217620"
  },
  {
    "id": "D08453d591d06a7398b",
    "title": "Witcher: Systematic Crash Consistency Testing for Non-Volatile Memory Key-Value Stores",
    "authors": [
      "Xinwei Fu",
      "Wook-Hee Kim",
      "Ajay Paddayuru Shreepathi",
      "Mohannad Ismail",
      "Sunny Wadkar",
      "Dongyoon Lee",
      "Changwoo Min"
    ],
    "year": 2021,
    "venue": "SOSP",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "DBMS Testing"
    ],
    "doi": "https://doi.org/10.1145/3477132.3483556",
    "url": "https://doi.org/10.1145/3477132.3483556",
    "source": "https://dblp.org/rec/conf/sosp/FuKSIWLM21",
    "abstract": "The advent of non-volatile main memory (NVM) enables the development of crash-consistent software without paying storage stack overhead. However, building a correct crash-consistent program remains very challenging in the presence of a volatile cache. This paper presents Witcher, a systematic crash consistency testing framework, which detects both correctness and performance bugs in NVM-based persistent key-value stores and underlying NVM libraries, without test space explosion and without manual annotations or crash consistency checkers. To detect correctness bugs, Witcher automatically infers likely correctness conditions by analyzing data and control dependencies between NVM accesses. Then Witcher validates if any violation of them is a true crash consistency bug by checking output equivalence between executions with and without a crash. Moreover, Witcher detects performance bugs by analyzing the execution traces. Evaluation with 20 NVM key-value stores based on Intel's PMDK library shows that Witcher discovers 47 (36 new) correctness consistency bugs and 158 (113 new) performance bugs in both applications and PMDK.",
    "abstractSource": "https://openalex.org/W3205042639"
  },
  {
    "id": "D60a957ddb390d29271",
    "title": "Cobra: Making Transactional Key-Value Stores Verifiably Serializable",
    "authors": [
      "Cheng Tan",
      "Changgeng Zhao",
      "Shuai Mu",
      "Michael Walfish"
    ],
    "year": 2020,
    "venue": "OSDI",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": null,
    "url": "https://www.usenix.org/conference/osdi20/presentation/tan",
    "source": "https://dblp.org/rec/conf/osdi/TanZMW20",
    "abstract": "Today’s cloud databases offer strong properties, including serializability, sometimes called the gold standard database correctness property. But cloud databases are complicated black boxes, running in a different administrative domain from their clients. Thus, clients might like to know whether the databases are meeting their contract. To that end, we introduce cobra; cobra applies to transactional key-value stores. It is the first system that combines (a) black-box checking, of (b) serializability, while (c) scaling to real-world online transactional processing workloads. The core technical challenge is that the underlying search problem is computationally expensive. Cobra tames that problem by starting with a suitable SMT solver. Cobra then introduces several new techniques, including a new encoding of the validity condition; hardware acceleration to prune inputs to the solver; and a transaction segmentation mechanism that enables scaling and garbage collection. Cobra imposes modest overhead on clients, improves over baselines by 10x in verification cost, and (unlike the baselines) supports continuous verification. Our artifact can handle 2000 transactions/sec, equivalent to 170M/day.",
    "abstractSource": "https://www.usenix.org/conference/osdi20/presentation/tan"
  },
  {
    "id": "W3042605769",
    "title": "Detecting optimization bugs in database engines via non-optimizing reference engine construction",
    "authors": [
      "Manuel Rigger",
      "Zhendong Su"
    ],
    "year": 2020,
    "venue": "FSE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "NoREC",
      "SQLancer"
    ],
    "doi": "https://doi.org/10.1145/3368089.3409710",
    "url": "https://doi.org/10.1145/3368089.3409710",
    "source": "https://openalex.org/W3042605769",
    "arxiv": "https://arxiv.org/abs/2007.08292",
    "abstract": "Database Management Systems (DBMS) are used ubiquitously. To efficiently access data, they apply sophisticated optimizations. Incorrect optimizations can result in logic bugs, which cause a query to compute an incorrect result set. We propose Non-Optimizing Reference Engine Construction (NoREC), a fully-automatic approach to detect optimization bugs in DBMS. Conceptually, this approach aims to evaluate a query by an optimizing and a non-optimizing version of a DBMS, to then detect differences in their returned result set, which would indicate a bug in the DBMS. Obtaining a non-optimizing version of a DBMS is challenging, because DBMS typically provide limited control over optimizations. Our core insight is that a given, potentially randomly-generated optimized query can be rewritten to one that the DBMS cannot optimize. Evaluating this unoptimized query effectively corresponds to a non-optimizing reference engine executing the original query. We evaluated NoREC in an extensive testing campaign on four widely-used DBMS, namely PostgreSQL, MariaDB, SQLite, and CockroachDB. We found 159 previously unknown bugs in the latest versions of these systems, 141 of which have been fixed by the developers. Of these, 51 were optimization bugs, while the remaining were error and crash bugs. Our results suggest that NoREC is effective, general and requires little implementation effort, which makes the technique widely applicable in practice.",
    "abstractSource": "https://arxiv.org/abs/2007.08292"
  },
  {
    "id": "W4206512216",
    "title": "Elle: inferring isolation anomalies from experimental observations",
    "authors": [
      "Kyle Kingsbury",
      "Peter Alvaro"
    ],
    "year": 2020,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.14778/3430915.3430918",
    "url": "https://doi.org/10.14778/3430915.3430918",
    "source": "https://openalex.org/W4206512216",
    "arxiv": "https://arxiv.org/abs/2003.10554",
    "abstract": "Users who care about their data store it in databases, which (at least in principle) guarantee some form of transactional isolation. However, experience shows [Kleppmann 2019, Kingsbury and Patella 2019a] that many databases do not provide the isolation guarantees they claim. With the recent proliferation of new distributed databases, demand has grown for checkers that can, by generating client workloads and injecting faults, produce anomalies that witness a violation of a stated guarantee. An ideal checker would be sound (no false positives), efficient (polynomial in history length and concurrency), effective (finding violations in real databases), general (analyzing many patterns of transactions), and informative (justifying the presence of an anomaly with understandable counterexamples). Sadly, we are aware of no checkers that satisfy these goals. We present Elle: a novel checker which infers an Adya-style dependency graph between client-observed transactions. It does so by carefully selecting database objects and operations when generating histories, so as to ensure that the results of database reads reveal information about their version history. Elle can detect every anomaly in Adya et al's formalism [Adya et al. 2000] (except for predicates), discriminate between them, and provide concise explanations of each. This paper makes the following contributions: we present Elle, demonstrate its soundness, measure its efficiency against the current state of the art, and give evidence of its effectiveness via a case study of four real databases.",
    "abstractSource": "https://arxiv.org/abs/2003.10554"
  },
  {
    "id": "W3106731144",
    "title": "Finding bugs in database systems via query partitioning",
    "authors": [
      "Manuel Rigger",
      "Zhendong Su"
    ],
    "year": 2020,
    "venue": "OOPSLA",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "TLP",
      "SQLancer"
    ],
    "doi": "https://doi.org/10.1145/3428279",
    "url": "https://doi.org/10.1145/3428279",
    "source": "https://openalex.org/W3106731144",
    "abstract": "Logic bugs in Database Management Systems (DBMSs) are bugs that cause an incorrect result for a given query, for example, by omitting a row that should be fetched. These bugs are critical, since they are likely to go unnoticed by users. We propose Query Partitioning, a general and effective approach for finding logic bugs in DBMSs. The core idea of Query Partitioning is to, starting from a given original query, derive multiple, more complex queries (called partitioning queries), each of which computes a partition of the result. The individual partitions are then composed to compute a result set that must be equivalent to the original query's result set. A bug in the DBMS is detected when these result sets differ. Our intuition is that due to the increased complexity, the partitioning queries are more likely to stress the DBMS and trigger a logic bug than the original query. As a concrete instance of a partitioning strategy, we propose Ternary Logic Partitioning (TLP), which is based on the observation that a boolean predicate p can either evaluate to TRUE, FALSE, or NULL. Accordingly, a query can be decomposed into three partitioning queries, each of which computes its result on rows or intermediate results for which p, NOT p, and p IS NULL hold. This technique is versatile, and can be used to test WHERE, GROUP BY, as well as HAVING clauses, aggregate functions, and DISTINCT queries. As part of an extensive testing campaign, we found 175 bugs in widely-used DBMSs such as MySQL, TiDB, SQLite, and CockroachDB, 125 of which have been fixed. Notably, 77 of these were logic bugs, while the remaining were error and crash bugs. We expect that the effectiveness and wide applicability of Query Partitioning will lead to its broad adoption in practice, and the formulation of additional partitioning strategies.",
    "abstractSource": "https://api.crossref.org/works/10.1145/3428279"
  },
  {
    "id": "W3033694492",
    "title": "SQUIRREL: Testing Database Management Systems with Language Validity and Coverage Feedback",
    "authors": [
      "Rui Zhong",
      "Yongheng Chen",
      "Hong Ping Hu",
      "Hangfan Zhang",
      "Wenke Lee",
      "Dinghao Wu"
    ],
    "year": 2020,
    "venue": "CCS",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Fuzzing",
      "Coverage"
    ],
    "doi": "https://doi.org/10.1145/3372297.3417260",
    "url": "https://doi.org/10.1145/3372297.3417260",
    "source": "https://openalex.org/W3033694492",
    "arxiv": "https://arxiv.org/abs/2006.02398",
    "abstract": "Fuzzing is an increasingly popular technique for verifying software functionalities and finding security vulnerabilities. However, current mutation-based fuzzers cannot effectively test database management systems (DBMSs), which strictly check inputs for valid syntax and semantics. Generation-based testing can guarantee the syntax correctness of the inputs, but it does not utilize any feedback, like code coverage, to guide the path exploration. In this paper, we develop Squirrel, a novel fuzzing framework that considers both language validity and coverage feedback to test DBMSs. We design an intermediate representation (IR) to maintain SQL queries in a structural and informative manner. To generate syntactically correct queries, we perform type-based mutations on IR, including statement insertion, deletion and replacement. To mitigate semantic errors, we analyze each IR to identify the logical dependencies between arguments, and generate queries that satisfy these dependencies. We evaluated Squirrel on four popular DBMSs: SQLite, MySQL, PostgreSQL and MariaDB. Squirrel found 51 bugs in SQLite, 7 in MySQL and 5 in MariaDB. 52 of the bugs are fixed with 12 CVEs assigned. In our experiment, Squirrel achieves 2.4x-243.9x higher semantic correctness than state-of-the-art fuzzers, and explores 2.0x-10.9x more new edges than mutation-based tools. These results show that Squirrel is effective in finding memory errors of database management systems.",
    "abstractSource": "https://arxiv.org/abs/2006.02398"
  },
  {
    "id": "W2999082198",
    "title": "Testing Database Engines via Pivoted Query Synthesis",
    "authors": [
      "Manuel Rigger",
      "Zhendong Su"
    ],
    "year": 2020,
    "venue": "OSDI",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Logic Bugs",
      "PQS",
      "SQLancer"
    ],
    "doi": "https://doi.org/10.48550/arxiv.2001.04174",
    "url": "https://www.usenix.org/conference/osdi20/presentation/rigger",
    "source": "https://openalex.org/W2999082198",
    "arxiv": "https://arxiv.org/abs/2001.04174",
    "abstract": "Database Management Systems (DBMSs) are used widely, and have been extensively tested by fuzzers, which are successful in finding crash bugs. However, approaches to finding logic bugs, such as when a DBMS computes an incorrect result set, have remained mostly untackled. To this end, we devised a novel and general approach that we have termed Pivoted Query Synthesis. The core idea of this approach is to automatically generate queries for which we ensure that they fetch a specific, randomly selected row, called the pivot row. If the DBMS fails to fetch the pivot row, the likely cause is a bug in the DBMS. We tested our approach on three widely-used and mature DBMSs, namely SQLite, MySQL, and PostgreSQL. In total, we found 121 unique bugs in these DBMSs, 96 of which have been fixed or verified, demonstrating that the approach is highly effective and general. We expect that the wide applicability and simplicity of our approach will enable improving the robustness of many DBMSs.",
    "abstractSource": "https://www.usenix.org/conference/osdi20/presentation/rigger"
  },
  {
    "id": "W2982547214",
    "title": "APOLLO: automatic detection and diagnosis of performance regressions in database systems",
    "authors": [
      "Jinho Jung",
      "Hong Ping Hu",
      "Joy James Prabhu Arulraj",
      "Taesoo Kim",
      "Woon-Hak Kang"
    ],
    "year": 2019,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Performance",
      "Regression"
    ],
    "doi": "https://doi.org/10.14778/3357377.3357382",
    "url": "https://doi.org/10.14778/3357377.3357382",
    "source": "https://openalex.org/W2982547214",
    "abstract": "The practical art of constructing database management systems (DBMSs) involves a morass of trade-offs among query execution speed, query optimization speed, standards compliance, feature parity, modularity, portability, and other goals. It is no surprise that DBMSs, like all complex software systems, contain bugs that can adversely affect their performance. The performance of DBMSs is an important metric as it determines how quickly an application can take in new information and use it to make new decisions. Both developers and users face challenges while dealing with performance regression bugs. First, developers usually find it challenging to manually design test cases to uncover performance regressions since DBMS components tend to have complex interactions. Second, users encountering performance regressions are often unable to report them, as the regression-triggering queries could be complex and database-dependent. Third, developers have to expend a lot of effort on localizing the root cause of the reported bugs, due to the system complexity and software development complexity. Given these challenges, this paper presents the design of Apollo, a toolchain for automatically detecting, reporting, and diagnosing performance regressions in DBMSs. We demonstrate that Apollo automates the generation of regression-triggering queries, simplifies the bug reporting process for users, and enables developers to quickly pinpoint the root cause of performance regressions. By automating the detection and diagnosis of performance regressions, Apollo reduces the labor cost of developing efficient DBMSs.",
    "abstractSource": "https://openalex.org/W2982547214"
  },
  {
    "id": "D89b0a21aa799e2c519",
    "title": "HISTEX (HISTory EXerciser) : A tool for testing the implementation of Isolation Levels of Relational Database Management Systems",
    "authors": [
      "Dimitrios Liarokapis",
      "Elizabeth ONeil",
      "Patrick ONeil"
    ],
    "year": 2019,
    "venue": "arXiv",
    "ccf": null,
    "kind": "preprint",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.48550/arXiv.1903.00731",
    "url": "https://arxiv.org/abs/1903.00731",
    "source": "https://dblp.org/rec/journals/corr/abs-1903-00731",
    "abstract": "We present a multi-process application called HISTEX (HISTory EXerciser), which executes input histories in a generic transactional notation on commercial DBMS platforms. HISTEX could be used to discover potential errors in the implementation of Isolation Levels by Relational Database Management Systems or cases where a system behaves over restrictively. It can also be used for performance measurements related to database workloads executing on real database systems instead of simulated environments. HISTEX has been implemented in C by utilizing Embedded SQL. However, many of its ideas could be reincarnated in new implementations that could rely on other database connectivity paradigms such as JDBC, JPA etc. We expect that by presenting some of the ideas behind its development we could re-invigorate some fresh interest and involvement in the research community regarding such tools.",
    "abstractSource": "https://arxiv.org/abs/1903.00731"
  },
  {
    "id": "Da7a43d0f577ab57c3e",
    "title": "RushMon: Real-time Isolation Anomalies Monitoring",
    "authors": [
      "Zechao Shang",
      "Jeffrey Xu Yu",
      "Aaron J. Elmore"
    ],
    "year": 2018,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.1145/3183713.3196932",
    "url": "https://doi.org/10.1145/3183713.3196932",
    "source": "https://dblp.org/rec/conf/sigmod/ShangYE18",
    "abstract": "Motivated by the applicability of HogWild!-style algorithms, people turn their focus on system architectures that provide ultra-high throughput random-access with very limited or no isolation guarantees, and build inconsistent-tolerant applications (i.e., large scale optimization algorithms) on top of them. Although some optimization algorithms have theoretical convergence guarantees, sometimes these systems fail to compute the correct results when the presumptions of convergence cannot hold. Moreover, there is no practical way to tell whether a given result is accurate (without cross validation) or to tune the isolation strength on-the-fly. To resolve these problems, these systems need an indicator to report the number of \"bad event\" caused by \"out-of-order\" executions. In this paper, we tackle this problem. Based on transaction processing theory, we find the number of cycles in the dependency graph, and demonstrate it is a good indicator. With this observation, we propose the first real-time isolation anomalies monitor. Our monitor is at least 1000x faster than naive implementations and reports accurate isolation anomalies levels with less than 1% extra overhead. Monitoring anomalies in a real-time manner efficiently protects the systems from excessive isolation anomalies which could lead to incorrect results. We verify the performance and effectiveness of our monitor via extensive experimental studies.",
    "abstractSource": "https://openalex.org/W2798276394"
  },
  {
    "id": "D3d4fe235eeed12e197",
    "title": "A Performance Anomaly Detection and Analysis Framework for DBMS Development",
    "authors": [
      "Donghun Lee",
      "Sang K. Cha",
      "Arthur H. Lee"
    ],
    "year": 2012,
    "venue": "TKDE",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Performance"
    ],
    "doi": "https://doi.org/10.1109/TKDE.2011.88",
    "url": "https://doi.org/10.1109/TKDE.2011.88",
    "source": "https://dblp.org/rec/journals/tkde/LeeCL12",
    "abstract": "Detecting performance anomalies and finding their root causes are tedious tasks requiring much manual work. Functionality enhancements in DBMS development as in most software development often introduce performance problems in addition to bugs. To detect the problems as soon as they are introduced, which often happens during the early phases of a development cycle, we adopt performance regression testing early in the process. In this paper, we describe a framework that we developed to manage performance anomalies after establishing a set of conditions for a problem to be considered an anomaly. The framework uses Statistical Process Control (SPC) charts to detect performance anomalies and differential profiling to identify their root causes. By automating the tasks within the framework we were able to remove most of the manual overhead in detecting anomalies and reduce the analysis time for identifying the root causes by about 90 percent in most cases. The tools developed and deployed based on the framework allow us continuous, automated daily monitoring of performance in addition to the usual functionality monitoring in our DBMS development.",
    "abstractSource": "https://openalex.org/W1968779970"
  },
  {
    "id": "W2016432059",
    "title": "Automated SQL query generation for systematic testing of database engines",
    "authors": [
      "Shadi Abdul Khalek",
      "Sarfraz Khurshid"
    ],
    "year": 2010,
    "venue": "ASE",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Test Generation",
      "SQL"
    ],
    "doi": "https://doi.org/10.1145/1858996.1859063",
    "url": "https://doi.org/10.1145/1858996.1859063",
    "source": "https://openalex.org/W2016432059",
    "abstract": "We present a novel approach for generating syntactically and semantically correct SQL queries as inputs for testing relational databases. We leverage the SAT-based Alloy tool-set to reduce the problem of generating valid SQL queries into a SAT problem. Our approach translates SQL query constraints into Alloy models, which enable it to generate valid queries that cannot be automatically generated using conventional grammar-based generators. Given a database schema, our new approach combined with our previous work on ADUSA, automatically generates (1) syntactically and semantically valid SQL queries for testing, (2) input data to populate test databases, and (3) expected result of executing the given query on the generated data. Experimental results show that not only can we automatically generate valid queries which detect bugs in database engines, but also we are able to combine this work with our previous work on ADUSA to automatically generate input queries and tables as well as expected query execution outputs to enable automated testing of database engines.",
    "abstractSource": "https://openalex.org/W2016432059"
  },
  {
    "id": "W2099525917",
    "title": "A framework for testing DBMS features",
    "authors": [
      "Eric Lo",
      "Carsten Binnig",
      "Donald Kossmann",
      "M. Tamer Özsu",
      "Wing-Kai Hon"
    ],
    "year": 2009,
    "venue": "VLDB Journal",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Test Generation",
      "SQL"
    ],
    "doi": "https://doi.org/10.1007/s00778-009-0157-y",
    "url": "https://doi.org/10.1007/s00778-009-0157-y",
    "source": "https://openalex.org/W2099525917",
    "abstract": "Testing a specific feature of a DBMS requires controlling the inputs and outputs of the operators in the query execution plan. However, that is practically difficult to achieve because the inputs/outputs of a query depend on the content of the test database. In this paper, we propose a framework to test DBMS features. The framework includes a database generator called QAGen so that the generated test databases are able to meet the test requirements defined on the test queries. The framework also includes a set of tools to automate test case constructions and test executions. A wide range of DBMS feature testing tasks can be facilitated by the proposed framework.",
    "abstractSource": "https://www.vldb.org/vldb_journal/index.php/component/article_manager/article/1126"
  },
  {
    "id": "W2170741459",
    "title": "Exact cardinality query optimization for optimizer testing",
    "authors": [
      "Surajit Chaudhuri",
      "Vivek R. Narasayya",
      "Ravi Ramamurthy"
    ],
    "year": 2009,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Optimizer",
      "Cardinality"
    ],
    "doi": "https://doi.org/10.14778/1687627.1687739",
    "url": "https://doi.org/10.14778/1687627.1687739",
    "source": "https://openalex.org/W2170741459",
    "abstract": "The accuracy of cardinality estimates is crucial for obtaining a good query execution plan. Today's optimizers make several simplifying assumptions during cardinality estimation that can lead to large errors and hence poor plans. In a scenario such as query optimizer testing it is very desirable to obtain the \"best\" plan, i.e., the plan produced when the cardinality of each relevant expression is exact. Such a plan serves as a baseline against which plans produced by using the existing cardinality estimation module in the query optimizer can be compared. However, obtaining all exact cardinalities by executing appropriate subexpressions can be prohibitively expensive. In this paper, we present a set of techniques that makes exact cardinality query optimization a viable option for a significantly larger set of queries than previously possible. We have implemented this functionality in Microsoft SQL Server and we present results using the TPC-H benchmark queries that demonstrate their effectiveness.",
    "abstractSource": "https://api.crossref.org/works/10.14778/1687627.1687739"
  },
  {
    "id": "Dbed14c70bd918baa0c",
    "title": "Quantifying Isolation Anomalies",
    "authors": [
      "Alan D. Fekete",
      "Shirley Goldrei",
      "Jorge Perez Asenjo"
    ],
    "year": 2009,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": "https://doi.org/10.14778/1687627.1687681",
    "url": "https://doi.org/10.14778/1687627.1687681",
    "source": "https://dblp.org/rec/journals/pvldb/FeketeGA09",
    "abstract": "Choosing a weak isolation level such as Read Committed is understood as a trade-off, where less isolation means that higher performance is gained but there is an increased possibility that data integrity will be lost. Previously, one side of this trade-off has been carefully studied quantitatively -- there are well-known metrics for performance such as transactions per minute, standardized benchmarks that measure these in a controlled way, and analytic models that can predict how performance is influenced by system parameters like multiprogramming level. This paper contributes to quantifying the other aspect of the trade-off. We define a novel microbenchmark that measures how rapidly integrity violations are produced at different isolation levels, for a simple set of transactions. We explore how this rate is impacted by configuration factors such as multiprogramming level, or contention frequency. For the isolation levels in multi-version platforms (Snapshot Isolation and the multiversion variant of Read Committed), we offer a simple probabilistic model that predicts the rate of integrity violations in our microbenchmark from configuration parameters. We validate the predictive model against measurements from the microbenchmark. The model identifies a region of the configuration space where a surprising inversion occurs: for these parameter settings, more integrity violations happen with Snapshot Isolation than with multi-version Read Committed, even though the latter is considered a lower isolation level.",
    "abstractSource": "https://api.crossref.org/works/10.14778/1687627.1687681"
  },
  {
    "id": "Da00a31f6a441ea1add",
    "title": "Generating targeted queries for database testing",
    "authors": [
      "Chaitanya Mishra",
      "Nick Koudas",
      "Calisto Zuzarte"
    ],
    "year": 2008,
    "venue": "SIGMOD",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Test Generation"
    ],
    "doi": "https://doi.org/10.1145/1376616.1376668",
    "url": "https://doi.org/10.1145/1376616.1376668",
    "source": "https://dblp.org/rec/conf/sigmod/MishraKZ08",
    "abstract": "Tools for generating test queries for databases do not explicitly take into account the actual data in the database. As a consequence, such tools cannot guarantee suitable coverage of test cases commonly required for database testing. In this paper, we investigate the problem of generating queries that satisfy cardinality constraints on intermediate subexpressions when executed on a given test database. Such queries are required to test the performance of a database system under different operating conditions. We formally analyze this problem, quantify its difficulty and follow up this analysis with a description of a practical algorithm which utilizes sampling and space pruning techniques to quickly generate test queries that have desired properties. We present the results of an experimental evaluation of our approach as implemented in an open source data manager, demonstrating the utility of our proposal.",
    "abstractSource": "https://openalex.org/W2141933093"
  },
  {
    "id": "D9059874517551009ee",
    "title": "A genetic approach for random testing of database systems",
    "authors": [
      "Hardik Bati",
      "Leo Giakoumakis",
      "Steve Herbert",
      "Aleksandras Surna"
    ],
    "year": 2007,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Test Generation"
    ],
    "doi": null,
    "url": "https://dblp.org/rec/conf/vldb/BatiGHS07",
    "source": "https://dblp.org/rec/conf/vldb/BatiGHS07",
    "abstract": "Testing a database engine has been and continues to be a challenging task. The space of possible SQL queries along with their possible access paths is practically unbounded. Moreover, this space is continuously increasing in size as the feature set of modern DBMS systems expands with every product release. To tackle these problems, random query generator tools have been used to create large numbers of test cases. While such test case generators enable the creation of complex and syntactically correct SQL queries, they do not guarantee that the queries produced return results or exercise desired DBMS components. Very often the generated queries contain logical contradictions, ZKLFK\u0003 FDXVH\u0003 3VKRUW -FLUFXLWV ́\u0003 at the query optimization layer, failing to exercise the lower layers of the database engine (query optimization, query execution, access methods, etc.) In this paper we present a random test case generation technique, which provides solutions to the above problems. Our technique utilizes execution feedback, obtained from the DBMS under test, in order to guide the test generation process toward specific DBMS subcomponents and rarely exercised code paths. Test cases are created incrementally using a genetic approach, which synthesizes query characteristics that are of interest for the purposes of test coverage. Our experiments indicate that our technique can outperform other methods of random testing in terms of efficiency and code coverage. We also provide experimental results which show that the use of execution feedback improves code coverage of specific DBMS components. Finally, we share our experiences gained from using this testing approach during the development cycles of Microsoft SQL Server.",
    "abstractSource": "https://www.vldb.org/conf/2007/papers/industrial/p1243-bati.pdf"
  },
  {
    "id": "D06c496492da12ce98e",
    "title": "Automating the Detection of Snapshot Isolation Anomalies",
    "authors": [
      "Sudhir Jorwekar",
      "Alan D. Fekete",
      "Krithi Ramamritham",
      "S. Sudarshan"
    ],
    "year": 2007,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Transactions",
      "Isolation"
    ],
    "doi": null,
    "url": "https://dblp.org/rec/conf/vldb/JorwekarFRS07",
    "source": "https://dblp.org/rec/conf/vldb/JorwekarFRS07",
    "abstract": "Snapshot isolation (SI) provides significantly improved concurrency over 2PL, allowing reads to be non-blocking. Unfortunately, it can also lead to non-serializable executions in general. Despite this, it is widely used, supported in many commercial databases, and is in fact the highest available level of consistency in Oracle and PostgreSQL. Sufficient conditions for detecting whether SI anomalies could occur in a given set of transactions were presented recently, and extended to necessary conditions for transactions without predicate reads. In this paper we address several issues in extending the earlier theory to practical detection/correction of anomalies. We first show how to mechanically find a set of programs which is large enough so that we ensure that all executions will be free of SI anomalies, by modifying these programs appropriately. We then address the problem of false positives, i.e., transaction programs wrongly identified as possibly leading to anomalies, and present techniques that can significantly reduce such false positives. Unlike earlier work, our techniques are designed to be automated, rather than manually carried out. We describe a tool which we are developing to carry out this task. The tool operates on descriptions of the programs either taken from the application code itself, or taken from SQL query traces. It can be used with any database system. We have used our tool on two real world applications in production use at IIT Bombay, and detected several anomalies, some of which have caused real world problems. We believe such a tool will be invaluable for ensuring safe execution of the large number of applications which are already running under SI.",
    "abstractSource": "https://www.vldb.org/conf/2007/papers/industrial/p1263-jorwekar.pdf"
  },
  {
    "id": "W2112100340",
    "title": "Generating Queries with Cardinality Constraints for DBMS Testing",
    "authors": [
      "Nicolas Bruno",
      "Surajit Chaudhuri",
      "Dilys Thomas"
    ],
    "year": 2006,
    "venue": "TKDE",
    "ccf": "A",
    "kind": "journal",
    "topics": [
      "Test Generation",
      "Cardinality"
    ],
    "doi": "https://doi.org/10.1109/tkde.2006.190",
    "url": "https://doi.org/10.1109/tkde.2006.190",
    "source": "https://openalex.org/W2112100340",
    "abstract": "Good testing coverage of novel database techniques, such as multidimensional histograms or changes in the execution engine, is a complex problem. In this work, we argue that this task requires generating query instances, not randomly, but based on a given set of constraints. Specifically, obtaining query instances that satisfy cardinality constraints on their subexpressions is an important challenge. We show that this problem is inherently hard, and develop heuristics that effectively find approximate solutions",
    "abstractSource": "https://openalex.org/W2112100340"
  },
  {
    "id": "W1556422040",
    "title": "Massive Stochastic Testing of SQL",
    "authors": [
      "Donald R. Slutz"
    ],
    "year": 1998,
    "venue": "VLDB",
    "ccf": "A",
    "kind": "conference",
    "topics": [
      "Differential Testing",
      "SQL",
      "RAGS"
    ],
    "doi": null,
    "url": "https://www.vldb.org/conf/1998/p618.pdf",
    "source": "https://openalex.org/W1556422040",
    "abstract": "Deterministic testing of SQL database systems is human intensive and cannot adequately cover the SQL input domain. A system (RAGS), was built to stochastically generate valid SQL statements 1 million times faster than a human and execute them.",
    "abstractSource": "https://www.vldb.org/conf/1998/p618.pdf"
  }
];
const scannedOn = "2026-12-14";
