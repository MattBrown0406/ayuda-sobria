import { createFileRoute, Link } from "@tanstack/react-router";
import { BLOG_POSTS } from "@/data/blog";
import { PageHero, CTAStrip } from "@/components/site/SiteLayout";
import { ReadingPaths } from "@/components/site/ReadingPaths";

export const Route = createFileRoute("/blog/")({
  head: () => ({
    meta: [
      { title: "Blog para familias — AyudaSobria" },
      {
        name: "description",
        content:
          "Artículos en español para familias que enfrentan la adicción de un ser querido: educación, límites, tratamiento y recuperación.",
      },
      { property: "og:title", content: "Blog para familias — AyudaSobria" },
      {
        property: "og:description",
        content: "Educación clara en español sobre adicción, recuperación y apoyo familiar.",
      },
      { property: "og:url", content: "https://ayudasobria.com/blog" },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "https://ayudasobria.com/blog" }],
  }),
  component: BlogIndex,
});

const familyQuestions = [
  {
    question: "¿Cómo busco apoyo si mi familiar no quiere ayuda?",
    slug: "why-families-need-support-even-when-loved-one-refuses-help",
  },
  {
    question: "¿Qué le digo si me pide dinero?",
    slug: "loved-one-with-addiction-asks-for-money",
  },
  {
    question: "¿Cómo hablo con mi familiar si me miente sobre su consumo?",
    slug: "what-to-do-when-loved-one-lies-about-drinking-drug-use",
  },
  {
    question: "¿Qué puedo decir después de una recaída?",
    slug: "what-to-say-when-loved-one-relapses",
  },
];

function BlogIndex() {
  const posts = [...BLOG_POSTS].sort((a, b) => a.title.localeCompare(b.title, "es"));
  return (
    <>
      <PageHero
        eyebrow="Biblioteca"
        title="Blog para familias"
        description="Más de 130 artículos en español para entender la adicción, poner límites y acompañar la recuperación de un ser querido."
      />
      <div className="mx-auto max-w-5xl px-4 py-12">
        <nav aria-labelledby="preguntas-familia" className="mb-10">
          <h2 id="preguntas-familia" className="text-2xl font-semibold tracking-tight">
            ¿Qué te preocupa hoy?
          </h2>
          <ul className="my-4 grid gap-x-6 md:grid-cols-2">
            {familyQuestions.map(({ question, slug }) => (
              <li key={slug}>
                <Link
                  to="/blog/$slug"
                  params={{ slug }}
                  className="block py-3 text-primary underline underline-offset-4 hover:no-underline"
                >
                  {question}
                </Link>
              </li>
            ))}
          </ul>
          <a href="#articulos" className="inline-block py-3 font-medium text-primary underline">
            Ir a la lista completa de artículos
          </a>
        </nav>
        <ReadingPaths />
        <h2
          id="articulos"
          tabIndex={-1}
          className="scroll-mt-24 text-2xl font-semibold tracking-tight"
        >
          Todos los artículos
        </h2>
        <p className="text-sm text-muted-foreground">
          {posts.length} artículos. Todos escritos para la familia, no para la persona con adicción.
        </p>
        <ul className="mt-8 grid gap-4 md:grid-cols-2">
          {posts.map((p) => (
            <li key={p.slug}>
              <Link
                to="/blog/$slug"
                params={{ slug: p.slug }}
                className="block rounded-xl border border-border bg-card p-5 transition hover:border-primary hover:shadow-sm"
              >
                <h3 className="text-lg font-semibold leading-snug">{p.title}</h3>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.description}</p>
                <p className="mt-3 text-xs font-medium uppercase tracking-wide text-primary">
                  Leer artículo →
                </p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CTAStrip />
    </>
  );
}
