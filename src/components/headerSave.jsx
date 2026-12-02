export default function Header() {
    return(
        <header className="bg-sky-400 sticky top-0 h-17 w-full flex text-lg font-rubik shadow-xl text-white">
            <div className="w-1/2 flex items-center p-4 text-3xl">Cynosure</div>
            <ul className ="list-none h-full w-1/2 p-4 flex items-center justify-end space-x-2 gap-3">
                <li>Projects</li>
                <li>About</li>
                <li>Contact</li>
            </ul>
        </header>
    )
}