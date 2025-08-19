import fastify from "fastify";
import cors from "@fastify/cors";

const server = fastify({logger: true});
server.register(cors, {
    origin: "*"
})
const teams = [
    {id: 1, name: "mclaren", base: "UK"},
    {id: 2, name: "mercedes", base: "brackley"},
    {id: 3, name: "redbull racing", base: "milton keynes"}
]

const drivers = [
    {id: 1, name: "max verstappen", team: "redbull racing"},
    {id: 2, name: "lewis hamilton", team: "ferrari"},
    {id: 3, name: "lando norris", team: "mclaren"}
]
server.get("/teams", async(request, response)=>{
    response.type("application/json").code(200);
    return {teams};
});

server.get("/drivers", async(request, response)=>{
    response.type("application/json").code(200);
    return {drivers}
});

interface DriverParams{
    id: string,
}

server.get<{Params: DriverParams}>("/drivers/:id", async(request, response) => {
    const id = parseInt(request.params.id);
    const driver = drivers.find( d => d.id === id);

    if(!driver){
        response.type("application/json").code(404);
        return { message: "driver not found"}
    }
    else{
        response.type("application/json").code(200);
        return {driver}
    }
});

server.listen({port: 3333}, ()=>{
    console.log("hello world");
})

