import { Outlet, NavLink } from "react-router-dom";

export default function BT6_layout() {
    const linkStyle = ({ isActive }: { isActive: boolean }) => ({
        margin: "15px",
        TextDecodration: 'none',
        color: isActive ? "red" : "blue",
        fontWeight: isActive ? "bold" : "normal",
    });
    return (
        <div>
            <header style={{display: 'flex', gap: '20px'}}>
               <NavLink to = '/' style={linkStyle}>Home</NavLink>
                <NavLink to = '/about' style={linkStyle}>About</NavLink>
                <NavLink to = '/contact' style={linkStyle}>Contact</NavLink>
            </header>
            <main>
                <Outlet />
            </main>
        </div>
    )
}