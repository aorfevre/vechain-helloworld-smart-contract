// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/**
 * @title HelloWorld
 * @notice A simple contract that stores and retrieves a greeting message
 * @dev This contract demonstrates basic VeChain deployment using Hardhat
 */
contract HelloWorld {
    /// @notice The private greeting message stored in the contract
    string private greeting;

    /**
     * @notice Initializes the contract with a greeting message
     * @param _greeting The initial greeting message to store
     */
    constructor(string memory _greeting) {
        greeting = _greeting;
    }

    /**
     * @notice Retrieves the current greeting message
     * @return The current greeting message stored in the contract
     */
    function greet() external view returns (string memory) {
        return greeting;
    }

    /**
     * @notice Updates the greeting message
     * @param _greeting The new greeting message to store
     */
    function setGreeting(string calldata _greeting) external {
        greeting = _greeting;
    }
}
