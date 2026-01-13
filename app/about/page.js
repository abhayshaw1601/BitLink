import Image from "next/image";

export default function About() {
    return (
        <div className="min-h-screen pt-24 px-6 md:px-20 bg-zinc-950 text-white relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-20 right-0 w-[500px] h-[500px] bg-zinc-800/20 rounded-full blur-3xl -z-10 pointer-events-none"></div>

            <div className="max-w-4xl mx-auto">
                <h1 className="text-4xl md:text-6xl font-bold mb-8 text-white">
                    About BitLinks
                </h1>

                <div className="bg-zinc-900 border border-zinc-800 p-8 md:p-12 rounded-xl mb-12 shadow-sm">
                    <p className="text-lg md:text-xl text-zinc-300 leading-relaxed mb-6">
                        BitLinks is a modern URL shortening service designed to make sharing links easier, cleaner, and more professional.
                        We believe that every link is an opportunity to connect, and we provide the tools to make those connections seamless.
                    </p>
                    <p className="text-lg md:text-xl text-zinc-300 leading-relaxed">
                        Built with Next.js and Tailwind CSS, BitLinks showcases the power of modern web technologies to deliver a fast, responsive, and beautiful user experience.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 gap-8">
                    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl">
                        <h2 className="text-2xl font-bold mb-4 text-white">Our Mission</h2>
                        <p className="text-zinc-400">
                            To simplify the web by transforming long, cluttered URLs into short, memorable links that are easy to share across any platform.
                        </p>
                    </div>
                    <div className="bg-zinc-900 border border-zinc-800 p-8 rounded-xl">
                        <h2 className="text-2xl font-bold mb-4 text-white">Our Vision</h2>
                        <p className="text-zinc-400">
                            To become the go-to platform for link management, providing reliable and aesthetically pleasing tools for individuals and businesses alike.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
