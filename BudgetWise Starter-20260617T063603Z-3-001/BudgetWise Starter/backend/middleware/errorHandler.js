const errorhandler = (err, req, res, next) => {
    const statuscode = res.statuscode ==200? 500 : res.statuscode;
    res.status(statuscode);
    res.json({
        message:err.message,
        stack:err.stack
});
}
module.exports = errorHandler;
