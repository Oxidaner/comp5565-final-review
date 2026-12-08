# COMP5565 零基础期末复习讲义（2026/27 Sem 1 权威考纲版）

> **使用说明**：本讲义严格按照授课教师 **Dr. LU Xingye** 期末复习原话（`final review.txt`）与 L1–L8 官方课件、Lab 1–2 实验讲义全新编写。全篇从零基础出发，用大白话讲透底层原理，同时精准保留**英文考试关键词**（闭卷全英文作答必备）。每个核心知识点下方均同步内嵌**历年真题例题（🔥 真题演练）**与**原创模拟自测题（自测 Self-test）**，答案默认折叠，学完一节立刻实战检验！

---

## 0. 期末考试总览与权威考纲红绿灯（严格对照 `final review.txt`）

### 0.1 试卷结构与分值分布（总分 100 分，闭卷全英文）
| 题型 | 题量 | 分值 | 备考策略 |
| :--- | :--- | :--- | :--- |
| **Part A: Multiple Choice Questions (MCQ)** | 20 题 | **20 分** | 覆盖面广，可能包含部分“不考大题”章节的零星概念（如 L3/L5后半/L7 API） |
| **Part B: Short Questions** | 若干题 | **50 分** | 核心概念对比、流程简述、代码/机制分析，踩分点明确 |
| **Part B: Long Questions** | 若干题 | **30 分** | 深度流程题（EOV/PoS生命周期）、MVCC 版本冲突计算题、DApp 适用性案例分析 |

### 0.2 老师原话考纲红绿灯矩阵
| 课件章节 | 考纲状态 | 老师原话核心结论 | 复习权重 |
| :--- | :--- | :--- | :--- |
| **L1 Introduction** | ⚪ 不考 | 整节不考（尤其是 UTXO 等仅在 L1 出现的内容）；与后续重合的基础概念会在后续章节涵盖 | 跳过 |
| **L2 Ethereum** | 🔴 核心必考 | **全部不排除**，唯一例外：**不考 Gas Fee 数学计算题**（期中已考） | ⭐⭐⭐⭐⭐ |
| **L3 Smart Contract & Wallet** | 🟡 仅选择极低概率 | NFT、DeFi、Stablecoin、Wallet 整节**不考简答/大题**（期中已考），仅选择题极小概率涉及 | ⭐（速览） |
| **L4.0 DApps Dev Env & Lifecycle** | ⚪ 不考 | **整节完全不考**（智能合约生命周期期中已考） | 跳过 |
| **L4.1 Solidity Programming** | 🔴 核心必考 | **全部不排除**，仅排除其中提到的“智能合约生命周期” | ⭐⭐⭐⭐⭐ |
| **L5 Proxy Contract (p.1–29)** | 🔴 核心必考 | **代理合约、存储槽布局、delegatecall、EIP-1967、DAO 全部必考** | ⭐⭐⭐⭐ |
| **L5 Security & Web3 (p.30–73)** | 🟡 仅选择可能 | 智能合约安全漏洞及后续 Web/Web3 部分**不考简答/大题**，仅选择题可能涉及 | ⭐（速览） |
| **Crypto Foundation** | ⚪ 不考 | **整节完全不考** | 跳过 |
| **L6 Hyperledger Fabric 1** | 🔴 核心必考 | **全部不排除！整节一页不删，历年占比最高（50%+ 分值来源）** | ⭐⭐⭐⭐⭐ |
| **L7 Hyperledger Fabric 2** | 🔴 核心必考（有删减） | **必考**：PKI、X.509、CA、Chain of Trust、Fabric CA (eCert/TLS CA)、CRL、ABAC、MSP (Local vs Channel MSP)、案例分析方法。<br>**不考**：TCP/IP 与 TLS 协议分层细节；`GetState`/`PutState`/`GetStateByRange` 等 API 细节不考大题；不考背诵 IBM Food Trust / Water Exchange 原案例。 | ⭐⭐⭐⭐⭐ |
| **L8 Other Considerations** | 🔴 核心必考（有删减） | **必考**：使用**决策树图（Do you need a Blockchain?）**与 **ACT-IAC 13项评估准则**进行案例分析，以及实体防伪痛点。<br>**不考**：Oracle、Reverse Oracle、On-Chain Encryption 等后续设计模式。 | ⭐⭐⭐⭐⭐ |

### 0.3 定心丸总表：全书「必须背牢」vs「完全不用背」
> 闭卷考试不怕记不住，最怕把脑容量浪费在不考的公式上！下面这张表帮你在开局先吃一颗定心丸：

| 类别 | 具体内容 | 背诵要求 |
| :--- | :--- | :--- |
| **✅ 必须背牢（核心送分数字与骨架）** | **ETH 单位与地址**：`1 ETH = 10^18 Wei`、`1 Gwei = 10^9 Wei`；EOA 取 `Keccak256(pk)` 后 **160 位**；`CREATE = hash(sender, nonce)` vs `CREATE2 = hash(0xFF, sender, salt, keccak256(init_code))` | 考前默写一遍即可 |
| **✅ 必须背牢（PoS 生命周期数字）** | 质押门槛 **32 ETH**；**1 Slot = 12s**；**1 Epoch = 32 Slots = 6.4 min**；**Committee ≥ 128**；通过门槛 **2/3 质押权重**；**Finality = 2 Epochs ≈ 13 min**；RANDAO 异或 $R_n = r_n \oplus R_{n-1}$（用于 $N+2$）；Slashing 3 种违规（Double Proposal / Double Vote / Surround Vote）+ 约 **36 天**退出 | 8 分大题核心词，必须熟背！ |
| **✅ 必须背牢（Solidity & Proxy）** | `storage` / `memory` / `calldata`；4 种可见性；`receive()` vs `fallback()`；`call` vs `delegatecall` 上下文差异；32 字节 Storage Slot 紧凑打包规则；EIP-1967 防冲突；DAO Quorum | 理解机制 + 会读短代码 |
| **✅ 必须背牢（Fabric 核弹级骨架）** | 许可链 **4 大优势**；3 类节点（Client / Peer [Endorser+Committer] / Orderer）；**EOV 5 步流程** + **6 大优势**；背书策略 `AND`/`OR`/`OutOf`；**MVCC 4 条铁律**（空读集必过、不支持 Read-Your-Writes、Valid 写集版本号+1、新键版本=1、Invalid 不改状态）；两类 CA & 证书（eCert / TLS）；**Local MSP vs Channel MSP**；Chain of Trust | 占分 >50%，闭卷滚瓜烂熟！ |
| **✅ 必须背牢（L8 分析框架）** | **Wüst & Gervais 6 问决策树**（6 个问题 + 4 个出口）；**ACT-IAC 13 项准则**（正向加分项 + 3 个负向扣分项 Q4/Q12/Q13 `TPS>3K` + 21–40 分边界） | 亲手画 2 遍决策树，稳拿案例大题！ |
| **❌ 完全不用背（直接跳过！）** | Gas Fee 数学计算公式、BaseReward 复杂开方算式、Bitcoin UTXO 找零计算、SHA-256/RSA/ECDSA 密码学数学推导、Merkle Path 路径手算、TCP/IP 四层包头与 TLS 握手细节、Chaincode `GetStateByRange` 写法、Oracle/Reverse Oracle/加密模式 | **直接跳过，绝不浪费 1 分钟！** |

---

## 模块 1：以太坊架构与共识机制（Lecture 2 · 🔴 核心必考）

> **📋 情报条**：**考频**：★★★★★（每年必考 10–15 分）｜ **题型**：MCQ + 简答 + 8 分 PoS 生命周期大题 ｜ **背诵要求**：背熟 PoW vs PoS 对比与 Beacon Chain 验证者生命周期（**不考 Gas 算术题**）｜ **建议用时**：2 小时  
> **💡 零基础生活比喻**：把 **Bitcoin** 想象成一台只能记“张三转李四 5 块钱”的**公共流水账本**；把 **Ethereum** 想象成一台**全球共享的自动售货机操作系统（World Computer）**——任何人都能往里面写自动执行的程序（Smart Contract），投币（Gas）就能驱动它按规则干活。而在 PoS 里，**Beacon Chain** 就像“抽签与考勤委员会”，你交 **32 ETH 押金**当保安（Validator），每 12 秒抽一个人站岗出块，其他人投票确认，敢同时站两班岗造假（Slashing）直接扣光押金赶出门！

### 1.1 以太坊是什么？（World Computer）
如果说比特币（Bitcoin）是一个**分布式记账本**（只能记录谁给谁转了多少钱，脚本功能极其有限），那么以太坊（Ethereum）就是一台**去中心化的世界计算机（Decentralized World Computer）**：
- 开发者可以编写并部署**不可篡改的程序（Immutable Programs）**到区块链上，这些程序被称为**智能合约（Smart Contracts）**。
- 智能合约在 **EVM（Ethereum Virtual Machine，以太坊虚拟机）** 上确定性（Deterministic）运行，不受外部非区块链事件干扰。
- **Bitcoin vs Ethereum 核心对比**：
  | 维度 | Bitcoin | Ethereum |
  | :--- | :--- | :--- |
  | **核心定位** | 点对点电子现金/记账本 | 去中心化世界计算机（支持通用计算） |
  | **交易内容** | 仅记录转账账目（UTXO） | 可包含可执行代码（部署/调用合约） |
  | **脚本能力** | Bitcoin Script 仅支持有限交易逻辑 | Smart Contracts 支持图灵完备的任意业务逻辑 |
  | **数据存储** | 仅存储交易数据 | 支持由代码完全控制的链上状态存储（Storage） |

### 1.2 Ether 与单位换算
- **Ether (ETH)** 是以太坊的原生加密货币。
- **Wei** 是最小单位：`1 ETH = 10^18 Wei`，`1 Gwei = 10^9 Wei = 10^-9 ETH`（Gas 价格常用 Gwei 表示）。

### 1.3 两类账户与 Account State（高频考点！）
以太坊采用**账户模型（Account-based Model）**，世界状态（**World State**）本质上是一个全局映射：`Address → Account State`。

#### (1) EOA vs Contract Account 对比
| 对比维度 | Externally-Owned Account (EOA，外部账户) | Contract Account (合约账户) |
| :--- | :--- | :--- |
| **控制方式** | 由**私钥（Private Key）**控制（对应公钥/私钥对） | **没有私钥**！由部署在链上的**合约代码（EVM Bytecode）**控制 |
| **创建成本** | 免费（本地生成密钥对即可） | 需要消耗 Gas（占用链上网络存储） |
| **发起交易能力** | **可以主动发起交易**（所有以太坊交易的最终源头必须是 EOA） | **不能主动发起交易**，只能在收到 EOA 或其他合约的交易触发后响应执行 |
| **交易内容** | EOA 之间只能进行 ETH/Token 转账 | 可执行复杂合约代码、修改存储、转账甚至创建新合约 |
| **CodeHash** | 空字符串的哈希（无代码） | 合约 EVM 字节码的 Keccak-256 哈希 |

> **钱包（Wallet）是什么？** 钱包不是“存钱的地方”，而是用来**管理一个或多个 EOA 私钥、签名交易、查询余额**的软件插件/工具（分 Deterministic 确定性钱包 和 Non-Deterministic 非确定性钱包）。

#### (2) Account State 的 4 个核心字段
每个以太坊账户（无论 EOA 还是合约账户）的状态都由 4 个字段组成：
1. **Nonce**：EOA 已发送的交易总数（防重放攻击）；对于合约账户，是该合约创建的子合约数量。
2. **Balance**：账户持有的 ETH 余额（单位 Wei）。
3. **StorageRoot (Storage Hash)**：该账户存储树（Storage Trie）的根哈希（EOA 为空）。
4. **CodeHash**：该账户 EVM 字节码的哈希（EOA 为空字符串的哈希）。

#### (3) 地址生成方式（必背区别！）
- **EOA 地址（160-bit / 20 bytes）**：
  1. 用 **ECDSA** 算法生成私钥 `sk`；
  2. 从 `sk` 推导出公钥 `pk`；
  3. 计算 `Keccak256(pk)`；
  4. 取哈希结果的**最后 160 位（20 字节）**并加上 `0x` 前缀。
- **合约地址（两种指令）**：
  - **`CREATE`**：`new_address = hash(sender, nonce)` —— 依赖部署者地址和当前 nonce。
  - **`CREATE2`**：`new_address = hash(0xFF, sender, salt, keccak256(init_code))` —— `0xFF` 为防冲突固定前缀，`salt` 为部署者自选 32 字节盐值。**最大优势**：允许在合约实际部署前就**确定性地预先计算出合约地址**！

