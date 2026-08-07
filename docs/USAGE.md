# 📖 evid-skill Usage Documentation

Welcome to the documentation for **evid-skill**. This guide will help you understand how the orchestrator works and how to get the most out of it within the Antigravity ecosystem.

## 🎯 What does it do?
With over 1,489+ skills available in a typical advanced Antigravity setup, finding the exact skill for a task can be overwhelming. `evid-skill` serves as a meta-skill. When invoked, it:
1. **Analyzes your prompt** to extract the core intent.
2. **Scans its internal knowledge base** of all available skills.
3. **Selects the best tools for the job**, often combining multiple skills.
4. **Executes the plan**, applying the guidelines from those skills dynamically.
5. **Reports back** with a summary of the skills it used.

## 🛠️ How to Invoke

You can trigger the skill by using the `/evid-skill` slash command.

### 1. Direct Command
Type the command followed by your detailed request:
```text
/evid-skill Please review the latest PR for security vulnerabilities, focusing on SQL injection and XSS patterns.
```
*Expected Behavior:* The AI will automatically pull in skills like `security-auditor`, `code-reviewer`, and `differential-review`.

### 2. Follow-up Command
If you just asked a question or hit a roadblock, you can just type `/evid-skill` to tell the AI to re-evaluate the current situation and apply the best skills automatically.
```text
/evid-skill fix the issue we just discussed
```

## 🧠 Behind the Scenes: The 5-Step Process

When `/evid-skill` is called, the AI strictly follows this internal protocol defined in its `SKILL.md`:

1. **Context Analysis**: Understands the core goal or problem.
2. **Inventory Scan**: Deeply searches through available local, global, and plugin skills.
3. **Smart Matching**: Selects the optimal combination of skills without manual intervention.
4. **Auto-Execution**: Loads the `SKILL.md` of the selected skills and applies their instructions directly to your task.
5. **Brief Report**: Summarizes which skills were automatically invoked and combined to complete the task.

## 🌟 Best Practices

- **Be Descriptive**: The more context you provide in your prompt, the better `evid-skill` can match it to niche, specialized skills.
- **Trust the Orchestrator**: You don't need to explicitly mention other skills; let `evid-skill` do the heavy lifting of finding the right ones.
- **Check the Report**: At the end of the AI's response, it will tell you which skills it used. You can use this to learn which specialized skills are available in your ecosystem.
