import Link from "next/link";
import { BsGithub, BsInstagram, BsTwitterX, BsWhatsapp } from "react-icons/bs";
import { FaFacebook } from "react-icons/fa";

export default function NotifPopUp() {
    return (
        <div className="flex justify-between py-2 px-75 bg-neutral-900 text-gray-400 text-base">
            <p>Don't miss our <span className="underline underline-offset-2 hover:text-gray-100 transition-colors hover:cursor-pointer">holiday offer</span> - up to <span className="font-black">50% OFF!</span></p>
            <div className="flex space-x-10">
                <Link href='https://facebook.com' target="_blank" className="hover:text-gray-100 transition-colors">
                    <FaFacebook/>
                </Link>
                <Link href='https://facebook.com' target="_blank" className="hover:text-gray-100 transition-colors">
                    <BsTwitterX/>
                </Link>
                <Link href='https://facebook.com' target="_blank" className="hover:text-gray-100 transition-colors">
                    <BsInstagram/>
                </Link>
                <Link href='https://facebook.com' target="_blank" className="hover:text-gray-100 transition-colors">
                    <BsWhatsapp/>
                </Link>
                <Link href='https://facebook.com' target="_blank" className="hover:text-gray-100 transition-colors">
                    <BsGithub/>
                </Link>
            </div>
        </div>
    )
}