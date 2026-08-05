import { createBookAction } from "@/modules/books/actions/createBook";

export default async function Profile() {
  return (
    <main>
      <div className="mb-lg">Profile</div>

      <form action={createBookAction} className="flex flex-col w-50">
        <p>Назва:</p>
        <input type="text" name="bookName" placeholder="Назва" />
        <p>Aвтор:</p>
        <input type="text" name="authorName" placeholder="Aвтор" />
        <p>Жандри:</p>
        <input type="text" name="genres" placeholder="Жандри" />
        <p>Опис:</p>
        <textarea name="describe" placeholder="Опис" />
        <p>Кількість сторінок:</p>
        <input
          type="number"
          name="countOfPages"
          placeholder="Кількість сторінок"
        />
        <p>Обкладинка:</p>
        <input type="file" name="cover" />
        <p>Файл книги:</p>
        <input type="file" name="file" />
        <button>Upload</button>
      </form>
    </main>
  );
}
