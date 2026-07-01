function cortartarInfredientes(ingredientes, callback){
    setTimeout(()=>{
        console.log("Cortando Ingredientes: ", ingredientes);callback();},2000)
}
function cocinar(accion, callback){
    setTimeout(()=>{
        console.log("Cocinando ingrdientes: ", accion);callback();}, 3000)
}
function servirPlato(plato){
    console.log("Listo tu plato esta servido!")
}
function prepararReceta(plato, callback){
    console.log("Preparando la recet:", plato); cortartarInfredientes("vegetales",()=>{
        cocinar("saltear", ()=>{
            cortartarInfredientes("Pollo",()=>{
                cocinar("freir",()=>{
                    cocinar("Mezclar todo",()=>{
                        servirPlato(plato); callback();
                    })
                })
            })
        })
    })
}
prepararReceta("Pollo al work",()=>{
    console.log("Receta completa")
})