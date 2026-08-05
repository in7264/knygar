import { getSignedFileUrl } from "@/modules/storage/services/r2.service";
import { uploadFile } from "@/modules/storage/upload";
import { prisma } from "@/prisma/prisma";
import { uuidv7 } from "uuidv7";
import { CreateBookData } from "../types/book.types";

export async function getBooks() {
  const books = await prisma.possibleBook.findMany();

  return Promise.all(
    books.map(async (book) => ({
      ...book,
      coverUrl: await getSignedFileUrl(book.coverLink),
    })),
  );
}

export async function createBook(data: CreateBookData) {
  const publicId = uuidv7();

  const coverExtension = data.cover.name.split(".").pop();

  const coverKey = `books/${publicId}/cover.${coverExtension}`;

  await uploadFile(coverKey, data.cover);

  const fileKey = `books/${publicId}/book/${data.file.name}`;

  await uploadFile(fileKey, data.file);

  return prisma.possibleBook.create({
    data: {
      publicId,
      bookName: data.bookName,
      coverLink: coverKey,
      fileLink: fileKey,
      authorName: data.authorName,
      genres: data.genres,
      describe: data.describe,
      countOfPages: data.countOfPages,
      userId: data.userId,
    },
  });
}
