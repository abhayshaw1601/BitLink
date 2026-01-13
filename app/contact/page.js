export default function Contact() {
    return (
        <div className="min-h-screen pt-24 px-6 flex items-center justify-center bg-zinc-950 text-white relative">


            <div className="bg-zinc-900 border border-zinc-800 w-full max-w-lg p-8 md:p-12 rounded-xl shadow-lg">
                <h1 className="text-3xl md:text-4xl font-bold mb-6 text-center text-white">
                    Get in Touch
                </h1>
                <p className="text-zinc-400 text-center mb-8">
                    Have questions or feedback? We'd love to hear from you.
                </p>

                <form className="space-y-6">
                    <div>
                        <label htmlFor="name" className="block text-sm font-medium text-zinc-300 mb-2">Name</label>
                        <input
                            type="text"
                            id="name"
                            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all placeholder-zinc-600"
                            placeholder="Your Name"
                        />
                    </div>

                    <div>
                        <label htmlFor="email" className="block text-sm font-medium text-zinc-300 mb-2">Email</label>
                        <input
                            type="email"
                            id="email"
                            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all placeholder-zinc-600"
                            placeholder="your@email.com"
                        />
                    </div>

                    <div>
                        <label htmlFor="message" className="block text-sm font-medium text-zinc-300 mb-2">Message</label>
                        <textarea
                            id="message"
                            rows="4"
                            className="w-full bg-zinc-950 border border-zinc-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all placeholder-zinc-600"
                            placeholder="How can we help?"
                        ></textarea>
                    </div>

                    <button type="submit" className="w-full bg-white hover:bg-zinc-200 text-black font-bold py-3 rounded-lg shadow-md transform transition hover:scale-[1.02] active:scale-95">
                        Send Message
                    </button>
                </form>
            </div>
        </div>
    );
}
