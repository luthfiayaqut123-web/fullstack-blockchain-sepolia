// SPDX-License-Identifier: MIT
pragma solidity ^0.8.0;

contract Donation {
    address[] public donors;

    function donate() public payable {
        donors.push(msg.sender);
    }

    function getDonors() public view returns (address[] memory) {
        return donors;
    }
}
