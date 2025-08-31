import React, { useState } from 'react'

const FormTree = () => {
    const [formName, setFormName] = useState('');

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
       setFormName(e.target.value);
    }
  return (
    <div>
        <h2 className="text-white">Formulario controlado</h2>
        <form>
            <input type="text" placeholder="Nombre" value={formName} onChange={handleChange} />
        </form>
        <p className='mt-3 text-white'>Nombre: {(formName)}</p>
    </div>
  )
}

export default FormTree