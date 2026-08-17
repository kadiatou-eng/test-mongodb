
import User from "../models/user.js";

export const getUsers = async (req, res) => {
  try {
    const users = await User.find();
    res.json(users);
  } catch (error) {
    console.error("Erreur dans getUsers :", error);
    res.status(500).json({ message: "Erreur serveur", error: error.message });
  }
};


export const createUser = async (req, res) => {
  try {
    const { nom, prenom, email } = req.body;

    if (!nom || !prenom || !email) {
      return res.status(400).json({ message: "Tous les champs sont requis." });
    }

    const newUser = new User({ nom, prenom, email });
    await newUser.save();

    res.status(201).json({ 
      message: "Utilisateur ajouté avec succès", 
      user: newUser 
    });
  } catch (error) {
    res.status(500).json({ 
      message: "Erreur lors de la création de l'utilisateur", 
      error: error.message 
    });
  }
};

export const updateUser = async (req, res) => {
  const { id } = req.params;
  const { nom, prenom, email } = req.body;
  const updatedUser = await User.findByIdAndUpdate(
    id,
    { nom, prenom, email },
    { new: true }
  );
  if(!updatedUser){
    res.json({ 
      message: "Utilisateur n'a pas était modifié .", 
    });  
    return;
  }
  res.json({ 
    message: "Utilisateur modifié", 
    user: updatedUser 
  });
}

export const deleteUser = async (req, res) => {
  const { id } = req.params;
  const deletedUser = await User.findByIdAndDelete(id);
  if(!deletedUser){
    res.json({ 
      message: "Utilisateur n'a pas était supprimé .", 
    });  
    return;
  }
  res.json({ message: "Utilisateur supprimé" });
}