import Homebuttontext from "../components/home/Homebuttontext";
import HomeHerotext from "../components/home/HomeHerotext";
import Video from "../components/home/Video";

const Home = () => {
  return (
    <div>
      <div className="h-screen w-screen fixed">
        <Video />
      </div>
      <div className="h-screen w-screen relative flex flex-col">
        <Homebuttontext />
        <HomeHerotext />
      </div>
    </div>
  );
};

export default Home;
