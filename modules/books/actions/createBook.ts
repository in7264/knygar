"use server";

import { createBook } from "../services/books.service";

export async function createBookAction(formData: FormData) {
  const bookName = formData.get("bookName") as string;
  const file = formData.get("file") as File;
  const cover = formData.get("cover") as File;
  const authorName = formData.get("authorName") as string;
  const genres = (formData.get("genres") as string)
    .split(",")
    .map((g) => g.trim());
  const describe = formData.get("describe") as string;
  const countOfPages = Number(formData.get("countOfPages"));
  const userId = 3;

  if (!cover || cover.size === 0) {
    throw new Error("Cover is required");
  }

  if (!file || file.size === 0) {
    throw new Error("File is required");
  }

  await createBook({
    bookName,
    file,
    cover,
    authorName,
    genres,
    describe,
    countOfPages,
    userId,
  });
}
