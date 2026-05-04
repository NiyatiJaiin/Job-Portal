import DataUriParser from "datauri/parser.js";
import path from "path";

//converts uploaded file into Data URI format so it can be uploaded easily to Cloudinary
const getDataUri = (file) => {
  const parser = new DataUriParser();  // creating parser object
  const extName = path.extname(file.originalname).toString();  // extracting file extension

  return parser.format(extName, file.buffer);   // converting file buffer into Data URI format
};

export default getDataUri;
