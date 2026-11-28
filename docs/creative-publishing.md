# Beyond the Known

Publish on Substack. The Astro build attempts to read https://hybridsecblog.substack.com/feed (provided by the publication owner) with a timeout and size limit. The homepage shows up to three entries and /creative/ shows up to twelve RSS entries plus curated content. Only same-publication post links and plain text from RSS are rendered. If the feed is unavailable, the creative section still links directly to the publication and Notes.

For individual Notes or featured posts, add verified public permalinks, short descriptions, and optional local image paths with alt text to curatedPosts in src/data/creative.ts. The series artwork is decorative, not actual story cover art.

The feed is refreshed on each site build; scheduled production rebuilds need separate deployment configuration. No credentials or deploy hooks are included. Verify the live feed and subscription experience before enabling a schedule. The subscription link goes to the publication homepage, not an embedded form.
