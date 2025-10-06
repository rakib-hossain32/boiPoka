import React from "react";
import { useLocation } from "react-router";
import { addToLocalStored } from "../../Utility/AddToLocalStore";
import { ToastContainer } from "react-toastify";

const BookDetails = () => {
  const { state } = useLocation();

  const handleReadBtn = (id) => {
    // console.log(id);

    addToLocalStored(id)
  };

  // console.log(state);

  const {
    author,
    bookName,
    category,
    image,
    publisher,
    rating,
    tags,
    bookId,
    review,
    yearOfPublishing,
    totalPages,
  } = state;
  const [tag1, tag2] = tags;

  return (
    <div className="w-10/12 mx-auto mt-20 grid grid-cols-2 gap-12 justify-between">
      <div className="bg-[#F3F3F3] rounded-2xl flex justify-center py-16  flex-1">
        <img className=" w-[425px] container" src={image} alt="" />
      </div>
      <div className="">
        <div className=" space-y-4 border-b border-[rgba(19,_19,_19,_0.15)]">
          <h2 className=" font-bold text-[40px] not-dark:text-[#131313] ">
            {bookName}
          </h2>
          <p className="font-medium not-dark:text-[rgba(19,_19,_19,_0.8)] mb-6">
            By : {author}
          </p>
        </div>
        <p className="font-medium text-[rgba(19,_19,_19,_0.8)] border-b py-3 border-[rgba(19,_19,_19,_0.15)] ">
          {category}
        </p>

        <p className=" font-bold not-dark:text-[#131313] mt-4">
          Review :{" "}
          <span className="text-[rgba(19,_19,_19,_0.7)] font-normal">
            {review}
          </span>
        </p>
        <div className="flex items-center py-5 border-b border-[rgba(19,_19,_19,_0.15)]">
          <p className=" mr-4 text-[#23BE0A] rounded-full font-medium dark:bg-white">
            #{tag1}
          </p>
          <p className="  text-[#23BE0A] rounded-full font-medium dark:bg-white">
            #{tag2}
          </p>
        </div>
        <table className="mt-6 ">
          <tbody>
            <tr className="">
              <td>
                <p className="text-[rgba(19,_19,_19,_0.7)] font-normal ">
                  Number of Pages:
                </p>
              </td>
              <td>
                <span className="ml-6  font-bold not-dark:text-[#131313] mt-4">
                  {totalPages}
                </span>
              </td>
            </tr>
            <tr>
              <td className="py-4">
                <p className="text-[rgba(19,_19,_19,_0.7)] font-normal ">
                  Publisher:
                </p>
              </td>
              <td>
                <span className=" ml-6 font-bold not-dark:text-[#131313] mt-4">
                  {publisher}
                </span>
              </td>
            </tr>
            <tr>
              <td>
                <p className="text-[rgba(19,_19,_19,_0.7)] font-normal ">
                  Year of Publishing:
                </p>
              </td>
              <td>
                <span className=" ml-6 font-bold not-dark:text-[#131313] mt-4">
                  {yearOfPublishing}
                </span>
              </td>
            </tr>
            <tr>
              <td className="py-4">
                <p className="text-[rgba(19,_19,_19,_0.7)] font-normal ">
                  Rating:
                </p>
              </td>
              <td>
                <span className=" ml-6 font-bold not-dark:text-[#131313] mt-4">
                  {rating}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
        <button
          onClick={() => handleReadBtn(bookId)}
          className="btn rounded-xl font-semibold text-lg mr-3 py-6"
        >
          Read
        </button>
        <button className="btn rounded-xl font-semibold text-lg text-white bg-[#50B1C9] py-6">
          Wishlist
        </button>
      </div>
      <ToastContainer/>
    </div>
  );
};

export default BookDetails;
