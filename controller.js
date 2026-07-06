export async function postUser(req, res){
    try {
        res.send(req.body)
    } catch (error) {
        
    }
}

export async function getUserById(req, res){
    try {
        const {params} = req;
        res.status(200).send({username: "david", id: params.id})
    } catch (error) {
        res.status(500).send('Err');
    }
}

