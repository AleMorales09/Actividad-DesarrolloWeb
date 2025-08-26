import React from 'react'

function Publicacion({autor,contenido}) {
  const estilocaja = {
      border: '1px solid #e1e1e1',
      borderRadius: '8px',
      padding: '16px',
      margin: '10px 0',
      backgroundColor: '#f9f9f9',
      boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  };
  const estiloautor = {
    fontWeight: 'bold',
        fontSize: '16px',
        color: '#333',
        margin: '0 0 8px 0'
  };
  const estilocontenido = {
    fontSize: '14px',
        color: '#666',
        lineHeight: '1.5',
        margin: '0'
  };
    
  return (
    <div style={estilocaja}>
      <h1 style={estiloautor}>{autor}</h1>
      <h2 style={estilocontenido}>{contenido}</h2>
    </div>
)
}
export default Publicacion;