import { useEffect } from 'react';
import { Header } from '@/components/Header';
import { AmbientBackground, GlassFilter } from '@/components/studio/Primitives';
import { ContactChat } from '@/components/studio/ContactChat';
import { LegalLinks } from '@/components/studio/CookieConsent';
import { Markdown } from '@/components/studio/Markdown';
import { placeholders, type LegalPage } from '@/content/legal';
import { useNoIndex } from '@/hooks/use-noindex';

export default function Legal({ page }: { page: LegalPage }) {
  const draft = placeholders(page).length > 0;
  useNoIndex(draft);

  useEffect(() => {
    document.title = `${page.title} | NL Partner Studio`;
    window.scrollTo(0, 0);
  }, [page]);

  return <div className="studio-page page-scroll">
    <GlassFilter/>
    <AmbientBackground/>
    <Header/>
    <main className="blog-page" aria-label={page.title}>
      <article className="blog-article">
        <header className="blog-head">
          <h1>{page.title}</h1>
          <p>{page.intro}</p>
        </header>
        {draft && <p className="legal-draft" role="note"><strong>Bozza, non ancora valida.</strong> Le voci [DA COMPLETARE] e [DA CONFERMARE] vanno risolte e il testo va verificato prima della pubblicazione.</p>}
        <Markdown source={page.body}/>
      </article>
      <p className="blog-legal"><LegalLinks/></p>
    </main>
    <ContactChat ready/>
  </div>;
}
