import Header from "./components/Header.jsx";
import {useState} from 'react';
import UserCards from './components/UserCards.jsx';

function App() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [users, setUsers] = useState([]);

  const handleSubmit = (e) =>{
    e.preventDefault();

    const user = {name, email, password}
    // console.log(user)

    setUsers([...users, user]);
    setName('');
    setEmail('');
    setPassword();
    console.log(users);
  }

  return (
    <>
      <Header name = {"Trishia Mae Piliin"} title = {"REACT"} />
      <form className="bg-blue-100"
        onSubmit={handleSubmit}
      >
      <p>Name</p>
      <input type="text" name="name" className="border-3 m-px rounded-sm shadow-xl border-solid border-blue-900" onChange={(e) => setName(e.target.value)}/>
      <h3>{name}</h3>

      <p>Email</p>
      <input type="text" name="email" className="border-3 m-px rounded-sm border-blue-900" onChange={(e) => setEmail(e.target.value)}/>
      <h3>{email}</h3>

      <p>Password</p>
      <input type="text" name="password" className="border-3 m-px rounded-sm border-blue-900" onChange={(e) => setPassword(e.target.value)}/>
      <h3>{password}</h3>

      <button type="submit" className="ml-15 mt-3 px-2 py-1 bg-blue-900 text-white shadow-xl rounded-lg shadow-md">Save</button>
      </form>

      <UserCards users={users}/>

    </>
  );
}

export default App;
