import { NavLink } from "react-router-dom";

const Header = () =>{
    return(
        <div className="">
            <ul>
                <li><NavLink to='home'>Home</NavLink></li>
            </ul>
        </div>
    )
}
export default Header;