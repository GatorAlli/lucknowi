# Project file structure

```text
. # Lucknowi repository
├── .agents/                                   # Agent tooling
│   └── skills/                                    # Project skill sources for Codex and Claude Code
│       ├── conventional-commit/                       # Conventional Commits guidance
│       │   └── SKILL.md                                   # Agent instructions for conventional-commit
│       ├── create-readme/                             # README authoring guidance
│       │   └── SKILL.md                                   # Agent instructions for create-readme
│       ├── frontend-design/                           # Frontend design guidance
│       │   ├── LICENSE.txt                                # License for the frontend design skill
│       │   └── SKILL.md                                   # Agent instructions for frontend-design
│       ├── modern-web-guidance/                       # Modern web platform guidance
│       │   ├── guides/                                    # Web platform implementation guides
│       │   │   ├── accessibility/                             # Accessibility guides
│       │   │   │   ├── accessibility.md                           # Guide to accessibility
│       │   │   │   ├── accessible-error-announcement.md           # Guide to accessible error announcement
│       │   │   │   ├── accessible-generated-content.md            # Guide to accessible generated content
│       │   │   │   └── respect-os-text-scale.md                   # Guide to respect os text scale
│       │   │   ├── built-in-ai/                               # Built-in browser AI guides
│       │   │   │   ├── language-detection.md                      # Guide to language detection
│       │   │   │   ├── language-model.md                          # Guide to language model
│       │   │   │   ├── prompt-api.md                              # Guide to prompt api
│       │   │   │   ├── summarizer.md                              # Guide to summarizer
│       │   │   │   └── translator.md                              # Guide to translator
│       │   │   ├── css/                                       # CSS guides
│       │   │   │   ├── animate-to-intrinsic-sizes.md              # Guide to animate to intrinsic sizes
│       │   │   │   ├── atrule-support-conditionals.md             # Guide to atrule support conditionals
│       │   │   │   ├── calculate-with-intrinsic-sizes.md          # Guide to calculate with intrinsic sizes
│       │   │   │   ├── child-state-based-styling.md               # Guide to child state based styling
│       │   │   │   ├── content-based-styling.md                   # Guide to content based styling
│       │   │   │   ├── css-layout.md                              # Guide to CSS layout
│       │   │   │   ├── css.md                                     # Guide to CSS
│       │   │   │   ├── design-token-reactivity.md                 # Guide to design token reactivity
│       │   │   │   ├── dynamic-sibling-styling.md                 # Guide to dynamic sibling styling
│       │   │   │   ├── fluid-scaling.md                           # Guide to fluid scaling
│       │   │   │   ├── individual-transform-properties.md         # Guide to individual transform properties
│       │   │   │   ├── overflow-clipping-control.md               # Guide to overflow clipping control
│       │   │   │   ├── reduce-style-repetition.md                 # Guide to reduce style repetition
│       │   │   │   ├── responsive-design.md                       # Guide to responsive design
│       │   │   │   ├── selector-atrule-combinations.md            # Guide to selector atrule combinations
│       │   │   │   ├── size-aware-styling.md                      # Guide to size aware styling
│       │   │   │   ├── style-parent-with-has.md                   # Guide to style parent with has
│       │   │   │   └── usage-aware-component-variations.md        # Guide to usage aware component variations
│       │   │   ├── forms/                                     # Web forms guides
│       │   │   │   ├── animated-select-picker.md                  # Guide to animated select picker
│       │   │   │   ├── autofill-address-form.md                   # Guide to autofill address form
│       │   │   │   ├── autofill-highlight-inputs.md               # Guide to autofill highlight inputs
│       │   │   │   ├── autofill-payment-form.md                   # Guide to autofill payment form
│       │   │   │   ├── autofill-sign-in-form.md                   # Guide to autofill sign in form
│       │   │   │   ├── autofill-sign-up-form.md                   # Guide to autofill sign up form
│       │   │   │   ├── brand-consistent-forms.md                  # Guide to brand consistent forms
│       │   │   │   ├── branded-select-styling.md                  # Guide to branded select styling
│       │   │   │   ├── custom-select-picker-layouts.md            # Guide to custom select picker layouts
│       │   │   │   ├── form-fields-automatically-fit-contents.md  # Guide to form fields automatically fit contents
│       │   │   │   ├── forms.md                                   # Guide to forms
│       │   │   │   ├── ime-safe-enter-submit.md                   # Guide to IME safe enter submit
│       │   │   │   ├── required-field-feedback.md                 # Guide to required field feedback
│       │   │   │   ├── rich-media-picker.md                       # Guide to rich media picker
│       │   │   │   ├── select-menu-interaction.md                 # Guide to select menu interaction
│       │   │   │   ├── slider.md                                  # Guide to slider
│       │   │   │   ├── sms-otp-form.md                            # Guide to SMS OTP form
│       │   │   │   ├── switch.md                                  # Guide to switch
│       │   │   │   └── validate-input-after-interaction.md        # Guide to validate input after interaction
│       │   │   ├── html/                                      # HTML guides
│       │   │   │   ├── accessible-web-components.md               # Guide to accessible web components
│       │   │   │   ├── custom-elements.md                         # Guide to custom elements
│       │   │   │   ├── form-associated-custom-elements.md         # Guide to form associated custom elements
│       │   │   │   ├── html.md                                    # Guide to HTML
│       │   │   │   ├── prerendering-custom-elements.md            # Guide to prerendering custom elements
│       │   │   │   ├── shadow-dom.md                              # Guide to shadow dom
│       │   │   │   ├── styling-web-components.md                  # Guide to styling web components
│       │   │   │   └── web-components.md                          # Guide to web components
│       │   │   ├── js/                                        # JavaScript guides
│       │   │   │   ├── calculate-event-differentials.md           # Guide to calculate event differentials
│       │   │   │   ├── capture-location-agnostic-data.md          # Guide to capture location agnostic data
│       │   │   │   ├── coordinate-global-events.md                # Guide to coordinate global events
│       │   │   │   ├── js.md                                      # Guide to JavaScript
│       │   │   │   ├── sort-high-precision-timestamps.md          # Guide to sort high precision timestamps
│       │   │   │   └── support-global-calendar-systems.md         # Guide to support global calendar systems
│       │   │   ├── performance/                               # Web performance guides
│       │   │   │   ├── batch-analytics-events.md                  # Guide to batch analytics events
│       │   │   │   ├── break-up-long-tasks.md                     # Guide to break up long tasks
│       │   │   │   ├── calculate-total-foreground-time.md         # Guide to calculate total foreground time
│       │   │   │   ├── conditional-async-dependencies.md          # Guide to conditional async dependencies
│       │   │   │   ├── custom-ml-model-inference.md               # Guide to custom ml model inference
│       │   │   │   ├── data-parallel-computation.md               # Guide to data parallel computation
│       │   │   │   ├── defer-rendering-heavy-content.md           # Guide to defer rendering heavy content
│       │   │   │   ├── defer-work-until-scroll-ends.md            # Guide to defer work until scroll ends
│       │   │   │   ├── deliver-optimized-decorative-images.md     # Guide to deliver optimized decorative images
│       │   │   │   ├── deprioritize-background-fetches.md         # Guide to deprioritize background fetches
│       │   │   │   ├── detect-initial-visibility-state.md         # Guide to detect initial visibility state
│       │   │   │   ├── efficient-background-processing.md         # Guide to efficient background processing
│       │   │   │   ├── faster-spa-view-transitions.md             # Guide to faster spa view transitions
│       │   │   │   ├── flicker-free-client-side-ab-testing.md     # Guide to flicker free client side ab testing
│       │   │   │   ├── full-session-analytics.md                  # Guide to full session analytics
│       │   │   │   ├── identify-heavy-scripts.md                  # Guide to identify heavy scripts
│       │   │   │   ├── identify-inp-causes.md                     # Guide to identify INP causes
│       │   │   │   ├── improve-next-page-load-performance.md      # Guide to improve next page load performance
│       │   │   │   ├── interaction-paint-timing.md                # Guide to interaction paint timing
│       │   │   │   ├── interactions-in-complex-layouts.md         # Guide to interactions in complex layouts
│       │   │   │   ├── large-scene-rendering.md                   # Guide to large scene rendering
│       │   │   │   ├── lazy-load-video-and-audio.md               # Guide to lazy load video and audio
│       │   │   │   ├── optimize-image-priority.md                 # Guide to optimize image priority
│       │   │   │   ├── optimize-preload-priority.md               # Guide to optimize preload priority
│       │   │   │   ├── optimize-script-priority.md                # Guide to optimize script priority
│       │   │   │   ├── out-of-order-html-streaming.md             # Guide to out of order HTML streaming
│       │   │   │   ├── performance.md                             # Guide to performance
│       │   │   │   ├── resolution-optimized-pseudo-elements.md    # Guide to resolution optimized pseudo elements
│       │   │   │   └── schedule-tasks-by-priority.md              # Guide to schedule tasks by priority
│       │   │   ├── privacy/                                   # Browser privacy guides
│       │   │   │   └── privacy.md                                 # Guide to privacy
│       │   │   ├── pwa/                                       # Progressive web apps guides
│       │   │   │   ├── install-web-app.md                         # Guide to install web app
│       │   │   │   └── migrate-web-app-origin.md                  # Guide to migrate web app origin
│       │   │   ├── security/                                  # Web security guides
│       │   │   │   ├── client-side-encryption.md                  # Guide to client side encryption
│       │   │   │   ├── digital-signatures.md                      # Guide to digital signatures
│       │   │   │   ├── local-network-access.md                    # Guide to local network access
│       │   │   │   ├── passkey-authentication.md                  # Guide to passkey authentication
│       │   │   │   ├── passkey-conditional-create.md              # Guide to passkey conditional create
│       │   │   │   ├── passkey-management.md                      # Guide to passkey management
│       │   │   │   ├── passkey-reauthentication.md                # Guide to passkey reauthentication
│       │   │   │   ├── passkey-registration.md                    # Guide to passkey registration
│       │   │   │   ├── passkeys.md                                # Guide to passkeys
│       │   │   │   ├── quick-sign-ins.md                          # Guide to quick sign ins
│       │   │   │   ├── restrict-outbound-connections.md           # Guide to restrict outbound connections
│       │   │   │   ├── sanitize-untrusted-html.md                 # Guide to sanitize untrusted HTML
│       │   │   │   ├── secure-external-subresources.md            # Guide to secure external subresources
│       │   │   │   ├── security.md                                # Guide to security
│       │   │   │   ├── trusted-types.md                           # Guide to trusted types
│       │   │   │   ├── validate-origins.md                        # Guide to validate origins
│       │   │   │   └── verify-email-ownership.md                  # Guide to verify email ownership
│       │   │   ├── ui-atoms/                                  # Small UI elements guides
│       │   │   │   ├── carousel-slide-effects.md                  # Guide to carousel slide effects
│       │   │   │   ├── component-specific-light-dark-theme.md     # Guide to component specific light dark theme
│       │   │   │   ├── icons.md                                   # Guide to icons
│       │   │   │   ├── position-aware-tooltips.md                 # Guide to position aware tooltips
│       │   │   │   ├── pull-to-reveal.md                          # Guide to pull to reveal
│       │   │   │   ├── responsive-table.md                        # Guide to responsive table
│       │   │   │   ├── scroll-position-aware-elements.md          # Guide to scroll position aware elements
│       │   │   │   ├── scroll-progress-indicator.md               # Guide to scroll progress indicator
│       │   │   │   ├── scrollability-affordance-hints.md          # Guide to scrollability affordance hints
│       │   │   │   ├── shrinking-header-on-scroll.md              # Guide to shrinking header on scroll
│       │   │   │   ├── single-line-overflow.md                    # Guide to single line overflow
│       │   │   │   ├── state-aware-sticky-headers.md              # Guide to state aware sticky headers
│       │   │   │   └── viewport-aware-dropdowns.md                # Guide to viewport aware dropdowns
│       │   │   ├── ui-behaviors/                              # UI interactions guides
│       │   │   │   ├── 2d-panning.md                              # Guide to 2D panning
│       │   │   │   ├── anchor-positioning-tab-underline.md        # Guide to anchor positioning tab underline
│       │   │   │   ├── animate-element-entry-exit.md              # Guide to animate element entry exit
│       │   │   │   ├── animate-to-from-top-layer.md               # Guide to animate to from top layer
│       │   │   │   ├── carousel-snap-highlights.md                # Guide to carousel snap highlights
│       │   │   │   ├── consistent-cross-document-transitions.md   # Guide to consistent cross document transitions
│       │   │   │   ├── cross-document-transitions.md              # Guide to cross document transitions
│       │   │   │   ├── custom-button-actions.md                   # Guide to custom button actions
│       │   │   │   ├── declarative-dialog-popover-control.md      # Guide to declarative dialog popover control
│       │   │   │   ├── directional-navigation-transitions.md      # Guide to directional navigation transitions
│       │   │   │   ├── drag-and-drop.md                           # Guide to drag and drop
│       │   │   │   ├── drag.md                                    # Guide to drag
│       │   │   │   ├── dynamic-sibling-animations.md              # Guide to dynamic sibling animations
│       │   │   │   ├── dynamic-sort.md                            # Guide to dynamic sort
│       │   │   │   ├── group-element-transitions.md               # Guide to group element transitions
│       │   │   │   ├── highlight-text-ranges.md                   # Guide to highlight text ranges
│       │   │   │   ├── interactive-content-reveal.md              # Guide to interactive content reveal
│       │   │   │   ├── interest-triggered-action-previews.md      # Guide to interest triggered action previews
│       │   │   │   ├── interest-triggered-tooltips.md             # Guide to interest triggered tooltips
│       │   │   │   ├── light-dismiss-a-dialog.md                  # Guide to light dismiss a dialog
│       │   │   │   ├── motion.md                                  # Guide to motion
│       │   │   │   ├── move-dom-element-without-losing-state.md   # Guide to move dom element without losing state
│       │   │   │   ├── parallax-scroll-effects.md                 # Guide to parallax scroll effects
│       │   │   │   ├── persistent-top-layer-ui.md                 # Guide to persistent top layer UI
│       │   │   │   ├── physics-based-easing.md                    # Guide to physics based easing
│       │   │   │   ├── platform-controls-dismiss-dialog.md        # Guide to platform controls dismiss dialog
│       │   │   │   ├── prevent-page-scroll-under-modal-dialog.md  # Guide to prevent page scroll under modal dialog
│       │   │   │   ├── same-document-transitions.md               # Guide to same document transitions
│       │   │   │   ├── scoped-component-transitions.md            # Guide to scoped component transitions
│       │   │   │   ├── scroll-completion-effects.md               # Guide to scroll completion effects
│       │   │   │   ├── scroll-entry-exit-effects.md               # Guide to scroll entry exit effects
│       │   │   │   ├── scroll-snap-realtime-feedback.md           # Guide to scroll snap realtime feedback
│       │   │   │   ├── scroll-snap-state-sync.md                  # Guide to scroll snap state sync
│       │   │   │   ├── scroll-target-on-load.md                   # Guide to scroll target on load
│       │   │   │   ├── scrollytelling.md                          # Guide to scrollytelling
│       │   │   │   ├── search-hidden-content.md                   # Guide to search hidden content
│       │   │   │   ├── sortable-table.md                          # Guide to sortable table
│       │   │   │   ├── spatial-navigation.md                      # Guide to spatial navigation
│       │   │   │   ├── swipe-to-remove.md                         # Guide to swipe to remove
│       │   │   │   └── swipe-to-reveal.md                         # Guide to swipe to reveal
│       │   │   ├── ui-components/                             # UI components guides
│       │   │   │   ├── accordion.md                               # Guide to accordion
│       │   │   │   ├── app-menus.md                               # Guide to app menus
│       │   │   │   ├── breadcrumbs.md                             # Guide to breadcrumbs
│       │   │   │   ├── card.md                                    # Guide to card
│       │   │   │   ├── carousel.md                                # Guide to carousel
│       │   │   │   ├── checkbox.md                                # Guide to checkbox
│       │   │   │   ├── context-menu.md                            # Guide to context menu
│       │   │   │   ├── copy-button.md                             # Guide to copy button
│       │   │   │   ├── dark-mode-toggle.md                        # Guide to dark mode toggle
│       │   │   │   ├── dialog.md                                  # Guide to dialog
│       │   │   │   ├── hovercard.md                               # Guide to hovercard
│       │   │   │   ├── menu.md                                    # Guide to menu
│       │   │   │   ├── navbar.md                                  # Guide to navbar
│       │   │   │   ├── navigation-drawer.md                       # Guide to navigation drawer
│       │   │   │   ├── persistent-app-tours.md                    # Guide to persistent app tours
│       │   │   │   ├── persistent-toast-notifications.md          # Guide to persistent toast notifications
│       │   │   │   ├── progress-ring.md                           # Guide to progress ring
│       │   │   │   ├── progress.md                                # Guide to progress
│       │   │   │   ├── scrollspy.md                               # Guide to scrollspy
│       │   │   │   ├── spinner.md                                 # Guide to spinner
│       │   │   │   ├── stack-drill-down.md                        # Guide to stack drill down
│       │   │   │   ├── tabs.md                                    # Guide to tabs
│       │   │   │   └── toolbar.md                                 # Guide to toolbar
│       │   │   ├── user-experience/                           # User experience guides
│       │   │   │   ├── content-first-noise-reduction.md           # Guide to content first noise reduction
│       │   │   │   ├── form-factor-adaptation.md                  # Guide to form factor adaptation
│       │   │   │   └── natural-interactions.md                    # Guide to natural interactions
│       │   │   ├── visual-design/                             # Visual design guides
│       │   │   │   ├── adapt-scrollbar-to-contrast-preferences.md # Guide to adapt scrollbar to contrast preferences
│       │   │   │   ├── apply-webgl-shaders.md                     # Guide to apply WebGL shaders
│       │   │   │   ├── browser-ui-theming.md                      # Guide to browser UI theming
│       │   │   │   ├── color.md                                   # Guide to color
│       │   │   │   ├── complex-shapes.md                          # Guide to complex shapes
│       │   │   │   ├── contrast-color.md                          # Guide to contrast color
│       │   │   │   ├── custom-text-decorations.md                 # Guide to custom text decorations
│       │   │   │   ├── customize-scrollbar-color-and-thickness.md # Guide to customize scrollbar color and thickness
│       │   │   │   ├── dark-mode.md                               # Guide to dark mode
│       │   │   │   ├── equal-width-text-lines.md                  # Guide to equal width text lines
│       │   │   │   ├── export-html-media-from-canvas.md           # Guide to export HTML media from canvas
│       │   │   │   ├── expose-canvas-content-to-browser-features.md # Guide to expose canvas content to browser features
│       │   │   │   ├── improve-text-layout-and-legibility.md      # Guide to improve text layout and legibility
│       │   │   │   ├── interactive-content-in-3d-scenes.md        # Guide to interactive content in 3D scenes
│       │   │   │   ├── precise-text-alignment.md                  # Guide to precise text alignment
│       │   │   │   ├── shaped-cutouts.md                          # Guide to shaped cutouts
│       │   │   │   ├── teaser.md                                  # Guide to teaser
│       │   │   │   ├── typography.md                              # Guide to typography
│       │   │   │   ├── visual-effects.md                          # Guide to visual effects
│       │   │   │   ├── visually-stable-font-fallbacks.md          # Guide to visually stable font fallbacks
│       │   │   │   ├── visually-stable-mixed-fonts.md             # Guide to visually stable mixed fonts
│       │   │   │   └── visually-texture-content.md                # Guide to visually texture content
│       │   │   ├── wasm/                                      # WebAssembly guides
│       │   │   │   └── cpp-on-the-web.md                          # Guide to C++ on the web
│       │   │   └── webmcp/                                    # WebMCP guides
│       │   │       ├── agentic-forms.md                           # Guide to agentic forms
│       │   │       ├── agentic-javascript-tools.md                # Guide to agentic javascript tools
│       │   │       └── webmcp.md                                  # Guide to WebMCP
│       │   └── SKILL.md                                   # Agent instructions for modern-web-guidance
│       ├── postgres-drizzle/                          # PostgreSQL and Drizzle guidance
│       │   ├── references/                                # Supporting references for postgres-drizzle
│       │   │   ├── CHEATSHEET.md                              # Reference for cheatsheet
│       │   │   ├── MIGRATIONS.md                              # Reference for migrations
│       │   │   ├── PERFORMANCE.md                             # Reference for performance
│       │   │   ├── POSTGRES.md                                # Reference for postgres
│       │   │   ├── QUERIES.md                                 # Reference for queries
│       │   │   ├── RELATIONS.md                               # Reference for relations
│       │   │   └── SCHEMA.md                                  # Reference for schema
│       │   └── SKILL.md                                   # Agent instructions for postgres-drizzle
│       ├── programmatic-seo/                          # Programmatic SEO guidance
│       │   ├── evals/                                     # Skill evaluation fixtures
│       │   │   └── evals.json                                 # Evaluation cases for programmatic-seo
│       │   ├── references/                                # Supporting references for programmatic-seo
│       │   │   ├── implementation-platforms.md                # Reference for implementation platforms
│       │   │   └── playbooks.md                               # Reference for playbooks
│       │   └── SKILL.md                                   # Agent instructions for programmatic-seo
│       ├── seo-audit/                                 # Technical and on-page SEO auditing guidance
│       │   ├── evals/                                     # Skill evaluation fixtures
│       │   │   └── evals.json                                 # Evaluation cases for seo-audit
│       │   ├── references/                                # Supporting references for seo-audit
│       │   │   ├── ai-writing-detection.md                    # Reference for AI writing detection
│       │   │   ├── international-seo.md                       # Reference for international SEO
│       │   │   ├── local-seo-pages-and-measurement.md         # Reference for local SEO pages and measurement
│       │   │   ├── local-seo-profile-and-citations.md         # Reference for local SEO profile and citations
│       │   │   ├── local-seo.md                               # Reference for local SEO
│       │   │   ├── rankings-push.md                           # Reference for rankings push
│       │   │   └── title-tags.md                              # Reference for title tags
│       │   └── SKILL.md                                   # Agent instructions for seo-audit
│       ├── tailwind-4-docs/                           # Tailwind CSS 4 documentation tools and reference notes
│       │   ├── references/                                # Supporting references for tailwind-4-docs
│       │   │   ├── docs-source.txt                            # Tailwind documentation source details
│       │   │   ├── engineering-playbook.md                    # Reference for engineering playbook
│       │   │   └── gotchas.md                                 # Reference for gotchas
│       │   ├── scripts/                                   # Tailwind documentation utilities
│       │   │   └── sync_tailwind_docs.py                      # Downloads the upstream Tailwind documentation
│       │   └── SKILL.md                                   # Agent instructions for tailwind-4-docs
│       └── tailwind-v4/                               # Tailwind CSS 4 implementation conventions
│           └── SKILL.md                                   # Agent instructions for tailwind-v4
├── .claude/                                   # Claude Code project configuration
│   ├── hooks/                                     # Claude Code tool-event handlers
│   │   └── format.mjs                                 # Formats edited files with Prettier
│   ├── skills/                                    # Symlinks to project skills
│   │   ├── conventional-commit                        # Symlink to the conventional-commit skill
│   │   ├── create-readme                              # Symlink to the create-readme skill
│   │   ├── frontend-design                            # Symlink to the frontend-design skill
│   │   ├── modern-web-guidance                        # Symlink to the modern-web-guidance skill
│   │   ├── postgres-drizzle                           # Symlink to the postgres-drizzle skill
│   │   ├── programmatic-seo                           # Symlink to the programmatic-seo skill
│   │   ├── seo-audit                                  # Symlink to the seo-audit skill
│   │   ├── tailwind-4-docs                            # Symlink to the tailwind-4-docs skill
│   │   └── tailwind-v4                                # Symlink to the tailwind-v4 skill
│   ├── launch.json                                # Local Next.js preview configuration
│   └── settings.json                              # Registers the formatting hook
├── app/                                       # Next.js App Router
│   ├── actions/                                   # Server actions used by the site
│   │   └── contact.ts                                 # Validates contact requests and returns references
│   ├── globals.css                                # Tailwind theme tokens and global styles
│   ├── icon.svg                                   # Site icon
│   ├── layout.tsx                                 # Root layout, fonts, and metadata
│   └── page.tsx                                   # Restaurant homepage and section order
├── components/                                # Homepage sections and reusable UI
│   ├── contact/                                   # Guided contact form and shared flow
│   │   ├── flow.ts                                    # Form steps, answer handling, and validation
│   │   └── guided-contact-form.tsx                    # Interactive contact form
│   ├── back-to-top.tsx                            # Control for returning to the top
│   ├── breakfast-action.tsx                       # Weekend breakfast call to action
│   ├── breakfast.tsx                              # Weekend breakfast section
│   ├── contact-section.tsx                        # Homepage contact section
│   ├── copy-button.tsx                            # Clipboard copy control
│   ├── dish-carousel.tsx                          # Signature dish carousel
│   ├── gallery-stair.tsx                          # Scroll-driven photo gallery
│   ├── hero-actions.tsx                           # Homepage hero calls to action
│   ├── hero.tsx                                   # Homepage hero
│   ├── icons.tsx                                  # Reusable interface icons
│   ├── logo.tsx                                   # Lucknowi SVG wordmark component
│   ├── menu-tabs.tsx                              # Menu category tabs and print control
│   ├── nav-overlay.tsx                            # Expandable site navigation
│   ├── reservation-stamp.tsx                      # Reservation call to action
│   ├── site-footer.tsx                            # Footer and restaurant details
│   ├── site-header.tsx                            # Header and navigation controls
│   ├── site-search.tsx                            # Search across the homepage and menu
│   ├── story.tsx                                  # Restaurant story section
│   └── use-modal-dialog.ts                        # Shared modal dialog hook
├── docs/                                      # Project documentation
│   └── agents/                                    # Task-specific agent guides
│       ├── commits.md                                 # Conventional Commits workflow
│       ├── docs-upkeep.md                             # Agent documentation and tree upkeep
│       ├── files-structure.md                         # Annotated project file tree
│       ├── formatting.md                              # Per-file formatting workflow
│       ├── skills.md                                  # Project skill installation and maintenance
│       └── ui-and-styling.md                          # Brand guidelines and Tailwind conventions
├── lib/                                       # Shared content and helpers
│   ├── client.ts                                  # Browser helpers and hooks
│   └── site.ts                                    # Restaurant details, navigation, dishes, and menu
├── public/                                    # Static assets served by Next.js
│   ├── brand/                                     # Official Lucknowi logos
│   │   ├── lucknowi-logo-linen.png                    # Linen logo raster asset
│   │   ├── lucknowi-logo-onyx.png                     # Onyx logo raster asset
│   │   └── lucknowi-logo.svg                          # Original vector logo
│   ├── images/                                    # Dining room and food photography
│   │   ├── dish-awadhi-biryani.jpg                    # Signature dish photo of awadhi biryani
│   │   ├── dish-bakri-ki-paya.jpg                     # Signature dish photo of bakri ki paya
│   │   ├── dish-beef-bihari-masala.jpg                # Signature dish photo of beef bihari masala
│   │   ├── dish-beef-namkeen-gosht.jpg                # Signature dish photo of beef namkeen gosht
│   │   ├── dish-galouti-keema.jpg                     # Signature dish photo of galouti keema
│   │   ├── dish-galouti-kofta.jpg                     # Signature dish photo of galouti kofta
│   │   ├── dish-layali-lubnan.jpg                     # Signature dish photo of layali lubnan
│   │   ├── dish-nalli-nihari.jpg                      # Signature dish photo of nalli nihari
│   │   ├── dish-saabzi-ki-bahaar.jpg                  # Signature dish photo of saabzi ki bahaar
│   │   ├── feature-bakri-ki-paya.jpg                  # Featured dish photo of bakri ki paya
│   │   ├── feature-saabzi-ki-bahaar.jpg               # Featured dish photo of saabzi ki bahaar
│   │   ├── gallery-bakri-ki-paya.jpg                  # Gallery photo of bakri ki paya
│   │   ├── gallery-beef-bihari.jpg                    # Gallery photo of beef bihari
│   │   ├── gallery-biryani.jpg                        # Gallery photo of biryani
│   │   ├── gallery-galouti-keema.jpg                  # Gallery photo of galouti keema
│   │   ├── gallery-interior-hall.jpg                  # Gallery photo of interior hall
│   │   ├── gallery-interior-lamps.jpg                 # Gallery photo of interior lamps
│   │   ├── gallery-layali-lubnan.jpg                  # Gallery photo of layali lubnan
│   │   ├── gallery-nihari.jpg                         # Gallery photo of nihari
│   │   └── hero-dining-room.jpg                       # Hero photo of dining room
│   ├── background.png                             # Background artwork
│   ├── file.svg                                   # Starter file icon
│   ├── globe.svg                                  # Starter globe icon
│   ├── next.svg                                   # Starter Next.js logo
│   ├── vercel.svg                                 # Starter Vercel logo
│   └── window.svg                                 # Starter window icon
├── .gitignore                                 # Git ignore rules
├── .prettierignore                            # Paths skipped by Prettier
├── .prettierrc                                # Prettier and Tailwind plugin settings
├── AGENTS.md                                  # Canonical project instructions for agents
├── CLAUDE.md                                  # Shared instructions import and Claude Code notes
├── components.json                            # shadcn configuration and aliases
├── eslint.config.mjs                          # ESLint flat configuration
├── next.config.ts                             # Next.js runtime and build configuration
├── package-lock.json                          # Pinned npm dependency tree
├── package.json                               # Dependencies and npm scripts
├── postcss.config.mjs                         # Tailwind PostCSS pipeline
├── README.md                                  # Project overview and developer setup
├── skills-lock.json                           # Skill sources, revisions, and hashes
└── tsconfig.json                              # TypeScript compiler and path settings
```
