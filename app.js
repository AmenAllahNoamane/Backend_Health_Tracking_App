var createError = require('http-errors');
var express = require('express');
var path = require('path');
var cookieParser = require('cookie-parser');
var logger = require('morgan');
const http=require("http") ///importation protocole web
require("dotenv").config() ///importation de la librairie dotenv pour la gestion des variables d'environnement
const{connectToMongoDB}=require("./db/db")

var indexRouter = require('./routes/index');
//users Router
var usersRouter = require('./routes/usersRouter');
//foods Router
var foodsRouter=require('./routes/foodRouter')
//activity router
var activityRouter = require('./routes/activityRouter');
//exercise router
var exerciseRouter = require('./routes/exerciseRouter');
//meal router
var mealRouter = require('./routes/mealRouter');
//daily router
var dailyRouter = require('./routes/dailyRouter');
var osRouter = require('./routes/osRouter');




var app = express();



app.use(logger('dev'));
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(cookieParser());
app.use(express.static(path.join(__dirname, 'public')));

app.use('/', indexRouter);
app.use('/users', usersRouter);
app.use('/foods',foodsRouter);
app.use('/activity',activityRouter);
app.use('/exercise',exerciseRouter);
app.use('/meals',mealRouter);
app.use('/daily',dailyRouter);
app.use('/os', osRouter);


// catch 404 and forward to error handler
app.use(function(req, res, next) {
  next(createError(404));
});

// error handler
app.use(function(err, req, res, next) {
  // set locals, only providing error in development
  res.locals.message = err.message;
  res.locals.error = req.app.get('env') === 'development' ? err : {};

  // render the error page
  res.status(err.status || 500);
  res.json('error');
});

const server=http.createServer(app)
server.listen(process.env.Port,()=>{
  connectToMongoDB(),
  console.log("app is running on port 5000")})