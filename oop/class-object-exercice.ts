/* 
Part C — Write code

Create a class called Book with:

title
author
pages

Add a method called describe() that returns:

"This book is [title] by [author]"

Example:

"This book is Clean Code by Robert Martin"

That is the clean foundation.
*/

class Book {
  title: string;
  author: string;
  pages: number;

  constructor(title: string, author: string, pages: number) {
    this.title = title;
    this.author = author;
    this.pages = pages;
  }
  describe(): string {
    return `This Book is ${this.title} by ${this.author} `;
  }
}

const book1 = new Book("Clean Code", "Robert Martin", 464);
console.log(book1.describe()); // Output: This Book is Clean Code by Robert Martin.
