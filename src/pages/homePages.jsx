import React, { useEffect, useState } from "react";
import CardCategory from "../components/cardCategory";
import Navigation from "../components/navigation";
import { getCategories } from "../api/category";

export default function HomePages() {
    const [categories, setCategories] = useState([]);

    useEffect(() => {
        getCategories()
            .then((response) => {
                setCategories(response);
                console.log("Categories:", response);
            })
            .catch((error) => {
                console.error("Error fetching categories:", error);
            });
    }, [])

    return (
        <main className="relative">
            <Navigation />
            <section className="flex flex-col items-center relative justify-center lg:h-96 h-48  mt-20">
                <h1 className="text-black font-bold text-3xl z-10">Queue Monitoring</h1>
                <div className="absolute w-full flex items-center justify-center p-5 rounded-lg ">

                    <img src="https://picsum.photos/400" alt="Queue Monitoring" className="w-full object-cover lg:h-96 h-48 rounded-2xl" />
                </div>
            </section>
            <section>
                <div className="flex flex-col px-5">
                    <h2 className="text-black font-bold text-xl py-10">Queue List</h2>
                    {categories.length > 0 ?
                        <div className="grid lg:grid-cols-4 grid-cols-2 gap-4 mb-10">
                            {categories.map((category) => (
                                <CardCategory key={category.id} id={category.id} name={category.name} />
                            ))}
                        </div>
                        :
                        <div className="flex flex-col items-center justify-center w-full h-full py-20">
                            <p className="text-gray-500  ">No queues available</p>
                        </div>
                    }
                </div>
            </section>
        </main>
    )
}