import { FaImages } from "react-icons/fa";
import { PropagateLoader } from "react-spinners";
import { overrideStyle } from "../../utils/utils";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { add_banner, messageClear } from "../../store/Reducers/bannerReducer";
import toast from "react-hot-toast";

function AddBanner() {
  const loader = false;

  const { banner, successMessage, errorMessage } = useSelector(
    (state) => state.banner
  );

  const dispatch = useDispatch();
  const { productId } = useParams();

  const [imageShow, setImageShow] = useState("");
  const [image, setImage] = useState("");

  function handleImage(e) {
    const files = e.target.files;
    const length = files.length;

    if (length > 0) {
      setImage(files[0]);
      setImageShow(URL.createObjectURL(files[0]));
    }
  }

  function addBanner(e) {
    e.preventDefault();
    const formData = new FormData();
    formData.append("productId", productId);
    formData.append("productBanner", image);
    dispatch(add_banner(formData));
  }

  useEffect(() => {
    if (successMessage) {
      toast.success(successMessage);
      dispatch(messageClear());
    }
    if (errorMessage) {
      toast.error(errorMessage);
      dispatch(messageClear());
    }
  }, [successMessage, errorMessage]);

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <h2 className="font-medium text-xl text-[#d0d2d6] pb-5">
          Add Product Banner
        </h2>

        <form onSubmit={addBanner}>
          <div className="mb-4">
            <label
              className="flex justify-center items-center flex-col h-[180px] cursor-pointer border border-dashed rounded-md hover:border-red-500 w-full text-white"
              htmlFor="banner">
              <span>
                <FaImages />
              </span>
              <span>Select Banner Image</span>
            </label>
            <input
              required
              onChange={handleImage}
              className="hidden"
              type="file"
              id="banner"
              name="banner"
            />
          </div>
          {imageShow && (
            <div className="mb-4">
              <img
                src={imageShow}
                className="w-full h-[400px]"
              />
            </div>
          )}

          <button
            disabled={loader ? true : false}
            className="bg-red-500 w-[280px] hover:shadow-red-300/50 hover:shadow-lg text-white rounded-md px-7 py-2 mb-3">
            {loader ? (
              <PropagateLoader
                color="#fff"
                cssOverride={overrideStyle}
              />
            ) : (
              "Add Banner"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddBanner;
