import Footer from './components/Footer';
import Header from './components/Header';
import QRForm from './components/QRForm';

function App() {
  return (
    <div className='min-vh-100 d-flex flex-column bg-body'>
      <Header />
      <main className='container py-5 flex-grow-1'>
        <QRForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
