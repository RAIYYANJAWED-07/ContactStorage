import { useState } from 'react'
import Cards from './components/Cards'

const App = () => {

  const [UserName, setUserName] = useState('');
  const [number, setnumber] = useState('');
  const [email, setemail] = useState('');

  const [contacts, setcontacts] = useState([]);

  const handleDelete = (index) => {
    const updatedContacts = [...contacts];
    updatedContacts.splice(index, 1);
    setcontacts(updatedContacts);
  }

  const handleSubmit = (e) => {

    
    setcontacts([...contacts, { UserName, number, email }]);


    setUserName('');
    setnumber('');
    setemail('');

    e.preventDefault();
  }

  return (
    <div className='flex flex-col p-10 h-screen text-white bg-slate-900 mb-10 space-y-10'>

      <div className='flex justify-center'>
        <form className='bg-blue-500 p-6 rounded-lg shadow-lg w-96 h-fit' onSubmit={handleSubmit}>
          <h1 className='text-3xl font-bold mb-6 text-center'>Contact Storage</h1>
          <input
            type="text" required placeholder='Enter Name' value={UserName}
            onChange={(e) => setUserName(e.target.value)}
            className='focus:outline-none focus:ring-0 w-full p-2 mb-4 border border-white rounded-md'
          />
          <input
            type="number" required placeholder='Enter Phone Number' value={number}
            onChange={(e) => setnumber(e.target.value)}
            className='focus:outline-none focus:ring-0 w-full p-2 mb-4 border border-white rounded-md'
          />
          <input
            type="email" required placeholder='Enter Email' value={email}
            onChange={(e) => setemail(e.target.value)}
            className='focus:outline-none focus:ring-0 w-full p-2 mb-6 border border-white rounded-md'
          />
          <button
            type="submit"
            className='w-full bg-white text-blue-500 p-2 rounded-md font-bold active:scale-98 cursor-pointer'
          >
            Add Contact
          </button>
        </form>
      </div>
      <div className='flex p-4 gap-4 flex-wrap'>
        {contacts.map((elem, index) => (
          <Cards key={index} idx={index} contacts={elem} handleDelete={handleDelete} />
         ))}
      </div>

    </div>
  )
}

export default App
