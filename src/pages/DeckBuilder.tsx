import { useState } from 'react'
import { useCards } from '../hooks/useCards'
import { DeckCard } from '../components/DeckCard.tsx'
import { jsPDF } from 'jspdf'

const DeckBuilder = () => {
    const { cards } = useCards()
    const [selectedClan, setSelectedClan] = useState('All')
    const [deck, setDeck] = useState<any[]>([])

    const filteredCards =
        selectedClan === "All"
            ? cards
            : cards.filter((c) => c.clan === selectedClan)

    const TrigType = (card: any) => {
        const g = card.gift?.toLowerCase() || ''
        if (g.includes('critical')) return 'Critical'
        if (g.includes('draw')) return 'Draw'
        if (g.includes('stand')) return 'Stand'
        if (g.includes('heal')) return 'Heal'
        if (g.includes('front')) return 'Front'
        return null
    }

    const addToDeck = (card: any) => {
        if (deck.length >= 50) return alert('Deck เต็ม')

        const sameCard = deck.filter(c => c.name === card.name).length
        if (sameCard >= 4)
            return alert('ใส่การ์ดซ้ำเกิน 4ใบ ไม่ได้')

        const Trigger = TrigType(card)
        if (Trigger) {
            const sameTrig = deck.filter((c) => TrigType(c) === Trigger).length
            if (sameTrig >= 4)
                return alert(`การ์ด ${Trigger} Trigger ครบ 4ใบ แล้ว`)
        }

        setDeck([...deck, card])
    }

    const removeFromDeck = (index: number) => {
        setDeck(deck.filter((_, i) => i !== index))
    }

    const clearDeck = () => {
        setDeck([])
    }

    const ExportDeck = () => {
        const pd = new jsPDF()
        const header = `Deck\nclan : ${selectedClan}\nTotal : ${deck.length} cards \n\n`

        const grouped = deck.reduce((acc, card) => {
            const grade = card.grade || 'Unknown'
            if (!acc[grade]) acc[grade] = []
            acc[grade].push(card)
            return acc
        }, {} as Record<string, any[]>)

        let body = ''
        Object.entries(grouped).forEach(([grade, cards]) => {
            body += `${grade} (${cards.length})\n`
            const counts = cards.reduce((acc, c) => {
                acc[c.name] = (acc[c.name] || 0) + 1
                return acc
            }, {} as Record<string, number>)
            Object.entries(counts).forEach(([name, count]) => {
                body += ` ${name} x ${count}\n`
            })
            body += '\n'
        })

        if(deck.length === 0){
            return alert('ไม่มีการ์ด บันทึกไม่ได้')
        }

        const now = new Date()
        const timestamp = now.toISOString().split('T')[0]
        const filename = `my-deck-${timestamp}.pdf`

        pd.setFontSize(12)
        pd.text(header + body, 10, 10)
        pd.save(filename)
    }



    return (
        <div className="bg-gray-900 min-h-screen text-white p-6">
            <h1 className="text-3xl font-bold text-yellow-300 text-center mb-6">
                Deck Builder
            </h1>

            <div className="flex justify-center mb-6 gap-3">
                <label htmlFor="clan" className="text-gray-300"> เลือก clan </label>
                <select
                    id="clan"
                    className="bg-gray-800 border border-gray-600 rounded px-3 py-1 text-white"
                    value={selectedClan}
                    onChange={(e) => setSelectedClan(e.target.value)}
                >
                    <option value="All">All</option>
                    {[...new Set(cards.map((c) => c.clan))].map((clan, i) => (
                        <option key={i} value={clan}>{clan}</option>
                    ))}
                </select>

                <button
                    onClick={clearDeck}
                    className="bg-red-500 px-4 py-1 rounded hover:bg-red-700"
                >
                    Clear Deck
                </button>
            </div>

            <div className="flex  justify-end mb-4">
                    <button 
                        onClick={ExportDeck}
                        className ="group relative w-18 flex  py-2 px-4 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed">
                            Export
                    </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

                <div className="border-4 border-dashed border-blue-400 rounded-lg p-4">
                    <h2 className="text-xl font-semibold text-center text-yellow-300">
                        การ์ดทั้งหมด ({filteredCards.length})
                    </h2>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {filteredCards.map((card, i) => (
                            <div
                                key={i}
                                onClick={() => addToDeck(card)}
                                className="cursor-pointer border border-gray-500 hover:border-yellow-400 rounded-lg p-2 bg-gray-800 hover:bg-gray-700 transition"
                            >
                                <img src={card.image} alt={card.name} className="w-full rounded-lg mb-1" />
                                <p className="text-sm text-center text-gray-200">{card.name}</p>
                            </div>
                        ))}

                    </div>
                </div>

                <div className="border-4 border-dashed border-yellow-400 rounded-lg p-4">
                    <h2>
                        เด็ค ({deck.length}/50)
                    </h2>
                    <div className="space-y-2  overflow-y-auto">
                        {deck.map((card, i) => (
                            <DeckCard
                                key={i}
                                card={card}
                                onRemove={() => removeFromDeck(i)}
                            />
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}

export default DeckBuilder