### 1.4 区块结构与三棵树（Merkle Patricia Trie）
以太坊区块头（Block Header）包含 Parent hash、Timestamp、Fee recipient、Block number、Gas limit/used、Base fee，以及**三个极其关键的 Root（根哈希）**：
1. **State Root**：全局状态树（State Trie）的根哈希，涵盖所有账户的 Balance、Nonce、StorageRoot、CodeHash。节点只需校验区块头中的 State Root 就能高效验证全网状态完整性并快速同步。
2. **Transaction Root**：本区块内所有交易构成的交易树（Transaction Trie）的根哈希。轻节点无需下载整棵交易树即可验证某笔交易是否被包含且未被篡改。
3. **Receipts Root**：交易收据树（包含执行日志 Logs、Gas 消耗等）的根哈希。

> 底层数据结构：**Merkle Patricia Trie (MPT)**，结合了前缀树（Trie，支持快速键值查找）与默克尔树（Merkle Tree，支持加密完整性验证）。

### 1.5 交易类型与 Gas 机制（概念必懂，不考计算题！）
- **交易三大类型**：① 普通转账（`To` 为接收方，`Data` 为空）；② 创建智能合约（`To` 为空 / `0x0`，`Data` 为合约初始化字节码 `init_code`）；③ 调用合约函数（`To` 为合约地址，`Data` 为函数签名 + 编码参数）。
- **Gas 概念（⚠️ 老师明确不考 Gas 数学计算，但概念可能出选择/简答）**：
  - **为什么需要 Gas？** 衡量计算复杂度，防止恶意代码陷入**无限循环（Infinite Loops）**导致全网节点瘫痪。
  - **Gas Limit**：用户愿意为一笔交易支付的最大 Gas 上限（普通 ETH 转账固定消耗 `21,000` gas）。若设置过低导致 Out of Gas，交易状态**回滚（Revert）**，但已消耗的 Gas **不退还**（矿工/验证者已付出算力）；若设置过高，未用完的 Gas 会退还。
  - **EIP-1559（London Upgrade, 2021）**：
    - **Base Fee（基础费用）**：由协议根据上一区块利用率（目标 50%，即 15M/30M gas）自动动态调整，且**会被直接销毁（Burned）**。销毁的好处：① 消除矿工/验证者操纵手续费的动机；② 在网络高负载时销毁量大于增发量，使 ETH 呈现**通缩（Deflationary）**属性。
    - **Priority Fee / Tip（优先费/小费）**：用户自愿支付给打包区块的矿工/验证者，激励优先打包。
    - **Max Fee Per Gas**：用户愿意支付的每单位 Gas 最高上限，差额自动退还。

---

### 1.6 共识机制：Bitcoin PoW vs Ethereum PoS（⭐⭐⭐ 大题重灾区！）

#### (1) Bitcoin Proof of Work (PoW，工作量证明)
- **核心思想**：全网矿工通过消耗真实算力竞争记账权，无需事先验证真实身份即可防御女巫攻击（Sybil Attack）。
- **如何选出下一个出块者（Block Proposer）？**
  1. 矿工收集交易打包成候选区块，构造 80 字节的 Block Header（包含 Version、Previous Block Hash、Merkle Root、Timestamp、Difficulty Target、**Nonce**）。
  2. 矿工不断随机/递增修改 **Nonce**，反复计算 **SHA-256** 哈希，直到满足密码学难题：`Hash(BlockHeader) < Target`。
  3. 由于哈希函数具有单向性和不可预测性，唯一的方法是**暴力试错（Trial and Error）**。
  4. 第一个找到有效 Nonce 的矿工胜出，广播新区块，其他节点只需一次哈希即可快速验证，验证通过后该矿工获得区块奖励（每 210,000 块 / 约 4 年减半一次，总量上限约 2100 万 BTC，预计 2140 年挖完）和交易费。
- **PoW 的主要缺点**：消耗极其庞大的电力与专用硬件（ASIC），算力竞赛造成资源浪费（延伸概念：Proof of Useful Work 如 PrimeCoin 寻找素数链）。

#### (2) Ethereum Proof of Stake (PoS) 与 Beacon Chain（🔥 2025/26 真题 8 分大题！）
以太坊通过 **Beacon Chain（信标链）** 完成了从 PoW 到 PoS 的转型。注意：Beacon Chain 本身不直接执行智能合约或交易，而是作为**共识层协调中枢**，负责管理所有质押者（Stakers / Validators）。

##### A. 时间结构：Slot 与 Epoch
- **1 Slot = 12 秒**：系统正常运行时，每 12 秒产出一个区块的“时间窗口”。
- **1 Epoch = 32 Slots = 6.4 分钟**。
- **Finality（最终确定性）**：通常在 **2 个 Epochs（约 13 分钟）** 后达成，交易一旦 Finalized 就几乎不可逆转。

##### B. 验证者完整生命周期（Validator Lifecycle — 必须按阶段背熟！）
```mermaid
flowchart LR
    A["1. Unknown<br/>准备 32 ETH + BLS 公钥"] --> B["2. Deposit Queue<br/>发送 32 ETH 至<br/>Deposit Contract"]
    B --> C["3. Pending<br/>排队激活<br/>(Post-Pectra: 256 ETH/epoch<br/>+ 5 epochs 约32分钟)"]
    C --> D["4. Active<br/>参与 Validating &<br/>Proposing"]
    D -->|"主动提交退出申请<br/>(Exit Queue)"| E["5. Exiting → Exited<br/>退出并提取质押"]
    D -->|"作恶被举报<br/>(无延迟立即罚没)"| F["Slashing<br/>扣除罚金 + 等待~36天<br/>强制 Exited"]
```
1. **入场质押（Entry / Deposit）**：用户向以太坊主网的 **Deposit Contract** 存入 **32 ETH**，同时提交存款数据（包含 **BLS 签名公钥 `pubkey`**、`withdrawal_credentials`、`amount`、`signature` 等）。交易进入内存池（Mempool）并上链后，验证者进入 **Deposit Queue**。
2. **等待激活（Pending → Active）**：为防止验证者集合剧烈波动影响安全，协议限制激活速率（Post-Pectra 约 `256 ETH / epoch`），经历激活队列并在等待确认（约 5 epochs / 32 分钟）后转为 **Active（活跃状态）**。
3. **随机分配与委员会（Committee & Shuffling via RANDAO）**：
   - 每个 Epoch 开始前，协议利用 **RANDAO** 随机数生成器 + Shuffling（洗牌算法）将所有活跃验证者随机、互不相交（Disjoint）地划分到不同 Slot 的 **Committee（委员会，每个至少 128 名验证者）** 中，同时为每个 Slot 随机选出 1 名 **Block Proposer（出块者）**（选出概率与有效质押余额挂钩）。
   - **RANDAO 工作原理**：每个区块都包含出块者用私钥对当前 Epoch 编号签名后哈希得到的 `randao_reveal` ($r_n = \text{Hash}(\text{Signature})$)，并按位异或混入全局 RANDAO 值：$R_n = r_n \oplus R_{n-1}$。Epoch $N$ 结束时的最终 RANDAO 值将用作 **Epoch $N+2$** 的随机种子（提前 2 个 Epoch 防止操纵）。
4. **出块与投票见证（Proposing & Attesting）**：
   - **Proposer**：在分配到的 Slot 内从 Mempool 打包交易，构建新区块并广播到 Beacon Chain。
   - **Validators (Committee 成员)**：验证新区块合法性，并广播投票称为 **Attestation（见证）**（内容包括当前块、本 Epoch 首块 Target、上一 Epoch 首块 Source，以及 BLS 签名）。
   - **BLS 签名聚合（BLS Signature Aggregation）**：委员会中部分成员担任 **Aggregators（聚合器）**，把成百上千条相同意见的投票聚合成**单个聚合签名**再广播，使信标链能够扩展到数十万验证者。
   - **2/3 质押权重多数（2/3 Majority by Stake Weight）**：当获得总质押权重 ≥ **2/3** 的 Attestations 时，区块被接受。由于全网至少需 16,384 名验证者，即使攻击者控制全网 1/3 节点，随机抽中控制单个 128 人委员会 2/3 的概率也微乎其微。
5. **奖励与罚没（Rewards & Slashing）**：
   - **诚实奖励**：基于 `BaseReward = (EffectiveBalance × 64) / sqrt(TotalActiveBalance)` 计算。出块者每打包一条有效 Attestation 获得 `1/8 BaseReward`，普通验证者最高获 `7/8 BaseReward`，举报作恶者可获 `slashed_balance / 512` 奖励。
   - **Nothing at Stake 问题**：在 PoS 中分叉几乎没有算力成本，理性验证者倾向于在所有分叉链上同时签名以稳赚奖励，导致分叉无法收敛。
   - **Slashing（罚没机制 — 解决 Nothing at Stake！）**：针对三种明确作恶行为进行质押扣除并强制踢出：
     1. **Double Proposal（双重出块）**：在同一 Slot 提议两个不同区块。
     2. **Double Vote（双重投票）**：为同一高度/目标的两个不同候选区块投票。
     3. **Surround Vote（包围投票）**：一条投票的 `(source1, target1)` 区间严格包围了另一条投票的 `(source2, target2)` 区间（例如 Epoch 4 投 32→128，Epoch 5 又投 64→96）。
     - **惩罚力度（Post-Pectra）**：初始扣除 `1/4096` 余额（旧版为 `1/32` 最高 1 ETH）+ 每个 Epoch 持续扣除惩罚 + 第 18 天左右的中途相关性惩罚（Correlation Penalty）+ 约 **36 天**后强制退出（Exited）。
6. **主动退出（Voluntary Exit）**：验证者可主动提交退出请求，进入 Exit Queue，完成退出流程后进入 **Exited** 状态并取回质押 ETH。

> **补充概念：Coin-Age Based Selection（币龄选择，如 Peercoin）**：为防止富豪永远垄断出块权，定义 `Coin Age = Staked Days × Staked Coins`（至少持有 30 天参与竞争，90 天封顶），满足 `Hash(block_header) < Target × CoinAge` 即可出块，出块后币龄清零重新累计。

##### C. PoW vs PoS 全维度对比表（简答题高频！）
| 对比维度 | Proof of Work (PoW) | Proof of Stake (PoS) |
| :--- | :--- | :--- |
| **出块方式** | 矿工消耗巨量算力竞争解哈希难题 | 无算力竞争，由协议（如 RANDAO）按质押比例伪随机选出 Proposer |
| **入场门槛** | 无需提前持有代币，但需重金购买专用矿机（ASIC） | 需先购买并质押原生代币（如 32 ETH），仅需普通消费级硬件 |
| **能源消耗** | 极高（High energy consumption） | 极低（Low energy consumption） |
| **验证依据** | 计算力证明（Computational proof） | 代币质押（Staking of coins） |
| **安全假设** | 攻击者需控制全网 >51% 算力 | 攻击者需控制全网 >51%（或 >1/3 破坏活性）的质押代币，且面临 Slashing 经济毁灭风险 |
| **网络控制权** | 归矿工（算力拥有者），普通持币者无控制权 | 归代币质押者（Stakeholders） |

> **💡 原创例题 1（PoS 机制理解）**：  
> *题目*：某验证者 Alice 在 Epoch 6 时对 `(source = Epoch 2, target = Epoch 6)` 进行了 Attestation，随后在 Epoch 7 时又对 `(source = Epoch 3, target = Epoch 5)` 进行了 Attestation。请问 Alice 会受到什么处罚？为什么？  
> *解答*：Alice 会触发 **Slashing（罚没）**，因为她犯了 **Surround Vote（包围投票）**——她的第一条投票区间 `[2, 6]` 严格包围了第二条投票区间 `[3, 5]`（`2 < 3 < 5 < 6`）。举报她的验证者将获得奖励，Alice 的质押会被扣除初始罚金、每 Epoch 罚金及中途惩罚，并在约 36 天后被强制踢出网络（Exited）。

