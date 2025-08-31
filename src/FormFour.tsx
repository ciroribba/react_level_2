import React, { useState } from "react";

export const FormFour = () => {
  const [name, setName] = useState("");
  const [color, setColor] = useState("");
  const [accept, setAccept] = useState(false);

  const [touched, setTouched] = useState({
    name: false,
    color: false,
    accept: false,
  });

  //type Field = 'username' | 'color' | 'accept';

  const handleBlur = (field: keyof typeof touched) => {
    setTouched((prev) => ({
      ...prev,
      [field]: true,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setTouched({
      name: true,
      color: true,
      accept: true,
    });
    if(name.length > 3 && color !== '' && accept) {
        alert('Formulario enviado');
    } else {
        alert('Formulario no enviado');
        return;
    }
    console.log({ name, color, accept });
    
  };

  return (
    <div className="container mx-auto">
      <h2 className="text-white">Formulario controlado</h2>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <input
            type="text"
            placeholder="Nombre"
            value={name}
            onChange={(e) => setName(e.target.value)}
            onBlur={() => handleBlur('name')}
            className={`form-control ${touched.name && 
                (name.length > 3 ? 'is-valid' : 'is-invalid')}`
            }            
          />
          <div className="invalid-feedback">
            El nombre debe tener al menos 3 caracteres
          </div>
        </div>
        <div className="mb-3">
          <select
            value={color}
            onChange={(e) => setColor(e.target.value)}            
            onBlur={() => handleBlur('color')}
            className={`form-select ${touched.color && 
                (color !== '' ? 'is-valid' : 'is-invalid')}`
            }
          >
            <option value="" disabled>
              Selecciona un color
            </option>
            <option value="red">Rojo</option>
            <option value="blue">Azul</option>
            <option value="green">Verde</option>
          </select>
          <div className="invalid-feedback">
            Debes seleccionar un color
          </div>
        </div>
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            checked={accept}
            onChange={(e) => setAccept(e.target.checked)}            
            onBlur={() => handleBlur('accept')}
            className={`form-check-input ${touched.accept && 
                (accept ? 'is-valid' : 'is-invalid')}`
            }
          />
          <label className="form-check-label text-white">
            Acepto los terminos y condiciones
          </label>
          <div className="invalid-feedback">
            Debes aceptar los terminos y condiciones
          </div>
        </div>
        <div className="mb-3">
          <button
            type="submit"
            className="btn btn-primary"
            //disabled={!name || !color || !accept}
          >
            Enviar
          </button>
        </div>
      </form>
    </div>
  );
};
