import ArtworkService from "../services/artworkService.js";
import artworkDataValidator from "../proxy/validate.js";

const service= new ArtworkService();
export default class ArtworkController{

    async getArtworks(req, res){
        try {
            const artworks = await service.getArtworks();
            res.status(200).json(artworks);
        } catch (error) {
            console.log(error);
        }
    }

    async getArtwork(req, res){
        const { id } = req.params;
        try {
            const artwork = await service.getArtwork(parseInt(id));
            res.status(200).json(artwork);
        } catch (error) {
            console.log(error);
        }
    }

    async deleteArtwork(req, res){
        const { id } = req.params;
        try {
            await service.deleteArtwork(parseInt(id));
            res.status(204).json({ "message": "supprimer avec succes"});
        } catch (error) {
            console.log(error);
        }
    }

    async createArtwork(req, res){
        try {
            console.log("gggggggggggggggg");

            const data=req.body;
            console.log("gggggggggggggggg");
            
            console.log(data);
        
            const artwork = await service.createArtwork(req.body);


            res.status(201).json(artwork);
        } catch (error) {
            console.log(error);
        }
    }
}