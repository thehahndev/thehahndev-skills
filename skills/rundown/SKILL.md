---
name: "rundown"
description: "Rundown of a PR: what it does and what needs my eye or a decision."
argument-hint: "[pr-number]"
disable-model-invocation: true
---

Give me the rundown on the PR I name, or this branch's PR if I name none. Assume I won't read the diff. A few lines on what it does, then only what needs my eye or a decision, with file and line. Decisions go through AskUserQuestion, your recommendation first with one line of why. If nothing needs me, say so.