> **🔥 真题例题 · 2025/26 Q19（12 pts · Dr. LU 亲出：Bitcoin PoW & Ethereum PoS 生命周期）**：  
> *英文原题*：**(a)** What is the consensus mechanism used in Bitcoin? Briefly describe how it operates to select the next block proposer. [4 pts] **(b)** What is the consensus mechanism used in Ethereum? In detail, describe the lifecycle of a validator in Ethereum from how it enters, validates, and proposes blocks in the Beacon chain. [8 pts]  
> *中文翻译*：(a) 比特币用什么共识机制？简述如何选出下一个出块者。(b) 以太坊用什么共识机制？详述验证者在信标链中从入场、验证到出块的完整生命周期。  
> **解答（考场高分英文骨架 + 中文踩分点）**：  
> - **(a) Bitcoin — Proof of Work (PoW) [4 pts]**：Miners repeatedly hash the block header using **SHA-256** while varying the **Nonce** until `Hash(BlockHeader) < Target` (trial-and-error). The first miner to find a valid nonce proposes the next block, broadcasts it for easy verification, and earns the block reward + fees.  
> - **(b) Ethereum — Proof of Stake (PoS) on Beacon Chain [8 pts]**：  
>   1. **Entry (`Unknown → Deposit Queue → Pending → Active`)**：Stake **32 ETH** + **BLS pubkey** to the Deposit Contract → wait in activation queue (e.g., 256 ETH/epoch + ~5 epochs / 32 min).  
>   2. **Scheduling**：Time split into **Slots (12s)** & **Epochs (32 slots = 6.4 min)**. **RANDAO** ($R_n = r_n \oplus R_{n-1}$, from epoch $N$ for $N+2$) + **Shuffling** randomly assigns active validators to disjoint **Committees (≥128)** and selects 1 **Proposer** per slot (stake-weighted).  
>   3. **Proposing & Validating**：Proposer bundles mempool txs and broadcasts a block; Committee members verify and broadcast **Attestations** aggregated via **BLS signature aggregation**; **2/3 stake-weighted majority** accepts the block; **Finality** in **2 epochs (~13 min)**; honest validators earn `BaseReward`.  
>   4. **Exit / Slashing**：Submit voluntary exit (`Exit Queue → Exited`), OR if cheating (**Double Proposal / Double Vote / Surround Vote**), get **slashed** immediately and forced to exit after **~36 days**.

---

## 模块 2：Solidity 智能合约编程（Lecture 4.1 · 🔴 除生命周期外全部必考！）

> **📋 情报条**：**考频**：★★★★☆（老师明确除生命周期外全不排除）｜ **题型**：MCQ + 代码阅读简答 ｜ **背诵要求**：无需手写长合约，但必须**看懂关键字、存储位置、`receive/fallback` 和 `call/delegatecall`** ｜ **建议用时**：1.5 小时  
> **💡 零基础生活比喻**：理解 `storage / memory / calldata` 只需想做菜——**`storage`** 是刻在石头上的菜谱（永久存链上、改一次超贵）；**`memory`** 是厨房里的临时草稿纸（做完菜就扔、能随便改）；**`calldata`** 是顾客递进来的只读点菜单（不能改、最省钱）。理解 `call` vs `delegatecall`——你（A）让管家（B）去邻居家（C）：`call` 是管家去**邻居家厨房**炒菜（改邻居 C 的锅碗瓢盆）；`delegatecall` 是管家**借来邻居的菜谱回你家厨房炒菜**（改的是管家 B 自己家的存储，且灶台认的依然是你 A）！

### 2.1 基础语法与语义化版本
- **SPDX 与 Pragma**：
  ```solidity
  // SPDX-License-Identifier: MIT
  pragma solidity ^0.8.18;
  ```
  - **Semantic Versioning（语义化版本）**：`MAJOR.MINOR.PATCH`
    - `MAJOR`：不向后兼容的重大变更
    - `MINOR`：向后兼容的新增功能
    - `PATCH`：向后兼容的 Bug 修复
  - `^0.8.18` 表示允许 `>=0.8.18` 且 `<0.9.0` 的编译器版本。

### 2.2 数据类型、单位与默认值
1. **值类型（Value Types）**：
   - `bool`：`true` / `false`，默认 `false`
   - `int` / `uint`：有符号/无符号整数，步长 8 位（`uint8` 到 `uint256`），不写位数默认 **256 位**（匹配 EVM 字长），默认 `0`
   - `fixed` / `ufixed`：定点数 `(u)fixedMxN`（M 位宽、N 位小数）
   - `address` / `address payable`：20 字节以太坊地址，默认 `address(0)` (`0x000...000`)；只有 `address payable` 可以直接调用 `.transfer()` 和 `.send()`
   - `bytes1` ~ `bytes32`：定长字节数组
   - `enum`：枚举类型，默认值是**第一个元素**（底层映射为 `uint` 从 0 开始，可用 `type(MyEnum).min` / `.max`）
2. **引用类型（Reference Types）**：
   - **Array**：定长 `T[k]`（如 `uint[8]`）与动态 `T[]`（如 `uint[]`）。注意多维数组 `uint32[][5]` 表示“包含 5 个动态 `uint32` 数组的定长数组”。
   - **Struct**：自定义结构体，可作为 Array 或 Mapping 的值类型。
   - **Mapping**：哈希键值查找表 `mapping(_KeyType => _ValueType)`。**规则**：`_KeyType` 只能是内置基础类型（如 `uint`, `address`），**不能用自定义 `struct` 做 Key**！
   - `bytes` / `string`：动态字节数组，默认 `""`。
3. **内置单位后缀**：
   - 时间单位：`seconds`, `minutes`, `hours`, `days`（全部换算为秒）
   - 以太单位：`wei`, `gwei`, `ether`（全部换算为 wei）

### 2.3 三大数据存储位置（Data Location — 高频考点！）
| 存储位置 | 存放位置 | 生命周期 | 可否修改 | Gas 消耗 | 典型用途 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **`storage`** | 区块链永久存储（On-chain） | 永久保存 | ✅ 可修改 | **最高** | 合约状态变量（State Variables）默认位置 |
| **`memory`** | 临时内存（Off-chain/EVM RAM） | 函数执行结束即销毁 | ✅ 可修改 | 中等 | 函数参数、临时局部变量 |
| **`calldata`** | 交易输入数据区（不可变内存） | 函数执行结束即销毁 | ❌ **不可修改（只读）** | **最低** | `external` 函数的引用类型参数（最省 Gas！） |

### 2.4 全局上下文对象（`msg`, `tx`, `block`, `address`）
- **`msg`（当前调用上下文）**：
  - `msg.sender`：**直接调用当前合约的地址**（如果 EOA A → 合约 B → 合约 C，在 C 里面 `msg.sender` 是 **B**，而不是 A！）
  - `msg.value`：随本次调用发送的 ETH 数量（单位 Wei）
  - `msg.data`：完整的 calldata 原始字节数据
  - `msg.sig`：calldata 的前 4 字节（函数选择器 Function Selector）
- **`tx`（整笔交易上下文）**：
  - `tx.origin`：**最初发起整笔交易的 EOA 地址**（上面例子中在 C 里面 `tx.origin` 依然是 **A**）。⚠️ **安全陷阱**：永远不要用 `tx.origin` 做权限校验，容易遭受钓鱼合约攻击！
  - `tx.gasprice`：交易的 Gas 价格
- **`block`（当前区块信息）**：`block.number`（块高）、`block.timestamp`（时间戳）、`block.coinbase`（出块奖励接收地址）、`block.gaslimit`、`block.basefee`、`block.difficulty`。
- **`address` 常用成员**：
  - `addr.balance`：查询余额（当前合约余额为 `address(this).balance`）
  - `addr.transfer(amount)`：转账失败时**自动抛出异常并回滚（Revert）**（固定转发 2300 gas）
  - `addr.send(amount)`：转账失败时**不回滚，仅返回 `false`**（必须手动检查返回值！）
  - `addr.call{value: amount}(payload)` / `addr.delegatecall(payload)`：底层调用，返回 `(bool success, bytes memory data)`

### 2.5 函数语法、可见性、可变性与特殊函数
```solidity
function FunctionName([parameters])
    {public | external | internal | private}
    [pure | view | payable]
    [modifiers]
    [returns (return types)]
```
1. **四种可见性（Visibility — 无默认值，必须显式声明！）**：
   - `public`：外部 EOA、其他合约、本合约内部、子合约**均可调用**。
   - `external`：只能从外部（EOA 或其他合约）调用；本合约内部**不能直接调用**（除非用 `this.func()`，消耗额外外部调用 Gas）。
   - `internal`：仅本合约内部及**继承它的子合约（Derived Contracts）**可调用。
   - `private`：仅本合约内部可调用，**连子合约都不能调用**。
2. **三种状态可变性（Behavior）**：
   - `view`：**只读不写**状态变量（外部调用免费，不消耗 Gas）。
   - `pure`：**既不读也不写**任何状态变量，仅依赖传入参数计算。
   - `payable`：允许接收随调用附带的 ETH；未标注 `payable` 的函数若收到 ETH 会直接拒绝回滚。
3. **两大特殊函数：`receive()` vs `fallback()`（高频考点！）**：
   ```mermaid
   flowchart TD
       Start["外部向合约发起调用 / 转账"] --> CheckData{"msg.data (calldata) 是否为空?"}
       CheckData -->|"是 (纯转 ETH)"| HasReceive{"合约是否定义了 receive()?"}
       HasReceive -->|"有"| CallReceive["执行 receive() external payable"]
       HasReceive -->|"无"| CallFallback1["执行 fallback() (若带 ETH 必须 payable)"]
       CheckData -->|"否 (带函数数据)"| MatchFunc{"是否匹配合约中某个函数签名?"}
       MatchFunc -->|"匹配"| RunFunc["执行对应函数"]
       MatchFunc -->|"不匹配"| CallFallback2["执行 fallback()"]
   ```
   - `receive() external payable {}`：每个合约最多一个，专门处理**无 calldata 的纯 ETH 转账**（如 `send`/`transfer`）。
   - `fallback() external [payable] {}`：当调用的函数签名**不存在**，或**无 calldata 且未定义 `receive()`** 时触发。若合约既无 `receive()` 又无 `payable fallback()`，直接转入 ETH 会抛出异常并退回。

### 2.6 Constructor, Selfdestruct & Modifiers
- **`constructor()`**：部署合约时**仅执行一次**，用于初始化状态（如 `owner = msg.sender;`）。（注：Solidity 0.4.22 之前使用与合约同名的函数作为构造函数。）
- **`selfdestruct(payable(recipient))`**：将合约剩余 ETH 强制转给 `recipient`。（注：在最新 EVM 规范如 Cancun 升级后，除非在同一笔交易内创建并销毁，否则不再清除代码与存储，课件第 41 页也特别注明 "Do not delete code or storage"）。
- **`modifier`（函数修饰器）**：用于复用前置/后置检查条件（如访问控制 `onlyOwner`、支付金额校验 `costs(price)`），其中的 **`_;`** 代表被修饰函数的**主体代码执行位置**！

### 2.7 合约继承、抽象合约与接口
- **继承**：使用 `is` 关键字（支持多重继承 `contract C is A, B`）。
- **`virtual` 与 `override`**：父合约中允许被重写的方法必须标记 **`virtual`**；子合约重写时必须标记 **`override`**（若子合约还想被孙合约重写，则同时标 `virtual override`）。
- **`abstract contract`**：只要合约包含**至少一个未实现的函数**，就必须标注 `abstract`，且未实现函数需标 `virtual`。
- **`interface`（接口）的 5 条铁律（选择题常考！）**：
  1. **不能**包含状态变量；
  2. **不能**包含构造函数（Constructor）；
  3. **不能**继承非接口合约；
  4. 所有函数必须是 **`external`** 且无函数体；
  5. 继承接口的合约必须实现其全部函数。

### 2.8 错误处理与事件（Events）
- **原子性回滚（Atomic Revert）**：Solidity 抛出异常会撤销当前调用及所有子调用的状态修改。
  - `require(condition, "Error msg")`：用于检查**运行时输入、权限、外部调用返回值**（最常用）。
  - `assert(condition)`：用于**内部调试/不变量检查**（正常逻辑下绝不应失败）。
  - `error MyCustomError();`（Solidity 0.8+ 新特性）：自定义错误，配合 `revert MyCustomError();` 使用，比字符串更省 Gas。
- **Events（事件）**：将执行记录写入区块链的 **Transaction Logs**，方便轻客户端和前端 DApp 监听（Watch）。用 `event` 定义、`emit` 触发；加 **`indexed`** 关键字的参数会被放入哈希索引表，支持高效搜索与过滤。

### 2.9 跨合约调用：`call` vs `delegatecall`（🔥 重中之重！连贯模块 3 Proxy！）
调用其他合约有三种方式：① 用 `new ContractName()` 自己创建；② 强转已知地址 `TargetContract(addr).foo()`；③ 底层调用 `call` 与 `delegatecall`。

假设 **用户 A → 调用合约 B → 合约 B 再调用合约 C**：
| 对比维度 | `B` 使用 `C.call(...)` | `B` 使用 `C.delegatecall(...)` |
| :--- | :--- | :--- |
| **执行哪里的代码？** | 合约 **C** 的代码 | 合约 **C** 的代码 |
| **执行上下文（Storage）在哪里？** | 合约 **C** 的存储（修改 C 的状态变量） | 合约 **B** 的存储（**修改 B 的状态变量！**） |
| **C 中看到的 `msg.sender` 是谁？** | 合约 **B** 的地址 | 最初的用户 **A** 的地址（保持不变！） |
| **C 中看到的 `msg.value` 是什么？** | B 转发给 C 的值 | 用户 **A** 发给 B 的值（保持不变！） |
| **典型应用场景** | 普通跨合约交互 | **库合约（Library）调用、可升级代理合约（Proxy Pattern）** |

