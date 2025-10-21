import { useCards } from '../hooks/useCards'
import { useParams, useLocation } from 'wouter'

const CardsDetail = () => {
    const { clanName, cardName } = useParams()
    const [, setLocation] = useLocation()
    const { getCardsByName } = useCards()

    const decodedCardName = decodeURIComponent(cardName || "")
    const card = getCardsByName(decodedCardName)

    if (!card) {
        return (
            <div className="text-white p-6 text-center">
                ไม่พบข้อมูลการ์ด "{decodedCardName}" !!!
            </div>
        )
    }

    return (

        <div className="bg-gray-900 min-h-screen text-white flex flex-col p-6">

            <button 
            onClick={() => setLocation(`/clan/${encodeURIComponent(clanName || "")}`)} 
            className="self-start mb-6 px-4 py-1 bg-gray-600 hover:bg-blue-500 rounded-md text-sm transition"
            >
                กลับ
            </button>

            <div className="flex flex-col md:flex-row items-center md:items-start gap-8 bg-gray-800 p-6 rounded-xl shadow-lg 
                             ">
                <div className="flex-shrink-0">
                    <img
                        src={card.image}
                        alt={card.name}
                        className="w-80 rounded-lg mb-2 hover:scale-105"
                        onError={(e) => {
                            e.currentTarget.src = 'https://via.placeholder.com/300x400?text=No+Image'
                        }}
                    />
                </div>

                <div className="flex-1 space-y-4">
                    <h1 className="text-3xl font-bold text-yellow-300">
                        {card.name}
                    </h1>
                    <p className="text-gray-400 italic">{card.clan}</p>

                    <div className="grid grid-cols-2 gap-x-8 gap-y-2  ">
                        <p><span className="font-semibold text-blue-300 text-lg"> Nation : </span> {card.nation} </p>
                        <p><span className="font-semibold text-blue-300 text-lg"> Type : </span> {card.type} </p>
                        <p><span className="font-semibold text-blue-300 text-lg"> Grade : </span> {card.grade} </p>
                        <p><span className="font-semibold text-blue-300 text-lg"> Power : </span> {card.power} </p>
                        <p><span className="font-semibold text-blue-300 text-lg"> Shield : </span> {card.shield} </p>
                        <p><span className="font-semibold text-blue-300 text-lg"> Critical : </span> {card.critical} </p>
                        <p><span className="font-semibold text-blue-300 text-lg"> Skill : </span> {card.skill} </p>
                        <p><span className="font-semibold text-blue-300 text-lg"> Gift : </span> {card.gift} </p>
                    </div>

                    <div className="bg-gray-700 rounded-lg p-4 border border-yellow-400">
                        <h2 className="text-xl text-yellow-400 font-bold mb-2">Effect : </h2>
                        <p className="text-gray-200 leading-relaexd">{card.effect}</p>
                    </div>

                </div>

            </div>
        </div>
    )
}


export default CardsDetail