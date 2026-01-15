// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transferFrom(address from, address to, uint256 value) external returns (bool);
    function transfer(address to, uint256 value) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract SwayCoinVault {

    IERC20 public swayCoin;

    mapping(address => uint256) public balances;

    // Burada adres sabit → kendi SwayCoin kontrat adresini yaz
    constructor() {
        swayCoin = IERC20(0x4001A05BbBC7633a2332a0610e8Ee7e0ab01053d); 
    }

    function depositToken(uint256 amount) external {
        require(amount > 0, "Amount must be greater than 0");
        bool success = swayCoin.transferFrom(msg.sender, address(this), amount);
        require(success, "Token transfer failed");
        balances[msg.sender] += amount;
    }

    function getBalance(address user) external view returns (uint256) {
        return balances[user];
    }

    function getContractBalance() external view returns (uint256) {
        return swayCoin.balanceOf(address(this));
    }
}
