import Nav from "@/components/Nav";
import Hero from "@/components/Hero";
import Clients from "@/components/Clients";
import Integrations from "@/components/Integrations";
import BookCall from "@/components/BookCall";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Nav />
      <Hero />
      <Clients />
      <Integrations />
      <BookCall />
      <Footer />
    </main>
  );
}
