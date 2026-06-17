import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Card from "../components/Card";
import Footer from "../components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <Hero />
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center" }}>
        <Card title="Card 1" text="This is the first card." />
        <Card title="Card 2" text="This is the second card." />
      </div>
      <Footer />
    </>
  );
}
