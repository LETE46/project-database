import { useParams, useLocation } from 'wouter'
import { useState, useEffect } from 'react'
import { useCards } from '../hooks/useCards'


const ClanDetail = () => {
    const { clanName } = useParams()
    const [, setLocation] = useLocation()
    const { getCardsByClan } = useCards()

    const decodedClanName = decodeURIComponent(clanName || '').replace(/-/g, ' ')
    const cards = getCardsByClan(decodedClanName)

    return (
        <div className="bg-gray-800 min-h-screen p-4">
            <h1 className="text-white text-3xl font-bold text-center mb-6">
                การ์ดทั้งหมดของ <span className="text-yellow-300">{decodedClanName}</span>   
            </h1>

            {cards.length === 0 ? (
                <p className="text-white text-center text-6xl">ไม่พบการ์ดของ clan นี้</p>
            ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                    {cards.map((card, index) => (
                        <div
                            key={index}
                            onClick={() =>
                                setLocation(
                                    `/clan/${encodeURIComponent(decodedClanName)}/${decodeURIComponent(card.name)}`
                                )
                            }
                            className="cursor-pointer border-2 border-dashed border-blue-400 p-2 rounded-lg bg-gray-700 hover:bg-gray-600 transition hover:scale-105 w-fix mx-auto">
                            <img
                                src={card.image}
                                alt={card.name}
                                className="w-80 rounded-lg mb-2"
                                onError={(e) => {
                                    e.currentTarget.src = 'https://via.placeholder.com/300x400?text=No+Image'
                                }}
                            />
                            <p className="text-center text-yellow-300 font-semibold text-sm">
                                {card.name}
                            </p>
                        </div>
                    ))}
                </div>
            )}

            <div className="flex justify-center mt-6">
                <button
                    onClick={() => setLocation('/clan')}
                    className="text-black bg-white rounded-lg px-6 py-3 hover:bg-gray-200"
                >
                    กลับไปหน้า Clan
                </button>
            </div>

        </div>
    )

}

export default ClanDetail
