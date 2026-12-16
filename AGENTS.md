# Architecture rules
- Scope temporary public festival tokens to a route-aware shared wrapper, with decorative content in a dedicated component; this includes floating panels while leaving admin tools unchanged.
- Keep the static university logo catalogue as CDN asset pointers with original source URLs; avoid runtime logo services and preserve trademark artwork unchanged.
- Keep sourced study-cost figures (each with its source link or an explicit estimate marker) in src/lib/study-cost-data.ts and the budget formula in src/lib/study-budget.ts, both used by the comparison and calculator pages, with tests next to them; why: both tools must show the same, traceable numbers.
- Keep education loan EMI maths and lender rate presets (each with its official source link) in src/lib/education-loan.ts with tests next to it; why: rates change and the loan page must stay traceable.
- Keep the country quiz questions, country ratings and scoring in src/lib/country-quiz.ts with tests next to it, taking yearly costs from study-budget; why: quiz costs must match the calculators and the ratings are counselling judgements that will be tuned.
- Keep the University Finder catalogue as one compact data file per country in src/data/universities/ (row format and course codes in types.ts), decoded and searched in src/lib/universities.ts with tests next to it; why: the list is large and each country must be easy to review and update yearly.
- Represent unconfirmed university figures with null and programme fields with empty lists, retain directory provenance, and exclude unknown values from corresponding filters; why: missing data must never imply free tuition or admission eligibility.
- Keep verified intake deadlines with official source URLs and applicant scope in src/lib/verified-2027-deadlines.ts, and countdown/sorting logic with nearby tests in src/lib/admission-deadlines.ts; why: explicit institution-local cutoffs and labelled fallback times prevent misleading universal dates or visitor-timezone expiry.
- Serve optimised blog photos from CDN WebP variants listed in src/data/blog-images.ts (800w/1600w), overriding the embedded originals in content-store; why: the stored originals are ~3 MB each and made the blog crawl.

- Public post readers require active=true; admin post readers use a server-verified credential and a privileged client, never public fetchers, so drafts remain private and editable.
- All administrative PIN checks use admin-auth.server.ts and the ADMIN_PIN secret; never embed credentials in client code, so sign-in and actions share one security boundary.
- Keep removed public URLs as permanent file-route redirects to active sections; why: old bookmarks must not strand visitors or restore retired features.
- Use the shared visitor-events pageview predicate for analytics totals, sessions and AI input; why: interactions and heartbeats must remain separate from page views.
