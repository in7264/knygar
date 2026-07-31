import Image from "next/image";
import type { BookModel } from "@/prisma/generated/prisma/models/Book";

type BookCardProps = {
  book: BookModel;
};

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="border border-border ">
      <Image
        src={book.bookPicLink}
        alt={"some text"}
        width={200}
        height={200}
      />
      <div>{book.bookName}</div>
      <div>{book.authorName}</div>
      <div>{book.genres}</div>
      <div>{book.describe}</div>
      <div>pages: {book.countOfPages}</div>
    </div>
  );
}
