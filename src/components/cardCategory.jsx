import React from "react";
import { useNavigate } from "react-router-dom";
export default function CardCategory({id, name}) {
    const navigate = useNavigate();
    return (
        <div className="w-full h-60 rounded-lg shadow-md overflow-hidden"
            onClick={() => navigate(`/${id}`)}
        >
            <img src="https://picsum.photos/400/700" alt="Category Card" className="w-full h-40 object-cover" />
            <div className="p-5">
                <h3 className="text-black font-bold text-sm pb-2">{name}</h3>
                <p className="text-gray-600 text-xs">Description of the category goes here.</p>
            </div>
        </div>
    )

}