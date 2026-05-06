function Header(props) {
  return (
    <header>
      {/* 2. 중괄호 { }를 열고 props.이름 형식으로 사용합니다. */}
      <h1 style={{ color:props.color }}>{props.title}</h1>
    </header>
  );
}

export default Header;