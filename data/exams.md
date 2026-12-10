# COMP5565 历年期末真题·考场极简满分版（中英文对照）

> **🎯 刷题优先级铁律（距开考冲刺必看）**：
> 1. **第一优先级（必背！）**：**2025/2026 Semester I** —— 与本届**同一位主考老师 Dr. LU Xing Ye 亲出**（闭卷 3 小时），权重最高！
> 2. **第二优先级（强化 Fabric 高分题）**：**2024/2025 & 2023/2024 Semester I** —— 重点抓 MVCC、EOV、背书策略、单 CA 攻击、安全模型对比与供应链案例。
>
> **✍️ 本版特色**：所有 **English Model Answer** 已精简为**考场可直接照抄的极简分点骨架**，彻底告别长篇小作文，每条就是 1 个踩分点！

---

## ⭐ 主考老师亲出卷（最高优先级）：2025/2026 Semester I（2025年12月13日 · 3小时 · Part B 70分）
> 原始文件：`20260928_44.pdf` ｜ 命题教师：**Dr. LU Xing Ye**

---

### Q16 [4 pts] ｜ 考点：Hyperledger Fabric 节点角色与职责（🔴 必考）

#### 英文原题
Please briefly describe the roles that Nodes can take on and their respective responsibilities in Hyperledger Fabric. [4 pts]

#### 中文翻译
请简述 Hyperledger Fabric 中节点可以承担的角色及其各自职责。

#### English Model Answer
Three logical roles in Fabric:
1. **Clients**: Submit transaction proposals to endorsers, collect required endorsements, and send endorsed transactions to the ordering service.
2. **Peers**: Maintain the ledger and world state, with two sub-roles:
   - **Endorsers**: Simulate chaincode and sign Read-Write Sets (rw-sets).
   - **Committers** (all peers): Validate endorsement policies & MVCC read versions, append blocks to the ledger, and apply valid writes to the world state.
3. **Orderers (OSN)**: Stateless; establish total order of transactions per channel via consensus, pack them into blocks, and broadcast to all peers.

#### 中文深度详解与踩分点剖析
- **4 分配分**：Client (1分) + Peer 拆出 Endorser & Committer (2分) + Orderer (1分)。

---

### Q17 [4 pts] ｜ 考点：许可链（Permissioned Blockchain）核心优势（🔴 必考）

#### 英文原题
Please briefly describe the properties/advantages provided by permissioned blockchain. [4 pts]

#### 中文翻译
请简述许可链（Permissioned Blockchain）的特性/优势。

#### English Model Answer
1. **Better performance & scalability**: Lightweight consensus (e.g., Raft/BFT) instead of heavy PoW.
2. **Controlled information sharing & privacy**: Only approved members join; channels isolate sensitive data.
3. **Deterministic behavior (no forking)**: Linear blockchain with immediate finality.
4. **Avoids greedy behavior**: No native cryptocurrency, block rewards, or transaction fees.

#### 中文深度详解与踩分点剖析
- **4 分直接对应 L6 Slide 9 四条原话**，每条 1 分，背 4 个加粗词组就行！

---

### Q18 [13 pts] ｜ 考点：Execute-Order-Validate 交易流与 Order-Execute 对比（🔴 必考大题！）

#### 英文原题
Order-Execute Architecture and Execute-order-validate Architecture [13 pts]
- **(a)** Please describe step-by-step the Flow of Hyperledger Fabric transactions (Execute-Order-Validate Architecture). [10 pts]
- **(b)** Please briefly describe three advantages of Execute-Order-Validate Architecture (compared with Order-Execute Architecture). [3 pts]

#### 中文翻译
Order-Execute 与 Execute-Order-Validate 架构（共 13 分）：
- **(a)** 分步描述 Fabric 的交易流程（EOV 架构）。[10分]
- **(b)** 简述 EOV 相比 Order-Execute 的三个优势。[3分]

#### English Model Answer
**(a) Flow of Fabric Transactions (EOV) [10 pts]**
1. **Propose (Execute)**: Client creates a signed transaction proposal (chaincode, args, client signature) and sends it to required endorsers.
2. **Simulate & Endorse (Execute)**: Endorsers verify identity, **simulate** chaincode on local world state (no ledger update), generate a **Read-Write Set (rw-set)**, sign it, and return it to the client.
3. **Collect & Submit (Order)**: Client checks that rw-sets match and satisfy the **endorsement policy**, then submits the endorsed transaction to the **Ordering Service**. *(Read-only queries stop here.)*
4. **Order & Broadcast (Order)**: Stateless **Orderers** establish a total order per channel via consensus, batch transactions into blocks, and broadcast blocks to **all peers**.
5. **Validate & Commit (Validate)**: Each committing peer checks: (i) **endorsement policy**, and (ii) **MVCC read-set versions** against current world state. Transactions are tagged **Valid** or **Invalid**. The whole block is appended to the immutable ledger, and **only Valid write-sets** update the world state (incrementing key versions).

**(b) Three Advantages of EOV over Order-Execute [3 pts]**
1. **Concurrent simulation & higher throughput**: Endorsers simulate in parallel; committers validate without re-executing chaincode.
2. **General-purpose languages & non-deterministic support**: Supports Go/Java/JS; non-deterministic mismatches are caught before committing (no forks).
3. **Chaincode confidentiality**: Chaincode is installed only on specific endorsers, hiding business logic from other peers.

