
export function Button({text , onClick}){
    return (
        <button onClick={onClick} type="button" className="cursor-pointer w-full text-white bg-slate-800 hover:bg-slate-900 focus:outline-none focus:ring-gray-300 font-medium rounded-lg text-sm px-5 py-2.5 mb-2 mt-2">{text}</button>
    )

}