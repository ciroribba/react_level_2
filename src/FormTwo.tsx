import React, { useRef } from "react";

const FormTwo = () => {
    const formExampleRef = useRef<HTMLFormElement>(null);
    const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        console.log('Me procesaste...');
        if (!formExampleRef.current) {
            return;
        }
        const formData = new FormData(formExampleRef.current);
        //console.log(Object.fromEntries(formData));//convierte el formData a un objeto
        const name = (formData.get('name'));
        const color = formData.get('color');
        const accept = (!!formData.get('accept'));//!! para convertir a boolean
        console.log({name, color, accept});
        formExampleRef.current.reset();
    }

  return (
    <div>
      <h2 className="text-white">Formulario no controlado</h2>
      <form className="contentFormTwo" onSubmit={handleSubmit} ref={formExampleRef}>
        <input type="text" placeholder="Nombre" name="name" />
        <select name="color" defaultValue="">
          <option value="" disabled>Selecciona un color</option>
          <option value="red">Rojo</option>
          <option value="blue">Azul</option>
          <option value="green">Verde</option>
        </select>
        <label>
          <input type="checkbox" name="accept" />
        </label>
        <button type="submit">Enviar</button>
      </form>
    </div>
  );
};

export default FormTwo;
