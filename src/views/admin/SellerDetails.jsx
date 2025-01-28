function SellerDetails() {
  return (
    <div className="px-2 lg:px-7 pt-5">
      <div className="w-full p-4 bg-[#6a5fdf] rounded-md">
        <h2 className="font-medium text-xl text-[#d0d2d6] pb-3">
          Seller Details
        </h2>

        <div className="w-full flex flex-wrap text-[#d0d2d6]">
          <div className="w-3/12 flex justify-center items-center py-3">
            <div>
              <img
                className="w-full h-[230px]"
                src="/images/demo.jpg"
              />
            </div>
          </div>

          <div className="w-4/12">
            <div className="px-0 md:px-5 py-0">
              <div className="py-1 text-lg">
                <h2>Seller Info</h2>
              </div>
              <div className="flex justify-between text-sm flex-col gap-2 p-4 bg-[#9e97e9] rounded-md">
                <div className="flex gap-2 font-bold text-black">
                  <span>Name: </span>
                  <span>Darware Ecommerce</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Email: </span>
                  <span>seller@email.com</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Role: </span>
                  <span>Seller</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Status: </span>
                  <span>Active</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Payment Status: </span>
                  <span>Active</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Location: </span>
                  <span>Westlands, Nairobi</span>
                </div>
              </div>
            </div>
          </div>

          <div className="w-5/12">
            <div className="px-0 md:px-5 py-0">
              <div className="py-1 text-lg">
                <h2>Shop Info</h2>
              </div>
              <div className="flex justify-between text-sm flex-col gap-2 p-4 bg-[#9e97e9] rounded-md">
                <div className="flex gap-2 font-bold text-black">
                  <span>Total Product: </span>
                  <span>50</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Total Order: </span>
                  <span>50</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Total Amount: </span>
                  <span>5000</span>
                </div>
                <div className="flex gap-2 font-bold text-black">
                  <span>Join On: </span>
                  <span>2023-10-10</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default SellerDetails;
