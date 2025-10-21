import { Link } from 'wouter'

const ClanList = () => {

    return (
        <div className="bg-gray-800 min-h-screen p-3 flex flex-col items-center">

            <h1 className="font-semibold text-white font-mono text-4xl text-center py-4">
                Clan
            </h1>

            <div className="border-3 border-dashed border-blue-300 p-4 w-full max-w-lg space-y-4">

                <div className="space-y-2">
                    {[
                        "Royal Paladin",
                        "Shadow Paladin",
                        "Gold Paladin",
                        "Link Joker",
                        "Kagero",
                        "Oracle Think Tank",
                        "Nova Grappler",
                        "Spike Brothers",
                        "Granblue",
                        "Bermuda Triangle",
                        "Narukami",
                        "Angel Feather",  
                        "Megacolony",
                        "Dark Irregulars",
                        "Pale Moon",
                        "Tachikaze",
                        "Dimension Police",
                        "Great Nature",
                        "Neo Nectar",
                        "Murakumo",
                        "Aqua Force",
                        "Genesis",                 
                        "Nubatama",
                        "Gear Chronicle",
                        "Touken Ranbu"
                    ].map((clan) => (
                        <p
                            key={clan}
                            className="flex justify-between font-bold text-yellow-400 hover:bg-gray-800 transition rounded-lg cursor-pointer group"
                        >
                            <span className="transition group-hover:text-red-700 group-hover:underline group-hover:text-xl">
                                {clan}
                            </span>
                            <Link to={`/clan/${clan}`}
                                className="text-green-400 group-hover:text-red-700 group-hover:underline group-hover:text-xl transition"
                            >
                                ดู
                            </Link>
                        </p>
                    ))}
                </div>

            </div>

        </div>

    )
}

export default ClanList