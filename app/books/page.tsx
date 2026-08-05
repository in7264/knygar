import BookCard from "@/modules/books/components/BookCard";
import { getBooks } from "@/modules/books/services/books.service";

export default async function Books() {
  const books = await getBooks();

  return (
    <main>
      <div className="mb-lg">Бібліотека наявних книг:</div>

      <div className="flex gap-md justify-center-safe flex-wrap">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </main>
  );
}
