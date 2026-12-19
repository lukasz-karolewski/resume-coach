This is LLM agent powered app to help users edit their resumes/CVs. Below are the coding guidelines to follow when contributing to this project.

# tech stack

next 16
react 19
tailwind 4
vitest 4
better-auth
shadcn/ui

## TanStack/tRPC

when working with TanStack/tRPC get latest skills ONCE using `pnpm dlx @tanstack/intent@latest list` from the workspace root.

- If a listed skill matches the task, run `pnpm dlx @tanstack/intent@latest load <package>#<skill>` before changing files.
- Use the loaded `SKILL.md` guidance while making the change.
- Multiple matches: prefer the most specific local skill for the package or concern you are changing; load additional skills only when the task spans multiple packages or concerns.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# Local architecture patters: 

## Tech Docs

- Modals, dialogs `./docs/modals.md`
- Testing approach (assert behavior, not copy) `./docs/testing.md`
- Form validation: eager react-hook-form timing and schemas shared with tRPC `./docs/form-validation.md`
- Shared UI patterns `./docs/ui-patterns.md`
- Server error classification and user-facing message rules `./docs/errors.md`
- Data refresh mechanics `./docs/data-refresh.md`

# General

- always apply general coding best practices for the framework you're working with
- have a bias towards DRY (don't repeat yourself) principle
- write clean, readable, and maintainable code
- when you see code that can be improved, refactored, or simplified, do it.
- always write tests to check your work.
- when i report an issue make sure to first write a check, make sure it fails, then fix the issue and make sure the check passes.
- the app uses shadcn/ui as the primary frontend design system. prefer shadcn components, tokens, spacing, and composition patterns over bespoke primitives for all new UI work.
- when touching existing UI, align it with the shadcn visual language and replace custom controls with shadcn-style components where practical.
- exception: do not redesign the `/resume` path unless explicitly requested. keep resume editing screens on their current presentation for now and avoid changing them indirectly unless required for compatibility.
- when adding frontend building blocks, prefer composable shadcn-style primitives in `src/components/ui` instead of route-local one-off markup.

# Linting and Testing Guidelines

when you see lint/suspicious/noArrayIndexKey, sometimes it is justified to use array index as a key, but think twice before doing it. add a comment disabling check for this line and explaining why it is safe in this case.

always write unit tests for any new code you add or for any code you modify. Use vitest as the testing framework. run the tests using pnpm test.

never start a dev server yourself using pnpm dev, i will always have it started for you in auto-reload mode.

## Trust and verification

Work autonomously in this checkout. Read and edit project files, install project dependencies, format your changes and run tests. Preserve unrelated edits.

Commit and push only when requested. Get explicit approval before destructive operations, force pushes, production or credential changes, publishing releases or sharing private data externally.

Use `bin/hooks/setup-worktree.sh` for a fresh worktree. Run relevant tests and use `bin/hooks/check.sh --changed` for quick feedback. Git checks staged files at commit and runs `--fast` on push. Fix failures without bypassing checks. For sensitive changes, request [independent review](bin/hooks/README.md) with `bin/hooks/review.sh BASE`.
