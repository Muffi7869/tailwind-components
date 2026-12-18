# tailwind-components

ui components i rebuilt to learn tailwind. every page is a single html file using the play cdn, so you can just open it in a browser. `css/components.css` + `tailwind.config.js` are the same ideas set up for a real build with `@apply`.

## components

- `buttons.html` - solid, outline, sizes, icon, loading, groups, a css-only toggle
- `cards.html` - profile, stat, product, testimonial, glass effect
- `navbars.html` - navbars, mobile menu with `<details>`, breadcrumbs, tabs, pagination
- `forms.html` - inputs, error states, floating labels, login form, file drop
- `pricing.html` - tiers, comparison table, faq accordion
- `feedback.html` - alerts, badges, toasts, progress, skeleton loaders, tooltips
- `heroes.html` - hero sections, logo cloud, stats, feature grid, cta
- `tables.html` - tables, stacked lists, description lists, timeline

## pages

full page layouts built from the components above:

- `dashboard.html` - sidebar + kpi cards + a bar chart made of divs + live queue table (hospital ops theme)
- `portfolio.html` - personal site template with a dark mode toggle
- `auth.html` - sign in, social buttons, otp input, password strength meter
- `kanban.html` - sprint board with a wip limit on the in progress column
