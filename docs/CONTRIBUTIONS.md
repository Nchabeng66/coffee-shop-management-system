# Group contributions and GitHub workflow

> The responsibilities below are assignments, not evidence of completed work. Record each member's actual contribution, branch, pull request, and reviewer in the log after the work is done.

## Team

| Member | Assigned responsibility |
|---|---|
| Andrias Nchabeng | Group lead; coordinate integration, deployment, and final end-to-end demonstration |
| Moseli Motopi | Review backend API validation and add focused API tests for real edge cases |
| Ts'epo Nthlane | Verify Redis records and persistence after a backend restart; document the results |
| Paballo Nkone | Test the customer menu, cart, and checkout on mobile; fix any issues found |
| Monyane Ntlama | Test staff login, menu management, and order-status workflow; fix any issues found |
| Mahlape Ntoko | Verify and improve installation, API, and deployment documentation |
| Malefu Motlalehi | Test the dashboard summaries and prepare demonstration screenshots and evidence |

## Contribution log

| Member | Feature / task | Branch | Pull request | Reviewed by |
|---|---|---|---|---|
| Andrias Nchabeng | | | | |
| Moseli Motopi | | | | |
| Ts'epo Nthlane | | | | |
| Paballo Nkone | | | | |
| Monyane Ntlama | | | | |
| Mahlape Ntoko | | | | |
| Malefu Motlalehi | | | | |

## Branch strategy

```
main        ← only tested, working code (what is deployed)
 └─ develop ← features are merged here first
     ├─ feature/backend
     ├─ feature/database
     ├─ feature/auth
     ├─ feature/frontend
     ├─ feature/dashboard
     └─ feature/testing
```

**Rules**
1. Never commit directly to `main`. Protect it in GitHub → Settings → Branches (require a pull request).
2. Create a branch from `develop` for each feature: `git switch develop && git pull && git switch -c feature/cart`.
3. Commit small, meaningful steps.
4. Open a pull request into `develop`; another member reviews and approves it.
5. When `develop` is tested, open a pull request `develop → main` and deploy.

## Commit messages

Use the format `type: what changed`:

```
feat: add menu item validation
feat: calculate order totals on the server
feat: add order tracking page
fix: reject quantities above 20
fix: handle unavailable menu items at checkout
test: add status transition tests
docs: add Redis persistence guide
style: improve mobile order table
refactor: move cart check into a hook
```

Avoid messages like `update`, `stuff`, `final`, `changes`.

## Resolving merge conflicts

1. `git switch feature/x && git pull origin develop`
2. Open the files marked as conflicted, keep the correct code, remove the `<<<<<<<`, `=======`, `>>>>>>>` markers.
3. Run the tests (`npm test`) and the app.
4. `git add . && git commit -m "fix: resolve merge conflict with develop"` and push.
