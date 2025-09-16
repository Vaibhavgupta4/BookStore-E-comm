import React from "react";
import { Link } from "react-router-dom";

export default function Hero() {
    return (
        <div className="h-[75vh] flex flex-col md:flex-row items-center justify-center">
            {/* Left side - Content */}
            <div className="w-full md:12 md:mb-0 lg:w-3/6 flex flex-col justify-center items-center lg:items-start p-4">
                <h1 className="text-4xl lg:text-6xl font-semibold text-yellow-100 text-center lg:text-left">
                    Discover Your Next Great Read
                </h1>
                <p className="mt-4 text-xl text-zinc-300 text-center lg:text-left">
                    Uncover captivating stories, enriching knowledge and endless
                    inspiration in our curated collection of books.
                </p>
                <div className="mt-8">
                    <Link to="/allBooks" className="text-2xl text-yellow-300 font-semibold border border-yellow-100 px-10 py-2 rounded-full hover:bg-zinc-800">
                        Discover Books
                    </Link>
                </div>
            </div>

            {/* Right side - Image */}
            <div className="w-full lg:w-1/2 flex justify-center items-center p-4">
                <img 
                    src="hero.png" 
                    alt="Books collection" 
                    className="max-w-full h-auto"
                />
            </div>
        </div>
    );
};