import Link from "next/link";
import { newsArray } from "../../../constants";
import NewsCard from "@/components/NewsCard";
import { NewsInterface } from "../../../types";

export default function News() {
    return (
        <section className="space-y-35">
            <div className="py-30 space-y-4 bg-gray-200">
                <p className="text-center">
                    <Link href={"/"} className="text-gray-400 hover:text-red-600 transition-colors">Home </Link>
                    /
                    <span> News</span>
                </p>
                <p className="text-center font-black text-7xl">News</p>
            </div>
            <div className="grid grid-cols-3 px-75 space-x-6 items-stretch space-y-6">
                {newsArray.map((element: NewsInterface, index: number) => 
                    <NewsCard
                        key={index} 
                        title={element.title} 
                        description={element.description} 
                        date={element.date} 
                        link={element.link}
                        image={element.image}
                    />
                )}
            </div>
        </section>
    )
}