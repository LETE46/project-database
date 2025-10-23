import { FC } from 'react'
import type { Cards } from '../interfaces'

interface DeckCardProps {
    card: Cards
    onRemove?: () => void
}

export const DeckCard: FC< DeckCardProps > = ({card, onRemove}) => {
    return (
        <div className="flex items-center gap-3 bg-gray-800 p-2 rounded hover:bg-gray-700 transition border border-yellow-400">
            <img 
                src={card.image} 
                alt={card.name}
                className="h-16 w-auto rounded"
            />
            <div className="flex-1 text-white">{card.name}</div>
            {onRemove && (
                <button 
                    onClick={onRemove}
                    className="bg-red-600 px-2 py-1 rounded hover:bg-red-800 text-white"
                    >
                        ลบ
                </button>
            )}
        </div>
    )
}
