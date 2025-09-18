import Navbar from "./components/Navbar";
import Header from "./components/Header";
import Hero  from "./components/Hero";
import Article from "./components/Article";
import Tablesection from "./components/Tablesection";
import Aside from "./components/Aside";
import Footer from "./components/Footer";

function App() {

  return (
    <>
      <Navbar/>
      <Header/>
      <Hero/>
      <div className="container flex flex-col ml-20  mr-10 md:flex-row p-6  mx-auto">
        <main className="flex-1">
           <Article/>
           <Tablesection/>
        </main>
         <Aside/>
      </div> 
      <Footer/>
      
    </>
  );
}

export default App;
