import Container from "../ui/Container";
import logo from "./../../assets/Logo.svg";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="pt-[46px]">
      <Container width="max-w-content-1">
        <div className="flex items-center justify-between gap-2">
          <img className="h-[60px]" src={logo} alt="Logo" />

          <nav className="flex content-center items-center gap-14">
            <ul className="flex gap-16 text-[22px] font-medium text-[#242323]">
              <li>
                <a href="#">CATALOGUE</a>
              </li>
              <li>
                <a href="#">FASHION</a>
              </li>
              <li>
                <a href="#">FAVOURITE</a>
              </li>
              <li>
                <a href="#">LIFESTYLE</a>
              </li>
            </ul>
            <Link
              to="/signup"
              className="tex-2xl rounded-lg bg-black px-6 py-3 pb-[90px] font-medium text-[#FEFEFE]"
            >
              SIGN UP
            </Link>
          </nav>
        </div>
      </Container>
    </header>
  );
}

export default Header;
