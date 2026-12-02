# Stratum design guide

Stratum is Designvault project 01, a fictional cloud platform for building, deploying, and scaling digital experiences. Its marketing tagline is “Infrastructure for what comes next.” Pricing, infrastructure, signup, and sales are demonstrations.

## Principles

- Make system boundaries visible. Use lines and labeled diagrams to explain where work happens.
- Give each view one primary action. Keep supporting actions on white or neutral surfaces.
- Use technical labels for real context such as environment, billing period, scope, or simulation.
- Keep marketing expansive and the console compact. Both use the same typefaces, border system, and controls.

## Color tokens

- Canvas: #fafafa. Surface: #ffffff. Primary text: #171717. Secondary text: #4d4d4d.
- Hairline border: #ebebeb. Control border: #d3d5d9. Interactive accent: #0072f5. Text links: #005bbd for contrast.
- Selected and informational surfaces use #eaf3ff. The hero diagram uses a navy base and cool blue line work.
- Dark mode uses #111317 canvas, #1a1e24 surfaces, #f0f3f8 ink, and #8dbfff links. It is scoped to the Stratum root.

## Typography

- Geist Variable is the interface and display face. Geist Mono Variable is used for technical labels, build steps, chart captions, and badges.
- Marketing hero type ranges from about 45 to 81 px with a 0.99 line height and tight tracking. Section headings range from 36 to 58 px.
- Console headings use a 29–40 px range at weight 600. Controls use 14 px, while standard body text uses 16 px with a 1.5 line height.
- Font assets are bundled locally. Their SIL Open Font License texts accompany the repository.

## Spacing, radii, and grid

- Marketing content is centered inside an 80 rem maximum width, with 1–3 rem fluid outer gutters.
- Common panel and control spacing uses 4, 8, 12, 16, 24, and 32 px increments, with larger fluid section padding.
- Controls use 6 px corners, panels use 8 px, and dialogs and auth cards use 12 px.
- Desktop marketing uses a two-column hero, two-column feature sections, and three-column service and release grids.
- The desktop console uses a 232 px navigation rail and flexible content. The rail narrows to 192 px at tablet widths.
- At 900 px, marketing navigation becomes a disclosure. Below 700 px, content stacks and the console rail becomes an inline navigation group. Compact phone layouts use smaller horizontal paddings.

## Component anatomy and states

- Primary buttons use inverse ink and canvas. Secondary buttons use a bordered surface. Hover shifts fill or border color, and a blue focus ring remains visible for keyboard users.
- Inputs use a persistent label, bordered control, and localized error copy when invalid. Form acknowledgment uses a live status message.
- Dropdown navigation uses disclosure buttons with expanded state and Escape support. Plan switches expose their selected state to assistive technology.
- Dialogs use the browser’s modal focus behavior, an explicit close button, Escape support, and return focus to the opener.
- Console panels use compact headers, thin separators, and small badges. Empty states describe how to populate a local workspace.
- Data tables retain column labels and scroll within a named region when they exceed available width.

## Motion and accessibility

- The hero signal path animates briefly. Menus and dialogs use short entrance transitions. Reduced-motion mode suppresses sustained animation.
- Layouts support reflow at small sizes. Use labeled controls, a skip link, semantic headings, visible focus, and descriptive diagram alternatives.
- Pair every status color with text. Keep examples clearly identified as simulated or illustrative.

## Marketing screens

- Homepage: a layered infrastructure blueprint introduces ecosystem templates, AI routing, builds, edge topology, platform services, concept release notes, and signup.
- Pricing: Starter, Pro, and Enterprise cards lead to a filterable feature comparison, FAQ disclosures, and a local-demo CTA.
- Enterprise: governance, execution boundaries, access and audit concepts, illustrative topology, and a validated local contact form.

## Product screens

- Projects: workspace controls, usage and activity panels, template selection, and a built-in repository import dialog.
- Deployments: production and preview runs derived from demo projects, with branch search, environment and status filters.
- Analytics: project selection and a date range switch for a clearly labeled simulated trend.
- Storage: object, key-value, and database examples with a create-resource dialog and a persisted local catalog.

## Signup journey

- Method selection offers an explicit demo account, simulated provider buttons, and additional signup options.
- Email signup accepts example.com test addresses. The value unavailable@example.com demonstrates an inline error and demo@example.com enters the dashboard.
- Provider choices and successful test email submissions enter the same local console. No credentials or signup data are sent to any service.

## Navigation and persistence

- Marketing navigation links to sections, pricing, enterprise, signup, and the console. The footer and console rail provide a route back to the Designvault collection.
- Stratum theme, workspace, projects, and resource records use browser storage under distinct stratum keys.
- Deployments and analytics are derived or simulated. The contact form validates and clears its fields within the browser.