#### 中文深度详解与踩分点剖析
- **(a) 10 分**：5 步每步 2 分（提案 → 模拟签 RW-set 不改账本 → 验背书发排序 → 无状态排序打包广播 → 验策略+验 MVCC 仅 Valid 改状态）。
- **(b) 3 分**：每条 1 分（高并发不重跑、通用语言+容忍非确定性、链码保密性；也可写 Pluggable consensus / Flexible trust model）。

---

### Q19 [12 pts] ｜ 考点：Bitcoin PoW 与 Ethereum PoS Beacon Chain 验证者生命周期（🔴 必考大题！）

#### 英文原题
Regarding Bitcoin and Ethereum, answer the following questions [12 pts]
- **(a)** What is the consensus mechanism used in Bitcoin? Briefly describe how it operates to select the next block proposer. [4 pts]
- **(b)** What is the consensus mechanism used in Ethereum? In detail, describe the lifecycle of a validator in Ethereum from how it enters, validates, and proposes blocks in the Beacon chain. [8 pts]

#### 中文翻译
关于比特币与以太坊（共 12 分）：
- **(a)** 比特币使用什么共识机制？简述如何选出下一个出块者。[4分]
- **(b)** 以太坊使用什么共识机制？详述验证者在信标链（Beacon Chain）中从入场、验证到出块的完整生命周期。[8分]

#### English Model Answer
**(a) Bitcoin Consensus [4 pts]**
- **Mechanism**: **Proof of Work (PoW)**.
- **Operation**: Miners pack transactions into a block and repeatedly compute **SHA-256** on the block header while changing the **Nonce** until `Hash(BlockHeader) < Target` (trial-and-error). The first miner to find a valid nonce proposes the block, broadcasts it for easy verification, and earns the block reward + fees.

**(b) Ethereum Consensus & Validator Lifecycle [8 pts]**
- **Mechanism**: **Proof of Stake (PoS)** on the **Beacon Chain**.
- **Lifecycle**:
  1. **Entry (`Unknown → Deposit Queue → Pending → Active`)**: Stake **32 ETH** + **BLS public key** to the **Deposit Contract** → wait in activation queue (~256 ETH/epoch, ~5 epochs / 32 min) to become **Active**.
  2. **Scheduling (`Slots & Epochs`)**: **1 Slot = 12s**, **1 Epoch = 32 slots (6.4 min)**. **RANDAO** ($R_n = r_n \oplus R_{n-1}$, using epoch $N$ for $N+2$) + **Shuffling** randomly assigns active validators to disjoint **Committees (≥128)** and picks 1 **Block Proposer** per slot (stake-weighted).
  3. **Proposing**: Selected proposer packs mempool transactions + `randao_reveal` into a block and broadcasts it.
  4. **Validating**: Committee members verify the block and sign **Attestations** (merged via **BLS signature aggregation** by aggregators). A block passes with a **2/3 stake-weighted majority**; **Finality** takes **2 epochs (~13 min)**. Honest validators earn `BaseReward`.
  5. **Exit / Slashing**: Submit voluntary exit (`Exit Queue → Exited`), OR if cheating (**Double Proposal / Double Vote / Surround Vote**), get **slashed** immediately (lose stake) and forced to exit in **~36 days**.

#### 中文深度详解与踩分点剖析
- **(a) 4 分**：PoW (1) + 改 Nonce 算 SHA-256 使 `Hash < Target` (2) + 先找到者出块领奖 (1)。
- **(b) 8 分**：PoS (1) + 5 步生命周期关键词：`32 ETH + BLS pubkey`、`Slot 12s / Epoch 32 slots`、`RANDAO + Shuffling + Committee(≥128)`、`Attestation + BLS aggregation + 2/3 stake + 2 epochs finality`、`Voluntary Exit vs Slashing (3种违规 + 36天)`。

---

### Q20 [3 pts] ｜ 考点：传统众筹痛点与区块链众筹优势（⚪ 去年出自 L4.0，今年 L4.0 已排除）

#### 英文原题
What are the drawbacks of traditional crowdfunding applications, and why do we use blockchain to build them? [3 pts]

#### 中文翻译
传统众筹应用有什么缺点？为什么用区块链构建？

#### English Model Answer
- **Drawbacks**: Donors must blindly trust the fundraiser (risk of fraud/no refund) or a centralized middleman platform (high fees, opaque control).
- **Why Blockchain**: A transparent, immutable **smart contract** holds funds automatically—releasing them to the fundraiser **only if** the goal is met before the deadline, otherwise allowing **anyone to trigger automatic refunds** to donors (trustless, no middleman).

#### 中文深度详解与踩分点剖析
- 今年 L4.0 已不考，15 秒扫一眼即可（痛点：必须信任筹款人/中介；优势：合约自动锁仓、达标放款、失败自动退款）。

---

### Q21 [16 pts] ｜ 考点：Fabric 证书类型、MSP 身份管理、两种 MSP 与信任链（🔴 必考大题！）

#### 英文原题
Please answer the following questions about the certificate and Membership Service Provider (MSP) in Hyperledger Fabric. [16 pts]
- **(a)** What are the two types of certificates used in Hyperledger Fabric? Who is responsible for issuing them? [4 pts]
- **(b)** How do MSP and certificates contribute to identity management and communication in the Fabric network? [6 pts]
- **(c)** What are the two types of MSPs in the Hyperledger Fabric network? [2 pts]
- **(d)** Briefly describe the chain of trust in certificate issuance. [4 pts]

#### 中文翻译
关于 Fabric 证书与 MSP（共 16 分）：
- **(a)** 两种证书类型及各自签发者？[4分]
- **(b)** MSP 和证书如何助力身份管理与安全通信？[6分]
- **(c)** 两种 MSP 类型？[2分]
- **(d)** 简述证书签发中的信任链（Chain of Trust）。[4分]

