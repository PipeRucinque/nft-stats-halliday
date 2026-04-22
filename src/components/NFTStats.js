import { useEffect, useState } from 'react';
// import { useSelector } from 'react-redux';

import ContentHeader from './micro/ContentHeader';
import DashContent from './micro/DashContent';

const baseUrl = (process.env.REACT_APP_API || 'http://localhost:7645').trim();
const NFT_STATS_ENDPOINT = `${baseUrl}/transactions/nft-stats`;
const WALLET_ADDRESS_START = 6;
const WALLET_ADDRESS_END = 4;

const truncateAddress = (address) => {
  if (!address) return '';
  return `${address.slice(0, WALLET_ADDRESS_START)}...${address.slice(-WALLET_ADDRESS_END)}`;
};

const NFTStats = () => {
  const [totalNFTs, setTotalNFTs] = useState(null);
  const [loading, setLoading] = useState(true);
  const [walletAddress, setWalletAddress] = useState(null);
  const [walletConnected, setWalletConnected] = useState(false);

  // const user = useSelector((state) => state.auth.value.user);

  useEffect(() => {
    fetch(NFT_STATS_ENDPOINT)
      .then((res) => res.json())
      .then((data) => setTotalNFTs(data.totalNFTs))
      .catch(console.error)
      .finally(() => setLoading(false));
  }, []);

  useEffect(() => {
    if (!window.ethereum) return;

    const handleAccountsChanged = (accounts) => {
      if (accounts.length === 0) {
        setWalletAddress(null);
        setWalletConnected(false);
      } else {
        setWalletAddress(accounts[0]);
        setWalletConnected(true);
      }
    };

    window.ethereum.on('accountsChanged', handleAccountsChanged);
    return () => window.ethereum.removeListener('accountsChanged', handleAccountsChanged);
  }, []);

  const connectWallet = () => {
    if (!window.ethereum) {
      alert('MetaMask not detected. Please install it.');
      return;
    }

    window.ethereum
      .request({ method: 'eth_requestAccounts' })
      .then((accounts) => {
        setWalletAddress(accounts[0]);
        setWalletConnected(true);
      })
      .catch(console.error);
  };

  const disconnectWallet = () => {
    setWalletAddress(null);
    setWalletConnected(false);
  };

  return (
    <main className="main">
      <div className="main-wapr">
        <DashContent>
          <ContentHeader>
            <div className="container">
              <div className="head-content">
                <h2>NFT Stats</h2>
              </div>
            </div>
          </ContentHeader>

          <div className="nft-content">
            <div className="container">
              {loading ? (
                <div className="text-center mt-5">
                  <div className="spinner-border text-primary" role="status">
                    <span className="visually-hidden">Loading...</span>
                  </div>
                </div>
              ) : (
                <div className="row mt-3">
                  <div className="col-md-4">
                    <div className="card text-center p-4">
                      <h5 className="text-muted">Total NFTs</h5>
                      <p className="display-4 fw-bold">{totalNFTs ?? '—'}</p>
                    </div>
                  </div>

                  <div className="col-md-4">
                    <div className="card text-center p-4">
                      <h5 className="text-muted">Wallet</h5>
                      <span className={`badge ${walletConnected ? 'bg-success' : 'bg-danger'}`}>
                        {walletConnected ? 'Connected' : 'Disconnected'}
                      </span>
                      {walletConnected && walletAddress && (
                        <p className="text-muted mt-2">{truncateAddress(walletAddress)}</p>
                      )}
                      <button
                        className="action-button primary mt-3"
                        onClick={walletConnected ? disconnectWallet : connectWallet}
                      >
                        {walletConnected ? 'Disconnect' : 'Connect Wallet'}
                      </button>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </DashContent>
      </div>
    </main>
  );
};

export default NFTStats;
