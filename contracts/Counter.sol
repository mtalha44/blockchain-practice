// SPDX-License-Identifier: MIT
pragma solidity >=0.8.0 <0.9.0;

contract Counter {
    uint public count = 0;

    function increment() public {
        count += 1;
    }

    function decrement() public {
        require(count > 0, "Counter cannot go below zero");
        count -= 1;
    }
    
    function userAdd(uint x) public {
        require(x > 0, "Add amount must be greater than zero");
        count += x;
    }

    function getCount() public view returns (uint) {
        return count;
    }
}
