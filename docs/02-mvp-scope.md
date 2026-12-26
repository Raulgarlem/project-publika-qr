# PublikaQR — MVP Scope and Requirements

## 1. Purpose

This document defines the scope, functional requirements, non-functional requirements, priorities, constraints, and acceptance criteria for the Minimum Viable Product (MVP) of PublikaQR.

Its purpose is to establish a clear development roadmap, ensure alignment with TripleTen project requirements, and prevent uncontrolled scope expansion.

## 2. MVP Scope

The initial release of PublikaQR will focus on creating, customizing, managing, and publishing digital catalogs and restaurant menus through shareable links and QR codes.

The MVP will be implemented in two development phases.

### Phase 1 — Frontend MVP

- Responsive React application.
- Home page and About the Author page.
- Project type and template selection.
- Visual catalog and menu editor.
- Product and category management.
- Appearance customization.
- Iconify API integration.
- Real-time content preview.
- QR code generation from user-provided URLs.
- PNG download.
- Loading, error, and empty states.

### Phase 2 — Full Stack MVP

- User registration and authentication.
- Session management.
- Protected routes.
- Private project dashboard.
- Persistent project storage.
- Project CRUD operations.
- Ownership-based authorization.
- Catalog publishing and unpublishing.
- Separation of private drafts and published snapshots.
- Public read-only catalog pages.
- Stable public URLs and associated QR codes.

Public read-only API endpoints are subject to confirmation with the project tutor.

## 3. Requirement Priorities

- **P0 — Must Have:** Essential functionality required to complete the corresponding MVP phase.
- **P1 — Should Have:** Valuable functionality that may be postponed if development time is limited.
- **P2 — Future Release:** Functionality excluded from the initial MVP.

## 4. Functional Requirements

| ID | Requirement | Priority | Phase |
|---|---|---|---|
| FR-01 | Select project type | P0 | Frontend |
| FR-02 | Select project template | P0 | Frontend |
| FR-03 | Edit project information | P0 | Frontend |
| FR-04 | Add products | P0 | Frontend |
| FR-05 | Edit products | P0 | Frontend |
| FR-06 | Delete products | P0 | Frontend |
| FR-07 | Organize products by category | P0 | Frontend |
| FR-08 | Configure product image URLs | P1 | Frontend |
| FR-09 | Customize project colors | P0 | Frontend |
| FR-10 | Search icons using an external API | P0 | Frontend |
| FR-11 | Incorporate selected icons | P0 | Frontend |
| FR-12 | Display real-time previews | P0 | Frontend |
| FR-13 | Generate QR codes from URLs | P0 | Frontend |
| FR-14 | Download QR codes as PNG | P0 | Frontend |
| FR-15 | Download QR codes as SVG | P1 | Frontend |
| FR-16 | Persist local drafts | P1 | Frontend |
| FR-17 | Access the About the Author page | P0 | Frontend |
| FR-18 | Register user accounts | P0 | Full Stack |
| FR-19 | Authenticate users | P0 | Full Stack |
| FR-20 | Log out | P0 | Full Stack |
| FR-21 | Restore valid user sessions | P0 | Full Stack |
| FR-22 | Retrieve owned projects | P0 | Full Stack |
| FR-23 | Create persistent projects | P0 | Full Stack |
| FR-24 | Update existing projects | P0 | Full Stack |
| FR-25 | Delete owned projects | P0 | Full Stack |
| FR-26 | Publish projects | P0 | Full Stack |
| FR-27 | Unpublish projects | P0 | Full Stack |
| FR-28 | Access published projects anonymously | P0 | Full Stack |
| FR-29 | Generate stable public project URLs | P0 | Full Stack |
| FR-30 | Generate QR codes for published projects | P0 | Full Stack |
| FR-31 | Enforce owner-only editing permissions | P0 | Full Stack |
| FR-32 | Maintain separate draft and published versions | P0 | Full Stack |

## 5. Non-Functional Requirements

| ID | Category | Requirement |
|---|---|---|
| NFR-01 | Responsiveness | Support screen widths starting at 320px |
| NFR-02 | Accessibility | Use semantic HTML and properly labeled forms |
| NFR-03 | Accessibility | Support keyboard navigation and visible focus states |
| NFR-04 | Security | Store hashed passwords |
| NFR-05 | Security | Implement JWT authentication with token expiration |
| NFR-06 | Security | Enforce server-side authorization |
| NFR-07 | Security | Validate incoming application data |
| NFR-08 | Security | Store server secrets in environment variables |
| NFR-09 | Privacy | Exclude private data from public API responses |
| NFR-10 | Reliability | Handle errors and loading states gracefully |
| NFR-11 | Performance | Implement progressive loading of search results |
| NFR-12 | Maintainability | Use reusable components and modular architecture |
| NFR-13 | Code Quality | Pass production build and lint checks |
| NFR-14 | Compatibility | Support modern web browsers |
| NFR-15 | Documentation | Maintain accurate technical documentation |
| NFR-16 | Open Source | Publish source code under an open-source license |
| NFR-17 | Deployment | Provide a functional production deployment |
| NFR-18 | Usability | Generate QR codes readable by mobile devices |
| NFR-19 | Reliability | Preserve public URLs when content is updated |
| NFR-20 | Testing | Validate critical application workflows |

