# DBMS Testing Paper Summary

**简体中文** · [English](README.en.md)　|　[浏览在线论文库](https://sedslab.github.io/DBMS-Testing-Paper-Summary/)

收录 **CCF-A 类会议和期刊** 的 DBMS Testing 论文，并将 **arXiv 预印本** 单独分类。直接打开 `DMBS testing website/index.html` 即可使用。点击年度柱形图、会议、期刊或 arXiv 图例、Venue 和研究主题进行组合筛选。搜索支持标题、摘要、作者、主题及 DOI，排序菜单可选 **By venue**。

点击论文标题、卡片空白处或 **Abstract** 展开原文摘要，再点一次收起。**Abstract source** 可查看摘要来源，**Paper** 或 **Accepted** 打开论文或会议页面。尚未找到摘要的条目标为 **Abstract pending**。已收录的摘要随书目发布，可离线阅读。

- [爬取思路与完备性验证](CRAWLING.md) · [论文库](DMBS%20testing%20website/data/papers.js) · [会议官网配置](DMBS%20testing%20website/scripts/conferences.json) · [CCF-A 白名单](DMBS%20testing%20website/scripts/venues.json)
- [官网采集](DMBS%20testing%20website/scripts/official.py) · [DBLP 检索](DMBS%20testing%20website/scripts/scan.py) · [筛选和合并](DMBS%20testing%20website/scripts/fetch_papers.py) · [每周工作流](.github/workflows/pages.yml)

## 官网优先的更新流程

[DBLP 按论文集或期刊卷批量收录](https://dblp.org/faq/Should%2BI%2Bnotify%2Bdblp%2Bwhenever%2BI%2Bpublish%2Ba%2Bnew%2Bpaper.html)。会议公布录用名单后，到 DBLP 可检索到之间可能有时间差。

1. 每周先读取会议官网的 Accepted Papers、研究轨道或正式议程。VLDB 读取 PVLDB 官方卷目。首次覆盖 2026 和 2027 届，此后按上届、当届、下届滚动，最早从 2026 届开始。每个解析器只读取指定栏目。没有录用记录、页面改版、年份跳转和访问失败均记入 `sources.json`。新一届使用网址模板探测，需定期检查模板和分会场名称。
2. 按 [CCF 第七版](https://www.ccf.org.cn/Academic_Evaluation/By_category/2026-03-31/870181.shtml) 的 A 类名单和主题筛选。对明确相关、已公布作者的正式研究论文，先用会议年份和官方链接入库，标为 **Accepted**。网页可点标签追溯来源。同一名单中的多篇论文可以共用官方地址。
3. 再用 [DBLP 每日 XML](https://dblp.org/xml/) 扫描全部年份，补充正式出版信息、期刊和历史论文。按规范化标题、DOI 或独立论文链接去重。同名同 venue 的已录用论文匹配正式题录后更新作者、年份、论文链接和已有 DOI，保留官网入口与 ID，去掉 Accepted 标记。正式题录年份可能早于会议年份。改题、同名和会议扩展版需人工复核。
4. [摘要采集脚本](DMBS%20testing%20website/scripts/abstracts.py) 在合并前读取官网摘要，并从 Crossref、arXiv、OpenAlex 等来源补查候选论文。标题只命中部分条件时，摘要中直接描述 DBMS 测试的语句可以补足证据。弱相关记录留待复核。没有摘要时沿用标题规则。
5. 使用 [SQLancer 引用清单](https://sqlancer.github.io/impact/) 和 [awesome-dbms-testing](https://github.com/wengsy150943/awesome-dbms-testing) 交叉查漏。两者只产生审核线索，不直接写入书目。

### arXiv 预印本

点击左侧 **arXiv preprints**、图例中的 **arXiv** 或下拉菜单里的同名选项，可按年份、关键词和研究主题进一步筛选。预印本不赋予 CCF 等级。

每周更新从 DBLP 的 CoRR 记录中识别 arXiv 链接与 DOI，应用主题筛选及人工排除规则。CoRR 同步可能滞后，不能保证覆盖 arXiv 当周全部投稿。同一规范化标题的论文获 A 类会议录用或被 A 类期刊收录后，保留一条主记录和 arXiv 链接。改题及跨版本匹配仍需复核。46 篇对照集只检验正式论文覆盖情况。

### 官网来源

| 领域 | 已配置会议 |
| --- | --- |
| 数据库 | SIGMOD、VLDB、ICDE |
| 安全 | IEEE S&P、USENIX Security、CCS、NDSS |
| 系统 | OSDI、SOSP、EuroSys、ASPLOS、FAST、NSDI |
| 软件工程和编程语言 | ICSE、FSE、ASE、ISSTA、OOPSLA、PLDI、POPL |

其他 A 类会议和期刊通过 DBLP 补查。分级映射参考[第七版结构化转录](https://github.com/haozhou-wong/ccf-recommended-list-2026-markdown/blob/main/data/ccf-2026.json)，配置中包含 95 个基础系列键。PVLDB 对应 VLDB，VLDB Journal 单列。PACMPL、PACMSE 按期号解析。PACMMOD 同时刊登 SIGMOD 和 PODS，不能仅凭刊名认定为 A 类。纯数字期号需通过已核实的 SIGMOD 官网题名或人工确认的 DBLP key 匹配。

### 收录标准

- 主要研究对象为 DBMS、SQL / 图查询引擎、优化器、事务隔离、分布式存储等。检索结合 testing、fuzzing、logic bugs、runtime errors、performance regression、metamorphic、isolation checking 等方法与问题词。
- 正式发表渠道排除 CCF-B、C 和未分级 venue。排除 Workshop、Demo、Companion、产业展示等非主会研究轨道。通常只有能核对论文集名和至少 8 页页码范围的 DBLP 会议记录才自动纳入。页数是分流信号，不能证明文章类型。
- 应用层测试、一般 SQL 注入、Text-to-SQL 模型评测及纯吞吐量排名不属于主要范围。不确定的候选进入复核表。
- [decisions.json](DMBS%20testing%20website/scripts/decisions.json) 按 DBLP key 记录人工纳入或排除决定，纳入仍受白名单限制。已经入库的错误条目还需从 `data/papers.js` 删除，官网特例可在 `excluded()` 中记录。

## 覆盖检查

2026-12-14 的本地验证版本共有 **147 篇**，其中 CCF-A 会议 114 篇、CCF-A 期刊 10 篇、独立 arXiv 预印本 23 篇。另有 19 篇 A 类论文附有 arXiv 链接，不重复计数。官网采集覆盖 20 个会议的 24 份有效名单或议程，共解析 4,828 条题录，另有 16 个下届入口暂未获取有效名单。官网来源补入 [SIGMOD 2027](https://2027.sigmod.org/sigmod_papers.shtml) 的 OraclePlate、[ICDE 2027](https://icde2027.github.io/accepted-papers.html) 的 State-Induced Approximate Metamorphic Testing 以及 [CCS 2026](https://www.sigsac.org/ccs/CCS2026/program/accepted-papers.html) 的 Accio。

本次使用的 DBLP 快照含 8,581,439 条带标题的会议和期刊记录。[46 篇 A 类对照集](DMBS%20testing%20website/scripts/reference.txt) 来自社区清单的前四个 DBMS Testing 主题，经轨道、venue 和版本筛选。DBLP 宽检索命中 45 篇，官网与 DBLP 联合检索命中 46 篇，最终网站包含全部 46 篇。差异项为 [ICSE 2026 的 VDBFuzz](https://conf.researchr.org/details/icse-2026/icse-2026-research-track/97/VDBFuzz-Understanding-and-Detecting-Crash-Bugs-in-Vector-Database-Management-Systems)。

**无法保证零遗漏。** 对照集用于检测规则退化，曾参与规则调整，不代表整个领域。官网未更新、页面模板改变、标题没出现目标词、改题和来源延迟都可能漏收。建议定期查阅新一届主会目录及综述参考文献，补充独立对照论文。

这份快照有 145 篇论文附带摘要。每次刷新后，可在 Actions 的 **coverage** 附件查阅以下文件。

| 文件 | 检查内容 |
| --- | --- |
| `sources.json` | 每个官网 URL、届次、解析数量及未成功原因 |
| `report.json` | 官网新增、正式题录补全、来源与对照集缺失情况 |
| `abstract-sources.json`、`abstract-review.tsv` | 摘要缺失情况、接口错误和用于筛选的摘要证据 |
| `official-review.tsv`、`review.tsv` | 官网与 DBLP 的待复核题录 |
| `leads.tsv` | 引用和社区清单的未匹配线索，可能含范围外文献 |

所有官网均不可用、DBLP 数据损坏或规模异常、核心系列缺失、DBLP 对照检索缺失超过 1 篇、最终对照集缺失、重复、非 A 类正式发表记录或一次变更超过 50 篇时，工作流停止发布。已有记录不会因来源暂时下线被自动删除。

## 部署和运行

在 GitHub Pages 启用之前，Actions 仍然会测试和打包网站，并按计划更新书目。打开 **Actions → DBMS Testing Library** 的成功运行记录，下载 **Artifacts → website**，解压后打开 `index.html` 即可浏览。仓库维护者启用 Pages 后，重新运行工作流即可发布。

1. 将项目放到 GitHub 仓库 main 分支根目录，保留隐藏目录 `.github/workflows/`。在 **Settings → Pages → Build and deployment → Source** 选择 **GitHub Actions**，详见[官方说明](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)。
2. 确认组织策略和分支规则允许 Actions 写回 main。在 **Actions → DBMS Testing Library → Run workflow** 手动触发。取消 refresh 可直接发布现有书目。
3. 推送 main 会触发校验和部署。计划每周一北京时间 09:17 全量刷新，成功后只提交 `data/papers.js`，并发布 HTML、CSS、app.js 和 data/papers.js。调度可能延迟，公开仓库长期无活动可能被[停用计划任务](https://docs.github.com/en/actions/how-tos/manage-workflow-runs/disable-and-enable-workflows)。
4. 旧版本的 `data/progress.json` 不参与网站或部署。若仓库原先已跟踪该文件，请注意 Git 历史仍可能包含其内容。

本地可直接打开 HTML，或在 `DMBS testing website` 中运行 `python server.py` 后访问[本地预览](http://127.0.0.1:8000/)。预览服务器仅提供上述四个静态文件。

使用 Python 3.12 在同一目录运行以下命令。完整更新需下载约 1.1 GB 的 DBLP 压缩书目。

```sh
python -m pip install "lxml>=5,<7"
python -m unittest discover -s scripts
python scripts/fetch_papers.py
python scripts/official.py
curl -fL --retry 3 https://dblp.org/xml/dblp.xml.gz -o ../../dblp.xml.gz
python scripts/scan.py ../../dblp.xml.gz ../matches.json
python scripts/abstracts.py --official ../audit/official.json --matches ../matches.json
python scripts/fetch_papers.py --official ../audit/official.json --abstracts ../audit/abstracts.json ../matches.json
python scripts/crosscheck.py
```

只更新官网记录时可省略下载和扫描，执行 `python scripts/fetch_papers.py --official ../audit/official.json`。本地报告写入仓库根目录 `audit/`。
