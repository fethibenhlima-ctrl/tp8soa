// movieMicroservice.js
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const Movie = require('./models/Movie');
// Charger le fichier movie.proto
const movieProtoPath = 'movie.proto';
const movieProtoDefinition = protoLoader.loadSync(movieProtoPath, {
keepCase: true,
longs: String,
enums: String,
defaults: true,
oneofs: true,
});
const movieProto = grpc.loadPackageDefinition(movieProtoDefinition).movie;
// Implémenter le service movie
const movieService = {
getMovie: async (call, callback) => {
  const movie = await Movie.findById(call.request.movie_id);
  callback(null, { movie });
},
searchMovies: async (call, callback) => {
  const movies = await Movie.find();
  callback(null, { movies });
},
createMovie: async (call, callback) => {
  const movie = new Movie({
    title: call.request.title,
    description: call.request.description,
  });

  await movie.save();

  callback(null, { movie });
},
updateMovie: async (call, callback) => {
  const movie = await Movie.findByIdAndUpdate(
    call.request.id,
    {
      title: call.request.title,
      description: call.request.description,
    },
    { new: true }
  );

  callback(null, { movie });
},
deleteMovie: async (call, callback) => {
  await Movie.findByIdAndDelete(call.request.id);
  callback(null, { success: true });
},
};
// Créer et démarrer le serveur gRPC
const server = new grpc.Server();
server.addService(movieProto.MovieService.service, movieService);
const port = 50051;
server.bindAsync(`0.0.0.0:${port}`, grpc.ServerCredentials.createInsecure(),
(err, port) => {
if (err) {
console.error('Échec de la liaison du serveur:', err);
return;
}
console.log(`Le serveur s'exécute sur le port ${port}`);
});
console.log(`Microservice de films en cours d'exécution sur le port ${port}`);
