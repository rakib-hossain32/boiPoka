import React from "react";
import { CiStar } from "react-icons/ci";
import { useNavigate } from "react-router";

const Book = ({ book }) => {

    const navigate = useNavigate()

  const { author, bookName, category, image, rating, tags, bookId } = book;
  const [tag1, tag2] = tags;


  return (
    <div id="#book" onClick={()=>navigate(`/book-details/${bookId}`, {state: book}) } className=" cursor-pointer p-6 border border-[rgba(19,_19,_19,_0.15)] rounded-3xl">
      <div className="bg-[#F3F3F3] rounded-2xl flex justify-center py-8">
        <img
          src={image}
          alt=""
          className=" bg-contain object-contain w-[134px] h-[166px]"
        />
      </div>
      <div className="mt-6 border-b not-dark:border-[rgba(19,_19,_19,_0.15)] border-dashed">
        <p className="btn mr-4 text-[#23BE0A] rounded-full font-medium dark:bg-white">
          {tag1}
        </p>
        <p className="btn  text-[#23BE0A] rounded-full font-medium dark:bg-white">
          {tag2}
        </p>
        <h2 className="font-bold text-2xl not-dark:text-[#131313] mt-4 mb-2">
          {bookName}
        </h2>
        <p className="font-medium not-dark:text-[rgba(19,_19,_19,_0.8)] mb-6">
          By : {author}
        </p>
      </div>
      <div className="flex justify-between items-center not-dark:text-[rgba(19,_19,_19,_0.8)] mt-5">
        <p className="font-medium ">{category}</p>
        <p className="font-medium flex items-center gap-2">
          {rating} {<CiStar />}
        </p>
      </div>
    </div>
  );
};

export default Book;