> **💡 原创例题 2（`call` vs `delegatecall` 与 `msg.sender` 追踪）**：  
> *题目*：用户 Alice (`0xAAA`) 调用合约 `Vault` (`0xBBB`) 的 `exec()` 函数，`Vault.exec()` 内部执行了 `logicAddr.delegatecall(abi.encodeWithSignature("setVal(uint256)", 99))`，其中 `logicAddr` (`0xCCC`) 将其 Slot 0 的变量 `x` 设为 `99` 并记录 `lastCaller = msg.sender`。执行完毕后：(1) 哪个合约的 Slot 0 变成了 `99`？(2) `lastCaller` 记录的是哪个地址？  
> *解答*：(1) **`Vault` (`0xBBB`)** 的 Slot 0 变成了 `99`，`logicAddr` (`0xCCC`) 的存储未发生任何变化（因为 `delegatecall` 在调用方 `Vault` 的上下文中运行代码）；(2) `lastCaller` 记录的是 **`0xAAA` (Alice)**，因为 `delegatecall` 保持原始 `msg.sender` 不变。

---

## 模块 3：代理合约与可升级架构（Lecture 5 p.1–29 · 🔴 核心必考）

> **📋 情报条**：**考频**：★★★★☆（2025/26 真题 Q22 亲考）｜ **题型**：MCQ + 简答（部署与升级步骤 / 存储冲突）｜ **背诵要求**：背清 Proxy 数据逻辑分离、Storage Packing 规律、EIP-1967、DAO Quorum ｜ **建议用时**：1 小时  
> **💡 零基础生活比喻**：**Proxy Pattern** 就像**手机换主板不换手机号**：Proxy 合约是你的手机号 + 通讯录（地址和数据永远不变），逻辑合约是后台 App 版本（v1 有 Bug 就直接把指向切到 v2）。而 **Storage Layout 打包** 就像把行李塞进一个个 **32 字节的固定箱子（Slot）**——小物件（如 1 字节 `bool` + 20 字节 `address` = 21 字节）可以挤在同一个箱子里，塞不下就必须开下一个新箱子！

### 3.1 为什么需要代理合约（Proxy Contract）？
- 以太坊智能合约一旦部署，代码**不可篡改（Immutable）**。
  - **优点**：安全透明，用户可确信逻辑不会被随意修改。
  - **缺点**：一旦发现严重漏洞或需要迭代功能，无法原地修改；若直接重新部署新合约，会面临两大灾难：① **合约地址改变**（所有用户/前端/依赖合约都要更新）；② **历史状态数据迁移成本极高（巨额 Gas）**。
- **Proxy Pattern 核心思想**：将**数据（State Variables）**与**逻辑（Functions）**彻底分离：
  - **Proxy Contract（代理合约）**：地址永久不变，专门**保存所有状态数据**，并记录当前逻辑合约的地址 `implementation`。
  - **Implementation / Logic Contract（逻辑合约）**：只负责提供业务逻辑代码（如 `v0` → `v1` → `v2`）。
- **两大核心优势**：
  1. **可升级性（Upgradeable）**：发现漏洞或升级时，只需部署新的逻辑合约，然后由管理员（或 DAO）将 Proxy 中的 `implementation` 地址指向新逻辑合约即可！地址不变、数据无缝保留！
  2. **节省 Gas（Gas Saving）**：若多个合约共用同一套逻辑，只需部署**一份**逻辑合约，再部署多个轻量级 Proxy 合约指向它即可。
- **安全警示**：引入代理后合约“不再完全不可变”，必须严格控制**谁有权修改 `implementation` 地址**（如多签钱包、Timelock 或 DAO 投票治理）。

### 3.2 EVM 存储槽布局（Storage Layout — 理解存储冲突的关键！）
1. 每个合约拥有 $2^{256}$ 个连续的 **Storage Slots**，每个槽大小固定为 **32 字节（256 位）**，编号从 Slot 0 开始，初始全为 0。
2. **紧凑打包规则（Variable Packing）**：
   - 状态变量按声明顺序从 Slot 0 开始依次存放，靠低位对齐（Lower-order aligned）。
   - 若相邻的多个值类型变量总字节数 **≤ 32 字节**，会被打包进**同一个 Slot**（例如：`bool`(1B) + `bool`(1B) + `address`(20B) = 22B ≤ 32B，全塞进同一个 Slot！）。
   - 若下一个变量放不下剩余空间，则开启**新 Slot**。
   - **Struct 和固定数组**总是从新 Slot 开始，其后面的变量也从新 Slot 开始。
3. **动态数组与 Mapping 的槽位计算**：
   - 由于长度不可预测，动态数组和 Mapping 在声明位置只占一个 32 字节的占位槽 $p$（动态数组在槽 $p$ 存数组长度 `length`，Mapping 槽 $p$ 留空）。
   - 动态数组的元素存放在起始位置 `keccak256(p)` 处并依次连续排列。
   - Mapping 中键 `k` 对应的值存放在 `keccak256(k || p)` 处。

### 3.3 存储冲突（Storage Collision）与 EIP-1967
- **为什么会冲突？** 因为 Proxy 用 `delegatecall` 调用逻辑合约，逻辑合约按**槽位编号（Slot 0, Slot 1...）**读写 Proxy 的存储！
  - 如果 Proxy 的 **Slot 0** 存的是 `address implementation`，而逻辑合约的 **Slot 0** 存的是 `uint256 balance`，那么逻辑合约修改 `balance` 时就会**直接把 Proxy 的 `implementation` 地址覆盖毁掉**！
- **升级铁律**：
  1. 逻辑合约与代理合约前部的槽位布局必须严格对齐；
  2. 新版逻辑合约（`v2`）**必须完整保留旧版（`v1`）的所有状态变量顺序和类型**，只能在末尾**追加（Append）**新变量，绝不能删除、调换或替换已有变量！
- **标准解决方案：EIP-1967**：将 `implementation`、`admin` 等代理专属变量存放在一个通过伪随机哈希计算出的**极偏远固定槽位**（如 `bytes32(uint256(keccak256('eip1967.proxy.implementation')) - 1)`），从根源上避免与逻辑合约的 Slot 0, 1, 2... 发生碰撞！

> **💡 原创例题 3（EVM Storage Slot 紧凑打包手算）**：  
> *题目*：某 Solidity 合约依次声明了以下状态变量：`uint256 a; bool b; address c; uint128 d; uint128 e;` 请问它们一共占用几个 Storage Slot？分别在哪个槽？  
> *解答*：共占用 **3 个 Slot**：  
> - **Slot 0**：`a`（`uint256` = 32B，独占 Slot 0）；  
> - **Slot 1**：`b`（`bool` = 1B）+ `c`（`address` = 20B）= 21B ≤ 32B，打包进 Slot 1；下一个 `d` 需 16B，剩余 `32 - 21 = 11B < 16B` 放不下，开新槽；  
> - **Slot 2**：`d`（16B）+ `e`（16B）= 32B，刚好紧密打包进 Slot 2！

### 3.4 `fallback()` + 内联汇编转发机制（逐行读懂！）
因为 Proxy 事先不知道逻辑合约有哪些函数以及返回类型是什么，普通 Solidity `fallback()` 无法返回数据，因此必须在 `fallback()` 中使用 **Inline Assembly（内联汇编）** 完成全自动转发：
```solidity
fallback() external payable {
    address _implementation = implementation;
    assembly {
        // 1. 把输入 calldata 全部复制到内存 0 位置
        calldatacopy(0, 0, calldatasize())
        // 2. 用 delegatecall 在 Proxy 上下文中执行逻辑合约代码
        let result := delegatecall(gas(), _implementation, 0, calldatasize(), 0, 0)
        // 3. 把执行产生的返回数据复制到内存 0 位置
        returndatacopy(0, 0, returndatasize())
        // 4. 根据 result (0=失败, 1=成功) 动态回滚或返回原始字节
        switch result
        case 0 { revert(0, returndatasize()) }
        default { return(0, returndatasize()) }
    }
}
```

> **🔥 真题例题 · 2025/26 Q22（3 pts · Dr. LU 亲出：代理合约部署与漏洞升级措施）**：  
> *英文原题*：In Ethereum, you are about to deploy a smart contract. In case a vulnerability is discovered later and the contract requires an upgrade, describe the measures to be taken when deploying the smart contract and later for upgrading. [3 pts]  
> *中文翻译*：在以太坊中你即将部署智能合约。为了日后发现漏洞时能升级合约，描述**部署时**和**日后升级时**应采取的措施。  
> **解答（3 大踩分点）**：  
> 1. **部署时（When Deploying）**：Adopt the **Proxy Contract Pattern** separating data (Proxy) and logic (Implementation v1). Route calls via Proxy's `fallback()` using **`delegatecall`**, follow **EIP-1967** (or aligned storage layout) to avoid storage collisions, and restrict upgrade permission via admin/multisig/DAO.  
> 2. **升级时（When Upgrading Later）**：Deploy a patched **Implementation v2** that strictly **preserves v1's storage layout** (only appending new state variables, never overwriting/reordering old slots), then let the authorized admin/DAO **update the Proxy's `implementation` address** from v1 to v2 (same Proxy address, all state data preserved).

### 3.5 去中心化自治组织（DAO）与协议升级治理
- **DAO (Decentralized Autonomous Organization)**：不靠单一老板/董事会自上而下管理，而是通过**链上智能合约代码 + 治理代币持有者投票（Token Voting）**实现透明、去中心化治理。
- **典型案例**：Compound（`COMP` 代币）、MakerDAO（`MKR` 代币，投票调整 DAI 稳定费率等）。
- **升级提案流程**：
  1. 提案者（Proposer）必须持有或被委托达到**门槛数量（Threshold）**的治理代币，提交包含**可执行代码**的升级提案；
  2. 社区持币者投票；
  3. 只有总票数达到最低法定人数要求——**Quorum（法定人数）**且通过，协议升级才会被自动执行。


---

## 模块 4：Hyperledger Fabric 核心架构与交易流（Lecture 6 · 🔴 全部必考！历年分值占比 >50%）

> **📋 情报条**：**考频**：★★★★★（**绝对王者，每年 35–50 分！**）｜ **题型**：MCQ + 简答 + EOV 大题 + **MVCC 必考计算大题（11–15 分）** ｜ **背诵要求**：整节一页不删，EOV 5 步 + 6 优势 + MVCC 4 条铁律必须倒背如流！｜ **建议用时**：3 小时  
> **💡 零基础生活比喻**：把 **EOV（Execute-Order-Validate）** 想象成**抢演唱会门票**：① **Execute**：你先找黄牛/售票员（Endorser）查一下当前余票版本号并开一张“预占单”（RW-Set + 签名），但**还没真正扣票**（所以叫模拟 Simulate）；② **Order**：大家把预占单都交到叫号机（Orderer），叫号机不管里面写的啥，只负责**排先后顺序**（1号、2号、3号…）；③ **Validate**：检票员（Committer）按叫号顺序逐张核对——如果 1 号把票买走了导致余票版本号从 `v1` 变成 `v2`，轮到 2 号时发现他手里的预占单还是基于 `v1` 查的，**版本号对不上（MVCC 冲突），直接判无效作废！**

### 4.1 为什么需要许可链（Permissioned Blockchain）？
传统跨机构协作（如银行、监管、审计、物流）中，各家各自记账导致对账缓慢、成本高昂、容易造假。而以太坊/比特币等公链虽然共享账本，但完全公开匿名、性能受限且依赖昂贵的加密货币挖矿。**Hyperledger Fabric** 是由 Linux 基金会维护的开源企业级**许可链（Permissioned Blockchain）**框架：
- **核心定位**：在一群**身份已知、有共同目标但不完全互信**的企业/机构之间运行共享账本；支持**模块化可插拔共识**，使用通用编程语言（Go / Java / JavaScript）编写智能合约（**Chaincode**），**无需原生加密货币**（激励来自商业利益、声誉、市场份额与数据互操作性，而非挖矿奖励）。

#### (1) 按权限划分的 4 种区块链类型（高频概念！）
| 区块链类型 | Read（谁能读） | Write（谁能写/发交易） | Commit（谁能出块/共识） | 典型案例 |
| :--- | :--- | :--- | :--- | :--- |
| **Public Permissionless**（公有非许可链） | 任何人 | 任何人 | 任何人 | Bitcoin, Ethereum |
| **Public Permissioned**（公有许可链） | 任何人 | 授权参与者 | 全部或部分授权参与者 | 面向公众公开溯源的零售供应链账本 |
| **Consortium**（联盟链） | 仅限授权参与者 | 授权参与者 | 全部或部分授权参与者 | 多家银行联合运行的共享结算账本 |
| **Private Permissioned**（私有企业链） | 完全私有/受限节点 | 仅网络运营商 | 仅网络运营商 | 母公司与子公司内部共享账本 |

