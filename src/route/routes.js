
import ArtworkController  from "../controllers/ArtworkController.js";

const controller= new ArtworkController();

export default (app)=>{
    app.get('/api/artworks', controller.getArtworks.bind(controller));
    app.get('/api/artworks/:id', controller.getArtwork.bind(controller));
    app.delete('/api/artworks/:id', controller.deleteArtwork.bind(controller));
    app.post('/api/artworks', controller.createArtwork.bind(controller));
}