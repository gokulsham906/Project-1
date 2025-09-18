import{
    FaHome,FaInfoCircle,FaServicestack,FaEnvelope,
} from "react-icons/fa";

const navLink=[
    {
    name:"Home",
    icon:<FaHome/>,
    href:"#"
    },
    {
    name:"Contact",
    icon:<FaEnvelope/>,
    href:"#"
    },
    {
    name:"About",
    icon:<FaInfoCircle/>,
    href:"#"
    },

    {
    name:"Services",
    icon:<FaServicestack/>,
    href:"#"
    },



]


function Navbar(){
    return(
       <nav className="bg-gray-900 text-white p-4">
        <div className="container flex items-center justify-between">
             <h1 className="text-2xl font-bold">Mywebsite</h1>
        <ul className="flex space-x-6">
          {/*<li>
                <a href="" className="flex items-center gap-1 hover:text-blue-400">
                    <FaHome/>
                    Home</a>
            </li>

             <li>
                <a href="" className="flex items-center  gap-1 hover:text-blue-400">
                    <FaEnvelope/>contact</a>
            </li>
            <li>
                 <a href="" className="flex items-center gap-1 hover:text-blue-400">
                    <FaInfoCircle/>
                    about</a>
            </li>
                
             <li>
                 <a href="" className="flex items-center gap-1 hover:text-blue-400">
                    <FaServicestack/>services</a>
            </li>
*/}
  {navLink.map((link)=> (
    <li>
        <a 
        href={link.href}
        className="flex items-center gap-1 hover:text-blue-400">
         {link.name}
         {link.icon}
        </a>
    </li>
))}
            </ul>
        </div>
       </nav>
        
    );
}

export default Navbar;