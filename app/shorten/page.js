'use client'
import React, { useState } from 'react'
import Link from 'next/link'

function Shorten() {
    const [url, seturl] = useState("")
    const [shorturl, setShorturl] = useState("")
    const [generated, setGenerated] = useState("")
    const [loading, setLoading] = useState(false);

    const generate = () => {
        if (!url || !shorturl) {
            alert("Please fill in both fields");
            return;
        }

        setLoading(true);
        const myHeaders = new Headers();
        myHeaders.append("Content-Type", "application/json");

        const raw = JSON.stringify({
            "url": url,
            "shorturl": shorturl
        });

        const requestOptions = {
            method: "POST",
            headers: myHeaders,
            body: raw,
            redirect: "follow"
        };

        fetch("/api/generate", requestOptions)
            .then((response) => response.json())
            .then((result) => {
                setLoading(false);
                if (result.success) {
                    seturl("")
                    setShorturl("")
                    setGenerated(`${process.env.NEXT_PUBLIC_HOST}/${shorturl}`)
                    alert(result.message)
                } else {
                    alert(result.message)
                }
                console.log(result)
            })
            .catch((error) => {
                setLoading(false);
                console.error(error)
                alert("An error occurred")
            });
    }

    return (
        <div className='min-h-screen pt-24 px-6 flex flex-col items-center justify-start relative overflow-hidden'>

            <div className='w-full max-w-xl flex flex-col items-center'>
                <h1 className='text-4xl md:text-5xl font-bold text-center mb-8 text-white'>
                    Generate Short Link
                </h1>

                <div className='bg-zinc-900 border border-zinc-800 w-full p-8 md:p-10 rounded-xl flex flex-col gap-6 shadow-lg'>
                    <div className="flex flex-col gap-2">
                        <label className="text-zinc-400 text-sm font-medium ml-1">Original URL</label>
                        <input
                            type="text"
                            placeholder="https://example.com/very-long-url"
                            onChange={(e) => seturl(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    generate();
                                }
                            }}
                            value={url}
                            className='w-full bg-zinc-950 border border-zinc-700 rounded-lg px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all placeholder-zinc-600'
                        />
                    </div>

                    <div className="flex flex-col gap-2">
                        <label className="text-zinc-400 text-sm font-medium ml-1">Custom Short Name</label>
                        <input
                            type="text"
                            placeholder="my-link"
                            onChange={(e) => setShorturl(e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    generate();
                                }
                            }}
                            value={shorturl}
                            className='w-full bg-zinc-950 border border-zinc-700 rounded-lg px-5 py-4 text-white focus:outline-none focus:ring-2 focus:ring-white transition-all placeholder-zinc-600'
                        />
                    </div>

                    <button
                        onClick={generate}
                        disabled={loading}
                        className={`mt-2 w-full bg-white hover:bg-zinc-200 text-black text-lg font-bold py-4 rounded-lg shadow-md transform transition hover:scale-[1.02] active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        {loading ? "Generating..." : "Generate Short Link"}
                    </button>
                </div>

                {generated && (
                    <div className='mt-8 w-full bg-zinc-900 border border-zinc-700 p-6 rounded-lg flex flex-col gap-3 items-center justify-center animate-fade-in'>
                        <h2 className='text-lg font-semibold text-green-400'>Success! Your User Link:</h2>
                        <Link target="_blank" href={generated} className='text-xl md:text-2xl font-bold text-white hover:underline decoration-white decoration-2 underline-offset-4 break-all text-center'>
                            {generated}
                        </Link>
                    </div>
                )}
            </div>
        </div>
    )
}

export default Shorten
