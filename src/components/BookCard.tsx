import { BsStarFill } from "react-icons/bs"

export default function BookCard(
    props: { 
        title: string,
        author: string,
        image: string,
        category: string, 
        price: number, 
        isSale: boolean,
        salePercentage: number,
        rating: number
    }
) {
    const ratings = [
        <div className="text-gray-600 font-black">No Rating Available!</div>,
        <div>
            <BsStarFill/>
        </div>,
        <div className="flex space-x-2 text-yellow-500">
            <BsStarFill/>
            <BsStarFill/>
        </div>,
        <div className="flex space-x-2 text-yellow-500">
            <BsStarFill/>
            <BsStarFill/>
            <BsStarFill/>
        </div>,
        <div className="flex space-x-2 text-yellow-500">
            <BsStarFill/>
            <BsStarFill/>
            <BsStarFill/>
            <BsStarFill/>
        </div>,
        <div className="flex space-x-2 text-yellow-500">
            <BsStarFill/>
            <BsStarFill/>
            <BsStarFill/>
            <BsStarFill/>
            <BsStarFill/>
        </div>,
    ]

    return (
        <div className="flex items-center flex-row border border-red-600 rounded-4xl shadow shadow-red-600 hover:shadow-xl transition-shadow w-1/3 hover:cursor-pointer">
            <div className="flex justify-center w-1/2 h-full">
                <img
                    src={props.image}
                    alt="product"
                    className="bg-cover rounded-l-4xl"
                />
            </div>
            <div className="py-10 px-5 space-y-2">
                {/**props.isSale && <p className="absolute py-2 px-3 m-4 rounded-2xl bg-red-600 text-white font-bold text-center">Sale $$</p>*/}
                <p className="text-lg font-semibold">{props.title}</p>
                <p className="text-gray-500">By {props.author}</p>
                {props.isSale ?
                    <div className="flex space-x-3">
                        <p className="text-gray-600 font-black">${(props.price - (props.price * props.salePercentage) / 100).toFixed(2)}</p> 
                        <p className="text-gray-500 line-through">${props.price.toFixed(2)}</p>
                    </div>
                    :
                    <p className="text-gray-600 font-black">${props.price.toFixed(2)}</p>
                }
                <div className="text-gray-500">{ratings[props.rating]}</div>
                <p className="text-gray-500">{props.category}</p>
                <button
                    className="bg-red-600 text-white py-2 px-5"
                >
                    Add To Cart
                </button>
            </div>
        </div>
    )
}