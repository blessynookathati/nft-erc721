// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

import "@openzeppelin/contracts/token/ERC721/ERC721.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

contract NftCollection is ERC721, Ownable {
    uint256 public maxSupply;
    uint256 public totalSupply;
    bool public paused;
    string private baseTokenURI;

    constructor(
        string memory name_,
        string memory symbol_,
        uint256 maxSupply_,
        string memory baseURI_
    ) ERC721(name_, symbol_) Ownable(msg.sender) {
        maxSupply = maxSupply_;
        baseTokenURI = baseURI_;
    }

    modifier whenNotPaused() {
        require(!paused, "Minting paused");
        _;
    }

    function pauseMinting() external onlyOwner {
        paused = true;
    }

    function unpauseMinting() external onlyOwner {
        paused = false;
    }

    function safeMint(address to, uint256 tokenId)
        external
        onlyOwner
        whenNotPaused
    {
        require(to != address(0), "Zero address");
        require(_ownerOf(tokenId) == address(0), "Token already minted");
        require(totalSupply < maxSupply, "Max supply reached");

        totalSupply++;
        _safeMint(to, tokenId);
    }

    function _baseURI() internal view override returns (string memory) {
        return baseTokenURI;
    }
}
