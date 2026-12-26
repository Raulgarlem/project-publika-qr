# PublikaQR | Initial wireframes

**Issue:** PLN-05 · **Status:** In progress

Use the [PLN-05 page in Figma](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=0-1) to review the designs against the [user flows](04-user-flows.md).

## High-fidelity screens in Figma

The [Casa Almendro review board](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=12-8) contains four drafts based on the supplied SVGs.

| Screen | Width | Review focus |
| --- | ---: | --- |
| [Desktop catalog](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=12-12) | 1280 px | Search, banner, sidebar filters, sort selector, and four-column grid |
| [Mobile catalog](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=12-301) | 390 px | Search, category controls, and two-column grid |
| [Product detail](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=12-505) | 390 px | Gallery, color selection, availability, and specifications |
| [Editor](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=12-598) | 1280 px | Product table, edit panel, phone preview, and publication controls |

The catalog currently shows **Destacados**. The ascending and descending price-sort states are pending design. Product detail and availability controls are design exploration. Publishing and public access follow the Full Stack scope and the existing tutor confirmation for anonymous access.

Earlier design material is available in the [editable catalog and detail wireframes](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=11-15) and the [E. Departamental reference board](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=11-8).

## Frontend MVP

- [ ] Home — entry points to project creation, QR generation, and About. [Draft](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=1-7)
- [ ] Project type and template selection — digital catalog or menu. [Draft](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=1-27)
- [ ] Editor and live preview — project details, products, categories, and appearance. Review desktop and mobile layouts. [Draft](https://www.figma.com/design/sVlXeIqttAlC4146LLEi0P/PublikaQR?node-id=1-48)
- [ ] Icon picker — search, select, loading, empty, and error states.
- [ ] QR generator — URL input, validation, preview, and PNG download.
- [ ] About the Author — author and project information.

## Full Stack MVP

- [ ] Sign in and sign up — validation, errors, and return to the editor after authentication.
- [ ] My Projects — project list, empty state, and delete confirmation.
- [ ] Saved editor — save, publish, republish, unpublish, and share the public URL and QR.
- [ ] Public catalog — read-only view and unavailable state. Anonymous access is subject to tutor confirmation.

Mark each item complete after reviewing its entry point, primary action, and applicable recovery states in Figma. Start with Home → Template selection → Editor and live preview.

The [design system](06-design-system.md) is tracked under PLN-06.
