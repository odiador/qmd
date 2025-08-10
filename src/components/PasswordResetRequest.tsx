import { useState } from 'react';
import { passwordRequest } from '../services/api';

export default function PasswordResetRequest() {
  const [email, setEmail] = useState('');
  const [sent, setSent] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await passwordRequest(email);
    setSent(true);
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Recuperar contraseña</h2>
      {sent ? (
        <div className="text-green-600">Si el correo existe, te enviamos instrucciones.</div>
      ) : (
        <form onSubmit={onSubmit} className="flex gap-3">
          <input className="border p-2 rounded flex-1" type="email" placeholder="Tu correo" value={email} onChange={e=>setEmail(e.target.value)} required />
          <button className="bg-blue-600 text-white px-4 py-2 rounded">Enviar</button>
        </form>
      )}
    </div>
  );
}
