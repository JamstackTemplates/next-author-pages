import { Bibliography, BookShelf } from '../../components/book-display';
import { PageHead, SectionTitle } from '../../components/page-head';
import { booksByDate } from '../../content/books';
import { business } from '../../content/business';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/books/', 'Books', `Browse books by ${business.name}, with extracts and edition details.`);

export default function BooksPage() {
  return <>
    <PageHead mark="close">
      <PageHead.Slug>Section 2 · Bibliography</PageHead.Slug>
      <PageHead.Title>Books</PageHead.Title>
      <PageHead.Introduction>Novels, stories and essays, with extracts and edition details.</PageHead.Introduction>
    </PageHead>
    <BookShelf books={booksByDate} upright/>
    <Bibliography books={booksByDate}><SectionTitle mark="paragraph">Contents</SectionTitle></Bibliography>
  </>;
}
