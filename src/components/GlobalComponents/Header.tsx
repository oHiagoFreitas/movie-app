import Logo from "../../assets/Logo_MA.svg";
import ThemeToggle from "./ThemeToggle";
import LanguageSwitcher from "./LanguageSwitcher";

export default function Header() {
  return (
    <header>
      <nav>
        <div className="logo-group">
          <img src={Logo} alt="Logo" />
          <h2>Movie APP</h2>
        </div>
        <LanguageSwitcher />
        <ThemeToggle />
      </nav>
    </header>
  );
}
