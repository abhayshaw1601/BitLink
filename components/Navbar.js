import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="h-16 bg-zinc-950 border-b border-zinc-800 flex justify-between items-center px-6 md:px-12 fixed w-full top-0 z-50 text-white shadow-sm">
            <div className="logo font-bold text-2xl tracking-tight text-white">
                <Link href="/">BitLinks</Link>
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
