function OrderDetails() {
  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <div className="flex justify-between items-center p-4">
          <h2 className="font-medium text-xl text-[#d0d2d6] p-3">
            Order Details
          </h2>

          <select className="px-4 py-2 focus:border-indigo-500 outline-none bg-[#475569] border border-slate-700 rounded-md text-[#d0d2d6]">
            <option value="">Pending</option>
            <option value="">Processing</option>
            <option value="">Warehouse</option>
            <option value="">Completed</option>
            <option value="">Cancelled</option>
          </select>
        </div>

        <div className="p-4">
          <div className="flex gap-2 text-lg text-[#d0d2d6]">
            <h2>Order ID: #34344</h2>
            <span>30 Jan 2025</span>
          </div>

          <div className="flex flex-wrap">
            <div className="w-[30%]">
              <div className="pr-3 text-[#d0d2d6] text-lg">
                <div className="flex flex-col gap-1">
                  <h2 className="pb-2 font-semibold">
                    Deliver To: Darware Systems
                  </h2>
                  <p>
                    <span className="text-sm">Random Address Location</span>
                  </p>
                </div>
                <div className="flex justify-start items-center gap-3">
                  <h2>Payment Status: </h2>
                  <span className="text-base">Paid</span>
                </div>
                <span>Price: KES. 45,000</span>

                <div className="mt-4 flex flex-col gap-4 bg-[#8288ed] rounded-md">
                  <div className="text-[#d0d2d6]">
                    <div className="flex gap-3 text-md items-center">
                      <img
                        className="w-[50px] h-[50px] rounded-md"
                        src="/images/category/1.jpg"
                      />

                      <div>
                        <h2>Product Name Here</h2>
                        <p>
                          <span>Brand: </span>
                          <span>Darware Brand </span>
                          <span className="text-lg">Quantity: 3</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-4 bg-[#8288ed] rounded-md">
                  <div className="text-[#d0d2d6]">
                    <div className="flex gap-3 text-md items-center">
                      <img
                        className="w-[50px] h-[50px] rounded-md"
                        src="/images/category/2.jpg"
                      />

                      <div>
                        <h2>Product Name Here</h2>
                        <p>
                          <span>Brand: </span>
                          <span>Darware Brand </span>
                          <span className="text-lg">Quantity: 3</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4 flex flex-col gap-4 bg-[#8288ed] rounded-md">
                  <div className="text-[#d0d2d6]">
                    <div className="flex gap-3 text-md items-center">
                      <img
                        className="w-[50px] h-[50px] rounded-md"
                        src="/images/category/3.jpg"
                      />

                      <div>
                        <h2>Product Name Here</h2>
                        <p>
                          <span>Brand: </span>
                          <span>Darware Brand </span>
                          <span className="text-lg">Quantity: 3</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className="w-[70%]">
              <div className="pl-3">
                <div className="mt-4 flex flex-col bg-[#8288ed] rounded-md p-4">
                  <div className="text-[#d0d2d6] py-4">
                    <div className="flex justify-start items-center gap-3 text-md">
                      <h2>Seller 1 Order: </h2>
                      <span>Pending</span>
                    </div>

                    <div className="flex gap-3 text-md items-center">
                      <img
                        className="w-[50px] h-[50px] rounded-md"
                        src="/images/category/4.jpg"
                      />

                      <div>
                        <h2>Product Name Here</h2>
                        <p>
                          <span>Brand: </span>
                          <span>Darware Brand </span>
                          <span className="text-lg">Quantity: 3</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="text-[#d0d2d6] py-4">
                    <div className="flex justify-start items-center gap-3 text-md">
                      <h2>Seller 2 Order: </h2>
                      <span>Pending</span>
                    </div>

                    <div className="flex gap-3 text-md items-center">
                      <img
                        className="w-[50px] h-[50px] rounded-md"
                        src="/images/category/5.jpg"
                      />

                      <div>
                        <h2>Product Name Here</h2>
                        <p>
                          <span>Brand: </span>
                          <span>Darware Brand </span>
                          <span className="text-lg">Quantity: 3</span>
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default OrderDetails;
