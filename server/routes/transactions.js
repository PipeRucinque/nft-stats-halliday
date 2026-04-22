const express = require('express');
const transactionController = require('../controllers/transactionController');

const router = new express.Router();

router.get('/snipping', transactionController.snipping);
router.get('/front', transactionController.front);

/** endpoint to get NFTs stadistics */
router.get('/nft-stats', transactionController.nftStats);

module.exports = router;
