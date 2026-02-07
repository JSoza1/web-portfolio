import Header from "./components/Header/Header.jsx";
import Hero from "./components/Hero/Hero.jsx";
import Spark from "./components/Spark/Spark.jsx";
import Stacks from "./components/Stack/Stacks.jsx";
import Proyectos from "./components/Proyectos/Proyectos.jsx";
import Contacto from "./components/Contacto/Contacto.jsx";
import Footer from "./components/Footer/Footer.jsx";

function App() {

  return (
    <>
      <Spark />
      <Header />
      <main>
        <Hero />
        <Stacks />
        <Proyectos />
        <Contacto />
      </main>
      <Footer />
    </>
  )
}

export default App
