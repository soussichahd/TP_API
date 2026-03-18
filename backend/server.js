const express  = require('express');
const mongoose = require('mongoose');
const fetch    = (...a) => import('node-fetch').then(({ default: f }) => f(...a));
const cors     = require('cors'); //permet au front d acceder a l api
const app  = express();
app.use(cors());  
const MONGO_URI = process.env.MONGO_URI || 'mongodb://mongo:27017/topmusic';  //l adresse mongodb prend la valeur varibae de docker-compose ou la valeur par defaut

mongoose.connect(MONGO_URI);//ouverture de la connexion a mongodb

const Song = mongoose.model('Song', {
  rank: Number, title: String, artist: String, image: String
});//sert a creer un modele avec un shema 

// api pour remplire mongodb par les top10 music 
app.post('/api/fetch', async (req, res) => {
  const data  = await (await fetch('https://itunes.apple.com/us/rss/topsongs/limit=10/json')).json();//data est json object qui contient les top10 music de itunes
  await Song.deleteMany({});//vider la collection song
  
  await Song.insertMany(data.feed.entry.map((s, i) => ({
    rank:   i + 1,
    title:  s['im:name'].label,
    artist: s['im:artist'].label,
    image:  s['im:image'][2].label
  })));
  res.json({ ok: true });//confirmation
});

// lire depuis mongodb et les envoyer au frontend
app.get('/api/songs', async (req, res) => {
  res.json(await Song.find().sort({ rank: 1 }));
});

app.listen(3000);