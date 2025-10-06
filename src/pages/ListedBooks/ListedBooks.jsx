import React, { useEffect, useState } from "react";
import { RiArrowDropDownLine } from "react-icons/ri";
import { Tab, Tabs, TabList, TabPanel } from "react-tabs";
import "react-tabs/style/react-tabs.css";
import ReadBooksDetails from "../ReadBooksDetails/ReadBooksDetails";
import { getStoredBook } from "../../Utility/AddToLocalStore";
import useBooksData from "../../components/Hook/useBooksData";

const ListedBooks = () => {
  const { books, loading, error } = useBooksData();

  const [book, setBook] = useState([]);

  console.log(book);

  useEffect(() => {
    const storedBooksId = getStoredBook();
    const convertedId = storedBooksId.map((id) => parseInt(id));
    console.log(convertedId);

    const myReadList = books.filter((book) =>
      convertedId.includes(book.bookId)
    );
    setBook(myReadList);
  }, [books]);

  return (
    <div className="w-10/12 mx-auto mt-6">
      <div className="">
        <h1 className="bg-[rgba(19,_19,_19,_0.05)] font-bold text-3xl py-8 rounded-2xl text-center">
          Books
        </h1>
        <div className=" flex justify-center my-8">
          <div className="dropdown dropdown-center ">
            <div
              tabIndex={0}
              role="button"
              className="btn m-1 bg-[#23BE0A] text-white"
            >
              Sort By <RiArrowDropDownLine />
            </div>
            <ul
              tabIndex={0}
              className="dropdown-content menu bg-base-100 rounded-box z-1 w-52 p-2 shadow-sm"
            >
              <li>
                <a>Rating</a>
              </li>
              <li>
                <a>Number of pages</a>
              </li>
              <li>
                <a>Publisher year</a>
              </li>
            </ul>
          </div>
        </div>
      </div>
      <Tabs>
        <TabList>
          <Tab>Read Books</Tab>
          <Tab>Wishlist Books</Tab>
        </TabList>

        <TabPanel>
          {
            book.map(bk => <ReadBooksDetails key={bk.bookId} book={bk}/>)
          }
        </TabPanel>
        <TabPanel>
          <h2>Any content 2</h2>
        </TabPanel>
      </Tabs>
    </div>
  );
};

export default ListedBooks;
