const http = require('http');
//const app = express();
const port = 3000;

const reqHandler = (req,res) => {
  console.log("Req Reached the server.");
  console.log(req.url , req.method);
  console.log(req);
  res.end("Welcome to Node JS!!");
};

const server = http.createServer(reqHandler);

server.listen(3000);

//REST API'S
//API METHODS- HTTP METHODS HTTP ACTION VERBS
// GET fetch data - reading the data
// POST - create data - sending the data
//PUT & PATCH - updating the data - send  & update the data
// Delete - deleting the data

// HTTP RESPONSE STATUS CODE
//100 - INFORMATION
//200 - SUCCESS (OK) 204 - no content
//300 - REDIRECTION 
//400 - CLIENT ERROR(bad request) 401 - unauthorized 403
//500 - SERVER ERROR 