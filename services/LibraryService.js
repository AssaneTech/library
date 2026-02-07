export default class LibraryService {

    constructor(notificationService, logger) {
        this.books = [];
        this.members = [];
        this.notificationService = notificationService;
        this.logger = logger;
    }

    addBook(book) {
        this.books.push(book);
        this.logger("Book added");
    }

    registerMember(member) {
        this.members.push(member);
        this.logger("Member registered");
    }

    borrowBook(member, book) {

        member.borrow(book);

        this.notificationService.notify(
            `${member.name} borrowed ${book.title}`
        );
    }
}
