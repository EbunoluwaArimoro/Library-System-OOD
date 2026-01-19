// ==========================================
// PART 1: THE BASICS (Book Class)
// ==========================================
class Book {
    constructor(title, isbn) {
        this.title = title;
        this.isbn = isbn;
        this.isAvailable = true; // Flag to track status
    }
}

// ==========================================
// PART 2: THE OBSERVER & USER HIERARCHY
// ==========================================

// Abstract Parent Class
class User {
    constructor(name) {
        if (this.constructor === User) {
            throw new Error("Cannot instantiate Abstract Class User directly");
        }
        this.name = name;
        this.borrowedBooks = [];
    }

    // Observer Method: This gets called when the Library notifies users
    update(message) {
        console.log(`[NOTIFICATION for ${this.name}]: ${message}`);
    }
}

// Specialized Classes
class Student extends User {
    constructor(name) {
        super(name);
        this.type = "Student";
    }
}

class Teacher extends User {
    constructor(name) {
        super(name);
        this.type = "Teacher";
    }
}

// ==========================================
// PART 3: THE FACTORY PATTERN
// (Creates users without exposing logic)
// ==========================================
class UserFactory {
    static createUser(type, name) {
        if (type === "Student") {
            return new Student(name);
        } else if (type === "Teacher") {
            return new Teacher(name);
        } else {
            throw new Error("Invalid user type");
        }
    }
}

// ==========================================
// PART 4: THE SINGLETON PATTERN
// (The Main Library System)
// ==========================================
class LibrarySystem {
    constructor() {
        if (LibrarySystem.instance) {
            return LibrarySystem.instance;
        }
        
        this.books = [];
        this.users = [];
        LibrarySystem.instance = this;
    }

    addBook(book) {
        this.books.push(book);
        console.log(`Checking in book: "${book.title}"`);
    }

    registerUser(user) {
        this.users.push(user);
        console.log(`Registered new ${user.type}: ${user.name}`);
    }

    findBook(title) {
        return this.books.find(b => b.title === title);
    }

    borrowBook(user, bookTitle) {
        const book = this.findBook(bookTitle);

        if (!book) {
            console.log(`Error: Book "${bookTitle}" not found.`);
            return;
        }
        if (!book.isAvailable) {
            console.log(`Error: "${bookTitle}" is already borrowed.`);
            return;
        }

        // Execute Transaction
        book.isAvailable = false;
        user.borrowedBooks.push(book.title);
        console.log(`${user.name} successfully borrowed "${book.title}"`);
    }

    returnBook(user, bookTitle) {
        const book = this.findBook(bookTitle);
        if (book) {
            book.isAvailable = true;
            // Remove from user's list
            user.borrowedBooks = user.borrowedBooks.filter(t => t !== bookTitle);
            console.log(`${user.name} returned "${bookTitle}"`);
        }
    }

    // OBSERVER PATTERN: Notify all users
    notifyOverdueBooks() {
        console.log("\n--- SENDING OVERDUE NOTIFICATIONS ---");
        this.users.forEach(user => {
            // Simulating a condition where everyone gets a reminder
            user.update("Please check your due dates for: " + user.borrowedBooks.join(", "));
        });
    }
}

// ==========================================
// PART 5: EXECUTION & TESTING
// ==========================================

console.log("--- INITIALIZING LIBRARY SYSTEM ---");
// 1. Get the Singleton Instance
const library = new LibrarySystem();

// 2. Create Books
const book1 = new Book("The Great Gatsby", "12345");
const book2 = new Book("1984", "67890");
const book3 = new Book("JavaScript for Beginners", "11223");

library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

// 3. Create Users using Factory
const student1 = UserFactory.createUser("Student", "Alice");
const teacher1 = UserFactory.createUser("Teacher", "Mr. Smith");

library.registerUser(student1);
library.registerUser(teacher1);

// 4. Borrowing Process
console.log("\n--- BORROWING TRANSACTIONS ---");
library.borrowBook(student1, "1984");
library.borrowBook(teacher1, "The Great Gatsby");
library.borrowBook(student1, "Harry Potter"); // Should fail (not in library)

// 5. Notifications (Observer Pattern)
library.notifyOverdueBooks();

// 6. Returning
console.log("\n--- RETURNING BOOKS ---");
library.returnBook(student1, "1984");