export default class Member {
    constructor(id, name, strategy) {
        this.id = id;
        this.name = name;
        this.borrowedBooks = [];
        this.strategy = strategy;
    }

    borrow(book) {
        return this.strategy.borrow(this, book);
    }
}
