# COMP5565 历年期末真题全套答案与详解（中英文对照版）

> **🎯 刷题优先级铁律（按主考老师权重排序）**：
> 1. **第一优先级（必刷两遍！）**：**2025/2026 Semester I** —— 与本届**同一位主考老师 Dr. LU Xing Ye 亲出**（闭卷 3 小时），出题风格、分值分布与踩分点参考价值最高！
> 2. **第二优先级（强化 Fabric 高分大题）**：**2024/2025 & 2023/2024 Semester I** —— 虽为前任教师命题，但其中的 **MVCC 读写集计算、EOV 流程、背书策略、单 CA 攻击、通道隐私、Fabric vs Ethereum 安全模型、供应链案例批判分析** 与 Dr. LU 课件 100% 重合，极适合用来拉高到 85+！
>
> **💡 模考用法**：每道题默认隐藏答案抽屉，建议先看英文原题在草稿纸上列英文关键词提纲，再点「查看答案与详解」核对英文范文与中文踩分点！

---

## ⭐ 主考老师亲出卷（最高优先级）：2025/2026 Semester I（2025年12月13日 · 3小时 · Part B 70分 · ⭐ 本届同款老师亲出！）
> 原始文件：`20260928_44.pdf` ｜ 命题教师：**Dr. LU Xing Ye**（与今年完全同一位老师，风格与踩分点参考价值最高！）

---

### Q16 [4 pts] ｜ 考点：Hyperledger Fabric 节点角色与职责（🔴 必考）

#### 英文原题
Please briefly describe the roles that Nodes can take on and their respective responsibilities in Hyperledger Fabric. [4 pts]

#### 中文翻译
请简述 Hyperledger Fabric 中节点（Nodes）可以承担的角色及其各自职责。

#### English Model Answer
In Hyperledger Fabric, nodes take on **three** logical roles:
1. **Clients**: Act on behalf of end-users; they create and submit transaction proposals to endorsing peers, collect sufficient endorsement signatures to satisfy the endorsement policy, and broadcast the endorsed transactions to the ordering service.
2. **Peers**: Maintain copies of the blockchain ledger and world state. Peers serve two sub-roles:
   - **Endorsing Peers (Endorsers)**: Execute (simulate) chaincode on transaction proposals, generate Read-Write Sets, and sign endorsement responses.
   - **Committing Peers (Committers)**: Receive ordered blocks from the ordering service, validate every transaction (endorsement policy & MVCC read-set checks), append blocks to the ledger, and apply valid write-sets to the world state.
3. **Ordering Service Nodes (Orderers / OSN)**: Collectively form the ordering service; they are stateless and establish a deterministic **total order** of all transactions per channel via consensus, package them into blocks, and broadcast blocks to all peers (without executing chaincode or validating MVCC).

#### 中文深度详解与踩分点剖析
- **4 分标准配分**：Client (1分) + Peer [明确拆出 Endorser 与 Committer] (2分) + Orderer / OSN (1分)。

---

### Q17 [4 pts] ｜ 考点：许可链（Permissioned Blockchain）核心优势（🔴 必考）

#### 英文原题
Please briefly describe the properties/advantages provided by permissioned blockchain. [4 pts]

#### 中文翻译
请简述许可链（Permissioned Blockchain）所提供的特性/优势。

#### English Model Answer
Permissioned blockchains provide four key advantages over public permissionless blockchains:
1. **Better Performance and Scalability**: Because participants are known and vetted, lightweight consensus protocols (e.g., Raft/BFT) can be used instead of resource-intensive PoW, yielding much higher throughput and lower latency.
2. **Controlled Information Sharing & Privacy**: Only approved organizations and identities can join the network; mechanisms like channels allow strict data isolation and privacy among specific participants.
3. **Deterministic Behavior (No Forking)**: Produces a strictly linear blockchain with immediate finality and no probabilistic forks.
4. **Avoids Greedy Behavior (No Native Cryptocurrency/Fees)**: Eliminates block mining rewards and transaction fees, preventing profit-driven manipulation and aligning participation with real business incentives.

#### 中文深度详解与踩分点剖析
- **直接对应 Lecture 6 Slide 9 原话 4 条**，每条 1 分，共 4 分！背熟这 4 个关键词：`Better performance/scalability`、`Controlled information sharing`、`Deterministic behavior / no forking`、`Avoids greedy behavior (no rewards/fees)`。

---

### Q18 [13 pts] ｜ 考点：Execute-Order-Validate 交易流与 Order-Execute 对比（🔴 必考大题！）

#### 英文原题
Order-Execute Architecture and Execute-order-validate Architecture [13 pts]
- **(a)** Please describe step-by-step the Flow of Hyperledger Fabric transactions (Execute-Order-Validate Architecture). [10 pts]
- **(b)** Please briefly describe three advantages of Execute-Order-Validate Architecture (compared with Order-Execute Architecture). [3 pts]

#### 中文翻译
Order-Execute 架构与 Execute-Order-Validate 架构（共 13 分）：
- **(a)** 请分步描述 Hyperledger Fabric 的交易流程（Execute-Order-Validate 架构）。[10分]
- **(b)** 与 Order-Execute 架构相比，请简述 Execute-Order-Validate 架构的**三个优势**。[3分]

#### English Model Answer
**(a) Step-by-Step Flow of Hyperledger Fabric Transactions (EOV) [10 pts]**
1. **Step 1 — Proposal Submission (Execute)**: The client constructs a signed transaction proposal (target chaincode, function arguments, client signature) and sends it to the endorsing peers specified by the chaincode's endorsement policy.
2. **Step 2 — Simulation & Endorsement (Execute)**: Each endorsing peer verifies the client's identity/signature, **simulates** the chaincode against its local world state (without modifying the ledger), produces a **Read-Write Set (rw-set)**, signs the proposal response, and returns it to the client.
3. **Step 3 — Endorsement Collection & Broadcast (Order)**: The client checks that all returned rw-sets match and satisfy the endorsement policy, then packages the proposal, rw-set, and endorsements into an endorsed transaction and submits it to the **Ordering Service**. *(Read-only queries stop before this step.)*
4. **Step 4 — Ordering & Block Delivery (Order)**: The stateless ordering service establishes a global total order for all channel transactions via consensus, batches them into a block, and broadcasts the block to **all peers** in the channel.
5. **Step 5 — Validation & Commit (Validate)**: Every committing peer independently validates each transaction in the block by checking: (i) the **endorsement policy** is fulfilled, and (ii) **MVCC read-set version check** (read-set versions match current local world state versions). Each transaction is tagged **Valid** or **Invalid**. The entire block is appended to the immutable blockchain log, while **only Valid transactions'** write-sets update the world state (incrementing key versions).

**(b) Three Advantages of Execute-Order-Validate over Order-Execute [3 pts]**
*(Any 3 of the 6 points from Lecture 6 Slides 84–85 earn full 3 pts; listing 4 ensures safety):*
1. **Concurrent Proposal Simulation & Higher Performance**: Multiple endorsers can simulate independent transactions in parallel, and committing peers only verify signatures and read-set versions without re-executing chaincode.
2. **Supports Non-Deterministic Execution & General-Purpose Languages**: Chaincode can be written in standard languages (Go, Java, JS); any non-deterministic execution divergence is caught during endorsement comparison before committing, avoiding forks.
3. **Confidentiality of Chaincode**: Chaincode is deployed and executed only on specific endorsing peers, hiding sensitive business logic from other committing peers.
4. *(Additional)* **Pluggable Ordering Consensus & Flexible Trust Model**: Consensus is decoupled from execution, and endorsement policies tailor trust per chaincode.

#### 中文深度详解与踩分点剖析
- **(a) 10 分**：严格按 Lecture 6 Slide 56 的 5 步展开，每步 2 分（提案 → 模拟签 RW-set → 收集背书发排序 → 排序打包广播 → 验背书+验 MVCC 并仅将 Valid 写集更新 World State）。
- **(b) 3 分**：直接从 Lecture 6 Slide 84–85 的 6 大优势中任选 3 条写清楚（建议写：并发模拟不重跑、支持通用语言与非确定性、链码逻辑保密性），每条 1 分！

---

### Q19 [12 pts] ｜ 考点：Bitcoin PoW 与 Ethereum PoS Beacon Chain 验证者生命周期（🔴 必考大题！）

#### 英文原题
Regarding Bitcoin and Ethereum, answer the following questions [12 pts]
- **(a)** What is the consensus mechanism used in Bitcoin? Briefly describe how it operates to select the next block proposer. [4 pts]
- **(b)** What is the consensus mechanism used in Ethereum? In detail, describe the lifecycle of a validator in Ethereum from how it enters, validates, and proposes blocks in the Beacon chain. [8 pts]

#### 中文翻译
关于比特币与以太坊，请回答以下问题（共 12 分）：
- **(a)** 比特币使用什么共识机制？简述其如何运行以选出下一个区块提议者。[4分]
- **(b)** 以太坊使用什么共识机制？请**详细描述**以太坊验证者在信标链（Beacon Chain）中从入场、验证到提议区块的完整生命周期。[8分]

