import CryptoJS from 'crypto-js';
import { useState } from 'react';
import './App.css';

const CLAVE = '12345678';

function App() {
  const [textoPlano, setTextoPlano] = useState('');
  const [textoCifrado, setTextoCifrado] = useState('');
  const [textoDescifrado, setTextoDescifrado] = useState('');

  const cifrar = (texto) => {
    return CryptoJS.AES.encrypt(texto, CLAVE).toString();
  };

  const descifrar = (texto) => {
    const bytes = CryptoJS.AES.decrypt(texto, CLAVE);
    return bytes.toString(CryptoJS.enc.Utf8);
  };

  const handleCifrar = () => {
    setTextoCifrado(cifrar(textoPlano));
  };

  const handleDescifrar = () => {
    setTextoDescifrado(descifrar(textoCifrado));
  };

  return (
    <div className="App">
      <form className="crypto-form" onSubmit={(e) => e.preventDefault()}>
        <label className="crypto-form__label" htmlFor="texto-plano">
          Texto plano
        </label>
        <textarea
          id="texto-plano"
          className="crypto-form__input"
          value={textoPlano}
          onChange={(e) => setTextoPlano(e.target.value)}
          placeholder="Escribe el texto a cifrar…"
          rows={4}
        />

        <button type="button" className="crypto-form__btn" onClick={handleCifrar}>
          Cifrar
        </button>

        <p className="crypto-form__caption">Texto cifrado</p>
        <p className="crypto-form__output">{textoCifrado || '—'}</p>

        <button type="button" className="crypto-form__btn" onClick={handleDescifrar}>
          Descifrar
        </button>

        <p className="crypto-form__caption">Texto original (descifrado)</p>
        <p className="crypto-form__output">{textoDescifrado || '—'}</p>
      </form>
    </div>
  );
}

export default App;