## 6. Supported Project Types

### Digital Catalog

A digital page containing business information, categories, product names, descriptions, prices, optional images, and contact information.

### Digital Menu

A specialized digital catalog containing restaurant information, food categories, dish descriptions, prices, and contact information.

Both project types will share a common editor, data structure, and reusable interface components whenever possible.

The MVP will include one reusable base template. Additional templates may be implemented if development time permits.

## 7. Out of Scope

The following functionality will not be required for the initial MVP:

- Digital business cards.
- vCard export.
- Pet identification profiles.
- Personal emergency identification profiles.
- Advanced drag-and-drop editing.
- Advanced image upload and media storage.
- QR scan analytics.
- NFC integration.
- Custom domains.
- Multi-user collaboration.
- Advanced PDF export.
- Payments and subscriptions.
- Artificial intelligence features.
- Native mobile applications.
- Advanced template marketplace.

These features may be incorporated into future releases.

## 8. Technical Constraints

- The frontend must use React, Vite, and TypeScript.
- Application routing must use React Router.
- External API requests must retrieve JSON data using the Fetch API.
- Iconify API will be the primary third-party integration, subject to successful browser-based validation.
- The backend will use Node.js, Express, and TypeScript.
- MongoDB will provide persistent data storage.
- Authentication and authorization must follow the applicable TripleTen evaluation criteria.
- The source code must remain publicly available.
- Core functionality should rely on open-source dependencies.
- Third-party services must be evaluated for licensing, availability, and usage restrictions.

## 9. Project Assumptions

- Users have access to an internet-connected device with a modern web browser.
- Users provide their own business and product information.
- Users are responsible for having permission to use the content they publish.
- Published content is intentionally available to anonymous visitors.
- Private project data is not exposed through public endpoints.
- External API availability cannot be guaranteed by PublikaQR.
- Public catalog URLs remain stable throughout the lifetime of a project.
- The frontend must remain demonstrable without requiring the custom backend.

## 10. Dependencies and Risks

| Risk or Dependency | Mitigation |
|---|---|
| External API availability | Implement loading states, error handling, and retry functionality |
| Browser API access restrictions | Validate CORS and API responses before implementation |
| Limited development time | Prioritize P0 requirements |
| Excessive editor complexity | Use a single reusable base template |
| Unauthorized project access | Enforce ownership verification on the server |
| Accidental exposure of private data | Use explicit public response schemas |
| Invalid or unreadable QR codes | Validate input and test physical scanning |
| Public endpoint evaluation restrictions | Confirm architecture with the project tutor |
| Third-party licensing restrictions | Review dependency and icon collection licenses |

## 11. MVP Acceptance Criteria

### Frontend MVP

- [ ] The application starts and builds successfully.
- [ ] The application uses TypeScript.
- [ ] The application includes the required pages and navigation.
- [ ] Real third-party API data is retrieved and displayed.
- [ ] Users can create and customize a digital catalog or menu.
- [ ] Users can add, edit, and delete products.
- [ ] The preview reflects editor changes in real time.
- [ ] Users can generate and download functional QR codes.
- [ ] Loading, empty, and error states are handled.
- [ ] The interface supports screen widths starting at 320px.
- [ ] The frontend satisfies the applicable TripleTen evaluation criteria.

### Full Stack MVP

- [ ] Users can register, log in, and log out.
- [ ] Authenticated users can create and manage their own projects.
- [ ] Private project data persists after refreshing the application.
- [ ] Unauthorized users cannot modify or delete other users' projects.
- [ ] Owners can publish and unpublish their projects.
- [ ] Published projects can be accessed in read-only mode.
- [ ] Draft changes remain private until published.
- [ ] Published project URLs remain stable after updates.
- [ ] QR codes resolve to the correct published project.
- [ ] The frontend, backend, and database are deployed.
- [ ] The application satisfies the applicable TripleTen full-stack evaluation criteria.

## 12. Requirements and Issue Management

Functional and non-functional requirements retain unique identifiers for reference in the project backlog. Where useful, relevant requirement IDs may be included in the corresponding GitHub issues and acceptance criteria. A separate requirements traceability matrix is not required for the MVP.

The following identifier conventions will be used:

- FR-XX: Functional requirements.
- NFR-XX: Non-functional requirements.
- EPIC-XX: Parent issues.
- FE-XX: Frontend tasks.
- BE-XX: Backend tasks.
- INT-XX: Integration tasks.
- QA-XX: Quality assurance tasks.
- TC-XX: Test cases, where applicable.

## 13. Definition of MVP Completion

The MVP will be considered complete when all applicable P0 requirements have been implemented and validated, critical defects have been resolved, and the application meets the corresponding TripleTen evaluation requirements.

P1 requirements may be included depending on available development time. P2 requirements will remain in the product backlog for future releases.