#### English Model Answer
**(a) Bitcoin Consensus Mechanism [4 pts]**
- **Mechanism**: **Proof of Work (PoW)**.
- **How it selects the next block proposer**: Miners assemble pending transactions into a candidate block and repeatedly hash the block header (using **SHA-256**) while varying a 4-byte **Nonce** field, searching for a hash value strictly below the network's difficulty target: `Hash(BlockHeader) < Target`. Because SHA-256 is unpredictable, this requires computational trial-and-error. The first miner to find a valid nonce wins the right to propose the next block, broadcasts it for easy verification by all peers, and earns the block reward plus transaction fees.

**(b) Ethereum Consensus & Validator Lifecycle on the Beacon Chain [8 pts]**
- **Mechanism**: **Proof of Stake (PoS)** coordinated by the **Beacon Chain**.
- **Detailed Validator Lifecycle**:
  1. **Entry & Deposit (`Unknown → Deposit Queue → Pending`)**: A user generates a **BLS signature key pair** and deposits **32 ETH** (along with deposit data including `pubkey`, `withdrawal_credentials`, and signature) into the Ethereum **Deposit Contract**. Once confirmed on-chain, the validator enters the **Deposit Queue** and waits in the activation queue (rate-limited, e.g., 256 ETH/epoch post-Pectra, plus ~5 epochs / 32 min delay) until becoming **Active**.
  2. **Time Structure & Random Assignment (`Active`)**: Time is divided into **Slots (12 seconds)** and **Epochs (32 slots = 6.4 minutes)**. Each epoch, the Beacon Chain uses **RANDAO** (an XOR accumulator $R_n = r_n \oplus R_{n-1}$ of proposers' `randao_reveal` values from 2 epochs earlier) combined with a **Shuffling** algorithm to randomly assign all active validators into disjoint **Committees** (at least 128 validators per slot) and select one **Block Proposer** per slot (weighted by effective stake balance).
  3. **Proposing Blocks (`Proposing`)**: When selected as a slot's proposer, the validator bundles transactions from the mempool, constructs a new block (including its `randao_reveal` and attestations), and broadcasts it to the network.
  4. **Validating & Attesting (`Validating`)**: Committee members verify the proposed block and broadcast signed votes called **Attestations** (referencing current block, epoch target, and previous epoch source). Designated **Aggregators** combine matching votes via **BLS signature aggregation** for scalability. A block is accepted when it receives a **2/3 majority by total stake weight**, and **finality** is typically reached after **2 epochs (~13 minutes)**. Honest proposers and validators earn ETH rewards based on `BaseReward`.
  5. **Exit or Slashing (`Exiting / Slashing → Exited`)**:
     - **Voluntary Exit**: A validator may submit an exit request, wait through the **Exit Queue**, and enter the **Exited** state to withdraw its stake.
     - **Slashing (Penalty for Misbehavior)**: If a validator cheats—by committing a **Double Proposal**, **Double Vote**, or **Surround Vote**—it is reported (whistle-blown) and immediately **slashed** without delay (losing an initial stake penalty, per-epoch penalties, and a midpoint correlation penalty) and forced to exit after approximately **36 days**.

#### 中文深度详解与踩分点剖析
- **(a) 4 分**：点名 **Proof of Work (PoW)** (1分) + 反复修改 **Nonce** 计算 **SHA-256** 使 `Hash(BlockHeader) < Target` (2分) + 最先找到有效解的矿工赢得记账权、广播验证并获奖励 (1分)。
- **(b) 8 分（Dr. LU 最爱考的重点！）**：点名 **Proof of Stake (PoS)** (1分)，然后把 Lecture 2 Slides 77–125 的核心节点一气呵成串起来：
  - 入场：质押 **32 ETH** 到 Deposit Contract + BLS 公钥 → **Deposit Queue → Pending → Active** (2分)；
  - 调度：**Slot (12s) / Epoch (32 slots, 6.4min)** + **RANDAO + Shuffling** 随机划分 **Committee (≥128)** 并选 **Proposer** (2分)；
  - 出块与验证：Proposer 打包出块；Committee 投 **Attestation** + **BLS 聚合** + **2/3 质押权重** + **2 epochs (~13min) Finality** + BaseReward (2分)；
  - 退出与惩罚：主动 **Exit Queue → Exited**，或因 **Double Proposal / Double Vote / Surround Vote** 触发 **Slashing**（立即罚没 + 约 36 天强制退出）(1分)。

---

### Q20 [3 pts] ｜ 考点：传统众筹痛点与区块链众筹优势（🟡 去年来自 L4.0，今年 L4.0 已排除）

#### 英文原题
What are the drawbacks of traditional crowdfunding applications, and why do we use blockchain to build them? [3 pts]

#### 中文翻译
传统众筹应用有哪些缺点？我们为什么使用区块链来构建众筹应用？

#### English Model Answer
- **Drawbacks of Traditional Crowdfunding**: Traditional centralized crowdfunding either requires donors to send money directly to the **fundraiser** (risking fraud or refusal to refund if the goal fails) or relies on a centralized **middleman platform** (e.g., Kickstarter) to hold funds—meaning donors must **blindly trust** the fundraiser and/or middleman, pay platform intermediary fees, and suffer from opaque fund management.
- **Why Use Blockchain (Smart Contracts)**: A blockchain-based crowdfunding DApp replaces the trusted middleman with a transparent, immutable **smart contract** that automatically enforces the funding rules: funds are locked in the contract and automatically released to the fundraiser **only if** the funding goal is met within the deadline; otherwise, **anyone can trigger an automatic refund** back to all donors, eliminating counterparty trust and censorship.

#### 中文深度详解与踩分点剖析
- **考纲提示**：该题出自 Lecture 4.0 Slides 17–18，今年 `final review.txt` 中老师已宣布 **Lecture 4.0 整节不考**，但作为理解“为什么需要 DApp / 去信任中介”的常识非常有用，1 分钟记住核心点即可：**传统方案必须信任筹款人或中介平台（易卷款跑路/收高额手续费）→ 区块链智能合约自动锁仓、达标放款、未达标任何人可触发自动退款，彻底去信任化**。

---

### Q21 [16 pts] ｜ 考点：Fabric 证书类型、MSP 身份管理、两种 MSP 与信任链（🔴 必考大题！）

#### 英文原题
Please answer the following questions about the certificate and Membership Service Provider (MSP) in Hyperledger Fabric. [16 pts]
- **(a)** What are the two types of certificates used in Hyperledger Fabric? Who is responsible for issuing them? [4 pts]
- **(b)** How do MSP and certificates contribute to identity management and communication in the Fabric network? [6 pts]
- **(c)** What are the two types of MSPs in the Hyperledger Fabric network? [2 pts]
- **(d)** Briefly describe the chain of trust in certificate issuance. [4 pts]

#### 中文翻译
请回答以下关于 Hyperledger Fabric 证书与成员服务提供者（MSP）的问题（共 16 分）：
- **(a)** Hyperledger Fabric 中使用的两种证书类型是什么？分别由谁负责签发？[4分]
- **(b)** MSP 和证书如何为 Fabric 网络中的身份管理和通信做出贡献？[6分]
- **(c)** Hyperledger Fabric 网络中的两种 MSP 类型是什么？[2分]
- **(d)** 请简述证书签发中的信任链（Chain of Trust）。[4分]

#### English Model Answer
**(a) Two Types of Certificates & Issuers [4 pts]**
1. **Enrollment Certificates (`eCerts`)**: Issued by the **Enrollment CA (Organization CA / eCert CA)** — represent participant identities and roles (`Admin`, `Peer`, `Orderer`, `Client`) for signing transactions and authenticating actions.
2. **TLS Certificates**: Issued by the **TLS CA** — used to secure and authenticate network communications (via TLS / mutual TLS) between Fabric nodes, CAs, and clients.

**(b) How MSP and Certificates Contribute to Identity Management & Communication [6 pts]**
- **Certificates (Issued by CA)**: Bind each participant's identity, organizational unit (`OU`), public key, and optional attributes into a tamper-proof **X.509 digital certificate**. `eCerts` enable cryptographic signing and non-repudiation of transactions, endorsements, and administrative actions, while **TLS certificates** encrypt and authenticate point-to-point network traffic between peers, orderers, and clients.
- **MSP (Identity Validation & Authorization)**: While CAs *issue* certificates, the **MSP** defines which CAs/organizations are **trusted** by the network and maps validated identities to specific **roles and permissions** (e.g., via `NodeOUs` and **CRLs** to reject revoked certificates). When a peer signs an endorsement or a client submits a transaction, other nodes use the MSP to verify both that the certificate comes from a trusted CA and that the actor has the authority to perform the requested action (including fine-grained **ABAC**).

**(c) Two Types of MSPs [2 pts]**
1. **Local MSPs** (configured locally on individual peers, orderers, or clients; includes the node's private signing key and defines local node admins).
2. **Channel MSPs** (defined in the shared channel configuration and synchronized across all channel nodes via consensus; validates cross-organization identities and channel policies without holding private keys).

**(d) Chain of Trust in Certificate Issuance [4 pts]**
- Instead of a single **Root CA** directly issuing millions of end-entity certificates, a **Root CA** (whose self-signed root certificate is pre-trusted by network participants) delegates authority by signing the certificates of one or more **Intermediate CAs**, which in turn sign and issue **end-entity certificates** (for peers, orderers, clients, etc.).
- When verifying an entity's certificate, a verifier traces the signature chain upward—verifying the entity's certificate using the Intermediate CA's public key, and verifying the Intermediate CA's certificate using the trusted Root CA's public key. If every signature in the hierarchy is valid and not revoked (via CRL), trust is transitively established from the Root CA down to the entity.

#### 中文深度详解与踩分点剖析
- **这道 16 分大题简直是 Lecture 7 的标准答案模板！**
  - **(a) 4 分**：`Enrollment Certificates (eCerts)` ← `Enrollment CA` (2分)；`TLS Certificates` ← `TLS CA` (2分)。
  - **(b) 6 分**：紧扣题干的**身份管理**（CA 发 eCert 绑定身份公钥 + MSP 定义受信任组织、映射角色权限 NodeOUs、查 CRL、支持 ABAC）和**安全通信**（TLS 证书保障节点间加密传输与双向认证）两翼展开！
  - **(c) 2 分**：`Local MSP` (1分) + `Channel MSP` (1分)（顺手加一句核心区别更保险）。
  - **(d) 4 分**：讲清 `Root CA → Intermediate CA → End-Entity` 三级层级结构，以及验签时自底向上逐级验证直到本地预置信任的 Root CA 的传递信任过程。

---

### Q22 [3 pts] ｜ 考点：以太坊代理合约部署与漏洞升级措施（🔴 必考）

#### 英文原题
In Ethereum, you are about to deploy a smart contract. In case a vulnerability is discovered later and the contract requires an upgrade, describe the measures to be taken when deploying the smart contract and later for upgrading. [3 pts]

#### 中文翻译
在以太坊中，你即将部署一个智能合约。为了防止日后发现漏洞需要升级合约，请描述在**部署合约时**和**日后升级时**分别应采取哪些措施。

#### English Model Answer
- **Measures When Deploying**:
  1. Adopt the **Proxy Contract Pattern** to separate **data (state variables)** from **logic (functions)**: deploy the initial **Implementation (Logic) contract (v1)** first, then deploy a **Proxy contract** that stores all state variables and holds the `implementation` address pointing to v1.
  2. Route all user calls through the Proxy's `fallback()` function using **`delegatecall`** (so logic runs in the Proxy's storage context), follow **EIP-1967** (or strict storage layout alignment) to prevent storage slot collisions, and configure secure **access control** (e.g., admin / multisig / DAO governance) over who can update the implementation address.
- **Measures When Upgrading Later**:
  1. Write and deploy a new, patched **Implementation contract (v2)** that **preserves the exact storage layout** of v1 (never removing, reordering, or overwriting existing state variable slots—only appending new variables at the end).
  2. Have the authorized admin (or approved DAO proposal) invoke the Proxy's upgrade function to **update the `implementation` address** from v1 to v2. Users continue interacting with the exact same Proxy address with all existing state data preserved.

#### 中文深度详解与踩分点剖析
- **3 分小简答，精准踩 3 个得分点**：
  1. 部署时采用 **Proxy Pattern**（分离逻辑合约与存数据的代理合约，通过 `fallback()` + `delegatecall` 转发，设置权限控制/EIP-1967 防存储冲突）；
  2. 升级时部署修复漏洞的**新逻辑合约 v2**（**严格兼容旧存储槽布局**，只能追加不能覆写）；
  3. 由授权管理员/DAO 修改 Proxy 中保存的 `implementation` 指针指向 v2（用户地址不变、数据无缝保留）。

---

### Q23 [11 pts] ｜ 考点：Fabric MVCC 读写集版本校验 + 最终世界状态（🔴 每年必考！）

#### 英文原题
In Fabric, consider the two following consecutive world states in the form `(key, version, value)`: [11 pts]
- $W_1$: `(k1, 1, 10), (k2, 1, 2), (k3, 1, 35), (k4, 1, 4), (k5, 1, 51)`
- $W_2$: `(k1, 2, 15), (k2, 1, 2), (k3, 1, 35), (k4, 2, 45), (k5, 1, 51)`

You are given the following transactions and their read–write sets, each **simulated** on the world state indicated below:
- $T_1$ simulated on $W_1 \to \text{Write}(k_1, 12), \text{Write}(k_5, 55)$
- $T_2$ simulated on $W_1 \to \text{Read}(k_3, 1), \text{Write}(k_3, 32)$
- $T_3$ simulated on $W_1 \to \text{Read}(k_4, 1)$
- $T_4$ simulated on $W_2 \to \text{Write}(k_4, 48)$
- $T_5$ simulated on $W_2 \to \text{Read}(k_1, 2), \text{Read}(k_2, 1), \text{Write}(k_2, 25)$
- $T_6$ simulated on $W_2 \to \text{Read}(k_4, 2), \text{Write}(k_5, 60)$

Assume these transactions are ordered sequentially: from $T_1$ to $T_6$. The **current world state is $W_2$**.
- **(a)** Briefly explain whether, for $T_1$ to $T_6$, each transaction can pass validation. [9 pts]
- **(b)** What is the final world state after validation? [2 pts]

#### 中文翻译
在 Fabric 中，给定连续世界状态 $W_1$、$W_2$ 及按 $T_1 \to T_6$ 顺序排列的 6 笔交易读写集，**当前世界状态为 $W_2$**。
- **(a)** 简要说明 $T_1$ 到 $T_6$ 每笔交易能否通过校验。[9分]
- **(b)** 校验完成后的最终世界状态是什么？[2分]

#### English Model Answer
**(a) Validation Result for $T_1$ to $T_6$ [9 pts]**
Starting from current world state $W_2$: `(k1, 2, 15), (k2, 1, 2), (k3, 1, 35), (k4, 2, 45), (k5, 1, 51)`.

1. **$T_1$ → PASS (Valid)**: Empty read-set, so no version conflict can occur. Updates $k_1$ to `(k1, 3, 12)` and $k_5$ to `(k5, 2, 55)`.
2. **$T_2$ → PASS (Valid)**: Read-set is `(k3, version=1)`. In the current world state, $k_3$ is still at `version=1` (`1 == 1`). Passes and updates $k_3$ to `(k3, 2, 32)`.
3. **$T_3$ → FAIL (Invalid)**: Read-set is `(k4, version=1)` (from $W_1$), but in the current world state ($W_2$), $k_4$ is already at `version=2` (`1 ≠ 2`). Rejected due to MVCC read conflict.
4. **$T_4$ → PASS (Valid)**: Empty read-set, so it passes automatically. Updates $k_4$ from version 2 to `(k4, 3, 48)`.
5. **$T_5$ → FAIL (Invalid)**: Read-set is `(k1, version=2)` and `(k2, version=1)`. Although $k_2$ is still at `version=1`, $k_1$ was modified by $T_1$ and is now at `version=3` (`2 ≠ 3`). Rejected; $k_2$ is not updated.
6. **$T_6$ → FAIL (Invalid)**: Read-set is `(k4, version=2)`. However, $k_4$ was modified by $T_4$ and is now at `version=3` (`2 ≠ 3`). Rejected; $k_5$ is not updated.

**(b) Final World State After Validation [2 pts]**
`(k1, 3, 12), (k2, 1, 2), (k3, 2, 32), (k4, 3, 48), (k5, 2, 55)`

#### 中文深度详解与踩分点剖析
| 交易 | 模拟快照 | Read Set | 校验时当前版本 | 结果 | 原因与最新世界状态更新 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$T_1$** | $W_1$ | 空 | — | ✅ **PASS** | 空读集必过 → `k1:(3,12)`, `k5:(2,55)` |
| **$T_2$** | $W_1$ | `(k3, 1)` | `k3: 1` | ✅ **PASS** | 版本匹配 (`1 == 1`) → `k3:(2,32)` |
| **$T_3$** | $W_1$ | `(k4, 1)` | `k4: 2` | ❌ **FAIL** | 版本冲突 (`1 ≠ 2`) → 跳过 |
| **$T_4$** | $W_2$ | 空 | — | ✅ **PASS** | 空读集必过 → `k4:(3,48)` |
| **$T_5$** | $W_2$ | `(k1, 2), (k2, 1)` | `k1: 3`, `k2: 1` | ❌ **FAIL** | `k1` 已被 $T_1$ 改至 `v=3` (`2 ≠ 3`) → 跳过 |
| **$T_6$** | $W_2$ | `(k4, 2)` | `k4: 3` | ❌ **FAIL** | `k4` 已被 $T_4$ 改至 `v=3` (`2 ≠ 3`) → 跳过 |

> **核对最终世界状态**：`(k1, 3, 12), (k2, 1, 2), (k3, 2, 32), (k4, 3, 48), (k5, 2, 55)` —— 100% 严丝合缝！

---

### Q24 [4 pts] ｜ 考点：Hyperledger Fabric 实际行业应用（⚠️ 2026/27 考纲提醒）

#### 英文原题
Please list two real-world applications of Hyperledger Fabric and briefly introduce them. [4 pts]

#### 中文翻译
请列举两个 Hyperledger Fabric 的实际现实应用并简要介绍。

#### English Model Answer
1. **IBM Food Trust (Food Supply Chain Traceability — e.g., Carrefour & Walmart)**: A shared permissioned ledger connecting growers, manufacturers, logistics providers, and retailers to store digital compliance documents, test results, and provenance records. It provides near real-time end-to-end food traceability, drastically reduces the time needed for targeted food recalls, prevents fraud, and increases consumer brand trust.
2. **TradeLens / Cross-Border Shipping Supply Chain (IBM & Maersk)** *(or **Botanical Water Exchange (BWX) by Fujitsu & BWT**)*: Digitizes and tracks shipping containers and trade documentation across trading partners, shipping lines, and customs authorities on a shared Fabric ledger—reducing administrative paperwork costs (which can reach ~20% of shipping costs), minimizing transit delays and errors, and enhancing secure cross-border data sharing. *(Alternatively, **BWX** tracks recovered botanical water from food/beverage production to end consumers to enable transparent water trading.)*

#### 中文深度详解与踩分点剖析
- **⚠️ 今年 `final review.txt` 特别提醒**：老师明确说 *"we have case study, but not IBM Food Trust or the water exchange."* —— 也就是说，今年不会直接让你默写 IBM Food Trust 或 Water Exchange，而是更可能给你一个**新的行业场景**，让你结合 **Lecture 8 决策树 + ACT-IAC 13项准则 + Fabric 架构特性** 做分析！但了解这几个经典案例的痛点解决思路（打破数据孤岛、消除人工对账、不可篡改审计、加速召回/清关）对做新案例分析依然极有帮助！

---

## 历年参考卷（Fabric 核心高频）：2024/2025 Semester I（2024年12月9日 · 2小时 · Part B 70分）
> 原始文件：`20250328_2_47.pdf` ｜ 命题教师：Dr. ZHOU Hao, Dr. DE CARNE DE CARNAVALET Xavier

---

### Q16 [18 pts] ｜ 考点：Fabric Execute-Order-Validate 完整流程（🔴 必考大题！）

#### 英文原题
Explain step-by-step the Execute-Order-Validate model for transactions in Fabric. [18 pts]

#### 中文翻译
请分步骤详细解释 Hyperledger Fabric 中交易的 Execute-Order-Validate（执行-排序-验证）模型。

#### English Model Answer
Hyperledger Fabric processes transactions in three distinct phases—**Execute**, **Order**, and **Validate**—as follows:

**Phase 1: Execute (Simulation & Endorsement)**
1. **Proposal Creation**: A client application (via Fabric SDK) constructs a **transaction proposal** containing the target chaincode name/function, input arguments, and the client's cryptographic signature (using its eCert private key), and sends it to the required **endorsing peers (endorsers)** specified by the chaincode's endorsement policy.
2. **Proposal Verification & Simulation**: Each endorser verifies the client's signature, identity (via MSP), and channel permissions. It then **simulates** the chaincode execution in an isolated container against its current local world state **without updating the ledger**.
3. **Read-Write Set & Endorsement**: The simulation produces a **Read-Write Set (rw-set)**—listing all keys and versions read (read-set) and all proposed new key-value writes/deletes (write-set). The endorser signs the proposal response (rw-set + status) with its peer eCert and returns it to the client.
4. **Endorsement Collection**: The client verifies that all returned proposal responses have identical rw-sets and satisfy the chaincode's **endorsement policy**. *(If the transaction is a read-only query, the client stops here and does not submit to the orderer.)*

**Phase 2: Order (Consensus & Block Creation)**
5. **Submission to Ordering Service**: The client packages the original proposal, the rw-set, and all collected endorsement signatures into an **endorsed transaction** and broadcasts it to the **Ordering Service Nodes (OSN / Orderers)**.
6. **Total Ordering**: The ordering service is **stateless**—it does not inspect transaction contents or execute chaincode. Using a pluggable consensus protocol (e.g., Raft or BFT), orderers establish a strict **total order** of all transactions per channel and batch them into cryptographically linked **blocks**.
7. **Block Delivery**: Orderers broadcast the newly created blocks to all **committing peers** on the channel.

**Phase 3: Validate & Commit (Deterministic Validation & State Update)**
8. **Endorsement Policy Check**: Each committing peer independently iterates through every transaction in the received block and checks whether the attached signatures are valid (via Channel MSP) and satisfy the chaincode's **endorsement policy**.
9. **MVCC (Read-Set Version) Check**: For each transaction, the peer compares the version numbers of every key in the transaction's **read-set** against the current versions in its local world state. If any version mismatches (due to a prior conflicting transaction), the transaction is marked **Invalid**; otherwise, it is marked **Valid**.
10. **Ledger & World State Update**: The peer appends the entire block (retaining both valid and invalid transactions, with validity bitmask flags) to its immutable **blockchain (transaction log)**. However, **only Valid transactions** have their **write-sets** applied to the **world state** (incrementing key versions). Finally, the peer notifies the client of the transaction outcome.

#### 中文深度详解与踩分点剖析
- **18 分超级大题！** 一定要写够**三大阶段 + 完整细节关键词**：
  - **Execute（6分）**：Client 构造并签名 Proposal → 发给 Endorsers → Endorser 校验身份并在本地状态**模拟执行（不改账本）** → 生成 **RW-Set** + 签名返回 → Client 检查 RW-Set 一致性且满足 **Endorsement Policy**（顺提 Query 只读不发 Orderer）。
  - **Order（5分）**：Client 发送 Endorsed Transaction 给 Ordering Service → Orderer **无状态、不看内容、不跑链码** → 通过共识确立通道内**全局顺序（Total Order）** → 打包成区块广播给所有 Peer。
  - **Validate & Commit（7分）**：所有 Peer 逐条校验 **① Endorsement Policy 签名有效性** + **② MVCC Read-Set 版本号校验** → 标记 Valid/Invalid → **所有交易（含 Invalid）都写入不可变 Blockchain 区块日志**，但**仅 Valid 交易的 Write-Set 更新 World State 并递增版本号**。

---

### Q17 [12 pts] ｜ 考点：单背书节点恶意伪造写集漏洞分析（🔴 必考）

#### 英文原题
Consider a Fabric network and chaincode with an endorsement policy that simply requires a single endorser. Suppose this endorser maliciously produces the correct read set but introduces fabricated writes (i.e., inconsistent with the chaincode execution). Would such transaction eventually go into the blockchain? Can any peer detect this? If yes, what can be done against it? If not, which component prevents it? [12 pts]

#### 中文翻译
考虑一个 Fabric 网络，某链码的背书策略仅要求**单个背书节点**。假设该背书节点恶意构造了正确的读集（Read Set），但写入了**伪造的写集**（与链码实际逻辑不符）。请问：这笔交易最终会进入区块链吗？有任何 Peer 能检测到这种作恶吗？如果能，可以采取什么措施？如果不能，是哪个组件/机制（缺失）导致无法阻止或本应阻止它？

#### English Model Answer
1. **Would the transaction go into the blockchain (and update the world state)?**
   - **Yes!** Both the transaction will be appended to the blockchain **and** marked **Valid**, meaning its fabricated write-set **will be committed to the world state** across all peers.
2. **Can any peer detect this during validation?**
   - **No!** Neither the ordering service nor any committing peer can detect that the write-set is inconsistent with the chaincode logic:
     - **Orderers** are stateless and never inspect transaction payloads or run chaincode.
     - **Committing peers** do **not re-execute chaincode** during the Validate phase (some committers may not even have the chaincode installed). They only verify two things: (a) the endorsement signature is valid and satisfies the endorsement policy (which passes, since the single required endorser genuinely signed it), and (b) the read-set versions match the current world state (which passes, since the attacker produced the correct read-set).
3. **Which component/design prevents this & how to mitigate it?**
   - In Fabric's EOV architecture, execution correctness relies entirely on the **Endorsement Policy** (the trust placed in the endorsers). A single-endorser policy creates a single point of trust with zero cross-checking.
   - **Prevention / Mitigation**: Design a **multi-organization endorsement policy** (e.g., `AND('Org1.peer', 'Org2.peer')` or `OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')`). With multiple independent endorsers, the client (and committing peers) require **matching read-write sets** signed by multiple organizations; a single malicious endorser's fabricated write-set will mismatch honest endorsers' rw-sets and fail to gather sufficient matching endorsements.
   - *(Note: Post-facto auditing is still possible because the malicious endorser's cryptographic signature is permanently recorded on the immutable ledger, providing non-repudiation for legal/governance action.)*

#### 中文深度详解与踩分点剖析
- **直击 EOV 架构本质的 12 分神题！**
  - 答案明确：**① 会上链且被标为 Valid 更新世界状态**；**② 校验阶段没有任何 Peer 能检测出来**（因为 Orderer 不跑链码，Committer 也不重跑链码，只验签 + 验读集版本号，这两项全过！）；**③ 防止该攻击的核心机制是 Endorsement Policy（多组织交叉背书）**，强制多个独立组织的背书节点分别模拟并产出一致的 RW-Set，同时因不可抵赖签名可事后追责。

---

### Q18 [6 pts] ｜ 考点：Fabric 数据隐私与隔离（🔴 必考）

#### 英文原题
How can you ensure data privacy and isolation between different parts of the organizations in a Fabric network? [6 pts]

#### 中文翻译
在 Fabric 网络中，如何确保不同组织子集之间的数据隐私与隔离？

#### English Model Answer
*(Same core question as 2023/24 Q17, worth 6 pts—expand slightly with clear structure:)*
1. **Channels**: Partition the network into separate **channels**, each with its own independent blockchain ledger, world state, and membership access control policy. Only organizations explicitly authorized to join a channel can receive blocks, view ledger data, or invoke chaincode on it; other organizations in the network remain completely isolated from that channel's data.
2. **Private Data Collections (PDC)**: When only a subset of organizations *within the same channel* need to keep certain data confidential, PDC stores the actual sensitive data off-chain in a private state database distributed peer-to-peer via Gossip only to authorized organizations, while storing only the **hash** of the data on the shared channel ledger for auditability and integrity.
3. **Selective Chaincode Installation & ABAC**: Install chaincode only on designated endorsing peers to conceal proprietary business logic from non-endorsing peers, and use MSP + Attribute-Based Access Control (ABAC) to restrict function/data access based on X.509 certificate attributes.

#### 中文深度详解与踩分点剖析
- 6 分题分三点清晰作答：**Channels（核心3分）** + **Private Data Collections（2分）** + **Selective Chaincode Installation / ABAC（1分）**。

---

### Q19 [19 pts] ｜ 考点：Ethereum vs Fabric 架构、PoW/PoS 共识与 eCert（🔴 必考）

#### 英文原题
Regarding the architectures of Ethereum and Fabric, answer the following questions. [19 pts]
- **(a)** How does Ethereum's approach to participant identity and network accessibility differ from permissioned blockchain architectures like Hyperledger Fabric? [6 pts]
- **(b)** What is the role of consensus mechanisms like Proof of Work (PoW) or Proof of Stake (PoS) in establishing trust in Ethereum. Clearly express how do they operate without identity verification. Give details for both PoW and PoS. [7 pts]
- **(c)** What is the purpose of eCerts in Hyperledger Fabric, and how do they contribute to identity management? [6 pts]

#### 中文翻译
关于以太坊与 Hyperledger Fabric 的架构，请回答以下问题（共 19 分）：
- **(a)** 以太坊在参与者身份与网络可访问性方面的机制，与 Hyperledger Fabric 等许可链架构有何不同？[6分]
- **(b)** PoW 或 PoS 等共识机制在以太坊建立信任中扮演什么角色？请清晰阐述它们如何在没有身份验证的情况下运行，并分别详述 PoW 和 PoS 的工作原理。[7分]
- **(c)** Hyperledger Fabric 中 `eCert`（登记证书）的用途是什么？它们如何助力身份管理？[6分]

#### English Model Answer
**(a) Identity & Network Accessibility: Ethereum vs. Fabric [6 pts]**
- **Network Accessibility**: Ethereum is a **public, permissionless** blockchain—anyone can join the network, read all ledger data, submit transactions, or participate in consensus without prior approval. In contrast, Hyperledger Fabric is a **permissioned** blockchain—only vetted, authorized organizations and nodes can join the network and specific channels, and data access is strictly controlled.
- **Participant Identity**: In Ethereum, identities are **pseudonymous** and self-generated locally via ECDSA key pairs (a 160-bit address derived from `Keccak256(pk)`), with no link to real-world identity and no CA required. In Fabric, every actor (peer, orderer, client, admin) must have a verified, real-world-linked digital identity encapsulated in an **X.509 certificate** issued by a trusted CA and validated by an MSP.

**(b) Role & Operation of PoW and PoS without Identity Verification [7 pts]**
- **Role in Establishing Trust**: In an open, untrusted environment with anonymous nodes, consensus mechanisms allow all nodes to agree on a single valid ledger state, prevent double-spending, and defend against **Sybil attacks** by tying block-proposing power to **scarce economic resources** instead of real-world identities.
- **Proof of Work (PoW)**: Miners compete to solve a cryptographic puzzle—repeatedly hashing the block header with varying nonces until `Hash(BlockHeader) < Target` (SHA-256 / trial-and-error). Because creating fake identities gives zero extra computational power, an attacker must control >51% of total network hash power to subvert consensus, making attacks economically prohibitive.
- **Proof of Stake (PoS)**: Replaces computational energy with locked financial capital (**stake**). Users deposit **32 ETH** into the deposit contract to become validators. The Beacon Chain uses **RANDAO + Shuffling** to pseudo-randomly select block proposers and attesting committees (requiring a **2/3 stake-weighted majority**). Because creating multiple fake accounts requires locking 32 ETH per validator, Sybil attacks are economically costly; additionally, malicious behavior (double proposal, double vote, surround vote) is punished via **Slashing** (forfeiting staked ETH and forced exit).

**(c) Purpose of eCerts & Contribution to Identity Management in Fabric [6 pts]**
- **Purpose**: Enrollment Certificates (**eCerts**) are **X.509 digital certificates** issued by an organization's **Enrollment CA (eCert CA)** that bind a participant's identity, organizational affiliation, role (`Admin`, `Peer`, `Orderer`, or `Client`), and optional attributes to their public key.
- **Contribution to Identity Management**:
  1. **Authentication & Transaction Signing**: Clients use their eCert private key to sign transaction proposals; Peers use their Peer eCert to sign endorsements; Orderers use Orderer eCerts to sign blocks; Admins use Admin eCerts to modify network configurations.
  2. **Authorization via MSP & NodeOUs**: MSPs validate eCerts against trusted CA root certificates and CRLs, mapping certificate `OU` fields (`NodeOUs`) to network roles and permissions.
  3. **Fine-Grained Access Control (ABAC) & Accountability**: eCerts can embed custom name-value attributes used by chaincode for ABAC, and every signed action is non-repudiable and auditable on the ledger.

#### 中文深度详解与踩分点剖析
- **(a) 6 分**：紧扣两点——① 可访问性（公有非许可人人可读写参与 vs 许可链审批准入通道隔离）；② 身份机制（本地 ECDSA 匿名地址 vs CA 签发的 X.509 实名角色证书）。
- **(b) 7 分**：先总述共识机制用“**稀缺经济资源**”替代“身份验证”来防女巫攻击、达成无信任共识；再分别写清 **PoW**（`Hash(BlockHeader) < Target`，算力成本 >51%）和 **PoS**（质押 32 ETH，RANDAO 随机选 proposer/committee，2/3 质押权重投票，**Slashing** 罚没防作恶）。
- **(c) 6 分**：写清 eCert 是 Enrollment CA 签发的 X.509 证书（含 4 类角色：Admin/Peer/Orderer/Client），并从**交易签名认证**、**配合 MSP/NodeOUs 权限校验与 CRL 吊销**、**ABAC 属性细粒度授权与审计追责**三个层面展开。

---

### Q20 [15 pts] ｜ 考点：Fabric MVCC 读写集版本校验计算（🔴 每年必考！）

#### 英文原题
In Fabric, consider the two following consecutive world states in the form `(key, version, value)`:
- $W_1$: `(k1, 1, 15), (k2, 1, 5), (k3, 1, 2), (k4, 1, 13), (k5, 1, 51)`
- $W_2$: `(k1, 2, 15), (k2, 1, 5), (k3, 1, 2), (k4, 1, 13), (k5, 1, 51)`

as well as the following transactions and resulting rw-sets, simulated on either of the two world states as indicated below:
- $T_1$ on $W_1 \to \text{Write}(k_3, 4), \text{Write}(k_2, 51)$
- $T_2$ on $W_1 \to \text{Read}(k_1), \text{Write}(k_3, 5)$
- $T_3$ on $W_2 \to \text{Write}(k_2, 60)$
- $T_4$ on $W_2 \to \text{Write}(k_1, 16), \text{Read}(k_1), \text{Read}(k_2)$
- $T_5$ on $W_2 \to \text{Write}(k_6, 1), \text{Read}(k_5)$

Assume that these transactions are ordered sequentially from $T_1$ to $T_5$. The current world state during validation is $W_2$. Can each transaction pass validation? Explain why or why not. [15 pts]

#### 中文翻译
给定连续世界状态 $W_1$、$W_2$ 及 5 笔按 $T_1 \to T_5$ 排序的交易读写集，当前世界状态为 $W_2$。判断每笔交易能否通过校验并说明理由。

#### English Model Answer
Initial current world state before validation is $W_2$: `(k1, 2, 15), (k2, 1, 5), (k3, 1, 2), (k4, 1, 13), (k5, 1, 51)`.

1. **$T_1$ (simulated on $W_1$) → PASS (Valid)**: Empty read-set, so no MVCC conflict. Updates state to `(k3, 2, 4)` and `(k2, 2, 51)`.
2. **$T_2$ (simulated on $W_1$) → FAIL (Invalid)**: Read-set contains `(k1, version=1)` (from $W_1$), which mismatches the current version `2` of $k_1$ in $W_2$ (`1 ≠ 2`). Rejected; world state unchanged.
3. **$T_3$ (simulated on $W_2$) → PASS (Valid)**: Empty read-set, so it passes automatically. Updates $k_2$ to `(k2, 3, 60)`.
4. **$T_4$ (simulated on $W_2$) → FAIL (Invalid)**: Read-set contains `(k1, version=2)` and `(k2, version=1)` (from $W_2$). Although $k_1$ is still at version `2`, $k_2$ was updated by $T_1$ and $T_3$ to version `3` (`1 ≠ 3`). Rejected; world state unchanged.
5. **$T_5$ (simulated on $W_2$) → PASS (Valid)**: Read-set contains `(k5, version=1)` (from $W_2$), which matches the current version `1` of $k_5$ (`1 == 1`). Passes and creates new key `(k6, 1, 1)`.

**Final World State**: `(k1, 2, 15), (k2, 3, 60), (k3, 2, 4), (k4, 1, 13), (k5, 1, 51), (k6, 1, 1)`.

#### 中文深度详解与踩分点剖析
| 交易 | 模拟快照 | Read Set (键, 版本) | 校验时当前版本 | 校验结果 | 原因 & 状态变更 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$T_1$** | $W_1$ | 空 | — | ✅ **PASS** | 无读集 → `k2:(2,51)`, `k3:(2,4)` |
| **$T_2$** | $W_1$ | `(k1, 1)` | `k1: 2` | ❌ **FAIL** | `k1` 版本 `1 ≠ 2`（注意即使 $k_1$ 的值都是 15，只要版本号变了就是冲突！） |
| **$T_3$** | $W_2$ | 空 | — | ✅ **PASS** | 无读集 → `k2:(3,60)` |
| **$T_4$** | $W_2$ | `(k1, 2), (k2, 1)` | `k1: 2`, `k2: 3` | ❌ **FAIL** | `k2` 版本 `1 ≠ 3` |
| **$T_5$** | $W_2$ | `(k5, 1)` | `k5: 1` | ✅ **PASS** | `k5` 版本 `1 == 1` → 新增 `k6:(1,1)` |

> **超级隐蔽细节**：这道题里 $W_1$ 是 `(k1, 1, 15)`、$W_2$ 是 `(k1, 2, 15)`——**值没变但版本号从 1 变成了 2**！MVCC 只认**版本号**，版本号不等一律 FAIL！

---

## 历年参考卷（拓扑/单CA/案例进阶）：2023/2024 Semester I（2023年12月13日 · 2小时 · Part B 74分）
> 原始文件：`20241111_44.pdf` ｜ 命题教师：Dr. DE CARNE DE CARNAVALET Xavier

---

### Q14 [16 pts + 2 bonus pts] ｜ 考点：Fabric 背书策略设计与拓扑单点故障（🔴 必考）

#### 英文原题
Consider a Fabric network that consists of three organizations: Org1, Org2, and Org3. Each organization hosts two peers, making a total of six peers in the network. The network also includes a neutral orderer organization (Org4) that hosts a single orderer node.
A chaincode has been installed and instantiated on all peers in the network. The endorsement policy for this chaincode is defined as follows: `AND('Org1.peer', 'Org2.peer')`.
Recall our discussion on endorsement policies and the importance of designing such policies. Given this network topology and endorsement policy, identify and explain two potential performance/security issues that may arise during the execution of a transaction. Discuss the implications of these issues on the overall operation of the network and propose a solution to address each issue. [16 pts]
Bonus points if your solution convincingly addresses both issues simultaneously. [+2 pts]

#### 中文翻译
考虑一个由三个组织（Org1、Org2、Org3）组成的 Fabric 网络，每个组织托管两个 Peer 节点（共 6 个 Peer），网络中还包含一个中立排序组织（Org4），托管**单个** Orderer 节点。某链码已安装并实例化在所有 Peer 上，其背书策略定义为：`AND('Org1.peer', 'Org2.peer')`。
结合背书策略的设计原则，根据该网络拓扑和背书策略，识别并解释交易执行过程中可能出现的**两个潜在性能/安全问题**，讨论它们对整个网络运行的影响，并针对每个问题提出解决方案（16分）。如果你的解决方案能同时令人信服地解决两个问题，可获额外加分（+2分）。

#### English Model Answer
**Issue 1: Single Point of Failure (SPOF) & Availability Bottleneck (Endorsement Policy & Single Orderer)**
- **Explanation**: Under `AND('Org1.peer', 'Org2.peer')`, every transaction strictly requires endorsements from both Org1 and Org2. If either Org1 or Org2 goes offline (e.g., network outage, maintenance, or DoS attack), no transaction can satisfy the endorsement policy even though Org3's peers are fully operational. Furthermore, Org4 hosts only a **single orderer node**, creating a critical SPOF for the entire ordering service—if that orderer crashes or becomes malicious/censoring, the whole network halts.
- **Implication**: Severe loss of liveness/availability; transaction processing stalls completely whenever Org1, Org2, or the single orderer fails, and all endorsement workload is concentrated on Org1 and Org2 (performance bottleneck) while Org3's peers sit idle for endorsement.

**Issue 2: Trust Imbalance / Collusion & Governance Exclusion (Security Risk)**
- **Explanation**: Because Org3 is completely excluded from the endorsement policy `AND('Org1.peer', 'Org2.peer')`, Org3 has zero say in validating chaincode execution. If Org1 and Org2 collude (or if one compromises the other), they can endorse fraudulent/fabricated transactions without Org3's consent, and Org3's committing peers will still accept and commit them since the policy is technically satisfied. Conversely, Org1 or Org2 alone can unilaterally censor transactions by refusing to endorse.
- **Implication**: Undermines the decentralized multi-party trust model of a 3-organization consortium; Org3 cannot protect its own interests and wastes resources installing chaincode that is never required for endorsement.

**Proposed Solutions (Addressing Both Issues Simultaneously for +2 Bonus):**
1. **Change the Endorsement Policy to `OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')` (2-of-3 Majority)**:
   - **Solves Availability & Load Balancing**: Any 2 out of the 3 organizations can endorse a transaction. The network remains fully operational even if one entire organization goes offline, and endorsement load is evenly distributed across all 6 peers in Org1, Org2, and Org3.
   - **Solves Security & Governance**: Prevents any single organization from unilaterally endorsing fraudulent transactions or censoring transactions (since the other two can still endorse), and brings Org3 into active governance so no fixed pair has exclusive control.
2. **Replace the Single Orderer with a Multi-Node Ordering Service (e.g., Raft/BFT cluster)**:
   - Deploy multiple orderer nodes across Org4 (or distributed across Org1–Org3 / multiple neutral orgs) running Raft or BFT consensus to eliminate the ordering SPOF and prevent censorship.

#### 中文深度详解与踩分点剖析
- **破题关键**：题目同时提到了**拓扑**（3 个组织各 2 个 Peer + Org4 只有 **1 个 Orderer**）和**策略**（`AND('Org1.peer', 'Org2.peer')`），这里面藏着极明显的三大槽点：
  1. **可用性/性能问题**：`AND(Org1, Org2)` 导致 Org1 或 Org2 任意一家宕机全网瘫痪，且所有背书负载全压在 Org1/Org2 身上，Org3 闲置；同时 Org4 的单台 Orderer 是经典 SPOF。
  2. **安全/信任问题**：Org3 被彻底排除在背书权之外，Org1+Org2 合谋即可伪造交易；或者 Org1/Org2 任一方恶意拒签就能审查封锁交易（Censorship）。
- **如何拿到 +2 Bonus 加分？** 只需把背书策略改为 **`OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')`**！这一条改动就**一石二鸟**：
  - 容错 + 负载均衡（允许任一组织宕机，且三家分摊背书算力）；
  - 防止单方作恶 + 防止单方审查 + 纳入 Org3 参与治理！
  - 再顺手补一句把单台 Orderer 升级为多节点 Raft/BFT 排序集群，满分稳拿！

---

### Q15 [4 pts] ｜ 考点：Fabric 背书节点“模拟执行”含义（🔴 必考）

#### 英文原题
Why do we say that endorsers in Fabric "simulate" the chaincode? [4 pts]

#### 中文翻译
为什么我们说 Fabric 中的背书节点（Endorsers）是在“模拟（simulate）”执行链码？

#### English Model Answer
Endorsers are said to "simulate" chaincode execution because during the Execute phase, they execute the chaincode against their local current world state **without immediately committing or modifying the ledger (world state)**. Instead, the execution only produces a **Read-Write Set (rw-set)**—recording the keys and versions read, along with the proposed new key-value writes—and signs it as an endorsement. The actual state updates are deferred until the transaction is ordered by the ordering service and passes both endorsement policy validation and MVCC read-set version checks at committing peers during the Validate phase.

#### 中文深度详解与踩分点剖析
- **4 分踩分点（缺一不可）**：
  1. **不立即修改本地账本/世界状态**（does not modify/update the ledger or world state immediately）；
  2. **仅基于当前状态试运行并产出 Read-Write Set**（produces a Read-Write Set）；
  3. **真正落账推迟到 Order + Validate 阶段之后**（actual update only happens after ordering and validation pass，因为后续可能背书不足或发生 MVCC 并发冲突）。

---

### Q16 [10 pts] ｜ 考点：单 CA 托管的安全灾难与伪造背书攻击（🔴 必考）

#### 英文原题
Further to Question 14, suppose that it was decided the Fabric network would use a single eCert CA hosted by Org1. Consider the original endorsement policy given in that Question. Describe in detail how a rogue employee at Org1 who is able to compromise the CA server would be able to get any transaction of his choice into the blockchain. [10 pts]

#### 中文翻译
承接第 14 题，假设该 Fabric 网络决定仅使用一个由 Org1 托管的单一 eCert CA，且仍采用原背书策略 `AND('Org1.peer', 'Org2.peer')`。请详细描述：一名能够攻破该 CA 服务器的 Org1 内部恶意员工，如何能够将任意他想要的交易写入区块链？

#### English Model Answer
Because all organizations share a single eCert CA hosted by Org1, every organization's MSP trusts certificates signed by this single CA's root key. A rogue employee who compromises the CA server gains access to the **CA's private signing key** and can execute the following attack step-by-step:

1. **Forge Identities (Enroll Fake Certificates)**: Using the compromised CA private key, the attacker issues valid X.509 Enrollment Certificates (`eCerts`) with corresponding private keys for:
   - A fake **Client** identity (if not already possessed);
   - A fake **Peer** identity belonging to **Org1** (with `OU=peer`, Org1 attributes);
   - A fake **Peer** identity belonging to **Org2** (with `OU=peer`, Org2 attributes).
2. **Craft Arbitrary Transaction & Fabricated Read-Write Set**: The attacker constructs any desired transaction proposal and manually crafts a matching **Read-Write Set** (with valid current read versions—or an empty read set—so it will pass MVCC validation, and arbitrary fabricated writes such as transferring assets to themselves).
3. **Self-Endorse to Satisfy Endorsement Policy**: Using the private keys of the forged Org1 peer and forged Org2 peer, the attacker signs the fabricated transaction response, creating valid endorsements from both `Org1.peer` and `Org2.peer`. This completely satisfies `AND('Org1.peer', 'Org2.peer')` without ever sending the proposal to any real honest peer!
4. **Submit to Ordering Service**: The attacker submits the forged, self-endorsed transaction to Org4's ordering service. Since the orderer is stateless and does not execute chaincode or inspect business logic, it simply orders the transaction into a block and broadcasts it to all peers.
5. **Pass Validation & Commit to Ledger**: When committing peers receive the block, they verify: (a) the endorsements are signed by valid `Org1.peer` and `Org2.peer` certificates issued by the trusted CA (passes, since the CA's real root key signed them and they are not in the CRL), and (b) the read-set versions match the current world state (passes). Committing peers do not re-execute chaincode, so they mark the fraudulent transaction **Valid** and commit the attacker's arbitrary writes to the blockchain and world state!

#### 中文深度详解与踩分点剖析
- **这道题太经典了！** 把 Fabric 的三大机制（**CA/MSP 信任根** + **背书策略校验** + **Committer 不重跑链码**）串成了一条完美攻击链！
- **5 步踩分逻辑**：
  1. 攻破单一 CA → 拿到 **CA 私钥**（全网 MSP 都信任它）；
  2. 伪造签发合法的 **Org1 Peer 证书** 和 **Org2 Peer 证书**（及私钥）；
  3. 自行构造任意 **Write-Set**（配合合法的当前 Read-Set 版本号或空 Read-Set，确保过 MVCC），并用伪造的 Org1 & Org2 Peer 私钥自行签名背书，**绕过所有诚实节点**；
  4. 提交给 Orderer 排序（Orderer 不看内容、不跑链码）；
  5. Committer 验签（确实是信任 CA 签发的 Org1+Org2 Peer 证书，过！）+ 验 MVCC（版本号匹配，过！）→ **不重跑链码** → 恶意交易直接落账！

---

### Q17 [4 pts] ｜ 考点：Fabric 数据隐私与隔离机制（🔴 必考）

#### 英文原题
How can you ensure data privacy and isolation between different parts of the organizations in a Fabric network? [4 pts]

#### 中文翻译
在 Fabric 网络中，如何确保不同组织子集之间的数据隐私与隔离？

#### English Model Answer
Data privacy and isolation in Hyperledger Fabric can be achieved through:
1. **Channels (Primary Mechanism)**: Create separate **channels** for subsets of organizations that need to transact privately. Each channel maintains its own isolated **blockchain ledger, world state, chaincode, and access control policies**; only authorized member organizations of that channel can view or participate in its transactions.
2. **Private Data Collections (PDC)**: Within a single channel, sensitive data can be stored in a Private Data Collection shared peer-to-peer (via Gossip) only among authorized organizations, while only the cryptographic **hash** of the private data is written to the channel ledger for verification.
3. **Selective Chaincode Installation & Access Control (MSP/ABAC)**: Install chaincode only on designated endorsing peers to keep business logic confidential, and use MSP/ABAC (certificate attributes) to enforce fine-grained access control.

#### 中文深度详解与踩分点剖析
- **核心满分词**：**Channels**（每个通道是独立账本、独立状态、独立访问策略，仅限授权成员可见）是必写第一点（占至少 2–3 分）；补上 **Private Data Collections (PDC)**（同通道内明文点对点传输、链上仅存哈希）和 **Selective Chaincode Installation / ABAC** 即可稳拿满分 4 分！

---

### Q18 [10 pts] ｜ 考点：Fabric vs Ethereum 身份证书与安全架构对比（🔴 必考）

#### 英文原题
Why does Fabric require the use of X.509 certificates for its operations while Ethereum does not? Discuss the fundamental differences in the architecture and security models (i.e., how does the platform stay secure and under which assumption) of both platforms that lead to this divergence. [10 pts]

#### 中文翻译
为什么 Hyperledger Fabric 的运行必须使用 X.509 证书，而以太坊不需要？请从两者的底层架构与安全模型（即平台如何保持安全以及基于何种安全假设）的根本差异进行论述。

#### English Model Answer
The divergence stems from the fundamental difference between a **permissioned** enterprise blockchain (Hyperledger Fabric) and a **permissionless** public blockchain (Ethereum):

1. **Identity & Access Control Model**:
   - **Hyperledger Fabric (Permissioned)**: Operates among a known, vetted consortium of organizations. Participants must be explicitly authenticated and authorized before joining channels, endorsing transactions, or committing blocks. **X.509 digital certificates** (issued by trusted CAs and validated by MSPs) bind real-world organizational identities and roles (`admin`, `peer`, `orderer`, `client`) to public keys, enabling fine-grained access control, endorsement policies, and legal accountability.
   - **Ethereum (Permissionless)**: Open to anyone globally without registration or central gatekeepers. Identity is purely **pseudonymous**—anyone can freely generate an ECDSA key pair locally and derive a 160-bit address without any CA or X.509 certificate.

2. **Security Model & Sybil Resistance**:
   - **Fabric's Security Model**: Prevents **Sybil attacks** through **controlled membership (PKI/X.509 + MSP)** rather than economic competition. Since identities are strictly verified and restricted, Fabric does not need a native cryptocurrency or resource-heavy mining; it relies on **organizational trust assumptions** (honest majority of endorsers/orderers as defined by endorsement policies and Crash/Byzantine Fault Tolerant ordering) and real-world legal/reputational deterrence.
   - **Ethereum's Security Model**: Because anyone can create unlimited anonymous addresses, Ethereum cannot rely on identity checks to stop Sybil attacks. Instead, it uses **cryptoeconomic consensus** (**PoW** previously, now **PoS**). Security relies on the assumption that an attacker cannot economically afford to control a majority of computational power (>51% hash rate in PoW) or staked ETH (>51% / >1/3 stake in PoS, backed by **Slashing** penalties).

3. **Execution Architecture**:
   - Fabric uses **Execute-Order-Validate** where only designated identified endorsers execute chaincode (requiring X.509 certificates to verify who endorsed). Ethereum uses **Order-Execute** where every node independently re-executes all transactions deterministically, requiring no trust in any specific executor's identity.

#### 中文深度详解与踩分点剖析
- **10 分大题三大支柱结构**：
  1. **许可链 vs 非许可链的身份观**（Fabric 实名准入 + X.509 绑定组织/角色供 MSP 鉴权；Ethereum 开放匿名，本地生成 ECDSA 公私钥即地址）。
  2. **安全模型与防女巫攻击假设（题目明确点名要答！）**：
     - Fabric：靠 **PKI/X.509 准入门槛 + 背书策略 + 法律/商业声誉约束**（假设背书节点/排序节点按策略诚实）。
     - Ethereum：靠 **密码学经济激励（PoW 算力 / PoS 质押 + Slashing）**（假设攻击者无法控制全网 >51% 算力或质押）。
  3. **执行模型差异**：Fabric EOV 需验证特定背书者身份；Ethereum Order-Execute 全网重跑无需信任特定身份。

---

### Q19 [15 pts] ｜ 考点：Fabric MVCC 读写集版本校验计算（🔴 每年必考！）

#### 英文原题
In Fabric, consider the two following consecutive world states in the form `(key, version, value)`:
- $W_1$: `(k1, 1, 100), (k2, 1, 50), (k3, 1, 4), (k4, 1, 17), (k5, 1, 50)`
- $W_2$: `(k1, 2, 99), (k2, 1, 50), (k3, 1, 4), (k4, 1, 17), (k5, 1, 50)`

as well as the following transactions and resulting rw-sets, simulated on either of the two world states as indicated below:
- $T_1$ on $W_1 \to \text{Write}(k_3, 8), \text{Write}(k_2, 51)$
- $T_2$ on $W_1 \to \text{Read}(k_1), \text{Write}(k_3, 5)$
- $T_3$ on $W_2 \to \text{Write}(k_2, 60)$
- $T_4$ on $W_2 \to \text{Write}(k_1, 98), \text{Read}(k_1), \text{Read}(k_2)$
- $T_5$ on $W_2 \to \text{Write}(k_6, 1), \text{Read}(k_5)$

Assume that these transactions are ordered sequentially from $T_1$ to $T_5$. The current world state during validation is $W_2$. Can each transaction pass validation? Explain why or why not. [15 pts]

#### 中文翻译
在 Fabric 中，给定两个连续的世界状态 $W_1$ 和 $W_2$（格式为 `(key, version, value)`）以及在 $W_1$ 或 $W_2$ 上模拟产生的 5 笔交易读写集（$T_1$ 至 $T_5$）。假设交易按 $T_1 \to T_5$ 顺序排列，校验时的**当前世界状态为 $W_2$**。请逐一判断每笔交易能否通过校验，并解释原因。

#### English Model Answer
Initial current world state before validation is $W_2$: `(k1, 2, 99), (k2, 1, 50), (k3, 1, 4), (k4, 1, 17), (k5, 1, 50)`.

1. **$T_1$ (simulated on $W_1$) → PASS (Valid)**
   - **Reason**: $T_1$ has an **empty read-set** (blind writes only), so no version conflict can occur.
   - **State Update**: $k_3$ becomes `(k3, 2, 8)` and $k_2$ becomes `(k2, 2, 51)`.
2. **$T_2$ (simulated on $W_1$) → FAIL (Invalid)**
   - **Reason**: $T_2$ was simulated on $W_1$, so its read-set contains `(k1, version=1)`. However, in the current world state ($W_2$), $k_1$ already has `version=2` (`1 ≠ 2`), causing an MVCC read conflict.
   - **State Update**: None (rejected; $k_3$ remains `(k3, 2, 8)`).
3. **$T_3$ (simulated on $W_2$) → PASS (Valid)**
   - **Reason**: $T_3$ has an **empty read-set**, so it automatically passes MVCC validation.
   - **State Update**: $k_2$ is updated from version 2 to `(k2, 3, 60)`.
4. **$T_4$ (simulated on $W_2$) → FAIL (Invalid)**
   - **Reason**: $T_4$ was simulated on $W_2$, so its read-set contains `(k1, version=2)` and `(k2, version=1)`. While $k_1$ still has `version=2`, $k_2$ has been modified by $T_1$ and $T_3$ and is now at `version=3` (`1 ≠ 3`), causing an MVCC read conflict.
   - **State Update**: None.
5. **$T_5$ (simulated on $W_2$) → PASS (Valid)**
   - **Reason**: $T_5$ was simulated on $W_2$, so its read-set contains `(k5, version=1)`. $k_5$ has not been modified by any preceding valid transaction and is still at `version=1` (`1 == 1`).
   - **State Update**: New key $k_6$ is created as `(k6, 1, 1)`.

**Final World State**: `(k1, 2, 99), (k2, 3, 60), (k3, 2, 8), (k4, 1, 17), (k5, 1, 50), (k6, 1, 1)`.

#### 中文深度详解与踩分点剖析
| 交易 | 模拟快照 | Read Set (键, 版本) | 校验时当前版本 | 校验结果 | 原因 & 状态变更 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$T_1$** | $W_1$ | 空 | — | ✅ **PASS** | 无读集直接通过 → `k2:(2,51)`, `k3:(2,8)` |
| **$T_2$** | $W_1$ | `(k1, 1)` | `k1: 2` | ❌ **FAIL** | 读版本 `1 ≠ 2` 冲突 → 跳过不改状态 |
| **$T_3$** | $W_2$ | 空 | — | ✅ **PASS** | 无读集直接通过 → `k2:(3,60)` |
| **$T_4$** | $W_2$ | `(k1, 2), (k2, 1)` | `k1: 2`, `k2: 3` | ❌ **FAIL** | `k2` 已被 $T_1, T_3$ 改至 `v=3` (`1 ≠ 3`) → 跳过 |
| **$T_5$** | $W_2$ | `(k5, 1)` | `k5: 1` | ✅ **PASS** | `k5` 未被修改 (`1 == 1`) → 新增 `k6:(1,1)` |

> **易错坑提醒**：$T_4$ 写法是 `Write(k1, 98), Read(k1), Read(k2)`，注意 Fabric **不支持 Read-Your-Writes**，所以 `Read(k1)` 读到的依然是 $W_2$ 里的版本 2（且即使 $k_1$ 没冲突，$k_2$ 冲突也会导致整笔交易失败）。

---

### Q20 [15 pts] ｜ 考点：Fabric 供应链溯源案例批判性分析（🔴 必考分析方法！）

#### 英文原题
Similarly to the scenario in your course project, a jewelry company wants to develop a blockchain-based solution to track assets throughout their manufacturing stages. The company released the following statement to their customers:
> *"This technology for storing data securely and in a tamperproof manner will be used with the retailer's Diamond Jewelry products. This way, consumers will have transparent access to all available information about the route that the products in question have taken — from when diamonds were mined, polished, through to their shipment to stores, and setting on a jewelry."*

Assume that the solution is based on Hyperledger Fabric. From the point of view of the customer, how does this solution differ from a non-blockchain-based approach? Articulate your answer around the customer experience, guarantees provided to the customer, and trust assumptions. [15 pts]

#### 中文翻译
与课程项目场景类似，某珠宝公司计划开发基于区块链的资产追踪方案，追踪钻石从开采、打磨、运输到门店镶嵌的全流程，并向消费者宣传“消费者将透明获取不可篡改的全程溯源信息”。假设该方案基于 Hyperledger Fabric，请从**消费者视角**出发，围绕**客户体验（Customer Experience）**、**向客户提供的保障（Guarantees）**和**信任假设（Trust Assumptions）**三个方面，分析该方案与传统非区块链方案有何异同。

#### English Model Answer
From the end customer's perspective, a Hyperledger Fabric-based traceability solution actually differs **very little** in practical guarantees from a traditional centralized database, despite the marketing claims:

1. **Customer Experience**:
   - **Virtually identical to non-blockchain**: Consumers do not run Fabric peer nodes or query the ledger directly. They simply scan a QR code or enter a serial number on a web portal or mobile app hosted by the jewelry retailer.
   - The customer cannot independently tell whether the displayed provenance data actually comes from a Fabric blockchain or from a regular SQL database behind the retailer's website.

2. **Guarantees Provided to the Customer**:
   - **What it DOES guarantee (limited)**: Once data is recorded on the Fabric ledger, it is **tamper-evident and immutable** among the participating consortium organizations (miners, polishers, shippers, retailers), making retrospective alteration harder and improving inter-company auditing.
   - **What it DOES NOT guarantee**:
     - **Data authenticity at input (Garbage In, Garbage Out / Oracle Problem)**: Blockchain cannot verify whether the physical diamond truly came from an ethical mine before the data was entered.
     - **Physical-to-digital link integrity**: A dishonest seller can copy a legitimate QR code onto a counterfeit diamond, or swap a genuine diamond with a fake one while attaching the authentic digital record/token.

3. **Trust Assumptions**:
   - **Non-blockchain approach**: The customer must trust the jewelry company (central operator) not to falsify or alter the database.
   - **Fabric (permissioned) approach**: Because Fabric is a **private/consortium permissioned blockchain** not publicly readable/verifiable by consumers, the customer **still has to place substantial trust** in:
     1. **The retailer's frontend/gateway** (trusting that the website/app honestly displays real blockchain data rather than fake HTML);
     2. **The consortium participants & endorsement policy** (trusting that the organizations controlling the peers/CAs do not collude to enter false provenance data or rewrite/reconfigure the private network).
   - Thus, while Fabric reduces trust friction *between supply chain organizations*, it does **not** eliminate trust assumptions for the **end customer**.

#### 中文深度详解与踩分点剖析
- **这道题直接对应 Lecture 7 的 Carrefour 案例三问 + Lecture 8 实体防伪漏洞！** 老师最喜欢考这种“戳破区块链营销滤镜”的批判性思维题！
- 答题务必严格按题目指定的**三个小标题**分段展开（每段 5 分）：
  1. **Customer Experience**：普通顾客只扫 QR 码看官网/App，和传统网站体验一模一样，根本分辨不出后端是不是区块链。
  2. **Guarantees**：只能保证“上链后在联盟内部不可篡改”，但保证不了**源头录入造假（Garbage In, Garbage Out）**和**实物与二维码调包/复制**。
  3. **Trust Assumptions**：因为 Fabric 是私有/联盟许可链，消费者不是节点无法独立验证，因此依然必须信任**展示前端的零售商**以及**控制节点与背书策略的联盟成员没有合谋**。
