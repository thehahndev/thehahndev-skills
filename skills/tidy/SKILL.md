---
name: tidy
description: Archive my sessions in this repo that need nothing more from me.
disable-model-invocation: true
---

For each local session in this repo, read its last turn and check any PR or issue it names; archive it if nothing needs me.

Cloud sessions show only in ListAgents. From a local session you can't read their repo, transcript or state, and you can't archive them. So message each one, and open the message with this repo's GitHub name, for example "Tidy check for thehahndev/tuckabox only." Tell it:
- If it works in another repo, do nothing.
- If it works in this repo and nothing needs me, archive itself.
- If something needs me, end its turn with one line on what is pending. Replies from a cloud session don't reach my computer, so it leaves the line there instead of messaging back.

Run ListAgents again once they've had a few minutes. Tell me which sessions are still open, and say that any pending line sits in that session itself, which may belong to another repo.
