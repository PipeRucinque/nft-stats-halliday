var chai = require('chai');
var chaiHttp = require('chai-http');
var app = require('../app');
var should = chai.should();

chai.use(chaiHttp);

describe('NFT Stats API', function() {
  describe('/GET transactions/nft-stats', function() {
    it('should return NFT statistics with totalNFTs and walletConnected', function(done) {
      chai.request(app).get('/transactions/nft-stats').end(function(err, res) {
        res.should.have.status(200);
        res.body.should.be.a('object');
        res.body.should.have.property('totalNFTs');
        res.body.should.have.property('walletConnected');
        res.body.totalNFTs.should.be.a('number');
        res.body.walletConnected.should.be.a('boolean');
        done();
      });
    });

    it('should return totalNFTs as a positive number', function(done) {
      chai.request(app).get('/transactions/nft-stats').end(function(err, res) {
        res.should.have.status(200);
        res.body.totalNFTs.should.be.above(0);
        done();
      });
    });

    it('should return walletConnected as false by default', function(done) {
      chai.request(app).get('/transactions/nft-stats').end(function(err, res) {
        res.should.have.status(200);
        res.body.walletConnected.should.equal(false);
        done();
      });
    });
  });
});
