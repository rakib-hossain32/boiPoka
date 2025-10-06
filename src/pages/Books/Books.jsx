import React from 'react';
import Book from '../Book/Book';

const Books = ({data}) => {

    
    // console.log(data)
    return (
        <div>
            <h1 className="font-bold text-[40px] not-dark:text-[#131313] text-center my-16">Books</h1>
            <div className=" grid grid-cols-1  md:grid-cols-2 lg:grid-cols-3  gap-6">
                {
                    data.map(book => <Book key={book.bookId} book={book}/>)
                }
            </div>
        </div>
    );
};

export default Books;