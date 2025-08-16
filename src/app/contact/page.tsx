"use client"

import Image from "next/image";
import Link from "next/link";
import { FormEvent } from "react";

export default function Contact() {
    function handleSendMessage(e: FormEvent<HTMLFormElement>) {
        e.preventDefault();
    }

    return (
        <section>
            <div className="pt-35 pb-45 space-y-4 bg-gray-200">
                <p className="text-center">
                    <Link href={"/"} className="text-gray-400 hover:text-red-600 transition-colors">Home </Link>
                    /
                    <span> Contact</span>
                </p>
                <p className="text-center font-black text-7xl">Contact Us</p>
            </div>
            <div className="flex items-center justify-between px-75 space-x-10">
                <div className="w-1/2">
                    <Image
                        height={600}
                        width={600}
                        src={"/49643.jpg"}
                        alt="Contact us"
                    />  
                </div>
                <div className="w-full py-30 space-y-15">
                    <h1 className="text-5xl font-black">Contact with us</h1>
                    <form 
                        onSubmit={(event: FormEvent<HTMLFormElement>) => handleSendMessage(event)} 
                        className="space-y-3 text-xl text-gray-600"
                    >
                        <label
                            htmlFor="name"
                        >
                            Name <span className="text-red-600">*</span>
                        </label><br />
                        <input 
                            type="text" 
                            name="name" 
                            id="name" 
                            required
                            className="w-full border border-red-600 px-5 py-2 outline-none mt-3 shadow shadow-red-600 focus:shadow-lg transition-shadow"
                        /><br />
                        <label 
                            htmlFor="phone"
                        >
                            Phone <span className="text-red-600">*</span>
                        </label><br />
                        <input 
                            type="tel" 
                            name="phone" 
                            id="phone" 
                            required
                            className="w-full border border-red-600 px-5 py-2 outline-none mt-3 shadow shadow-red-600 focus:shadow-lg transition-shadow"
                        /><br />
                        <label 
                            htmlFor="email"
                        >
                            Email Address <span className="text-red-600">*</span>
                        </label><br />
                        <input 
                            type="email" 
                            name="email" 
                            id="email"
                            required
                            className="w-full border border-red-600 px-5 py-2 outline-none mt-3 shadow shadow-red-600 focus:shadow-lg transition-shadow"
                        /><br />
                        <label 
                            htmlFor="message"
                        >
                            Your Message <span className="text-red-600">*</span>
                        </label><br />
                        <textarea
                            name="message" 
                            id="message" 
                            required
                            className="w-full border border-red-600 px-5 py-2 outline-none mt-3 shadow shadow-red-600 focus:shadow-lg transition-shadow"
                        />
                        <button
                            type="submit"
                            className="bg-red-600 text-white py-2 px-6 mt-5 hover:cursor-pointer"
                        >
                            Send Message
                        </button>
                    </form>
                </div>
            </div>
            <section className="mx-75 py-40 newsletter-container my-20">
                <div className="space-y-10">
                <h1 className="text-center text-5xl font-black">Newsletter Updates</h1>
                <p className="text-center text-xl">Subscribe to receive emails on new product arrivals & special offers</p>
                <div className="flex justify-center space-x-10 text-xl px-80">
                    <input
                    type="email" 
                    name="email" 
                    id="email" 
                    placeholder="Enter Email"
                    className="bg-white placeholder:text-gray-600 px-5 py-2 w-full"
                    />
                    <button className="bg-red-600 py-2 px-8 text-white">Subscribe</button>
                </div>
                </div>
            </section>
        </section>
    )
}