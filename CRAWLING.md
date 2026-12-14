# DBMS Testing 论文是怎么收集的？

项目每周先读会议官网，尽早发现已录用论文，再扫描 DBLP 全部年份的题录，补齐历史论文、期刊和正式出版信息。arXiv 预印本单独分类。最后用已知论文清单检查遗漏。

```mermaid
flowchart TD
    A[会议官网] --> B[提取主会轨道、作者和可用摘要]
    C[DBLP 全量题录] --> D[标题宽检索及单组关键词候选]
    D --> M[补查摘要并联合标题初筛]
    B --> M
    M --> E[核对 CCF-A 渠道和论文类型]
    M --> F[从 CoRR 识别 arXiv 预印本]
    M -->|证据不足| N[人工复核]
    E --> G[匹配已有书目并合并版本]
    F --> G
    G --> H[校验书目与已知论文覆盖情况]
    H -->|通过| I[更新网站]
    H -->|异常| J[停止发布并检查报告]
    G --> K[与社区清单交叉比对]
    K --> L[生成待核查线索]
```

**每周更新能缩短发现新论文的时间，但无法保证零遗漏。** 为了定位问题，我们分别检查三个环节。数据源是否正常返回？检索能否找到已知论文？通过筛选后，网站是否仍然包含这些论文？

## 1. 从哪里找论文

