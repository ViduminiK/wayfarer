import { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import SearchBar from './components/SearchBar';
import Destinations from './components/Destinations';
import Experiences from './components/Experiences';
import Newsletter from './components/Newsletter';
import Footer from './components/Footer';

function App() {
  const [searchQuery, setSearchQuery] = useState(null);

  return (
    <>
      <Navbar />
      <main id="home">
        <Hero />
        <SearchBar onSearch={(query) => setSearchQuery(query)} />
        <Destinations
          searchQuery={searchQuery}
          onClearSearch={() => setSearchQuery(null)}
        />
        <Experiences />
        <Newsletter />
      </main>
      <Footer />
    </>
  );
}

export default App;