#### English Model Answer
**(a) Two Certificate Types & Issuers [4 pts]**
1. **Enrollment Certificates (`eCerts`)** — issued by **Enrollment CA (Org CA)** (roles: Admin, Peer, Orderer, Client).
2. **TLS Certificates** — issued by **TLS CA** (secures network communication).

**(b) Contribution to Identity Management & Communication [6 pts]**
- **Certificates**: X.509 certs bind identity, org unit (`OU`), and public key. **eCerts** sign & authenticate transactions/endorsements (non-repudiation); **TLS certs** encrypt and authenticate node-to-node communication (mutual TLS).
- **MSP**: Defines which CAs/orgs are trusted, validates certificates (checking **CRLs** for revoked certs), maps roles/permissions via **NodeOUs**, and supports fine-grained **ABAC**.

**(c) Two Types of MSPs [2 pts]**
1. **Local MSP**: Per node/client; stored locally with the node's **private signing key**; defines local admins.
2. **Channel MSP**: Shared in channel config via consensus; **no private keys**; validates cross-org identities & channel policies.

**(d) Chain of Trust [4 pts]**
- A pre-trusted **Root CA** signs certificates of **Intermediate CAs**, which in turn issue **end-entity certificates** (peers, clients, etc.).
- To verify a certificate, a node checks signatures bottom-up (End-Entity → Intermediate CA → Root CA) and checks the **CRL**; if all signatures are valid and unrevoked, trust is established transitively from the Root CA.

#### 中文深度详解与踩分点剖析
- **16 分超级送分大题**：(a) eCert←Enrollment CA、TLS←TLS CA；(b) 证书管“签名认证 + TLS 加密”、MSP 管“认受信任 CA + 查 CRL + NodeOUs 赋权 + ABAC”；(c) Local MSP vs Channel MSP；(d) Root CA → Intermediate CA → End-Entity 自底向上验签。

---

### Q22 [3 pts] ｜ 考点：以太坊代理合约部署与漏洞升级措施（🔴 必考）

#### 英文原题
In Ethereum, you are about to deploy a smart contract. In case a vulnerability is discovered later and the contract requires an upgrade, describe the measures to be taken when deploying the smart contract and later for upgrading. [3 pts]

#### 中文翻译
部署以太坊合约时，为防止日后发现漏洞需要升级，部署时和升级时分别应采取什么措施？

#### English Model Answer
- **When Deploying**:
  1. Use the **Proxy Pattern** (separate data in Proxy, logic in Implementation v1).
  2. Forward calls via Proxy's `fallback()` using **`delegatecall`**, use **EIP-1967** to prevent storage collisions, and protect upgrade rights (admin/multisig/DAO).
- **When Upgrading Later**:
  1. Deploy patched **Implementation v2** while **preserving v1's exact storage layout** (only append new variables).
  2. Authorized admin/DAO updates the Proxy's `implementation` address from v1 to v2 (address & state preserved).

#### 中文深度详解与踩分点剖析
- **3 分 3 点**：Proxy 分离数据与逻辑 (`delegatecall` + EIP-1967) → 部署兼容存储槽的新逻辑 v2 → 管理员改 Proxy 指向 v2。

---

### Q23 [11 pts] ｜ 考点：Fabric MVCC 读写集版本校验 + 最终世界状态（🔴 每年必考！）

#### 英文原题
In Fabric, consider the two following consecutive world states in the form `(key, version, value)`: [11 pts]
- $W_1$: `(k1, 1, 10), (k2, 1, 2), (k3, 1, 35), (k4, 1, 4), (k5, 1, 51)`
- $W_2$: `(k1, 2, 15), (k2, 1, 2), (k3, 1, 35), (k4, 2, 45), (k5, 1, 51)`

Transactions ordered $T_1 \to T_6$, **current world state is $W_2$**:
- $T_1$ on $W_1 \to \text{Write}(k_1, 12), \text{Write}(k_5, 55)$
- $T_2$ on $W_1 \to \text{Read}(k_3, 1), \text{Write}(k_3, 32)$
- $T_3$ on $W_1 \to \text{Read}(k_4, 1)$
- $T_4$ on $W_2 \to \text{Write}(k_4, 48)$
- $T_5$ on $W_2 \to \text{Read}(k_1, 2), \text{Read}(k_2, 1), \text{Write}(k_2, 25)$
- $T_6$ on $W_2 \to \text{Read}(k_4, 2), \text{Write}(k_5, 60)$

- **(a)** Briefly explain whether, for $T_1$ to $T_6$, each transaction can pass validation. [9 pts]
- **(b)** What is the final world state after validation? [2 pts]

#### 中文翻译
给定连续世界状态 $W_1, W_2$ 及 $T_1 \to T_6$，当前状态为 $W_2$。(a) 逐一说明能否通过校验 [9分]；(b) 最终世界状态是什么？[2分]

#### English Model Answer
**(a) Validation ($W_{\text{cur}}$ starts at $W_2$) [9 pts]**
1. **$T_1$ → PASS**: Empty read-set. Updates `(k1, 3, 12)` and `(k5, 2, 55)`.
2. **$T_2$ → PASS**: `Read(k3, 1)` matches current `k3` version `1`. Updates `(k3, 2, 32)`.
3. **$T_3$ → FAIL**: `Read(k4, 1)` ≠ current `k4` version `2` (MVCC conflict).
4. **$T_4$ → PASS**: Empty read-set. Updates `(k4, 3, 48)`.
5. **$T_5$ → FAIL**: `Read(k1, 2)` ≠ current `k1` version `3` (modified by $T_1$).
6. **$T_6$ → FAIL**: `Read(k4, 2)` ≠ current `k4` version `3` (modified by $T_4$).

