import prismaClient from "../constantes/prisma.js";

export default class ArtworkService{

    async getArtworks(){
        try {
            return await prismaClient.artwork.findMany()
        } catch (error) {
            console.log(error);
        }
    }

    async getArtwork(artworkId){
        try {
            return await prismaClient.artwork.findUnique({
                where: {
                    id: artworkId
                }
            })
        } catch (error) {
            console.log(error);
        }
    }

    async createArtwork(artworkData){
        try {
            console.log("creaaggeeeeeeeeeeeeeeeeee");
            
            return await prismaClient.artwork.create({
                data: artworkData
            })
        } catch (error) {
            console.log(error);
        }
    }

    async updateArtwork(artworkId, artworkData){
        try {
            return await prismaClient.artwork.update({
                data: artworkData,
                where:{
                    id: artworkId
                }
            })
        } catch (error) {
            console.log(error);
            
        }
    }

    async deleteArtwork(artworkId){
        try {
            return await prismaClient.artwork.delete({
                where:{
                    id: artworkId
                }
            })
        } catch (error) {
            console.log(error);
        }
    }
}