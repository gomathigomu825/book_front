export const BOOKS = [
  { id: 1, title: "The Great Gatsby", author: "F. Scott Fitzgerald", publisher: "Scribner", edition: "Classic", quantity: 5, available: 3, category: "Fiction", isbn: "978-0743273565" },
  { id: 2, title: "To Kill a Mockingbird", author: "Harper Lee", publisher: "J.B. Lippincott & Co.", edition: "Collector's", quantity: 3, available: 0, category: "Fiction", isbn: "978-0061120084" },
  { id: 3, title: "1984", author: "George Orwell", publisher: "Secker & Warburg", edition: "Special", quantity: 10, available: 8, category: "Dystopian", isbn: "978-0451524935" },
  { id: 4, title: "Introduction to Algorithms", author: "Thomas H. Cormen", publisher: "MIT Press", edition: "3rd", quantity: 15, available: 12, category: "Technical", isbn: "978-0262033848" },
  { id: 5, title: "Clean Code", author: "Robert C. Martin", publisher: "Prentice Hall", edition: "1st", quantity: 8, available: 4, category: "Technical", isbn: "978-0132350884" },
];

export const USERS = {
  students: [
    { id: "S101", username: "student1", name: "John Doe", email: "john@example.com", department: "Computer Science", role: "student" },
    { id: "S102", username: "student2", name: "Jane Smith", email: "jane@example.com", department: "Electronics", role: "student" },
  ],
  librarians: [
    { id: "L201", username: "librarian1", name: "Alice Librarian", email: "alice@lib.com", role: "librarian" },
  ],
  admins: [
    { id: "A301", username: "admin", name: "System Admin", email: "admin@system.com", role: "admin" },
  ]
};

export const ISSUES = [
  { id: 1, studentId: "S101", bookId: 1, issueDate: "2026-03-01", dueDate: "2026-03-15", returnDate: "2026-03-14", fine: 0, status: "returned" },
  { id: 2, studentId: "S101", bookId: 2, issueDate: "2026-03-05", dueDate: "2026-03-16", returnDate: null, fine: 10, status: "issued" },
  { id: 3, studentId: "S102", bookId: 4, issueDate: "2026-03-10", dueDate: "2026-03-24", returnDate: null, fine: 0, status: "issued" },
];

export const NOTIFICATIONS = [
  { id: 1, userId: "S101", message: "Your book 'To Kill a Mockingbird' is overdue!", type: "warning" },
  { id: 2, userId: "S101", message: "Your request for 'Clean Code' has been approved.", type: "success" },
];
