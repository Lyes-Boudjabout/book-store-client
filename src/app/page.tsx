import { CgCheck } from "react-icons/cg"
import Image from "next/image"
import { RiSecurePaymentFill } from "react-icons/ri"
import { BiMoneyWithdraw, BiSupport } from "react-icons/bi"
import { GrDeliver } from "react-icons/gr"
import Link from "next/link"
import BookCard from "@/components/BookCard"
import { categories } from "../../constants"

export default function Home() {
  return (
    <>
      {/* Main Section */}
      <main className="flex items-center text-neutral-800 px-75 py-40 bg-gray-200">
        <div className="space-y-10">
          <p className="text-6xl font-extrabold">
            Brand New Collection
          </p>
          <p className="text-xl pr-70">Step into a world of stories — from exclusive first editions to the latest bestsellers, curated for the discerning reader.</p>
          <div className="flex space-x-10 text-xl">
            <div className="flex items-center space-x-2">
              <CgCheck className="text-white bg-neutral-700 rounded-full"/>
              <p>Top Authors</p>
            </div>
            <div className="flex items-center space-x-2">
              <CgCheck className="text-white bg-neutral-700 rounded-full"/>
              <p>Premium Editions</p>
            </div>
            <div className="flex items-center space-x-2">
              <CgCheck className="text-white bg-neutral-700 rounded-full"/>
              <p>Free Shipping</p>
            </div>
          </div>
          <button 
            className="text-2xl bg-red-600 text-white px-15 py-5 mt-10"
          >
            Explore Shop
          </button>
        </div>
        <div>
          <Image
            height={800}
            width={800}
            src={"/Book-PNG-3.webp"}
            alt="Mastering Ethereum Book"
          />
        </div>
      </main>

      {/* Four Icons Section */}
      <div className="flex justify-between items-center px-85 py-15 bg-neutral-900 text-white">
        <div className="space-y-3">
          <div className="flex justify-center">
            <RiSecurePaymentFill size={70}/>
          </div>
          <div>
            <p className="text-center text-2xl font-black">Secure Payment</p>
            <p className="text-center">100 % secure payment</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-center">
            <BiMoneyWithdraw size={70}/>
          </div>
          <div>
            <p className="text-center text-2xl font-black">30 days return</p>
            <p className="text-center">If goods have problems</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-center">
            <BiSupport size={70}/>
          </div>
          <div>
            <p className="text-center text-2xl font-black">24/7 Support</p>
            <p className="text-center">Dedicated Support</p>
          </div>
        </div>
        <div className="space-y-3">
          <div className="flex justify-center">
            <GrDeliver size={60}/>
          </div>
          <div>
            <p className="text-center text-2xl font-black">Free Delivery</p>
            <p className="text-center">For all order over 80$</p>
          </div>
        </div>
      </div>

      {/* New Arrivals Section */}
      <section className="py-20 space-y-4">
        <p className="text-gray-400 px-75 ">Check out latest products</p>
        <div className="flex justify-between items-center px-75 ">
          <h1 className="text-5xl font-extrabold">New Arrivals</h1>
          <Link
            href={"/products"}
            className="font-semibold text-xl border-2 py-2 px-6 hover:border-red-600 hover:bg-red-600 hover:text-white transition-colors hover:cursor-pointer"
          >
            View All
          </Link>
        </div>
        <div className="flex justify-between mt-15 w-full space-x-6 px-20">
          <BookCard
            title="Mastering Ethereum"
            author="Andreas M. Antonopoulos"
            image="/mastering-ethereum.jpeg"
            category={categories[2]} 
            price={100}
            isSale={true}
            salePercentage={10}
            rating={4}
          />
          <BookCard
            title="Mastering Bitcoin"
            author="David A. Harding"
            image="/mastering-bitcoin.webp"
            category={categories[2]} 
            price={100}
            isSale={false}
            salePercentage={10}
            rating={0}
          />
          <BookCard
            title="Mastering Blockchain"
            author="Lorne Lantz & Daniel Cawrey"
            image="/mastering-blockchain.webp"
            category={categories[2]} 
            price={120}
            isSale={true}
            salePercentage={15}
            rating={5}
          />
          <BookCard
            title="Hands-On Smart Contract Development"
            author="Kevin Soloria"
            image="/smart-contract-dev.webp"
            category={categories[2]} 
            price={85}
            isSale={false}
            salePercentage={10}
            rating={2}
          />
        </div>
      </section>
      <section className="flex justify-between px-75 bg-neutral-900 text-white text-2xl py-35">
        <div className="py-30 fiction-container">
          <div className="bg-neutral-900 px-25 py-8 mr-15 mt-60 space-y-5 hover:bg-red-600 hover:cursor-pointer transition-all">
            <p>289 titles</p>
            <h1 className="font-extrabold text-4xl">Fiction</h1>
          </div>
        </div>
        <div className="py-30 non-fiction-container">
          <div className="bg-neutral-900 px-25 py-8 mr-15 mt-60 space-y-5 hover:bg-red-600 hover:cursor-pointer transition-all">
            <p>461 titles</p>
            <p className="font-extrabold text-4xl">Non-Fiction</p>
          </div>
        </div>
        <div className="py-30 authors-container">
          <div className="bg-neutral-900 px-25 py-8 mr-15 mt-60 space-y-5 hover:bg-red-600 hover:cursor-pointer transition-all">
            <p>167 authors</p>
            <p className="font-extrabold text-4xl">Authors</p>
          </div>
        </div>
      </section>
      {/* Popular Section */}
      <section className="py-40 space-y-4">
        <p className="text-gray-400 text-center px-75 ">Check out popular products</p>
        <h1 className="text-5xl font-extrabold text-center px-75">Popular Products</h1>
        <div className="flex justify-between mt-15 w-full space-x-6 px-20">
          <BookCard
            title="Harry Potter and the Philosopher’s Stone"
            author="J.K. Rowling"
            image="/harry-potter.webp"
            category={categories[5]} 
            price={100}
            isSale={true}
            salePercentage={10}
            rating={4}
          />
          <BookCard
            title="The Lord of the Rings"
            author="J.R.R. Tolkien"
            image="/lord-of-rings.webp"
            category={categories[5]} 
            price={100}
            isSale={false}
            salePercentage={10}
            rating={3}
          />
          <BookCard
            title="1984"
            author="George Orwell"
            image="/1984.webp"
            category={categories[6]} 
            price={120}
            isSale={true}
            salePercentage={15}
            rating={5}
          />
          <BookCard
            title="To Kill a Mockingbird"
            author="Harper Lee"
            image="/To_Kill_a_Mockingbird.jpg"
            category={categories[1]} 
            price={85}
            isSale={false}
            salePercentage={10}
            rating={2}
          />
        </div>
      </section>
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
    </>
  );
}
