# Strategy

## The failure mode

Coding agents most often fail not by writing wrong code, but by skipping verification: they edit, declare the job done, and move on without ever proving the fix. The loop breaks between the claim and the evidence. A one-line system-prompt rule can only help if it forces the evidence step back into the workflow.

## Why this line works

The line is written as an instruction, not advice. It names three concrete, checkable actions in sequence — execute the failing test, show its actual output, and point at the single change responsible for the new result — so there is no room for a vague "it should work now" claim. Each step produces something observable: a test run, a pasted log, a line reference. A reviewer (human or automated) can verify compliance at a glance.

## Why it pastes unchanged

The wording is self-contained and tool-agnostic: it does not assume a particular test runner, language, or project layout, so it drops into any system prompt or CLAUDE.md as-is. It is short enough to be remembered and acted on in the middle of a task, and specific enough that following it is a behavior, not a sentiment.

## Closing the loop

Claim → evidence → attribution. The claim is only accepted once the test output exists and the responsible line is identified, which ties the result to a cause instead of a guess. That is the loop a working engineer runs by habit, and the line makes it the agent's default too.
