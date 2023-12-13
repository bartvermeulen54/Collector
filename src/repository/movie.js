const {getKnex,tables}=require('../data');


const findAll=async()=>{
    return await getKnex()(tables.movies)
    .select()
    .orderBy('title','ASC')
}
const findById=async(id)=>{
const movie=await getKnex()(tables.movies)
.join(tables.movies)
.join(tables.user)
.where()
}

module.exports={findById,findAll}