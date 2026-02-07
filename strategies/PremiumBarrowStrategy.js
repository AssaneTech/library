import BorrowStrategy from "./BorrowStrategy.js";

export default class PremiumBorrowStrategy extends BorrowStrategy {

    borrow(member, book) {
        book.issue();
        member.borrowedBooks.push(book);
    }
}
