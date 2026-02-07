import Book from "../models/Book.js";

export default class BookFactory {
    static createBook(id, title, author) {
        return new Book(id, title, author);
    }
}
