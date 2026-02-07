import BorrowStrategy from "./BorrowStrategy.js";

export default class StandardBorrowStrategy extends BorrowStrategy {

    borrow(member, book) {

        if (member.borrowedBooks.length >= 2) {
            console.log("Borrow limit reached");
            return;
        }

        book.issue();
        member.borrowedBooks.push(book);
    }
}
