import TarjetaProducto from "./components/TarjetaProducto";


function App() {
  return (
    <div className="App">
      <TarjetaProducto 
          nombre="Laptop Gamer"
          precio="1,299,000$"
          imagen="https://placehold.co/250x200/4a90e2/ffffff?text=Laptop"
        />
      <TarjetaProducto 
          nombre="Iphone 16 pro max"
          precio="999,999$"
          imagen="https://placehold.co/250x200/e74c3c/ffffff?text=Phone"
        />
        <TarjetaProducto 
          nombre="Smart Watch"
          precio="349,999$"
          imagen="https://placehold.co/250x200/9b59b6/ffffff?text=Watch"
        />
      </div>
  );
}

export default App;
