import { NavLink, NewsInterface } from "./types"

export const categories: string[] = [
    "Biographies & Memoirs",            //0
    "History",                          //1
    "Science & Technology",             //2
    "Business & Economics",             //3
    "Self-Help & Personal Development", //4
    "Fantasy",                          //5
    "Dystopian - Political Fiction",    //6
    "Health & Wellness"                 //7
]

export const navLinks: NavLink[] = [
    {
        name: "HOME",
        path: "/"
    },
    {
        name: "PRODUCTS",
        path: "/products"
    },
    {
        name: "SERVICES",
        path: "/services"
    },
    {
        name: "ABOUT US",
        path: "/about"
    },
    {
        name: "NEWS",
        path: "/news"
    },
    {
        name: "CONTACT",
        path: "/contact"
    },
]

export const newsArray: NewsInterface[] = [
    {
        title: "US Best-Sellers – Books (Publishers Weekly List)",
        description: "Highlights the current top best-selling titles in hardcover fiction, non-fiction, and trade paperback categories. Authors include Carissa Broadbent, Emily McIntire, Taylor Jenkins Reid, Mel Robbins, Fredrik Backman, and more.",
        date: "August 14, 2025",
        link: "https://apnews.com/article/8c89cf826c3f1bc627eca2578ed2cd5f",
        image: "/PRH_Site_1200x628_july.webp",
    },
    {
        title: "14 New Paperbacks That Hit Shelves in August",
        description: "The Washington Post recommends newly released paperbacks, ranging from Oscar Wilde–themed fiction and Alan Hollinghurst’s work to Chelsea Bieker’s Clove, Elizabeth Strout’s Lucy Barton/Olive Kitteridge story, and a biography of Nat Turner.",
        date: "August 15, 2025",
        link: "https://www.washingtonpost.com/books/2025/08/15/new-recommended-paperback-releases/",
        image: "/washington-post.webp",
    },
    {
        title: "The Best Recent Crime and Thrillers – Review Roundup",
        description: "The Guardian reviews new thrillers including A Particularly Nasty Case (Adam Kay), Murder Takes a Vacation (Laura Lippman), The Final Vow (MW Craven), and The Dead Husband Cookbook (Danielle Valentine).",
        date: "August 15, 2025",
        link: "https://www.theguardian.com/books/2025/aug/15/the-best-recent-and-thrillers-review-roundup",
        image: "/3750.avif",
    },
    {
        title: "Chappell Roan’s New Book on Drag Persona",
        description: "Cosmopolitan previews an upcoming book (releasing October 7, 2025) where pop artist Chappell Roan reflects on how drag shapes her identity, artistry, and stage performance.",
        date: "August 2025 (pre-release coverage)",
        link: "https://www.penguinrandomhouse.com/books/800256/chappell-roan-by-jennifer-keishin-armstrong-dibs-baer-patrick-crowley-izzy-grinspan-jna-jefferson-ilana-kaplan-and-samantha-olson/",
        image: "/scream-of-consciousness-novels.webp",
    },
    {
        title: "National Library of Scotland Controversy",
        description: "Coverage of donor Alex Graham’s backlash after the library removed The Women Who Wouldn't Wheesht (a gender-critical book) from an exhibition, raising concerns over censorship and prompting threats to withdraw funding",
        date: "August 2025",
        link: "https://www.thetimes.com/uk/scotland/article/alex-graham-national-library-scotland-women-wouldnt-wheesht-gw8jfl7c8",
        image: "/national-library-scotland-edinburgh-united-260nw-1649286298.webp",
    },
    {
        title: "Pixels and Polygons Revives Canceled Beat ’Em Up Book",
        description: "The once-canceled unofficial Final Fight history book has been re-released under a new title. A celebration for retro gaming enthusiasts and book collectors.",
        date: "August 15, 2025",
        link: "https://www.thevideogamelibrary.org/book/beat-em-up-the-unofficial-history-of-the-genre-vol-1",
        image: "/191-1915174_capcom-beat-em-up-bundle-capcom-beat-em.webp",
    },
]