**(b) Final World State [2 pts]**
`(k1, 3, 12), (k2, 1, 2), (k3, 2, 32), (k4, 3, 48), (k5, 2, 55)`

#### 中文深度详解与踩分点剖析
| 交易 | Read Set | 当前版本 | 结果 | 状态更新 |
| :--- | :--- | :--- | :--- | :--- |
| **$T_1$** | 空 | — | ✅ PASS | `k1:(3,12)`, `k5:(2,55)` |
| **$T_2$** | `(k3, 1)` | `k3: 1` | ✅ PASS | `k3:(2,32)` |
| **$T_3$** | `(k4, 1)` | `k4: 2` | ❌ FAIL | 跳过 |
| **$T_4$** | 空 | — | ✅ PASS | `k4:(3,48)` |
| **$T_5$** | `(k1, 2), (k2, 1)` | `k1: 3, k2: 1` | ❌ FAIL | 跳过 |
| **$T_6$** | `(k4, 2)` | `k4: 3` | ❌ FAIL | 跳过 |

---

### Q24 [4 pts] ｜ 考点：Hyperledger Fabric 实际应用（⚠️ 今年不考背诵 IBM Food Trust / Water Exchange）

#### 英文原题
Please list two real-world applications of Hyperledger Fabric and briefly introduce them. [4 pts]

#### 中文翻译
列举两个 Hyperledger Fabric 实际应用并简要介绍。

#### English Model Answer
1. **IBM Food Trust (e.g., Carrefour / Walmart)**: Shared permissioned ledger for food supply chain traceability—stores compliance docs & origin records, speeds up targeted food recalls, reduces fraud, and improves transparency.
2. **Cross-Border Shipping (IBM & Maersk / TradeLens)**: Digitizes and tracks global shipping containers and trade paperwork across trading partners and customs, cutting administrative costs and transit delays.

#### 中文深度详解与踩分点剖析
- ⚠️ 老师原话强调今年**不考背诵 IBM Food Trust 或 Water Exchange**，重在会用 **L8 决策树 + 13 项准则**分析新场景！

---

## 历年参考卷（Fabric 核心高频）：2024/2025 Semester I（2024年12月9日 · 2小时 · Part B 70分）
> 原始文件：`20250328_2_47.pdf` ｜ 命题教师：Dr. ZHOU Hao, Dr. DE CARNE DE CARNAVALET Xavier

---

### Q16 [18 pts] ｜ 考点：Fabric Execute-Order-Validate 完整流程（🔴 必考大题！）

#### 英文原题
Explain step-by-step the Execute-Order-Validate model for transactions in Fabric. [18 pts]

#### 中文翻译
分步解释 Fabric 的 Execute-Order-Validate 模型。

#### English Model Answer
**Phase 1: Execute (Simulation & Endorsement)**
1. **Proposal**: Client creates a signed transaction proposal (chaincode, args, client sig) and sends it to required endorsers.
2. **Simulate**: Each endorser verifies client identity/permissions via MSP and **simulates** chaincode on its local world state (**without updating the ledger**).
3. **Endorse**: Endorser produces a **Read-Write Set (rw-set)**, signs the response with its peer eCert, and returns it to the client.
4. **Collect**: Client checks that rw-sets match and satisfy the **endorsement policy**. *(Read-only queries stop here.)*

**Phase 2: Order (Consensus & Block Creation)**
5. **Broadcast**: Client packages proposal + rw-set + endorsements and submits it to the **Ordering Service (OSN)**.
6. **Total Order**: Stateless orderers (do not run chaincode or inspect payloads) establish a **total order** per channel via consensus (Raft/BFT) and batch transactions into blocks.
7. **Deliver**: Orderers broadcast blocks to **all committing peers** on the channel.

**Phase 3: Validate & Commit**
8. **Policy Check**: Each committing peer verifies endorsement signatures satisfy the **endorsement policy** (via Channel MSP).
9. **MVCC Check**: Peer checks every key version in the **read-set** matches the current local world state version; mismatches are marked **Invalid**.
10. **Commit**: Entire block (both Valid & Invalid txs) is appended to the immutable **blockchain log**; **only Valid write-sets** update the **world state** (incrementing versions).

#### 中文深度详解与踩分点剖析
- 与 2025/26 Q18(a) 同一考点，因占 18 分，按 **Execute (4步) / Order (3步) / Validate (3步)** 分条写清即可拿满！

---

### Q17 [12 pts] ｜ 考点：单背书节点恶意伪造写集漏洞分析（🔴 必考）

#### 英文原题
Consider a Fabric network and chaincode with an endorsement policy that simply requires a single endorser. Suppose this endorser maliciously produces the correct read set but introduces fabricated writes (i.e., inconsistent with the chaincode execution). Would such transaction eventually go into the blockchain? Can any peer detect this? If yes, what can be done against it? If not, which component prevents it? [12 pts]

#### 中文翻译
单背书节点策略下，该背书节点恶意给出正确读集但**伪造写集**。交易会上链吗？有 Peer 能检测吗？什么机制本应防止它？

#### English Model Answer
1. **Enters blockchain & updates world state?** **Yes** — it will be appended to the ledger **and** committed as **Valid**.
2. **Can any peer detect it?** **No**:
   - **Orderers** are stateless and never execute chaincode or inspect payloads.
   - **Committing peers** do **not re-execute chaincode** during validation; they only check (a) valid signature satisfying the single-endorser policy (passes), and (b) read-set versions matching world state (passes).