#### (2) 许可链的 4 大核心优势（2025/26 真题原考点！）
1. **更高的性能与可扩展性（Better performance / scalability）**：参与者已知且数量可控，无需全网 PoW 算力竞争，吞吐量远高于公链。
2. **受控的信息共享与隐私保护（Controlled information sharing & privacy）**：只有获批成员才能入网，并通过通道（Channels）精细隔离商业机密。
3. **确定性行为、无分叉（Deterministic behavior — no forking, linear blockchain）**：采用传统 BFT/Raft 共识，交易一旦确认即达成最终一致性，不会像 PoW 那样发生链分叉。
4. **避免贪婪逐利行为（Avoids greedy behavior）**：没有区块奖励（Rewards）和交易费（Gas Fees），节点按商业协议诚实运行。

#### (3) 女巫攻击（Sybil Attack）与两种防御哲学（对比大题核心！）
- **Sybil Attack**：单一恶意实体伪造大量虚假身份（假节点），企图夺取网络多数控制权以破坏规则。
- **Ethereum（非许可链）如何防御？** 不依赖真实身份验证，而是用**经济/资源壁垒**（PoW 的算力成本或 PoS 的 32 ETH 质押 + Slashing 惩罚），让伪造大量节点的成本高到不可承受。
- **Hyperledger Fabric（许可链）如何防御？** 依赖**受控的成员准入（Controlled Membership）、CA 签发的 X.509 数字证书、MSP 身份验证与组织治理**——任何节点无有效证书根本无法入网！

> **🔥 真题例题 · 2025/26 Q17（4 pts · Dr. LU 亲出）& 2023/24 Q18（10 pts）**：  
> *英文原题*：① Please briefly describe the properties/advantages provided by permissioned blockchain. [4 pts] ② Why does Fabric require X.509 certificates while Ethereum does not? Discuss differences in architecture and security models. [10 pts]  
> **解答（直接背英文踩分骨架）**：  
> - **① 许可链 4 大优势（每条 1 分）**：(1) **Better performance & scalability** (no heavy PoW); (2) **Controlled information sharing & privacy** (vetted members, channels); (3) **Deterministic behavior / no forking** (linear blockchain via Raft/BFT); (4) **Avoids greedy behavior** (no native cryptocurrency, block rewards, or gas fees).  
> - **② Fabric vs Ethereum 安全模型（3 大支柱）**：(1) **Identity**：Fabric is permissioned and binds org/role identity via **X.509 certificates + MSP**; Ethereum is permissionless & pseudonymous (local ECDSA key pair → 160-bit address). (2) **Sybil Resistance & Security Assumption**：Fabric relies on **controlled membership + endorsement policies + legal/reputational accountability**; Ethereum relies on **cryptoeconomic cost** (PoW >51% hash power / PoS >51% stake + **Slashing**). (3) **Execution**：Fabric EOV trusts identified endorsers; Ethereum Order-Execute re-executes deterministically on all nodes.

---

### 4.2 Fabric 账本双组件（Ledger = World State + Transaction Log）
Fabric 的账本由**两部分**紧密配合组成：
1. **World State（世界状态）**：
   - 一个数据库（如 LevelDB / CouchDB），保存所有业务对象的**当前最新值**。
   - 以 **Key-Value 键值对** 存储，且每个键附带一个内部**版本号（Version Number）**，**每次被修改版本号自动递增**（这是 MVCC 校验的基石！）。
   - 优点：程序可直接查当前值，无需从创世块重头遍历整条链。
2. **Transaction Log / Blockchain（交易日志 / 区块链）**：
   - **不可变（Immutable）、仅追加（Append-only）**的区块哈希链，记录导致当前世界状态的所有历史交易（即使**无效交易 Invalid Transactions**也会被保留在区块中打上无效标记，只是**不会更新 World State**！）。
   - **每个区块（Block）的 3 个部分**：
     1. **Block Header**：包含 `Block Number`（从 0 创世块递增）、`Current Block Hash`（本块所有交易的哈希）、`Previous Block Header Hash`（上一块头哈希，环环相扣防篡改）。
     2. **Block Data**：按顺序排列的交易列表。
     3. **Block Metadata**：区块创建者（Orderer）的证书与数字签名，供 Peer 验证区块来源。
   - **每笔交易（Transaction）的 5 个字段**：`Header`（链码名与版本）、`Signature`（客户端签名）、`Proposal`（输入参数）、`Response`（模拟生成的 **Read-Write Set**）、`Endorsements`（满足背书策略的背书节点签名列表）。

---

### 4.3 Fabric 网络的 3 类逻辑节点与职责（必背！）
> 注意：“节点（Node）”是**逻辑角色**，同一台物理服务器上可以同时运行多个不同角色的节点；真正重要的是节点归属的**信任域（Trust Domains / Organizations）**。

1. **Clients（客户端）**：代表最终用户，连接到 Peer，负责**构造并提交交易提案（Transaction Proposal）给背书节点**，收集齐足够的背书签名后，将背书后的交易**广播给排序服务（Ordering Service）**。
2. **Peers（对等节点）**：维护账本副本（Ledger + World State），分为两种子角色：
   - **Endorsing Peers（Endorsers，背书节点）**：安装并运行 Chaincode，在隔离的 Docker 容器中**模拟执行（Simulate）**交易提案，生成 Read-Write Set 并附上自己的数字签名（不立即修改本地账本！）。注意：并非所有 Peer 都是某个链码的 Endorser，由背书策略决定。
   - **Committing Peers（Committers，提交节点）**：**所有 Peer 都是 Committer**！负责接收 Orderer 广播的有序区块，对块内每笔交易进行**背书策略校验 + MVCC 读写集版本校验**，标记 Valid/Invalid，将区块追加到区块链，并仅将 Valid 交易的 Write Set 更新到 World State。
3. **Ordering Service Nodes（OSN / Orderers，排序节点）**：组成排序服务，通过共识协议（如 Raft / BFT）为同一通道内的所有交易确立**全局唯一顺序（Total Order / Atomic Broadcast）**，打包成区块分发给通道内所有 Peer。**关键特性**：Orderer 是**无状态（Stateless）**的，**完全不知道应用状态，不执行链码，也不做 MVCC 校验**（但负责通道访问控制和配置交易校验）。

> **🔥 真题例题 · 2025/26 Q16（4 pts · Dr. LU 亲出：Fabric 节点角色与职责）**：  
> *英文原题*：Please briefly describe the roles that Nodes can take on and their respective responsibilities in Hyperledger Fabric. [4 pts]  
> **解答（4 分标准配分）**：  
> 1. **Clients (1 pt)**：Submit transaction proposals to endorsers, collect required endorsements, and broadcast endorsed transactions to the ordering service.  
> 2. **Peers (2 pts)**：Maintain the ledger & world state — **Endorsers** simulate chaincode and sign RW-sets; **Committers** (all peers) validate endorsement policies & MVCC read versions and commit valid write-sets to world state.  
> 3. **Ordering Service Nodes / Orderers (1 pt)**：Stateless; establish total order per channel via consensus, batch transactions into blocks, and broadcast to all peers (no chaincode execution or MVCC check).

---

### 4.4 Execute-Order-Validate (EOV) 完整交易流程（🔥 每年必考 10–18 分大题！）

```mermaid
sequenceDiagram
    participant C as Client (SDK)
    participant E as Endorsing Peers
    participant O as Ordering Service (OSN)
    participant P as All Committing Peers

    Note over C,E: Phase 1: EXECUTE (模拟执行与背书)
    C->>E: 1. 发送签名的 Transaction Proposal (chaincode, args, client sig)
    E->>E: 2. 校验签名与权限，基于本地当前 World State 模拟执行链码（不改账本!）<br/>生成 Read-Write Set + Endorser 签名
    E-->>C: 3. 返回 Proposal Response (RW-set + Endorser Sig)
    C->>C: 4. 检查所有背书响应的 RW-set 是否一致且满足 Endorsement Policy<br/>(若仅是只读 Query，直接返回结果，不进入下一步!)

    Note over C,O: Phase 2: ORDER (全局排序打包)
    C->>O: 5. 打包 Endorsed Transaction (Proposal + RW-set + Endorsements) 广播给 Orderer
    O->>O: 6. Orderer 不看交易内容，通过共识协议确立全局顺序，打包成 Block

    Note over O,P: Phase 3: VALIDATE & COMMIT (校验与落账)
    O->>P: 7. 将区块广播分发给通道内所有 Peer
    P->>P: 8. 逐笔校验每条交易：<br/>① 检查 Endorsement Policy 是否满足<br/>② MVCC 检查 Read-Set 中每个 Key 的版本号是否等于当前 World State 版本号<br/>③ 标记 Valid 或 Invalid
    P->>P: 9. 将整个区块（含 Valid & Invalid）追加到不可变 Blockchain 日志<br/>仅将 Valid 交易的 Write-Set 应用到 World State 并递增版本号
```

#### (1) 为什么要说 Endorser 是“模拟（Simulate）”执行链码？（2023/24 真题考点！）
- 因为在 Execute 阶段，交易尚未经过 Orderer 排序，也尚未通过全网校验，此时可能会发生并发冲突或背书不足。
- 因此 Endorser 运行链码时**绝对不会直接修改本地账本（World State）**，而是像“沙盒试跑”一样，根据当前状态计算出如果执行会读哪些键、写哪些新值（即生成 **Read-Write Set**）并签名返回；只有等到最后 Validate 阶段通过校验后，修改才会真正落盘。

#### (2) Execute-Order-Validate vs 传统 Order-Execute 架构对比（2025/26 真题考点！）
传统区块链（Bitcoin / Ethereum）采用 **Order-Execute**：先共识排序打包区块，再让全网**每一个节点**按顺序逐条重新执行所有智能合约。这导致三个硬伤：① 智能合约必须严格确定性（不能用随机数/时间戳/外部调用，否则各节点算出不同结果导致分叉）；② 必须用专用受限语言（如 Solidity）；③ 全网串行重复执行，性能瓶颈严重且合约逻辑对全网透明。

**Fabric 的 Execute-Order-Validate (EOV) 6 大核心优势（考场直接背英文要点！）**：
1. **Pluggable ordering consensus（可插拔排序共识）**：共识层与执行层解耦，可灵活替换 Raft/BFT 等排序共识算法。
2. **Flexible trust model（灵活的信任模型）**：通过 Endorsement Policy 精细指定哪些组织必须认可某类业务，无需全网所有节点盲目执行。
3. **General-purpose smart contract languages（支持通用编程语言）**：直接用 Go、Java、JavaScript 写链码，降低开发门槛。
4. **Concurrent proposal simulation（高并发模拟执行）**：不同背书节点可并行模拟互不干扰的交易提案；Committer 校验时只需验签和比对版本号，**无需重新执行链码**，吞吐量飙升！
5. **Supports non-deterministic execution（容忍非确定性执行）**：即便链码存在非确定性（如时间戳），如果在背书阶段不同背书节点产生了不同 RW-set，客户端/校验阶段会自动发现不匹配并淘汰，不会造成全网分叉。
6. **Confidentiality of chaincode（链码逻辑保密性）**：链码只需安装并运行在特定的 Endorser 上，其他 Committing Peer 根本不需要安装链码就能校验和记账，有效隐藏商业逻辑。

> **🔥 真题例题 · 2025/26 Q18（13 pts · Dr. LU 亲出）& 2023/24 Q15（4 pts）**：  
> *英文原题*：**Q18(a)** Describe step-by-step the Flow of Hyperledger Fabric transactions (Execute-Order-Validate Architecture). [10 pts] **(b)** Briefly describe three advantages of EOV compared with Order-Execute. [3 pts] ｜ **Q15**: Why do we say that endorsers "simulate" the chaincode? [4 pts]  
> **解答（高频满分模板）**：  
> - **Q18(a) EOV 5 步（每步 2 分）**：① Client sends signed proposal to endorsing peers → ② Endorsers verify identity and **simulate** chaincode on local world state (no ledger update), returning signed **RW-set** → ③ Client checks matching RW-sets & **endorsement policy** (read-only queries stop here) and submits endorsed tx to Ordering Service → ④ Stateless **Orderer** establishes total order via consensus, batches into blocks, and broadcasts to all peers → ⑤ Every **Committer** checks endorsement policy + **MVCC read-set versions**, tags Valid/Invalid, appends entire block to immutable log, and applies **only Valid write-sets** to world state.  
> - **Q18(b) 3 大优势（每条 1 分）**：① **Concurrent simulation & no re-execution at committers** (high throughput); ② **Supports general-purpose languages & non-deterministic execution** (divergences caught at endorsement); ③ **Chaincode confidentiality** (only installed on endorsers).  
> - **Q15 为什么叫 "simulate"（4 分）**：Because endorsers run chaincode **without immediately updating the ledger/world state**; they only produce a signed **Read-Write Set**, deferring actual state commitment until after ordering and MVCC validation pass.

