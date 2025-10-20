import { useEffect, useState} from 'react'
import type { Cards } from '../interfaces'
import data from '../data/cards.json'
import { useFormState } from 'react-dom'

export const useCards = () => {

    const [cards, setCards] = useState<Cards[]>([])
    const [loading, setLoading] = useState<boolean>(true)

    const getCardsByName = (nameCards: String) => {
        return cards.find(data => data.name === nameCards) ?? ({ }as Cards) 
    }

    useEffect(() =>{
        setTimeout(() => {
            setCards(data)
            setLoading(false)
        })
    },[])

    const getCardsByClan = (clanName: string) => {
        return cards.filter(
            (card) => card.clan?.toLowerCase() === clanName.toLowerCase()
        )
    }

    return{
        cards,
        loading,
        getCardsByName,
        getCardsByClan
    }

}