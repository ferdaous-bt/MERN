import mongoose from 'mongoose';

const database = Boolean(process.env.MONGO_URI);
const User = mongoose.model('User', new mongoose.Schema({
  id: String, name: String, email: { type: String, unique: true }, passwordHash: String, role: String
}));
const Article = mongoose.model('Article', new mongoose.Schema({
  id: { type: String, unique: true }, titre: String, auteur: String, categorie: String, contenu: String
}));

export function collection(model, initial) {
  let rows = initial;
  return {
    async list() {
      return database ? model.find().sort({ _id: -1 }).lean() : rows;
    },
    async find(field, value) {
      return database ? model.findOne({ [field]: value }).lean() : rows.find(row => row[field] === value);
    },
    async add(row) {
      if (database) await model.create(row);
      else rows.unshift(row);
    },
    async remove(id) {
      if (database) await model.deleteOne({ id });
      else rows = rows.filter(row => row.id !== id);
    }
  };
}
export { User, Article };