---

### 4.5 Endorsement Policy（背书策略）语法与安全/性能权衡（大题高频！）
- **常见语法**：
  - `OR('Org1.peer')`：只需 Org1 的任意一个 peer 背书。
  - `AND('Org1.peer', 'Org2.peer')`：必须同时获得 Org1 和 Org2 各自至少一个 peer 的背书。
  - `OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')`：三家组织中任意两家背书即可（2-of-3）。
- **设计权衡与经典漏洞分析**：
  - **如果只要求 1 个背书节点（如 `OR('Org1.peer')`）**：单点信任风险！如果该背书节点作恶，构造合法的 Read-Set 但**伪造（Fabricate）**与链码逻辑不符的 Write-Set 并签名，由于 Orderer 不执行链码、Committer 也**不重新执行链码**（只检查背书策略签名是否合法 + Read-Set 版本号是否匹配），**没有任何 Peer 能发现它篡改了计算结果**，恶意交易将顺利上链！**解法**：使用多组织背书策略（如 `AND` 或 `OutOf(2, ...)`），迫使多方独立模拟并比对一致的 RW-set。
  - **如果强绑定特定组织（如 3 家组织但策略写死 `AND('Org1.peer', 'Org2.peer')`）**：
    1. **可用性/单点故障问题（Availability / SPOF）**：只要 Org1 或 Org2 整体宕机，哪怕 Org3 正常运行，全网交易也会完全卡死；且如果网络只有单台 Orderer，Orderer 也是单点故障！
    2. **公平性/治理与负载不均（Performance bottleneck & Exclusion of Org3）**：Org1 和 Org2 承担全部背书负载，Org3 被排除在信任背书之外且无法防止 Org1+Org2 合谋。
    - **双赢解法**：将策略改为 **`OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')`**（任意两家背书即可，兼顾高容错、负载均衡与防单方作恶！），同时部署多节点 Raft/BFT 排序集群消除单点故障。

