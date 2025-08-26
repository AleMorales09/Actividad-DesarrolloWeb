import React from 'react'

function TarjetaProducto({nombre,precio,imagen}) {  
      const estiloTarjeta = {
      display: 'inline-block', 
      verticalAlign: 'top',
      margin: '10px',
      width: '200px',
      textAlign: 'center'
  }
  const estiloimg = {
      width: '100%',
          height: '150px',
          objectFit: 'cover',
          borderRadius: '4px',
          marginBottom: '12px'
    }
    const estilonombre = {
          margin: '8px 0',
          fontSize: '18px',
          color: '#333'
    }
    const estiloprecio = {
          fontSize: '20px',
          fontWeight: 'bold',
          color: '#e74c3c',
          margin: '8px 0'
    }
  return (
    <div style={estiloTarjeta}>
       <img 
        src={imagen} 
        alt={nombre}
        style={estiloimg}
        />
        <h2 style={estilonombre}>{nombre}</h2>
        <h3 style={estiloprecio}>{precio}</h3>
    </div>
)
}
export default TarjetaProducto;