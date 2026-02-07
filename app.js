import BookFactory from "./factories/BookFactory.js";
import Member from "./models/Member.js";

import StandardBorrowStrategy from "./strategies/StandardBorrowStrategy.js";
import PremiumBorrowStrategy from "./strategies/PremiumBorrowStrategy.js";

import NotificationService from "./observers/NotificationService.js";
import LibraryService from "./services/LibraryService.js";

import { log } from "./utils/Logger.js";


// Dependency Injection
const notificationService = new NotificationService();
const library = new LibraryService(notificationService, log);


// Create books using Factory
const book1 = BookFactory.createBook(1, "Clean Code", "Robert Martin");


// Create members using Strategy
const member1 = new Member(1, "Assane", new StandardBorrowStrategy());
const member2 = new Member(2, "Ali", new PremiumBorrowStrategy());


library.addBook(book1);
library.registerMember(member1);

library.borrowBook(member1, book1);
