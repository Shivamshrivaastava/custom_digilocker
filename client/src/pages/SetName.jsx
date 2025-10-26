import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function SetName() {
  const { setName } = useAuth();
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName]   = useState('');
  const nav = useNavigate();

  const submit = async (e) => {
    e.preventDefault();
    await setName(firstName, lastName);
    nav('/');
  };

  return (
    <form onSubmit={submit} style={{ display:'grid', gap:8 }}>
      <h3>Complete your profile</h3>
      <input placeholder="First name" value={firstName} onChange={e=>setFirstName(e.target.value)}/>
      <input placeholder="Last name" value={lastName} onChange={e=>setLastName(e.target.value)}/>
      <button>Save</button>
    </form>
  );
}
