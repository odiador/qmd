import { useState } from 'react';
import { authRegister } from '../services/api';

export default function Register() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [nombre, setNombre] = useState('');
  const [apellido, setApellido] = useState('');
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setMessage(null);
    setLoading(true);
    try {
      await authRegister({ email, password, nombre, apellido, rol: 'cliente' });
      setMessage('Registro exitoso. Ahora puedes iniciar sesión.');
      setEmail(''); setPassword('');
    } catch (e) {
      const msg = e instanceof Error ? e.message : 'Error al registrarse';
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Registro</h2>
      <form onSubmit={onSubmit} className="flex flex-col gap-3">
        <input className="border p-2 rounded" placeholder="Nombre" value={nombre} onChange={e=>setNombre(e.target.value)} />
        <input className="border p-2 rounded" placeholder="Apellido" value={apellido} onChange={e=>setApellido(e.target.value)} />
        <input className="border p-2 rounded" type="email" placeholder="Correo" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input className="border p-2 rounded" type="password" placeholder="Contraseña" value={password} onChange={e=>setPassword(e.target.value)} required />
        {error && <div className="text-red-600 text-sm">{error}</div>}
        {message && <div className="text-green-600 text-sm">{message}</div>}
        <button disabled={loading} className="bg-blue-600 text-white px-4 py-2 rounded">{loading ? 'Registrando...' : 'Registrarse'}</button>
      </form>
    </div>
  );
}
