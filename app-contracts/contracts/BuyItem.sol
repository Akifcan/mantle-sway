// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

interface IERC20 {
    function transferFrom(
        address from,
        address to,
        uint256 value
    ) external returns (bool);
    function transfer(address to, uint256 value) external returns (bool);
    function balanceOf(address account) external view returns (uint256);
}

contract BuyItemSway {
    struct Offer {
        uint256 price;
        string productName;
        string productLink;
        address walletAddress;
        string companyId;
    }

    IERC20 public swayCoin;

    uint256 public endDate;
    uint256 public maxParticipantCount;
    uint256 public price;
    bool public isFinalized;
    uint256 public finalPrice;
    address public owner;
    string public title;
    string public description;
    address public senderCompany;

    Offer[] public offers;
    address[] public participants;

    mapping(address => uint256) public deposits;
    mapping(address => bool) public hasParticipated;

    // Constructor artık coin adresi alıyor
    constructor(
        address _swayCoinAddress,
        uint256 _maxParticipantCount,
        uint256 _price,
        string memory _title,
        string memory _description
    ) {
        require(_swayCoinAddress != address(0), "Invalid token address");
        swayCoin = IERC20(_swayCoinAddress);

        require(_maxParticipantCount > 0, "Max participant count must be > 0");
        require(_price > 0, "Price must be > 0");

        endDate = block.timestamp + 7 days;
        maxParticipantCount = _maxParticipantCount;
        price = _price;
        title = _title;
        description = _description;
        isFinalized = false;
        owner = msg.sender;

        // Add contract creator as first participant
        hasParticipated[msg.sender] = true;
        participants.push(msg.sender);
    }

    function deposit() external {
        require(
            participants.length < maxParticipantCount,
            "Max participants reached"
        );
        require(!isFinalized, "Campaign ended");
        require(block.timestamp <= endDate, "Campaign expired");

        bool success = swayCoin.transferFrom(msg.sender, address(this), price);
        require(success, "Token transfer failed");

        deposits[msg.sender] += price;

        if (!hasParticipated[msg.sender]) {
            hasParticipated[msg.sender] = true;
            participants.push(msg.sender);
        }
    }

    function submitOffer(
        uint256 _price,
        string memory _productName,
        string memory _productLink,
        string memory _companyId
    ) external {
        require(
            participants.length < maxParticipantCount,
            "Max participants reached"
        );
        require(!isFinalized, "Offer period ended");
        require(block.timestamp <= endDate, "Campaign expired");

        bool success = swayCoin.transferFrom(msg.sender, address(this), price);
        require(success, "Token transfer failed");

        offers.push(
            Offer({
                price: _price,
                productName: _productName,
                productLink: _productLink,
                walletAddress: msg.sender,
                companyId: _companyId
            })
        );

        if (!hasParticipated[msg.sender]) {
            hasParticipated[msg.sender] = true;
            participants.push(msg.sender);
        }
    }

    function purchase() external {
        require(
            participants.length < maxParticipantCount,
            "Max participants reached"
        );
        require(!isFinalized, "Campaign ended");
        require(block.timestamp <= endDate, "Campaign expired");
        require(!hasParticipated[msg.sender], "Already participated");

        bool success = swayCoin.transferFrom(msg.sender, address(this), price);
        require(success, "Token transfer failed");

        hasParticipated[msg.sender] = true;
        participants.push(msg.sender);
    }

    function finalize() external {
        require(!isFinalized, "Already finalized");
        require(offers.length > 0, "No offers");
        require(participants.length > 0, "No participants");

        uint256 lowestPrice = offers[0].price;
        address winnerSeller = offers[0].walletAddress;

        for (uint256 i = 1; i < offers.length; i++) {
            if (offers[i].price < lowestPrice) {
                lowestPrice = offers[i].price;
                winnerSeller = offers[i].walletAddress;
            }
        }

        finalPrice = lowestPrice;
        senderCompany = winnerSeller;
        isFinalized = true;

        uint256 totalSaleAmount = finalPrice * participants.length;
        uint256 commission = (totalSaleAmount * 10) / 100;
        uint256 sellerAmount = totalSaleAmount - commission;
        uint256 totalSavings = (price - finalPrice) * participants.length;
        uint256 savingsPerParticipant = totalSavings / participants.length;

        for (uint256 i = 0; i < participants.length; i++) {
            address participant = participants[i];
            if (savingsPerParticipant > 0) {
                swayCoin.transfer(participant, savingsPerParticipant);
            }
        }

        swayCoin.transfer(owner, commission);
        swayCoin.transfer(winnerSeller, sellerAmount);
    }

    function withdraw() external {
        require(block.timestamp <= endDate, "Withdrawals closed");
        require(!isFinalized, "Cannot withdraw after finalization");
        require(hasParticipated[msg.sender], "Not a participant");

        uint256 balance = deposits[msg.sender];
        require(balance > 0, "No balance to withdraw");

        hasParticipated[msg.sender] = false;
        for (uint256 i = 0; i < participants.length; i++) {
            if (participants[i] == msg.sender) {
                participants[i] = participants[participants.length - 1];
                participants.pop();
                break;
            }
        }

        deposits[msg.sender] = 0;
        swayCoin.transfer(msg.sender, balance);
    }

    function getBalance() external view returns (uint256) {
        return swayCoin.balanceOf(address(this));
    }

    function getOffers() external view returns (Offer[] memory) {
        return offers;
    }

    function getOffersCount() external view returns (uint256) {
        return offers.length;
    }

    function getParticipantInfo() external view returns (
        uint256 currentParticipants,
        uint256 maxParticipants,
        uint256 contractEndDate,
        uint256 priceETH,
        string memory contractTitle,
        string memory contractDescription,
        address contractSenderCompany,
        bool contractIsFinalized
    ) {
        uint256 adjustedPrice = price / (10 ** 18);
        return (
            participants.length,
            maxParticipantCount,
            endDate,
            adjustedPrice,
            title,
            description,
            senderCompany,
            isFinalized
        );
    }

    function weiToEthString(uint256 weiAmount) internal pure returns (string memory) {
        uint256 ethWhole = weiAmount / 1 ether;
        uint256 ethDecimals = weiAmount % 1 ether;
        uint256 decimals3 = ethDecimals / 1e15;
        return string(abi.encodePacked(uintToString(ethWhole), ".", padDecimals(decimals3), " ETH"));
    }

    function uintToString(uint256 value) internal pure returns (string memory) {
        if (value == 0) {
            return "0";
        }
        uint256 temp = value;
        uint256 digits;
        while (temp != 0) {
            digits++;
            temp /= 10;
        }
        bytes memory buffer = new bytes(digits);
        while (value != 0) {
            digits -= 1;
            buffer[digits] = bytes1(uint8(48 + uint256(value % 10)));
            value /= 10;
        }
        return string(buffer);
    }

    function padDecimals(uint256 decimals) internal pure returns (string memory) {
        if (decimals < 10) {
            return string(abi.encodePacked("00", uintToString(decimals)));
        } else if (decimals < 100) {
            return string(abi.encodePacked("0", uintToString(decimals)));
        } else {
            return uintToString(decimals);
        }
    }

    function isParticipant(address _address) external view returns (bool) {
        return hasParticipated[_address];
    }
}
