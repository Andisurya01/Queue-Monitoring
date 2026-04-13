import React, { useCallback, useEffect, useRef, useState } from "react";
import { FiArrowLeft } from "react-icons/fi";
import { useParams } from "react-router-dom";
import { getCurrentTicket, getTicketsByCategory } from "../api/ticket";
import socket from "../util/socket";
import { getCategoryById } from "../api/category";


export default function Category() {
    const { id } = useParams();
    const [tickets, setTickets] = React.useState([]);
    const [currentTicket, setCurrentTicket] = React.useState({});
    const [category, setCategory] = useState({});
    const containerRef = useRef(null);


    const fetchTicketByCategory = useCallback(async () => {
        getTicketsByCategory(id)
            .then((res) => {
                setTickets(res);
                console.log(res);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [id])

    const fetchCategory = useCallback(async () => {
        getCategoryById(id)
            .then((res) => {
                setCategory(res);
                console.log(res);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [id])
    const fetchCurrentTicketDetails = useCallback(async () => {
        getCurrentTicket(id)
            .then((res) => {
                setCurrentTicket(res);
                console.log("current ticket", res);
            })
            .catch((err) => {
                console.log(err);
            });
    }, [id])

    useEffect(() => {
        fetchTicketByCategory();
        fetchCurrentTicketDetails();
        fetchCategory();

        const currentEl = containerRef.current?.querySelector(".current-ticket");
        if (currentEl) {
            currentEl.scrollIntoView({ behavior: "auto", block: "center" });
        }

        const handleRealtimeUpdate = () => {
            console.log('Real-time update detected, refetching tickets...');
            fetchTicketByCategory();
            fetchCurrentTicketDetails();
        };

        socket.on('ticketCreated', handleRealtimeUpdate);
        socket.on('startQueue', handleRealtimeUpdate);
        socket.on('ticketSkipped', handleRealtimeUpdate);
        socket.on('ticketDone', handleRealtimeUpdate);

        return () => {
            socket.off('ticketCreated', handleRealtimeUpdate);
            socket.off('startQueue', handleRealtimeUpdate);
            socket.off('ticketSkipped', handleRealtimeUpdate);
            socket.off('ticketDone', handleRealtimeUpdate);
        };
    }, [fetchTicketByCategory, fetchCurrentTicketDetails, fetchCategory]);

    return (
        <section className="flex flex-col h-screen p-5 bg-slate-100">
            <div className="flex items-center mb-5">
                <FiArrowLeft size={25} className="mr-2" onClick={() => window.history.back()} />
                <h1 className="text-xl font-bold"> Queue Monitor</h1>
            </div>
            <div className="lg:grid lg:grid-cols-4 lg:gap-5">
                <div className="lg:col-span-3 flex flex-col gap-5">
                    <div className="flex flex-col lg:p-5 bg-white rounded-lg ">
                        <h2 className="font-semibold lg:text-5xl">{category.name}</h2>
                        <p className="text-gray-600 text-xs lg:text-lg">Description of the category goes here.</p>
                    </div>
                    <div
                        id="queueNumber"
                        ref={containerRef}
                        className="grid grid-cols-5 lg:grid-cols-10 max-h-[500px] overflow-y-auto bg-white rounded-lg p-5"
                    >                        {tickets.length === 0 ? (
                        <div className="col-span-5 h-full lg:col-span-10  flex justify-center items-center  text-gray-500 rounded-2xl font-bold">
                            Belum ada antrian hari ini
                        </div>
                    ) : tickets.map((ticket, index) => (
                        <div key={index} className={`font-bold rounded-2xl ${ticket.status === "CURRENT" ? "scale-125 shadow-2xl" : ""} lg:text-2xl text-center w-full h-20 lg:h-32 flex justify-center items-center border-4 border-white ${ticket.status === "DONE" ? "bg-[#10B981] text-white" : ticket.status === "SKIPPED" ? "bg-[#EF4444] text-white" : ticket.status === "WAITING" ? "bg-[#3B82F6] text-white" : "bg-[#F59E0B]"}`}>
                            {ticket.number}
                        </div>
                    ))}
                    </div>
                </div>
                <div className="flex flex-col gap-5">
                    <div className="flex flex-col bg-white rounded-lg p-5">
                        <h2 className="text-md lg:text-2xl font-semibold pb-5">Keterangan</h2>
                        <div className="relative">
                            <div className="flex items-center mb-2">
                                <div className="w-4 h-4 bg-[#3B82F6] border border-white mr-2"></div>
                                <p className="text-sm lg:text-lg">Dalam Antrian</p>
                            </div>
                            <div className="flex items-center mb-2">
                                <div className="w-4 h-4 bg-[#F59E0B] border border-white mr-2"></div>
                                <p className="text-sm lg:text-lg">Nomor Sekarang</p>
                            </div>
                            <div className="flex items-center mb-2">
                                <div className="w-4 h-4 bg-[#10B981] border border-white mr-2"></div>
                                <p className="text-sm lg:text-lg">Telah Selesai/Pasien Ada </p>
                            </div>
                            <div className="flex items-center mb-2">
                                <div className="w-4 h-4 bg-[#EF4444] border border-white mr-2"></div>
                                <p className="text-sm lg:text-lg">Terlewat</p>
                            </div>
                        </div>
                    </div>
                    <div className="flex flex-col bg-white rounded-lg p-5">
                        <h2 className="text-md font-semibold py-5 lg:text-xl lg:pb-5">Antrian Sekarang</h2>
                        <div className="relative">
                            {currentTicket === null ? (
                                <div className="rounded-2xl py-10 flex justify-center items-center">
                                    Belum ada antrian hari ini
                                </div>
                            ) :
                                <div className="relative flex justify-center items-center">
                                    <div className={`rounded-2xl font-bold w-32 absolute left-0 h-32 flex justify-center items-center ${currentTicket?.previous?.status === "DONE" ? "bg-[#10B981] text-white" : currentTicket?.previous?.status === "SKIPPED" ? "bg-[#EF4444] text-white" : currentTicket?.previous?.status === "WAITING" ? "bg-[#3B82F6] text-white" : "bg-[#F59E0B]"}`}>
                                        {currentTicket?.previous?.number}
                                    </div>
                                    <div className={`rounded-2xl font-bold text-4xl w-40 h-40 z-10 shadow-2xl flex justify-center items-center ${currentTicket?.current?.status === "DONE" ? "bg-[#10B981] text-white" : currentTicket?.current?.status === "SKIPPED" ? "bg-[#EF4444] text-white" : currentTicket?.current?.status === "WAITING" ? "bg-[#3B82F6] text-white" : "bg-[#F59E0B]"}`}>
                                        {currentTicket?.current?.number}
                                    </div>
                                    <div className={`rounded-2xl font-bold w-32 absolute right-0 h-32 flex justify-center items-center ${currentTicket?.next?.status === "DONE" ? "bg-[#10B981] text-white" : currentTicket?.next?.status === "SKIPPED" ? "bg-[#EF4444] text-white" : currentTicket?.next?.status === "WAITING" ? "bg-[#3B82F6] text-white" : "bg-[#F59E0B]"}`}>
                                        {currentTicket?.next?.number}
                                    </div>
                                </div>
                            }
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}