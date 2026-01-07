const { expect } = require("chai");
const { ethers } = require("hardhat");

describe("NftCollection", function () {
  let nft, owner, user1, user2;

  beforeEach(async () => {
    [owner, user1, user2] = await ethers.getSigners();
    const NFT = await ethers.getContractFactory("NftCollection");
    nft = await NFT.deploy("MyNFT", "MNFT", 2, "https://example.com/");
  });

  it("Initial values", async () => {
    expect(await nft.totalSupply()).to.equal(0);
  });

  it("Owner can mint", async () => {
    await nft.safeMint(user1.address, 1);
    expect(await nft.ownerOf(1)).to.equal(user1.address);
  });

  it("Non-owner cannot mint", async () => {
    await expect(
      nft.connect(user1).safeMint(user1.address, 1)
    ).to.be.reverted;
  });

  it("Max supply enforced", async () => {
    await nft.safeMint(user1.address, 1);
    await nft.safeMint(user1.address, 2);
    await expect(
      nft.safeMint(user1.address, 3)
    ).to.be.revertedWith("Max supply reached");
  });

  it("Transfer works", async () => {
    await nft.safeMint(user1.address, 1);
    await nft.connect(user1).transferFrom(
      user1.address,
      user2.address,
      1
    );
    expect(await nft.ownerOf(1)).to.equal(user2.address);
  });

  it("Pause minting", async () => {
    await nft.pauseMinting();
    await expect(
      nft.safeMint(user1.address, 1)
    ).to.be.revertedWith("Minting paused");
  });
});
