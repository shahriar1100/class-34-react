import "./App.css";
import Button from "./components/Button";
import Container from "./components/Container";
import Flex from "./components/Flex";
import Images from "./components/Images";
import mainLogo from "/src/assets/LOGO.png";

function App() {
  return (
    <>
      <Container className={`py-10`}>
        <Flex className={`justify-between`}>
          <Images imgSrc={mainLogo} />
          <nav>
            <ul className={`flex items-center space-x-8 text-black font-semibold`}>
              <li>Home</li>
              <li>About</li>
              <li>Portfolio</li>
              <li>Contact Me</li>
            </ul>
          </nav>
          <Button className={`px-10 py-3`} btnText={"Hire Me"} />
        </Flex>
      </Container>
    </>
  );
}

export default App;
