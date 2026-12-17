import Link from 'next/link';

export default function Header() {
    return (
    <header className="site-header">
        <div className="header-inner">
        <Link href="/" className="logo">
            🍳 오늘 뭐 먹지?
        </Link>

        <nav className="nav-links" aria-label="주 메뉴">
            <Link href="/">홈</Link>
            <Link href="/recipes">레시피</Link>
            <Link href="/favorites">찜 목록</Link>
        </nav>
        </div>
    </header>
    );
}