> **🔥 真题例题 · 2023/24 Q14（16+2 pts）& 2024/25 Q17（12 pts：背书策略与恶意单背书节点）**：  
> *英文原题*：① **2023/24 Q14**：3 orgs (Org1, Org2, Org3, 2 peers each) + Org4 with a **single orderer**. Policy: `AND('Org1.peer', 'Org2.peer')`. Identify 2 performance/security issues, implications, and solutions (+2 bonus if one solution solves both). ② **2024/25 Q17**：Single-endorser policy; malicious endorser outputs correct read-set but **fabricated writes**. Will it enter the blockchain? Can any peer detect it? What prevents it?  
> **解答（秒懂核心逻辑）**：  
> - **Q14**：① **Availability/Performance SPOF**：If Org1 or Org2 goes offline, all txs stall even if Org3 is up, and Org1/Org2 bear all load; also Org4's **single orderer** is a critical SPOF. ② **Security/Trust Imbalance**：Org3 is excluded; Org1+Org2 can collude to endorse fake txs or unilaterally censor. **双赢解（+2 Bonus）**：Change policy to **`OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')`** (fault-tolerant + load-balanced + prevents unilateral fraud/censorship) AND deploy a **multi-node Raft/BFT ordering cluster**.  
> - **Q17**：**Yes**, it enters the blockchain **and updates the world state as Valid**! **No peer can detect it** during validation because Orderers don't run chaincode and Committers **do NOT re-execute chaincode** (they only verify the valid signature + matching read-set versions). **Prevention**：Use a **multi-org Endorsement Policy** (`AND` / `OutOf(2, ...)`) requiring matching RW-sets from multiple independent organizations!

---

### 4.6 Read-Write Set 与 MVCC 版本冲突校验（🔥 每年必考 11–15 分送分大题！）

#### 核心规则（记住这 4 条，100% 拿满分！）
1. **Read Set（读集）**：记录交易在模拟执行期间读取的所有唯一 Key 及其**当时的版本号 `(key, ver)`**。
2. **Write Set（写集）**：记录交易要修改的唯一 Key 及其新值 `(key, new_val)`（若是删除则设 `isDelete=true` 标记；若同一交易对同一个 Key 多次写入，仅保留最后一次的值）。
   - ⚠️ **重要特性**：**不支持 Read-Your-Writes 语义**！即如果同一笔交易先 `Write(k, v')` 再 `Read(k)`，读到的依然是**提交状态（Committed State）中的旧值和旧版本号**，而不是自己刚写的新值。
3. **逐条校验法则（Sequential Validation）**：
   - 假设校验开始时的**当前世界状态（Current World State）**为 $W_{\text{cur}}$（⚠️ 审题一定看清当前世界状态是 $W_2$ 还是 $W_1$！）。
   - 按区块中的顺序 $T_1 \to T_2 \to \dots \to T_n$ 逐条检查：
     - **情况 A：Read Set 为空（纯写交易）** → **一定 PASS（Valid）**！
     - **情况 B：Read Set 非空** → 逐一比对 Read Set 中每个 `(k, read_ver)` 与**此刻最新的 $W_{\text{cur}}$ 中 `k` 的当前版本号 `cur_ver`**：
       - **全部相等** → **PASS（Valid）**！
       - **只要有任意一个 Key 版本号不相等** → **FAIL（Invalid / MVCC Read Conflict）**！
4. **状态更新法则**：
   - **如果 Valid**：立即将它的 Write Set 应用到 $W_{\text{cur}}$ 中：
     - 若 Key 已存在：值更新为 `new_val`，**版本号 + 1**（`ver = ver + 1`）！
     - 若 Key 是全新创建的（原世界状态中没有）：新增条目 `(key, 1, new_val)`（**初始版本号为 1**）！
   - **如果 Invalid**：**完全跳过，绝不修改 $W_{\text{cur}}$，版本号不变**！（但该交易记录仍保留在区块里，标记为 Invalid）。
   - 💡 **选择题冷知识**：考题中为了便于手算，版本号简化为递增整数 `1, 2, 3...`；而在真实 Hyperledger Fabric 底层实现中，版本号由 **`(Block Number, Transaction Number)`** 组成（区块号 + 块内交易序号）。

> **💡 原创例题 4（全新原创 MVCC 实战演练，非真题！）**  
> 假设有两个连续的世界状态 `(key, version, value)`：  
> - $W_1$: `(a, 1, 10), (b, 1, 20), (c, 1, 30), (d, 1, 40)`  
> - $W_2$: `(a, 2, 15), (b, 1, 20), (c, 2, 35), (d, 1, 40)`  
> 现有 5 笔按顺序排列的交易（**当前世界状态为 $W_2$**）：  
> - $T_1$ simulated on $W_1 \to \text{Write}(b, 25)$  
> - $T_2$ simulated on $W_1 \to \text{Read}(a), \text{Write}(d, 45)$  
> - $T_3$ simulated on $W_2 \to \text{Read}(b), \text{Write}(c, 38)$  
> - $T_4$ simulated on $W_2 \to \text{Read}(c), \text{Write}(e, 99)$  
> - $T_5$ simulated on $W_2 \to \text{Read}(d), \text{Write}(a, 18)$  
>
> **逐条推导过程**：
> - 初始状态 = $W_2$: `(a,2,15), (b,1,20), (c,2,35), (d,1,40)`
> 1. **$T_1$**：Read-set 为空 → **Valid**！更新 $b \to (b, 2, 25)$。
> 2. **$T_2$**：在 $W_1$ 上模拟，读集 `(a, v=1)`；但当前 $a$ 的版本是 `2` (`1 != 2`) → **Invalid**！世界状态不变。
> 3. **$T_3$**：在 $W_2$ 上模拟，读集 `(b, v=1)`；但刚刚被 $T_1$ 改成了 `v=2` (`1 != 2`) → **Invalid**！世界状态不变。
> 4. **$T_4$**：在 $W_2$ 上模拟，读集 `(c, v=2)`；当前 $c$ 的版本仍是 `2`（因为 $T_3$ 失败了没改 $c$！）→ **Valid**！新增新键 `(e, 1, 99)`。
> 5. **$T_5$**：在 $W_2$ 上模拟，读集 `(d, v=1)`；当前 $d$ 的版本仍是 `1`（因为 $T_2$ 失败了没改 $d$！）→ **Valid**！更新 $a \to (a, 3, 18)$。
> - **最终世界状态**：`(a, 3, 18), (b, 2, 25), (c, 2, 35), (d, 1, 40), (e, 1, 99)`。

> **🔥 真题例题 · 2025/26 Q23（11 pts · Dr. LU 亲出：MVCC 版本校验 + 最终世界状态）**：  
> *英文原题*：World states `(key, version, value)`: $W_1$: `(k1,1,10), (k2,1,2), (k3,1,35), (k4,1,4), (k5,1,51)`；$W_2$: `(k1,2,15), (k2,1,2), (k3,1,35), (k4,2,45), (k5,1,51)`。Current world state is **$W_2$**. Ordered $T_1 \to T_6$:  
> - $T_1$ on $W_1 \to \text{Write}(k_1,12), \text{Write}(k_5,55)$  
> - $T_2$ on $W_1 \to \text{Read}(k_3,1), \text{Write}(k_3,32)$  
> - $T_3$ on $W_1 \to \text{Read}(k_4,1)$  
> - $T_4$ on $W_2 \to \text{Write}(k_4,48)$  
> - $T_5$ on $W_2 \to \text{Read}(k_1,2), \text{Read}(k_2,1), \text{Write}(k_2,25)$  
> - $T_6$ on $W_2 \to \text{Read}(k_4,2), \text{Write}(k_5,60)$  
> **(a)** Explain whether $T_1$–$T_6$ pass validation [9 pts]. **(b)** Final world state? [2 pts]  
> **解答（逐笔零跳步验算）**：  
> - 起点 = $W_2$: `k1(2,15), k2(1,2), k3(1,35), k4(2,45), k5(1,51)`  
> 1. **$T_1$ → PASS**：空读集必过 → 更新 `k1:(3,12)`, `k5:(2,55)`。  
> 2. **$T_2$ → PASS**：读 `(k3,1)` == 当前 `k3` 版本 1 → 更新 `k3:(2,32)`。  
> 3. **$T_3$ → FAIL**：读 `(k4,1)` ≠ 当前 `k4` 版本 2 → 跳过。  
> 4. **$T_4$ → PASS**：空读集必过 → 更新 `k4:(3,48)`。  
> 5. **$T_5$ → FAIL**：读 `(k1,2)` ≠ 当前 `k1` 版本 3（刚被 $T_1$ 改过）→ 跳过。  
> 6. **$T_6$ → FAIL**：读 `(k4,2)` ≠ 当前 `k4` 版本 3（刚被 $T_4$ 改过）→ 跳过。  
> - **(b) 最终世界状态**：`(k1, 3, 12), (k2, 1, 2), (k3, 2, 32), (k4, 3, 48), (k5, 2, 55)`。

---

### 4.7 Channels（通道）与数据隐私隔离（高频简答题！）
- **如何确保 Fabric 网络中不同组织子集之间的数据隐私与隔离？**
  1. **Channels（通道机制 — 课件核心！）**：
     - 一个 Channel 就是一个**独立的子网和独立的区块链账本（Separate Blockchain & Ledger）**，拥有独立的成员访问控制策略和链码。
     - 只有被授权加入该 Channel 的组织 Peer 才能接收该通道的区块和读写数据，通道外组织完全不可见。
     - 同一个 Peer 可以同时加入多个 Channel，构成 **“网络中的网络（Network of Networks）”**。
  2. **Chaincode 选择性安装（Selective Chaincode Installation）**：链码只安装在特定背书节点上，隐藏业务逻辑。
  3. **Private Data Collections（PDC，私有数据集合 — 补充加分项）**：在同一通道内，若仅需部分组织共享敏感数据，敏感明文通过 Gossip 点对点仅在授权组织间传播，通道账本上只存储数据的**哈希值（Hash）**用于完整性证明。

> **🔥 真题例题 · 2024/25 Q18（6 pts）& 2023/24 Q17（4 pts：数据隐私与隔离）**：  
> *英文原题*：How can you ensure data privacy and isolation between different parts of the organizations in a Fabric network? [6 pts]  
> **解答（3 层踩分结构）**：  
> 1. **Channels (3 pts)**：Separate channels provide isolated ledgers, world states, chaincodes, and access policies; unauthorized orgs cannot view channel data.  
> 2. **Private Data Collections / PDC (2 pts)**：Within the same channel, share sensitive plaintext peer-to-peer via Gossip among authorized orgs only, while storing only the **hash** on the channel ledger.  
> 3. **Selective Chaincode Installation & ABAC (1 pt)**：Install chaincode only on designated endorsers to hide business logic, and enforce fine-grained access via certificate attributes (ABAC).

---

## 模块 5：Hyperledger Fabric 身份管理、PKI 与 MSP（Lecture 7 · 🔴 必考部分）

> **📋 情报条**：**考频**：★★★★★（2025/26 真题 Q21 独占 **16 分**！）｜ **题型**：MCQ + 10–16 分大题 + 供应链案例分析 ｜ **背诵要求**：背熟两类 CA/证书、Local vs Channel MSP、Chain of Trust（**跳过 TCP/IP、TLS 分层、API 细节及旧案例死记**）｜ **建议用时**：2 小时  
> **💡 零基础生活比喻**：**CA vs MSP** 就像**办身份证 vs 公司门禁名单**——派出所（**CA**）负责核实身份并给你发一张盖了钢印的身份证（**X.509 证书**）；但光有身份证不能随便进写字楼，物业前台手里有一份受信任公司与权限花名册（**MSP**），它决定“只认 A/B 两家公司签发的证件，且带 `Admin` 标签的才能进机房，黑名单 **CRL** 里的直接拦下”！

> ⚠️ **严格遵循老师 `final review.txt`**：**TCP/IP 分层与 TLS 握手协议细节不考**；`GetState`/`PutState`/`GetStateByRange` 等 API 不考大题；不要求死记 IBM Food Trust 或 Water Exchange 的具体细节，但**必须掌握 PKI、CA、证书、MSP 及供应链案例分析框架**！

### 5.1 PKI 与 X.509 数字证书
- **PKI（Public Key Infrastructure，公钥基础设施）的 4 大要素**：
  1. **Digital Certificates（数字证书）**
  2. **Public and Private Keys（公私钥对）**
  3. **Certificate Authorities（CA，证书颁发机构）**
  4. **Certificate Revocation Lists（CRL，证书吊销列表）**
- **数字证书的核心作用**：由 CA 通过数字签名，将**持有者的身份信息（Subject ID）**与**持有者的公钥（Public Key）**安全绑定在一起，防止冒充与篡改。
- **X.509 证书（ITU-T 标准）核心字段**：Version、Serial Number（唯一序列号）、Signature Algorithm ID、Issuer (CA) Name、Validity Period（有效期）、Subject Name、Subject Public Key Info（算法 + 公钥值）、CA 的数字签名。
- **为什么要信任 CA？** 因为 CA 具有严格的身份核验流程、安全的运行系统以及法律/责任背书，并通过公开的 **CPS（Certification Practice Statement，认证业务声明）** 明确其政策与责任。

### 5.2 信任链（Chain of Trust — 2025/26 真题 4 分！）
- **为什么需要多层 CA？** 根证书机构（**Root CA**）无法亲自给全球数亿用户签发证书，且为了安全需要离线保护根私钥，因此授权下级 **Intermediate CA（中间 CA）** 代为签发终端实体证书（End-Entity Certificate）。
- **验证过程**：当节点收到一个实体证书时，先用签发它的 **Intermediate CA 公钥**验签，再用 **Root CA 公钥**验证 Intermediate CA 的证书，逐级向上追溯直到本地预置信任的 **Root CA**（自签名根证书）。只要链条上每一级签名都有效且未被吊销，就建立了完整的 **Chain of Trust**。

### 5.3 Fabric CA 的两类证书与 4 种身份角色（🔥 高频大题！）
Hyperledger Fabric 中使用 **两类 CA** 签发 **两类证书**：
| CA 类型 | 签发的证书类型 | 核心作用 | 推荐配置 |
| :--- | :--- | :--- | :--- |
| **Enrollment CA (eCert CA / Organization CA)** | **Enrollment Certificate (`eCert`)** | 代表网络参与者的**身份与权限**（用于签署交易、背书、管理配置等） | 每个组织 1 个或多个 |
| **TLS CA** | **TLS Certificate** | 保障网络节点/客户端之间的**通信通道加密与双向认证（Mutual TLS）** | 生产环境每个组织 1 个 |

- **Enrollment Certificates (`eCert`) 按角色分为 4 类**：
  1. **Admin**：认证管理员身份，有权修改 Fabric 网络/通道配置。
  2. **Peer**：认证 Peer 节点身份（背书签名用）；**若过期，Peer 无法启动，导致生产中断！**
  3. **Orderer**：认证 Orderer 节点身份；无有效 eCert 无法启动。
  4. **Client**：认证客户端应用身份，用于对提交给 Fabric 的交易请求签名。
- **身份注册与登记 3 步流程（Registration & Enrollment）**：
  1. 启动 CA 服务器（带引导管理员 bootstrap admin）；
  2. **Register**：已登记的 CA 管理员使用 `fabric-ca-client register` 注册新身份，生成 `Enrollment ID`、`Secret` 和 `Type`；
  3. **Enroll**：新身份凭 ID 和 Secret 调用 `fabric-ca-client enroll`，在本地生成私钥并获取 CA 签名的 X.509 证书。
- **常见证书过期后果速记**：
  - Org CA Root / TLS CA Root（有效期通常 15 年）：需重新签发根证书并更新通道配置。
  - Org CA Admin / TLS CA Admin：无法再注册新身份/新 TLS 证书，但**现有交易流量不会中断**。
  - Peer eCert / Peer TLS Cert：**直接导致生产中断（Production Outage）**——Peer 无法启动或无法通信！
- **CRL（Certificate Revocation List）**：类似“被盗信用卡黑名单”，记录已吊销的证书引用；验证方验签前先查 CRL 确保证书未被吊销。
- **ABAC（Attribute-Based Access Control）**：在用户的 `eCert` 中嵌入额外的属性键值对（如部门、职级），链码可提取这些属性实现细粒度访问控制。

### 5.4 MSP（Membership Service Provider）核心详解（🔥 必考！）
- **CA vs MSP 的本质区别（极易混淆！）**：
  - **CA 负责“发证”**：生成并签发代表身份的 X.509 数字证书。
  - **MSP 负责“认人和定权限”**：MSP 实际上是一组配置文件夹（包含受信任的 Root CA / Intermediate CA 证书、CRL、NodeOUs 规则等），它定义了**网络信任哪些组织、谁是管理员、某个证书对应什么角色和权限**。
- **NodeOUs（节点组织单元）**：在 MSP 配置中开启 `NodeOUs: Enable: true`，通过证书中的 `OU` 字段自动区分 `client`、`peer`、`admin`、`orderer` 四类角色。
- **两种 MSP 的全维度对比（2025/26 真题考点！）**：
  | 对比维度 | **Local MSP（本地 MSP）** | **Channel MSP（通道 MSP）** |
  | :--- | :--- | :--- |
  | **作用范围（Scope）** | 单个节点（Peer / Orderer）或单个 Client | 整个通道（Channel）或网络级，由通道内所有组织共享 |
  | **核心用途（Purpose）** | 定义该本地节点自身的身份和权限（例如：谁有权管理这台 Peer） | 定义通道级的行政与参与权限（例如：谁能添加新组织、部署链码、验证跨组织交易背书） |
  | **存储与私钥（Configuration）** | 存放在该节点本地文件系统，**包含该节点的私有签名密钥（Private Signing Key）** | 属于通道配置（Channel Configuration），通过共识同步到通道内每个节点，**不包含任何节点的私钥**（只用于验证身份） |

- **单 CA 托管的安全隐患（2023/24 真题经典思考！）**：如果整个多组织网络偷懒只用 Org1 托管的**单一 eCert CA**，一旦 Org1 的内鬼攻破这台 CA 服务器，他就能**伪造出任意组织（包括 Org1 和 Org2）的合法 Peer eCert 和 Client eCert**，自己给自己生成符合 `AND('Org1.peer', 'Org2.peer')` 策略的假背书签名，从而把**任意伪造交易**写入区块链！**结论**：每个组织必须独立运行并保管自己的 CA！

> **🔥 真题例题 · 2025/26 Q21（16 pts · Dr. LU 亲出：证书与 MSP 全套）& 2023/24 Q16（10 pts：单 CA 攻击）**：  
> *英文原题*：**Q21(a)** Two types of certificates & issuers? [4 pts] **(b)** How do MSP & certificates contribute to identity management and communication? [6 pts] **(c)** Two types of MSPs? [2 pts] **(d)** Describe the chain of trust. [4 pts] ｜ **Q16**: Single eCert CA hosted by Org1 is compromised by a rogue employee under `AND('Org1.peer','Org2.peer')` — how can they insert any arbitrary transaction? [10 pts]  
> **解答（直接拿满分 16 + 10 分骨架）**：  
> - **Q21(a)**：**Enrollment Certificates (`eCerts`)** issued by **Enrollment CA** (identity & tx signing); **TLS Certificates** issued by **TLS CA** (encrypted communication / mutual TLS).  
> - **Q21(b)**：Certificates bind identity + public key + role (`OU`) + attributes into X.509; **eCerts** sign/authenticate txs & endorsements while **TLS certs** encrypt peer-to-peer traffic. **MSP** defines trusted CAs/orgs, validates certs against **CRLs**, maps roles via **NodeOUs**, and supports **ABAC**.  
> - **Q21(c)**：**Local MSP** (per node/client, contains private signing key, defines local admin) vs **Channel MSP** (shared in channel config via consensus, no private keys, validates cross-org txs).  
> - **Q21(d)**：**Root CA → Intermediate CA → End-Entity**; verifier checks signatures bottom-up until reaching a pre-trusted Root CA (plus CRL check).  
> - **Q16 单 CA 5 步攻击链**：① Steal compromised CA's private key → ② Forge valid **Org1.peer** & **Org2.peer** eCerts → ③ Craft arbitrary Write-Set (with valid/empty Read-Set) & self-endorse using forged Org1+Org2 peer keys → ④ Submit to stateless Orderer → ⑤ Committers verify valid trusted-CA signatures + MVCC versions (no chaincode re-execution!) → fraudulent tx commits as **Valid**!

### 5.5 供应链区块链案例的批判性分析框架（如何回答案例大题！）
老师明确表示期末**会有案例分析，但不考背诵 IBM Food Trust 或 Water Exchange**。面对任何企业级 Fabric 溯源案例（如钻石、药品、食品、奢侈品），请用以下 **3 个核心追问 + 消费者视角** 展开满分分析：
1. **客户体验（Customer Experience）**：终端消费者通常只是扫商品上的 QR 码访问商家提供的 Web/App 页面，界面体验与传统中心化数据库几乎无异，**普通消费者根本无法肉眼分辨数据究竟来自区块链还是商家自己的数据库**。
2. **提供的保障（Guarantees）**：
   - ✅ **能保障的**：数据一旦上链后的**不可篡改性（Immutability）**与多方组织间审计对账的透明度（防止事后单方赖账）。
   - ❌ **不能保障的（Garbage In, Garbage Out / Oracle Problem）**：区块链**无法验证上链前源头数据的真实性**，也无法防止物理商品与数字标识脱节（如复制真品二维码贴在假货上，或把真货卖给不在乎溯源的人、把真码贴给假货）。
3. **信任假设（Trust Assumptions）**：
   - 在私有/联盟许可链（Fabric）中，消费者并不是链上节点，无法直接读链验证；消费者依然必须**信任展示网站/App 的零售商**（没有伪造前端展示），并**信任背书组织与供应链上游节点没有合谋录入虚假信息**。

> **🔥 真题例题 · 2023/24 Q20（15 pts：珠宝公司 Fabric 供应链溯源批判分析）**：  
> *英文原题*：A jewelry company uses Hyperledger Fabric to track diamonds from mining to retail and claims "consumers will have transparent, tamperproof access". From the **customer's point of view**, how does this differ from a non-blockchain approach? Articulate around **customer experience**, **guarantees**, and **trust assumptions**. [15 pts]  
> **解答（每维 5 分，戳破营销滤镜！）**：  
> 1. **Customer Experience (5 pts)**：Virtually identical — customers don't run Fabric nodes; they just scan a QR code on the retailer's website/app and cannot tell whether the backend is Fabric or a normal SQL DB.  
> 2. **Guarantees (5 pts)**：Fabric ensures **immutability** among consortium orgs *after* data is recorded, but **cannot guarantee input authenticity (Garbage In, Garbage Out)** nor prevent **physical-to-digital swap/copy attacks** (copying QR codes or putting real QR on fake diamonds).  
> 3. **Trust Assumptions (5 pts)**：Because Fabric is a private permissioned chain not publicly verifiable by consumers, the customer **still must trust** (a) the retailer's web/app frontend not to fake displayed data, and (b) the consortium organizations not to collude in entering false data.

---

## 模块 6：DApp 适用性分析框架（Lecture 8 · 🔴 必考！使用决策树图 + 13项准则）

> **📋 情报条**：**考频**：★★★★★（`final review.txt` 老师明确点名考“用图和准则做分析”！）｜ **题型**：10–15 分案例论述大题 ｜ **背诵要求**：**闭卷手画 6 问决策树零出错** + 熟记 13 项准则（特别是 3 个扣分项）+ 防伪 2 大漏洞（**跳过 Oracle / Reverse Oracle / 加密**）｜ **建议用时**：1.5 小时  
> **💡 零基础生活比喻**：别把区块链当“万能神药”！**6 问决策树**就像医生问诊：① 要存病历吗？② 多家医院一起写吗？③ 有没有大家都信的中央卫生局？④ 写入的医院都实名吗？⑤ 彼此完全信任吗？⑥ 需不需要公开给病人查？——只要有一关说明普通数据库就能搞定，直接开处方：**Don't use Blockchain！**

> ⚠️ **严格遵循老师 `final review.txt`**：**必须熟练掌握 Wüst & Gervais 决策树图 + ACT-IAC 13项评估准则做案例分析**！后面的 Oracle、Reverse Oracle、On-Chain Encryption 等设计模式**明确不考**。

### 6.1 Wüst & Gervais “Do you need a Blockchain?” 6 问决策树（🔥 必背全图！）
```mermaid
flowchart TD
    Q1{"1. Do you need to store state?<br/>需要存储状态吗？"}
    Q1 -->|No| NO["❌ Don't use Blockchain<br/>（无需区块链）"]
    Q1 -->|Yes| Q2{"2. Are there multiple writers?<br/>存在多个写入方吗？"}
    Q2 -->|No| NO
    Q2 -->|Yes| Q3{"3. Can you use an always online TTP?<br/>能否使用始终在线的可信第三方？"}
    Q3 -->|Yes| NO
    Q3 -->|No| Q4{"4. Are all writers known?<br/>所有写入方身份都已知吗？"}
    Q4 -->|No| PL["🌐 Permissionless Blockchain<br/>（非许可公链，如 Ethereum）"]
    Q4 -->|Yes| Q5{"5. Are all writers trusted?<br/>所有写入方都彼此完全信任吗？"}
    Q5 -->|Yes| NO
    Q5 -->|No| Q6{"6. Is public verifiability required?<br/>需要面向公众公开验证吗？"}
    Q6 -->|Yes| PUBP["🔓 Public Permissioned Blockchain<br/>（公有许可链）"]
    Q6 -->|No| PRVP["🔒 Private Permissioned Blockchain<br/>（私有/联盟许可链，如 Fabric）"]
```

**记忆口诀（3 步走，绝不画错！）**：
- 前 3 问筛选“要不要用”：存状态(Yes) → 多写入者(Yes) → 有在线 TTP(No)（任何一步不满足直接 **Don't use**）。
- 第 4 问分公链/许可链：写入者都已知吗？No → **Permissionless**；Yes → 进第 5 问。
- 第 5–6 问细许可链：写入者都互信吗？Yes → **Don't use**（普通共享数据库即可）；No → 需要公开验证吗？Yes → **Public Permissioned**，No → **Private Permissioned**。

### 6.2 ACT-IAC 13 项评估准则（美国联邦政府区块链评估框架）
在回答“某场景是否适合用区块链”的长题时，除了画出/走完 6 问决策树，还可以结合 **ACT-IAC 13 项准则**逐条打分分析（评分等级：`critical / very high / high / moderate / slightly / not at all`；总分 **21–40 分**处于边界地带，说明可用区块链但并非压倒性最优解，需权衡传统方案）：

| 类别 | 编号 | 核心评估问题（英文关键词） | 加分/减分逻辑 |
| :--- | :--- | :--- | :--- |
| **正向加分项（适合区块链）** | **Q1** | Spans multiple organizations/agencies?（跨多组织/机构） | 越多独立机构越适合（+） |
| | **Q2** | Lack of trust among participants / data sources?（缺乏互信） | 信任缺失越明显越适合（+） |
| | **Q3** | Benefit from shared governance & data standards?（共享治理与标准） | 需要联盟共治成员准入（+） |
| | **Q5** | Require strict transaction immutability?（严格不可篡改/仅追加） | 审计/溯源刚需（+） |
| | **Q6** | Require distributed ledgers & decentralized authority?（去中心化权威） | 无单一控制方（+） |
| | **Q7** | Benefit from transforming into decentralized org?（去中心化转型收益） | 提升透明度/防欺诈（+） |
| | **Q8** | Repurposing business logic (smart contracts) enhances core competencies? | 智能合约自动化增效（+） |
| | **Q9** | Existing inter-organization inefficiencies (e.g., reconciliation)?（跨机构对账低效） | 消除人工对账与重复录入（+） |
| | **Q10** | Need to securely share reference data among members?（安全共享参考数据） | 共享证书/产品元数据/KYC（+） |
| | **Q11** | Asset provenance tracking across lifecycle?（资产全生命周期溯源） | 资产经手多方流转（+） |
| **负向减分项（慎用区块链）** | **Q4** | Can be solved more efficiently with other tech (e.g., distributed DB)? | 传统数据库就能高效解决则**扣分（-）** |
| | **Q12** | Existing trusted system already sufficient & accessible? | 已有可信中心系统（如医院 EMR）则**扣分（-）** |
| | **Q13** | High performance required (**TPS > 3K/sec**)? | 超高并发实时需求则**扣分（-）** |

- **课件三大对照案例直觉**：
  - **Supply Chain Tracking（供应链溯源）**：高分 ✅（跨多方、互信低、需不可篡改和溯源、对账低效、中低 TPS 可接受）。
  - **Interbank Settlement（银行间结算）**：中高分 ⚠️（多银行需清算与防篡改，但高频 TPS 与既有央行系统拉低分数，适合许可联盟链）。
  - **Hospital Internal Patient Records（医院内部病历）**：低分 ❌（单一机构、内部互信、EMR 中心系统已足够、需要即时读写与修改）。

### 6.3 实体防伪溯源系统的 2 大固有漏洞（Lecture 8 p.22–23）
即便把每件实物商品绑定为链上 Token 并贴上二维码（QR Code），仍存在两个物理世界与数字世界割裂的难题：
1. **复制真品二维码（Copying QR code onto fake items）**：虽然通过强制注册卖家、交易时转移链上 Token 所有权可以防止**同一个真码被合法二次转售**，但仍防不住不良商家批量印假码骗取不懂查验链上所有权的买家。
2. **真码贴假货（Swap attack：Selling fake item with real QR code）**：无良商家把**真的二维码/Token** 贴在**高仿假货**上卖给注重溯源的买家，再把**真正的正品**卖给不在乎链上 Token 的普通买家！而且普通消费者只是用手机 App 扫码，根本不知道 App 展示的数据到底是不是真的来自区块链。

> **💡 原创例题 5（全新原创 DApp 适用性分析实战：跨境冷链疫苗溯源平台）**  
> *题目*：某国际医药联盟计划建设一个“跨境疫苗冷链追踪平台”，参与方包括多家制药厂、跨境航空物流商、各国海关及医院。要求全程记录疫苗生产批次与温控日志，各国监管机构和公众可扫描批次号查验真伪。请用 Wüst & Gervais 决策树和 ACT-IAC 准则分析该系统是否适合采用区块链？应选哪种类型？  
> *满分作答示范*：
> 1. **Wüst & Gervais 6 步决策树分析**：
>    - Q1 Store state? **Yes**（需存储疫苗批次、流转位置与温控状态）。
>    - Q2 Multiple writers? **Yes**（药厂、物流、海关、医院均需写入记录）。
>    - Q3 Always online TTP? **No**（跨国多机构间缺乏全球公认的单一中立中心服务器）。
>    - Q4 All writers known? **Yes**（所有药厂、物流、海关和医院均需实名准入）。
>    - Q5 All writers trusted? **No**（商业机构间存在利益冲突，如温控失效时易互相推诿篡改日志）。
>    - Q6 Public verifiability required? **Yes**（题目明确要求公众和监管可查验真伪）。
>    - **结论**：推荐使用 **Public Permissioned Blockchain（公有许可链）**（若仅限联盟内部审计而不开放公众直接读链，则为 Private Permissioned Blockchain）。
> 2. **ACT-IAC 准则补充分析**：
>    - **强支持因素**：跨多国多组织（Q1+）、各方互信不足（Q2+）、需要严格不可篡改以防篡改冷链温度（Q5+）、减少跨国海关单据人工对账（Q9+）、典型资产全生命周期溯源（Q11+）、冷链批次更新频率远低于 3K TPS（Q13 影响小）。
>    - **潜在风险提醒**：区块链仅保证上链后不可篡改，仍需防范温控 IoT 传感器源头造假（Garbage In, Garbage Out）以及实物包装与二维码调包风险。

---

## 模块 7：选择题极速扫盲区（🟡 仅 MCQ 可能涉及，不考大题）

1. **L3 Smart Contract & Wallet 关键术语**：
   - **ERC-20**（同质化代币 Fungible Token，如 USDT/USDC 稳定币）vs **ERC-721**（非同质化代币 NFT，独一无二，每个 Token 有唯一 `tokenId`）。
   - **Stablecoin（稳定币）**：锚定法币/资产以降低价格波动（法币抵押如 USDC、加密资产超额抵押如 DAI、算法稳定币）。
   - **DeFi（去中心化金融）**：基于智能合约的借贷、DEX（去中心化交易所）等无中介金融协议。
   - **Wallet**：分托管/非托管（Custodial vs Non-custodial）、热钱包（在线）/冷钱包（离线硬件）、确定性钱包（HD Wallet，用助记词 Seed Phrase 派生所有密钥）vs 非确定性钱包。
2. **L5 后半部分 Smart Contract Security & Web3**：
   - **Incorrect Access Configuration**：如 `badMint()` 忘记加 `onlyOwner` 修饰器，导致任何人都能无限增发代币。
   - **Authorization Check Error**：如 `badBurn(account, amount)` 忘记检查调用者的授权额度（`_spendAllowance`），导致攻击者可销毁他人代币。
   - **前端连接链流程**：HTML + `Web3.js` → 检测注入的 `window.ethereum`（MetaMask）→ `await window.ethereum.send('eth_requestAccounts')`（异步 `async`/`await` 等待用户授权）→ `new web3.eth.Contract(ABI, Address)` 调用合约。
   - **Web 演进**：Web 1.0（只读静态文档）→ Web 2.0（平台中心化互动内容，AJAX/REST/JSON）→ Web 3.0（基于区块链的去中心化、用户拥有数据与资产）。
3. **L7 Chaincode API 一眼区分**：
   - **只读查询（`EvaluateTransaction` — 不经过 Orderer、不改账本）**：`GetState`, `GetMultipleStates`, `GetStateByRange`, `GetStateByPartialCompositeKey`, `GetQueryResult` (CouchDB富查询), `GetHistoryForKey`。
   - **写入修改（`SubmitTransaction` — 走完整 EOV 流程并上链）**：`PutState`, `DelState`。
4. **Lab 1 & Lab 2 实操高频 MCQ 知识点**：
   - **Lab 1 (Solidity & Remix)**：`public` 状态变量会自动生成只读 getter 函数；调用 `view` 函数（本地读）不消耗 Gas、不发交易；修改状态的函数需要发送交易并消耗 Gas；`pragma solidity ^0.8.0` 约束编译器主版本。
   - **Lab 2 (Hyperledger Fabric)**：Fabric 中的 **Wallet** 存放的是 **X.509 身份证书与公私钥**（而非现金），支持 4 种存储类型：**CouchDB、In-memory、File system、HSM（Hardware Security Module）**；Chaincode 运行在**独立隔离的 Docker 容器**中，与 Peer 进程隔离。

---

## 模块 8：老师明确不考的避坑清单（⚪ 考前直接跳过！）

根据 `final review.txt` 老师原话，以下内容**明确不考**，请把宝贵的冲刺时间全砸在上面的 🔴 模块 1–6：
- ❌ **L1 Introduction** 全部内容（特别是 UTXO 模型）
- ❌ **L2 Gas Fee 数学计算题**（期中已考）
- ❌ **L4.0 整节 & L4.1 中的智能合约生命周期**（期中已考）
- ❌ **Crypto Foundation 整节**（哈希函数/非对称加密数学原理）
- ❌ **L7 TCP/IP 协议四层结构与 TLS 握手细节**
- ❌ **L7 Chaincode API 编程细节（如 `GetStateByRange`）与 IBM Food Trust / Water Exchange 案例背诵**
- ❌ **L8 Oracle、Reverse Oracle、Encrypting On-Chain Data 等设计模式**
