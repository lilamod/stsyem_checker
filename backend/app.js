const express = require('express');
const app = express();
const cors = require('cors');
const bodyParser = require("body-parser");
const path = require('path');
const fs = require('fs');

app.use(express.json());
const csvFolderPath = path.join(__dirname, './csv');
console.log("path", csvFolderPath)

app.use('/', function (req, res, next) {
  if (req.method === 'GET') {
      res.on('finish', function () {
          const isCsvFile = req.url.endsWith('.csv');
          const isReportsFile = req.url.startsWith('/reports_');

          if (res.statusCode === 200 && isCsvFile && isReportsFile) {
              try {
                  const fileName = path.basename(req.url);
                  const filePath = path.join(csvFolderPath, fileName);

                  fs.unlink(filePath, (err) => {
                      if (err) console.error('Error deleting file:', err);
                      else console.log('Deleted CSV file:', filePath);
                  });
              } catch (ex) {
                  console.error('Exception while deleting file:', ex);
              }
          }
      });
  }
  next();
}, express.static(csvFolderPath));

app.use(cors({
    origin: "http://localhost:3000",
    methods: "GET,POST,PUT,DELETE",
    credentials: true,
  }));

  app.use(function (req, res, next) {

    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, OPTIONS, PUT, PATCH, DELETE');
    res.setHeader('Access-Control-Allow-Headers', 'X-Requested-With,content-type, x-access-token');
    res.setHeader('Access-Control-Allow-Credentials', true);
    if (req.method == 'OPTIONS') {
        return res.status(200).end();
    } else {
        next();
    }
  });
  
  app.use(bodyParser.json());
  


app.use('/api', require('./routes/index'));



module.exports = app;
