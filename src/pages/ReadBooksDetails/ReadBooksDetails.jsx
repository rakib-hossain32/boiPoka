import { CiLocationOn } from "react-icons/ci";
import menIcon from "../../assets/Frame.png";
import pageIcon from "../../assets/pageIcon.png";

const ReadBooksDetails = ({ book }) => {
  //   const { books, loading } = useBooksData();

  // //   console.log(data)

  //   const books = data.books

  //   console.log(books);

  //   console.log(book)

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
  } = book;

  const [tag1, tag2] = tags;

  return (
    <div className="grid grid-cols-12 gap-12  mt-6 p-6 border border-[rgba(19,_19,_19,_0.15)] rounded-2xl">
      <div className="bg-[#F3F3F3] rounded-2xl flex justify-center py-8  flex-1 col-span-4">
        <img className=" w-[130px] container object-contain" src={image} alt="" />
      </div>
      <div className=" col-span-8">
        <div className=" space-y-4">
          <h2 className=" font-bold text-[40px] not-dark:text-[#131313] ">
            {bookName}
          </h2>
          <p className="font-medium not-dark:text-[rgba(19,_19,_19,_0.8)] mb-6">
            By : {author}
          </p>
        </div>

        <div className="flex items-center  ">
          <h5 className="mr-7 font-bold text-[#131313]">Tag</h5>
          <p className=" mr-5 text-[#23BE0A] rounded-full font-medium dark:bg-white">
            #{tag1}
          </p>
          <p className="  text-[#23BE0A] rounded-full font-medium dark:bg-white">
            #{tag2}
          </p>
          <div className="flex gap-2 items-center ml-8 text-[rgba(19,_19,_19,_0.8)]">
            <CiLocationOn />
            Year of Publishing: {yearOfPublishing}
          </div>
        </div>
        <div className="text-[rgba(19,_19,_19,_0.6)] flex items-center gap-3 border-b border-[rgba(19,_19,_19,_0.15)] py-4">
          <p className="flex items-center gap-2">
            <img src={menIcon} alt="" className="" /> Publisher: {publisher}{" "}
          </p>
          <p className="flex items-center gap-2">
            <img src={pageIcon} alt="" className="" />
            Page: {totalPages}
          </p>
        </div>

        <div className="flex gap-3 items-center mt-4">
          <p className="bg-[rgba(50,_142,_255,_0.15)] text-[#328EFF] rounded-3xl py-3 px-5">
            Category: {category}
          </p>
          <p className="bg-[rgba(255,_172,_51,_0.15)] text-[#FFAC33] rounded-3xl py-3 px-5">
            Rating: {rating}
          </p>

          <button className="   text-white bg-[#23BE0A] rounded-3xl py-3 px-5">
            View Details
          </button>
        </div>
      </div>
    </div>
  );
};

export default ReadBooksDetails;
