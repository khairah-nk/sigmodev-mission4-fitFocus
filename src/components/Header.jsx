import Logo from "./Logo.jsx";

function Header() {
  return (
    <div className="top-nav">
      <div className="d-flex align-items-center gap-2">
        <Logo size={40} />
        <div>
          <div className="wordmark">rep &amp; plate</div>
          <div className="wordmark-sub d-none d-sm-block">exercise &amp; meal tracker</div>
        </div>
      </div>
    </div>
  );
}

export default Header;
