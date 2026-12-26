# PublikaQR | User Roles & Permissions

**Issue:** PLN-03 · **Epic:** EPIC-00 — Project Planning · **Scope:** MVP

> Protect private projects, give owners control over their content, and let visitors discover published catalogs without an account.

## Contents

- [User types](#1-user-types)
- [Permissions matrix](#2-permissions-matrix)
- [Project publishing lifecycle](#3-project-publishing-lifecycle)
- [Access control](#4-access-control)
- [Frontend and API routes](#5-frontend-and-api-routes)
- [HTTP responses](#6-http-responses)
- [Acceptance criteria](#7-acceptance-criteria)
- [Out of scope](#8-out-of-scope)

---

## 1. User types

| 👤 Guest | 🔑 Registered User | 🛡️ Project Owner |
| :--- | :--- | :--- |
| No active session | Authenticated account | Authenticated user who owns the requested project |
| Browse, preview, scan and share | Create and manage personal projects | Edit, publish, unpublish and delete owned projects |
| No private server-side data | Personal dashboard and account | Exclusive management rights over that specific project |

### Ownership is resource-specific

```mermaid
flowchart LR
    A["User A"] -->|"Owns · read/write"| P1["Project A"]
    B["User B"] -->|"Owns · read/write"| P2["Project B"]
    A -. "Published only · read" .-> P2
    B -. "Published only · read" .-> P1
    G["Guest"] -. "Published only · read" .-> P1
    G -. "Published only · read" .-> P2
```

> [!IMPORTANT]
> Project Owner is not a global role assigned to an account. Ownership is evaluated separately for each requested project. An authenticated user may own one project and be a non-owner of another.

### What each user can do

- **Guest:** browse public pages and templates, use the local editor, search and select icons, generate and download QR codes from URLs, view and share published content, register or log in.
- **Registered User:** use public features, access the personal dashboard and account information, create and retrieve owned projects, and log out.
- **Project Owner:** access and edit private drafts, manage products and project appearance, save changes, publish or republish, unpublish, obtain public links and integrated project QR codes, and delete the owned project.

The local editor is available in the Frontend MVP. Saving projects to an account requires authentication and the Full Stack MVP.

---

## 2. Permissions matrix

**Legend:** ✅ Allowed · — Not allowed

Permissions in the last two columns are evaluated relative to the requested project.

### Public tools and account access

| Permission | Guest | Non-owner | Owner |
| :--- | :---: | :---: | :---: |
| Access Home and About pages | ✅ | ✅ | ✅ |
| Browse templates | ✅ | ✅ | ✅ |
| Search and select icons | ✅ | ✅ | ✅ |
| Use local editor | ✅ | ✅ | ✅ |
| Generate QR from a URL | ✅ | ✅ | ✅ |
| Download QR codes | ✅ | ✅ | ✅ |
| Register or log in | ✅ | — | — |
| Log out | — | ✅ | ✅ |
| Access own dashboard and profile | — | ✅ | ✅ |
| Create persistent projects | — | ✅ | ✅ |

### Project-level permissions

| Permission | Guest | Non-owner | Owner |
| :--- | :---: | :---: | :---: |
| View a published project | ✅ | ✅ | ✅ |
| Share a published project | ✅ | ✅ | ✅ |
| View requested private draft | — | — | ✅ |
| Edit requested project | — | — | ✅ |
| Manage requested project's products | — | — | ✅ |
| Save changes to requested project | — | — | ✅ |
| Publish or republish | — | — | ✅ |
| Unpublish | — | — | ✅ |
| Generate project QR from dashboard | — | — | ✅ |
| Delete requested project | — | — | ✅ |

> [!NOTE]
> A visitor may still use the general QR generator to encode any valid supported public URL. The owner-only permission above applies to the integrated project-sharing controls in the dashboard.

---

## 3. Project publishing lifecycle

```mermaid
stateDiagram-v2
    [*] --> Draft: Create project
    Draft --> Published: Publish snapshot
    Draft --> Draft: Save private changes
    Published --> Published: Edit private draft
    Published --> Published: Republish snapshot
    Published --> Draft: Unpublish
    Draft --> [*]: Delete project
    Published --> [*]: Delete project
```

| State | Owner | Visitors |
| :--- | :--- | :--- |
| 🔒 **Draft** | Manage private draft | No access |
| 🌐 **Published** | Manage draft and published snapshot | Read-only access to published snapshot |

New projects start in Draft state. Unpublishing removes public access without deleting the private draft. Deletion removes access to the project, including its published content.

### Private changes vs. public content

```mermaid
flowchart TD
    O["Project owner"] --> ED["Edit private draft"]
    ED --> D["Private draft"]
    D -->|"Publish / republish"| S["Published snapshot"]
    S --> U["Stable public URL"]
    U --> Q["QR code"]
    V["Visitor"] -->|"Read only"| U
    D -. "Changes remain private until publication" .-> D
    S -->|"Unpublish"| X["Public access disabled"]
```

| Event | Private draft | Published snapshot | Public URL |
| :--- | :--- | :--- | :--- |
| Save edits | Updated | Unchanged | Unchanged |
| First publish | Retained | Created | Assigned |
| Republish | Retained | Replaced | Unchanged |
| Unpublish | Retained | Inaccessible | Identifier retained |
| Delete project | Deleted | Inaccessible | No longer accessible |

> [!TIP]
> A QR code encodes a stable public URL rather than the catalog content itself. Owners can update and republish their catalogs without having to reprint or re-engrave the code.

---

## 4. Access control

**Authentication** answers: Who is making the request?

**Authorization** answers: Is this user allowed to perform the requested operation?

### Private API request decision flow

```mermaid
flowchart TD
    R["Protected API request"] --> A{"Valid authentication token?"}
    A -->|No| E401["401 Unauthorized"]
    A -->|Yes| P{"Project-specific operation?"}
    P -->|No| OK["Execute permitted user operation"]
    P -->|Yes| F{"Project exists?"}
    F -->|No| E404["404 Not Found"]
    F -->|Yes| O{"Authenticated user owns project?"}
    O -->|No| E403["403 Forbidden"]
    O -->|Yes| V{"Request data valid, if applicable?"}
    V -->|No| E400["400 Bad Request"]
    V -->|Yes| EX["Execute authorized operation"]
```

For collection requests, the backend filters records using the authenticated user's ID. For project creation, the backend assigns that ID as the owner.

### Public catalog request

```mermaid
flowchart LR
    V["Visitor"] --> U["Public catalog URL"]
    U --> B{"Published project available?"}
    B -->|Yes| S["Return published fields only"]
    B -->|No| E["404 Not Found"]
```

### Authorization rules

| Area | Rule |
| :--- | :--- |
| Identity | Determine the authenticated user on the backend using a valid token. |
| Ownership | Assign the owner on creation from the authenticated identity; never trust an owner ID provided by the client. |
| Private reads | Return only owned projects and allow private draft retrieval only by the owner. |
| Private writes | Verify ownership before updating, deleting, publishing or unpublishing a project. |
| Public reads | Return only explicitly published fields; never include drafts, credentials or internal account information. |
| Visibility | Unpublished and deleted projects must not be publicly accessible. |

> [!CAUTION]
> Hiding an Edit button or protecting a React route does not enforce API authorization. The backend must reject unauthorized requests independently of the frontend.

---

## 5. Frontend and API routes

### Frontend routes

| Route | Access | Purpose |
| :--- | :--- | :--- |
| `/` | 🌐 Public | Home |
| `/about` | 🌐 Public | About the Author |
| `/templates` | 🌐 Public | Template gallery |
| `/editor/new` | 🌐 Public | Local editor |
| `/qr-generator` | 🌐 Public | General QR generator |
| `/signin` | 👤 Guest | Login |
| `/signup` | 👤 Guest | Registration |
| `/dashboard` | 🔑 Authenticated | Personal project dashboard |
| `/editor/:id` | 🛡️ Owner | Persistent project editor |
| `/catalog/:slug` | 🌐 Public | Published catalog only |

Unauthenticated users attempting to access authenticated routes are redirected to login. Authenticated users without ownership receive an access-denied state. Authenticated users opening login or registration pages may be redirected to their dashboard.

### Backend endpoints

| Method | Endpoint | Access |
| :---: | :--- | :--- |
| POST | `/signup` | 🌐 Public |
| POST | `/signin` | 🌐 Public |
| GET | `/users/me` | 🔑 Authenticated |
| GET | `/projects` | 🔑 Authenticated; owned records only |
| POST | `/projects` | 🔑 Authenticated |
| GET | `/projects/:id` | 🛡️ Owner |
| PATCH | `/projects/:id` | 🛡️ Owner |
| DELETE | `/projects/:id` | 🛡️ Owner |
| POST | `/projects/:id/publish` | 🛡️ Owner |
| POST | `/projects/:id/unpublish` | 🛡️ Owner |
| GET | `/public/catalogs/:slug` | 🌐 Public; published fields only |

> [!IMPORTANT]
> The anonymous public catalog endpoint is subject to confirmation with the TripleTen project tutor because the full-stack evaluation criteria require protected API routes.

---

## 6. HTTP responses

| Status | Expected scenario |
| :--- | :--- |
| `200 OK` | Successful authorized operation |
| `201 Created` | User or project created |
| `400 Bad Request` | Invalid request data |
| `401 Unauthorized` | Missing, invalid or expired authentication token |
| `403 Forbidden` | Authenticated user lacks resource permission |
| `404 Not Found` | Resource does not exist or public project is unavailable |
| `409 Conflict` | Resource conflict, such as duplicate email |
| `429 Too Many Requests` | Request rate limit exceeded |
| `500 Internal Server Error` | Unexpected server failure |

---

## 7. Acceptance criteria

The following checklist represents planned verification, not completed tests.

### Public access

- [ ] Guests can access public application pages.
- [ ] Guests can use the local editor and general QR generator.
- [ ] Guests cannot access private project dashboards.
- [ ] Unauthenticated requests to protected endpoints are rejected.

### Ownership and authorization

- [ ] Authenticated users can create and retrieve their own projects.
- [ ] Authenticated non-owners cannot retrieve private project drafts.
- [ ] Authenticated non-owners cannot update or delete another user's project.
- [ ] Only project owners can publish or unpublish their projects.

### Publishing and privacy

- [ ] Anonymous visitors can access published projects in read-only mode.
- [ ] Unpublished project URLs do not expose project content.
- [ ] Private draft changes do not modify published content until republication.
- [ ] Republication preserves the project's public URL.
- [ ] Public responses do not expose private account information.
- [ ] Deleted projects are no longer publicly accessible.

---

## 8. Out of scope

The MVP does not include administrative roles, organizations or team accounts, shared ownership, collaborative editing, ownership transfer, custom permission assignments, role-based subscriptions, moderation workflows, or advanced audit logs.

These features may be considered in future releases.

### Related documentation

- [Project Overview](01-product-overview.md) — PLN-01
- [MVP Scope and Requirements](02-mvp-scope.md) — PLN-02