3. **What prevents it (Solution)?**
   - **Endorsement Policy**: Replace the single-endorser policy with a **multi-organization policy** (e.g., `AND('Org1.peer', 'Org2.peer')` or `OutOf(2, ...)`), requiring matching rw-sets signed by multiple independent organizations.
   - *(Post-facto)* The attacker's signature is permanently logged on-chain for audit/non-repudiation.

#### 中文深度详解与踩分点剖析
- **3 个结论必答对**：**Yes（会上链且 Valid）** → **No（Orderer/Committer 都不重跑链码）** → **靠多组织 Endorsement Policy 交叉比对 RW-set 防止**。

---

### Q18 [6 pts] ｜ 考点：Fabric 数据隐私与隔离（🔴 必考）

#### 英文原题
How can you ensure data privacy and isolation between different parts of the organizations in a Fabric network? [6 pts]

#### 中文翻译
如何确保 Fabric 网络中不同组织子集之间的数据隐私与隔离？

#### English Model Answer
1. **Channels (Primary)**: Create separate channels—each has its own isolated ledger, world state, chaincode, and access policy; non-member orgs cannot see its data.
2. **Private Data Collections (PDC)**: Within one channel, share sensitive plaintext peer-to-peer (via Gossip) only among authorized orgs, while storing only the **hash** on the channel ledger.
3. **Selective Chaincode Installation & ABAC**: Install chaincode only on designated endorsers to hide logic, and use certificate attributes (ABAC) for fine-grained access control.

#### 中文深度详解与踩分点剖析
- 6 分：Channels (3分) + PDC (2分) + 选择性安装/ABAC (1分)。

---

### Q19 [19 pts] ｜ 考点：Ethereum vs Fabric、PoW/PoS 与 eCert（🔴 必考）

#### 英文原题
Regarding the architectures of Ethereum and Fabric, answer the following questions. [19 pts]
- **(a)** How does Ethereum's approach to participant identity and network accessibility differ from permissioned blockchain architectures like Hyperledger Fabric? [6 pts]
- **(b)** What is the role of consensus mechanisms like Proof of Work (PoW) or Proof of Stake (PoS) in establishing trust in Ethereum. Clearly express how do they operate without identity verification. Give details for both PoW and PoS. [7 pts]
- **(c)** What is the purpose of eCerts in Hyperledger Fabric, and how do they contribute to identity management? [6 pts]

#### 中文翻译
- **(a)** 以太坊与 Fabric 在参与者身份和网络可访问性上有何不同？[6分]
- **(b)** PoW/PoS 在以太坊建立信任中的作用？如何在无身份验证下运行（详述 PoW 与 PoS）？[7分]
- **(c)** Fabric 中 `eCert` 的用途及对身份管理的贡献？[6分]

#### English Model Answer
**(a) Identity & Accessibility [6 pts]**
- **Accessibility**: Ethereum is **public & permissionless** (anyone can join, read, write, and validate). Fabric is **permissioned** (only authorized organizations can join the network/channels).
- **Identity**: Ethereum is **pseudonymous** (anyone locally generates an ECDSA key pair → 160-bit address, no CA). Fabric requires real-world **X.509 certificates** issued by CAs and validated by MSPs.

**(b) Role of PoW & PoS without Identity Verification [7 pts]**
- **Role**: Agree on a single ledger, prevent double-spending, and defeat **Sybil attacks** by tying block-proposing power to **scarce economic resources** instead of identities.
- **PoW**: Miners vary a **Nonce** to solve `SHA-256(BlockHeader) < Target`. Fake identities add zero hash power; attacking requires >51% network hash rate.
- **PoS**: Validators stake **32 ETH**; Beacon Chain uses **RANDAO + Shuffling** to pick proposers & committees (**2/3 stake-weighted majority**). Fake identities cost 32 ETH each, and cheating triggers **Slashing** (forfeiting stake).

**(c) Purpose of eCerts [6 pts]**
- **Purpose**: X.509 **Enrollment Certificates** issued by an **Enrollment CA** binding identity, org, role (`Admin/Peer/Orderer/Client`), and attributes to a public key.
- **Contribution**: (1) Signs & authenticates transactions/endorsements (non-repudiation); (2) Validated by **MSP** (via trusted CAs, **CRLs**, and **NodeOUs**) for role-based permissions; (3) Embeds attributes for chaincode **ABAC**.

#### 中文深度详解与踩分点剖析
- 极简得分结构：(a) 公有匿名 vs 许可实名；(b) 用稀缺资源防 Sybil（PoW 算力 + PoS 32 ETH 质押/Slashing）；(c) eCert = Enrollment CA 签发的 4 类角色 X.509 证书，管签名、MSP/NodeOUs/CRL 鉴权与 ABAC。

---

### Q20 [15 pts] ｜ 考点：Fabric MVCC 读写集版本校验计算（🔴 每年必考！）

#### 英文原题
World states `(key, version, value)`:
- $W_1$: `(k1, 1, 15), (k2, 1, 5), (k3, 1, 2), (k4, 1, 13), (k5, 1, 51)`
- $W_2$: `(k1, 2, 15), (k2, 1, 5), (k3, 1, 2), (k4, 1, 13), (k5, 1, 51)`

Ordered $T_1 \to T_5$, **current world state is $W_2$**:
- $T_1$ on $W_1 \to \text{Write}(k_3, 4), \text{Write}(k_2, 51)$
- $T_2$ on $W_1 \to \text{Read}(k_1), \text{Write}(k_3, 5)$
- $T_3$ on $W_2 \to \text{Write}(k_2, 60)$
- $T_4$ on $W_2 \to \text{Write}(k_1, 16), \text{Read}(k_1), \text{Read}(k_2)$
- $T_5$ on $W_2 \to \text{Write}(k_6, 1), \text{Read}(k_5)$

