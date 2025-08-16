import Link from "next/link";
import { NewsInterface } from "../../types";
import Image from "next/image";

export default function NewsCard({title, description, date, link, image}: NewsInterface) {
    return (
        <Link href={link} target="_blank">
            <div className="border border-gray-400 ">
                <div>
                    <img
                        src={image}
                        alt="News Image"
                        className="w-full"
                    />
                </div>
                <div className="p-5 space-y-4 h-full w-full">
                    <h1 className="font-bold">{title}</h1>
                    <p className="text-gray-500">{description}</p>
                    <p className="text-gray-500 font-black">On {date}</p>
                </div> 
            </div>
        </Link>
    )
}