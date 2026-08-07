<div align="center">
  <img src="https://capsule-render.vercel.app/api?type=waving&color=0984e3&height=150&section=header&text=evid-skill&fontSize=70&fontAlignY=35&fontColor=ffffff&animation=twinkling" width="100%" />

  <a href="https://git.io/typing-svg">
    <img src="https://readme-typing-svg.herokuapp.com?font=Fira+Code&weight=600&size=22&pause=1000&color=74B9FF&center=true&vCenter=true&width=600&lines=Zero-Shot+Skill+Orchestration;Automated+Context-Aware+Execution;Over+1%2C489%2B+Skills+Supported;Powered+by+Antigravity" alt="Typing SVG" />
  </a>
  
  <p>
    <img src="https://img.shields.io/badge/Status-Active-success?style=for-the-badge" alt="Status" />
    <img src="https://img.shields.io/badge/Ecosystem-Antigravity-blue?style=for-the-badge&logo=google" alt="Antigravity" />
    <img src="https://img.shields.io/badge/Skills_Supported-1489%2B-orange?style=for-the-badge" alt="Skills" />
    <img src="https://img.shields.io/badge/License-MIT-purple?style=for-the-badge" alt="License" />
  </p>
</div>

<br/>

> **evid-skill** transforms how you interact with your AI assistant. Stop guessing which skill to use. Just declare your goal, and let the orchestrator dynamically chain the perfect skills to execute your vision.

---

## ✨ Why evid-skill?

In a sprawling ecosystem with over **1,489+ specialized skills**, finding the exact tool for the job is a bottleneck. `evid-skill` introduces **Zero-Shot Skill Orchestration**:
- 🧠 **Context-Aware Inference**: Analyzes semantic intent to identify exactly what needs to be done.
- ⚡ **Dynamic Skill Chaining**: Automatically bundles independent skills (e.g., `react-patterns` + `seo-page` + `tailwind-patterns`) to build holistic solutions.
- 🛡️ **Autonomous Execution**: Reads necessary `SKILL.md` instructions on-the-fly and applies them without breaking your flow.
- 📊 **Transparent Reporting**: Delivers a crisp summary of every internal operation performed.

---

## 🛠️ How It Works

```mermaid
graph LR
    A[User Request] -->|`/evid-skill`| B(Context Engine)
    B --> C{Skill Inventory Scan}
    C -->|Matches| D[Skill 1: Frontend]
    C -->|Matches| E[Skill 2: Security]
    C -->|Matches| F[Skill 3: DevOps]
    D --> G[Autonomous Execution]
    E --> G
    F --> G
    G --> H[Final Output & Report]
    
    style A fill:#2d3436,stroke:#74b9ff,stroke-width:2px,color:#fff
    style B fill:#0984e3,stroke:#74b9ff,stroke-width:2px,color:#fff
    style C fill:#00b894,stroke:#55efc4,stroke-width:2px,color:#fff
    style G fill:#d63031,stroke:#ff7675,stroke-width:2px,color:#fff
```

---

## 🏗️ Enterprise Architecture

evid-skill is built as a complete plugin ecosystem, providing extreme extensibility:

```text
├── .antigravity-plugin/  # Plugin definitions
├── .antigravity/         # Core Antigravity overrides
├── agents/               # Autonomous agents (e.g., orchestrator-agent)
├── commands/             # Slash command definitions
├── contexts/             # Memory persistence and context hooks
├── examples/             # Real-world chaining scenarios
├── hooks/                # Pre/Post execution lifecycle hooks
├── mcp-configs/          # Model Context Protocol integrations
├── plugins/              # Sub-plugin architecture
├── rules/                # Orchestration heuristics and rulesets
├── scripts/              # Cross-platform setup scripts
├── skills/               # The core skill definitions
└── tests/                # Unit and integration test suites
```

---

## 🚀 Installation

Install globally to make `evid-skill` your default orchestrator across all workspaces.

```bash
# Clone directly into your Antigravity global config
git clone https://github.com/Eugenewijaya/evid-skill.git ~/.gemini/config/skills/evid-skill
```

---

## 💡 Usage Examples

Stop micromanaging. Start commanding.

### 🎨 Scenario A: Full-Stack Feature Request
**You:**
> `/evid-skill scaffold a Next.js landing page with dark mode, ensure Stripe is integrated, and make it WCAG compliant.`

**evid-skill (Internal Execution):**
1. Pulls `nextjs-app-router-patterns`
2. Pulls `stripe-integration`
3. Pulls `ui-a11y`
4. *Delivers the complete code in seconds.*

### 🐛 Scenario B: Emergency Debugging
**You:**
> `/evid-skill the production database is throwing connection timeouts, investigate the logs and propose a fix.`

**evid-skill (Internal Execution):**
1. Pulls `incident-responder`
2. Pulls `database-admin`
3. *Identifies the root cause and writes the patch.*

---

## 📚 Deep Dive

Want to understand the inner workings of our semantic matching engine? 
Check out the **[Usage & Architecture Documentation](docs/USAGE.md)**.

---

<div align="center">
  <sub>Hidup Jokoweee</sub>
</div>
