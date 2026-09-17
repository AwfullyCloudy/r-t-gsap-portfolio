export default function Header() {
    return(
        <header className="bg-sky-400 sticky top-0 h-17 w-full flex text-lg font-lato">
            <div className="w-1/2 flex items-center p-4 text-3xl">Cynosure</div>
            <ul className ="list-none h-full w-1/2 p-4 flex items-center justify-end space-x-2">
                <li>item 1</li>
                <li>item 2</li>
                <li>item 1</li>
                <li>item 2</li>
            </ul>
        </header>
    )
}