function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer>
      <h1>Footer Section</h1>
      <p>Copyright ⓒ {year}</p>
    </footer>
  );
}

export default Footer;
