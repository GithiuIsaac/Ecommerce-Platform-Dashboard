import {
  MdKeyboardArrowLeft,
  MdKeyboardArrowRight,
  MdKeyboardDoubleArrowLeft,
  MdKeyboardDoubleArrowRight,
} from "react-icons/md";

function Pagination({
  pageNumber,
  setPageNumber,
  totalItem,
  perPage,
  showItem,
}) {
  // Total number of pages
  let totalPages = Math.ceil(totalItem / perPage);
  // The first page
  let startPage = pageNumber;

  let difference = totalPages - pageNumber;

  if (difference <= showItem) {
    startPage = totalPages - showItem;
  }

  let endPage = startPage < 0 ? showItem : startPage + showItem;

  if (startPage <= 0) {
    startPage = 1;
  }

  // Button
  function createButton() {
    const buttons = [];
    for (let i = startPage; i < endPage; i++) {
      buttons.push(
        <li
          key={i}
          onClick={() => setPageNumber(i)}
          className={`${
            pageNumber === i
              ? "bg-indigo-300 shadow-lg shadow-indigo-300/50 text-white"
              : "bg-slate-600 hover:bg-indigo-400 shadow-lg hover:shadow-indigo-500/50 hover:text-white text-[#d0d2d6]"
          } w-[33px] h-[33px] rounded-full flex justify-center items-center cursor-pointer`}>
          {i}
        </li>
      );
    }
    return buttons;
  }

  return (
    <div>
      <ul className="flex gap-3">
        {pageNumber > 1 && (
          <li
            onClick={() => setPageNumber(pageNumber - 1)}
            className="w-[33px] h-[33px] rounded-full flex justify-center items-center bg-slate-300 text-black cursor-pointer">
            <MdKeyboardArrowLeft />
            {/* <MdKeyboardDoubleArrowLeft /> */}
          </li>
        )}

        {createButton()}

        {pageNumber < totalPages && (
          <li
            onClick={() => setPageNumber(pageNumber + 1)}
            className="w-[33px] h-[33px] rounded-full flex justify-center items-center bg-slate-300 text-black cursor-pointer">
            <MdKeyboardArrowRight />
            {/* <MdKeyboardDoubleArrowRight /> */}
          </li>
        )}
      </ul>
    </div>
  );
}

export default Pagination;
