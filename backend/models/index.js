import * as userModel from './userModel.js';

export function initModels(db) {
    userModel.setDB(db);
}

export {
    userModel
}