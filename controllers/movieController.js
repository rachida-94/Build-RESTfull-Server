const axios = require('axios')

const searchMovies=async(req,res)=>{
    const title = req.query.title
  if(!title) {
    return res.status(400).json({error:'title query parameter is required'})

  } 

  const Url = 'http://www.omdbapi.com/';
  const params = {
    s: title,
    apikey: process.env.OMDB_API_KEY,
  }

try{
     const response =await axios.get(Url,{params})
  res.json(response.data)

} 
catch(error){
    if (error.response) {
      
      console.error('API Error:', error.response.status, error.response.data);
      res.status(error.response.status).json({ message: 'Error fetching data from external API.' });
    } else {
      
      console.error('Network Error:', error.message);
      res.status(500).json({ message: 'A network error occurred.' });
    }
}
}

const getMovieDetails=async(req,res)=>{
    
  const { id } = req.params;
  
  const Url = 'http://www.omdbapi.com/';
  const params = {
    i: id,
    apikey: process.env.OMDB_API_KEY,
  }

  try {
    const response = await axios.get(Url,{params})
    res.json(response.data)
    }


   catch (error) {
    res.status(500).json({ error: 'Failed to fetch movie details' });
  }
};




module.exports= {searchMovies,getMovieDetails}