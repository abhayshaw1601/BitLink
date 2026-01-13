import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="h-16 bg-zinc-950/80 backdrop-blur-md border-b border-zinc-800 flex justify-between items-center px-6 md:px-12 fixed w-full top-0 z-50 text-white shadow-sm">
            <div className="logo font-bold text-2xl tracking-tight text-white flex items-center gap-2">
                <Link href="/" className="flex items-center gap-2">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 text-white">
                        <path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12ZM12 8.25a.75.75 0 0 1 .75.75v3.75a.75.75 0 0 1-1.5 0V9a.75.75 0 0 1 .75-.75Zm0 8.25a.75.75 0 1 0 0-1.5.75.75 0 0 0 0 1.5Z" clipRule="evenodd" className="hidden" />
                        <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-1 14H9v-2h2v2zm0-4H9V7h2v5z" className="hidden" />
                        <path fillRule="evenodd" d="M19.902 4.098a3.75 3.75 0 0 0-5.304 0l-4.5 4.5a3.75 3.75 0 0 0 1.035 6.037.75.75 0 0 1-.646 1.353 5.25 5.25 0 0 1-1.449-8.45l4.5-4.5a5.25 5.25 0 1 1 7.424 7.424l-1.757 1.757a.75.75 0 1 1-1.06-1.06l1.757-1.757a3.75 3.75 0 0 0 0-5.304Zm-7.389 4.291a3.75 3.75 0 0 0 0 5.304l4.5 4.5a3.75 3.75 0 0 0 5.304 0 3.75 3.75 0 0 0-1.035-6.037.75.75 0 0 1 .646-1.353 5.25 5.25 0 0 1 1.449 8.45l-4.5 4.5a5.25 5.25 0 1 1-7.424-7.424l1.757-1.757a.75.75 0 1 1 1.06 1.06l-1.757 1.757Z" clipRule="evenodd" />
                    </svg>
                    <span>BitNode</span>
                </Link>
            </div>
            <ul className="flex gap-8 items-center font-medium text-zinc-400">
                <li className="hover:text-white transition-colors duration-200">
                    <Link href="/">Home</Link>
                </li>
                <li className="hover:text-white transition-colors duration-200">
                    <Link href="/about">About</Link>
                </li>
                <li className="hover:text-white transition-colors duration-200">
                    <Link href="/contact">Contact</Link>
                </li>
                <li className="flex gap-4">
                    <Link href="/shorten">
                        <button className="bg-white hover:bg-zinc-200 text-black px-5 py-2 rounded-md font-bold shadow-md transition-all transform hover:scale-105 active:scale-95">
                            Get Started
                        </button>
                    </Link>
                </li>
            </ul>
        </nav>
    );
};

export default Navbar;
