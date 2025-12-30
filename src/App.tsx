import { ThemeProvider } from "./context/ThemeProvider";

// import ThemeToggle from "./components/ThemeChange";
import Hero from "./pages/Home";

type Props = {};

const App = ({}: Props) => {
  return (
    <>
      <ThemeProvider>
        <Hero />
      </ThemeProvider>
    </>
  );
};

export default App;
