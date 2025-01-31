import { useState } from "react";
import { Link } from "react-router-dom";

function NewProduct() {
  const [state, setState] = useState({
    name: "",
    description: "",
    discount: "",
    price: "",
    brand: "",
    stock: "",
  });

  function handleInput(e) {
    setState({
      ...state,
      [e.target.name]: e.target.value,
    });
  }

  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <div className="flex justify-between items-center pb-4">
          <h1 className="text-[#d0d2d6] text-xl font-semibold">
            Add New Product
          </h1>
          <Link
            to="/seller/dashboard/products"
            className="bg-blue-500 hover:shadow-blue-500/50 hover:shadow-lg text-white rounded-md px-7 py-2 my-2">
            All Products
          </Link>
        </div>

        <div>
          <form>
            <div className="flex flex-col mb-3 md:flex-row gap-4 w-full text-[#d0d2d6]">
              <div className="flex flex-col w-full gap-1">
                <label htmlFor="name">Product Name</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.name}
                  type="text"
                  name="name"
                  id="name"
                  placeholder="Product Name"
                />
              </div>

              <div className="flex flex-col w-full gap-1">
                <label htmlFor="brand">Brand Name</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.brand}
                  type="text"
                  name="brand"
                  id="brand"
                  placeholder="Brand Name"
                />
              </div>
            </div>

            <div className="flex flex-col mb-3 md:flex-row gap-4 w-full text-[#d0d2d6]">
              {/* Categories will only be added by the admin. 
              This section will include a select form, a search bar, and the available category options */}

              <div className="flex flex-col w-full gap-1 relative">
                <label htmlFor="category">Product Category</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.name}
                  type="text"
                  name="category"
                  id="category"
                  placeholder="---Select Category---"
                />
                <div
                  className={`absolute top-[101%] bg-slate-800 w-full transition-all ${
                    showCategory ? "scale-100" : "scale-0"
                  }`}>
                  <div className="w-full px-4 py-2 fixed">
                    <input
                      className="px-3 py-1 focus:border-indigo-500 outline-none bg-transparent border border-slate-700 rounded-md text-[#d0d2d6] overflow-hidden"
                      type="text"
                      placeholder="Search Categories"
                    />
                  </div>
                  <div className="pt-14">
                    <div className="flex justify-start items-start flex-col h-[200px] overflow-x-scroll">
                      {allCategories.map((category, index) => (
                        <span
                          onClick={() => {
                            setShowCategory(false);
                            setCategory(category.name);
                            setSearchValue("");
                            setAllCategories(categories);
                          }}>
                          {category.name}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              <div className="flex flex-col w-full gap-1">
                <label htmlFor="stock">Current Stock</label>
                <input
                  className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#6a5fdf] border border-slate-700 rounded-md text-[#d0d2d6]"
                  onChange={handleInput}
                  value={state.stock}
                  type="text"
                  name="stock"
                  id="stock"
                  placeholder="Current Stock"
                />
              </div>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

export default NewProduct;
