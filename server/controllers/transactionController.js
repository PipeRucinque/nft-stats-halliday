const { SnippingDetail, FrontDetail } = require('../models');

// Mock data for NFT statistics endpoint
const MOCK_TOTAL_NFTS = 42;

module.exports = {
  front(req, res) {
    FrontDetail.findAll({})
      .then((transactions) => res.status(201).json({ error: false, data: transactions }))
      .catch((error) => res.json({ error: true, message: error }));
  },

  snipping(req, res) {
    SnippingDetail.findAll({})
      .then((transactions) => res.status(201).json({ error: false, data: transactions }))
      .catch((error) => res.json({ error: true, message: error }));
  },

  /** Returns NFT statistics: total count and wallet connection status */
  /** walletConnected is handled on the frontend via MetaMask */
  nftStats(req, res) {
    // Mock data — replace Promise.resolve() with a DB query when NFT model is available
    Promise.resolve()
      .then(() =>
        res.status(200).json({
          totalNFTs: MOCK_TOTAL_NFTS,
          walletConnected: false,
        })
      )
      .catch((error) => res.json({ error: true, message: error }));
  },
};