Can each transaction pass validation? Explain why or why not. [15 pts]

#### 中文翻译
给定 $W_1, W_2$ 及 $T_1 \to T_5$，当前状态为 $W_2$，判断每笔交易能否通过校验并说明理由。

#### English Model Answer
Starting from $W_2$: `(k1, 2, 15), (k2, 1, 5), (k3, 1, 2), (k4, 1, 13), (k5, 1, 51)`.
1. **$T_1$ → PASS**: Empty read-set. Updates `(k3, 2, 4)`, `(k2, 2, 51)`.
2. **$T_2$ → FAIL**: Simulated on $W_1$ → `Read(k1, 1)` ≠ current `k1` version `2` (even though value is still 15!).
3. **$T_3$ → PASS**: Empty read-set. Updates `(k2, 3, 60)`.
4. **$T_4$ → FAIL**: Simulated on $W_2$ → `Read(k2, 1)` ≠ current `k2` version `3` (modified by $T_1, T_3$).
5. **$T_5$ → PASS**: `Read(k5, 1)` matches current `k5` version `1`. Creates new key `(k6, 1, 1)`.

**Final World State**: `(k1, 2, 15), (k2, 3, 60), (k3, 2, 4), (k4, 1, 13), (k5, 1, 51), (k6, 1, 1)`.

#### 中文深度详解与踩分点剖析
| 交易 | 模拟快照 | Read Set | 当前版本 | 结果 | 状态更新 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$T_1$** | $W_1$ | 空 | — | ✅ PASS | `k2:(2,51)`, `k3:(2,4)` |
| **$T_2$** | $W_1$ | `(k1, 1)` | `k1: 2` | ❌ FAIL | 跳过（值同为 15 但版本不等！） |
| **$T_3$** | $W_2$ | 空 | — | ✅ PASS | `k2:(3,60)` |
| **$T_4$** | $W_2$ | `(k1, 2), (k2, 1)` | `k1: 2, k2: 3` | ❌ FAIL | 跳过 |
| **$T_5$** | $W_2$ | `(k5, 1)` | `k5: 1` | ✅ PASS | 新增 `k6:(1,1)` |


---

## 历年参考卷（拓扑/单CA/案例进阶）：2023/2024 Semester I（2023年12月13日 · 2小时 · Part B 74分）
> 原始文件：`20241111_44.pdf` ｜ 命题教师：Dr. DE CARNE DE CARNAVALET Xavier

---

### Q14 [16 pts + 2 bonus pts] ｜ 考点：Fabric 背书策略设计与拓扑单点故障（🔴 必考）

#### 英文原题
Consider a Fabric network that consists of three organizations: Org1, Org2, and Org3. Each organization hosts two peers, making a total of six peers in the network. The network also includes a neutral orderer organization (Org4) that hosts a single orderer node.
A chaincode has been installed and instantiated on all peers in the network. The endorsement policy for this chaincode is defined as follows: `AND('Org1.peer', 'Org2.peer')`.
Given this network topology and endorsement policy, identify and explain two potential performance/security issues that may arise during the execution of a transaction. Discuss the implications of these issues on the overall operation of the network and propose a solution to address each issue. [16 pts]
Bonus points if your solution convincingly addresses both issues simultaneously. [+2 pts]

#### 中文翻译
3 个组织（Org1、Org2、Org3，各 2 个 Peer）+ Org4 托管**单个** Orderer；链码背书策略为 `AND('Org1.peer', 'Org2.peer')`。指出 2 个潜在性能/安全问题、影响及解决方案（16分；一个方案同时解决两问题 +2分）。

#### English Model Answer
**Issue 1: Single Point of Failure (SPOF) & Load Bottleneck (Availability/Performance)**
- **Cause**: `AND('Org1.peer', 'Org2.peer')` strictly requires both Org1 and Org2; also Org4 runs only **1 orderer node**.
- **Implication**: If either Org1, Org2, or the single orderer goes offline, **all transactions stall** (even if Org3 is healthy). All endorsement load concentrates on Org1 & Org2 while Org3 sits idle.

