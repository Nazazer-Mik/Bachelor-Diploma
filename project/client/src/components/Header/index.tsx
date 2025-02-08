import "./styles.scss";

export default function Header() {
  return (
    <header>
      <div className="logo-section">
        <img src="logo.png" alt="Logo image" />
        <span>
          Take<em>@</em>Vote
        </span>
      </div>
      <center>
        <hr />
      </center>
    </header>
  );
}
