import BookCard from "@/modules/books/components/BookCard";
import { prisma } from "@/prisma/prisma";

export default async function Books() {
  const books = await prisma.book.findMany();
  console.log(books);

  return (
    <main>
      <div className="mb-lg">Бібліотека наявних книг:</div>

      <div>
        Sort by:
        <select>
          <option value=""></option>
        </select>
      </div>

      <div className="flex gap-md justify-center-safe flex-wrap">
        {books.map((book) => (
          <BookCard key={book.id} book={book} />
        ))}
      </div>
    </main>
  );
}
