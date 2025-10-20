import { useCards } from '../hooks/useCards'
import { CardsItem} from './CardsItem'

export const CardsList = () => {
    const { loading, cards } = useCards();

    return (
        <div className="bg-gray-800 min-h-screen p-3" > 
            <h1 className="font-semibold text-white font-mono text-3xl text-center py-4">
                Clan
            </h1>
            <div className="flex gap-4 lg:gap-6 flex-wrap justify-center">
                {loading ? (
                        <p>Loading...</p>
                    ) : (
                            cards.map((data, i) => <CardsItem key={i } cards={data} />)
                    )
                }
            </div>
        </div>
    )
}