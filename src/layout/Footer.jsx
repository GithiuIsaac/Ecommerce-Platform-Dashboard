function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <div className="fixed bottom-0 left-0 w-full z-40">
        <div className="ml-0 lg:ml-[260px] rounded-md h-[30px] flex justify-between items-center bg-[#b5b8ef] px-5 transition-all ">
          <h1>Footer Section</h1>
          <p>ⓒ {year} Darware Systems</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
