const express = require('express');
const app = express();
const port = 3000;
 
const resourcesRouter = require('./routes/resources');
 
app.use(express.json());
 
app.use((req, res, next) => {
    console.log(`[${new Date().toISOString()}] ${req.method} ${req.url}`);
    next();
});
 
app.use('/api/resources', resourcesRouter);
 
app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});