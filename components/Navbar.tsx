export default function Navbar() {
    return (
        <nav className="fixed top-0 w-full bg-black/30 backdrop-blur-md px-6 md:px-20 py-4 flex justify-between z-50">
            <h1 className="font-semibold">Nikhil</h1>
            <div className="flex gap-6">
                <a href="#projects">Projects</a>
                <a href="#skills">Skills</a>
                <a href="#contact">Contact</a>
            </div>
        </nav>
    );
}