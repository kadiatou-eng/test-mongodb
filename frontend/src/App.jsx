import React from "react";
import { useState,useEffect } from "react";

const App = () => {
  const [nom,setNom] = useState("");
  const [email,setEmail] = useState("");
  const [prenom,setPrenom] = useState("");
  const [users, setUsers] =useState([]);
  const [editingId, setEditingId] = useState(null);

  //charger les users
  useEffect(() => {
    fetch("http://localhost:5000/api/users")
      .then(res => res.json())
      .then(data => setUsers(data))
      .catch(err => console.error(err));
  }, []);


  // Ajouter
  const addUser = async (e) => {
    e.preventDefault();
    const newUser = { nom, prenom, email };

    const res = await fetch("http://localhost:5000/api/create-user", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newUser),
    });

    const data = await res.json();
    setUsers([...users, data.user]);
    setNom(""); setPrenom(""); setEmail("");
  };

  // Supprimer
  const deleteUser = async (id) => {
    await fetch(`http://localhost:5000/api/delete-user/${id}`, { method: "DELETE" });
    setUsers(users.filter((u) => u._id !== id));
  };


  // Modifier
  const editUser = (user) => {
    setEditingId(user._id);
    setNom(user.nom);
    setPrenom(user.prenom);
    setEmail(user.email);
  };

  const saveUser = async (e) => {
    e.preventDefault();
    if (!editingId) return addUser(e);

    const updatedUser = { nom, prenom, email };
    const res = await fetch(`http://localhost:5000/api/update-user/${editingId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(updatedUser),
    });
    const data = await res.json();
    setUsers(users.map((u) => (u._id === editingId ? data.user : u)));
    setEditingId(null);
    setNom(""); setPrenom(""); setEmail("");
  };



  return (
    <>
      <div className="mt-3 p-5" >
        <form onSubmit={saveUser}>
          <div>
              <label htmlFor="nom">Nom</label>
              <input 
                type="text" 
                value={nom} 
                placeholder="Entrez votre nom"
                onChange={(e) => setNom(e.target.value)} 
              />
          </div>
          <div>
              <label htmlFor="prenom">Prénom</label>
              <input 
                type="text" 
                value={prenom} 
                placeholder="Entrez votre prénom"
                onChange={(e) => setPrenom(e.target.value)}
              />
          </div>
          <div>
              <label htmlFor="email">Email</label>
              <input 
                type="text" 
                value={email} 
                placeholder="Entrez votre email"
                onChange={(e) => setEmail(e.target.value)} />
            </div>
          <button className="btn btn-primary">
            {editingId ? "Enregistrer" : "Ajouter"}
          </button>
        </form>
      </div>

      <div>
        <table>
         <thead>
            <tr>
              <td>Nom</td>
              <td>Prénom</td>
              <td>Email</td>
              <td>Actions</td>
            </tr>
         </thead>
        <tbody>
          {
            users.map((user) => (
              <tr key={user._id}>
                <td>{user.nom}</td>
                <td>{user.prenom}</td>
                <td>{user.email}</td>
                <td>
                  <button 
                    className="btn btn-warning" 
                    onClick={() => editUser(user)}
                  >
                    Modifier
                  </button>
                  <button 
                    className="btn btn-danger" 
                    onClick={() => deleteUser(user._id)}
                  >
                    Supprimer
                  </button>
                </td>
              </tr>
            ))
          }
        </tbody>

        </table>
      </div>
    </>
  )
}

export default App;