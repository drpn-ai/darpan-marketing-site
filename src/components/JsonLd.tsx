// One JSON-LD script for a page's graph. The data is static and authored in-repo;
// `<` is still escaped so a stray "</script>" in copy can never end the tag.
export function JsonLd({ graph }: { graph: ReadonlyArray<Record<string, unknown>> }) {
  const json = JSON.stringify({ '@context': 'https://schema.org', '@graph': graph })
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: json.replace(/</g, '\\u003c') }}
    />
  )
}
