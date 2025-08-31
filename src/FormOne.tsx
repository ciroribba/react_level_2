import React, { useRef } from 'react'


const FormOne = () => {
    const nombreRef = useRef<HTMLInputElement>(null);
    const apellidoRef = useRef<HTMLInputElement>(null);
    const emailRef = useRef<HTMLInputElement>(null);
    const passwordRef = useRef<HTMLInputElement>(null);
  
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
      e.preventDefault();// avitamos el comportamiento por defecto del formulario
      console.log('Me procesaste...');
      console.log(nombreRef.current?.value);// ? es para decirle que puede ser null
      console.log(apellidoRef.current?.value);// optional chaining operator
      console.log(emailRef.current?.value);
      console.log(passwordRef.current?.value);
  
      if (nombreRef.current) {
        nombreRef.current.value = '';
      }
      if (apellidoRef.current) {
        apellidoRef.current.value = '';
      }
      if (emailRef.current) {
        emailRef.current.value = '';
      }
      if (passwordRef.current) {
        passwordRef.current.value = '';
      }
    };
  
    return (
      <div>
        <h2 className="text-white">Formulario no controlado</h2>
        <form 
          className='contentFormOne'
          onSubmit={handleSubmit}
          >
          <input type="text" placeholder="Nombre" ref={nombreRef} />
          <input type="text" placeholder="Apellido" ref={apellidoRef} />
          <input type="email" placeholder="Email" ref={emailRef} />
          <input type="password" placeholder="Contraseña" ref={passwordRef} />
          <button type="submit">Enviar</button>
        </form>
      </div>
    );
}

export default FormOne