**Issue 2: Trust Imbalance, Collusion & Censorship (Security)**
- **Cause**: Org3 is completely excluded from the endorsement policy.
- **Implication**: Org1 + Org2 can **collude** to endorse fraudulent transactions (Org3's committers must accept them); or Org1/Org2 alone can **censor** transactions by refusing to endorse.

**Unified Solution (Solves Both Simultaneously for +2 Bonus):**
1. **Change policy to `OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')`** (2-of-3):
   - Fixes availability & performance: tolerates 1 entire org going offline and balances endorsement load across all 3 orgs.
   - Fixes security: brings Org3 into governance, prevents unilateral censorship, and stops any fixed pair from holding exclusive control.
2. **Deploy a multi-node Ordering Service (Raft/BFT cluster)** across multiple nodes/orgs to eliminate the single orderer SPOF.

#### 中文深度详解与踩分点剖析
- **直接背 3 个词组**：问题 1 = `SPOF & load bottleneck`（`AND` 缺一不可 + 单 Orderer）；问题 2 = `Org3 excluded → collusion / censorship`；双赢解（+2 Bonus）= **`OutOf(2, 'Org1.peer', 'Org2.peer', 'Org3.peer')`** + **Multi-node Raft/BFT Orderer**。

---

### Q15 [4 pts] ｜ 考点：Fabric 背书节点“模拟执行”含义（🔴 必考）

#### 英文原题
Why do we say that endorsers in Fabric "simulate" the chaincode? [4 pts]

#### 中文翻译
为什么说 Fabric 中的背书节点是在“模拟（simulate）”执行链码？

#### English Model Answer
- Endorsers execute chaincode against their current local world state **without immediately modifying the ledger/world state**.
- They only output a signed **Read-Write Set (rw-set)**; actual state updates are deferred until after ordering and **MVCC / endorsement policy validation** pass at committing peers.

#### 中文深度详解与踩分点剖析
- **4 分 2 句**：① 不立即改账本；② 只产出签名的 RW-set，真正更新推迟到排序与校验通过之后。

---

### Q16 [10 pts] ｜ 考点：单 CA 托管的安全灾难与伪造背书攻击（🔴 必考）

#### 英文原题
Further to Question 14, suppose that it was decided the Fabric network would use a single eCert CA hosted by Org1. Consider the original endorsement policy given in that Question. Describe in detail how a rogue employee at Org1 who is able to compromise the CA server would be able to get any transaction of his choice into the blockchain. [10 pts]

#### 中文翻译
承接第 14 题，若全网共用由 Org1 托管的单一 eCert CA（策略仍为 `AND('Org1.peer', 'Org2.peer')`），攻破该 CA 的 Org1 内鬼如何把任意交易写入区块链？

#### English Model Answer
Because all MSPs trust this single CA, the attacker compromises the **CA's private signing key** and executes 5 steps:
1. **Forge Certificates**: Issue valid fake X.509 eCerts (and private keys) for a **Client**, an **`Org1.peer`**, and an **`Org2.peer`**.
2. **Craft Fake RW-Set**: Build any arbitrary Write-Set paired with valid current read versions (or an empty Read-Set) so MVCC will pass.
3. **Self-Endorse**: Sign the fake response using the forged `Org1.peer` and `Org2.peer` private keys, satisfying `AND('Org1.peer', 'Org2.peer')` without contacting honest peers.
4. **Submit to Orderer**: Broadcast the self-endorsed transaction to Org4's stateless orderer, which packs it into a block without checking content.
5. **Pass Validation & Commit**: Committing peers verify (a) valid signatures from the trusted CA (passes, not in CRL), and (b) MVCC versions (passes). Since committers **do not re-execute chaincode**, the fraudulent transaction commits as **Valid**.

#### 中文深度详解与踩分点剖析
- **5 步攻击链每步 2 分**：偷 CA 私钥 → 伪造 Org1/Org2 Peer 证书 → 自造 Write-Set + 合法/空 Read-Set 并自签背书 → 发无状态 Orderer → Committer 不重跑链码直接判 Valid 入账！

---

### Q17 [4 pts] ｜ 考点：Fabric 数据隐私与隔离机制（🔴 必考）

#### 英文原题
How can you ensure data privacy and isolation between different parts of the organizations in a Fabric network? [4 pts]

#### 中文翻译
如何在 Fabric 网络中确保不同组织子集之间的数据隐私与隔离？

#### English Model Answer
1. **Channels**: Separate channels maintain isolated ledgers, world states, chaincodes, and access policies; unauthorized orgs cannot view channel data.
2. **Private Data Collections (PDC)**: Share sensitive plaintext peer-to-peer (Gossip) among authorized orgs inside a channel, storing only the **hash** on the channel ledger.
3. **Selective Chaincode Installation & ABAC**: Install chaincode only on designated endorsers and restrict access via certificate attributes.

#### 中文深度详解与踩分点剖析
- 4 分写清 **Channels** + **PDC** + **选择性安装/ABAC** 稳拿满分。

---

### Q18 [10 pts] ｜ 考点：Fabric vs Ethereum 身份证书与安全架构对比（🔴 必考）

#### 英文原题
Why does Fabric require the use of X.509 certificates for its operations while Ethereum does not? Discuss the fundamental differences in the architecture and security models (i.e., how does the platform stay secure and under which assumption) of both platforms that lead to this divergence. [10 pts]

#### 中文翻译
为什么 Fabric 需要 X.509 证书而以太坊不需要？从架构和安全模型（如何保安全及基于什么假设）的根本差异论述。

#### English Model Answer
1. **Identity & Access (Permissioned vs. Permissionless)**:
   - **Fabric (Permissioned)**: Known organizations; requires **X.509 certificates** (via CA + MSP) to bind real-world identity and roles (`peer/orderer/admin/client`) for access control, endorsement policies, and accountability.
   - **Ethereum (Permissionless)**: Open & **pseudonymous**; anyone locally generates an ECDSA key pair (160-bit address) with no CA needed.
2. **Security Model & Sybil Resistance (Assumptions)**:
   - **Fabric**: Defeats **Sybil attacks** via **controlled membership (PKI/MSP)**; assumes an honest majority of identified endorsers/orderers (under endorsement policies & BFT/Raft) backed by legal/reputational accountability — no cryptocurrency needed.
   - **Ethereum**: Defeats **Sybil attacks** via **cryptoeconomic cost** (PoW hash power / PoS 32 ETH stake + **Slashing**); assumes no attacker controls >51% hash power or >51% (or >1/3) staked ETH.
3. **Execution Model**:
   - Fabric (**Execute-Order-Validate**) relies on identified endorsers (needs X.509 to verify who signed); Ethereum (**Order-Execute**) re-executes every transaction on all nodes deterministically without trusting any specific identity.

#### 中文深度详解与踩分点剖析
- **10 分 3 点**：① 身份准入（许可 X.509 vs 公有匿名）；② 防 Sybil 安全假设（PKI+组织信任 vs PoW/PoS 经济成本+Slashing）；③ 执行模型（EOV 需验特定背书者身份 vs Order-Execute 全网重跑）。

---

### Q19 [15 pts] ｜ 考点：Fabric MVCC 读写集版本校验计算（🔴 每年必考！）

#### 英文原题
World states `(key, version, value)`:
- $W_1$: `(k1, 1, 100), (k2, 1, 50), (k3, 1, 4), (k4, 1, 17), (k5, 1, 50)`
- $W_2$: `(k1, 2, 99), (k2, 1, 50), (k3, 1, 4), (k4, 1, 17), (k5, 1, 50)`

Ordered $T_1 \to T_5$, **current world state is $W_2$**:
- $T_1$ on $W_1 \to \text{Write}(k_3, 8), \text{Write}(k_2, 51)$
- $T_2$ on $W_1 \to \text{Read}(k_1), \text{Write}(k_3, 5)$
- $T_3$ on $W_2 \to \text{Write}(k_2, 60)$
- $T_4$ on $W_2 \to \text{Write}(k_1, 98), \text{Read}(k_1), \text{Read}(k_2)$
- $T_5$ on $W_2 \to \text{Write}(k_6, 1), \text{Read}(k_5)$

Can each transaction pass validation? Explain why or why not. [15 pts]

#### 中文翻译
给定 $W_1, W_2$ 及 $T_1 \to T_5$，当前状态为 $W_2$，判断每笔交易能否通过校验并说明理由。

#### English Model Answer
Starting from $W_2$: `(k1, 2, 99), (k2, 1, 50), (k3, 1, 4), (k4, 1, 17), (k5, 1, 50)`.
1. **$T_1$ → PASS**: Empty read-set. Updates `(k3, 2, 8)`, `(k2, 2, 51)`.
2. **$T_2$ → FAIL**: Simulated on $W_1$ → `Read(k1, 1)` ≠ current `k1` version `2`.
3. **$T_3$ → PASS**: Empty read-set. Updates `(k2, 3, 60)`.
4. **$T_4$ → FAIL**: Simulated on $W_2$ → `Read(k2, 1)` ≠ current `k2` version `3` (modified by $T_1, T_3$).
5. **$T_5$ → PASS**: `Read(k5, 1)` matches current `k5` version `1`. Creates new key `(k6, 1, 1)`.

**Final World State**: `(k1, 2, 99), (k2, 3, 60), (k3, 2, 8), (k4, 1, 17), (k5, 1, 50), (k6, 1, 1)`.

#### 中文深度详解与踩分点剖析
| 交易 | 模拟快照 | Read Set | 当前版本 | 结果 | 状态更新 |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **$T_1$** | $W_1$ | 空 | — | ✅ PASS | `k2:(2,51)`, `k3:(2,8)` |
| **$T_2$** | $W_1$ | `(k1, 1)` | `k1: 2` | ❌ FAIL | 跳过 |
| **$T_3$** | $W_2$ | 空 | — | ✅ PASS | `k2:(3,60)` |
| **$T_4$** | $W_2$ | `(k1, 2), (k2, 1)` | `k1: 2, k2: 3` | ❌ FAIL | 跳过（不支持 Read-Your-Writes） |
| **$T_5$** | $W_2$ | `(k5, 1)` | `k5: 1` | ✅ PASS | 新增 `k6:(1,1)` |

---

### Q20 [15 pts] ｜ 考点：Fabric 供应链溯源案例批判性分析（🔴 必考分析方法！）

#### 英文原题
A jewelry company uses Hyperledger Fabric to track diamonds from mining to retail and claims *"consumers will have transparent access to tamperproof information about the route products have taken"*. From the **point of view of the customer**, how does this solution differ from a non-blockchain-based approach? Articulate around **customer experience**, **guarantees provided to the customer**, and **trust assumptions**. [15 pts]

#### 中文翻译
某珠宝公司用 Fabric 追踪钻石全流程并宣传“透明防篡改”。从**消费者视角**出发，围绕**客户体验**、**提供的保障**、**信任假设**三个维度，分析与非区块链方案有何不同。

#### English Model Answer
From the customer's perspective, it differs **very little** from a centralized database:
1. **Customer Experience [5 pts]**:
   - Virtually identical: customers do not run Fabric nodes; they simply scan a QR code on the retailer's website/app and **cannot tell** whether data comes from Fabric or a normal SQL database.
2. **Guarantees Provided [5 pts]**:
   - **Guarantees**: Once recorded on Fabric, data is **immutable / tamper-evident** among consortium organizations (better B2B auditing).
   - **Does NOT guarantee**: (a) **Input authenticity** (*Garbage In, Garbage Out* — blockchain cannot verify if a diamond was truly ethically mined before entry); (b) **Physical-to-digital link** (dishonest sellers can copy QR codes onto fake diamonds or swap real/fake items).
3. **Trust Assumptions [5 pts]**:
   - Because Fabric is a **private permissioned blockchain** (not publicly verifiable by customers), the customer **still must trust**: (a) the **retailer's frontend/app** not to display fabricated HTML, and (b) the **consortium organizations** not to collude in recording false data.

#### 中文深度详解与踩分点剖析
- **15 分严丝合缝 3 块（每块 5 分）**：① 体验一模一样（扫 QR 码看官网，分不清后端）；② 只保“上链后不可改”，不保 **Garbage In Garbage Out** 和 **QR 码复制/调包**；③ 许可链顾客不是节点，仍须信任**零售商前端**与**联盟成员不合谋**！
