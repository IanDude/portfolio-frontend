const Footer = () => {
  return (
    <>
      <footer className="flex flex-row justify-between w-full px-5">
        <div className="flex flex-row gap-2">
          <span>&copy;</span>
          <span>Year</span>
          <span>Ian Dudley Alojado</span>
        </div>
        <div className="flex flex-row gap-2">
          <a href="">Github</a>
          <a href="">LinkedIn</a>
          <a href="">Email</a>
        </div>
      </footer>
    </>
  );
};
export default Footer;
