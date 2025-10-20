

const Home = () => {

    return(
        <div className='flex flex-col items-center min-h-screen bg-gray-800 p-4'>
            <h1 className='text-white text-3xl font-bold gont-mono text-center mt-4'>
                Welcome to the Vanguard App
            </h1>

            <img 
                src="https://cdn.wallpapersafari.com/65/56/4zfO2I.jpg" 
                alt="Vangruard home picture" 
                className='md:h-6/12 lg:h-2/4 object-cover rounded my-7 shadow-sm shadow-lue-400'
            />
        </div>
    )
}

export default Home