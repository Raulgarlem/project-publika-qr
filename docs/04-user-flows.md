# PublikaQR | User Flows & Navigation

**Issue:** PLN-04 · **Epic:** EPIC-00 — Project Planning · **Scope:** MVP

> From creating a digital catalog to sharing it through a QR code, each workflow should have a clear entry point, outcome, and recovery path.

## Contents

- [Navigation overview](#1-navigation-overview)
- [Frontend MVP workflows](#2-frontend-mvp-workflows)
- [Authentication](#3-authentication)
- [Project management](#4-project-management)
- [Publishing and sharing](#5-publishing-and-sharing)
- [Public catalog access](#6-public-catalog-access)
- [Navigation and recovery rules](#7-navigation-and-recovery-rules)
- [Acceptance criteria](#8-acceptance-criteria)

---

## 1. Navigation overview

The application has three navigation contexts: public creation tools, private project management, and published content.

```mermaid
flowchart TD
    HOME["Home /"]
    subgraph PUBLIC["Public creation tools"]
        ABOUT["About /about"]
        TEMPLATES["Templates /templates"]
        NEW["Local editor /editor/new"]
        QR["QR generator /qr-generator"]
    end
    subgraph AUTH["Authentication"]
        LOGIN["Sign in /signin"]
        SIGNUP["Sign up /signup"]
    end
    subgraph PRIVATE["Authenticated workspace"]
        DASH["Dashboard /dashboard"]
        EDIT["Project editor /editor/:id"]
    end
    subgraph PUBLISHED["Public read-only content"]
        CAT["Catalog /catalog/:slug"]
    end
    HOME --> ABOUT
    HOME --> TEMPLATES
    HOME --> QR
    TEMPLATES --> NEW
    HOME --> LOGIN
    LOGIN <--> SIGNUP
    LOGIN -->|"Successful sign-in"| DASH
    DASH --> TEMPLATES
    DASH --> EDIT
    NEW -->|"Save to account: sign in if needed"| LOGIN
    NEW -->|"Authenticated save"| EDIT
    EDIT -->|"Published link"| CAT
    CAT -.->|"Open from shared URL or QR"| CAT
```

### Route inventory

| Route | Access | Phase | Main purpose |
| :--- | :--- | :--- | :--- |
| `/` | 🌐 Public | Frontend | Discover PublikaQR and start creating |
| `/about` | 🌐 Public | Frontend | About the Author |
| `/templates` | 🌐 Public | Frontend | Select project type and template |
| `/editor/new` | 🌐 Public | Frontend | Create and preview a local project |
| `/qr-generator` | 🌐 Public | Frontend | Generate QR codes from URLs |
| `/signin` | 👤 Guest | Full Stack | Sign in |
| `/signup` | 👤 Guest | Full Stack | Register an account |
| `/dashboard` | 🔑 Authenticated | Full Stack | Manage owned projects |
| `/editor/:id` | 🛡️ Owner | Full Stack | Edit a persistent project |
| `/catalog/:slug` | 🌐 Public | Full Stack | Read published content |
| Unmatched route | 🌐 Public | Frontend (P1) | Not Found page |

> [!NOTE]
> Authentication, persistent storage, and publication features are introduced during the Full Stack phase. The Frontend MVP can be demonstrated without the custom backend.

### Header navigation

| Guest | Authenticated user |
| :--- | :--- |
| Home · Templates · QR Generator · About | Home · Templates · QR Generator · About |
| Sign In · Sign Up (Full Stack phase only) | My Projects · Log Out |

The published catalog page uses a simplified, read-only layout focused on the content rather than the editing tools.

---

## 2. Frontend MVP workflows

### UF-01 — Create and customize a local project

**Actor:** Guest or registered user · **Entry:** Home or Templates · **Outcome:** Local catalog or menu preview

```mermaid
flowchart TD
    A["Select Create Project"] --> B["Choose Catalog or Menu"]
    B --> C["Select compatible template"]
    C --> D["Open local editor"]
    D --> E["Enter project information"]
    E --> F["Add or edit products and categories"]
    F --> G["Customize colors and icons"]
    G --> H["Review live preview"]
    H --> I{"Change content?"}
    I -->|Yes| F
    I -->|No| J["Local project ready"]
```

The editor uses a shared base template for both catalogs and menus. Additional templates, image URLs, and local draft restoration are optional according to PLN-02.

| Interaction | Expected behavior |
| :--- | :--- |
| Change project information or colors | Reflect valid changes in the preview |
| Add, edit or remove a product | Update the product list and preview |
| Invalid required fields | Show field-level validation and prevent the invalid submission |
| No products | Display a useful empty state |
| Navigate away with unsaved changes | Warn the user before discarding changes |

Local drafts are not public catalogs. If P1 local persistence is implemented, the application may restore non-sensitive drafts on the same browser after a reload.

### UF-02 — Search and select an icon

**Actor:** Any user · **Entry:** Editor icon selector · **Outcome:** Selected icon in preview

```mermaid
flowchart TD
    A["Open icon selector"] --> B["Enter keyword and search"]
    B --> C["Display loading state"]
    C --> D["Request Iconify JSON data"]
    D --> E{"Response"}
    E -->|Success with results| F["Display icon grid"]
    E -->|No results| G["Display empty state"]
    E -->|Failure| H["Display error and retry option"]
    F --> I["Select icon"]
    F -->|"Load more"| C
    G --> B
    H -->|"Retry or change search"| B
    I --> J["Apply icon to design and preview"]
```

See [PLN-07 — Iconify API validation](07-iconify-api.md) for the API contract, live checks, collection licensing, and pending browser checks.

### UF-03 — Generate a QR code from an existing URL

**Actor:** Any user · **Entry:** QR Generator · **Outcome:** Downloadable QR image

```mermaid
flowchart TD
    A["Open QR Generator"] --> B["Enter HTTP or HTTPS URL"]
    B --> C{"Valid URL?"}
    C -->|No| D["Show validation message"]
    D --> B
    C -->|Yes| E["Generate QR code locally"]
    E --> F["Display QR preview"]
    F --> G["Download PNG"]
    F -. "Optional P1" .-> H["Download SVG"]
```

> [!IMPORTANT]
> A QR generated from a user-provided URL does not create or publish a catalog. The QR for a real PublikaQR project is introduced during the Full Stack MVP.

See [PLN-QR-01 — Local QR generation validation](qr-library-validation.md) for PNG round-trip results and the remaining browser and phone checks.

---

## 3. Authentication

### UF-04 — Register an account and sign in

**Actor:** Guest · **Phase:** Full Stack · **Outcome:** Authenticated session

```mermaid
flowchart TD
    A["Guest opens Sign In"] --> B{"Already registered?"}
    B -->|No| C["Open Sign Up"]
    C --> D["Submit registration form"]
    D --> E{"Registration successful?"}
    E -->|No| F["Display registration error"]
    F --> D
    E -->|Yes| G["Open Sign In"]
    B -->|Yes| G
    G --> H["Submit credentials"]
    H --> I{"Authentication successful?"}
    I -->|No| J["Display sign-in error"]
    J --> H
    I -->|Yes| K["Store token and load profile"]
    K --> L{"Valid pending destination?"}
    L -->|Yes| M["Return to intended in-app destination"]
    L -->|No| N["Open My Projects"]
```

If the user is trying to save an active local project, signing in should return them to the editor rather than discard their work. Only a valid internal destination may be used for redirection.

### UF-05 — Restore session, protect routes and log out

```mermaid
flowchart TD
    A["Open application"] --> B{"Stored token exists?"}
    B -->|No| C["Guest session"]
    B -->|Yes| D["Request current user profile"]
    D --> E{"Valid token?"}
    E -->|Yes| F["Authenticated session"]
    E -->|"401 invalid or expired"| G["Clear stored token"]
    G --> C
    E -->|"Network or server error"| X["Show error and allow retry"]
    X --> D
    C --> H{"Protected route requested?"}
    H -->|Yes| I["Redirect to Sign In"]
    H -->|No| J["Access public page"]
    F --> K["Access permitted resources"]
    K -->|"Log Out"| G
```

Ownership is still checked by the backend for every private project operation. An authenticated non-owner does not gain access to another user's project.

---

## 4. Project management

### UF-06 — Save and manage owned projects

**Actor:** Registered user or project owner · **Entry:** My Projects or local editor

```mermaid
flowchart TD
    A["Local editor or My Projects"] --> B{"New project?"}
    B -->|Yes| C["Configure project in local editor"]
    C --> D["Request Save to Account"]
    D --> E{"Authenticated?"}
    E -->|No| F["Sign in and return to editor"]
    F --> D
    E -->|Yes| G["Create private draft"]
    G --> H{"Save successful?"}
    H -->|No| I["Show error; preserve local work"]
    I --> D
    H -->|Yes| J["Open saved project editor"]
    B -->|No| K["Select owned project"]
    K --> L{"Owner access granted?"}
    L -->|No| M["Show access denied or not found"]
    L -->|Yes| J
    J --> N["Edit draft"]
    N --> O["Save changes"]
    O --> P{"Save successful?"}
    P -->|No| Q["Show error; keep edits for retry"]
    Q --> O
    P -->|Yes| R["Show confirmation"]
    R --> S["Continue editing or return to dashboard"]
```

### Delete a project

- The owner selects Delete and receives a confirmation prompt.
- Cancel returns to the current view without changing the project.
- Confirm sends the delete request.
- Success removes the project from the dashboard and disables public access.
- Failure keeps the project visible and displays an error.

> [!NOTE]
> Preserving active edits during an in-app sign-in or a failed save is a navigation design decision. Restoration after a browser reload is only required if the optional local draft persistence feature is implemented.

---

## 5. Publishing and sharing

### UF-07 — Publish, republish or unpublish

**Actor:** Project owner · **Entry:** Persistent project editor · **Outcome:** Controlled public visibility

```mermaid
flowchart TD
    A["Open owned project"] --> B["Edit and save valid private draft"]
    B --> C["Select Publish or Publish Changes"]
    C --> D{"Publication successful?"}
    D -->|No| E["Show error; preserve current publication state"]
    E --> C
    D -->|Yes| F["Create or replace published snapshot"]
    F --> G["Display public URL and project QR"]
    G --> H{"Next action"}
    H -->|Copy link or download QR| I["Share published project"]
    H -->|Edit content| B
    H -->|Unpublish| J["Confirm unpublication"]
    J -->|Cancel| G
    J -->|Confirm| K{"Unpublication successful?"}
    K -->|No| L["Show error; retain current visibility"]
    L --> G
    K -->|Yes| M["Disable public access; retain draft and slug"]
    M -->|"Publish again"| B
```

### Publishing rules

| Operation | Expected outcome |
| :--- | :--- |
| Save draft | Private draft changes; existing published snapshot remains unchanged |
| First publication | Create published snapshot and stable public URL |
| Republication | Replace published snapshot; retain existing public URL |
| Unpublication | Disable the public page without deleting the private draft |
| Publication failure | Do not claim success or change the displayed confirmed publication state |
| QR download | Encode the current project's stable public URL |

> [!TIP]
> The same QR code can remain on a printed menu or engraved plate after the owner republishes the project. It stops providing access while the project is unpublished.

> [!IMPORTANT]
> Real anonymous catalog access is conditional on confirmation from the TripleTen tutor (PLN-13). This workflow describes the intended product behavior, not an already approved or implemented feature.

---

## 6. Public catalog access

### UF-08 — Scan or open a published catalog

**Actor:** Guest or registered visitor · **Entry:** Public URL or QR code · **Outcome:** Read-only catalog or unavailable state

```mermaid
flowchart TD
    A["Scan QR or open shared link"] --> B["Request /catalog/:slug"]
    B --> C["Load published snapshot"]
    C --> D{"Public response"}
    D -->|Published project| E["Display read-only catalog"]
    D -->|Not found or unpublished| F["Display catalog unavailable"]
    D -->|Network or server error| G["Display error and retry"]
    G --> C
    E --> H["Browse content or use available contact links"]
    E --> I["Copy or share public URL"]
```

No registration or login is required for published content. Visitors cannot modify the project, access private draft data, or invoke owner-only actions through the public page.

---

## 7. Navigation and recovery rules

| Situation | Expected application behavior |
| :--- | :--- |
| Guest opens protected route | Redirect to Sign In with a safe internal return destination |
| Expired or invalid session | Clear invalid session and redirect if the requested page is protected |
| Profile retrieval fails due to network or server error | Display error and retry; do not falsely classify the token as invalid |
| Authenticated user opens another user's private project | Display access denied |
| Missing or deleted project | Display Not Found or unavailable state |
| Icon search returns no results | Display empty state and allow another search |
| External API fails | Display an error and offer retry without losing editor state |
| Form validation fails | Identify invalid fields and prevent invalid submission |
| Project save fails | Keep current edits and allow retry |
| User leaves with unsaved changes | Warn before discarding local changes |
| Public page is unavailable | Display a clear unavailable state, without private data |
| User refreshes a deployed valid route | Load the requested route rather than a hosting-level 404 |

### Responsive navigation

- On smaller screens, the header may collapse into a mobile menu.
- Editor controls and preview may be stacked or presented through tabs.
- All primary actions remain accessible from 320px screen width.
- Forms, dialogs, and menus maintain keyboard access and visible focus.

See [PLN-05 — Initial wireframes](05-wireframes.md) and [PLN-06 — Design system](06-design-system.md) for design progress and Figma references.

---

## 8. Acceptance criteria

### Frontend MVP

- [ ] Public pages and creation tools have clear navigation paths.
- [ ] A user can select a project type and template, edit content, and review the preview.
- [ ] Icon search includes loading, results, empty, and error paths.
- [ ] QR generation includes URL validation and PNG download.
- [ ] The local editor works without the custom backend.
- [ ] Navigation covers the About the Author page and valid route refreshes.

### Full Stack MVP

- [ ] Registration and sign-in flows include success and failure paths.
- [ ] Protected routes require authentication.
- [ ] Session restoration and logout behavior are defined.
- [ ] Only owners can access and manage private projects.
- [ ] Saving from the local editor includes the authentication transition if needed.
- [ ] Publication and unpublication flows preserve the private draft.
- [ ] Republished catalogs retain the same public URL.
- [ ] Anonymous catalog access includes read-only, unavailable, and error states.
- [ ] Failed save, delete, or publish operations do not falsely indicate success.

These criteria describe planned functionality and are not evidence of executed tests.

### Related documentation

- [Project Overview](01-product-overview.md) — PLN-01
- [MVP Scope and Requirements](02-mvp-scope.md) — PLN-02
- [User Roles and Permissions](03-user-roles-and-permissions.md) — PLN-03
- [Initial wireframes](05-wireframes.md) — PLN-05 (next)

