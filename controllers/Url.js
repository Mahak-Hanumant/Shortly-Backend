import { nanoid } from "nanoid";
import UrlModel from "../models/Url.js";
import isValidUrl from "../services/urlValidation.js";

export async function generateShortUrl(req, res){
  try{
    const {originalUrl} = req.body;
    if(!originalUrl){
      return res.status(400).send({message:"Long URL is required"});
    }

    if(!isValidUrl(originalUrl)){
      return res.status(400).send({message:"The URL is not valid"});
    }

    const shortId = nanoid(10);

    //Save it in db
    const dataToSave = new UrlModel({originalUrl, shortId});
    await dataToSave.save();

    res.status(201).send({shortUrl: `${req.protocol}://${req.get("host")}/${shortId}`});

  }catch(error){
  res.status(500).send({msg:"There is some error. Please come back later", error: error.message});
}
}

export async function redirectToUrl(req, res) {
  try{
  const {shortId} = req.params;
  if(!shortId){
   return res.status(400).send({message:"Short ID is required"}); 
  }

  const url = await UrlModel.findOne({shortId});

  if(url){
    return res.redirect(url.originalUrl);
  }else{
    return res.status(404).send({message:"No URL Found"}); 
  }
  }catch(error){
    res.status(500).send({msg:"There is some error. Please come back later", error: error.message});
  }
}