| 来源 | 采集内容 | 主要局限 |
| --- | --- | --- |
| [会议官网](DMBS%20testing%20website/scripts/conferences.json) | Accepted Papers、Research Track、正式议程和 PVLDB 卷目 | 各届页面结构可能变化，部分名单暂时只公布标题 |
| [DBLP XML](https://dblp.org/xml/) | 历年会议与期刊题录，包括作者、年份、卷期、页码和 DOI 等 | [DBLP 按论文集或期刊卷批量收录](https://dblp.org/faq/Should%2BI%2Bnotify%2Bdblp%2Bwhenever%2BI%2Bpublish%2Ba%2Bnew%2Bpaper.html)，可能晚于官网公布录用名单 |
| DBLP 中的 CoRR | 从 arXiv 摘要页链接或 `10.48550/arXiv.*` DOI 识别预印本 | 当前没有直接轮询 arXiv API，近期投稿可能尚未同步 |
| [SQLancer Impact](https://sqlancer.github.io/impact/) 和 [awesome-dbms-testing](https://github.com/wengsy150943/awesome-dbms-testing) | 将外部清单与网站书目比对，生成待核查线索 | 清单也有选题偏好，线索需人工核实后再收录 |

### 官网先行，尽早发现新论文

[官网采集脚本](DMBS%20testing%20website/scripts/official.py) 按会议和年份生成入口，读取指定的论文列表。已配置 20 个会议，其他 A 类会议和期刊由 DBLP 补查。

| 领域 | 已配置官网 |
| --- | --- |
| 数据库 | SIGMOD、VLDB、ICDE |
| 安全 | IEEE S&P、USENIX Security、CCS、NDSS |
| 系统 | OSDI、SOSP、EuroSys、ASPLOS、FAST、NSDI |
| 软件工程与编程语言 | ICSE、FSE、ASE、ISSTA、OOPSLA、PLDI、POPL |

每次探测上一年、当年和下一年，最早从 2026 届开始。不同网站采用不同解析方法。例如，Researchr 按研究轨道提取论文，VLDB 则从 PVLDB 官方卷目读取题录。脚本会记录每个入口的年份、网址、解析数量和状态。遇到跨年跳转、页面改版或空名单时，该入口需要复查，不能据此判断该届没有相关论文。

官网已公布作者、研究轨道明确且主题匹配的论文，可以先按会议年份入库，显示 **Accepted** 和官网链接。例如 [SIGMOD 2027 录用名单](https://2027.sigmod.org/sigmod_papers.shtml) 中的 OraclePlate。此标记表示还在等待匹配正式题录。

### DBLP 全量回查，覆盖迟到的记录

如果每周只查最近七天发表的论文，一篇上个月发表、这周才被 DBLP 收录的论文就可能被漏掉。因此，[扫描脚本](DMBS%20testing%20website/scripts/scan.py) 每次分块解压整个 XML，逐条检查带标题的 `article` 和 `inproceedings`，只保留初筛命中的候选。这样既能回查历史年份，也能在关键词改进后重新发现旧论文。

## 2. 如何从候选中筛出 DBMS Testing 论文

### 第一步，保留标题不够明确的候选

DBLP 的 XML 题录没有摘要。扫描时先保留标题同时命中两组词的论文，每组内命中任意一个模式即可。下表列出部分例子，完整规则见 `scan.py` 的 `TARGET` 和 `TEST`。

| 词组 | 代表性关键词 |
| --- | --- |
| 研究对象 | DBMS、database、SQL、Cypher、query optimizer、transaction、isolation、key-value store |
| 测试方法或问题 | testing、fuzzing、metamorphic、wrong result、runtime errors、regression、violation、crash |

例如，标题中同时出现 `time-series databases` 和 `runtime errors`，即使没有 `testing` 也能进入候选集。此外，目标出版系列和 CoRR 中只命中一组特定关键词的题录也会保留，例如标题只提到 `metamorphic testing` 或 `query optimizer` 的论文。具体词表见 `SIGNAL`。

### 第二步，联合标题和摘要判断研究对象

[摘要采集脚本](DMBS%20testing%20website/scripts/abstracts.py) 优先复用已存摘要，并从 PVLDB 卷目和 USENIX 议程提取正文。对这些自带摘要的官网记录，即使标题没有命中关键词也会检查摘要。其他来源包括 [Crossref](https://api.crossref.org/works)、arXiv 摘要页、Researchr 详情页、OpenAlex 和 Semantic Scholar。按 DOI 查询时还要核对规范化标题。网站同时保存正文和来源链接，无需读者打开页面后再次查询接口。

| 证据 | 处理方式 |
| --- | --- |
| 标题只提到蜕变测试，摘要说明作者用该方法测试数据库引擎，或发现了 SQLite 中未知的错误 | 标为直接证据，继续核对发表渠道和论文类型 |
| 背景中提到 DBMS testing，或只在不同句子里分别提到数据库和测试 | 不凭这些词自动收录，保留相关线索供复核 |
| 标题看似符合，但摘要指向 SQL 注入、应用层测试或用户查询调试 | 暂停按标题自动收录，复核实际研究对象 |
| 没有获得摘要 | 按原有标题规则判断。已入库论文保留，之后的刷新会重试 |

这里使用基于词组和句子的规则。比如 I-Rex 的目标是帮助用户调试 SQL，摘要中的逻辑错误未必来自数据库引擎。规则无法可靠理解所有上下文，因此需要保留人工复核。

为控制每周的请求量，脚本先补查已入库论文，再从符合发表条件的 DBLP 候选中选出优先级最高的 300 条，其余每周轮换最多 900 条。对有 DOI 的候选批量查询 Crossref，再对其中仍缺摘要的前 30 条尝试其他来源。联网查询设有 12 分钟的时间预算。**没有逐篇查询整个 DBLP 的摘要**，缺少标题线索、接口限流和未公开摘要都可能造成遗漏。

### 第三步，核对研究对象、发表渠道和论文类型

[筛选脚本](DMBS%20testing%20website/scripts/fetch_papers.py) 对新候选再做以下判断。

1. **测试的对象是什么？** 收录数据库引擎、查询优化器、事务隔离和存储系统的正确性测试、异常检测及性能退化检测等。排除一般应用层 SQL 注入测试、Text-to-SQL 模型评测和单纯的吞吐量排名。
2. **发表渠道符合要求吗？** 正式论文只接受[白名单](DMBS%20testing%20website/scripts/venues.json)中的 CCF-A 会议和期刊，分级依据为 [CCF 第七版目录](https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml)。PVLDB 归入 VLDB，VLDB Journal 单列。PACMMOD 同时刊登 SIGMOD 和 PODS 论文，纯数字期号还需匹配 SIGMOD 官网题名或已核实的 DBLP 记录。
3. **属于主会研究论文吗？** 排除 Workshop、Demo、Companion、产业展示等。DBLP 会议记录通常还需核对论文集名称和至少 8 页的页码跨度。页数仅用于初筛，有疑问时以官方轨道为准。

arXiv 单列为预印本，不赋予 CCF 等级，也需要通过主题检查。若发现同名的非主会论文记录，新预印本会进入复核队列。

## 3. 同一篇论文出现三次，网站如何计数

同一项工作可能先出现在 arXiv，随后出现在会议录用名单，再进入正式论文集。系统将标题做 Unicode 规范化、统一大小写、去除空格与标点，并结合 DOI、独立论文链接等信息匹配。多篇论文共用的录用名单地址无法单独标识论文。

| 发现阶段 | 网站上的变化 |
| --- | --- |
| 仅找到 arXiv 版本 | 在 arXiv 分类下计 1 篇 |
| 匹配到同题的 A 类会议录用记录 | 沿用原 ID，移入会议分类，保留 arXiv 链接，标记 Accepted |
| 匹配到该会议的正式题录 | 补充出版信息，保留官网和 arXiv 链接，去掉 Accepted。年份改用正式出版年份 |

三个阶段合计仍然只有一条主记录。论文改题可能导致重复，同名论文和期刊扩展版也需要人工核对。某个来源暂时消失时，脚本会保留已入库记录。

## 4. 怎么验证有没有漏掉论文

以下为 **2026-12-14 本地运行快照**，用于说明各项指标的含义。最新结果以每次运行的 `report.json` 和 `sources.json` 为准。

| 检查项 | 本次结果 | 可以回答的问题 |
| --- | --- | --- |
| 官网入口 | 40 个入口中 24 个返回有效名单，共 4,828 条原始题录，另有 16 个入口待查 | 哪些会议和年份实际抓到了数据？ |
| DBLP 标题双组命中 | 扫描 8,581,439 条带标题记录，命中 7,147 条候选 | 全量扫描和关键词检索是否正常工作？ |
| 书目摘要覆盖 | 145/147 篇有摘要，含全部 23 篇独立 arXiv 预印本 | 哪些论文可以在站内直接阅读摘要？ |
| 已知论文对照 | DBLP 初筛命中 45/46，合并官网后命中 46/46，最终书目包含 46/46 | 遗漏出现在检索阶段还是筛选阶段？ |
| 去重后的书目 | A 类会议 114 篇、A 类期刊 10 篇、独立 arXiv 预印本 23 篇，共 147 篇 | 网站实际展示多少篇？另有 19 篇 A 类论文附 arXiv 链接，不重复计数 |

**官网具体补到了什么？** 本次 DBLP 初筛缺少的那一篇是 [ICSE 2026 的 VDBFuzz](https://conf.researchr.org/details/icse-2026/icse-2026-research-track/97/VDBFuzz-Understanding-and-Detecting-Crash-Bugs-in-Vector-Database-Management-Systems)。联合检索在会议官网找到了该题名，最终书目也包含它。仅凭这个结果，无法区分 DBLP 收录延迟、标题差异或检索规则造成的遗漏。

这次摘要补录复用了已有 DBLP 标题候选和会议名单。上表没有测量新增单组关键词规则在完整 DBLP 中带来的召回变化。后续可在 `report.json` 中比较 `single_signal_candidates` 和 `abstract_candidates`，分别了解额外保留的题录数量和进入下一步筛选的数量，再人工核对其中真正符合条件的论文。

[46 篇对照论文](DMBS%20testing%20website/scripts/reference.txt) 来自经过人工筛选的社区清单，曾用于调整检索规则，适合检查后续改动是否漏掉已知论文。**46/46 仅代表这组已知论文全部命中**，不能推算整个领域或 arXiv 的召回率。要独立评估覆盖率，可以另选未参与调规则的会议年份，人工逐篇核对官方目录和摘要，再用其中已入库的相关论文数除以人工确认的相关论文总数。

## 5. 每周更新后如何查漏

[GitHub Actions 工作流](.github/workflows/pages.yml) 配置为每周一北京时间 09:17 运行，也支持手动刷新。普通推送到 `main` 时只校验和部署现有书目。官网论文可以在尚无对应 DBLP 题录时收录，但整轮自动发布仍依赖 DBLP 下载、扫描和校验成功。

打开当次 Actions 运行，下载 `coverage` 附件。本地运行时，同一批文件位于仓库根目录的 `audit/`。建议按以下顺序检查。

检查摘要时先看 `abstract-sources.json` 中采集前已有书目的缺失题名和接口错误，再看 `abstract-review.tsv` 中的来源与摘要原文。`direct` 表示有直接证据，`review` 表示需要结合标题和正文判断。最终书目的摘要数量见 `report.json` 的 `abstracts_in_catalog`。

1. 查看 `sources.json`。优先检查上一轮有数据、本轮变空的入口，确认官网是否改版、跳转或尚未公布名单。
2. 查看 `report.json`。比较 `missing_from_dblp`、`missing_from_search` 和 `missing_from_catalog`，依次定位 DBLP 初筛、联合检索和最终入库的缺口。
3. 查看 `official-review.tsv` 和 `review.tsv`。核实作者、研究轨道、卷期和主题。按 DBLP key 将人工决定写入 [decisions.json](DMBS%20testing%20website/scripts/decisions.json)。已入库的误收条目还需从书目中移除。
4. 查看 [交叉检查脚本](DMBS%20testing%20website/scripts/crosscheck.py) 生成的 `leads.tsv`。若确认漏收，先判断是数据源未覆盖、关键词未命中，还是筛选过严。修正对应环节，补充[回归测试](DMBS%20testing%20website/scripts/test_catalog.py)，再重新运行。

如果所有官网均无有效结果、DBLP 扫描量明显异常、最终书目缺失对照论文，或一轮新增和版本升级超过 50 条，工作流会停止本轮发布。个别官网失效仍可能通过校验，因此即使工作流成功，也要检查来源报告。

本地复现命令、仅刷新官网的方法及 GitHub Pages 配置见[中文 README 的部署和运行说明](README.zh-CN.md#部署和运行)。
