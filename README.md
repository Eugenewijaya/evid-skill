# 🌌 evid-skill for Antigravity

**evid-skill** is a powerful auto-skill orchestrator designed specifically for the **Google Antigravity** AI assistant. It eliminates the need for manual skill selection by automatically scanning, matching, and executing the best combination of skills from your 1,489+ available inventory based on your natural language prompt.

## ✨ Key Features

- **🧠 Auto-Skill Orchestration**: Never guess which skill to use again. Just type your task, and `evid-skill` will figure it out.
- **🔍 Deep Inventory Scanning**: Scans across local, global, and plugin skill directories to find the exact match for your intent.
- **🔗 Smart Skill Chaining**: Combines multiple skills synergistically to solve complex workflows without manual user intervention.
- **⚡ Zero-Config Execution**: Automatically reads the necessary `SKILL.md` files and applies their instructions on the fly.
- **📊 Execution Reports**: Provides a brief summary of the exact skills that were autonomously invoked behind the scenes.

## 🚀 Installation

You can install this skill globally for your Antigravity setup or locally within a specific workspace.

### Global Installation (Recommended)
Clone this repository directly into your Antigravity global config directory:
```bash
git clone https://github.com/YOUR_USERNAME/evid-skill.git ~/.gemini/config/skills/evid-skill
```

### Workspace-level Installation
If you only want this skill available in a specific project, clone it into your workspace's `.agents` folder:
```bash
cd your-workspace-directory
mkdir -p .agents/skills
git clone https://github.com/YOUR_USERNAME/evid-skill.git .agents/skills/evid-skill
```

After installation, the `/evid-skill` slash command will be immediately available in your next Antigravity session.

## 💡 Usage

Invoke the skill using the `/evid-skill` slash command followed by your request. You can also reference a previous message.

**Example 1: Complex Frontend Task**
> `/evid-skill create a complete landing page with React and Tailwind CSS, and make sure the SEO is optimized.`
> 
> *Behind the scenes, the orchestrator will automatically invoke `react-patterns`, `tailwind-patterns`, and `seo-page`.*

**Example 2: Fixing a Bug**
> `/evid-skill investigate the database connection timeout error in the logs.`
>
> *Behind the scenes, it might combine `error-detective`, `database-admin`, and `incident-responder`.*

## 📚 Documentation

For a deeper dive into how `evid-skill` analyzes context, performs smart matching, and executes skills, please check out the [Usage Documentation](docs/USAGE.md).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the [issues page](https://github.com/YOUR_USERNAME/evid-skill/issues).

## 📝 License

This project is licensed under the MIT License - see the LICENSE file for details.
