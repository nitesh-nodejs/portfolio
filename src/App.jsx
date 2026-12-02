import Landingpage from "./Components/mainPageContainer/Landingpage.jsx";
import Second from "./Components/secondPage/Second.jsx";
import { ThirdPage } from "./Components/thirdPage/ThirdPage.jsx";
import ClientSlide from "./Components/imgSlider/ClientSlide.jsx";
import ProjectsPage from "./Components/Projects/ProjectsPage.jsx";
import AdminLogin from "./Components/admin/AdminPage.jsx";

function App() {
  return (
    <>
    {/* <AdminLogin /> */}
      <section className="firstSection">
        <Landingpage />
      </section>
      <section className="secondSection">
        <Second />
        <ProjectsPage />
        <ClientSlide />
        <ThirdPage />
      </section>
    </>

  )
}

export default App