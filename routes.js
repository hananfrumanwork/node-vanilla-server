import { getUserById, postUser } from "./controller.js";

export default {
    POST: {
        '/': postUser,
    },
    GET:{
        '/:id': getUserById
    }
}