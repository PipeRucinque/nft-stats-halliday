## NFT Stats Feature

### What was built
- `GET /transactions/nft-stats` endpoint returning total NFTs and wallet connection status
- `NFTStats` component with two cards: Total NFTs count and Wallet status
- Green/red badge for wallet connection status
- Loading spinner while fetching data
- MetaMask connect/disconnect with real-time updates and address display (0x1234...5678)
- Route `/dashboard/nft-stats` added to dashboard
- 3 automated tests — run with `yarn test:nft`

### Notes
- Mock data used as permitted by the assignment
- Code follows existing project patterns and conventions
- Repo contains only the files created or modified during this assessment
