function Welcome({ isLoggedIn }) {
    return (
        <div>
        {/* 로그인 상태에 따라 다른 문구 출력 */}
        {isLoggedIn ? <h1>환영합니다!</h1> : <h1>로그인이 필요합니다.</h1>}
        
        {/* 알림이 있을 때만 표시 */}
        {newMessages > 0 && <p>새로운 메시지가 {newMessages}개 있습니다!</p>}
        </div>
    );
}

export default Welcome;