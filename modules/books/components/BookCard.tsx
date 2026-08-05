import Image from "next/image";
import { BookCardProps } from "../types/book.types";

export default function BookCard({ book }: BookCardProps) {
  return (
    <div className="border border-border ">
      <Image src={book.coverUrl} alt={"some text"} width={200} height={200} />
      <div>{book.bookName}</div>
      <div>{book.authorName}</div>
      <div>{book.genres}</div>
      <div>{book.describe}</div>
      <div>pages: {book.countOfPages}</div>
    </div>
  );
}
