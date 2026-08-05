import { possibleBookModel } from "@/prisma/generated/prisma/models/possibleBook";

type PossibleBookWithCover = possibleBookModel & {
  coverUrl: string;
};
export type BookCardProps = {
  book: PossibleBookWithCover;
};

export type CreateBookData = {
  bookName: string;
  authorName: string;
  genres: string[];
  describe: string;
  countOfPages: number;
  cover: File;
  file: File;
  userId: number;
};
