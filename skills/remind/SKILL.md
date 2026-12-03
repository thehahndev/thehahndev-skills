---
name: remind
description: Put everything this session leaves me to do or check later in Todoist or its repo's issues.
disable-model-invocation: true
evals-waiver: "Waived by Roan on 02-DEC-2026: a short skill that only he types. Any later baseline is confirmatory."
---

For each thing this session leaves me to do or check later, decide whether it has a due date. Add each dated thing to my Todoist Inbox as a task labelled `claude`, due on that date. Put the repo's name in the task name, and its local path above a ready-to-paste prompt that a fresh session there can run without this one. File each thing with no date as an issue in its repo. Skip anything already in Todoist or already filed. If nothing is left for me, say so.
