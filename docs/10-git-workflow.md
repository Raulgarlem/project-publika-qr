# PublikaQR | Git workflow and naming conventions

**Issue:** [PLN-10](https://github.com/Raulgarlem/project-publika-qr/issues/11)

## Branches and review

| Branch | Base | Purpose |
| --- | --- | --- |
| `main` | — | Reviewed project history and accepted submissions |
| `stage-frontend` | `main` | Integrate frontend work for the Stage 1 submission |
| `stage-backend` | Frontend submission snapshot | Integrate backend, authorization, and frontend integration for Stage 2 |
| `<type>/<issue-id>-<short-description>` | Relevant stage branch, or `main` for planning docs | Make one focused change |

Use lowercase kebab-case for work branches. The ID is the backlog code in lowercase. Examples are `docs/pln-10-git-workflow` and `feat/fe-01-project-setup`. Use `feat`, `fix`, `docs`, `refactor`, `test`, or `chore` as appropriate.

1. Update the base branch and create a work branch for the issue.
2. Make focused commits and run the checks relevant to the change.
3. Open a pull request into the branch that integrates the work. For planning documentation, target `main`.
4. Merge approved work, record evidence in the issue, and remove the work branch when it is no longer needed.

Submit one Stage 1 review PR from `stage-frontend` to `main` after completing Stage 1.2. For the full-stack track, create `stage-backend` from the submitted frontend commit and work there while the frontend is reviewed. After Stage 1 is accepted, merge the approved frontend changes into `stage-backend` and verify the integration. Submit the Stage 2 review PR from `stage-backend` to `main` after Stage 2.2. Keep the two submissions separate.

## Commits

Use `<type>(<scope>): <short imperative description>`. The scope is optional when the affected area is clear. Examples:

- `docs(planning): define Git workflow`
- `feat(qr): add PNG download`
- `fix(editor): preserve draft on save failure`

Each commit should represent one coherent change. Keep credentials, generated build output, and local environment settings out of commits.

## Pull requests

Use a title such as `[PLN-10] Define Git workflow and naming conventions`. In the body, link the issue, summarize what changed, and record the checks actually run. Add screenshots for visible UI changes. Item status moves to **Done** once its acceptance criteria have evidence and the applicable review is complete. Use `Refs #11` to link work in progress and `Closes #11` on a PR that completes the issue when merged into the default branch.
