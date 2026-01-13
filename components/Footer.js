import Link from "next/link";

const Footer = () => {
    return (
        <footer className="w-full bg-zinc-950 border-t border-zinc-800 text-white py-8 mt-auto">
            <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center text-sm text-zinc-400">
                <div className="mb-4 md:mb-0">
                    &copy; {new Date().getFullYear()} BitNode. All rights reserved.
                </div>
                <div className="flex gap-6">
                    <Link href="/" className="hover:text-white transition-colors">Home</Link>
                    <Link href="/about" className="hover:text-white transition-colors">About</Link>
                    <Link href="/contact" className="hover:text-white transition-colors">Contact</Link>
                    <Link href="https://github.com/abhayshaw1601/BitNode" className="hover:text-white transition-colors">GitHub</Link>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
