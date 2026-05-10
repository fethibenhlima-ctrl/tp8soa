// tvShowMicroservice.js
const grpc = require('@grpc/grpc-js');
const protoLoader = require('@grpc/proto-loader');
const TVShow = require('./models/TVShow');
// Charger le fichier tvShow.proto
const tvShowProtoPath = 'tvShow.proto';
const tvShowProtoDefinition = protoLoader.loadSync(tvShowProtoPath, {
keepCase: true,
longs: String,
enums: String,
defaults: true,
oneofs: true,
});
const tvShowProto = grpc.loadPackageDefinition(tvShowProtoDefinition).tvShow;
// Implémenter le service de séries TV
const tvShowService = {
  getTvshow: async (call, callback) => {
    const tv_show = await TVShow.findById(call.request.tv_show_id);
    callback(null, { tv_show });
  },
  searchTvshows: async (call, callback) => {
    const tv_shows = await TVShow.find();
    callback(null, { tv_shows });
  },
  createTvshow: async (call, callback) => {
    const tv_show = new TVShow({
      title: call.request.title,
      description: call.request.description,
    });

    await tv_show.save();

    callback(null, { tv_show });
  },
  updateTvshow: async (call, callback) => {
    const tv_show = await TVShow.findByIdAndUpdate(
      call.request.id,
      {
        title: call.request.title,
        description: call.request.description,
      },
      { new: true }
    );

    callback(null, { tv_show });
  },

  deleteTvshow: async (call, callback) => {
    await TVShow.findByIdAndDelete(call.request.id);
    callback(null, { success: true });
  },
};
// Créer et démarrer le serveur gRPC
const server = new grpc.Server();
server.addService(tvShowProto.TVShowService.service, tvShowService);
const port = 50052;
server.bindAsync(`0.0.0.0:${port}`, grpc.ServerCredentials.createInsecure(),
(err, port) => {
if (err) {
console.error('Échec de la liaison du serveur:', err);
return;
}
console.log(`Le serveur s'exécute sur le port ${port}`);
});
console.log(`Microservice de séries TV en cours d'exécution sur le port
${port}`);