import express from 'express';
import cors from 'cors';
import mongoose from 'mongoose';
import UserModel from '../src/models/user.model.js';

const app = express();

app.use(cors());
app.use(express.json());

app.listen(8080, 'localhost', () => {
    console.log('Express Server is running on http://localhost:8080');
});

app.get('/users', async (req, res) => {
   try {
      const users = await UserModel.find();
      res.status(200).json(users);
   } catch (error) {
      res.status(500).json({ message: error.message });
   }
});

app.get('/users/:id', async (req, res) => {
   try {
      let user;
      const userId = req.params.id;
      // Tenta buscar como ObjectId primeiro (formato padrão do MongoDB)
      if (mongoose.Types.ObjectId.isValid(userId)) {
         const objectId = new mongoose.Types.ObjectId(userId);
         // Busca diretamente na coleção do MongoDB, ignorando o schema
         const db = mongoose.connection.db;
         const collection = db.collection('users');
         user = await collection.findOne({ _id: objectId });
      }
      // Se não encontrou, tenta como String
      if (!user) {
         user = await UserModel.findOne({ _id: userId });
      }
      if (!user) {
         return res.status(404).json({ message: 'User not found' });
      }
      res.status(200).json(user);
   } catch (error) {
      res.status(500).json({ message: error.message });
   }
});

app.put('/users/:id', async (req, res) => {
   try {
      const user = await UserModel.findByIdAndUpdate(req.params.id, req.body, { new: true });
      res.status(200).json(user);
   } catch (error) {
      res.status(500).json({ message: error.message });
   }
});

app.post('/users', async (req, res) => {
   try {
      const user = new UserModel(req.body);
      const savedUser = await user.save();
      res.status(201).json(savedUser);
   } catch (error) {
      res.status(500).json({ message: error.message });
   }
});

app.delete('/users/:id', async (req, res) => {
   try {
      const user = await UserModel.findByIdAndDelete(req.params.id);
      res.status(200).json(user);
   } catch (error) {
      res.status(500).json({ message: error.message });
   }
});

export default app;