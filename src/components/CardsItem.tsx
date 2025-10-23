import { FC } from 'react'
import { useLocation } from 'wouter'
import type { Cards } from '../interfaces'

interface CradsItemProps{
    cards: Cards
}

export const CardsItem: FC<CradsItemProps> = ({ cards }) => {
    const { name, image } = cards
    const [, setLocation] = useLocation()

    const containerClass = 'flex items-center gap-3 bg-blue-100 w-20 rounded-md hover:bg-red-700 cursor-pointer p-0.5 transition ease-in-out delay-150 hover:translate-y-1 hover:scale-110 duration-300'

    return (
        <div className={containerClass} onClick={() => setLocation(`/Cards/${name}`)}>
            <img src={image} className='h12' alt={name} loading='lazy' />
            <p className='text-gray-100 overflow-hidden whitespace-nowrap text-ellipsis font-mono text-lg'> 
                {name}
            </p>
        </div>
    )
    
}