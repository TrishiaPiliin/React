const Header = ({name, title}) =>{
    return(
        <>
        <section className = "container flex justify-between w-full mx-auto px-4 py-5 bg-blue-200 rounded-lg shadow-md">
            <h1 className= "text-3xl mr-px font-bold text-blue-900">{title}</h1>
            <h1 className= "text-3xl mr-px font-bold text-blue-900">{name}</h1>
        </section>
        </>
    );
}

export default Header;