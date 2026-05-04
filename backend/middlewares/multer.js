// MULTER CONFIGURATION FOR FILE UPLOAD

import multer from "multer";

const storage = multer.memoryStorage(); //files are stored temporarily in RAM (memory) instead of saving directly inside local folders


//used to upload only one file at a time from frontend
export const singleUpload = multer({
  storage,
}).single("file");  //"file must match the frontend field name"
